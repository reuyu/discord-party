// server/src/seoRenderer.ts
// Multilingual SSR SEO metadata, hreflang, JSON-LD, /llms.txt, and sitemap.xml generator

import { INITIAL_GAMES, getLocalizedGame } from '../../shared/gamesData';
import { GAME_GUIDES, getRelatedGameIds } from '../../shared/gameGuides';
import { EDITORIAL_GUIDES, getEditorialGuide } from '../../shared/editorialGuides';
import { SupportedLanguage } from '../../shared/types';

const SITE_ORIGIN = 'https://www.discordparty.com';
const SUPPORTED_LANGS: SupportedLanguage[] = ['ko', 'en', 'ja', 'zh-TW', 'de', 'pt', 'es', 'fr'];

const OG_LOCALE_MAP: Record<SupportedLanguage, string> = {
  ko: 'ko_KR',
  en: 'en_US',
  ja: 'ja_JP',
  'zh-TW': 'zh_TW',
  de: 'de_DE',
  pt: 'pt_BR',
  es: 'es_ES',
  fr: 'fr_FR'
};

const HOME_COPY: Record<SupportedLanguage, { title: string; description: string; h1: string; intro: string; gamesHeading: string; guidesHeading: string; playersSuffix: (min: number, max: number) => string; minLabel: (m: number) => string }> = {
  ko: {
    title: 'PartyHub - 디스코드 파티게임 & 미니게임 플랫폼 | 웹 게임',
    description: `디스코드 음성 통화방에서 친구들과 링크 하나로 바로 즐기는 ${INITIAL_GAMES.length}종 실시간 웹 파티게임 플랫폼! 서부의 결투, 기억 조작단, 릴레이 막장 소설, 라이어 게임, 이상형 월드컵 등을 브라우저에서 바로 플레이하세요.`,
    h1: 'PartyHub - 디스코드 파티게임 &amp; 미니게임 플랫폼',
    intro: `PartyHub는 디스코드(Discord) 음성 채널 및 웹 브라우저에서 친구들과 링크 하나로 바로 즐기는 ${INITIAL_GAMES.length}종 실시간 웹 파티게임 플랫폼입니다. 설치나 회원가입 없이 PC·모바일 어디서든 원클릭으로 방을 만들고 플레이할 수 있습니다.`,
    gamesHeading: `수록 파티게임 ${INITIAL_GAMES.length}종 규칙 &amp; 가이드`,
    guidesHeading: '추천 파티게임 가이드 &amp; 공략',
    playersSuffix: (min, max) => (min === max ? `${min}명` : `${min}~${max}명`),
    minLabel: (m) => `약 ${m}분`
  },
  en: {
    title: 'PartyHub - Discord Party Games & Mini-Games Platform | Web Games',
    description: `Play ${INITIAL_GAMES.length} free live browser party games on Discord voice chat with one link! No download or signup — enjoy Memory Forgers, High Noon Duel, Fake Artist, Liar Game, Balance Debate, and more.`,
    h1: 'PartyHub - Discord Party Games &amp; Web Mini-Games',
    intro: `PartyHub is a real-time browser party game platform built for Discord voice channels. Share one link to play ${INITIAL_GAMES.length} multiplayer games instantly on PC or mobile with zero downloads and zero accounts.`,
    gamesHeading: `All ${INITIAL_GAMES.length} Discord Party Games &amp; Guides`,
    guidesHeading: 'Party Game Guides &amp; Tips',
    playersSuffix: (min, max) => (min === max ? `${min} players` : `${min}–${max} players`),
    minLabel: (m) => `~${m} min`
  },
  ja: {
    title: 'PartyHub - Discord パーティーゲーム＆ミニゲーム | ウェブゲーム',
    description: `Discord通話でリンク1つですぐ遊べる${INITIAL_GAMES.length}種の無料リアルタイムWebパーティーゲーム！インストール・登録不要で記憶操作団、正午の決闘、ライアーゲーム、偽物画家探しを楽しめます。`,
    h1: 'PartyHub - Discord パーティーゲーム＆ミニゲーム',
    intro: `PartyHubはDiscord通話チャンネル向けに設計された${INITIAL_GAMES.length}種のリアルタイムブラウザゲームプラットフォームです。インストールや会員登録なし、PC・スマホからリンクひとつで即プレイできます。`,
    gamesHeading: `収録ゲーム全${INITIAL_GAMES.length}種ルール＆ガイド`,
    guidesHeading: 'おすすめガイド＆攻略',
    playersSuffix: (min, max) => (min === max ? `${min}人` : `${min}〜${max}人`),
    minLabel: (m) => `約${m}分`
  },
  'zh-TW': {
    title: 'PartyHub - Discord 派對遊戲與迷你遊戲平台 | 網頁遊戲',
    description: `透過 Discord 語音頻道一個連結即可暢玩 ${INITIAL_GAMES.length} 款即時網頁派對遊戲！免下載免註冊，包含記憶篡改團、正午決鬥、誰是臥底、假畫家等。`,
    h1: 'PartyHub - Discord 派對遊戲與迷你遊戲平台',
    intro: `PartyHub 是專為 Discord 語音頻道打造的 ${INITIAL_GAMES.length} 款即時網頁派對遊戲平台。無需安裝或註冊，電腦與手機一鍵開房即可開玩。`,
    gamesHeading: `全 ${INITIAL_GAMES.length} 款派對遊戲與規則`,
    guidesHeading: '推薦指南與攻略',
    playersSuffix: (min, max) => (min === max ? `${min}人` : `${min}～${max}人`),
    minLabel: (m) => `約${m}分鐘`
  },
  de: {
    title: 'PartyHub - Discord Partyspiele & Minispiele Plattform | Webspiele',
    description: `Spiele ${INITIAL_GAMES.length} kostenlose Echtzeit-Browser-Partyspiele im Discord-Sprachchat mit nur einem Link! Kein Download, keine Anmeldung.`,
    h1: 'PartyHub - Discord Partyspiele &amp; Web-Minispiele',
    intro: `PartyHub bietet ${INITIAL_GAMES.length} kostenlose Echtzeit-Partyspiele direkt im Browser für Discord-Voice-Chats auf PC und Smartphone.`,
    gamesHeading: `Alle ${INITIAL_GAMES.length} Partyspiele &amp; Regeln`,
    guidesHeading: 'Guides &amp; Tipps',
    playersSuffix: (min, max) => (min === max ? `${min} Spieler` : `${min}–${max} Spieler`),
    minLabel: (m) => `~${m} Min.`
  },
  pt: {
    title: 'PartyHub - Jogos de festa e minigames para Discord | Jogos web',
    description: `Jogue ${INITIAL_GAMES.length} jogos de festa gratuitos em tempo real no navegador para canais de voz do Discord com um único link! Sem downloads.`,
    h1: 'PartyHub - Jogos de Festa &amp; Minigames para Discord',
    intro: `PartyHub reúne ${INITIAL_GAMES.length} jogos multiplayer instantâneos no navegador otimizados para chamadas de voz do Discord.`,
    gamesHeading: `Todos os ${INITIAL_GAMES.length} Jogos e Regras`,
    guidesHeading: 'Guias e Dicas',
    playersSuffix: (min, max) => (min === max ? `${min} jogadores` : `${min}–${max} jogadores`),
    minLabel: (m) => `~${m} min`
  },
  es: {
    title: 'PartyHub - Juegos de fiesta y minijuegos para Discord | Juegos web',
    description: `¡Juega ${INITIAL_GAMES.length} juegos de fiesta gratis en tiempo real desde el navegador para llamadas de Discord con un solo enlace! Sin descargas.`,
    h1: 'PartyHub - Juegos de Fiesta y Minijuegos para Discord',
    intro: `PartyHub es una plataforma con ${INITIAL_GAMES.length} juegos multijugador instantáneos en el navegador pensados para voz en Discord.`,
    gamesHeading: `Los ${INITIAL_GAMES.length} Juegos y Reglas`,
    guidesHeading: 'Guías y Consejos',
    playersSuffix: (min, max) => (min === max ? `${min} jugadores` : `${min}–${max} jugadores`),
    minLabel: (m) => `~${m} min`
  },
  fr: {
    title: 'PartyHub - Jeux de fête et mini-jeux pour Discord | Jeux Web',
    description: `Jouez à ${INITIAL_GAMES.length} jeux de soirée gratuits en temps réel dans votre navigateur pour les vocaux Discord avec un seul lien ! Sans téléchargement.`,
    h1: 'PartyHub - Jeux de Fête &amp; Mini-jeux pour Discord',
    intro: `PartyHub propose ${INITIAL_GAMES.length} jeux multijoueurs instantanés dans le navigateur, optimisés pour les salons vocaux Discord.`,
    gamesHeading: `Les ${INITIAL_GAMES.length} Jeux et Règles`,
    guidesHeading: 'Guides et Astuces',
    playersSuffix: (min, max) => (min === max ? `${min} joueurs` : `${min}–${max} joueurs`),
    minLabel: (m) => `~${m} min`
  }
};

