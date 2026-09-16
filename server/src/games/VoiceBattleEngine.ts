import { BaseEngine, GameAction } from './BaseEngine';
import { Room } from '../../../shared/types';
import { Server } from 'socket.io';
import { REAL_DEFAULT_PACKS } from '../../../shared/defaultPacks';

export class VoiceBattleEngine extends BaseEngine {
  onStart(room: Room, customPackData?: any): any {
    const missions = [...(customPackData?.length ? customPackData : REAL_DEFAULT_PACKS['voice-battle'][0].data)].sort(() => Math.random() - 0.5);
    const ids = room.players.map(p => p.id);
    for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    const size = 2 ** Math.ceil(Math.log2(ids.length));
    const bracket: any[][] = [];
    for (let count = size / 2, round = 0; count >= 1; count /= 2, round++) {
      bracket.push(Array.from({ length: count }, (_, i) => ({ id: `${round}-${i}`, playerAId: round === 0 ? ids[i] || null : null, playerBId: round === 0 ? ids[i + size / 2] || null : null, winnerId: null, loserId: null, status: 'pending' })));
    }
    room.gameState = { phase: 'bracket', bracket, entrants: room.players.map(p => ({ id: p.id, name: p.name, avatar: p.avatar })), departed: [], eliminatedPlayers: [], currentRound: 0, currentMatch: 0, roundIndex: 0, totalRounds: ids.length - 1, missions, missionIndex: 0, currentMission: missions[0], votes: {}, scores: Object.fromEntries(ids.map(id => [id, 0])), currentTurn: 'A', rematchCount: 0 };
    this.resolveByes(room);
    return room.gameState;
  }
  private resolveByes(room: Room) {
    const s = room.gameState;
    for (let r = 0; r < s.bracket.length; r++) {
      for (let i = 0; i < s.bracket[r].length; i++) {
        const m = s.bracket[r][i];
        if (m.status !== 'pending') continue;
        if (r > 0) {
          const [a, b] = [s.bracket[r-1][i*2], s.bracket[r-1][i*2+1]];
          if (a.status === 'pending' || b.status === 'pending') continue;
          m.playerAId = a.winnerId; m.playerBId = b.winnerId;
        }
        const a = s.departed.includes(m.playerAId) ? null : m.playerAId;
        const b = s.departed.includes(m.playerBId) ? null : m.playerBId;
        if (!a || !b) { m.winnerId = a || b; m.loserId = m.playerAId && m.playerBId ? (a ? m.playerBId : m.playerAId) : null; m.status = r === 0 && (!m.playerAId || !m.playerBId) ? 'bye' : 'walkover'; }
      }
    }
  }
  private beginMatch(room: Room, io: Server) {
    const s = room.gameState;
    this.resolveByes(room);
    for (let r = 0; r < s.bracket.length; r++) for (let i = 0; i < s.bracket[r].length; i++) {
      const m = s.bracket[r][i];
      if (m.status === 'pending' && m.playerAId && m.playerBId) {
        s.currentRound = r; s.currentMatch = i;
        s.playerAId = m.playerAId; s.playerBId = m.playerBId;
        s.phase = 'battle'; s.currentTurn = 'A'; s.votes = {}; s.rematchCount = 0; s.rematchNotice = '';
        s.currentMission = s.missions[s.missionIndex++ % s.missions.length];
        this.broadcastState(room, io); return;
      }
    }
    const winnerId = s.bracket.at(-1)[0].winnerId;
    this.endGame(room, { winnerId }, io);
  }
  private finishMatch(room: Room, winnerId: string, io: Server) {
    const s = room.gameState, m = s.bracket[s.currentRound][s.currentMatch];
    m.winnerId = winnerId; m.loserId = winnerId === m.playerAId ? m.playerBId : m.playerAId; m.status = 'done';
    if (!s.eliminatedPlayers.includes(m.loserId)) s.eliminatedPlayers.push(m.loserId);
    s.scores[winnerId] += 100; s.winnerId = winnerId; s.phase = 'result'; s.roundIndex++;
    this.resolveByes(room);
    this.broadcastState(room, io);
  }
  private tally(room: Room, io: Server) {
    const s = room.gameState;
    const voters = room.players.filter(p => p.id !== s.playerAId && p.id !== s.playerBId);
    if (!voters.every(p => s.votes[p.id])) return;
    const a = voters.filter(p => s.votes[p.id] === 'A').length, b = voters.filter(p => s.votes[p.id] === 'B').length;
    if (a === b && voters.length && s.rematchCount < 2) {
      s.rematchCount++; s.phase = 'battle'; s.currentTurn = 'A'; s.votes = {};
      s.currentMission = s.missions[s.missionIndex++ % s.missions.length];
      s.rematchNotice = '동점입니다. 새 미션으로 재대결합니다. 3회 연속 동점은 추첨으로 결정합니다.';
      this.broadcastState(room, io); return;
    }
    if (a === b) s.rematchNotice = voters.length ? '3회 연속 동점으로 추첨하여 승자를 결정했습니다.' : '관전자가 없어 추첨으로 승자를 결정했습니다.';
    this.finishMatch(room, a === b ? Math.random() < 0.5 ? s.playerAId : s.playerBId : a > b ? s.playerAId : s.playerBId, io);
  }
  handleAction(room: Room, playerId: string, action: GameAction, io: Server) {
    const s = room.gameState;
    if (!s) return;
    if ((action.type === 'start_tournament' && s.phase === 'bracket' || action.type === 'next_match' && s.phase === 'result') && playerId === room.hostId) { this.beginMatch(room, io); return; }
    if (action.type === 'finish_voice' && s.phase === 'battle') {
      if (playerId !== (s.currentTurn === 'A' ? s.playerAId : s.playerBId)) return;
      if (s.currentTurn === 'A') s.currentTurn = 'B';
      else { s.phase = 'voting'; s.votes = {}; this.tally(room, io); }
      this.broadcastState(room, io);
    }
    if (action.type === 'vote_voice' && s.phase === 'voting') {
      if ([s.playerAId, s.playerBId].includes(playerId) || !['A','B'].includes(action.payload?.choice)) return;
      s.votes[playerId] = action.payload.choice;
      this.tally(room, io); this.broadcastState(room, io);
    }
  }
  onPlayerLeave(room: Room, playerId: string, io: Server) {
    const s = room.gameState;
    if (!s) return;
    s.departed.push(playerId);
    if (!s.eliminatedPlayers.includes(playerId)) s.eliminatedPlayers.push(playerId);
    delete s.votes[playerId];
    if (['battle','voting'].includes(s.phase) && [s.playerAId,s.playerBId].includes(playerId)) {
      this.finishMatch(room, s.playerAId === playerId ? s.playerBId : s.playerAId, io);
      s.bracket[s.currentRound][s.currentMatch].status = 'walkover';
    }
    this.resolveByes(room);
    if (s.phase === 'voting') this.tally(room, io);
    if (room.players.length <= 1) this.endGame(room, { winnerId: room.players[0]?.id || null }, io);
    else this.broadcastState(room, io);
  }
}
