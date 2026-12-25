// server/src/games/MemoryForgersEngine.ts
import { BaseEngine, GameAction } from './BaseEngine';
import { Room } from '../../../shared/types';
import { Server } from 'socket.io';

const MEMORY_PROMPTS: string[] = [
  '초등학생 때 벌어진 가장 어이없었던 흑역사 사건은?',
  '혼자 집에 있을 때 저질렀던 제일 황당한 짓은?',
  '가족 여행이나 수련회에서 겪은 잊지 못할 사고는?',
  '알바나 학교에서 식은땀이 쫙 났던 레전드 실수는?',
  '밤늦게 배고파서 만들어 먹은 최악의 괴식 조합은?',
  '처음 만난 사람 앞에서 내뱉은 역대급 말실수는?',
  '잠결에 또는 반수면 상태에서 저지른 기상천외한 행동은?',
  '어릴 때 철석같이 믿었던 황당한 착각이나 미신은?',
  '버스·지하철에서 너무 졸거나 딴생각하다 겪은 대참사는?',
  '엄마·아빠한테 몰래 숨겼다가 결국 들킨 레전드 사건은?',
  '좋아하는 사람 앞에서 폼 잡다가 망신당한 순간은?',
  '중고거래나 쇼핑하다가 겪은 가장 어이없는 에피소드는?',
  '화장실과 관련된 가장 긴박하고 아찔했던 기억은?',
  '시험 기간이나 마감 직전에 해본 가장 쓸데없는 딴짓은?',
  '음식을 시키거나 요리하다가 벌어진 대참사 썰은?',
  '동물(강아지·고양이·비둘기 등)에게 당한 황당한 사건은?',
  '내 인생에서 가장 무서웠던 오해나 착각의 순간은?',
  '사진 찍거나 영상 통화하다가 겪은 대환장 방송사고는?',
  '술자리 또는 회식에서 가장 기억에 남는 웃픈 해프닝은?',
  '게임하다가 현실까지 영향을 끼친 웃긴 실수는?',
  '친구 생일이나 깜짝 이벤트 준비하다 망한 기억은?',
  '길 가다가 모르는 사람을 착각해서 벌어진 대참사는?',
  '어릴 때 용돈 모아서 충동구매한 가장 쓸모없는 물건은?',
  '노래방이나 무대에서 마이크 잡고 겪은 최대 위기는?',
  '비 오는 날 또는 눈 오는 날 겪은 최악의 이동 사고는?',
  '꿈을 현실로 착각해서 아침에 저지른 황당한 행동은?',
  'SNS나 단톡방에 잘못 올려서 심장 멎을 뻔한 실수는?',
  '미용실에서 망하고 집에 돌아와 거울 본 최악의 순간은?',
  '체육 시간이나 운동하다가 벌어진 민망한 에피소드는?',
  '새벽 감성에 취해서 저지른 제일 후회되는 행동은?'
];

const FALLBACK_MEMORIES: string[] = [
  '아무도 안 볼 줄 알고 춤추다가 창문에 비친 경비 아저씨랑 눈 마주쳤음',
  '컵라면 물 붓고 3분 기다리려다 깜빡 잠들어서 다음 날 떡이 된 걸 먹음',
  '모르는 사람 뒷모습을 친구로 착각하고 등짝을 호쾌하게 때렸음',
  '엘리베이터에서 혼잣말로 연습하던 대사를 버튼 누른 사람한테 말해버림',
  '우산 쓰고 뛰어갔는데 정작 가방 지퍼가 활짝 열려 있었음',
  '배달 요청사항에 농담을 적었는데 기사님이 진짜로 진지하게 해주고 가셨음'
];