const GAME_PAGE_LABELS: Record<'ko' | 'en' | 'ja', { titleSuffix: string; overview: string; steps: string; players: string; duration: string; related: string; playCta: string }> = {
  ko: { titleSuffix: '규칙·공략·플레이 가이드', overview: '게임 소개 및 핵심 목표', steps: '단계별 진행 규칙', players: '권장 인원', duration: '예상 플레이 시간', related: '함께 즐기기 좋은 추천 게임', playCta: '방 만들고 바로 플레이' },
  en: { titleSuffix: 'Rules & Play Guide', overview: 'Overview & Goal', steps: 'How to Play', players: 'Players', duration: 'Estimated Time', related: 'More Recommended Games', playCta: 'Create Room & Play' },
  ja: { titleSuffix: 'ルール＆遊び方ガイド', overview: 'ゲーム紹介＆目的', steps: '基本ルール', players: '推奨人数', duration: 'プレイ目安', related: 'あわせておすすめ', playCta: 'ルームを作って遊ぶ' }
};

function normalizeLang(raw?: string): SupportedLanguage {
  if (!raw) return 'ko';
  if ((SUPPORTED_LANGS as string[]).includes(raw)) return raw as SupportedLanguage;
  const lower = raw.toLowerCase();
  if (lower.startsWith('zh')) return 'zh-TW';
  const found = SUPPORTED_LANGS.find(l => l.toLowerCase() === lower || lower.startsWith(l.split('-')[0]));
  return found || 'ko';
}

