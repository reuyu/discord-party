// client/src/components/LobbyView.tsx
import React, { useState, useMemo } from 'react';
import { Header } from './Header';
import { FilterBar } from './FilterBar';
import { GameCard } from './GameCard';
import { AdBanner, ENABLE_ADS } from './AdBanner';
import { Footer } from './Footer';
import { PackSelectModal } from './PackSelectModal';
import { GameInfo, GameCategory, PlayerCountFilter, SortOption } from '../../../shared/types';
import { INITIAL_GAMES, getLocalizedGame } from '../../../shared/gamesData';
import { Sparkles, LogIn, BookOpen } from 'lucide-react';
import { socket } from '../socket';
import { useLanguage } from '../i18n/LanguageContext';

interface LobbyViewProps {
  onCreateRoom: (data: { gameId: string; packId?: string; packTitle?: string; customPackData?: any; playerName: string; avatar: string }) => void;
  onNavigate?: (path: string) => void;
  onJoinByCode?: (code: string) => void;
}

export const LobbyView: React.FC<LobbyViewProps> = ({ onCreateRoom, onNavigate, onJoinByCode }) => {
  // 필터 & 정렬 상태
  const [selectedCategory, setSelectedCategory] = useState<GameCategory>('all');
  const [selectedPlayerCount, setSelectedPlayerCount] = useState<PlayerCountFilter>('all');
  // 기본 정렬: 인기 순서
  const [selectedSort, setSelectedSort] = useState<SortOption>('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [roomCodeInput, setRoomCodeInput] = useState('');

  // 팩 선택 모달 상태 (게임 카드 클릭 시 오픈)
  const [selectedGameForPack, setSelectedGameForPack] = useState<GameInfo | null>(null);

  // 로컬 및 서버 플레이 횟수 상태
  const [playCountOverrides, setPlayCountOverrides] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem('partyhub_game_play_counts') || '{}');
    } catch {
      return {};
    }
  });

  // 서버 최신 playCount 동기화
  React.useEffect(() => {
    fetch('/api/games')
      .then(res => res.json())
      .then(data => {
        if (data?.games && Array.isArray(data.games)) {
          setPlayCountOverrides(prev => {
            const next = { ...prev };
            data.games.forEach((g: GameInfo) => {
              // 서버가 권위: 항상 서버 값으로 갱신 (localStorage 오래된 캐시가 더 크더라도 덧써 안 함)
              next[g.id] = g.playCount ?? 0;
            });
            localStorage.setItem('partyhub_game_play_counts', JSON.stringify(next));
            return next;
          });
        }
      })
      .catch(() => {});

    const handlePlayCountUpdated = ({ gameId, playCount }: { gameId: string; playCount: number }) => {
      setPlayCountOverrides(prev => {
        const next = { ...prev, [gameId]: playCount };
        localStorage.setItem('partyhub_game_play_counts', JSON.stringify(next));
        return next;
      });
    };

    socket.on('game:play-count-updated', handlePlayCountUpdated);
    return () => {
      socket.off('game:play-count-updated', handlePlayCountUpdated);
    };
  }, []);

  // 모든 게임에 최신 playCount 병합
  const gamesWithStats = useMemo(() => {
    return INITIAL_GAMES.map(g => ({
      ...g,
      playCount: playCountOverrides[g.id] ?? g.playCount ?? 0
    }));
  }, [playCountOverrides]);

  // 플레이 횟수 100회 이상 게임 중 실시간 상위 5개 게임 ID 추출 (100회 미만 시 HOT 태그 미노출)
  const top5PopularGameIds = useMemo(() => {
    return [...gamesWithStats]
      .filter(g => (g.playCount || 0) >= 100)
      .sort((a, b) => (b.playCount || 0) - (a.playCount || 0))
      .slice(0, 5)
      .map(g => g.id);
  }, [gamesWithStats]);

  // 초기 큐레이션 추천 게임 순서 (HOT 게임 없을 때 상위 노출)
  const FEATURED_ORDER = ['snake-royale', 'high-noon-duel', 'taboo-talk', 'relay-novel', 'anonymous-exposed'];

  // 상위 5개에만 동적으로 isPopular = true 적용 및 신규 게임 isNew 유지
  const activeGames = useMemo(() => {
    return gamesWithStats.map(g => ({
      ...g,
      isPopular: top5PopularGameIds.includes(g.id),
      isNew: Boolean(g.isNew)
    }));
  }, [gamesWithStats, top5PopularGameIds]);

  const { language, t } = useLanguage();
  const isKo = language === 'ko';

  // 게임 필터링 및 정렬 로직
  const filteredGames = useMemo(() => {
    return activeGames.filter((game) => {
      // 1. 카테고리 필터
      if (selectedCategory !== 'all' && game.category !== selectedCategory) {
        return false;
      }
      // 2. 인원수 필터
      if (selectedPlayerCount === '2-4' && !(game.minPlayers <= 4 && game.maxPlayers >= 2)) {
        return false;
      }
      if (selectedPlayerCount === '5-8' && !(game.maxPlayers >= 5 && game.minPlayers <= 8)) {
        return false;
      }
      if (selectedPlayerCount === '9+' && game.maxPlayers < 9) {
        return false;
      }
      // 3. 검색어 필터 (현재 언어 기준 로컬라이징된 메타데이터 검색)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const loc = getLocalizedGame(game, language);
        const matchesTitle = loc.title.toLowerCase().includes(query) || game.title.toLowerCase().includes(query);
        const matchesDesc = loc.description.toLowerCase().includes(query) || game.description.toLowerCase().includes(query);
        const matchesTags = loc.tags.some((tag) => tag.toLowerCase().includes(query)) || game.tags.some((tag) => tag.toLowerCase().includes(query));
        if (!matchesTitle && !matchesDesc && !matchesTags) return false;
      }
      return true;
    }).sort((a, b) => {
      if (selectedSort === 'popular') {
        const diff = (b.playCount || 0) - (a.playCount || 0);
        if (diff !== 0) return diff;
        const aIdx = FEATURED_ORDER.indexOf(a.id);
        const bIdx = FEATURED_ORDER.indexOf(b.id);
        if (aIdx !== -1 && bIdx === -1) return -1;
        if (aIdx === -1 && bIdx !== -1) return 1;
        if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
        return 0;
      }
      if (selectedSort === 'newest') {
        return b.id.localeCompare(a.id);
      }
      if (selectedSort === 'quickest') {
        return a.estimatedMinutes - b.estimatedMinutes;
      }
      return 0;
    });
  }, [activeGames, selectedCategory, selectedPlayerCount, selectedSort, searchQuery, language]);

  const topPopularGame = useMemo(() => {
    return [...activeGames].sort((a, b) => {
      const diff = (b.playCount || 0) - (a.playCount || 0);
      if (diff !== 0) return diff;
      const aIdx = FEATURED_ORDER.indexOf(a.id);
      const bIdx = FEATURED_ORDER.indexOf(b.id);
      if (aIdx !== -1 && bIdx === -1) return -1;
      if (aIdx === -1 && bIdx !== -1) return 1;
      return aIdx - bIdx;
    })[0] || INITIAL_GAMES[0];
  }, [activeGames]);

  const handleCreateRoom = (data: { gameId: string; packId?: string; packTitle?: string; customPackData?: any; playerName: string; avatar: string }) => {
    // 해당 게임 플레이 카운트 즉시 +1 반영 (서버 동기화 전 낙관적 업데이트)
    setPlayCountOverrides(prev => {
      // 버그 수정: || 100 → || 0 (0은 falsy이므로 반드시 ?? 사용)
      const current = prev[data.gameId] ?? (INITIAL_GAMES.find(g => g.id === data.gameId)?.playCount ?? 0);
      const next = { ...prev, [data.gameId]: current + 1 };
      localStorage.setItem('partyhub_game_play_counts', JSON.stringify(next));
      return next;
    });
    onCreateRoom(data);
  };

  return (
    <div className="app-container">
      <Header
        onGoHome={() => {
          setSelectedCategory('all');
          setSelectedPlayerCount('all');
          setSearchQuery('');
        }}
        onNavigate={onNavigate}
      />

      <main className="main-content">
        {/* 상단 프로모션 배너 */}
        <div
          className="glass-panel hero-banner"
          style={{
            padding: '22px 28px',
            marginBottom: '20px',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(236, 72, 153, 0.15))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <div style={{ flex: '1 1 320px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Sparkles size={20} color="#F59E0B" style={{ flexShrink: 0 }} />
              <h1 className="hero-title" style={{ fontSize: '1.35rem', fontWeight: 800, wordBreak: 'keep-all', lineHeight: 1.3 }}>
                {t('heroTitle1')} {t('heroTitle2')}
              </h1>
            </div>
            <p className="hero-subtitle" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', wordBreak: 'keep-all' }}>
              {t('heroSubtitle')}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {onJoinByCode && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (roomCodeInput.trim()) onJoinByCode(roomCodeInput.trim());
                }}
                style={{ display: 'flex', gap: '6px', alignItems: 'center' }}
              >
                <input
                  id="lobby-room-code"
                  name="roomCode"
                  type="text"
                  maxLength={10}
                  className="input-field"
                  placeholder={isKo ? '방 코드 (6자리)' : 'Room code'}
                  value={roomCodeInput}
                  onChange={(e) => setRoomCodeInput(e.target.value.toUpperCase())}
                  style={{ width: '132px', padding: '9px 12px', fontSize: '0.86rem' }}
                  aria-label={isKo ? '방 코드 입력' : 'Enter room code'}
                />
                <button type="submit" className="btn btn-secondary" style={{ padding: '9px 12px', fontSize: '0.86rem', whiteSpace: 'nowrap' }}>
                  <LogIn size={15} />
                  <span>{isKo ? '입장' : 'Join'}</span>
                </button>
              </form>
            )}

            <button
              className="btn btn-primary"
              onClick={() => setSelectedGameForPack(topPopularGame)}
              style={{ whiteSpace: 'nowrap' }}
            >
              <Sparkles size={15} />
              <span>{isKo ? `1위: ${getLocalizedGame(topPopularGame, language).title.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\s]+/u, '')}` : `Top: ${getLocalizedGame(topPopularGame, language).title.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\s]+/u, '')}`}</span>
            </button>

            {onNavigate && (
              <a
                href="/guides"
                className="btn btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/guides');
                }}
                style={{ padding: '9px 14px', fontSize: '0.88rem', whiteSpace: 'nowrap' }}
              >
                <BookOpen size={15} />
                <span>{isKo ? '가이드' : 'Guides'}</span>
              </a>
            )}
          </div>
        </div>

        {/* 상단 광고 슬롯 */}
        <AdBanner />

        {/* 필터 & 컨트롤 바 */}
        <FilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedPlayerCount={selectedPlayerCount}
          onSelectPlayerCount={setSelectedPlayerCount}
          selectedSort={selectedSort}
          onSelectSort={setSelectedSort}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* 게임 카드 그리드 목록 (광고 활성화 시에만 6개마다 광고 카드 삽입) */}
        <div className="game-grid">
          {filteredGames.reduce<React.ReactNode[]>((acc, game, idx) => {
            acc.push(
              <GameCard
                key={game.id}
                game={game}
                onSelectGame={(g) => setSelectedGameForPack(g)}
                onNavigate={onNavigate}
              />
            );
            if (ENABLE_ADS && (idx + 1) % 6 === 0 && idx + 1 < filteredGames.length) {
              acc.push(
                <div
                  key={`ad-${idx}`}
                  className="game-card ad-game-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '16px',
                    minHeight: '380px',
                    cursor: 'default',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ alignSelf: 'flex-start', marginBottom: '8px' }}>
                    <span className="badge-pill" style={{ background: 'rgba(255, 255, 255, 0.08)', color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                      SPONSORED
                    </span>
                  </div>
                  <div style={{ flex: 1, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <AdBanner />
                  </div>
                </div>
              );
            }
            return acc;
          }, [])}
        </div>

        {filteredGames.length === 0 && (
          <div
            className="glass-panel"
            style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}
          >
            <p style={{ fontSize: '1.1rem', marginBottom: '12px' }}>
              🔍 {isKo ? '조건에 맞는 게임이 없습니다.' : 'No matching games found.'}
            </p>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedPlayerCount('all');
                setSearchQuery('');
              }}
            >
              {t('allGames')}
            </button>
          </div>
        )}

        {/* 하단 광고 슬롯 */}
        <AdBanner />
      </main>

      {/* 하단 정책 및 정보 푸터 (애드센스 심사 필수 요건) */}
      <Footer />

      {/* 게임 선택 시 열리는 팩 선택 & 방 개설 모달 */}
      <PackSelectModal
        isOpen={Boolean(selectedGameForPack)}
        onClose={() => setSelectedGameForPack(null)}
        game={selectedGameForPack}
        onConfirmCreateRoom={(data) => {
          setSelectedGameForPack(null);
          handleCreateRoom(data);
        }}
      />
    </div>
  );
};
