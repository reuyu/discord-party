// server/src/index.ts
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import path from 'path';
import { RoomManager } from './RoomManager';
import { INITIAL_GAMES, GENRE_FILTERS, PLAYER_COUNT_FILTERS } from '../../shared/gamesData';
import { ClientToServerEvents, ServerToClientEvents } from '../../shared/types';
import { getGameEngine } from './games/GameEngineRegistry';
import { publicRoom, publicState } from './games/PublicState';
import { advanceClock, dispatchAction, handleDeparture } from './games/GameRuntime';

import { DataStore } from './DataStore';

const app = express();
const server = http.createServer(app);

const io = new Server<ClientToServerEvents, ServerToClientEvents>(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

const roomManager = new RoomManager();
const dataStore = DataStore.getInstance();

function emitRoom(room: any, event: string, extra?: any) {
  for (const p of room.players) {
    const safe = publicRoom(room, p.id);
    (io.to(p.socketId) as any).emit(event, extra === undefined ? safe : { ...extra, room: safe });
  }
}

setInterval(() => {
  for (const room of roomManager.getAllRooms()) {
    if (room.status === 'playing') advanceClock(room, io);
  }
}, 100).unref();

// ================= REST API =================

// 1. 게임 목록 및 필터 데이터 조회
app.get('/api/games', (req, res) => {
  res.json({
    games: roomManager.getGamesWithPlayCounts(),
    genres: GENRE_FILTERS,
    playerFilters: PLAYER_COUNT_FILTERS
  });
});

// 2. 단일 게임 상세 정보 조회
app.get('/api/games/:id', (req, res) => {
  const game = INITIAL_GAMES.find(g => g.id === req.params.id);
  if (!game) {
    return res.status(404).json({ error: '게임을 찾을 수 없습니다.' });
  }
  res.json(game);
});

// 3. 커스텀 팩 목록 조회
app.get('/api/packs', (req, res) => {
  const gameId = req.query.gameId as string | undefined;
  res.json({
    packs: dataStore.getCustomPacks(gameId)
  });
});

// 3-1. 모든 팩 추천(좋아요) 수 맵 조회
app.get('/api/packs/likes', (req, res) => {
  res.json({
    likes: dataStore.getLikesMap()
  });
});

// 4. 커스텀 팩 등록
app.post('/api/packs', (req, res) => {
  const pack = req.body;
  if (!pack || !pack.id || !pack.gameId || !pack.title) {
    return res.status(400).json({ error: '유효하지 않은 팩 데이터입니다.' });
  }
  dataStore.addCustomPack(pack);
  io.emit('packs:updated', { gameId: pack.gameId, pack, packs: dataStore.getCustomPacks(pack.gameId) });
  res.json({ success: true, pack });
});

// 5. 팩 좋아요
app.post('/api/packs/:id/like', (req, res) => {
  const packId = req.params.id;
  const increment = req.body?.increment !== false;
  const likes = dataStore.toggleLike(packId, increment);
  res.json({ success: true, packId, likes });
});

// 6. 방 유효성 검사 (초대 링크 접속 시 사전 체크)
app.get('/api/rooms/:code', (req, res) => {
  const room = roomManager.getRoom(req.params.code);
  if (!room) {
    return res.status(404).json({ exists: false, error: '존재하지 않거나 종료된 방입니다.' });
  }
  res.json({
    exists: true,
    code: room.code,
    gameTitle: room.gameInfo.title,
    gameThumbnail: room.gameInfo.thumbnail,
    playerCount: room.players.length,
    maxPlayers: room.settings.maxPlayers,
    status: room.status
  });
});

app.get('/api/active-rooms', (req, res) => {
  res.json(roomManager.getAllRooms().map(r => ({
    code: r.code,
    gameId: r.gameId,
    status: r.status,
    players: r.players.length
  })));
});

// ================= SOCKET.IO 실시간 이벤트 =================

io.on('connection', (socket) => {
  // 팩 목록 조회 (소켓)
  socket.on('packs:get', ({ gameId }: any, callback: any) => {
    try {
      const packs = dataStore.getCustomPacks(gameId);
      if (callback) callback({ success: true, packs });
    } catch (err: any) {
      if (callback) callback({ success: false, error: err.message });
    }
  });

  // 팩 업로드 (소켓)
  socket.on('pack:upload', (pack: any, callback: any) => {
    try {
      if (pack && pack.id && pack.gameId && pack.title) {
        dataStore.addCustomPack(pack);
        io.emit('packs:updated', { gameId: pack.gameId, pack, packs: dataStore.getCustomPacks(pack.gameId) });
        if (callback) callback({ success: true, pack });
      }
    } catch (err: any) {
      if (callback) callback({ success: false, error: err.message });
    }
  });

  // 팩 좋아요 (소켓)
  socket.on('pack:like', ({ packId }: any, callback: any) => {
    try {
      const likes = dataStore.toggleLike(packId, true);
      if (callback) callback({ success: true, packId, likes });
    } catch (err: any) {
      if (callback) callback({ success: false, error: err.message });
    }
  });

  // 1. 방 생성 (방장 - 팩 선택 후)
  socket.on('room:create', ({ gameId, packId, packTitle, customPackData, playerName, avatar }: any, callback) => {
    try {
      const { room, hostId } = roomManager.createRoom(
        gameId, 
        { name: playerName, avatar, socketId: socket.id },
        { packId, packTitle, customPackData }
      );

      socket.join(room.code);
      socket.emit('room:joined', { room: publicRoom(room, hostId), myPlayerId: hostId });

      // 플레이 횟수 갱신 브로드캐스트
      const currentCount = dataStore.getPlayCount(gameId);
      io.emit('game:play-count-updated', {
        gameId,
        playCount: currentCount,
        topGames: roomManager.getGamesWithPlayCounts()
      });

      if (callback) {
        callback({ success: true, room: publicRoom(room, hostId) });
      }
    } catch (err: any) {
      if (callback) callback({ success: false, error: err.message });
    }
  });

  // 2. 방 참가 (게스트 - 초대 링크 접속)
  socket.on('room:join', ({ roomCode, playerName, avatar }, callback) => {
    try {
      const result = roomManager.joinRoom(roomCode, {
        name: playerName,
        avatar,
        socketId: socket.id
      });

      if (!result.success || !result.room || !result.player) {
        if (callback) callback({ success: false, error: result.error || '입장에 실패했습니다.' });
        return;
      }

      socket.join(result.room.code);

      // 본인에게 입장 완료 알림
      socket.emit('room:joined', { room: publicRoom(result.room, result.player.id), myPlayerId: result.player.id });

      // 방 전체에 새 플레이어 입장 브로드캐스트
      emitRoom(result.room, 'room:player-joined', { player: { ...result.player, socketId: '' } });

      if (callback) {
        callback({ success: true, room: publicRoom(result.room, result.player.id) });
      }
    } catch (err: any) {
      if (callback) callback({ success: false, error: err.message });
    }
  });

  // 3. 레디 상태 토글
  socket.on('room:toggle-ready', () => {
    const { room } = roomManager.toggleReady(socket.id);
    if (room) {
      emitRoom(room, 'room:updated');
    }
  });

  // 4. 방 설정 변경 (방장 전용)
  socket.on('room:update-settings', (newSettings) => {
    const result = roomManager.updateSettings(socket.id, newSettings);
    if (result.success && result.room) {
      emitRoom(result.room, 'room:updated');
    } else if (result.error) {
      socket.emit('room:error', result.error);
    }
  });

  // 5. 플레이어 강퇴 (방장 전용)
  socket.on('room:kick-player', (targetPlayerId) => {
    const result = roomManager.kickPlayer(socket.id, targetPlayerId);
    if (result.success && result.room && result.kickedSocketId) {
      if (result.room.status === 'playing') handleDeparture(result.room, targetPlayerId, io);
      io.to(result.kickedSocketId).emit('room:error', '방장에 의해 방에서 퇴장되었습니다.');
      io.sockets.sockets.get(result.kickedSocketId)?.leave(result.room.code);
      
      emitRoom(result.room, 'room:updated');
    } else if (result.error) {
      socket.emit('room:error', result.error);
    }
  });

  // 6. 게임 시작 (방장 전용)
  socket.on('room:start-game', () => {
    const session = roomManager.getSession(socket.id);
    if (!session) return;
    const room = roomManager.getRoom(session.roomCode);
    if (!room) return;

    const result = roomManager.startGame(socket.id);
    if (result.success && result.room) {
      const engine = getGameEngine(result.room.gameId);
      try { engine.onStart(result.room, result.room.settings.extraOptions?.customPackData); } catch { result.room.status = 'waiting'; result.room.gameState = null; socket.emit('room:error', '문제 팩을 확인해주세요. 게임을 시작하지 못했습니다.'); return; }
      for (const p of result.room.players) io.to(p.socketId).emit('game:started', { room: publicRoom(result.room, p.id), gameState: publicState(result.room, p.id) });

      // 플레이 횟수 갱신 브로드캐스트
      const currentCount = dataStore.getPlayCount(result.room.gameId);
      io.emit('game:play-count-updated', {
        gameId: result.room.gameId,
        playCount: currentCount,
        topGames: roomManager.getGamesWithPlayCounts()
      });

    } else if (result.error) {
      socket.emit('room:error', result.error);
    }
  });

  // 6-1. 실시간 인게임 액션 전달
  socket.on('game:action', (action) => {
    const session = roomManager.getSession(socket.id);
    if (!session) return;
    const room = roomManager.getRoom(session.roomCode);
    if (!room || room.status !== 'playing') return;

    const engine = getGameEngine(room.gameId);
    try { dispatchAction(room, session.playerId, action, io); } catch { socket.emit('room:error', '잘못된 게임 요청입니다.'); }
  });

  // 6-2. 지속형 파티 룸: 대기실 게임 변경 (방장 전용)
  socket.on('room:change-game', (data) => {
    const result = roomManager.changeGame(socket.id, data.gameId, data.packTitle, data.customPackData);
    if (result.success && result.room) {
      emitRoom(result.room, 'room:updated');
    } else if (result.error) {
      socket.emit('room:error', result.error);
    }
  });

  // 6-3. 지속형 파티 룸: 게임 종료 후 다 함께 대기실로 복귀
  socket.on('room:return-to-waiting', () => {
    const result = roomManager.returnToWaiting(socket.id);
    if (result.success && result.room) {
      emitRoom(result.room, 'room:updated');
      io.to(result.room.code).emit('game:returned-to-lobby');
    }
  });

  // 7. 방 나가기 (명시적 퇴장 또는 뒤로가기)
  socket.on('room:leave', () => {
    const { room, leftPlayer, newHostId, isRoomClosed } = roomManager.handleDisconnect(socket.id);
    if (!isRoomClosed && room && leftPlayer) {
      socket.leave(room.code);
      if (room.status === 'playing') handleDeparture(room, leftPlayer.id, io);
      emitRoom(room, 'room:player-left', { playerId: leftPlayer.id, newHostId });
    }
  });

  // 8. 연결 종료 (새로고침, 탭 닫기 등)
  socket.on('disconnect', () => {
    const { room, leftPlayer, newHostId, isRoomClosed } = roomManager.handleDisconnect(socket.id);
    if (!isRoomClosed && room && leftPlayer) {
      if (room.status === 'playing') handleDeparture(room, leftPlayer.id, io);
      emitRoom(room, 'room:player-left', { playerId: leftPlayer.id, newHostId });
    }
  });
});

// 프로덕션 환경에서 프론트엔드 정적 파일 서빙
const clientDistCandidates = [
  path.resolve(process.cwd(), 'client/dist'),
  path.resolve(process.cwd(), '../client/dist'),
  path.resolve(__dirname, '../../../../client/dist'),
  path.resolve(__dirname, '../../../client/dist'),
  path.resolve(__dirname, '../../client/dist'),
  path.resolve(__dirname, '../client/dist')
];

let clientBuildPath = clientDistCandidates[0];
for (const cand of clientDistCandidates) {
  if (require('fs').existsSync(cand)) {
    clientBuildPath = cand;
    console.log(`📂 Client build found at: ${cand}`);
    break;
  }
}

const audioPublicCandidates = [
  path.resolve(process.cwd(), 'client/public/audio'),
  path.resolve(process.cwd(), '../client/public/audio'),
  path.resolve(__dirname, '../../../../client/public/audio'),
  path.resolve(__dirname, '../../client/public/audio')
];
const imagesPublicCandidates = [
  path.resolve(process.cwd(), 'client/public/images'),
  path.resolve(process.cwd(), '../client/public/images'),
  path.resolve(__dirname, '../../../../client/public/images'),
  path.resolve(__dirname, '../../client/public/images')
];

for (const p of audioPublicCandidates) {
  if (require('fs').existsSync(p)) {
    app.use('/audio', express.static(p));
    console.log(`🔊 Audio assets found at: ${p}`);
    break;
  }
}
for (const p of imagesPublicCandidates) {
  if (require('fs').existsSync(p)) {
    app.use('/images', express.static(p));
    console.log(`🖼️ Image assets found at: ${p}`);
    break;
  }
}

app.all(['/ads.txt', '/Ads.txt', '/ADS.TXT', '/ads.txt/'], (req, res) => {
  res.set({
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'public, max-age=300',
    'Access-Control-Allow-Origin': '*'
  });
  res.send('google.com, pub-6602940684312548, DIRECT, f08c47fec0942fa0\n');
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send('User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /socket.io/\n\nSitemap: https://www.discordparty.com/sitemap.xml\n');
});

app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>https://www.discordparty.com/</loc>
    <lastmod>2026-09-23</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="ko" href="https://www.discordparty.com/?lang=ko" />
    <xhtml:link rel="alternate" hreflang="en" href="https://www.discordparty.com/?lang=en" />
    <xhtml:link rel="alternate" hreflang="ja" href="https://www.discordparty.com/?lang=ja" />
    <xhtml:link rel="alternate" hreflang="zh-TW" href="https://www.discordparty.com/?lang=zh-TW" />
    <xhtml:link rel="alternate" hreflang="de" href="https://www.discordparty.com/?lang=de" />
    <xhtml:link rel="alternate" hreflang="pt" href="https://www.discordparty.com/?lang=pt" />
    <xhtml:link rel="alternate" hreflang="es" href="https://www.discordparty.com/?lang=es" />
    <xhtml:link rel="alternate" hreflang="fr" href="https://www.discordparty.com/?lang=fr" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.discordparty.com/" />
  </url>
  <url>
    <loc>https://www.discordparty.com/about</loc>
    <lastmod>2026-09-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.discordparty.com/privacy</loc>
    <lastmod>2026-09-23</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://www.discordparty.com/terms</loc>
    <lastmod>2026-09-23</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
</urlset>`);
});

app.use(express.static(clientBuildPath));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/socket.io')) {
    return next();
  }

  const indexPath = path.join(clientBuildPath, 'index.html');
  if (!require('fs').existsSync(indexPath)) {
    return res.status(404).send('Client build not found');
  }

  // 정책 및 소개 페이지 요청 시 맞춤형 메타태그 주입
  if (req.path === '/privacy' || req.path === '/terms' || req.path === '/about') {
    let html = require('fs').readFileSync(indexPath, 'utf-8');
    if (req.path === '/privacy') {
      html = html.replace(/<title>.*?<\/title>/, '<title>개인정보처리방침 (Privacy Policy) - PartyHub</title>');
    } else if (req.path === '/terms') {
      html = html.replace(/<title>.*?<\/title>/, '<title>서비스 이용약관 (Terms of Service) - PartyHub</title>');
    } else if (req.path === '/about') {
      html = html.replace(/<title>.*?<\/title>/, '<title>PartyHub 소개 및 20+ 디스코드 파티게임 가이드</title>');
    }
    return res.send(html);
  }

  res.sendFile(indexPath, (err) => {
    if (err) next();
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`🎮 PartyHub Server running on http://localhost:${PORT}`);
});
