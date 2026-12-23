// server/src/games/NoonchiGameEngine.ts
import { BaseEngine, GameAction } from './BaseEngine';
import { Room } from '../../../shared/types';
import { Server } from 'socket.io';

const CLASH_WINDOW_MS = 450;
const ROUND_TIMER_SEC = 15;
const INITIAL_LIVES = 3;

export class NoonchiGameEngine extends BaseEngine {
  onStart(room: Room): any {
    const lives: Record<string, number> = {};
    const scores: Record<string, number> = {};
    const alivePlayers: string[] = [];

    room.players.forEach(p => {
      lives[p.id] = INITIAL_LIVES;
      scores[p.id] = 0;
      alivePlayers.push(p.id);
    });

    room.gameState = {
      phase: 'playing', // playing -> clash | round_end -> gameEnd
      round: 1,
      currentNumber: 1,
      targetMaxNumber: alivePlayers.length,
      alivePlayers,
      lives,
      scores,
      calledHistory: [] as { playerId: string; num: number; timestamp: number }[],
      calledPlayerIds: [] as string[],
      lastClashPlayers: [] as string[],
      lastEventReason: '' as '' | 'clash' | 'slowest' | 'timeout',
      pendingFinishAt: null as number | null,
      timerSec: ROUND_TIMER_SEC,
      startedAt: Date.now(),
      winnerId: null as string | null
    };

    return room.gameState;
  }

  handleAction(room: Room, playerId: string, action: GameAction, io: Server): void {
    const state = room.gameState;
    if (!state) return;

    // 1. 충돌 또는 라운드 종료 후 다음 라운드 시작 (playing 아닐 때도 허용)
    if (action.type === 'next_round' && (state.phase === 'clash' || state.phase === 'round_end')) {
      state.round = (state.round || 1) + 1;
      state.currentNumber = 1;
      state.targetMaxNumber = state.alivePlayers.length;
      state.calledHistory = [];
      state.calledPlayerIds = [];
      state.lastClashPlayers = [];
      state.lastEventReason = '';
      state.pendingFinishAt = null;
      state.timerSec = ROUND_TIMER_SEC;
      state.phase = 'playing';
      state.startedAt = Date.now();
      this.broadcastState(room, io);
      return;
    }

    if (state.phase !== 'playing') return;

    // 2. 마지막 1인 대기(유예 창) 만료 -> 안 누른 꼴찌 하트 -1
    if (action.type === 'resolve_round') {
      const losers = state.alivePlayers.filter((id: string) => !state.calledPlayerIds.includes(id));
      losers.forEach((id: string) => {
        state.lives[id] = Math.max(0, (state.lives[id] ?? INITIAL_LIVES) - 1);
      });
      state.lastClashPlayers = losers;
      state.lastEventReason = 'slowest';
      state.pendingFinishAt = null;
      state.phase = 'round_end';
      this.checkEliminations(room, io);
      return;
    }

    // 3. 라운드 제한시간 초과 -> 미제출 생존자 전원 하트 -1
    if (action.type === 'timeout_round') {
      const losers = state.alivePlayers.filter((id: string) => !state.calledPlayerIds.includes(id));
      losers.forEach((id: string) => {
        state.lives[id] = Math.max(0, (state.lives[id] ?? INITIAL_LIVES) - 1);
      });
      state.lastClashPlayers = losers;
      state.lastEventReason = 'timeout';
      state.pendingFinishAt = null;
      state.phase = 'round_end';
      this.checkEliminations(room, io);
      return;
    }

    // 4. 생존자의 [숫자 외치기] 액션 (중복 외침 방지)
    if (action.type === 'call_number') {
      if (!state.alivePlayers.includes(playerId)) return;
      if (state.calledPlayerIds.includes(playerId)) return;

      const now = Date.now();
      const lastCall = state.calledHistory[state.calledHistory.length - 1];

      // 직전 외침과 450ms 이내 동시 클릭 -> 충돌(Clash)!
      if (lastCall && now - lastCall.timestamp < CLASH_WINDOW_MS) {
        const recentIds = state.calledHistory
          .filter((c: any) => now - c.timestamp < CLASH_WINDOW_MS)
          .map((c: any) => c.playerId);
        const clashPlayerIds = Array.from(new Set([...recentIds, playerId]));

        clashPlayerIds.forEach(id => {
          state.lives[id] = Math.max(0, (state.lives[id] ?? INITIAL_LIVES) - 1);
        });

        state.lastClashPlayers = clashPlayerIds;
        state.lastEventReason = 'clash';
        state.pendingFinishAt = null;
        state.phase = 'clash';
        this.checkEliminations(room, io);
        return;
      }

      // 정상 외침
      const calledNumber = state.currentNumber;
      state.calledHistory.push({
        playerId,
        num: calledNumber,
        timestamp: now
      });
      state.calledPlayerIds.push(playerId);
      state.scores[playerId] = (state.scores[playerId] || 0) + 10;
      state.currentNumber++;

      // 꼴찌 1명만 남았을 때 유예 창(450ms) 설정 -> 동시 클릭 충돌 감지 보장
      if (state.calledPlayerIds.length >= state.alivePlayers.length - 1) {
        state.pendingFinishAt = now + CLASH_WINDOW_MS;
      }

      this.broadcastState(room, io);
    }
  }

  private checkEliminations(room: Room, io: Server): void {
    const state = room.gameState;
    state.alivePlayers = state.alivePlayers.filter((id: string) => (state.lives[id] || 0) > 0);

    if (state.alivePlayers.length <= 1) {
      const winnerId = state.alivePlayers[0] || null;
      state.winnerId = winnerId;
      state.phase = 'gameEnd';
      if (winnerId) {
        state.scores[winnerId] = (state.scores[winnerId] || 0) + 50;
      }
      this.endGame(room, { winnerId, lives: state.lives, scores: state.scores }, io);
      return;
    }

    this.broadcastState(room, io);
  }

  onPlayerLeave(room: Room, playerId: string, io: Server): void {
    const state = room.gameState;
    if (!state) return;

    state.alivePlayers = state.alivePlayers.filter((id: string) => id !== playerId);
    state.calledPlayerIds = (state.calledPlayerIds || []).filter((id: string) => id !== playerId);
    state.targetMaxNumber = state.alivePlayers.length;

    if (state.alivePlayers.length <= 1) {
      this.checkEliminations(room, io);
      return;
    }

    if (
      state.phase === 'playing' &&
      state.calledPlayerIds.length >= state.alivePlayers.length - 1 &&
      !state.pendingFinishAt
    ) {
      state.pendingFinishAt = Date.now() + CLASH_WINDOW_MS;
    }

    this.broadcastState(room, io);
  }
}
