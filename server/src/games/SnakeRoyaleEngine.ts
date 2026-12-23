import { BaseEngine, GameAction } from './BaseEngine';
import { Room } from '../../../shared/types';
import { Server } from 'socket.io';

export class SnakeRoyaleEngine extends BaseEngine {
  onStart(room: Room): any {
    const n = room.players.length;
    const gridSize = n <= 4 ? 22 : n <= 8 ? 30 : 38;
    const center = Math.floor(gridSize / 2), radius = Math.floor(gridSize / 2) - 5;
    const colors = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4', '#EAB308', '#A3E635', '#FB923C', '#F472B6', '#818CF8'];
    const snakes: Record<string, any> = {};
    room.players.forEach((p, i) => {
      const angle = Math.PI * 2 * i / n;
      const x = Math.round(center + radius * Math.cos(angle)), y = Math.round(center + radius * Math.sin(angle));
      const dx = -Math.sin(angle), dy = Math.cos(angle);
      const direction = Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 'RIGHT' : 'LEFT' : dy > 0 ? 'DOWN' : 'UP';
      const offsetX = direction === 'RIGHT' ? -1 : direction === 'LEFT' ? 1 : 0;
      const offsetY = direction === 'DOWN' ? -1 : direction === 'UP' ? 1 : 0;
      snakes[p.id] = { id: p.id, name: p.name, avatar: p.avatar, color: colors[i % colors.length], direction, nextDirection: direction, alive: true, body: [0,1,2].map(k => ({ x: x + offsetX * k, y: y + offsetY * k })) };
    });
    room.gameState = { phase: 'countdown', countdownSec: 3, startedAt: Date.now(), gridSize, snakes, alivePlayers: room.players.map(p => p.id), appleStats: Object.fromEntries(room.players.map(p => [p.id,0])), apples: [], zoneInset: 0, shrinkStartsSec: 20, shrinkIntervalSec: 8, nextShrinkAt: 0, lastTickAt: 0, winnerId: null };
    this.fillApples(room);
    return room.gameState;
  }
  handleAction(room: Room, playerId: string, action: GameAction, io: Server): void {
    const s = room.gameState;
    if (!s || !['countdown', 'playing'].includes(s.phase)) return;
    if (['change_dir', 'change_direction', 'move_dir'].includes(action.type)) {
      const direction = action.payload?.direction || action.payload?.dir;
      const snake = s.snakes[playerId];
      const opposite: Record<string, string> = { UP: 'DOWN', DOWN: 'UP', LEFT: 'RIGHT', RIGHT: 'LEFT' };
      if (snake?.alive && opposite[direction] && opposite[direction] !== snake.direction) snake.nextDirection = direction;
    }
  }
  tick(room: Room, io: Server) {
    const s = room.gameState, now = Date.now();
    if (!s || room.status !== 'playing') return;
    if (s.phase === 'countdown') {
      const remaining = Math.max(0, 3 - Math.floor((now - s.startedAt) / 1000));
      if (s.countdownSec !== remaining) {
        s.countdownSec = remaining;
        if (!remaining) { s.phase = 'playing'; s.startedAt = now; s.lastTickAt = now; s.nextShrinkAt = now + s.shrinkStartsSec * 1000; }
        this.broadcastState(room, io);
      }
      return;
    }
    if (s.phase !== 'playing' || now - s.lastTickAt < 150) return;
    s.lastTickAt = now;
    const elapsed = (now - s.startedAt) / 1000;
    s.zoneInset = elapsed < s.shrinkStartsSec ? 0 : Math.min(Math.ceil(s.gridSize / 2), 1 + Math.floor((elapsed - s.shrinkStartsSec) / s.shrinkIntervalSec));
    s.nextShrinkAt = s.startedAt + (s.shrinkStartsSec + s.zoneInset * s.shrinkIntervalSec) * 1000;
    const inside = (p: any) => p.x >= s.zoneInset && p.y >= s.zoneInset && p.x < s.gridSize - s.zoneInset && p.y < s.gridSize - s.zoneInset;
    s.apples = s.apples.filter(inside);
    const living = Object.values(s.snakes).filter((v: any) => v.alive) as any[];
    const proposed: Record<string, any[]> = {};
    const ate = new Set<string>();
    for (const snake of living) {
      snake.direction = snake.nextDirection;
      const h = { ...snake.body[0] };
      if (snake.direction === 'UP') h.y--; if (snake.direction === 'DOWN') h.y++;
      if (snake.direction === 'LEFT') h.x--; if (snake.direction === 'RIGHT') h.x++;
      if (s.apples.some((a: any) => a.x === h.x && a.y === h.y)) ate.add(snake.id);
      proposed[snake.id] = [h, ...snake.body];
      if (!ate.has(snake.id)) proposed[snake.id].pop();
    }
    for (const snake of living) {
      const h = proposed[snake.id][0];
      snake.alive = inside(h) && !living.some(other => proposed[other.id].some((p, i) => (other.id !== snake.id || i > 0) && p.x === h.x && p.y === h.y));
    }
    for (const snake of living) {
      snake.body = proposed[snake.id];
      if (snake.alive && ate.has(snake.id)) {
        s.appleStats[snake.id]++;
        s.apples = s.apples.filter((a: any) => a.x !== snake.body[0].x || a.y !== snake.body[0].y);
      }
    }
    s.alivePlayers = living.filter(snake => snake.alive).map(snake => snake.id);
    if (this.finishIfNeeded(room, io)) return;
    this.fillApples(room);
    this.broadcastState(room, io);
  }
  private fillApples(room: Room) {
    const s = room.gameState;
    const occupied = new Set<string>(s.apples.map((p: any) => `${p.x},${p.y}`));
    Object.values(s.snakes).forEach((snake: any) => { if (snake.alive) snake.body.forEach((p: any) => occupied.add(`${p.x},${p.y}`)); });
    const free: any[] = [];
    for (let x = s.zoneInset; x < s.gridSize - s.zoneInset; x++) for (let y = s.zoneInset; y < s.gridSize - s.zoneInset; y++) if (!occupied.has(`${x},${y}`)) free.push({ x, y });
    while (s.apples.length < Math.max(4, room.players.length + 2) && free.length) s.apples.push(free.splice(Math.floor(Math.random() * free.length), 1)[0]);
  }
  private finishIfNeeded(room: Room, io: Server): boolean {
    const s = room.gameState;
    if (s.alivePlayers.length > 1) return false;
    this.endGame(room, { winnerId: s.alivePlayers[0] || null, appleStats: s.appleStats }, io);
    return true;
  }
  onPlayerLeave(room: Room, playerId: string, io: Server) {
    const s = room.gameState;
    if (!s) return;
    if (s.snakes[playerId]) s.snakes[playerId].alive = false;
    s.alivePlayers = s.alivePlayers.filter((id: string) => id !== playerId);
    if (!this.finishIfNeeded(room, io)) this.broadcastState(room, io);
  }
}
