// client/src/components/GuidesPage.tsx
import React, { useEffect } from 'react';
import { ArrowLeft, BookOpen, Clock, ArrowRight, Gamepad2 } from 'lucide-react';
import { EDITORIAL_GUIDES, getEditorialGuide } from '../../../shared/editorialGuides';
import { INITIAL_GAMES, getLocalizedGame } from '../../../shared/gamesData';
import { SupportedLanguage } from '../../../shared/types';
import { useLanguage } from '../i18n/LanguageContext';
import { Footer } from './Footer';
import { trackEvent, trackPageView } from '../utils/analytics';

interface GuidesUiLabels {
  hubTitle: string;
  hubSubtitle: string;
  pageTitleSuffix: string;
  notFoundTitle: string;
  notFoundDesc: string;
  viewAllGuides: string;
  lobby: string;
  allGuides: string;
  readTime: (m: number) => string;
  readTimeUpdated: (m: number, date: string) => string;
  readMore: string;
  relatedHeading: string;
  allGamesHeading: (n: number) => string;
  playersRange: (min: number, max: number) => string;
  minShort: (m: number) => string;
}

const GUIDES_UI_LABELS: Record<SupportedLanguage, GuidesUiLabels> = {
  ko: {
    hubTitle: '디스코드 파티게임 가이드 & 공략',
    hubSubtitle: '인원수별 추천 게임부터 추리 게임 필승 전략, 커스텀 팩 제작 매뉴얼, 음성방 활용 팁까지 PartyHub가 직접 정리한 실전 가이드를 모아뒀습니다.',
    pageTitleSuffix: '디스코드 파티게임 가이드 & 공략 모음',
    notFoundTitle: '가이드를 찾을 수 없습니다',
    notFoundDesc: '요청하신 가이드 문서가 존재하지 않습니다.',
    viewAllGuides: '전체 가이드 목록 보기',
    lobby: '메인 로비',
    allGuides: '가이드 목록',
    readTime: (m) => `약 ${m}분`,
    readTimeUpdated: (m, d) => `약 ${m}분 읽기 · 업데이트 ${d}`,
    readMore: '자세히 읽기',
    relatedHeading: '이 글에서 소개한 게임 바로 보기',
    allGamesHeading: (n) => `🎮 전체 ${n}종 게임별 규칙·공략 사전`,
    playersRange: (min, max) => (min === max ? `${min}명 전용` : `${min}~${max}명`),
    minShort: (m) => `약 ${m}분`
  },
  en: {
    hubTitle: 'Discord Party Game Guides & Tips',
    hubSubtitle: 'Group-size recommendations, bluffing tips, and quick-start guides for all PartyHub Discord browser games.',
    pageTitleSuffix: 'Discord Party Game Guides & Tips',
    notFoundTitle: 'Guide Not Found',
    notFoundDesc: 'The requested guide does not exist.',
    viewAllGuides: 'View All Guides',
    lobby: 'Lobby',
    allGuides: 'All Guides',
    readTime: (m) => `~${m} min`,
    readTimeUpdated: (m, d) => `~${m} min read · Updated ${d}`,
    readMore: 'Read Guide',
    relatedHeading: 'Featured Games in This Guide',
    allGamesHeading: (n) => `🎮 All ${n} Game Guides`,
    playersRange: (min, max) => (min === max ? `${min} players` : `${min}–${max} players`),
    minShort: (m) => `~${m} min`
  },
  ja: {
    hubTitle: 'Discord パーティーゲーム ガイド＆攻略',
    hubSubtitle: '人数別のおすすめゲームやボイス通話で盛り上がるコツをまとめたPartyHub公式ガイドです。',
    pageTitleSuffix: 'Discord パーティーゲーム ガイド＆攻略',
    notFoundTitle: 'ガイドが見つかりません',
    notFoundDesc: 'リクエストされたガイドは存在しません。',
    viewAllGuides: 'ガイド一覧を見る',
    lobby: 'ロビーへ',
    allGuides: 'ガイド一覧',
    readTime: (m) => `約${m}分`,
    readTimeUpdated: (m, d) => `約${m}分 · 更新 ${d}`,
    readMore: '詳しく読む',
    relatedHeading: 'このガイドで紹介したゲーム',
    allGamesHeading: (n) => `🎮 全${n}ゲーム ルール＆攻略一覧`,
    playersRange: (min, max) => (min === max ? `${min}人専用` : `${min}〜${max}人`),
    minShort: (m) => `約${m}分`
  },
  'zh-TW': {
    hubTitle: 'Discord 派對遊戲指南與攻略',
    hubSubtitle: '整理依人數推薦的遊戲、心理戰技巧與語音開房教學的 PartyHub 官方指南。',
    pageTitleSuffix: 'Discord 派對遊戲指南與攻略',
    notFoundTitle: '找不到指南',
    notFoundDesc: '找不到您請求的指南頁面。',
    viewAllGuides: '檢視全部指南',
    lobby: '大廳',
    allGuides: '全部指南',
    readTime: (m) => `約 ${m} 分鐘`,
    readTimeUpdated: (m, d) => `約 ${m} 分鐘閱讀 · 更新 ${d}`,
    readMore: '閱讀詳情',
    relatedHeading: '本指南推薦遊戲',
    allGamesHeading: (n) => `🎮 全部 ${n} 款遊戲規則`,
    playersRange: (min, max) => (min === max ? `${min}人專用` : `${min}～${max}人`),
    minShort: (m) => `約${m}分鐘`
  },
  de: {
    hubTitle: 'Discord Partyspiele Guides & Tipps',
    hubSubtitle: 'Empfehlungen nach Gruppengröße, Bluff-Tipps und Schnellstart-Anleitungen für alle PartyHub-Spiele.',
    pageTitleSuffix: 'Discord Partyspiele Guides & Tipps',
    notFoundTitle: 'Guide nicht gefunden',
    notFoundDesc: 'Der angeforderte Guide existiert nicht.',
    viewAllGuides: 'Alle Guides ansehen',
    lobby: 'Lobby',
    allGuides: 'Alle Guides',
    readTime: (m) => `~${m} Min.`,
    readTimeUpdated: (m, d) => `~${m} Min. Lesezeit · Aktualisiert ${d}`,
    readMore: 'Weiterlesen',
    relatedHeading: 'Vorgestellte Spiele in diesem Guide',
    allGamesHeading: (n) => `🎮 Alle ${n} Spielanleitungen`,
    playersRange: (min, max) => (min === max ? `${min} Spieler` : `${min}–${max} Spieler`),
    minShort: (m) => `~${m} Min.`
  },
  pt: {
    hubTitle: 'Guias e Dicas de Jogos para Discord',
    hubSubtitle: 'Recomendações por tamanho de grupo, dicas de blefe e guias rápidos para todos os jogos do PartyHub.',
    pageTitleSuffix: 'Guias e Dicas de Jogos para Discord',
    notFoundTitle: 'Guia não encontrado',
    notFoundDesc: 'O guia solicitado não existe.',
    viewAllGuides: 'Ver Todos os Guias',
    lobby: 'Lobby',
    allGuides: 'Todos os Guias',
    readTime: (m) => `~${m} min`,
    readTimeUpdated: (m, d) => `~${m} min de leitura · Atualizado ${d}`,
    readMore: 'Ler Guia',
    relatedHeading: 'Jogos Destacados Neste Guia',
    allGamesHeading: (n) => `🎮 Todos os ${n} Guias de Jogos`,
    playersRange: (min, max) => (min === max ? `${min} jogadores` : `${min}–${max} jogadores`),
    minShort: (m) => `~${m} min`
  },
  es: {
    hubTitle: 'Guías y Consejos de Juegos para Discord',
    hubSubtitle: 'Recomendaciones por grupo, consejos de engaño y guías rápidas para todos los juegos de PartyHub.',
    pageTitleSuffix: 'Guías y Consejos de Juegos para Discord',
    notFoundTitle: 'Guía no encontrada',
    notFoundDesc: 'La guía solicitada no existe.',
    viewAllGuides: 'Ver Todas las Guías',
    lobby: 'Lobby',
    allGuides: 'Todas las Guías',
    readTime: (m) => `~${m} min`,
    readTimeUpdated: (m, d) => `~${m} min de lectura · Actualizado ${d}`,
    readMore: 'Leer Guía',
    relatedHeading: 'Juegos Destacados en Esta Guía',
    allGamesHeading: (n) => `🎮 Las ${n} Guías de Juegos`,
    playersRange: (min, max) => (min === max ? `${min} jugadores` : `${min}–${max} jugadores`),
    minShort: (m) => `~${m} min`
  },
  fr: {
    hubTitle: 'Guides et Astuces Jeux Discord',
    hubSubtitle: 'Sélections par taille de groupe, astuces de bluff et guides rapides pour tous les jeux PartyHub.',
    pageTitleSuffix: 'Guides et Astuces Jeux Discord',
    notFoundTitle: 'Guide introuvable',
    notFoundDesc: 'Le guide demandé n’existe pas.',
    viewAllGuides: 'Voir Tous les Guides',
    lobby: 'Lobby',
    allGuides: 'Tous les Guides',
    readTime: (m) => `~${m} min`,
    readTimeUpdated: (m, d) => `~${m} min de lecture · Mis à jour ${d}`,
    readMore: 'Lire le Guide',
    relatedHeading: 'Jeux Présentés dans ce Guide',
    allGamesHeading: (n) => `🎮 Les ${n} Guides de Jeux`,
    playersRange: (min, max) => (min === max ? `${min} joueurs` : `${min}–${max} joueurs`),
    minShort: (m) => `~${m} min`
  }
};

