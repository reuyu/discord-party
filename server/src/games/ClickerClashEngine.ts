// server/src/games/ClickerClashEngine.ts
import { BaseEngine, GameAction } from './BaseEngine';
import { Room } from '../../../shared/types';
import { Server } from 'socket.io';

export class ClickerClashEngine extends BaseEngine {
  private lastClickAt = new WeakMap<Room, Record<string, number>>();

  onStart(room: Room): any {
    const clicks: Record<string, number> = {};
    room.players.forEach(p => { clicks[p.id] = 0; });
    this.lastClickAt.set(room, {});

    const timeLimitSec = 10; // 10초 스피드 연타
    const countdownSec = 3; // 3, 2, 1 시스템 카운트다운

    room.gameState = {
      phase: 'countdown', // countdown -> battle -> gameEnd
      clicks,
      countdownSec,
      timeLimitSec,
      winnerId: null as string | null,
      startedAt: Date.now() + 3000
    };

    return room.gameState;
  }

  handleAction(room: Room, playerId: string, action: GameAction, io: Server): void {
    const state = room.gameState;
    if (!state) return;

    // 1. 배틀 시작 (카운트다운 완료 시)
    if (action.type === 'start_battle' && state.phase === 'countdown') {
      state.phase = 'battle';
      state.startedAt = Date.now();


      this.broadcastState(room, io);
      return;
    }

    // 2. 스페이스바 / 마우스 / 터치 연타 액션 (초당 40회 이상 매크로 방어)
    if (action.type === 'click' && state.phase === 'battle') {
      const now = Date.now();
      let map = this.lastClickAt.get(room);
      if (!map) {
        map = {};
        this.lastClickAt.set(room, map);
      }
      if (now - (map[playerId] || 0) < 25) return;
      map[playerId] = now;
      state.clicks[playerId] = (state.clicks[playerId] || 0) + 1;
      this.broadcastState(room, io);
      return;
    }

    // 3. 10초 타이머 만료 -> 최종 승자 판정
    if (action.type === 'timeout_battle' && state.phase === 'battle') {
      this.finishBattle(room, io);
    }
  }

  private finishBattle(room: Room, io: Server) {
    const state = room.gameState;
    if (!state || state.phase === 'gameEnd') return;

    const entries = Object.entries(state.clicks || {}).map(([pId, count]) => [pId, Number(count) || 0] as const);
    const maxClicks = entries.length > 0 ? Math.max(...entries.map(([, c]) => c)) : 0;
    const winners = entries.filter(([, c]) => c === maxClicks).map(([pId]) => pId);
    const winnerId = winners.length === 1 ? winners[0] : null;

    state.phase = 'gameEnd';
    state.winnerId = winnerId;
    state.scores = { ...state.clicks };
    this.endGame(room, { winnerId, clicks: state.clicks, scores: state.scores }, io);
  }

  onPlayerLeave(room: Room, playerId: string, io: Server): void {
    delete room.gameState?.clicks?.[playerId];
    this.broadcastState(room, io);
  }
}
