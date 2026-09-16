// server/src/games/BaseEngine.ts
import { Room } from '../../../shared/types';
import { Server } from 'socket.io';
import { publicRoom, publicState } from './PublicState';

export interface GameAction {
  type: string;
  payload?: any;
}

export abstract class BaseEngine {
  abstract onStart(room: Room, customPackData?: any): any;
  abstract handleAction(room: Room, playerId: string, action: GameAction, io: Server): void;
  abstract onPlayerLeave(room: Room, playerId: string, io: Server): void;

  finishAfterDeparture(room: Room, results: any, io: Server) {
    this.endGame(room, results, io);
  }

  sync(room: Room, io: Server) { this.broadcastState(room, io); }

  protected broadcastState(room: Room, io: Server) {
    for (const p of room.players) io.to(p.socketId).emit('game:state-sync', publicState(room, p.id));
  }

  protected endGame(room: Room, results: any, io: Server) {
    room.status = 'ended';
    if (room.gameState) {
      room.gameState.phase = 'gameEnd';
      if (results) {
        Object.assign(room.gameState, results);
      }
    }
    for (const p of room.players) io.to(p.socketId).emit('game:ended', { room: publicRoom(room, p.id), results: publicState(room, p.id) });
    this.broadcastState(room, io);
  }
}
