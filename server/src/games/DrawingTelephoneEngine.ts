// server/src/games/DrawingTelephoneEngine.ts
import { BaseEngine, GameAction } from './BaseEngine';
import { Room } from '../../../shared/types';
import { Server } from 'socket.io';

export type TelephoneStepKind = 'prompt' | 'draw' | 'guess';

export interface TelephoneEntry {
  step: number;
  kind: TelephoneStepKind;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
}

export interface TelephoneAlbum {
  originAuthorId: string;
  originAuthorName: string;
  originAuthorAvatar: string;
  entries: TelephoneEntry[];
}

const PROMPT_TIMER_SEC = 25;
const DRAW_TIMER_SEC = 35;
const GUESS_TIMER_SEC = 25;
const MAX_STEPS = 5;
const MAX_IMAGE_LEN = 180000;
const MAX_TEXT_LEN = 120;

const FALLBACK_PROMPTS = [
  '화장실 급한 아이언맨',
  '치킨 훔쳐 먹는 펭귄',
  '월요일 아침 출근하는 좀비',
  '소개팅 망친 외계인',
  '라면 끓이는 공룡',
  '지하철 놓친 스파이더맨',
  '로또 1등 당첨된 강아지',
  '코딩하다 화난 고양이',
  '배달 늦어서 우는 토끼',
  '시험 망치고 춤추는 오리',
  '노래방 마이크 안 놓는 사자',
  '버스에서 졸다가 내릴 역 놓친 기린',
  '다이어트 결심하고 피자 시키는 곰',
  '모기 잡다 선풍기 부순 닌자',
  '헬스장 첫날 런닝머신에서 날아간 판다',
  '비밀 요원인데 양말 짝짝이인 여우',
  '우주선 주차하다 긁은 로봇',
  '비 오는 날 아이스크림 떨어뜨린 유령',
  '카페에서 노트북 쏟은 마법사',
  '단체사진 찍는데 눈 감은 호랑이'
];

export class DrawingTelephoneEngine extends BaseEngine {
  private getStepKind(step: number): TelephoneStepKind {
    if (step === 1) return 'prompt';
    return step % 2 === 0 ? 'draw' : 'guess';
  }

