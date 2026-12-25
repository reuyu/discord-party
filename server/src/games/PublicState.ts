import { Room } from '../../../shared/types';

// Never send authoritative state directly, including inside room lifecycle events.
export function publicState(room: Room, playerId: string): any {
  if (!room.gameState) return room.gameState;
  const s = JSON.parse(JSON.stringify(room.gameState));
  const ended = room.status === 'ended' || s.phase === 'gameEnd';
  const own = (record: any) => record?.[playerId] === undefined ? {} : { [playerId]: record[playerId] };
  const submitted = (record: any) => Object.fromEntries(Object.keys(record || {}).map(id => [id, id === playerId ? record[id] : true]));
  switch (room.gameId) {
    case 'liar-game':
      if (!ended) {
        if (s.liarId === playerId) delete s.secretWord;
        else if (s.phase !== 'liarGuess') s.liarId = null;
        s.votes = submitted(s.votes);
      }
      break;
    case 'smart-mafia':
      if (!ended) {
        const myRole = s.roles[playerId];
        s.roles = Object.fromEntries(Object.entries(s.roles).filter(([id, role]) => id === playerId || (myRole === 'mafia' && role === 'mafia')));
        s.nightActions = {
          policeResults: own(s.nightActions.policeResults),
          policeTarget: myRole === 'police' ? s.nightActions.policeTarget : undefined,
          mafiaTarget: myRole === 'mafia' ? s.nightActions.mafiaTarget : undefined,
          doctorTarget: myRole === 'doctor' ? s.nightActions.doctorTarget : undefined
        };
      }
      break;
    case 'fake-artist':
      if (!ended) {
        if (s.fakeArtistId === playerId) { delete s.secretWord; delete s.targetWord; }
        else if (s.phase !== 'fake_guess') s.fakeArtistId = null;
        s.votes = submitted(s.votes);
      }
      break;
    case 'black-and-white':
      s.tiles = own(s.tiles);
      for (const key of ['leadPlayedTile', 'followPlayedTile']) if (s[key]) delete s[key].num;
      break;
    case 'taboo-talk':
      delete s.roundStartTaboos;
      if (!ended) { delete s.userTaboos[playerId]; s.currentRoundSubmissions = submitted(s.currentRoundSubmissions); }
      break;
    case 'anonymous-exposed':
      delete s.drafts;
      s.submissions = submitted(s.submissions);
      break;
    case 'memory-forgers':
      delete s.drafts;
      delete s.prompts;
      if (!ended) {
        if (s.phase === 'writing') {
          s.submissions = submitted(s.submissions);
        } else if (s.phase === 'interrogation') {
          s.votes = submitted(s.votes);
          s.shuffledEntries = (s.shuffledEntries || []).map((e: any) => ({
            entryId: e.entryId,
            text: e.text,
            isMine: e.authorId === playerId
          }));
        }
      }
      break;
    case 'chosung-quiz':
      if (s.phase === 'guessing' && s.presenterId !== playerId) delete s.answer;
      break;
    case 'blind-drawing':
      delete s.prompts;
      if (s.phase === 'drawing' && s.drawerId !== playerId) delete s.targetWord;
      break;
    case 'zoom-quiz':
      delete s.items;
      if (s.phase === 'zooming') { delete s.currentItem.answer; delete s.currentItem.aliases; }
      break;
    case 'trivia-quiz':
      delete s.questions;
      if (s.phase === 'question') {
        delete s.currentQuestion.answerIndex; delete s.currentQuestion.explanation;
        s.answers = {};
      }
      break;
    case 'balance-debate':
      if (s.phase === 'vote1') s.votesPhase1 = submitted(s.votesPhase1);
      break;
    case 'voice-battle':
      delete s.missions;
      if (s.phase === 'voting') s.votes = submitted(s.votes);
      break;
    case 'five-sec-rule':
      delete s.missions;
      break;
    case 'relay-novel':
      delete s.drafts;
      if (s.phase === 'writing') {
        s.currentSubmissions = submitted(s.currentSubmissions);
        for (const id of Object.keys(s.novels)) {
          if (s.schedule[id]?.[s.step - 1] !== playerId) delete s.novels[id];
          else s.novels[id].sentences = s.novels[id].sentences.slice(-1);
        }
      }
      break;
  }
  return s;
}

export function publicRoom(room: Room, playerId: string): Room {
  const { customPackData, ...options } = room.settings.extraOptions || {};
  return { ...room, players: room.players.map(p => ({ ...p, socketId: '' })), settings: { ...room.settings, extraOptions: options }, gameState: publicState(room, playerId) };
}