interface ForgedEntry {
  entryId: string;
  authorId: string;
  text: string;
  isReal: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export class MemoryForgersEngine extends BaseEngine {
  onStart(room: Room): any {
    const players = room.players;
    const totalRounds = Math.max(1, Math.min(Number(room.settings.rounds) || Math.min(players.length, 4), 10));
    const protagonistOrder = shuffle(players.map(p => p.id));
    const prompts = shuffle(MEMORY_PROMPTS);
    const scores: Record<string, number> = {};
    players.forEach(p => { scores[p.id] = 0; });

    room.gameState = {
      phase: 'writing', // writing -> interrogation -> round_result -> gameEnd
      roundIndex: 0,
      totalRounds,
      protagonistOrder,
      protagonistId: protagonistOrder[0],
      prompts,
      prompt: prompts[0],
      submissions: {} as Record<string, string>,
      drafts: {} as Record<string, string>,
      shuffledEntries: [] as ForgedEntry[],
      votes: {} as Record<string, string>, // voterId -> entryId
      scores,
      roundBreakdown: null as any,
      writingTimerSec: 35,
      interrogationTimerSec: 45,
      startedAt: Date.now()
    };

    return room.gameState;
  }

  private enterInterrogation(room: Room, io: Server): void {
    const state = room.gameState;
    if (!state) return;

    const rawEntries: { authorId: string; text: string; isReal: boolean }[] = room.players.map((p, idx) => {
      const submitted = (state.submissions[p.id] || '').trim();
      const draft = (state.drafts?.[p.id] || '').trim();
      const fallback = FALLBACK_MEMORIES[(state.roundIndex + idx) % FALLBACK_MEMORIES.length];
      return {
        authorId: p.id,
        text: (submitted || draft || fallback).slice(0, 140),
        isReal: p.id === state.protagonistId
      };
    });

    const mixed = shuffle(rawEntries).map((item, i) => ({
      entryId: `e${i}`,
      ...item
    }));

    state.shuffledEntries = mixed;
    state.votes = {};
    state.drafts = {};
    state.phase = 'interrogation';
    state.startedAt = Date.now();
    this.broadcastState(room, io);
  }

  private revealTruth(room: Room, io: Server): void {
    const state = room.gameState;
    if (!state || state.phase === 'round_result' || state.phase === 'gameEnd') return;

    const entries: ForgedEntry[] = state.shuffledEntries || [];
    const realEntry = entries.find(e => e.isReal);
    const nonProtagonists = room.players.filter(p => p.id !== state.protagonistId);
    const deltas: Record<string, number> = {};
    room.players.forEach(p => { deltas[p.id] = 0; });

    let foundCount = 0;
    const entryDetails = entries.map(e => {
      const voterIds = Object.entries(state.votes as Record<string, string>)
        .filter(([_, entryId]) => entryId === e.entryId)
        .map(([voterId]) => voterId);

      if (e.isReal) {
        voterIds.forEach(vid => {
          deltas[vid] = (deltas[vid] || 0) + 100;
          foundCount++;
        });
      } else {
        deltas[e.authorId] = (deltas[e.authorId] || 0) + voterIds.length * 120;
      }

      return {
        entryId: e.entryId,
        authorId: e.authorId,
        text: e.text,
        isReal: e.isReal,
        voterIds
      };
    });

    if (room.players.some(p => p.id === state.protagonistId)) {
      if (nonProtagonists.length > 0 && foundCount === nonProtagonists.length) {
        deltas[state.protagonistId] = (deltas[state.protagonistId] || 0) + 40;
      } else if (foundCount === 0) {
        deltas[state.protagonistId] = (deltas[state.protagonistId] || 0) + 50;
      } else {
        deltas[state.protagonistId] = (deltas[state.protagonistId] || 0) + 80;
      }
    }

    Object.entries(deltas).forEach(([pid, pts]) => {
      state.scores[pid] = (state.scores[pid] || 0) + pts;
    });

    state.roundBreakdown = {
      realEntryId: realEntry?.entryId || null,
      entries: entryDetails,
      deltas
    };
    state.phase = 'round_result';
    this.broadcastState(room, io);
  }

  private finishGame(room: Room, io: Server): void {
    const state = room.gameState;
    if (!state) return;
    const sorted = [...room.players].sort((a, b) => (state.scores[b.id] || 0) - (state.scores[a.id] || 0));
    const topScore = sorted[0] ? (state.scores[sorted[0].id] || 0) : 0;
    const topPlayers = sorted.filter(p => (state.scores[p.id] || 0) === topScore);
    const winnerId = topPlayers.length === 1 ? topPlayers[0].id : null;
    state.phase = 'gameEnd';
    this.endGame(room, { winnerId, scores: { ...state.scores } }, io);
  }

  handleAction(room: Room, playerId: string, action: GameAction, io: Server): void {
    const state = room.gameState;
    if (!state) return;

    // 1. 비공개 초안 저장 (시간 초과 시 제출 유지용)
    if (action.type === 'update_draft' && state.phase === 'writing') {
      if (state.submissions[playerId]) return;
      const text = String(action.payload?.text || '').trim().slice(0, 140);
      if (!state.drafts) state.drafts = {};
      if (text) state.drafts[playerId] = text;
      else delete state.drafts[playerId];
      return;
    }

    // 2. 기억 제출 (주인공 = 진짜, 친구들 = 조작된 가짜)
    if (action.type === 'submit_memory' && state.phase === 'writing') {
      if (state.submissions[playerId]) return;
      const text = String(action.payload?.text || '').trim().slice(0, 140);
      if (!text) return;
      state.submissions[playerId] = text;
      if (state.drafts) delete state.drafts[playerId];

      const allSubmitted = room.players.every(p => Boolean(state.submissions[p.id]));
      if (allSubmitted) {
        this.enterInterrogation(room, io);
      } else {
        this.broadcastState(room, io);
      }
      return;
    }

    // 3. 작성 시간 초과 (서버 시계 전용)
    if (action.type === 'timeout_writing' && state.phase === 'writing') {
      this.enterInterrogation(room, io);
      return;
    }

    // 4. 진짜 기억 투표 (주인공 제외, 본인 조작 기억 제외)
    if (action.type === 'vote_memory' && state.phase === 'interrogation') {
      if (playerId === state.protagonistId) return;
      const entryId = String(action.payload?.entryId || '');
      const targetEntry = (state.shuffledEntries as ForgedEntry[]).find(e => e.entryId === entryId);
      if (!targetEntry || targetEntry.authorId === playerId) return;

      state.votes[playerId] = entryId;
      const voters = room.players.filter(p => p.id !== state.protagonistId);
      if (voters.length > 0 && voters.every(p => Boolean(state.votes[p.id]))) {
        this.revealTruth(room, io);
      } else {
        this.broadcastState(room, io);
      }
      return;
    }

    // 5. 방장 조기 진실 공개 또는 추궁 시간 초과
    if ((action.type === 'host_reveal_truth' && playerId === room.hostId) || action.type === 'timeout_interrogation') {
      if (state.phase === 'interrogation') {
        this.revealTruth(room, io);
      }
      return;
    }

    // 6. 다음 라운드 또는 최종 종료 (방장 전용)
    if (action.type === 'next_round' && playerId === room.hostId && state.phase === 'round_result') {
      if (state.roundIndex + 1 >= state.totalRounds) {
        this.finishGame(room, io);
        return;
      }

      state.roundIndex += 1;
      const order: string[] = (state.protagonistOrder || []).filter((id: string) => room.players.some(p => p.id === id));
      const pool = order.length > 0 ? order : room.players.map(p => p.id);
      state.protagonistOrder = pool;
      state.protagonistId = pool[state.roundIndex % pool.length];
      state.prompt = state.prompts[state.roundIndex % state.prompts.length];
      state.submissions = {};
      state.drafts = {};
      state.shuffledEntries = [];
      state.votes = {};
      state.roundBreakdown = null;
      state.phase = 'writing';
      state.startedAt = Date.now();
      this.broadcastState(room, io);
    }
  }

  onPlayerLeave(room: Room, playerId: string, io: Server): void {
    const state = room.gameState;
    if (!state || state.phase === 'gameEnd') return;

    if (state.drafts) delete state.drafts[playerId];
    if (state.submissions) delete state.submissions[playerId];
    if (state.votes) delete state.votes[playerId];
    if (state.protagonistOrder) {
      state.protagonistOrder = state.protagonistOrder.filter((id: string) => id !== playerId);
    }

    if (state.phase === 'writing') {
      if (state.protagonistId === playerId && room.players.length > 0) {
        state.protagonistId = room.players[0].id;
      }
      if (room.players.length > 0 && room.players.every(p => Boolean(state.submissions[p.id]))) {
        this.enterInterrogation(room, io);
        return;
      }
    } else if (state.phase === 'interrogation') {
      if (state.protagonistId === playerId) {
        this.revealTruth(room, io);
        return;
      }
      const voters = room.players.filter(p => p.id !== state.protagonistId);
      if (voters.length > 0 && voters.every(p => Boolean(state.votes[p.id]))) {
        this.revealTruth(room, io);
        return;
      }
    }

    this.broadcastState(room, io);
  }
}
