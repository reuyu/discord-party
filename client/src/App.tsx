// client/src/App.tsx
import React, { useState, useEffect } from 'react';
import { socket } from './socket';
import { Room } from '../../shared/types';
import { LobbyView } from './components/LobbyView';
import { RoomView } from './components/RoomView';
import { JoinModal } from './components/JoinModal';
import { InGameRouter } from './components/games/InGameRouter';
import { Sparkles, RotateCcw, LogOut } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from './i18n/LanguageContext';
import { INITIAL_GAMES, getLocalizedGame } from '../../shared/gamesData';
import { PolicyPage } from './components/PolicyPages';
import { GuidesPage } from './components/GuidesPage';
import { GameDetailPage } from './components/GameDetailPage';
import { PackSelectModal } from './components/PackSelectModal';
import { GameInfo } from '../../shared/types';
import { trackEvent } from './utils/analytics';

type SubRoute =
  | { kind: 'home' }
  | { kind: 'policy'; type: 'about' | 'privacy' | 'terms' }
  | { kind: 'guides'; slug: string | null }
  | { kind: 'game'; gameId: string };

function parseSubRoute(pathname: string): SubRoute {
  const clean = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (clean === '/about' || clean === '/privacy' || clean === '/terms') {
    return { kind: 'policy', type: clean.slice(1) as 'about' | 'privacy' | 'terms' };
  }
  if (clean === '/guides') {
    return { kind: 'guides', slug: null };
  }
  const guideMatch = clean.match(/^\/guides\/([a-z0-9-]+)$/);
  if (guideMatch) {
    return { kind: 'guides', slug: guideMatch[1] };
  }
  const gameMatch = clean.match(/^\/games\/([a-z0-9-]+)$/);
  if (gameMatch) {
    return { kind: 'game', gameId: gameMatch[1] };
  }
  return { kind: 'home' };
}