  private sanitizeContent(kind: TelephoneStepKind, raw: unknown): string | null {
    if (typeof raw !== 'string') return null;
    if (kind === 'draw') {
      if (raw.startsWith('data:image/') && raw.length <= MAX_IMAGE_LEN) return raw;
      return null;
    }
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith('data:image/')) return null;
    return trimmed.slice(0, MAX_TEXT_LEN);
  }

  private matchesCurrentStep(state: any, payload: any): boolean {
    if (payload?.step !== undefined && payload.step !== state.step) return false;
    if (payload?.kind !== undefined && payload.kind !== state.stepKind) return false;
    return true;
  }

  private recomputeScores(state: any): void {
    const scores: Record<string, number> = {};
    const albums = Object.values(state.albums || {}) as TelephoneAlbum[];
    for (const album of albums) {
      scores[album.originAuthorId] = scores[album.originAuthorId] ?? 0;
      for (const entry of album.entries || []) {
        scores[entry.authorId] = scores[entry.authorId] ?? 0;
      }
    }

    const albumLikes = (state.albumLikes || {}) as Record<string, string[]>;
    for (const [albumId, likers] of Object.entries(albumLikes)) {
      const album = state.albums?.[albumId] as TelephoneAlbum | undefined;
      if (!album || !Array.isArray(likers) || likers.length === 0) continue;
      const likeCount = likers.length;
      const contributors = new Set<string>(album.entries.map(e => e.authorId));
      contributors.forEach(authorId => {
        scores[authorId] = (scores[authorId] || 0) + likeCount * 30;
      });
      scores[album.originAuthorId] = (scores[album.originAuthorId] || 0) + likeCount * 20;
    }

    state.scores = scores;
  }

  onStart(room: Room): any {
    const playerIds = room.players.map(p => p.id);
    const n = playerIds.length;
    const totalSteps = Math.min(Math.max(3, n), MAX_STEPS);

    const albums: Record<string, TelephoneAlbum> = {};
    const schedule: Record<string, string[]> = {};
    const albumLikes: Record<string, string[]> = {};
    const scores: Record<string, number> = {};

    room.players.forEach((p, i) => {
      albums[p.id] = {
        originAuthorId: p.id,
        originAuthorName: p.name,
        originAuthorAvatar: p.avatar,
        entries: []
      };
      schedule[p.id] = Array.from({ length: totalSteps }, (_, stepIdx) => playerIds[(i + stepIdx) % n]);
      albumLikes[p.id] = [];
      scores[p.id] = 0;
    });

    room.gameState = {
      phase: 'playing', // playing -> showcase -> gameEnd
      step: 1,
      totalSteps,
      stepKind: 'prompt' as TelephoneStepKind,
      albums,
      schedule,
      currentSubmissions: {} as Record<string, string>,
      drafts: {} as Record<string, string>,
      currentAlbumId: playerIds[0],
      revealIndex: 0,
      albumLikes,
      scores,
      winnerId: null as string | null,
      bestAlbumId: null as string | null,
      timerSec: PROMPT_TIMER_SEC,
      startedAt: Date.now()
    };

    return room.gameState;
  }

  handleAction(room: Room, playerId: string, action: GameAction, io: Server): void {
    const state = room.gameState;
    if (!state) return;

    // 1. 초안 저장 (타임아웃 시 작성 중인 문장/그림 자동 보존)
    if (action.type === 'update_draft' && state.phase === 'playing') {
      if (!this.matchesCurrentStep(state, action.payload)) return;
      if (!state.drafts) state.drafts = {};
      const cleaned = this.sanitizeContent(state.stepKind, action.payload?.content);
      if (cleaned) state.drafts[playerId] = cleaned;
      else if (state.stepKind !== 'draw') delete state.drafts[playerId];
      return;
    }

    // 2. 제출 확정
    if (action.type === 'submit_entry' && state.phase === 'playing') {
      if (!this.matchesCurrentStep(state, action.payload)) return;
      const cleaned = this.sanitizeContent(state.stepKind, action.payload?.content);
      if (!cleaned) return;

      state.currentSubmissions[playerId] = cleaned;
      if (state.drafts) delete state.drafts[playerId];

      const allSubmitted = room.players.every(p => state.currentSubmissions[p.id] !== undefined);
      if (allSubmitted) {
        this.advanceNextStep(room, io);
      } else {
        this.broadcastState(room, io);
      }
      return;
    }

    // 3. 제출 취소 및 수정
    if (action.type === 'cancel_submission' && state.phase === 'playing') {
      if (!this.matchesCurrentStep(state, action.payload)) return;
      delete state.currentSubmissions[playerId];
      this.broadcastState(room, io);
      return;
    }

    // 4. 제한시간 만료 -> 초안 우선 보존, 없을 때만 기본값
    if (action.type === 'timeout_step' && state.phase === 'playing') {
      room.players.forEach(p => {
        if (state.currentSubmissions[p.id] !== undefined) return;
        const draft = state.drafts?.[p.id];
        if (draft) {
          state.currentSubmissions[p.id] = draft;
        } else if (state.stepKind === 'prompt') {
          state.currentSubmissions[p.id] =
            FALLBACK_PROMPTS[Math.floor(Math.random() * FALLBACK_PROMPTS.length)];
        } else if (state.stepKind === 'draw') {
          state.currentSubmissions[p.id] = ''; // 백지 대참사
        } else {
          state.currentSubmissions[p.id] = '도대체 이게 뭐지...?';
        }
      });
      this.advanceNextStep(room, io);
      return;
    }

    // 5. 쇼케이스: 다음 장면 순차 공개 (방장 전용)
    if (action.type === 'reveal_next_entry' && state.phase === 'showcase') {
      if (playerId !== room.hostId) return;
      const album = state.albums?.[state.currentAlbumId] as TelephoneAlbum | undefined;
      if (!album) return;
      if (state.revealIndex < album.entries.length - 1) {
        state.revealIndex++;
        this.broadcastState(room, io);
      }
      return;
    }

    // 6. 쇼케이스: 특정 참가자 앨범 선택 (방장 전용)
    if (action.type === 'select_album' && state.phase === 'showcase') {
      if (playerId !== room.hostId) return;
      const albumId = action.payload?.albumId;
      if (albumId && state.albums?.[albumId]) {
        state.currentAlbumId = albumId;
        state.revealIndex = 0;
        this.broadcastState(room, io);
      }
      return;
    }

    // 7. 쇼케이스: 다음 참가자 앨범 이동 (방장 전용)
    if (action.type === 'next_album' && state.phase === 'showcase') {
      if (playerId !== room.hostId) return;
      const ids = Object.keys(state.albums || {});
      if (ids.length === 0) return;
      const idx = ids.indexOf(state.currentAlbumId);
      state.currentAlbumId = ids[(idx + 1) % ids.length];
      state.revealIndex = 0;
      this.broadcastState(room, io);
      return;
    }

    // 8. 쇼케이스: 앨범 좋아요 토글 (전원 가능)
    if (action.type === 'like_album' && state.phase === 'showcase') {
      const albumId = action.payload?.albumId || state.currentAlbumId;
      if (!albumId || !state.albums?.[albumId]) return;
      if (!state.albumLikes) state.albumLikes = {};
      if (!Array.isArray(state.albumLikes[albumId])) state.albumLikes[albumId] = [];
      const arr: string[] = state.albumLikes[albumId];
      const existing = arr.indexOf(playerId);
      if (existing >= 0) arr.splice(existing, 1);
      else arr.push(playerId);
      this.recomputeScores(state);
      this.broadcastState(room, io);
      return;
    }

    // 9. 최종 결과 화면 전환 (방장 전용)
    if (action.type === 'finish_game') {
      if (playerId !== room.hostId) return;
      this.recomputeScores(state);

      let bestAlbumId: string | null = null;
      let maxLikes = -1;
      for (const [albumId, likers] of Object.entries((state.albumLikes || {}) as Record<string, string[]>)) {
        const count = Array.isArray(likers) ? likers.length : 0;
        if (count > maxLikes) {
          maxLikes = count;
          bestAlbumId = albumId;
        }
      }

      const allZero = Object.values(state.scores || {}).every((v: any) => !v);
      if (allZero) {
        room.players.forEach(p => {
          state.scores[p.id] = 10;
        });
      }

      state.bestAlbumId = bestAlbumId;
      state.bestAlbumTitle = bestAlbumId ? state.albums?.[bestAlbumId]?.entries?.[0]?.content || '' : '';
      const sorted = [...room.players].sort((a, b) => (state.scores[b.id] || 0) - (state.scores[a.id] || 0));
      state.winnerId = bestAlbumId || sorted[0]?.id || null;
      state.phase = 'gameEnd';

      this.endGame(
        room,
        {
          albums: state.albums,
          albumLikes: state.albumLikes,
          scores: state.scores,
          winnerId: state.winnerId,
          bestAlbumId: state.bestAlbumId,
          bestAlbumTitle: state.bestAlbumTitle
        },
        io
      );
    }
  }

  private advanceNextStep(room: Room, io: Server): void {
    const state = room.gameState;
    const currentStepIdx = state.step - 1;
    const kind = state.stepKind as TelephoneStepKind;

    Object.keys(state.albums || {}).forEach(originId => {
      const assignedPlayerId = state.schedule?.[originId]?.[currentStepIdx];
      const author = room.players.find(p => p.id === assignedPlayerId);
      const rawContent = state.currentSubmissions[assignedPlayerId];
      const content =
        rawContent !== undefined
          ? rawContent
          : kind === 'draw'
          ? ''
          : kind === 'prompt'
          ? FALLBACK_PROMPTS[Math.floor(Math.random() * FALLBACK_PROMPTS.length)]
          : '도대체 이게 뭐지...?';

      state.albums[originId].entries.push({
        step: state.step,
        kind,
        authorId: assignedPlayerId,
        authorName: author?.name || '익명 화가',
        authorAvatar: author?.avatar || '🎨',
        content
      });
    });

    state.currentSubmissions = {};
    state.drafts = {};

    if (state.step >= state.totalSteps) {
      state.phase = 'showcase';
      state.currentAlbumId = Object.keys(state.albums)[0] || room.players[0]?.id;
      state.revealIndex = 0;
    } else {
      state.step++;
      state.stepKind = this.getStepKind(state.step);
      state.timerSec = state.stepKind === 'draw' ? DRAW_TIMER_SEC : GUESS_TIMER_SEC;
      state.startedAt = Date.now();
    }

    this.broadcastState(room, io);
  }

  onPlayerLeave(room: Room, playerId: string, io: Server): void {
    const state = room.gameState;
    if (!state) return;

    if (state.drafts) delete state.drafts[playerId];

    if (state.phase === 'playing' && room.players.length > 0) {
      const allSubmitted = room.players.every(p => state.currentSubmissions?.[p.id] !== undefined);
      if (allSubmitted) {
        this.advanceNextStep(room, io);
        return;
      }
    }

    if (state.phase === 'showcase' && !state.albums?.[state.currentAlbumId]) {
      const ids = Object.keys(state.albums || {});
      state.currentAlbumId = ids[0] || room.players[0]?.id;
      state.revealIndex = 0;
    }

    this.broadcastState(room, io);
  }
}
