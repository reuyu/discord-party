---
name: partyhub-game-design
description: >-
  Design, evaluate, and implement new PartyHub Discord party games that
  guarantee loud laughter, high tension, and lively voice-chat interaction.
  Use this skill whenever proposing, building, or reviewing a new game for
  discordparty.com.
---

# PartyHub Game Design Skill (Discord Voice-First Fun Gate)

Every new game shipped on PartyHub (`discordparty.com`) MUST pass the **Discord Voice-First Fun Gate** before writing production code.

## Mandatory Fun Gate (3 Criteria — All Required)

1. **깔깔 웃음 & 소리지를 포인트 (Laugh & Scream Climax)**
   - The game must produce genuine laugh-out-loud or scream-out-loud moments during play or reveal.
   - Proven mechanics: cascading misinterpretation reveals (drawing/story telephone), high-stakes bluffing & betrayal, frantic drawing/typing under pressure, finger-pointing & blaming, sudden last-second reversals.

2. **압도적 긴박감 & 무대기 동시 상호작용 (High Tension & Zero Dead Air)**
   - Keep rounds snappy and simultaneous so players never sit silently waiting for their turn.
   - Use visible, escalating countdown timers, panic states in the final seconds, or real-time sabotage/races.

3. **디스코드 음성 시너지 (Voice-Call Catalyst)**
   - The game must force players to talk, yell, joke, argue, or tease each other over Discord voice chat.
   - Every reveal phase should be synchronized across the room so everyone reacts at the exact same moment.

## 도파민 핵심 동력: 사람 간 상호작용 (Human-to-Human Interaction Pillars)

진짜 도파민은 단순한 버튼 반응이 아니라 **사람과 사람 사이의 살아있는 상호작용**에서 터진다. 모든 신규 게임의 핵심 루프는 아래 4가지 중 **최소 1개 이상(권장: 2개 이상 결합)**을 반드시 중심으로 설계한다:

1. **치열한 경쟁·견제 (Direct Competition & Sabotage)**
   - 실시간으로 서로 승부를 겨루고, 상대를 방해·견제하거나 마지막 순간 역전해 승부욕이 폭발하는 구조
2. **긴박한 협력·연쇄 (High-Stakes Cooperation & Relay)**
   - 서로의 행동·정보·결과물을 이어받거나 협력해 목표를 달성하고, 누군가의 실수에 다 함께 비명·폭소하며 책임을 떠넘길 수 있는 구조
3. **거짓말과 진실 가려내기 (Bluffing, Deception & Truth-Finding)**
   - 서로 속이고, 변명하고, 추궁하며 누가 거짓말을 하는지·진짜인지 간파하는 심리전
4. **특별한 상황·비대칭 역할 부여 (Special Situations & Asymmetric Roles)**
   - 특정 플레이어에게만 비밀 역할·제약·함정·돌발 미션·주도권을 부여해 매 판 예측 불가능한 드라마와 반전을 만들어내는 구조

## Auto-Reject Criteria (Never Ship)

- Any game that players can finish **in complete silence** by just clicking a button or reading alone, ending awkwardly with zero reaction or banter.
- Solitaire-like or parallel-click games that lack real **player-to-player competition/sabotage, cooperation/relay, bluffing/truth-finding, or dramatic situational/asymmetric roles**.
- Example rejected & removed: the old simple `noonchi-game` number-click button game.
- Do not revive or reskin an auto-rejected mechanic without completely redesigning it around interpersonal interaction, laughter, shouting, tension, and voice chat.

## Implementation & Launch Checklist

1. **Server Authority & Secrecy**
   - Build engine under `server/src/games/` extending `BaseEngine`.
   - Enforce timers, phase transitions, and host/turn authorization in `GameRuntime.ts`.
   - Strip drafts, hidden words, roles, and other players' in-progress submissions in `PublicState.ts`.
   - Preserve in-progress drafts on timeout (`update_draft`) whenever players draw or type.
   - Handle mid-game player departures cleanly (`onPlayerLeave` / `handleDeparture`).
2. **Client UX & Mobile Polish**
   - Build view under `client/src/components/games/` and wire in `InGameRouter.tsx` and `GameResultScreen.tsx`.
   - Support both desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`scrollWidth <= 390`).
   - Use unified Pointer Events + `touchAction: 'none'` for canvas/drawing interactions.
   - Use audio cues and clear reaction/reveal moments during climax phases.
3. **Catalog, Localization & SEO**
   - Register in `shared/gamesData.ts` (`isNew: true` shows the `NEW` badge on `GameCard`).
   - Add all 7 non-Korean locales (`en`, `ja`, `zh-TW`, `de`, `pt`, `es`, `fr`) in `shared/gamesLocalization.ts`.
   - Add full guide, tips, Discord voice tips, and FAQs in `shared/gameGuides.ts` (auto-generates `/games/:id` SSR page & `/sitemap.xml` entry).
   - Keep hardcoded game counts synced (`client/index.html`, `client/src/i18n/translations.ts`).
4. **Verification Before Reporting Done**
   - Add regression tests in `server/tests/rules.test.ts`.
   - Run `npm --prefix client run build && npm --prefix server run build && npm --prefix server test`.
   - Push to GitHub, deploy live to `211.233.218.47`, run multi-tab live QA (desktop + `390×844` mobile) with 0 JS console errors, verify `/api/active-rooms` is `[]`, and enroll in `.gemini/GAME_QA_TRACKER.md`.
