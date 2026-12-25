import { Room } from '../../../shared/types';
import { Server } from 'socket.io';
import { getGameEngine } from './GameEngineRegistry';

// One authoritative clock per room. Client timeout messages are only hints.
export function deadline(room: Room): { at: number; action: string } | null {
  const s = room.gameState;
  if (!s || room.status !== 'playing') return null;
  const make = (action: string, seconds: number, start = s.startedAt) => ({ action, at: start + seconds * 1000 });
  switch (`${room.gameId}:${s.phase}`) {
    case 'smart-mafia:night': return make('finish_night', s.timerSec);
    case 'smart-mafia:day_debate': return make('start_vote_trial', s.timerSec);
    case 'five-sec-rule:typing': return make('timeout_typing', s.typingDurationSec);
    case 'five-sec-rule:voting': return make('timeout_voting', 5, s.votingStartedAt);
    case 'trivia-quiz:question': return make('timeout_question', 10);
    case 'bomb-party:playing': return make('explode_bomb', s.bombDurationSec);
    case 'chosung-quiz:guessing': return make('timeout_round', s.timerSec);
    case 'chosung-quiz:roundEnd': return make('next_round', 3.5, s.roundEndedAt || s.startedAt);
    case 'zoom-quiz:zooming': return make('timeout_zoom', s.timerSec);
    case 'blind-drawing:drawing': return make('timeout_drawing', s.timerSec);
    case 'fake-artist:drawing': return make('timeout_turn', s.turnDurationSec, s.turnStartedAt);
    case 'anonymous-exposed:submitting': return make('timeout_submitting', s.timerSec);
    case 'relay-novel:writing': return make('timeout_step', s.timerSec);
    case 'taboo-talk:talking': return make('timeout_talk', s.timeLimitSec);
    case 'memory-forgers:writing': return make('timeout_writing', s.writingTimerSec || 35);
    case 'memory-forgers:interrogation': return make('timeout_interrogation', s.interrogationTimerSec || 45);
    case 'clicker-clash:countdown': return { action: 'start_battle', at: s.startedAt };
    case 'clicker-clash:battle': return make('timeout_battle', s.timeLimitSec);
    case 'balance-debate:debate': return make('start_vote2', s.debateTimerSec);
    case 'balance-debate:vote2': return make('finish_round', 5);
  }
  return null;
}

export function advanceClock(room: Room, io: Server) {
  if (room.gameId === 'snake-royale') { (getGameEngine(room.gameId) as any).tick(room, io); return; }
  const d = deadline(room);
  if (d && Date.now() >= d.at) getGameEngine(room.gameId).handleAction(room, room.hostId, { type: d.action }, io);
}

const hostActions = new Set(['next_round', 'next_match', 'next_item', 'next_question', 'finish_game', 'start_day_debate', 'start_vote_trial', 'start_next_night', 'start_tournament', 'confirm_match_winner', 'sudden_death_retry', 'select_showcase_author', 'next_showcase', 'change_topic', 'next_topic', 'host_start_vote2', 'host_finish_round', 'host_reveal_truth']);

export function dispatchAction(room: Room, playerId: string, action: any, io: Server) {
  if (!action || typeof action.type !== 'string' || !room.players.some(p => p.id === playerId) || room.status !== 'playing') return;
  // The server owns all expiry and physics events; an old client callback cannot advance a new turn.
  if (action.type.startsWith('timeout_') || ['finish_night', 'explode_bomb', 'game_tick', 'tick', 'start_countdown', 'start_battle', 'start_vote2', 'finish_round'].includes(action.type)) return;
  if (hostActions.has(action.type) && playerId !== room.hostId) return;
  const d = deadline(room);
  if (d && Date.now() >= d.at) { advanceClock(room, io); return; }
  const payload = action.payload;
  if (payload !== undefined && (payload === null || typeof payload !== 'object' || Array.isArray(payload))) return;
  if (JSON.stringify(payload || {}).length > 250000) return;
  for (const value of Object.values(payload || {})) if (typeof value === 'number' && !Number.isFinite(value)) return;
  for (const key of ['targetId', 'targetPlayerId', 'victimPlayerId']) {
    if (payload?.[key] && !room.players.some(p => p.id === payload[key])) return;
  }
  const engine = getGameEngine(room.gameId);
  engine.handleAction(room, playerId, { ...action, payload: payload || {} }, io);
}

