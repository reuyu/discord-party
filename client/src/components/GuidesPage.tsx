// client/src/components/GuidesPage.tsx
import React, { useEffect } from 'react';
import { ArrowLeft, BookOpen, Clock, ArrowRight, Gamepad2 } from 'lucide-react';
import { EDITORIAL_GUIDES, getEditorialGuide } from '../../../shared/editorialGuides';
import { INITIAL_GAMES, getLocalizedGame } from '../../../shared/gamesData';
import { useLanguage } from '../i18n/LanguageContext';
import { Footer } from './Footer';
import { trackEvent, trackPageView } from '../utils/analytics';

interface GuidesPageProps {
  slug?: string | null;
  onGoHome: () => void;
  onNavigate: (path: string) => void;
}

export const GuidesPage: React.FC<GuidesPageProps> = ({ slug, onGoHome, onNavigate }) => {
  const { language } = useLanguage();
  const isKo = language === 'ko';
  const isJa = language === 'ja';
  const article = slug ? getEditorialGuide(slug) : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (article) {
      const title = `${article.title} - PartyHub`;
      document.title = title;
      trackPageView(`/guides/${article.slug}`, title);
      trackEvent('guide_article_view', { slug: article.slug, language });
    } else if (slug) {
      document.title = isKo ? '가이드를 찾을 수 없습니다 - PartyHub' : 'Guide Not Found - PartyHub';
    } else {
      const title = isJa
        ? 'Discord パーティーゲーム ガイド＆攻略 - PartyHub'
        : isKo
        ? '디스코드 파티게임 가이드 & 공략 모음 - PartyHub'
        : 'Discord Party Game Guides & Tips - PartyHub';
      document.title = title;
      trackPageView('/guides', title);
    }
  }, [slug, article, language, isKo, isJa]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (slug && !article) {
    return (
      <div className="app-container">
        <main className="main-content" style={{ maxWidth: '820px', textAlign: 'center', paddingTop: '80px' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>가이드를 찾을 수 없습니다</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>요청하신 가이드 문서가 존재하지 않습니다.</p>
          <a href="/guides" className="btn btn-primary" onClick={(e) => handleLink(e, '/guides')}>
            전체 가이드 목록 보기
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
              <span>{isJa ? 'ロビーへ' : isKo ? '메인 로비' : 'Lobby'}</span>
            </button>
            {article && (
              <a href="/guides" className="btn btn-secondary" onClick={(e) => handleLink(e, '/guides')}>
                <BookOpen size={16} />
                <span>{isJa ? 'ガイド一覧' : isKo ? '가이드 목록' : 'All Guides'}</span>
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
                  <Clock size={14} /> 약 {article.readMinutes}분 읽기 · 업데이트 {article.updatedAt}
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
                  <span>이 글에서 소개한 게임 바로 보기</span>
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
                  {isJa ? 'Discord パーティーゲーム ガイド＆攻略' : isKo ? '디스코드 파티게임 가이드 & 공략' : 'Discord Party Game Guides & Tips'}
                </h1>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {isJa
                  ? '人数別のおすすめゲームやボイス通話で盛り上がるコツをまとめたPartyHub公式ガイドです。'
                  : isKo
                  ? '인원수별 추천 게임부터 추리 게임 필승 전략, 커스텀 팩 제작 매뉴얼, 음성방 활용 팁까지 PartyHub가 직접 정리한 실전 가이드를 모아뒀습니다.'
                  : 'Group-size recommendations, bluffing tips, and quick-start guides for all PartyHub Discord browser games.'}
              </p>
            </section>

            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              {EDITORIAL_GUIDES.map(item => (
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
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>약 {item.readMinutes}분</span>
                  </div>
                  <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#F8FAFC', lineHeight: 1.4, wordBreak: 'keep-all' }}>
                    {item.title}
                  </h2>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1 }}>
                    {item.summary}
                  </p>
                  <span style={{ fontSize: '0.84rem', color: '#818CF8', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    자세히 읽기 <ArrowRight size={14} />
                  </span>
                </a>
              ))}
            </section>

            <section className="glass-panel" style={{ padding: '26px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#FFF', marginBottom: '14px' }}>
                {isJa ? `🎮 全${INITIAL_GAMES.length}ゲーム ルール＆攻略一覧` : isKo ? `🎮 전체 ${INITIAL_GAMES.length}종 게임별 규칙·공략 사전` : `🎮 All ${INITIAL_GAMES.length} Game Guides`}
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
                        {g.minPlayers === g.maxPlayers ? `${g.minPlayers}명 전용` : `${g.minPlayers}~${g.maxPlayers}명`} · 약 {g.estimatedMinutes}분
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
