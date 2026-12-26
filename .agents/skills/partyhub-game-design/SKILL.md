---
name: partyhub-game-design
description: >-
  Design, evaluate, and implement new PartyHub Discord party games using a
  domain-first ideation flow that guarantees loud laughter, high tension, and
  lively voice-chat interaction. Use this skill whenever proposing, building,
  or reviewing a new game for discordparty.com.
---

# PartyHub Game Design Skill (Domain-First & Discord Voice-First Fun Gate)

Every new game shipped on PartyHub (`discordparty.com`) MUST start from a vivid, memorable **domain/premise** and then pass the **Discord Voice-First Fun Gate** before writing production code.

## 0. 도메인 퍼스트 기획 프로세스 (Domain-First Ideation — 필수 1단계)

추상적인 메커닉(예: "투표 게임", "타이밍 게임", "추리 게임")부터 떠올려 껍데기만 씌우지 않는다. **반드시 아래 2단계 순서로 기획한다.**

### Step 1 — 기상천외하고 생생한 도메인(세계관·상황) 먼저 선정
- 친구들에게 한 줄만 말해 줘도 머릿속에 웃긴 그림이 바로 그려지고, 당장 역할극·과몰입·비명이 터질 법한 **재미있고 기상천외한 상황/도메인**을 먼저 브레인스토밍해 선정한다.
- **예시 도메인**:
  - 바닷갈매기를 피해 바다까지 기어가야 하는 **아기 거북이의 해변 탈출**
  - 쏟아지는 총탄과 포격 사이를 뚫고 엄폐물을 옮겨 다니며 약진하는 **전장 돌격 상황**
  - 마감 3분 전 팀장 눈을 피해 엉뚱한 보고서를 몰래 수습해야 하는 **폭주하는 야근 사무실**
  - 불시착한 달 기지에서 산소가 새는 파이프를 손으로 막으며 버티는 **패닉 우주정거장**
- **좋은 도메인의 3가지 기준**:
  1. **즉각적인 시각·코미디 훅**: 규칙 설명 없이도 "이 상황에서 뭘 하면 웃기겠구나"가 1초 만에 보인다.
  2. **자연스러운 음성 과몰입**: `"야 갈매기 온다 엎드려!"`, `"왼쪽 엄폐! 뛴다!"` 같은 살아있는 콜과 놀림이 절로 나온다.
  3. **독보적인 화면·썸네일 개성**: 흔한 추상 UI나 기존 파티게임과 확실히 구분되는 강렬한 정체성이 생긴다.

### Step 2 — 선정된 도메인 위에 PartyHub 원칙을 얹어 메커닉 설계
도메인이 정해지면, **그 세계관 안에서 자연스럽게 성립하는 규칙**으로 아래 **Fun Gate (3대 기준)**, **8대 인간 상호작용 축**, **오리지널리티 원칙**을 결합해 게임을 설계한다.
- **매핑 예시 A (`바닷갈매기 vs 아기 거북이 해변 탈출`)**:
  - *비대칭 역할 + 경쟁/견제 + 협력*: 1명은 상공에서 급강하하는 **갈매기(술래)**가 되고, 나머지는 파도까지 기어가야 하는 **아기 거북이들**이 된다. 거북이끼리 모래엄폐 타이밍을 맞춰 협력하거나 친구를 미끼로 팔아넘길 수 있고, 갈매기 유저의 급강하 페이크에 음성방에서 비명과 폭소가 터진다.
- **매핑 예시 B (`총탄을 피해 약진하는 전장 상황`)**:
  - *긴박한 협력/연쇄 + 거짓말/정보전 + 실수 코미디*: 전방 관측병(또는 분대원)이 탄막 타이밍·안전 엄폐물을 음성으로 브리핑하고 전원이 동시에 약진/엎드림을 선택한다. 또는 분대 안에 가짜 정보를 흘리는 **첩자**를 섞어 오판·오폭의 대참사와 해명(스포트라이트)을 유발한다.
- **금지 패턴**: 도메인은 그럴듯한데 정작 플레이는 무언의 버튼 클릭으로 끝나거나, 기존 유명 게임 규칙에 테마만 갈아끼운 리스킨은 금지한다.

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

## 도파민 핵심 동력: 사람 간 상호작용 8대 축 (Human-to-Human Interaction Pillars)

