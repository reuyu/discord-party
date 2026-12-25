// client/src/components/GameDetailPage.tsx
import React, { useEffect } from 'react';
import { ArrowLeft, Users, Clock, Play, BookOpen, HelpCircle, Package, Zap, Mic, Lightbulb, Target } from 'lucide-react';
import { INITIAL_GAMES, getLocalizedGame } from '../../../shared/gamesData';
import { getGameGuide, getRelatedGameIds } from '../../../shared/gameGuides';
import { SupportedLanguage } from '../../../shared/types';
import { useLanguage } from '../i18n/LanguageContext';
import { Footer } from './Footer';
import { trackEvent, trackPageView } from '../utils/analytics';

interface GameDetailLabels {
  titleSuffix: string;
  notFoundTitle: string;
  notFoundDesc: string;
  backLobby: string;
  lobby: string;
  allGuides: string;
  playCta: string;
  overview: string;
  steps: string;
  related: string;
  exactPlayers: (n: number) => string;
}

const GAME_DETAIL_LABELS: Record<SupportedLanguage, GameDetailLabels> = {
  ko: { titleSuffix: '규칙·공략·플레이 가이드', notFoundTitle: '게임을 찾을 수 없습니다', notFoundDesc: '요청하신 게임 페이지가 존재하지 않습니다.', backLobby: '메인 로비로 돌아가기', lobby: '로비로', allGuides: '전체 가이드', playCta: '방 만들고 바로 플레이', overview: '게임 소개 및 핵심 목표', steps: '단계별 진행 규칙', related: '함께 즐기기 좋은 추천 게임', exactPlayers: (n) => `${n}명 전용` },
  en: { titleSuffix: 'Rules & Play Guide', notFoundTitle: 'Game Not Found', notFoundDesc: 'The requested game page does not exist.', backLobby: 'Back to Lobby', lobby: 'Lobby', allGuides: 'All Guides', playCta: 'Create Room & Play', overview: 'Overview & Goal', steps: 'How to Play', related: 'More Recommended Games', exactPlayers: (n) => `${n} Players` },
  ja: { titleSuffix: 'ルール＆遊び方ガイド', notFoundTitle: 'ゲームが見つかりません', notFoundDesc: 'リクエストされたゲームページは存在しません。', backLobby: 'ロビーへ戻る', lobby: 'ロビー', allGuides: 'ガイド一覧', playCta: 'ルームを作って遊ぶ', overview: 'ゲーム紹介＆目的', steps: '基本ルール', related: 'あわせておすすめ', exactPlayers: (n) => `${n}人専用` },
  'zh-TW': { titleSuffix: '規則與玩法指南', notFoundTitle: '找不到遊戲', notFoundDesc: '找不到您請求的遊戲頁面。', backLobby: '返回大廳', lobby: '大廳', allGuides: '全部指南', playCta: '建立房間立即遊玩', overview: '遊戲介紹與目標', steps: '基本規則', related: '更多推薦遊戲', exactPlayers: (n) => `${n}人專用` },
  de: { titleSuffix: 'Regeln & Spielanleitung', notFoundTitle: 'Spiel nicht gefunden', notFoundDesc: 'Die angeforderte Spielseite existiert nicht.', backLobby: 'Zurück zur Lobby', lobby: 'Lobby', allGuides: 'Alle Guides', playCta: 'Raum erstellen & spielen', overview: 'Überblick & Ziel', steps: 'So wird gespielt', related: 'Weitere empfohlene Spiele', exactPlayers: (n) => `${n} Spieler` },
  pt: { titleSuffix: 'Regras e Guia de Jogo', notFoundTitle: 'Jogo não encontrado', notFoundDesc: 'A página do jogo solicitada não existe.', backLobby: 'Voltar ao Lobby', lobby: 'Lobby', allGuides: 'Todos os Guias', playCta: 'Criar Sala e Jogar', overview: 'Visão Geral e Objetivo', steps: 'Como Jogar', related: 'Mais Jogos Recomendados', exactPlayers: (n) => `${n} jogadores` },
  es: { titleSuffix: 'Reglas y Guía de Juego', notFoundTitle: 'Juego no encontrado', notFoundDesc: 'La página del juego solicitada no existe.', backLobby: 'Volver al Lobby', lobby: 'Lobby', allGuides: 'Todas las Guías', playCta: 'Crear Sala y Jugar', overview: 'Resumen y Objetivo', steps: 'Cómo Jugar', related: 'Más Juegos Recomendados', exactPlayers: (n) => `${n} jugadores` },
  fr: { titleSuffix: 'Règles et Guide de Jeu', notFoundTitle: 'Jeu introuvable', notFoundDesc: 'La page de jeu demandée n’existe pas.', backLobby: 'Retour au Lobby', lobby: 'Lobby', allGuides: 'Tous les Guides', playCta: 'Créer un salon et jouer', overview: 'Présentation & Objectif', steps: 'Comment Jouer', related: 'Autres Jeux Recommandés', exactPlayers: (n) => `${n} joueurs` }
};