export function handleDeparture(room: Room, playerId: string, io: Server) {
  const s = room.gameState;
  if (!s || room.status !== 'playing') return;
  const engine = getGameEngine(room.gameId);
  for (const key of ['votes', 'trialVotes', 'executionVotes', 'submissions', 'currentSubmissions', 'currentRoundSubmissions', 'votesPhase1', 'votesPhase2', 'answers']) if (s[key]) delete s[key][playerId];
  for (const key of ['correctPlayers', 'passVotes', 'submittedPlayerIds']) if (s[key]) s[key] = s[key].filter((p: any) => (typeof p === 'string' ? p : p.id) !== playerId);
  if (room.gameId === 'liar-game' && playerId === s.liarId) { engine.finishAfterDeparture(room, { winner: 'citizens', winReason: '라이어가 퇴장하여 시민이 승리했습니다.' }, io); return; }
  if (room.gameId === 'fake-artist' && playerId === s.fakeArtistId) { engine.finishAfterDeparture(room, { winner: 'artists', winnerTeam: 'artists', winnerId: room.players[0]?.id, winReason: '가짜 화가가 퇴장했습니다.' }, io); return; }
  if (room.players.length <= 1) {
    engine.finishAfterDeparture(room, { winnerId: room.players[0]?.id || null, winner: room.gameId === 'liar-game' ? 'liar' : undefined, winReason: '다른 참가자가 모두 퇴장하여 종료되었습니다.' }, io); return;
  }
  engine.onPlayerLeave(room, playerId, io);
  if (room.status !== 'playing') return;
  const replay = (record: any, type: string, field: string) => {
    const entry = Object.entries(record || {})[0];
    if (entry) engine.handleAction(room, entry[0], { type, payload: { [field]: entry[1] } }, io);
  };
  switch (room.gameId) {
    case 'liar-game':
      for (const id of Object.keys(s.votes)) if (s.votes[id] === playerId) delete s.votes[id];
      if (s.phase === 'voting') replay(s.votes, 'submit_vote', 'targetPlayerId');
      break;
    case 'smart-mafia':
      for (const id of Object.keys(s.trialVotes)) if (s.trialVotes[id] === playerId) delete s.trialVotes[id];
      if (s.trialTarget === playerId && s.phase === 'execution_vote') { s.phase = 'day_result'; s.lastExecuted = null; }
      if (s.phase === 'vote_trial') replay(s.trialVotes, 'submit_trial_vote', 'targetId');
      if (s.phase === 'execution_vote') replay(s.executionVotes, 'submit_execution_vote', 'vote');
      break;
    case 'fake-artist':
      if (s.phase === 'drawing' && s.currentDrawerId === playerId) {
        if (s.currentTurnPlayerIndex >= room.players.length * s.maxRounds) {
          s.phase = 'voting';
          s.votes = {};
        } else {
          s.currentDrawerId = room.players[s.currentTurnPlayerIndex % room.players.length].id;
          s.currentRound = Math.floor(s.currentTurnPlayerIndex / room.players.length) + 1;
          s.turnStartedAt = Date.now();
        }
      }
      for (const id of Object.keys(s.votes)) if (s.votes[id] === playerId) delete s.votes[id];
      if (s.phase === 'voting') replay(s.votes, 'submit_vote', 'targetId');
      break;
    case 'chosung-quiz':
      if (s.presenterId === playerId) { s.presenterIndex = 0; s.presenterId = room.players[0].id; s.phase = 'presenting'; s.correctPlayers = []; s.passVotes = []; s.answer = ''; }
      if (s.phase === 'guessing' && s.correctPlayers.length + s.passVotes.length >= room.players.length - 1) engine.handleAction(room, room.hostId, { type: 'timeout_round' }, io);
      break;
    case 'blind-drawing':
      if (s.drawerId === playerId) { s.drawerIndex = 0; s.drawerId = room.players[0].id; s.phase = 'round_result'; s.correctPlayerId = null; }
      break;
    case 'black-and-white':
      engine.finishAfterDeparture(room, { winnerId: room.players[0].id, winReason: '상대가 퇴장했습니다.' }, io);
      break;
    case 'taboo-talk':
      s.tabooAssignments = {};
      s.alivePlayers.forEach((id: string, i: number) => { s.tabooAssignments[s.alivePlayers[(i+1) % s.alivePlayers.length]] = id; });
      if (s.phase === 'setting') { s.currentRoundSubmissions = {}; s.userTaboos = s.roundStartTaboos ? JSON.parse(JSON.stringify(s.roundStartTaboos)) : s.userTaboos; }
      break;
    case 'voice-battle': break;
    case 'story-roulette':
      s.speakerQueue = s.speakerQueue.map((id: string) => id === playerId ? room.players[0].id : id);
      if (s.speakerId === playerId) { s.speakerId = room.players[0].id; s.phase = 'spinning'; s.votes = {}; }
      if (s.phase === 'voting') replay(s.votes, 'vote_story', 'vote');
      break;
    case 'balance-debate': if (s.phase === 'vote1') replay(s.votesPhase1, 'vote_phase1', 'choice'); break;
    case 'trivia-quiz': if (s.phase === 'question' && s.submittedPlayerIds.length >= room.players.length) engine.handleAction(room, room.hostId, { type: 'timeout_question' }, io); break;
  }
  engine.sync(room, io);
}