진짜 도파민은 단순한 버튼 반응이 아니라 **사람과 사람 사이의 살아있는 상호작용**에서 터진다. 모든 신규 게임의 핵심 루프는 아래 8가지 중 **최소 1개 이상(권장: 2개 이상 결합)**을 반드시 중심으로 설계한다:

1. **치열한 경쟁·견제 (Direct Competition & Sabotage)**
   - 실시간으로 서로 승부를 겨루고, 상대를 방해·견제하거나 마지막 순간 역전해 승부욕이 폭발하는 구조
2. **긴박한 협력·연쇄 (High-Stakes Cooperation & Relay)**
   - 서로의 행동·정보·결과물을 이어받거나 힘을 합쳐 위기를 넘기고, 누군가의 실수에 다 함께 비명·폭소하며 책임을 떠넘길 수 있는 구조
3. **거짓말과 진실 가려내기 (Bluffing, Deception & Truth-Finding)**
   - 서로 속이고, 변명하고, 추궁하며 누가 거짓말을 하는지·진짜인지 간파하는 심리전
4. **특별한 상황·비대칭 역할 부여 (Special Situations & Asymmetric Roles)**
   - 특정 플레이어에게만 비밀 역할·제약·함정·돌발 미션·주도권을 부여해 매 판 예측 불가능한 드라마와 반전을 만들어내는 구조
5. **서로의 몰랐던 일면 발견 (Hidden Facets & Unexpected Sides)**
   - 평소엔 몰랐던 친구의 의외의 취향·가치관·속마음·흑역사·엉뚱한 사고방식이 드러나 `"네가 이런 생각을 한다고?!"` 반응이 터지는 상황
6. **즉흥 창작·동시 공개 & 사회적 인정 (Improv Creation, Synced Reveal & Social Validation)**
   - 비공개로 엉뚱한 답·그림·드립을 만든 뒤 모두 같은 순간에 공개(Reveal)하고, 투표·좋아요·폭소로 동료의 인정을 얻는 구조 (Jackbox "Yes, And..." & GDC Social Dopamine)
7. **실수·망함의 코미디화 & 스포트라이트 (Spectacular Failure & Spotlight / Hot Seat)**
   - 촉박한 압박 속 뇌정지·실수나 1:다수 스포트라이트 해명이 처벌이 아닌 모두의 폭소 쇼가 되어, 심리적 안전망 속에서 마음껏 망가질 수 있는 구조
8. **이심전심·사고 동기화 (Mind-Reading & Shared Wavelength)**
   - 제한된 단서만으로 친구의 머릿속을 읽어내 정확히 통했을 때의 짜릿한 쾌감, 혹은 완전히 엇나갔을 때의 격렬한 논쟁을 유발하는 구조

### 음성방 리듬 원칙 (Tension → Release → Banter Gap)
- 쉬지 않고 조작만 시키면 음성방이 조용해지고, 반대로 늘어지는 대기 시간은 어색해진다.
- **짧고 폭발적인 긴장 구간(제한시간 입력/액션/추리)** 과 **짧은 동시 공개·놀리기 구간(Reveal/Banter Gap)** 을 번갈아 배치해 웃고 소리치고 놀릴 숨구멍을 반드시 만든다.

## Auto-Reject Criteria (Never Ship)

- Any game that players can finish **in complete silence** by just clicking a button or reading alone, ending awkwardly with zero reaction or banter.
- Solitaire-like or parallel-click games that lack real **interpersonal interaction across the 8 pillars above** (competition/sabotage, cooperation/relay, bluffing/truth-finding, asymmetric roles, hidden facets, improv reveal/validation, comedic failure/spotlight, or mind-reading).
- Example rejected & removed:
  - Simple `noonchi-game` number-click button game (silent, awkward, lacks interpersonal tension/laughter).
  - Direct clone of an overly famous standalone game like Gartic Phone / `drawing-telephone` (already widely known elsewhere; lacks PartyHub-original freshness).
- **Originality Rule (No Famous Clones)**: Do NOT ship straight clones of overly famous standalone party games (e.g., Gartic Phone, standard Skribbl). Every new game must introduce a fresh PartyHub-original twist, novel interpersonal premise, or distinct combination of the 8 social-dopamine pillars.
- Do not revive or reskin an auto-rejected mechanic without completely redesigning it around originality, interpersonal interaction, laughter, shouting, tension, and voice chat.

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
