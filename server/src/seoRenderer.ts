// server/src/seoRenderer.ts
// Route-specific SEO metadata, JSON-LD, and crawlable SSR HTML injection for AdSense & Search Console

import { INITIAL_GAMES } from '../../shared/gamesData';
import { GAME_GUIDES, getRelatedGameIds } from '../../shared/gameGuides';
import { EDITORIAL_GUIDES, getEditorialGuide } from '../../shared/editorialGuides';

const SITE_ORIGIN = 'https://www.discordparty.com';

function esc(value: string): string {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceMeta(html: string, opts: {
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd?: Record<string, any> | Record<string, any>[];
  bodyHtml: string;
}): string {
  const canonicalUrl = `${SITE_ORIGIN}${opts.canonicalPath}`;
  const safeTitle = esc(opts.title);
  const safeDesc = esc(opts.description);

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${esc(canonicalUrl)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${esc(canonicalUrl)}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta name="twitter:url" content="[^"]*"\s*\/>/, `<meta name="twitter:url" content="${esc(canonicalUrl)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${safeDesc}" />`);

  if (opts.jsonLd) {
    const ldJson = JSON.stringify(opts.jsonLd).replace(/</g, '\\u003c');
    out = out.replace('</head>', `    <script type="application/ld+json">${ldJson}</script>\n  </head>`);
  }

  out = out.replace('<div id="root"></div>', `<div id="root">${opts.bodyHtml}</div>`);
  return out;
}

function buildNavFooterHtml(): string {
  return `<nav aria-label="사이트 안내"><p><a href="/">메인 로비</a> | <a href="/guides">게임 가이드 &amp; 공략</a> | <a href="/about">PartyHub 소개</a> | <a href="/privacy">개인정보처리방침</a> | <a href="/terms">이용약관</a></p></nav>`;
}

export function buildSitemapXml(): string {
  const today = '2026-12-23';
  const urls: string[] = [
    `  <url>
    <loc>${SITE_ORIGIN}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="ko" href="${SITE_ORIGIN}/?lang=ko" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/?lang=en" />
    <xhtml:link rel="alternate" hreflang="ja" href="${SITE_ORIGIN}/?lang=ja" />
    <xhtml:link rel="alternate" hreflang="zh-TW" href="${SITE_ORIGIN}/?lang=zh-TW" />
    <xhtml:link rel="alternate" hreflang="de" href="${SITE_ORIGIN}/?lang=de" />
    <xhtml:link rel="alternate" hreflang="pt" href="${SITE_ORIGIN}/?lang=pt" />
    <xhtml:link rel="alternate" hreflang="es" href="${SITE_ORIGIN}/?lang=es" />
    <xhtml:link rel="alternate" hreflang="fr" href="${SITE_ORIGIN}/?lang=fr" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/" />
  </url>`,
    `  <url>
    <loc>${SITE_ORIGIN}/guides</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`
  ];

  for (const g of EDITORIAL_GUIDES) {
    urls.push(`  <url>
    <loc>${SITE_ORIGIN}/guides/${esc(g.slug)}</loc>
    <lastmod>${esc(g.updatedAt)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }

  for (const game of INITIAL_GAMES) {
    urls.push(`  <url>
    <loc>${SITE_ORIGIN}/games/${esc(game.id)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }

  for (const p of ['/about', '/privacy', '/terms']) {
    urls.push(`  <url>
    <loc>${SITE_ORIGIN}${p}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;
}

export function renderSeoPage(indexHtml: string, reqPath: string): { status: number; html: string } | null {
  const cleanPath = reqPath.length > 1 && reqPath.endsWith('/') ? reqPath.slice(0, -1) : reqPath;

  // 1. Home (/)
  if (cleanPath === '/') {
    const gameListHtml = INITIAL_GAMES.map(g => {
      const players = g.minPlayers === g.maxPlayers ? `${g.minPlayers}명` : `${g.minPlayers}~${g.maxPlayers}명`;
      return `<li><a href="/games/${esc(g.id)}"><strong>${esc(g.title)}</strong></a> (${esc(players)} · 약 ${g.estimatedMinutes}분) — ${esc(g.subtitle)}</li>`;
    }).join('\n');
    const guideListHtml = EDITORIAL_GUIDES.map(a =>
      `<li><a href="/guides/${esc(a.slug)}">${esc(a.title)}</a> — ${esc(a.subtitle)}</li>`
    ).join('\n');

    return {
      status: 200,
      html: replaceMeta(indexHtml, {
        title: 'PartyHub - 디스코드 파티게임 & 미니게임 플랫폼 | 웹 게임',
        description: `디스코드 음성 통화방에서 친구들과 링크 하나로 바로 즐기는 ${INITIAL_GAMES.length}종 실시간 웹 파티게임 플랫폼! 서부의 결투, 릴레이 막장 소설, 라이어 게임, 이상형 월드컵, 밸런스 토론 등을 브라우저에서 바로 플레이하세요.`,
        canonicalPath: '/',
        bodyHtml: `<main style="max-width:960px;margin:0 auto;padding:24px;color:#E2E8F0;line-height:1.7;">
<h1>PartyHub - 디스코드 파티게임 &amp; 미니게임 플랫폼</h1>
<p>PartyHub는 디스코드(Discord) 음성 채널 및 웹 브라우저에서 친구들과 링크 하나로 바로 즐기는 ${INITIAL_GAMES.length}종 실시간 웹 파티게임 플랫폼입니다. 설치나 회원가입 없이 PC·모바일 어디서든 원클릭으로 방을 만들고 플레이할 수 있습니다.</p>
<section><h2>수록 파티게임 ${INITIAL_GAMES.length}종 규칙 &amp; 가이드</h2><ul>${gameListHtml}</ul></section>
<section><h2>추천 파티게임 가이드 &amp; 공략</h2><ul>${guideListHtml}</ul></section>
${buildNavFooterHtml()}
</main>`
      })
    };
  }

  // 2. Guides Hub (/guides)
  if (cleanPath === '/guides') {
    const articlesHtml = EDITORIAL_GUIDES.map(a => `
<article>
  <h2><a href="/guides/${esc(a.slug)}">${esc(a.title)}</a></h2>
  <p>${esc(a.summary)}</p>
</article>`).join('\n');
    const gamesHtml = INITIAL_GAMES.map(g =>
      `<li><a href="/games/${esc(g.id)}">${esc(g.title)} 규칙 및 공략 가이드</a></li>`
    ).join('\n');

    return {
      status: 200,
      html: replaceMeta(indexHtml, {
        title: '디스코드 파티게임 가이드 & 공략 모음 - PartyHub',
        description: '인원수별 디스코드 파티게임 추천, 아이스브레이킹 진행 팁, 라이어 게임·마피아·가짜 화가 심리전 공략, 커스텀 팩 제작 매뉴얼까지 한곳에서 확인하세요.',
        canonicalPath: '/guides',
        bodyHtml: `<main style="max-width:960px;margin:0 auto;padding:24px;color:#E2E8F0;line-height:1.7;">
<h1>디스코드 파티게임 가이드 &amp; 공략 모음</h1>
<p>친구들과 디스코드 음성방에서 PartyHub의 ${INITIAL_GAMES.length}종 웹 파티게임을 더 재미있게 즐기기 위한 실전 가이드와 공략집입니다.</p>
${articlesHtml}
<section><h2>전체 ${INITIAL_GAMES.length}종 게임별 상세 규칙 사전</h2><ul>${gamesHtml}</ul></section>
${buildNavFooterHtml()}
</main>`
      })
    };
  }

  // 3. Individual Editorial Guide (/guides/:slug)
  const guideMatch = cleanPath.match(/^\/guides\/([a-z0-9-]+)$/);
  if (guideMatch) {
    const article = getEditorialGuide(guideMatch[1]);
    if (!article) {
      return {
        status: 404,
        html: replaceMeta(indexHtml, {
          title: '가이드를 찾을 수 없습니다 - PartyHub',
          description: '요청하신 가이드 페이지가 존재하지 않습니다.',
          canonicalPath: '/guides',
          bodyHtml: `<main style="max-width:820px;margin:0 auto;padding:40px;color:#E2E8F0;"><h1>가이드를 찾을 수 없습니다</h1><p><a href="/guides">전체 가이드 목록으로 돌아가기</a></p></main>`
        })
      };
    }

    const sectionsHtml = article.sections.map(sec => {
      const ps = sec.paragraphs.map(p => `<p>${esc(p)}</p>`).join('\n');
      const ul = sec.bullets && sec.bullets.length > 0
        ? `<ul>${sec.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>`
        : '';
      return `<section><h2>${esc(sec.heading)}</h2>${ps}${ul}</section>`;
    }).join('\n');

    const relatedHtml = article.relatedGameIds
      .map(id => INITIAL_GAMES.find(g => g.id === id))
      .filter((g): g is typeof INITIAL_GAMES[number] => Boolean(g))
      .map(g => `<li><a href="/games/${esc(g.id)}">${esc(g.title)} 가이드 보기</a></li>`)
      .join('');

    return {
      status: 200,
      html: replaceMeta(indexHtml, {
        title: `${article.title} - PartyHub 가이드`,
        description: article.summary,
        canonicalPath: `/guides/${article.slug}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.summary,
          dateModified: article.updatedAt,
          datePublished: article.updatedAt,
          inLanguage: 'ko',
          author: { '@type': 'Organization', name: 'PartyHub' },
          publisher: { '@type': 'Organization', name: 'PartyHub', url: SITE_ORIGIN },
          mainEntityOfPage: `${SITE_ORIGIN}/guides/${article.slug}`
        },
        bodyHtml: `<article style="max-width:920px;margin:0 auto;padding:24px;color:#E2E8F0;line-height:1.75;">
<h1>${esc(article.title)}</h1>
<p><strong>${esc(article.subtitle)}</strong></p>
<p>${esc(article.summary)}</p>
${sectionsHtml}
<section><h2>관련 게임</h2><ul>${relatedHtml}</ul></section>
${buildNavFooterHtml()}
</article>`
      })
    };
  }

  // 4. Individual Game Guide Page (/games/:gameId)
  const gameMatch = cleanPath.match(/^\/games\/([a-z0-9-]+)$/);
  if (gameMatch) {
    const game = INITIAL_GAMES.find(g => g.id === gameMatch[1]);
    if (!game) {
      return {
        status: 404,
        html: replaceMeta(indexHtml, {
          title: '게임을 찾을 수 없습니다 - PartyHub',
          description: '요청하신 게임 페이지가 존재하지 않습니다.',
          canonicalPath: '/',
          bodyHtml: `<main style="max-width:820px;margin:0 auto;padding:40px;color:#E2E8F0;"><h1>게임을 찾을 수 없습니다</h1><p><a href="/">PartyHub 메인 로비로 돌아가기</a></p></main>`
        })
      };
    }

    const guide = GAME_GUIDES[game.id];
    const playersText = game.minPlayers === game.maxPlayers ? `${game.minPlayers}명 전용` : `${game.minPlayers}~${game.maxPlayers}명`;
    const relatedHtml = getRelatedGameIds(game.id, INITIAL_GAMES.map(g => g.id), 4)
      .map(id => INITIAL_GAMES.find(g => g.id === id))
      .filter((g): g is typeof INITIAL_GAMES[number] => Boolean(g))
      .map(g => `<li><a href="/games/${esc(g.id)}">${esc(g.title)}</a> — ${esc(g.subtitle)}</li>`)
      .join('');

    const stepsHtml = (guide ? guide.steps : (game.rulesOverview || [])).map(s => `<li>${esc(s)}</li>`).join('');
    const tipsHtml = guide ? guide.tips.map(t => `<li>${esc(t)}</li>`).join('') : '';
    const discordHtml = guide ? guide.discordTips.map(d => `<li>${esc(d)}</li>`).join('') : '';
    const faqHtml = guide && guide.faq.length > 0
      ? `<section><h2>자주 묻는 질문 (FAQ)</h2>${guide.faq.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</section>`
      : '';

    const jsonLd: Record<string, any>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'VideoGame',
        name: game.title,
        description: game.description,
        url: `${SITE_ORIGIN}/games/${game.id}`,
        gamePlatform: 'Web Browser',
        applicationCategory: 'Game',
        numberOfPlayers: {
          '@type': 'QuantitativeValue',
          minValue: game.minPlayers,
          maxValue: game.maxPlayers
        },
        inLanguage: 'ko'
      }
    ];
    if (guide && guide.faq.length > 0) {
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: guide.faq.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      });
    }

    return {
      status: 200,
      html: replaceMeta(indexHtml, {
        title: `${game.title} 규칙·공략·플레이 가이드 - PartyHub`,
        description: guide ? `${guide.summary}. ${game.description}`.slice(0, 160) : game.description.slice(0, 160),
        canonicalPath: `/games/${game.id}`,
        jsonLd,
        bodyHtml: `<article style="max-width:920px;margin:0 auto;padding:24px;color:#E2E8F0;line-height:1.75;">
<h1>${esc(game.title)}</h1>
<p><strong>${esc(guide?.summary || game.subtitle)}</strong></p>
<p>권장 인원: ${esc(playersText)} · 예상 플레이 시간: 약 ${game.estimatedMinutes}분</p>
<section><h2>게임 소개 및 핵심 목표</h2><p>${esc(game.description)}</p>${guide ? `<p><strong>핵심 목표:</strong> ${esc(guide.objective)}</p>` : ''}</section>
<section><h2>단계별 진행 규칙</h2><ol>${stepsHtml}</ol></section>
${guide ? `<section><h2>승리 전략 &amp; 실전 팁</h2><ul>${tipsHtml}</ul></section><section><h2>디스코드 음성방 활용 팁</h2><ul>${discordHtml}</ul></section>` : ''}
${faqHtml}
<section><h2>함께 즐기기 좋은 추천 게임</h2><ul>${relatedHtml}</ul></section>
${buildNavFooterHtml()}
</article>`
      })
    };
  }

  // 5. About (/about)
  if (cleanPath === '/about') {
    const gamesHtml = INITIAL_GAMES.map(g =>
      `<li><a href="/games/${esc(g.id)}"><strong>${esc(g.title)}</strong></a> — ${esc(g.description)}</li>`
    ).join('\n');
    return {
      status: 200,
      html: replaceMeta(indexHtml, {
        title: `PartyHub 소개 및 ${INITIAL_GAMES.length}종 디스코드 파티게임 가이드`,
        description: `PartyHub(파티허브)는 디스코드 음성 채널 및 웹 브라우저에서 링크 하나로 바로 즐기는 ${INITIAL_GAMES.length}종 실시간 파티게임 플랫폼입니다.`,
        canonicalPath: '/about',
        bodyHtml: `<article style="max-width:920px;margin:0 auto;padding:24px;color:#E2E8F0;line-height:1.75;">
<h1>PartyHub 소개 및 이용 안내</h1>
<p>PartyHub(파티허브)는 디스코드(Discord) 음성 채널 및 웹 브라우저에서 친구들과 링크 하나로 별도의 설치 없이 즉시 즐길 수 있는 실시간 웹 파티게임 &amp; 미니게임 플랫폼입니다.</p>
<section><h2>주요 특징</h2><ul><li>무설치 원클릭 플레이</li><li>${INITIAL_GAMES.length}종 실시간 파티게임 완비</li><li>디스코드 음성 통화 최적화</li><li>커스텀 팩 및 8개 국어 다국어 지원</li></ul></section>
<section><h2>수록 게임 전체 목록</h2><ul>${gamesHtml}</ul></section>
<section><h2>문의 및 지원</h2><p>이메일: chanchan6310@gmail.com</p></section>
${buildNavFooterHtml()}
</article>`
      })
    };
  }

  // 6. Privacy (/privacy)
  if (cleanPath === '/privacy') {
    return {
      status: 200,
      html: replaceMeta(indexHtml, {
        title: '개인정보처리방침 (Privacy Policy) - PartyHub',
        description: 'PartyHub의 개인정보 수집 항목, 쿠키 및 Google Analytics/AdSense 광고 도구 이용 안내, 파기 정책 및 문의처를 안내합니다.',
        canonicalPath: '/privacy',
        bodyHtml: `<article style="max-width:920px;margin:0 auto;padding:24px;color:#E2E8F0;line-height:1.75;">
<h1>개인정보처리방침 (Privacy Policy)</h1>
<p>최종 수정일: 2026년 12월 21일</p>
<h2>1. 수집하는 개인정보 항목</h2>
<p>PartyHub는 별도의 회원가입이나 로그인을 요구하지 않습니다. 게임 방 생성 및 참여 시 사용자가 자발적으로 입력하는 임시 닉네임과 선택한 아바타 이모지만을 게임 세션 진행 목적으로 실시간 메모리(RAM)에 일시적으로 처리하며, 게임 세션 종료 시 즉시 파기됩니다.</p>
<h2>2. 서비스 이용 과정에서 자동 수집되는 정보</h2>
<p>서비스 안정성 유지 및 통계 분석을 위해 접속 IP 주소, 브라우저 종류, 방문 시간 등의 기술적 로그가 웹 서버에 자동으로 기록될 수 있습니다.</p>
<h2>3. 쿠키(Cookie) 및 광고/분석 도구 사용</h2>
<p>본 사이트는 사이트 트래픽 분석을 위해 Google Analytics와 광고 게재를 위해 Google AdSense를 사용할 수 있습니다. 구글은 사용자의 이전 방문 기록을 바탕으로 관심 기반 광고를 게재하기 위해 쿠키(Cookie)를 활용할 수 있습니다. 사용자는 브라우저 설정을 통해 쿠키 저장을 거부할 수 있습니다.</p>
<h2>4. 개인정보의 보유 및 파기</h2>
<p>게임 중 사용된 인게임 세션 데이터는 방이 해산되거나 모든 참가자가 퇴장하면 메모리에서 즉시 파기됩니다. 별도의 개인 식별 정보는 데이터베이스에 영구 저장되지 않습니다.</p>
<h2>5. 개인정보 보호책임자 및 문의</h2>
<p>개인정보 처리방침과 관련된 문의사항은 담당자(chanchan6310@gmail.com)에게 문의해 주시기 바랍니다.</p>
${buildNavFooterHtml()}
</article>`
      })
    };
  }

  // 7. Terms (/terms)
  if (cleanPath === '/terms') {
    return {
      status: 200,
      html: replaceMeta(indexHtml, {
        title: '서비스 이용약관 (Terms of Service) - PartyHub',
        description: 'PartyHub 실시간 웹 파티게임 플랫폼의 이용 조건, 이용자 의무, 커스텀 팩 권리 및 면책조항을 안내합니다.',
        canonicalPath: '/terms',
        bodyHtml: `<article style="max-width:920px;margin:0 auto;padding:24px;color:#E2E8F0;line-height:1.75;">
<h1>서비스 이용약관 (Terms of Service)</h1>
<p>최종 수정일: 2026년 12월 21일</p>
<h2>1. 목적</h2>
<p>본 약관은 PartyHub(이하 "서비스")가 제공하는 온라인 파티게임 플랫폼의 이용 조건 및 절차, 이용자와 서비스 제공자의 권리, 의무 및 책임사항을 규정함을 목적으로 합니다.</p>
<h2>2. 서비스의 성격 및 면책조항</h2>
<p>PartyHub는 비공식 서드파티 웹 엔터테인먼트 서비스이며, Discord Inc.와 직접적인 제휴, 승인 또는 후원 관계가 없습니다. 서비스는 무료로 제공되며, 서버 점검, 네트워크 장애 등으로 인한 일시적 중단에 대해 고의나 중과실이 없는 한 책임을 지지 않습니다.</p>
<h2>3. 이용자의 의무 및 금지행위</h2>
<p>이용자는 음란·폭력·혐오·불법적인 커스텀 팩 등록, 서버 마비 및 비정상 트래픽 유발, 타인의 권리 침해 행위를 하여서는 안 됩니다.</p>
<h2>4. 커스텀 팩 및 콘텐츠에 관한 권리</h2>
<p>이용자가 서비스 내에 등록한 커스텀 팩의 저작권은 해당 이용자에게 있으며, 타인의 저작권을 침해한 경우 민형사상 책임은 등록자 본인에게 있습니다.</p>
${buildNavFooterHtml()}
</article>`
      })
    };
  }

  return null;
}