function esc(value: string): string {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function langHref(basePath: string, lang: SupportedLanguage): string {
  return lang === 'ko' ? `${SITE_ORIGIN}${basePath}` : `${SITE_ORIGIN}${basePath}?lang=${encodeURIComponent(lang)}`;
}

function buildHreflangHeadLinks(basePath: string): string {
  const links = SUPPORTED_LANGS.map(
    l => `    <link rel="alternate" hreflang="${l}" href="${esc(langHref(basePath, l))}" />`
  );
  links.push(`    <link rel="alternate" hreflang="x-default" href="${esc(`${SITE_ORIGIN}${basePath}`)}" />`);
  return links.join('\n');
}

function buildOgLocaleAlternates(currentLang: SupportedLanguage): string {
  return SUPPORTED_LANGS
    .filter(l => l !== currentLang)
    .map(l => `    <meta property="og:locale:alternate" content="${OG_LOCALE_MAP[l]}" />`)
    .join('\n');
}

function replaceMeta(html: string, opts: {
  title: string;
  description: string;
  canonicalUrl: string;
  lang: SupportedLanguage;
  hreflangBasePath?: string;
  jsonLd?: Record<string, any> | Record<string, any>[];
  bodyHtml: string;
}): string {
  const safeTitle = esc(opts.title);
  const safeDesc = esc(opts.description);
  const safeCanonical = esc(opts.canonicalUrl);
  const ogLocale = OG_LOCALE_MAP[opts.lang] || 'ko_KR';

  let out = html
    .replace(/<html lang="[^"]*">/, `<html lang="${opts.lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${safeCanonical}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${safeCanonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta property="og:locale" content="[^"]*"\s*\/>/, `<meta property="og:locale" content="${ogLocale}" />`)
    .replace(/(\s*<meta property="og:locale:alternate" content="[^"]*"\s*\/>)+/g, `\n${buildOgLocaleAlternates(opts.lang)}`)
    .replace(/<meta name="twitter:url" content="[^"]*"\s*\/>/, `<meta name="twitter:url" content="${safeCanonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${safeDesc}" />`);

  if (opts.hreflangBasePath) {
    out = out.replace('</head>', `${buildHreflangHeadLinks(opts.hreflangBasePath)}\n  </head>`);
  }

  if (opts.jsonLd) {
    const ldJson = JSON.stringify(opts.jsonLd).replace(/</g, '\\u003c');
    out = out.replace('</head>', `    <script type="application/ld+json">${ldJson}</script>\n  </head>`);
  }

  out = out.replace('<div id="root"></div>', `<div id="root">${opts.bodyHtml}</div>`);
  return out;
}

function buildNavFooterHtml(lang: SupportedLanguage = 'ko'): string {
  const qs = lang === 'ko' ? '' : `?lang=${encodeURIComponent(lang)}`;
  if (lang === 'en') {
    return `<nav aria-label="Site navigation"><p><a href="/${qs}">Lobby</a> | <a href="/guides${qs}">Guides</a> | <a href="/about">About</a> | <a href="/privacy">Privacy Policy</a> | <a href="/terms">Terms</a> | <a href="/">한국어</a> | <a href="/?lang=ja">日本語</a></p></nav>`;
  }
  if (lang === 'ja') {
    return `<nav aria-label="サイト案内"><p><a href="/${qs}">ロビー</a> | <a href="/guides${qs}">ガイド</a> | <a href="/about">PartyHubについて</a> | <a href="/privacy">プライバシー</a> | <a href="/terms">利用規約</a> | <a href="/">한국어</a> | <a href="/?lang=en">English</a></p></nav>`;
  }
  return `<nav aria-label="사이트 안내"><p><a href="/">메인 로비</a> | <a href="/guides">게임 가이드 &amp; 공략</a> | <a href="/about">PartyHub 소개</a> | <a href="/privacy">개인정보처리방침</a> | <a href="/terms">이용약관</a> | <a href="/?lang=en">English</a> | <a href="/?lang=ja">日本語</a></p></nav>`;
}

function sitemapAlternates(basePath: string): string {
  const rows = SUPPORTED_LANGS.map(
    l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${esc(langHref(basePath, l))}" />`
  );
  rows.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(`${SITE_ORIGIN}${basePath}`)}" />`);
  return rows.join('\n');
}

export function buildSitemapXml(): string {
  const today = '2026-12-25';
  const urls: string[] = [
    `  <url>
    <loc>${SITE_ORIGIN}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
${sitemapAlternates('/')}
  </url>`,
    `  <url>
    <loc>${SITE_ORIGIN}/guides</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
${sitemapAlternates('/guides')}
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
    const p = `/games/${game.id}`;
    urls.push(`  <url>
    <loc>${SITE_ORIGIN}${esc(p)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
${sitemapAlternates(p)}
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

export function buildLlmsTxt(): string {
  const gameLines = INITIAL_GAMES.map(g => {
    const en = getLocalizedGame(g, 'en');
    const ja = getLocalizedGame(g, 'ja');
    return `- ${en.title} / ${g.title} / ${ja.title} (${g.minPlayers}-${g.maxPlayers} players, ~${g.estimatedMinutes} min, category: ${g.category}) — ${SITE_ORIGIN}/games/${g.id}?lang=en | ${SITE_ORIGIN}/games/${g.id}`;
  }).join('\n');

  const guideLines = EDITORIAL_GUIDES.map(
    a => `- [${a.lang || 'ko'}] ${a.title}: ${SITE_ORIGIN}/guides/${a.slug}`
  ).join('\n');

  return `# PartyHub (discordparty.com)

> Free, zero-install, real-time browser party game platform built specifically for Discord voice chat. Create a room in one click, share a 6-character code or link, and play ${INITIAL_GAMES.length} multiplayer games on PC or mobile.

## Key Facts
- URL (English): ${SITE_ORIGIN}/?lang=en
- URL (Korean): ${SITE_ORIGIN}/
- URL (Japanese): ${SITE_ORIGIN}/?lang=ja
- Supported Languages (8): en, ko, ja, zh-TW, de, pt, es, fr (append ?lang=<code> to / or /games/<id>)
- No download, no registration, free to play
- Player counts: 2 to 100 depending on game

## All ${INITIAL_GAMES.length} Games
${gameLines}

## Guides & Articles
${guideLines}

## 日本語概要
PartyHubはDiscord通話でリンク1つですぐ遊べる無料ブラウザパーティーゲーム集（全${INITIAL_GAMES.length}種・インストール不要・登録不要）です。PC・スマホ対応。

## 한국어 요약
PartyHub는 디스코드 음성 통화방에서 링크 하나로 바로 즐기는 ${INITIAL_GAMES.length}종 무료 실시간 웹 파티게임 플랫폼입니다. 설치·회원가입 없이 PC·모바일에서 즉시 플레이할 수 있습니다.
`;
}

export function renderSeoPage(indexHtml: string, reqPath: string, rawLang?: string): { status: number; html: string } | null {
  const cleanPath = reqPath.length > 1 && reqPath.endsWith('/') ? reqPath.slice(0, -1) : reqPath;
  const lang = normalizeLang(rawLang);
  const qs = lang === 'ko' ? '' : `?lang=${encodeURIComponent(lang)}`;

  // 1. Home (/)
  if (cleanPath === '/') {
    const copy = HOME_COPY[lang];
    const gameListHtml = INITIAL_GAMES.map(g => {
      const loc = getLocalizedGame(g, lang);
      return `<li><a href="/games/${esc(g.id)}${qs}"><strong>${esc(loc.title)}</strong></a> (${esc(copy.playersSuffix(g.minPlayers, g.maxPlayers))} · ${esc(copy.minLabel(g.estimatedMinutes))}) — ${esc(loc.subtitle)}</li>`;
    }).join('\n');
    const guideListHtml = EDITORIAL_GUIDES
      .filter(a => !a.lang || a.lang === lang || (lang !== 'ko' && a.lang === 'en'))
      .map(a => `<li><a href="/guides/${esc(a.slug)}">${esc(a.title)}</a> — ${esc(a.subtitle)}</li>`)
      .join('\n');

    return {
      status: 200,
      html: replaceMeta(indexHtml, {
        title: copy.title,
        description: copy.description,
        canonicalUrl: langHref('/', lang),
        lang,
        hreflangBasePath: '/',
        bodyHtml: `<main style="max-width:960px;margin:0 auto;padding:24px;color:#E2E8F0;line-height:1.7;">
<h1>${copy.h1}</h1>
<p>${esc(copy.intro)}</p>
<section><h2>${copy.gamesHeading}</h2><ul>${gameListHtml}</ul></section>
<section><h2>${copy.guidesHeading}</h2><ul>${guideListHtml}</ul></section>
${buildNavFooterHtml(lang)}
</main>`
      })
    };
  }

  // 2. Guides Hub (/guides)
  if (cleanPath === '/guides') {
    const isEn = lang !== 'ko' && lang !== 'ja';
    const isJa = lang === 'ja';
    const articlesHtml = EDITORIAL_GUIDES.map(a => `
<article>
  <h2><a href="/guides/${esc(a.slug)}">${esc(a.title)}</a></h2>
  <p>${esc(a.summary)}</p>
</article>`).join('\n');
    const gamesHtml = INITIAL_GAMES.map(g => {
      const loc = getLocalizedGame(g, lang);
      return `<li><a href="/games/${esc(g.id)}${qs}">${esc(loc.title)}</a></li>`;
    }).join('\n');

    return {
      status: 200,
      html: replaceMeta(indexHtml, {
        title: isJa
          ? 'Discord パーティーゲーム ガイド＆攻略 - PartyHub'
          : isEn
          ? 'Discord Party Game Guides & Tips - PartyHub'
          : '디스코드 파티게임 가이드 & 공략 모음 - PartyHub',
        description: isJa
          ? `Discord通話で遊べる${INITIAL_GAMES.length}種のブラウザパーティーゲームのルール・攻略・おすすめガイド。`
          : isEn
          ? `Strategy guides, rules, and group-size recommendations for all ${INITIAL_GAMES.length} free browser party games on Discord.`
          : '인원수별 디스코드 파티게임 추천, 아이스브레이킹 진행 팁, 라이어 게임·마피아·가짜 화가 심리전 공략, 커스텀 팩 제작 매뉴얼까지 한곳에서 확인하세요.',
        canonicalUrl: langHref('/guides', lang),
        lang,
        hreflangBasePath: '/guides',
        bodyHtml: `<main style="max-width:960px;margin:0 auto;padding:24px;color:#E2E8F0;line-height:1.7;">
<h1>${isJa ? 'Discord パーティーゲーム ガイド' : isEn ? 'Discord Party Game Guides &amp; Tips' : '디스코드 파티게임 가이드 &amp; 공략 모음'}</h1>
${articlesHtml}
<section><h2>${isJa ? `全${INITIAL_GAMES.length}ゲーム一覧` : isEn ? `All ${INITIAL_GAMES.length} Game Guides` : `전체 ${INITIAL_GAMES.length}종 게임별 상세 규칙 사전`}</h2><ul>${gamesHtml}</ul></section>
${buildNavFooterHtml(lang)}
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
          canonicalUrl: `${SITE_ORIGIN}/guides`,
          lang: 'ko',
          bodyHtml: `<main style="max-width:820px;margin:0 auto;padding:40px;color:#E2E8F0;"><h1>가이드를 찾을 수 없습니다</h1><p><a href="/guides">전체 가이드 목록으로 돌아가기</a></p></main>`
        })
      };
    }

    const articleLang: SupportedLanguage = article.lang || 'ko';
    const aqs = articleLang === 'ko' ? '' : `?lang=${encodeURIComponent(articleLang)}`;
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
      .map(g => {
        const loc = getLocalizedGame(g, articleLang);
        return `<li><a href="/games/${esc(g.id)}${aqs}">${esc(loc.title)}</a></li>`;
      })
      .join('');

    return {
      status: 200,
      html: replaceMeta(indexHtml, {
        title: `${article.title} - PartyHub`,
        description: article.summary,
        canonicalUrl: `${SITE_ORIGIN}/guides/${article.slug}`,
        lang: articleLang,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.summary,
          dateModified: article.updatedAt,
          datePublished: article.updatedAt,
          inLanguage: articleLang,
          author: { '@type': 'Organization', name: 'PartyHub' },
          publisher: { '@type': 'Organization', name: 'PartyHub', url: SITE_ORIGIN },
          mainEntityOfPage: `${SITE_ORIGIN}/guides/${article.slug}`
        },
        bodyHtml: `<article style="max-width:920px;margin:0 auto;padding:24px;color:#E2E8F0;line-height:1.75;">
<h1>${esc(article.title)}</h1>
<p><strong>${esc(article.subtitle)}</strong></p>
<p>${esc(article.summary)}</p>
${sectionsHtml}
<section><h2>${articleLang === 'en' ? 'Related Games' : articleLang === 'ja' ? '関連ゲーム' : '관련 게임'}</h2><ul>${relatedHtml}</ul></section>
${buildNavFooterHtml(articleLang)}
</article>`
      })
    };
  }

  // 4. Individual Game Guide Page (/games/:gameId)
  const gameMatch = cleanPath.match(/^\/games\/([a-z0-9-]+)$/);
  if (gameMatch) {
    const baseGame = INITIAL_GAMES.find(g => g.id === gameMatch[1]);
    if (!baseGame) {
      return {
        status: 404,
        html: replaceMeta(indexHtml, {
          title: 'Game Not Found - PartyHub',
          description: 'The requested game page does not exist.',
          canonicalUrl: `${SITE_ORIGIN}/`,
          lang,
          bodyHtml: `<main style="max-width:820px;margin:0 auto;padding:40px;color:#E2E8F0;"><h1>게임을 찾을 수 없습니다</h1><p><a href="/">PartyHub 메인 로비로 돌아가기</a></p></main>`
        })
      };
    }

    const game = getLocalizedGame(baseGame, lang);
    const guide = lang === 'ko' ? GAME_GUIDES[baseGame.id] : null;
    const labelKey = lang === 'ko' ? 'ko' : lang === 'ja' ? 'ja' : 'en';
    const labels = GAME_PAGE_LABELS[labelKey];
    const copy = HOME_COPY[lang];
    const playersText = copy.playersSuffix(game.minPlayers, game.maxPlayers);
    const relatedHtml = getRelatedGameIds(baseGame.id, INITIAL_GAMES.map(g => g.id), 4)
      .map(id => INITIAL_GAMES.find(g => g.id === id))
      .filter((g): g is typeof INITIAL_GAMES[number] => Boolean(g))
      .map(g => {
        const locR = getLocalizedGame(g, lang);
        return `<li><a href="/games/${esc(g.id)}${qs}">${esc(locR.title)}</a> — ${esc(locR.subtitle)}</li>`;
      })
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
        url: langHref(`/games/${baseGame.id}`, lang),
        gamePlatform: 'Web Browser',
        applicationCategory: 'Game',
        numberOfPlayers: {
          '@type': 'QuantitativeValue',
          minValue: game.minPlayers,
          maxValue: game.maxPlayers
        },
        inLanguage: lang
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
        title: `${game.title} ${labels.titleSuffix} - PartyHub`,
        description: (guide ? `${guide.summary}. ${game.description}` : `${game.subtitle} ${game.description}`).slice(0, 160),
        canonicalUrl: langHref(`/games/${baseGame.id}`, lang),
        lang,
        hreflangBasePath: `/games/${baseGame.id}`,
        jsonLd,
        bodyHtml: `<article style="max-width:920px;margin:0 auto;padding:24px;color:#E2E8F0;line-height:1.75;">
<h1>${esc(game.title)}</h1>
<p><strong>${esc(guide?.summary || game.subtitle)}</strong></p>
<p>${esc(labels.players)}: ${esc(playersText)} · ${esc(labels.duration)}: ${esc(copy.minLabel(game.estimatedMinutes))}</p>
<section><h2>${esc(labels.overview)}</h2><p>${esc(game.description)}</p>${guide ? `<p><strong>핵심 목표:</strong> ${esc(guide.objective)}</p>` : ''}</section>
<section><h2>${esc(labels.steps)}</h2><ol>${stepsHtml}</ol></section>
${guide ? `<section><h2>승리 전략 &amp; 실전 팁</h2><ul>${tipsHtml}</ul></section><section><h2>디스코드 음성방 활용 팁</h2><ul>${discordHtml}</ul></section>` : ''}
${faqHtml}
<section><h2>${esc(labels.related)}</h2><ul>${relatedHtml}</ul></section>
${buildNavFooterHtml(lang)}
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
        canonicalUrl: `${SITE_ORIGIN}/about`,
        lang: 'ko',
        bodyHtml: `<article style="max-width:920px;margin:0 auto;padding:24px;color:#E2E8F0;line-height:1.75;">
<h1>PartyHub 소개 및 이용 안내</h1>
<p>PartyHub(파티허브)는 디스코드(Discord) 음성 채널 및 웹 브라우저에서 친구들과 링크 하나로 별도의 설치 없이 즉시 즐길 수 있는 실시간 웹 파티게임 &amp; 미니게임 플랫폼입니다.</p>
<section><h2>주요 특징</h2><ul><li>무설치 원클릭 플레이</li><li>${INITIAL_GAMES.length}종 실시간 파티게임 완비</li><li>디스코드 음성 통화 최적화</li><li>커스텀 팩 및 8개 국어 다국어 지원</li></ul></section>
<section><h2>수록 게임 전체 목록</h2><ul>${gamesHtml}</ul></section>
<section><h2>문의 및 지원</h2><p>이메일: chanchan6310@gmail.com</p></section>
${buildNavFooterHtml('ko')}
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
        canonicalUrl: `${SITE_ORIGIN}/privacy`,
        lang: 'ko',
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
${buildNavFooterHtml('ko')}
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
        canonicalUrl: `${SITE_ORIGIN}/terms`,
        lang: 'ko',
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
${buildNavFooterHtml('ko')}
</article>`
      })
    };
  }

  return null;
}