interface GuidesPageProps {
  slug?: string | null;
  onGoHome: () => void;
  onNavigate: (path: string) => void;
}

export const GuidesPage: React.FC<GuidesPageProps> = ({ slug, onGoHome, onNavigate }) => {
  const { language } = useLanguage();
  const labels = GUIDES_UI_LABELS[language];
  const article = slug ? getEditorialGuide(slug) : null;
  const sortedGuides = [...EDITORIAL_GUIDES].sort((a, b) => {
    const aMatch = (a.lang || 'ko') === language ? 0 : 1;
    const bMatch = (b.lang || 'ko') === language ? 0 : 1;
    return aMatch - bMatch;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (article) {
      const title = `${article.title} - PartyHub`;
      document.title = title;
      trackPageView(`/guides/${article.slug}`, title);
      trackEvent('guide_article_view', { slug: article.slug, language });
    } else if (slug) {
      document.title = `${labels.notFoundTitle} - PartyHub`;
    } else {
      const title = `${labels.pageTitleSuffix} - PartyHub`;
      document.title = title;
      trackPageView('/guides', title);
    }
  }, [slug, article, language, labels]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (slug && !article) {
    return (
      <div className="app-container">
        <main className="main-content" style={{ maxWidth: '820px', textAlign: 'center', paddingTop: '80px' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>{labels.notFoundTitle}</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>{labels.notFoundDesc}</p>
          <a href="/guides" className="btn btn-primary" onClick={(e) => handleLink(e, '/guides')}>
            {labels.viewAllGuides}
          </a>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="app-container">
      <main className="main-content" style={{ maxWidth: '960px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn btn-secondary" onClick={onGoHome}>
              <ArrowLeft size={16} />
              <span>{labels.lobby}</span>
            </button>
            {article && (
              <a href="/guides" className="btn btn-secondary" onClick={(e) => handleLink(e, '/guides')}>
                <BookOpen size={16} />
                <span>{labels.allGuides}</span>
              </a>
            )}
          </div>
          <a href="/" onClick={(e) => handleLink(e, '/')} style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: '#FFF', fontWeight: 800 }}>
            <span style={{ fontSize: '1.3rem' }}>🎮</span>
            <span>PartyHub</span>
          </a>
        </div>

        {/* 개별 가이드 글 뷰 */}
        {article ? (
          <article className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <header>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
                <span className="badge-pill" style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#C7D2FE' }}>{article.category}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={14} /> {labels.readTimeUpdated(article.readMinutes, article.updatedAt)}
                </span>
              </div>
              <h1 style={{ fontSize: 'clamp(1.45rem, 3.2vw, 2.05rem)', fontWeight: 900, lineHeight: 1.3, marginBottom: '10px', wordBreak: 'keep-all' }}>
                {article.title}
              </h1>
              <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                {article.subtitle}
              </p>
            </header>

            <p style={{ background: 'rgba(99, 102, 241, 0.08)', borderLeft: '3px solid #6366F1', padding: '14px 16px', borderRadius: '8px', color: '#E2E8F0', lineHeight: 1.7 }}>
              {article.summary}
            </p>

            {article.sections.map((sec, idx) => (
              <section key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h2 style={{ fontSize: '1.22rem', fontWeight: 800, color: '#A5B4FC', marginTop: '6px' }}>{sec.heading}</h2>
                {sec.paragraphs.map((p, pidx) => (
                  <p key={pidx} style={{ color: '#CBD5E1', lineHeight: 1.8 }}>{p}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '7px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {sec.bullets.map((b, bidx) => <li key={bidx}>{b}</li>)}
                  </ul>
                )}
              </section>
            ))}

            {/* 관련 게임 링크 */}
            {article.relatedGameIds.length > 0 && (
              <section style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '20px' }}>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#E2E8F0', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Gamepad2 size={18} color="#818CF8" />
                  <span>{labels.relatedHeading}</span>
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                  {article.relatedGameIds.map(id => {
                    const g = INITIAL_GAMES.find(item => item.id === id);
                    if (!g) return null;
                    const loc = getLocalizedGame(g, language);
                    return (
                      <a
                        key={id}
                        href={`/games/${id}`}
                        onClick={(e) => handleLink(e, `/games/${id}`)}
                        style={{
                          textDecoration: 'none',
                          color: 'inherit',
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid var(--border-glass)',
                          borderRadius: '12px',
                          padding: '14px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px'
                        }}
                      >
                        <strong style={{ color: '#FFF', fontSize: '0.94rem' }}>{loc.title}</strong>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', lineHeight: 1.4 }}>{loc.subtitle}</span>
                      </a>
                    );
                  })}
                </div>
              </section>
            )}
          </article>
        ) : (
          /* 가이드 허브 목록 뷰 */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <section className="glass-panel" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', color: '#818CF8' }}>
                <BookOpen size={26} />
                <h1 style={{ fontSize: 'clamp(1.45rem, 3vw, 1.9rem)', fontWeight: 900, color: '#FFF' }}>
                  {labels.hubTitle}
                </h1>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {labels.hubSubtitle}
              </p>
            </section>

            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              {sortedGuides.map(item => (
                <a
                  key={item.slug}
                  href={`/guides/${item.slug}`}
                  onClick={(e) => handleLink(e, `/guides/${item.slug}`)}
                  className="glass-panel"
                  style={{
                    textDecoration: 'none',
                    color: 'inherit',
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <span className="badge-pill" style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#C7D2FE', fontSize: '0.72rem' }}>
                      {item.category}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{labels.readTime(item.readMinutes)}</span>
                  </div>
                  <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#F8FAFC', lineHeight: 1.4, wordBreak: 'keep-all' }}>
                    {item.title}
                  </h2>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1 }}>
                    {item.summary}
                  </p>
                  <span style={{ fontSize: '0.84rem', color: '#818CF8', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    {labels.readMore} <ArrowRight size={14} />
                  </span>
                </a>
              ))}
            </section>

            <section className="glass-panel" style={{ padding: '26px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#FFF', marginBottom: '14px' }}>
                {labels.allGamesHeading(INITIAL_GAMES.length)}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px' }}>
                {INITIAL_GAMES.map(g => {
                  const loc = getLocalizedGame(g, language);
                  return (
                    <a
                      key={g.id}
                      href={`/games/${g.id}`}
                      onClick={(e) => handleLink(e, `/games/${g.id}`)}
                      style={{
                        textDecoration: 'none',
                        color: 'inherit',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--border-glass)',
                        borderRadius: '10px',
                        padding: '12px 14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px'
                      }}
                    >
                      <strong style={{ fontSize: '0.92rem', color: '#F8FAFC' }}>{loc.title}</strong>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {labels.playersRange(g.minPlayers, g.maxPlayers)} · {labels.minShort(g.estimatedMinutes)}
                      </span>
                    </a>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};
