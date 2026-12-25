// shared/editorialGuides.ts
// PartyHub 오리지널 에디토리얼 가이드 (SEO 및 애드센스 게시자 콘텐츠)

export interface EditorialSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface EditorialGuide {
  slug: string;
  lang?: 'ko' | 'en' | 'ja';
  title: string;
  subtitle: string;
  category: string;
  readMinutes: number;
  updatedAt: string;
  summary: string;
  sections: EditorialSection[];
  relatedGameIds: string[];
}

export const EDITORIAL_GUIDES: EditorialGuide[] = [
  {
    slug: 'discord-party-games-by-player-count',
    title: '디스코드 통화방 인원수별 추천 웹 파티게임 완벽 가이드',
    subtitle: '2명 소수정예부터 30명 대규모 서버 정모까지, 인원수에 딱 맞는 무설치 브라우저 게임 고르기',
    category: '게임 추천',
    readMinutes: 5,
    updatedAt: '2026-12-21',
    summary: '디스코드 음성 채널에서 친구들이 몇 명 모였느냐에 따라 게임의 재미는 극적으로 달라집니다. 2인·3~4인·5~8인·9인 이상 대규모 인원별로 실패 없는 PartyHub 웹 파티게임 조합을 정리했습니다.',
    sections: [
      {
        heading: '2인 1:1 심리전·피지컬 대결 조합',
        paragraphs: [
          '친구와 단둘이 디스코드에 남아 있을 때는 투표형 추리 게임보다 즉각적인 승부가 나는 1:1 대결 게임이 훨씬 몰입도가 높습니다. 특히 짧은 라운드가 연속으로 이어지는 게임은 패배 후 바로 리매치를 걸기 좋습니다.',
          '순발력과 심리전을 번갈아 배치하면 지루할 틈 없이 30분 이상 즐길 수 있습니다.'
        ],
        bullets: [
          '더 지니어스: 흑과 백 — 0~8 숫자 타일로 상대 패를 카운팅하는 치밀한 1:1 두뇌 대결',
          '서부의 결투 12:00 정각 저격 — 10초 정각 타이밍을 겨루는 긴장감 넘치는 승부',
          '초광속 연타 배틀 — 10초 동안 CPS를 측정하는 가벼운 손풀기 대결',
          '꼬리잡기 배틀로얄 — 22×22 콤팩트 맵에서 펼치는 실시간 생존전'
        ]
      },
      {
        heading: '3~4인 황금 소규모 파티 추천',
        paragraphs: [
          '3~4명이 모이면 드디어 대화형·창작형 파티게임이 제 실력을 발휘합니다. 모든 사람이 매 턴 적극적으로 말하고 그림을 그릴 수 있어 소외되는 인원이 없고 템포가 빠릅니다.',
          '특히 릴레이나 한 획씩 그리는 협동 추리 게임은 결과물을 다시 보는 재미가 커서 음성방 분위기가 금방 달아오릅니다.'
        ],
        bullets: [
          '가짜 화가 찾기 — 제시어를 모르는 1인을 그림 한 획으로 색출하는 명작 추리 게임',
          '릴레이 막장 소설 — 앞사람의 문장만 보고 이어 써서 마지막에 낭독하는 폭소 콘텐츠',
          '절대 금기어 배틀 — 공통 주제로 수다 떨며 상대의 금지어를 유도하는 아이스브레이킹',
          '블라인드 눈감고 드로잉 — 캔버스를 보지 못한 채 그리는 기상천외한 그림 퀴즈'
        ]
      },
      {
        heading: '5~8인 디스코드 정석 풀파티 추천',
        paragraphs: [
          '5~8인은 파티게임의 가장 이상적인 인원수입니다. 마피아나 라이어 게임처럼 역할 분배와 다수결 토론이 살아나는 게임, 썰풀기와 익명 폭로처럼 다양한 에피소드가 쏟아지는 게임을 추천합니다.',
          '초반에 가벼운 피지컬 게임이나 초성 퀴즈로 텐션을 올린 뒤, 중반에 추리 게임을 넣고, 마무리를 익명 폭로나 이상형 월드컵으로 잡으면 완벽한 코스 구성이 됩니다.'
        ],
        bullets: [
          '스마트 마피아 파티 — 시민·경찰·의사·마피아의 밤/낮 심리전 완성판',
          '질문! 라이어 게임 — 유도 질문과 마지막 정답 역전 찬스로 긴장감 유지',
          '익명 속마음 폭로 배틀 — 친구들의 숨은 이미지가 드러나는 진실게임',
          '폭탄 돌리기 단어 폭파 배틀 — 점점 빨라지는 타이머와 두뇌 정지의 향연'
        ]
      },
      {
        heading: '9인 이상 대규모 서버·동아리 모임 추천',
        paragraphs: [
          '인원이 9명을 넘어가면 개인별 턴을 오래 기다리는 게임은 흐름이 느려지기 쉽습니다. 전원 동시 참여형 투표, 실시간 선착순 퀴즈, 토너먼트형 게임으로 전환해야 모두가 끝까지 몰입합니다.',
          '방장이 링크 하나만 공지 채널에 올리면 별도 설치 없이 모바일·PC 어디서든 동시에 접속할 수 있어 대규모 행사 진행에도 부담이 없습니다.'
        ],
        bullets: [
          '실시간 이상형 월드컵 (최대 100명) — 다수결 투표로 음식·밈·콘텐츠 1위 선정',
          '서바이벌 상식 퀴즈 쇼 (최대 100명) — 10초 4지선다 스피드 보너스 경쟁',
          '초성 퀴즈 배틀 (최대 100명) — 출제자 50% 황금 밸런스 룰',
          '극한의 밸런스 토론 배틀 (최대 50명) — 진영 분리 후 음성 설득전',
          '성대모사 1:1 토너먼트 (최대 30명) — 관전자 전원 투표로 우승자 결정'
        ]
      }
    ],
    relatedGameIds: ['high-noon-duel', 'relay-novel', 'smart-mafia', 'worldcup', 'fake-artist']
  },
  {
    slug: 'icebreaking-games-for-discord',
    title: '어색한 디스코드 서버·동아리 OT 분위기 살리는 아이스브레이킹 게임 TOP 7',
    subtitle: '처음 만난 사람들끼리 10분 만에 친해지는 대화 중심 파티게임 진행 순서와 사회자 멘트 팁',
    category: '진행 가이드',
    readMinutes: 5,
    updatedAt: '2026-12-21',
    summary: '신규 멤버가 합류한 디스코드 서버나 동아리 온라인 OT에서는 침묵을 깨는 첫 15분이 가장 중요합니다. 부담 없이 웃음을 끌어내고 자연스럽게 목소리를 열게 만드는 아이스브레이킹 게임 7종과 진행 팁을 소개합니다.',
    sections: [
      {
        heading: '좋은 아이스브레이킹 게임의 3가지 조건',
        paragraphs: [
          '처음 만난 자리에서 복잡한 규칙 설명이 필요한 전략 게임이나, 지나치게 개인적인 비밀을 요구하는 게임은 오히려 진입장벽을 높입니다.',
          '규칙을 10초 안에 이해할 수 있고, 오답이나 실수 자체가 웃음 포인트가 되며, 마이크를 켜고 한두 마디만 해도 참여가 가능한 게임이 가장 효과적입니다.'
        ],
        bullets: [
          '규칙 설명 30초 이하: 화면만 보고 바로 클릭할 수 있어야 합니다.',
          '자연스러운 리액션 유도: 질문·선택·그림을 매개로 대화가 이어져야 합니다.',
          '짧은 라운드 호흡: 한 판이 5~10분 이내에 끝나야 멤버가 교체되기 쉽습니다.'
        ]
      },
      {
        heading: '단계별 추천 7종 코스 (웜업 → 대화 → 하이라이트)',
        paragraphs: [
          '1단계(웜업 5분)에서는 말수가 적어도 부담 없는 서부의 결투나 초성 퀴즈로 긴장을 풀어주세요. 2단계(대화 열기 15분)에서는 공통 주제가 자동으로 주어지는 밸런스 토론과 실시간 이상형 월드컵을 활용하면 자연스럽게 취향 이야기가 쏟아집니다.',
          '분위기가 충분히 풀린 3단계(하이라이트 20분)에는 가짜 화가 찾기, 릴레이 막장 소설, 절대 금기어 배틀처럼 협동과 웃음이 폭발하는 게임을 배치해 보세요.'
        ],
        bullets: [
          '극한의 밸런스 토론 배틀 — 호불호 주제로 누구든 의견을 말하기 쉽습니다.',
          '실시간 이상형 월드컵 — 음식·여행지·취미 팩으로 가벼운 취향 토크가 이어집니다.',
          '가짜 화가 찾기 — 말보다 선 하나로 시작해 추리 대화가 자연스럽게 열립니다.',
          '절대 금기어 배틀 — 라운드 주제가 있어 침묵할 틈이 없습니다.',
          '초성 퀴즈 배틀 — 채팅과 음성을 병행해 소극적인 멤버도 참여하기 좋습니다.',
          '썰풀기 룰렛 & 벌칙 대결 — 주제를 랜덤으로 뽑아 대화 부담을 줄입니다.',
          '릴레이 막장 소설 — 완성된 결과물을 함께 읽으며 단번에 내적 친밀감이 높아집니다.'
        ]
      },
      {
        heading: '방장(진행자)을 위한 분위기 업 실전 팁',
        paragraphs: [
          '대기방에서 "다들 준비되셨나요?"라고만 기다리지 말고, 방장의 "게임 변경" 버튼과 "랜덤 게임" 기능을 적극 활용해 템포를 유지하세요. 지체 시간 없이 바로 다음 게임으로 넘어가면 어색한 정적이 생기지 않습니다.',
          '또한 모바일로 접속한 참가자가 있을 수 있으므로 첫 게임 전에 초대 링크를 디스코드 채팅창에 다시 한 번 공유하고, 필요하면 대기방 우측 가이드 탭을 함께 확인하라고 안내해 주세요.'
        ]
      }
    ],
    relatedGameIds: ['balance-debate', 'worldcup', 'taboo-talk', 'story-roulette', 'chosung-quiz']
  },
  {
    slug: 'social-deduction-strategy-guide',
    title: '라이어 게임·마피아·가짜 화가 심리전 필승 공략집',
    subtitle: '디스코드 추리 파티게임에서 시민·경찰·라이어·가짜 화가가 반드시 알아야 할 발언·투표 전략',
    category: '공략/전략',
    readMinutes: 6,
    updatedAt: '2026-12-21',
    summary: 'PartyHub의 추리·심리전 게임은 정해진 답을 맞히는 것보다 말투, 타이밍, 정보의 양을 조절하는 심리전이 승패를 가릅니다. 시민 팀과 잠입 팀 각각의 실전 핵심 전략을 정리했습니다.',
    sections: [
      {
        heading: '질문! 라이어 게임: 적당한 애매함의 미학',
        paragraphs: [
          '라이어 게임에서 시민이 흔히 하는 실수는 제시어를 너무 직접적으로 설명하는 것입니다. 예를 들어 제시어가 "떡볶이"일 때 "빨갛고 매운 떡 요리"라고 말하면 라이어가 토론 중 바로 정답을 맞혀 역전승을 가져갑니다.',
          '반대로 너무 뜬금없는 설명을 하면 같은 시민에게 라이어로 몰려 지목당할 수 있습니다. PartyHub에서는 토론·투표 중에도 라이어가 정답을 제출할 수 있고, 지목된 뒤에도 마지막 기회가 주어지므로 정보 노출을 최소화하는 것이 핵심입니다.'
        ],
        bullets: [
          '시민 전략: "길거리나 학교 앞에서 자주 보인다", "색깔이 강한 편이다"처럼 카테고리와 경험 위주로 설명하세요.',
          '라이어 전략: 첫 순서가 걸렸다면 질문형·포괄형 문장으로 다른 사람의 반응을 떠본 뒤 다음 라운드에 맞춰 구체화하세요.',
          '투표 전략: 동점이나 시민 지목은 라이어 승리이므로 근거 없는 감투표를 피하고 모순된 발언을 비교하세요.'
        ]
      },
      {
        heading: '스마트 마피아 파티: 역할 공개 타이밍과 투표 설계',
        paragraphs: [
          '마피아 게임은 낮 토론과 밤 행동이 맞물리는 정보전입니다. 경찰은 첫날 조사 결과만으로 바로 정체를 드러내기보다, 마피아를 찾아낸 결정적 시점이나 자신이 의심받아 처형 위기에 놓였을 때 정보를 공개하는 편이 승률이 높습니다.',
          '의사는 무조건 자신을 살리기보다 핵심 추리를 주도하는 플레이어나 경찰로 추정되는 유저의 생존 확률을 높이는 판단이 중요합니다.'
        ],
        bullets: [
          '밤 시간에는 음성 채널 마이크를 잠깐 음소거하거나 잡담을 멈춰 클릭 소리나 호흡이 단서가 되지 않도록 주의하세요.',
          '마피아는 지나치게 침묵하면 의심받으므로 다른 시민의 추리에 동조하되, 너무 강한 확신은 남기지 마세요.',
          '낮 토론에서는 "누가 누구를 방어했는지" 투표 이력을 기억해 두면 후반부 역추리가 쉬워집니다.'
        ]
      },
      {
        heading: '가짜 화가 찾기: 3바퀴 안에 선 하나로 승부하기',
        paragraphs: [
          '가짜 화가 찾기는 기본 3바퀴 동안 모든 플레이어가 한 획씩 번갈아 그림을 그리는 협동 추리 게임입니다. 그림이 지목 투표와 가짜 화가의 정답 추측 화면에서도 그대로 보이므로, 진짜 화가는 지나치게 완성도 높은 그림을 그리면 오히려 불리해집니다.',
          '첫 바퀴에서는 방향성만 제시하고, 두 번째와 세 번째 바퀴에서 진짜 화가끼리 서로 알고 있다는 신호를 주고받는 것이 이상적인 흐름입니다.'
        ],
        bullets: [
          '진짜 화가: 핵심 실루엣을 혼자 다 그리지 말고, 사물의 보조 특징을 한 획으로 남겨 가짜가 이어 그리기 어렵게 만드세요.',
          '가짜 화가: 직전 플레이어의 선을 연장하거나 테두리를 정리하는 무난한 획으로 흐름을 타면서 카테고리와 단어를 좁히세요.'
        ]
      }
    ],
    relatedGameIds: ['liar-game', 'smart-mafia', 'fake-artist', 'black-and-white']
  },
  {
    slug: 'custom-pack-creation-guide',
    title: '우리 서버만의 커스텀 팩 만들기 완벽 매뉴얼',
    subtitle: '이상형 월드컵·밸런스 토론·성대모사·라이어 게임용 문제 팩을 3분 만에 제작하고 공유하는 방법',
    category: '활용 팁',
    readMinutes: 5,
    updatedAt: '2026-12-21',
    summary: '친구들 사이의 밈, 우리 동아리 내부 별명, 최애 애니메이션 캐릭터를 문제로 넣으면 파티게임 재미가 몇 배로 커집니다. PartyHub 커스텀 팩의 지원 게임과 입력 형식을 한눈에 정리했습니다.',
    sections: [
      {
        heading: '커스텀 팩으로 무엇을 만들 수 있나요?',
        paragraphs: [
          'PartyHub는 별도의 코딩 지식 없이 텍스트 한 줄씩 입력하는 "스마트 입력 모드"와 개발자·대량 등록용 "JSON 모드"를 모두 지원합니다. 게임 카드에서 "팩 지원" 배지가 표시된 게임은 방 개설 전이나 대기방 안에서 언제든 팩을 바꿀 수 있습니다.',
          '제작한 팩은 브라우저에 보관되고 서버에도 등록되어 같은 게임을 여는 다른 방과도 공유할 수 있으며, 좋아요(추천) 수를 쌓아 인기 팩으로 노출됩니다.'
        ]
      },
      {
        heading: '대표 게임별 한 줄 입력 포맷',
        paragraphs: [
          '업로드 탭 상단의 기본 템플릿 불러오기 버튼을 누르면 예시 형식이 자동으로 채워지므로, 내용만 교체해서 올리는 것이 가장 빠릅니다.'
        ],
        bullets: [
          '라이어 게임 / 블라인드 드로잉 / 가짜 화가: 한 줄에 제시어 단어 하나씩 입력',
          '실시간 이상형 월드컵: "후보명 | 이미지URL" (이미지URL 생략 가능, 최소 4개~최대 128개 권장)',
          '극한의 밸런스 토론: "선택지 A vs 선택지 B" 형식으로 한 줄에 하나씩 입력',
          '서바이벌 상식 퀴즈: "문제 | 보기1, 보기2, 보기3, 보기4 | 정답번호(1~4) | 해설"',
          '줌아웃 이미지 퀴즈: "정답 | 이미지URL"',
          '성대모사 1:1 토너먼트: "캐릭터 | 대사 | 연기 힌트 | 음원URL(선택)"'
        ]
      },
      {
        heading: '좋은 커스텀 팩을 만드는 4가지 원칙',
        paragraphs: [
          '친구들이 모두 즐거워하는 팩은 문제 수와 난이도 균형이 잘 잡혀 있습니다. 특히 이상형 월드컵이나 퀴즈는 라운드 수보다 후보가 적으면 강수가 축소되므로 넉넉하게 준비하세요.',
          '타인의 개인정보, 혐오 표현, 저작권을 침해하는 비공개 이미지 링크는 피하고, 공개적으로 접근 가능한 HTTPS 이미지 URL을 사용하는 것이 안정적입니다.'
        ],
        bullets: [
          '주제는 명확하게: "야식 월드컵", "우리 서버 명대사"처럼 제목만 봐도 기대감이 들게 작성하세요.',
          '중복 단어 제거: 비슷한 표현이나 동의어가 섞이지 않도록 미리 검수하세요.',
          '언어 태그 설정: 한국어·영어·일본어 등 맞는 언어를 지정하면 검색 노출이 좋아집니다.'
        ]
      }
    ],
    relatedGameIds: ['worldcup', 'liar-game', 'balance-debate', 'trivia-quiz', 'voice-battle', 'zoom-quiz']
  },
  {
    slug: 'discord-voice-and-mobile-play-tips',
    title: '디스코드 음성 통화·모바일·인앱 브라우저에서 파티게임 200% 즐기는 팁',
    subtitle: 'PC와 스마트폰이 섞여 있는 통화방에서도 끊김 없이 원클릭으로 함께 플레이하는 실전 체크리스트',
    category: '환경 설정',
    readMinutes: 4,
    updatedAt: '2026-12-21',
    summary: '실제 접속 데이터를 보면 모바일과 태블릿, 카카오톡·디스코드 인앱 브라우저에서 플레이하는 비중이 매우 높습니다. 기기 환경에 맞춰 쾌적하게 게임하는 방법과 자주 겪는 문제 해결법을 정리했습니다.',
    sections: [
      {
        heading: '방 코드 공유와 링크 입장의 차이',
        paragraphs: [
          'PC와 모바일 유저가 함께 모일 때는 방장이 대기방의 "초대 링크 복사" 버튼을 눌러 디스코드 채팅창에 붙여넣는 것이 가장 빠릅니다. 이미 사이트에 접속해 있는 친구라면 로비 상단의 6자리 방 코드 입력창으로 바로 합류할 수 있습니다.',
          '링크를 눌렀는데 인앱 브라우저에서 소리가 작거나 키보드가 화면을 가린다면 우측 상단 메뉴에서 "외부 브라우저(Chrome / Safari / Samsung Internet)로 열기"를 선택해 보세요.'
        ]
      },
      {
        heading: '게임 종류별 PC·모바일 쾌적도 팁',
        paragraphs: [
          '투표·토론·퀴즈·소설·폭로 게임은 스마트폰 한 손 조작으로도 PC와 동일한 경험을 줍니다. 반면 초고속 타이핑이나 정밀한 마우스 조작이 중요한 게임은 몇 가지 팁을 알면 훨씬 유리합니다.'
        ],
        bullets: [
          '폭탄 돌리기·초성 퀴즈: 모바일은 자동완성/오타 보정이 개입할 수 있어 한 글자씩 정확히 입력하는 것이 유리합니다.',
          '꼬리잡기 배틀로얄: PC에서는 방향키·WASD, 모바일에서는 화면 터치 컨트롤을 지원합니다.',
          '서부의 결투: 반응속도 대결이므로 블루투스 이어폰보다는 스피커나 유선 환경이 시각/청각 싱크에 유리합니다.',
          '드로잉 게임(블라인드·가짜 화가): 태블릿이나 스마트폰 터치는 의외로 곡선 표현이 부드러워 유리할 때가 많습니다.'
        ]
      },
      {
        heading: '디스코드 음성 에티켓으로 재미 두 배 올리기',
        paragraphs: [
          '마피아의 밤 시간이나 성대모사 1:1 대결 중에는 당사자를 제외한 참가자가 잠시 음소거를 해주면 몰입도가 크게 높아집니다. 반대로 퀴즈나 밸런스 토론에서는 마이크를 열어 두고 실시간 리액션을 주고받는 편이 훨씬 신납니다.'
        ]
      }
    ],
    relatedGameIds: ['high-noon-duel', 'anonymous-exposed', 'story-roulette', 'snake-royale', 'taboo-talk']
  },
  {
    slug: 'quick-5-minute-party-games',
    title: '게임 매칭 대기·쉬는 시간에 5분 짬짬이 즐기기 좋은 초고속 웹 미니게임',
    subtitle: '롤·발로란트 큐 돌릴 때, 점심 휴식 시간에 부담 없이 한 판 끝나는 스피드 파티게임 추천',
    category: '게임 추천',
    readMinutes: 4,
    updatedAt: '2026-12-21',
    summary: '길고 복잡한 판이 부담스러울 때는 3~5분 안에 확실한 승부가 나고 바로 종료할 수 있는 미니게임이 제격입니다. 방 생성부터 결과 발표까지 빠른 호흡으로 끝나는 PartyHub 스피드 게임들을 소개합니다.',
    sections: [
      {
        heading: '큐 대기 시간에 강한 게임의 특징',
        paragraphs: [
          '경쟁 게임 매칭이 언제 잡힐지 모를 때는 도중에 나가도 팀에 민폐가 적고, 승부가 수십 초~3분 안에 결정되는 게임이 좋습니다.',
          'PartyHub 로비에서 "빠른 플레이" 정렬을 선택하면 예상 플레이 시간이 짧은 순서대로 게임을 바로 찾을 수 있습니다.'
        ],
        bullets: [
          '서부의 결투 12:00 정각 저격 — 한 판에 1분도 걸리지 않는 궁극의 타이밍 승부',
          '초광속 연타 배틀 — 10초 전력 광클로 손가락 워밍업에 딱 맞는 게임',
          '꼬리잡기 배틀로얄 — 20초 뒤 자기장이 줄어들어 빠르게 승부가 결정되는 액션',
          '3초 룰 뇌정지 스피드 — 짧은 제한시간에 3가지를 외치고 5초 인정 투표로 끝나는 순발력 퀴즈',
          '더 지니어스: 흑과 백 — 라운드 구성이 깔끔한 1:1 심리전'
        ]
      },
      {
        heading: '벌칙 정하기·내기에 활용하는 팁',
        paragraphs: [
          '음료수 사기, 오늘의 방장 정하기, 먼저 발표할 순서 정하기 같은 간단한 내기에 1~2분짜리 스피드 게임만큼 공정하고 유쾌한 방법도 없습니다. 결과 화면에서 순위와 기록이 명확하게 표시되어 군더더기 없는 승부가 가능합니다.'
        ]
      }
    ],
    relatedGameIds: ['high-noon-duel', 'clicker-clash', 'snake-royale', 'five-sec-rule', 'black-and-white']
  },
  {
    slug: 'best-free-discord-browser-party-games',
    lang: 'en',
    title: '21 Best Free Browser Party Games to Play on Discord Voice Chat (No Download)',
    subtitle: 'Instant multiplayer web games for 2 to 100 friends — just share one room link and start laughing',
    category: 'English Guide',
    readMinutes: 5,
    updatedAt: '2026-12-25',
    summary: 'Looking for what to play on Discord with friends without installing anything? PartyHub offers 21 free browser-based party games built specifically for voice chat — from social deduction and memory-forging bluffs to frantic reaction duels and drawing games.',
    sections: [
      {
        heading: 'Why Browser Party Games Shine on Discord',
        paragraphs: [
          'When your group hops onto a Discord voice call, spending 20 minutes downloading patches or making accounts kills the mood. Browser party games let one host create a room and drop a single 6-character code or link into chat so PC and mobile friends join in seconds.',
          'Every game on PartyHub is synchronized in real time around Discord voice banter, simultaneous reveals, and snappy countdowns so nobody sits silently waiting for a turn.'
        ],
        bullets: [
          'Zero downloads, zero sign-ups, works on desktop & mobile browsers',
          'Supports small duos (2 players), core squads (3–8), and large servers (up to 100)',
          'Available in 8 languages: English, Korean, Japanese, Traditional Chinese, German, Portuguese, Spanish, and French'
        ]
      },
      {
        heading: 'Top Picks by Group Size & Mood',
        paragraphs: [
          'Choose based on your headcount and energy level — mix fast reflex warm-ups with bluffing and storytelling games for an unforgettable voice-call night.'
        ],
        bullets: [
          'Best for Bluffing & Laughter (3–12): Memory Forgers (real vs forged memories), Fake Artist (one-stroke drawing deduction), The Liar Game, and Taboo Talk',
          'Best for Fast Reflexes (2–30): High Noon Duel (exact 12:00 showdown), Snake Royale, Clicker Clash, and Bomb Party',
          'Best for Deep Icebreakers (3–50): Balance Debate, Anonymous Exposed, Story Roulette, and Relay Novel',
          'Best for Big Servers (up to 100): Real-Time Ideal World Cup, Trivia Quiz Show, and Initial Consonant Speed Quiz'
        ]
      },
      {
        heading: 'How to Start Playing in 10 Seconds',
        paragraphs: [
          'Open discordparty.com/?lang=en, pick any game card, enter a nickname, and click Create Room. Paste the invite link into your Discord text channel and press Start as soon as everyone clicks Ready.'
        ]
      }
    ],
    relatedGameIds: ['memory-forgers', 'high-noon-duel', 'anonymous-exposed', 'fake-artist', 'smart-mafia']
  },
  {
    slug: 'discord-browser-party-games-japanese',
    lang: 'ja',
    title: 'Discord通話しながら無料で遊べるブラウザパーティーゲーム21選（インストール不要）',
    subtitle: '2人から最大100人まで！リンク1つでPC・スマホからすぐ集まれる厳選マルチミニゲーム集',
    category: '日本語ガイド',
    readMinutes: 5,
    updatedAt: '2026-12-25',
    summary: 'Discordの通話で「今日なにやる？」と迷ったときにおすすめの無料ブラウザパーティーゲームを21種厳選してまとめました。心理戦・お絵描き・早押しクイズ・反射神経バトルまで、登録不要＆リンク共有だけで即スタートできます。',
    sections: [
      {
        heading: 'Discord通話とブラウザゲームが相性抜群な理由',
        paragraphs: [
          'ソフトのダウンロードやアカウント登録は一切不要。ホストが部屋を作ってリンクを通話チャンネルに貼るだけで、PC・スマホのどちらからでも数秒で合流できます。',
          '同時公開や短いカウントダウンが組み込まれているため、無言になりにくく自然とツッコミや笑いが飛び交います。'
        ],
        bullets: [
          '完全無料・インストール不要・会員登録なし',
          '2人タイマンから大人数サーバー（最大100人）まで対応',
          '日本語・英語・韓国語など全8言語に対応'
        ]
      },
      {
        heading: '人数・ジャンル別おすすめピックアップ',
        paragraphs: [
          'メンバーの人数とテンションに合わせて、アイスブレイクから爆笑心理戦まで自由に組み合わせて遊べます。'
        ],
        bullets: [
          '心理戦・爆笑ブラフ（3〜12人）：記憶操作団（本物と偽物の黒歴史当て）、偽物画家探し、ライアーゲーム、NGワードバトル',
          '反射神経・スピード対決（2〜30人）：正午の決闘（12:00早撃ち）、スネークバトルロイヤル、超高速連打バトル、爆弾回し',
          'トーク・アイスブレイク（3〜50人）：究極のバランス討論、匿名ぶっちゃけ投票、トークルーレット、リレー小説',
          '大人数サーバー向け（最大100人）：リアルタイム理想のワールドカップ、サバイバル一般常識クイズ'
        ]
      },
      {
        heading: '遊び方（10秒で開始）',
        paragraphs: [
          'discordparty.com/?lang=ja を開き、遊びたいゲームのカードを選んでニックネームを入力し「ルーム作成」を押すだけ。招待リンクをDiscordに共有して全員が準備完了したらスタートです。'
        ]
      }
    ],
    relatedGameIds: ['memory-forgers', 'high-noon-duel', 'anonymous-exposed', 'fake-artist', 'smart-mafia']
  }
];

export function getEditorialGuide(slug: string): EditorialGuide | null {
  return EDITORIAL_GUIDES.find(g => g.slug === slug) || null;
}