interface GameDetailPageProps {
  gameId: string;
  onGoHome: () => void;
  onNavigate: (path: string) => void;
  onPlayGame: (gameId: string) => void;
}

export const GameDetailPage: React.FC<GameDetailPageProps> = ({
  gameId,
  onGoHome,
  onNavigate,
  onPlayGame
}) => {
  const { language, t } = useLanguage();
  const isKo = language === 'ko';
  const labels = GAME_DETAIL_LABELS[language];
  const baseGame = INITIAL_GAMES.find(g => g.id === gameId);
  const guide = isKo ? getGameGuide(gameId) : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (baseGame) {
      const loc = getLocalizedGame(baseGame, language);
      const pageTitle = `${loc.title} ${labels.titleSuffix} - PartyHub`;
      document.title = pageTitle;
      trackPageView(`/games/${gameId}`, pageTitle);
      trackEvent('game_guide_view', { game_id: gameId, language });
    } else {
      document.title = `${labels.notFoundTitle} - PartyHub`;
    }
  }, [gameId, baseGame, language, labels]);

  if (!baseGame) {
    return (
      <div className="app-container">
        <main className="main-content" style={{ maxWidth: '820px', textAlign: 'center', paddingTop: '80px' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>{labels.notFoundTitle}</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>{labels.notFoundDesc}</p>
          <button className="btn btn-primary" onClick={onGoHome}>
            <ArrowLeft size={16} />
            <span>{labels.backLobby}</span>
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  const localized = getLocalizedGame(baseGame, language);
  const playerLabel = localized.minPlayers === localized.maxPlayers
    ? labels.exactPlayers(localized.minPlayers)
    : t('minMaxPlayers', { min: localized.minPlayers, max: localized.maxPlayers });
  const relatedIds = getRelatedGameIds(gameId, INITIAL_GAMES.map(g => g.id), 4);
  const relatedGames = relatedIds
    .map(id => INITIAL_GAMES.find(g => g.id === id))
    .filter((g): g is typeof INITIAL_GAMES[number] => Boolean(g));

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="app-container">
      <main className="main-content" style={{ maxWidth: '920px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn btn-secondary" onClick={onGoHome}>
              <ArrowLeft size={16} />
              <span>{labels.lobby}</span>
            </button>
            <a
              href="/guides"
              className="btn btn-secondary"
              onClick={(e) => handleLink(e, '/guides')}
            >
              <BookOpen size={16} />
              <span>{labels.allGuides}</span>
            </a>
          </div>
          <a href="/" onClick={(e) => handleLink(e, '/')} style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: '#FFF', fontWeight: 800 }}>
            <span style={{ fontSize: '1.3rem' }}>🎮</span>
            <span>PartyHub</span>
          </a>
        </div>

        <article className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {/* 헤더 영역 */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', alignItems: 'center' }}>
            <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-glass)', aspectRatio: '16 / 10' }}>
              <img
                src={localized.thumbnail}
                alt={localized.title}
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/worldcup_thumb.jpg'; }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {guide && (
                  <span className="badge-pill" style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#C7D2FE', whiteSpace: 'nowrap' }}>
                    {guide.categoryName}
                  </span>
                )}
                <span className="badge-pill" style={{ background: localized.hasCustomPack ? 'rgba(99, 102, 241, 0.2)' : 'rgba(16, 185, 129, 0.2)', color: localized.hasCustomPack ? '#A5B4FC' : '#6EE7B7', display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}>
                  {localized.hasCustomPack ? <Package size={12} /> : <Zap size={12} />}
                  <span>{localized.hasCustomPack ? t('packBadge') : t('ruleBadge')}</span>
                </span>
              </div>

              <h1 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 900, lineHeight: 1.25, wordBreak: 'keep-all' }}>
                {localized.title}
              </h1>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.65 }}>
                {guide?.summary || localized.subtitle}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '0.9rem', color: '#CBD5E1' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Users size={16} color="#A5B4FC" /> {playerLabel}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Clock size={16} color="#FBBF24" /> {t('estimatedMinutes', { min: localized.estimatedMinutes })}
                </span>
              </div>

              <button
                className="btn btn-primary"
                style={{ padding: '14px 24px', fontSize: '1rem', fontWeight: 800, marginTop: '6px', width: 'fit-content' }}
                onClick={() => onPlayGame(gameId)}
              >
                <Play size={18} />
                <span>{labels.playCta}</span>
              </button>
            </div>
          </div>

          {/* 상세 소개 */}
          <section style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '14px', padding: '20px' }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#E2E8F0', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Target size={18} color="#818CF8" />
              <span>{labels.overview}</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: guide ? '12px' : 0 }}>
              {localized.description}
            </p>
            {guide && (
              <p style={{ color: '#E0E7FF', background: 'rgba(99, 102, 241, 0.12)', borderLeft: '3px solid #6366F1', padding: '12px 14px', borderRadius: '8px', lineHeight: 1.65 }}>
                <strong>핵심 목표:</strong> {guide.objective}
              </p>
            )}
          </section>

          {/* 진행 규칙 */}
          <section>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#E2E8F0', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={18} color="#38BDF8" />
              <span>{labels.steps}</span>
            </h2>
            <ol style={{ paddingLeft: '22px', display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {(guide ? guide.steps : (localized.rulesOverview || [])).map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          </section>

          {/* 전략 팁 & 디스코드 팁 */}
          {guide && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
              <section style={{ background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: '14px', padding: '18px' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#6EE7B7', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Lightbulb size={18} />
                  <span>승리 전략 & 실전 팁</span>
                </h2>
                <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', color: '#CBD5E1', lineHeight: 1.65, fontSize: '0.92rem' }}>
                  {guide.tips.map((tip, idx) => <li key={idx}>{tip}</li>)}
                </ul>
              </section>

              <section style={{ background: 'rgba(139, 92, 246, 0.06)', border: '1px solid rgba(139, 92, 246, 0.25)', borderRadius: '14px', padding: '18px' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#C4B5FD', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Mic size={18} />
                  <span>디스코드 음성방 활용 팁</span>
                </h2>
                <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', color: '#CBD5E1', lineHeight: 1.65, fontSize: '0.92rem' }}>
                  {guide.discordTips.map((dtip, idx) => <li key={idx}>{dtip}</li>)}
                </ul>
              </section>
            </div>
          )}

          {/* FAQ */}
          {guide && guide.faq.length > 0 && (
            <section>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#E2E8F0', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <HelpCircle size={18} color="#FBBF24" />
                <span>자주 묻는 질문 (FAQ)</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {guide.faq.map((item, idx) => (
                  <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '12px', padding: '14px 16px' }}>
                    <h3 style={{ fontSize: '0.96rem', fontWeight: 700, color: '#F8FAFC', marginBottom: '6px' }}>Q. {item.q}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>A. {item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 비슷한 추천 게임 */}
          {relatedGames.length > 0 && (
            <section style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '20px' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#E2E8F0', marginBottom: '12px' }}>
                {labels.related}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                {relatedGames.map(rg => {
                  const locR = getLocalizedGame(rg, language);
                  return (
                    <a
                      key={rg.id}
                      href={`/games/${rg.id}`}
                      onClick={(e) => handleLink(e, `/games/${rg.id}`)}
                      style={{
                        textDecoration: 'none',
                        color: 'inherit',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--border-glass)',
                        borderRadius: '12px',
                        padding: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px'
                      }}
                    >
                      <strong style={{ fontSize: '0.92rem', color: '#F8FAFC' }}>{locR.title}</strong>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{locR.subtitle}</span>
                    </a>
                  );
                })}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
};