export const App: React.FC = () => {
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null);
  const [myPlayerId, setMyPlayerId] = useState<string>('');
  const [isGameStarted, setIsGameStarted] = useState(false);
  const [urlRoomCode, setUrlRoomCode] = useState<string | null>(null);
  const [isDirectJoinModalOpen, setIsDirectJoinModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [subRoute, setSubRoute] = useState<SubRoute>(() => parseSubRoute(window.location.pathname));
  const [detailGameForModal, setDetailGameForModal] = useState<GameInfo | null>(null);

  const navigate = (path: string) => {
    window.history.pushState(null, '', path);
    setSubRoute(parseSubRoute(path));
  };

  const { language, t } = useLanguage();

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // URL 라우팅 및 브라우저 뒤로가기/앞으로가기(popstate) 완벽 동기화
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const nextRoute = parseSubRoute(path);
      setSubRoute(nextRoute);
      if (nextRoute.kind !== 'home') {
        return;
      }

      const match = path.match(/\/room\/([a-zA-Z0-9_-]+)/);

      if (match && match[1]) {
        const code = match[1].toUpperCase();
        if (!currentRoom || currentRoom.code !== code) {
          setUrlRoomCode(code);
          setIsDirectJoinModalOpen(true);
        }
      } else {
        if (currentRoom) {
          socket.emit('room:leave');
          setCurrentRoom(null);
          setIsGameStarted(false);
          setIsDirectJoinModalOpen(false);
          showToast(t('toastReturnedToLobby'));
        }
      }
    };

    const path = window.location.pathname;
    const initRoute = parseSubRoute(path);
    setSubRoute(initRoute);
    if (initRoute.kind === 'home') {
      const match = path.match(/\/room\/([a-zA-Z0-9_-]+)/);
      if (match && match[1]) {
        const code = match[1].toUpperCase();
        setUrlRoomCode(code);
        setIsDirectJoinModalOpen(true);
      }
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentRoom]);

  // 소켓 이벤트 리스너 등록
  useEffect(() => {
    socket.on('room:joined', ({ room, myPlayerId: pId }) => {
      setCurrentRoom(room);
      setMyPlayerId(pId);
      setIsGameStarted(room.status === 'playing');
      window.history.pushState({}, '', `/room/${room.code}`);
      const locGame = getLocalizedGame(room.gameInfo, language);
      showToast(t('toastEnteredWaitingRoom', { game: locGame.title }));
    });

    socket.on('room:updated', (updatedRoom) => {
      setCurrentRoom(updatedRoom);
    });

    socket.on('room:player-joined', ({ player, room }) => {
      setCurrentRoom(room);
      showToast(t('toastPlayerJoined', { avatar: player.avatar, name: player.name }));
    });

    socket.on('room:player-left', ({ room, newHostId }) => {
      setCurrentRoom(room);
      if (newHostId && newHostId === myPlayerId) {
        showToast(t('toastBecameHost'));
      }
    });

    socket.on('room:error', (errorMsg) => {
      alert(errorMsg);
      if (errorMsg.includes('퇴장') || errorMsg.includes('종료')) {
        setCurrentRoom(null);
        setIsGameStarted(false);
        window.history.pushState({}, '', '/');
      }
    });

    socket.on('game:started', ({ room, gameState }) => {
      setCurrentRoom({ ...room, gameState, status: 'playing' });
      setIsGameStarted(true);
      trackEvent('game_start', { game_id: room.gameId, player_count: room.players.length });
      confetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.5 }
      });
      showToast(t('toastGameStarted'));
    });

    socket.on('game:state-sync', (gameState) => {
      setCurrentRoom(prev => prev ? { ...prev, gameState } : null);
    });

    socket.on('game:ended', ({ room }) => {
      setCurrentRoom(prev => prev ? { ...prev, ...room, status: 'ended' } : null);
      trackEvent('game_complete', { game_id: room.gameId, player_count: room.players.length });
      confetti({ particleCount: 120, spread: 90 });
      showToast(t('toastGameEnded'));
    });

    socket.on('game:returned-to-lobby', () => {
      setIsGameStarted(false);
      showToast(t('toastReturnedToWaitingRoom'));
    });

    return () => {
      socket.off('room:joined');
      socket.off('room:updated');
      socket.off('room:player-joined');
      socket.off('room:player-left');
      socket.off('room:error');
      socket.off('game:started');
      socket.off('game:state-sync');
      socket.off('game:ended');
      socket.off('game:returned-to-lobby');
    };
  }, [myPlayerId]);

  // 1. 방 생성 핸들러 (팩 선택 완료 후 또는 시스템 룰 방 생성)
  const handleCreateRoom = (data: { gameId: string; packId?: string; packTitle?: string; customPackData?: any; playerName: string; avatar: string }) => {
    trackEvent('room_create', { game_id: data.gameId, has_pack: Boolean(data.packId) });
    socket.emit('room:create', data, (response) => {
      if (!response.success) {
        alert(response.error || t('roomCreateFailed'));
      } else {
        setSubRoute({ kind: 'home' });
      }
    });
  };

  // 2. 초대 링크 접속 후 닉네임 입력 완료 시 최종 입장 핸들러
  const handleCompleteJoin = (data: { playerName: string; avatar: string; roomCode?: string }) => {
    if (!data.roomCode) return;
    trackEvent('room_join', { method: 'code_or_link' });
    socket.emit('room:join', {
      roomCode: data.roomCode,
      playerName: data.playerName,
      avatar: data.avatar
    }, (response) => {
      if (!response.success) {
        alert(response.error || t('roomJoinFailed'));
      } else {
        setIsDirectJoinModalOpen(false);
        setSubRoute({ kind: 'home' });
      }
    });
  };

  const handleOpenJoinByCode = (code: string) => {
    const cleaned = code.trim().toUpperCase();
    if (!cleaned) return;
    setUrlRoomCode(cleaned);
    setIsDirectJoinModalOpen(true);
  };

  // 3. 레디 토글
  const handleToggleReady = () => {
    socket.emit('room:toggle-ready');
  };

  // 4. 게임 시작 (방장)
  const handleStartGame = () => {
    socket.emit('room:start-game');
  };

  // 5. 설정 업데이트 (방장)
  const handleUpdateSettings = (newSettings: any) => {
    socket.emit('room:update-settings', newSettings);
  };

  // 6. 플레이어 강퇴 (방장)
  const handleKickPlayer = (targetId: string) => {
    socket.emit('room:kick-player', targetId);
  };

  // 7. 방 나가기 (퇴장 버튼 클릭)
  const handleLeaveRoom = () => {
    socket.emit('room:leave');
    setCurrentRoom(null);
    setIsGameStarted(false);
    setUrlRoomCode(null);
    setIsDirectJoinModalOpen(false);
    setSubRoute({ kind: 'home' });
    window.history.pushState({}, '', '/');
    showToast(t('toastReturnedToLobby'));
  };

  return (
    <>
      {/* 1. 게임 진행 중 화면 (전용 인게임 뷰 라우터) */}
      {currentRoom && (isGameStarted || currentRoom.status === 'playing') ? (
        <div className="app-container" style={{ padding: '24px 16px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {/* 상단 컨트롤 바 */}
          <div style={{ maxWidth: '950px', margin: '0 auto 16px', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '1rem', fontWeight: 800, color: '#A5B4FC' }}>
                🎮 {getLocalizedGame(currentRoom.gameInfo, language).title}
              </span>
              <span className="badge-pill" style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#C7D2FE', fontSize: '0.8rem' }}>
                {t('partyCodeText', { code: currentRoom.code })}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {/* 호스트 전용: 다 함께 대기실로 복귀 */}
              {currentRoom.hostId === myPlayerId && (
                <button
                  className="btn btn-secondary"
                  onClick={() => socket.emit('room:return-to-waiting')}
                  style={{ padding: '6px 12px', fontSize: '0.85rem', background: 'rgba(99, 102, 241, 0.25)', border: '1px solid #6366F1', color: '#FFF' }}
                  title={t('returnLobbyHostDesc')}
                >
                  <RotateCcw size={14} />
                  <span>{t('returnLobbyBtn')}</span>
                </button>
              )}

              <button className="btn btn-secondary" onClick={handleLeaveRoom} style={{ padding: '6px 14px', fontSize: '0.85rem' }} title={t('leavePartyDesc')}>
                <LogOut size={14} />
                <span>{t('leavePartyBtn')}</span>
              </button>
            </div>
          </div>

          <InGameRouter
            room={currentRoom}
            myPlayerId={myPlayerId}
            onLeaveRoom={handleLeaveRoom}
            onReturnToWaiting={() => socket.emit('room:return-to-waiting')}
          />
        </div>
      ) : currentRoom ? (
        /* 2. 대기실 (Waiting Room) */
        <RoomView
          room={currentRoom}
          myPlayerId={myPlayerId}
          onToggleReady={handleToggleReady}
          onStartGame={handleStartGame}
          onUpdateSettings={handleUpdateSettings}
          onKickPlayer={handleKickPlayer}
          onLeaveRoom={handleLeaveRoom}
        />
      ) : subRoute.kind === 'policy' ? (
        <PolicyPage
          type={subRoute.type}
          onGoHome={() => navigate('/')}
          onNavigate={navigate}
        />
      ) : subRoute.kind === 'guides' ? (
        <GuidesPage
          slug={subRoute.slug}
          onGoHome={() => navigate('/')}
          onNavigate={navigate}
        />
      ) : subRoute.kind === 'game' ? (
        <GameDetailPage
          gameId={subRoute.gameId}
          onGoHome={() => navigate('/')}
          onNavigate={navigate}
          onPlayGame={(gid) => {
            const g = INITIAL_GAMES.find(item => item.id === gid);
            if (g) setDetailGameForModal(g);
          }}
        />
      ) : (
        /* 3. 메인 로비 화면 */
        <LobbyView
          onCreateRoom={handleCreateRoom}
          onNavigate={navigate}
          onJoinByCode={handleOpenJoinByCode}
        />
      )}

      {/* 게임 가이드 페이지에서 직접 방 개설 시 사용하는 모달 */}
      <PackSelectModal
        isOpen={Boolean(detailGameForModal)}
        onClose={() => setDetailGameForModal(null)}
        game={detailGameForModal}
        onConfirmCreateRoom={(data) => {
          setDetailGameForModal(null);
          handleCreateRoom(data);
        }}
      />

      {/* 초대 링크를 통해 접속했을 때 뜨는 게스트 입장 모달 */}
      <JoinModal
        isOpen={isDirectJoinModalOpen && !currentRoom}
        onClose={() => setIsDirectJoinModalOpen(false)}
        roomCode={urlRoomCode || undefined}
        isCreating={false}
        onSubmit={({ playerName, avatar, roomCode }) => {
          handleCompleteJoin({ playerName, avatar, roomCode });
        }}
      />

      {/* 글로벌 토스트 알림 */}
      {toastMessage && (
        <div className="toast-container">
          <div className="toast">
            <Sparkles size={18} color="#F59E0B" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </>
  );
};
