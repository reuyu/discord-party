// shared/gamesData.ts
import { GameInfo } from './types';

export const INITIAL_GAMES: GameInfo[] = [
  // 1. 라이어 게임 (커스텀 팩 지원)
  {
    id: 'liar-game',
    title: '질문! 라이어 게임',
    subtitle: '비밀 제시어를 모르는 라이어를 찾아내세요.',
    description: '비밀 제시어를 모르는 라이어를 찾아내세요. 기본 2라운드이며 방장이 1~10라운드로 설정합니다. 라운드당 인원수만큼 지목 발언하며 발언 시간제한은 없습니다. 라이어는 토론·투표 중에도 정답을 제출할 수 있습니다. 정답이면 라이어 승리, 오답이면 시민 승리입니다. 투표 동점 또는 시민 지목은 라이어 승리입니다. 라이어를 지목하면 마지막 정답 기회를 줍니다.',
    thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
    minPlayers: 3,
    maxPlayers: 10,
    estimatedMinutes: 15,
    category: 'deduction',
    tags: ['추리', '심리', '원탁UI', '디스코드필수'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: true,
    accentColor: '#EC4899',
    rulesOverview: [
      '기본 2라운드이며 방장이 1~10라운드로 설정합니다. 라운드당 인원수만큼 지목 발언하며 발언 시간제한은 없습니다.',
      '라이어는 토론·투표 중에도 정답을 제출할 수 있습니다. 정답이면 라이어 승리, 오답이면 시민 승리입니다.',
      '투표 동점 또는 시민 지목은 라이어 승리입니다. 라이어를 지목하면 마지막 정답 기회를 줍니다.'
    ],
    defaultSettings: {"rounds":2,"timeLimitSec":45}

  },

  // 2. 초성 퀴즈 배틀 (커스텀 팩 불필요 - 인게임 출제)
  {
    id: 'chosung-quiz',
    title: '⏱️ 초성 퀴즈 배틀',
    subtitle: '순서대로 출제자 턴! 스피드 단어 맞히기',
    description: '출제자가 카테고리와 키워드를 내면 초성이 공개됩니다. 절반(50%)이 맞혀야 출제자가 최대 점수를 얻는 황금 밸런스 퀴즈!',
    thumbnail: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&auto=format&fit=crop&q=80',
    minPlayers: 2,
    maxPlayers: 100,
    estimatedMinutes: 20,
    category: 'quiz',
    tags: ['초성', '스피드퀴즈', '출제자배틀', '대규모'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: false,
    accentColor: '#3B82F6',
    rulesOverview: [
      '돌아가며 1명이 출제자가 되어 카테고리와 정답 단어를 직접 입력합니다.',
      '채팅창에 초성 정답을 선착순으로 입력해 점수를 획득합니다.',
      '출제자는 정답자가 전체의 약 50%일 때 최고 점수를 획득합니다.',
      '전체 참가자가 PASS 투표 시 출제자 0점 및 다음 턴으로 스킵됩니다.'
    ],
    defaultSettings: { rounds: 5, timeLimitSec: 45 }
  },

  // 3. 실시간 이상형 월드컵 (커스텀 팩 필수)
  {
    id: 'worldcup',
    title: '🏆 실시간 이상형 월드컵',
    subtitle: '다수결로 진출하는 이상형 월드컵!',
    description: '다수결로 진출하는 이상형 월드컵! 4·8·16·32·64·128강 중 선택하며 후보 수가 부족하면 가능한 강수로 줄어듭니다. 시간제한 없이 모두 투표한 뒤 방장이 결과를 확정합니다. 다수 득표자가 진출하고 동점일 때만 방장이 선택합니다.',
    thumbnail: '/images/worldcup_thumb.jpg',
    minPlayers: 2,
    maxPlayers: 100,
    estimatedMinutes: 15,
    category: 'tournament',
    tags: ['투표', '월드컵', '토너먼트', '커스텀팩', '대규모'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: true,
    accentColor: '#F59E0B',
    rulesOverview: [
      '4·8·16·32·64·128강 중 선택하며 후보 수가 부족하면 가능한 강수로 줄어듭니다.',
      '시간제한 없이 모두 투표한 뒤 방장이 결과를 확정합니다. 다수 득표자가 진출하고 동점일 때만 방장이 선택합니다.'
    ],
    defaultSettings: {"rounds":16,"timeLimitSec":15}

  },

  // 4. 꼬리잡기 배틀로얄 (커스텀 팩 불필요 - 실시간 액션)
  {
    id: 'snake-royale',
    title: '🐍 꼬리잡기 배틀로얄',
    subtitle: '자기장을 피하며 최후의 생존자가 되세요.',
    description: '자기장을 피하며 최후의 생존자가 되세요. 2~4명은 22×22, 5~8명은 30×30, 9~12명은 38×38 맵에서 시작합니다. 사과를 먹으면 길이가 늘어납니다. 머리가 벽·몸통·자기장에 닿으면 탈락하며 죽은 몸체는 사과를 떨어뜨리지 않습니다. 시작 20초 뒤부터 8초마다 안전 구역이 한 칸씩 줄어듭니다. 단판으로 진행하며 마지막 생존자가 승리하고 동시 전멸은 무승부입니다.',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
    minPlayers: 2,
    maxPlayers: 12,
    estimatedMinutes: 5,
    category: 'action',
    tags: ['스네이크', '피지컬', '배틀로얄', '서바이벌'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: false,
    accentColor: '#10B981',
    rulesOverview: [
      '2~4명은 22×22, 5~8명은 30×30, 9~12명은 38×38 맵에서 시작합니다.',
      '사과를 먹으면 길이가 늘어납니다. 머리가 벽·몸통·자기장에 닿으면 탈락하며 죽은 몸체는 사과를 떨어뜨리지 않습니다.',
      '시작 20초 뒤부터 8초마다 안전 구역이 한 칸씩 줄어듭니다. 단판으로 진행하며 마지막 생존자가 승리하고 동시 전멸은 무승부입니다.'
    ],
    defaultSettings: {"rounds":1,"timeLimitSec":180}

  },

  // 5. 극한의 밸런스 토론 배틀 (커스텀 팩 지원)
  {
    id: 'balance-debate',
    title: '⚖️ 극한의 밸런스 토론 배틀',
    subtitle: '인터넷 커뮤니티 전설의 밸런스 난제 총집합',
    description: '깻잎논쟁, 100억 vs 평생 살기, 똥맛 카레 vs 카레맛 똥! 실시간 진영 분리와 1분 음성 토론 후 마음 바꾸기 찬스.',
    thumbnail: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
    minPlayers: 2,
    maxPlayers: 50,
    estimatedMinutes: 15,
    category: 'casual',
    tags: ['밸런스', '토론', '아이스브레이킹', '깻잎논쟁'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: true,
    accentColor: '#8B5CF6',
    rulesOverview: [
      '실제 화제의 밸런스 질문(A vs B)이 제시되고 비밀 투표를 진행합니다.',
      '투표 비율과 함께 참가자들이 A/B 진영으로 나뉘어 표시됩니다.',
      '디스코드 음성으로 치열한 토론 후 5초간 마음 바꾸기 재투표를 진행합니다.'
    ],
    defaultSettings: { rounds: 10, timeLimitSec: 60 }
  },

  // 6. 스마트 마피아 파티 (커스텀 팩 불필요 - 시스템 역할 덱)
  {
    id: 'smart-mafia',
    title: '🌙 스마트 마피아 파티',
    subtitle: '사회자 없이 웹이 진행하는 초스피드 마피아',
    description: '밤 암살/조사/치료부터 낮 토론과 단두대 찬반 처형까지 웹 시스템이 알아서 척척 진행해주는 스마트 마피아!',
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
    minPlayers: 4,
    maxPlayers: 20,
    estimatedMinutes: 20,
    category: 'deduction',
    tags: ['마피아', '노MC', '심리전', '역할배정', '대규모'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: false,
    accentColor: '#EF4444',
    rulesOverview: [
      '시스템이 시민, 마피아, 의사, 경찰 등 직업을 비밀리에 자동 배정합니다.',
      '밤: 마피아 암살 투표, 의사 치료, 경찰 조사가 비공개 진행됩니다.',
      '낮: 밤 사망자 발표 후 음성 토론 및 실시간 처형 찬반 투표가 진행됩니다.'
    ],
    defaultSettings: { rounds: 1, timeLimitSec: 90 }
  },

  // 7. 썰풀기 룰렛 & 벌칙 대결 (커스텀 팩 지원)
  {
    id: 'story-roulette',
    title: '🎡 썰풀기 룰렛 & 벌칙 대결',
    subtitle: '룰렛으로 썰 풀 사람과 흑역사 주제 추첨!',
    description: '타겟 룰렛 ➔ 썰 주제(흑역사, 소름, 첫사랑) ➔ 청중 꿀잼/노잼 투표! 썰을 패스하거나 탈락하면 아찔한 벌칙 룰렛 발동.',
    thumbnail: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=800&auto=format&fit=crop&q=80',
    minPlayers: 3,
    maxPlayers: 30,
    estimatedMinutes: 20,
    category: 'casual',
    tags: ['토크', '룰렛', '벌칙', '흑역사', '예능'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: true,
    accentColor: '#F43F5E',
    rulesOverview: [
      '1차 룰렛으로 썰을 풀 참가자를 무작위 추첨합니다.',
      '2차 룰렛으로 흑역사/첫사랑/공포 등 썰 주제를 뽑습니다.',
      '썰 종료 후 청중들이 [꿀잼] vs [노잼] 투표를 진행합니다.',
      '패스 또는 노잼 판정 시 3차 벌칙 룰렛(디코 프사 변경 등)이 발동합니다.'
    ],
    defaultSettings: { rounds: 5, timeLimitSec: 120 }
  },

  // 8. 성대모사 1:1 토너먼트 (커스텀 팩 지원)
  {
    id: 'voice-battle',
    title: '🎙️ 성대모사 1:1 토너먼트',
    subtitle: '대진표를 따라 겨루는 성대모사 토너먼트!',
    description: '대진표를 따라 겨루는 성대모사 토너먼트! 시작 전 전체 대진표를 공개합니다. 인원이 맞지 않으면 부전승으로 진출합니다. 두 선수가 차례로 성대모사하고 나머지 참가자가 투표합니다. 승자는 진출하고 패자는 관전·투표에 참여합니다. 동점이면 새 미션으로 재대결합니다. 3회 연속 동점 또는 관전자 부재 시 추첨합니다. 퇴장은 기권이며 결승 승자가 우승합니다.',
    thumbnail: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&auto=format&fit=crop&q=80',
    minPlayers: 3,
    maxPlayers: 30,
    estimatedMinutes: 15,
    category: 'casual',
    tags: ['성대모사', '오디션', '보이스배틀', '예능'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: true,
    accentColor: '#6366F1',
    rulesOverview: [
      '시작 전 전체 대진표를 공개합니다. 인원이 맞지 않으면 부전승으로 진출합니다.',
      '두 선수가 차례로 성대모사하고 나머지 참가자가 투표합니다. 승자는 진출하고 패자는 관전·투표에 참여합니다.',
      '동점이면 새 미션으로 재대결합니다. 3회 연속 동점 또는 관전자 부재 시 추첨합니다. 퇴장은 기권이며 결승 승자가 우승합니다.'
    ],
    defaultSettings: {"rounds":4,"timeLimitSec":10}

  },

  // 9. 릴레이 막장 소설 (커스텀 팩 불필요 - 100% 플레이어 릴레이 창작)
  {
    id: 'relay-novel',
    title: '✍️ 릴레이 막장 소설',
    subtitle: '갈틱폰 텍스트 버전! 앞사람 문장 이어쓰기',
    description: '앞사람이 쓴 기상천외한 문장을 이어받아 한 문장씩 작성! 마지막에 한 편씩 슬라이드쇼로 공개되는 대환장 명작 감상.',
    thumbnail: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=80',
    minPlayers: 3,
    maxPlayers: 12,
    estimatedMinutes: 15,
    category: 'drawing',
    tags: ['창작', '소설', '갈틱폰류', '릴레이', '막장스토리'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: false,
    accentColor: '#14B8A6',
    rulesOverview: [
      '전원 동시에 소설의 첫 문장을 작성합니다.',
      '작성된 글이 릴레이로 전달되며 직전 문장을 보고 다음 문장을 이어 씁니다.',
      '모든 완성이 끝나면 화면에 슬라이드쇼로 한 편씩 공개되며 음성 낭독을 진행합니다.'
    ],
    defaultSettings: { rounds: 1, timeLimitSec: 45 }
  },

  // 10. 폭탄 돌리기 단어 폭파 배틀 (커스텀 팩 불필요 - 즉석 단어 입력 순발력 배틀)
  {
    id: 'bomb-party',
    title: '💣 폭탄 돌리기 단어 폭파 배틀',
    subtitle: '넘길수록 빨라지는 단어 폭탄 서바이벌!',
    description: '넘길수록 빨라지는 단어 폭탄 서바이벌! 제시 글자를 포함한 2글자 이상의 미사용 단어를 입력하면 다음 생존자에게 폭탄이 넘어갑니다. 첫 턴은 10초이며 다음 턴마다 0.5초씩 줄어 최소 0.5초가 됩니다. 폭탄을 넘길 때 타이머가 새로 시작합니다. 폭발하면 즉시 탈락합니다. 억지 단어는 다른 참가자의 과반수 신고로 제출자가 탈락하며, 마지막 생존자가 승리합니다.',
    thumbnail: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&auto=format&fit=crop&q=80',
    minPlayers: 2,
    maxPlayers: 16,
    estimatedMinutes: 10,
    category: 'quiz',
    tags: ['폭탄돌리기', '순발력', '단어퀴즈', '긴장감'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: false,
    accentColor: '#EA580C',
    rulesOverview: [
      '제시 글자를 포함한 2글자 이상의 미사용 단어를 입력하면 다음 생존자에게 폭탄이 넘어갑니다.',
      '첫 턴은 10초이며 다음 턴마다 0.5초씩 줄어 최소 0.5초가 됩니다. 폭탄을 넘길 때 타이머가 새로 시작합니다.',
      '폭발하면 즉시 탈락합니다. 억지 단어는 다른 참가자의 과반수 신고로 제출자가 탈락하며, 마지막 생존자가 승리합니다.'
    ],
    defaultSettings: {"rounds":3,"timeLimitSec":15}

  },

  // 11. 익명 속마음 폭로 배틀 (커스텀 팩 지원)
  {
    id: 'anonymous-exposed',
    title: '🎭 익명 속마음 폭로 배틀',
    subtitle: '무기명 지목과 충격적인 익명 한 줄 코멘트',
    description: '"우리 중 가장 겉과 속이 다를 것 같은 사람은?" 무기명 투표와 익명 폭로 코멘트가 전광판에 롤링 공개되는 파티 게임.',
    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
    minPlayers: 3,
    maxPlayers: 30,
    estimatedMinutes: 15,
    category: 'casual',
    tags: ['심리', '익명투표', '우정파괴', '디코방폭파'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: true,
    accentColor: '#A855F7',
    rulesOverview: [
      '매 라운드 흥미진진한 지목 질문이 주어집니다.',
      '비밀리에 1명을 지목하고 익명 이유를 한 줄 작성합니다.',
      '최다 득표자와 함께 익명 코멘트들이 전광판에 공개됩니다.'
    ],
    defaultSettings: { rounds: 5, timeLimitSec: 45 }
  },

  // 12. 서부의 결투 12:00 정각 저격 배틀 (커스텀 팩 불필요 - 피지컬)
  {
    id: 'high-noon-duel',
    title: '🤠 서부의 결투 12:00 정각 저격',
    subtitle: '시계가 12:00 정각을 가리키는 찰나 발사!',
    description: '아날로그 시계가 째깍거리다 12:00 정각이 되는 순간 0.001초 선착순 발사! 12시 이전 부정출발 시 빗나감(Miss) 패배.',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
    minPlayers: 2,
    maxPlayers: 30,
    estimatedMinutes: 10,
    category: 'action',
    tags: ['피지컬', '반응속도', '배틀로얄', '서부극', '긴장감'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: false,
    accentColor: '#D97706',
    rulesOverview: [
      '전원 원형 배치되며 실시간 마우스 조준선(눈치 싸움)이 동기화됩니다.',
      '12:00 이전 클릭 시 총알이 빗나가며 패배합니다.',
      '12:00 정각 이후 발사하여 상대를 사살(킬 시 재장전)하고 최후의 1인이 승리합니다.'
    ],
    defaultSettings: { rounds: 1, timeLimitSec: 10 }
  },

  // 13. 초광속 연타 배틀 (커스텀 팩 불필요 - 피지컬)
  {
    id: 'clicker-clash',
    title: '⚡ 초광속 연타 배틀',
    subtitle: '줄다리기 & 광란의 CPS 스피드 연타 난투',
    description: '1:1 줄다리기 밀고 당기기 및 전원 단체 연타 대결! 화염 오라와 피버 타임으로 손가락 피지컬의 한계를 시험하세요.',
    thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80',
    minPlayers: 2,
    maxPlayers: 20,
    estimatedMinutes: 5,
    category: 'action',
    tags: ['연타', '피지컬', '줄다리기', '초스피드'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: false,
    accentColor: '#EAB308',
    rulesOverview: [
      '제한시간 동안 스페이스바 또는 화면 버튼을 미친 듯이 연타합니다.',
      '1:1 줄다리기 모드에서는 상대를 구덩이에 빠뜨리면 승리합니다.',
      '피버 타임 발동 시 2배 타수 보너스가 적용됩니다.'
    ],
    defaultSettings: { rounds: 3, timeLimitSec: 7 }
  },

  // 15. 줌아웃 이미지 퀴즈 (커스텀 팩 지원)
  {
    id: 'zoom-quiz',
    title: '🔍 줌아웃 이미지 퀴즈',
    subtitle: '500% 초근접 확대에서 서서히 축소되는 사진',
    description: '극도로 확대된 이미지의 일부분이 서서히 줌아웃됩니다. 형태를 가장 먼저 알아채고 스피드 정답을 맞히세요!',
    thumbnail: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80',
    minPlayers: 2,
    maxPlayers: 50,
    estimatedMinutes: 15,
    category: 'quiz',
    tags: ['줌아웃', '이미지퀴즈', '관찰력', '스피드'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: true,
    accentColor: '#06B6D4',
    rulesOverview: [
      '500% 초근접 확대한 이미지의 일부분에서 시작합니다.',
      '15초 동안 서서히 줌아웃되며 일찍 맞힐수록 높은 점수를 얻습니다.',
      '무작위 도배 방지를 위해 오답 입력 시 2초 쿨타임이 적용됩니다.'
    ],
    defaultSettings: { rounds: 10, timeLimitSec: 15 }
  },

  // 16. 더 지니어스: 흑과 백 (커스텀 팩 불필요 - 1:1 심리 카드)
  {
    id: 'black-and-white',
    title: '🃏 더 지니어스: 흑과 백',
    subtitle: '0~8 타일 숫자 카운팅 & 비공개 심리전',
    description: '《더 지니어스》의 전설적인 1:1 심리 게임! 흑(짝수)/백(홀수) 색상만 공개한 채 숫자를 비공개로 겨뤄 먼저 5승을 쟁취하세요.',
    thumbnail: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=800&auto=format&fit=crop&q=80',
    minPlayers: 2,
    maxPlayers: 2,
    estimatedMinutes: 8,
    category: 'deduction',
    tags: ['지니어스', '두뇌게임', '심리전', '1대1', '카드배틀'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: false,
    accentColor: '#475569',
    rulesOverview: [
      '0~8 타일 9장을 보유하며 흑(짝수)과 백(홀수)으로 구분됩니다.',
      '선공이 낸 타일의 색상만 확인한 후 후공이 대응 타일을 제시합니다.',
      '더 큰 숫자를 낸 쪽이 1점을 얻으며, 사용된 숫자는 끝까지 비공개됩니다.'
    ],
    defaultSettings: { rounds: 9, timeLimitSec: 30 }
  },

  // 18. 블라인드 눈감고 드로잉 (커스텀 팩 지원)
  {
    id: 'blind-drawing',
    title: '🙈 블라인드 눈감고 드로잉',
    subtitle: '출제자 캔버스는 암전! 풀이자만 보는 대환장 괴작',
    description: '출제자는 캔버스가 새까맣게 가려진 상태에서 감으로만 그림을 그리고, 풀이자는 실시간으로 그려지는 기괴한 그림을 맞힙니다.',
    thumbnail: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=80',
    minPlayers: 3,
    maxPlayers: 12,
    estimatedMinutes: 15,
    category: 'drawing',
    tags: ['드로잉', '블라인드', '웃음보장', '캐주얼'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: true,
    accentColor: '#10B981',
    rulesOverview: [
      '출제자에게만 비밀 제시어가 주어지며, 그리는 동안 출제자 화면은 암전됩니다.',
      '풀이자 화면에만 실시간으로 괴작 궤적이 렌더링되며 채팅으로 맞힙니다.',
      '맞힌 풀이자와 출제자 모두에게 점수가 부여됩니다.'
    ],
    defaultSettings: { rounds: 5, timeLimitSec: 45 }
  },

  // 19. 가짜 화가 찾기 (커스텀 팩 지원)
  {
    id: 'fake-artist',
    title: '🎭 가짜 화가 찾기',
    subtitle: '제시어를 모르는 1명의 가짜와 한 획 릴레이',
    description: '모두가 비밀 제시어를 알고 정확히 한 획(1 stroke)씩 번갈아 그리는데, 오직 1명만 모르는 가짜 화가! 가짜를 지목해 검거하세요.',
    thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80',
    minPlayers: 3,
    maxPlayers: 10,
    estimatedMinutes: 15,
    category: 'drawing',
    tags: ['드로잉', '마피아류', '블러핑', '추리'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: true,
    accentColor: '#6366F1',
    rulesOverview: [
      '1명만 가짜 화가로 배정되며, 나머지는 제시어를 알고 시작합니다.',
      '순서대로 마우스를 떼지 않고 정확히 한 획씩만 이어 그립니다.',
      '3바퀴 종료 후 가짜 화가 지목 투표를 진행하며, 가짜는 정답 맞히기 역전이 가능합니다.'
    ],
    defaultSettings: { rounds: 3, timeLimitSec: 10 }
  },

  // 20. 절대 금기어 배틀 (커스텀 팩 불필요 - 인게임 플레이어 상호 금기어 지정)
  {
    id: 'taboo-talk',
    title: '🚫 절대 금기어 배틀',
    subtitle: '내 머리 위의 금기어를 상대가 말하게 유도하라!',
    description: '내 머리 위에만 물음표로 가려진 금기어가 배정됩니다. 일상 토크를 나누며 유도신문을 던져 상대를 함정에 빠뜨리세요.',
    thumbnail: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&auto=format&fit=crop&q=80',
    minPlayers: 3,
    maxPlayers: 12,
    estimatedMinutes: 10,
    category: 'casual',
    tags: ['금기어', '토크', '함정', '심리전'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: false,
    accentColor: '#EC4899',
    rulesOverview: [
      '각자 자신은 볼 수 없고 남들만 볼 수 있는 금기어가 머리 위에 배정됩니다.',
      '토크 주제로 대화를 나누며 상대가 금기어를 말하도록 유도합니다.',
      '상대가 금기어를 말하면 [적발] 버튼을 눌러 하트를 차감시킵니다.'
    ],
    defaultSettings: { rounds: 3, timeLimitSec: 180 }
  },

  // 21. 3초 룰 뇌정지 스피드 (커스텀 팩 지원)
  {
    id: 'five-sec-rule',
    title: '⏱️ 3초 룰 뇌정지 스피드',
    subtitle: '3초 동시 입력 후 5초 인정 투표!',
    description: '3초 동시 입력 후 5초 인정 투표! 문제 공개 후 전원이 3초 안에 미션에 맞는 세 가지 답을 입력합니다. 첫 제출 답변만 접수하며, 아무도 제출하지 않으면 다음 문제로 넘어갑니다. 답변 제출자를 제외한 참가자들이 5초 동안 인정·노인정에 투표합니다. 인정이 1표 이상이고 노인정 이상이면 10점, 아무도 투표하지 않으면 0점입니다. 투표 종료 후 자동으로 다음 문제를 시작하며 누적 점수로 순위를 정합니다.',
    thumbnail: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?w=800&auto=format&fit=crop&q=80',
    minPlayers: 2,
    maxPlayers: 15,
    estimatedMinutes: 15,
    category: 'quiz',
    tags: ['순발력', '3초룰', '말실수', '스피드퀴즈'],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: true,
    accentColor: '#3B82F6',
    rulesOverview: [
      '문제 공개 후 전원이 3초 안에 미션에 맞는 세 가지 답을 입력합니다. 첫 제출 답변만 접수하며, 아무도 제출하지 않으면 다음 문제로 넘어갑니다.',
      '답변 제출자를 제외한 참가자들이 5초 동안 인정·노인정에 투표합니다. 인정이 1표 이상이고 노인정 이상이면 10점, 아무도 투표하지 않으면 0점입니다.',
      '투표 종료 후 자동으로 다음 문제를 시작하며 누적 점수로 순위를 정합니다.'
    ],
    defaultSettings: {"rounds":5,"timeLimitSec":3}

  },

  // 22. 서바이벌 상식 퀴즈 쇼 (커스텀 팩 지원)
  {
    id: 'trivia-quiz',
    title: '🎓 서바이벌 상식 퀴즈 쇼',
    subtitle: '10초 안에 정답을 고르는 개인전 상식 퀴즈!',
    description: '10초 안에 정답을 고르는 개인전 상식 퀴즈! 각 문제는 4지선다이며 제한시간은 10초입니다. 전원이 선택하면 즉시 결과를 공개합니다. 정답은 100점에 남은 시간 1초당 10점 보너스를 더합니다. 제한시간 안에 답을 바꿀 수 있으며 마지막 제출 시각으로 점수를 계산합니다. 팀전 없이 누적 개인 점수로 순위를 정합니다.',
    thumbnail: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800&auto=format&fit=crop&q=80',
    minPlayers: 2,
    maxPlayers: 100,
    estimatedMinutes: 20,
    category: 'quiz',
    tags: ["상식","퀴즈","개인전","스피드"],
    isPopular: false,
    isNew: false,
    playCount: 0,
    hasCustomPack: true,
    accentColor: '#2563EB',
    rulesOverview: [
      '각 문제는 4지선다이며 제한시간은 10초입니다. 전원이 선택하면 즉시 결과를 공개합니다.',
      '정답은 100점에 남은 시간 1초당 10점 보너스를 더합니다. 제한시간 안에 답을 바꿀 수 있으며 마지막 제출 시각으로 점수를 계산합니다.',
      '팀전 없이 누적 개인 점수로 순위를 정합니다.'
    ],
    defaultSettings: {"rounds":10,"timeLimitSec":10}

  },

  // 21. 막장 그림 전화기 (커스텀 팩 불필요 - 실시간 드로잉/추리 릴레이)
  {
    id: 'drawing-telephone',
    title: '🎨 막장 그림 전화기',
    subtitle: '제시어→그림→추리 릴레이! 대환장 변질 앨범 공개',
    description: '한 사람이 낸 제시어를 그림으로 그리고, 다음 사람이 그림만 보고 맞히고를 반복! 마지막 대환장 상영관에서 원작이 산으로 가는 과정을 한 장면씩 터뜨리며 깔깔 웃는 디스코드 대표 폭소 게임입니다.',
    thumbnail: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=80',
    minPlayers: 3,
    maxPlayers: 12,
    estimatedMinutes: 8,
    category: 'drawing',
    tags: ['드로잉', '릴레이', '웃음보장', '음성필수', '가틱폰'],
    isPopular: false,
    isNew: true,
    playCount: 0,
    hasCustomPack: false,
    accentColor: '#EC4899',
    rulesOverview: [
      '1단계에서 제시어를 쓰고, 2단계 그림(35초) → 3단계 추리(25초)를 인원수에 따라 최대 5단계까지 동시에 돌립니다.',
      '항상 바로 이전 단계의 결과물 딱 하나만 보이며, 시간 초과 시 그리던 중간 그림/텍스트 초안이 자동 제출됩니다.',
      '모든 단계 종료 후 방장이 한 장면씩 순차 공개하는 상영관에서 모두가 동시에 폭소하며 좋아요로 베스트 앨범을 뽑습니다.'
    ],
    defaultSettings: { rounds: 1, timeLimitSec: 35 }
  }
];

export const GENRE_FILTERS = [
  { id: 'all', label: '# 전체', category: 'all' as const },
  { id: 'quiz', label: '# 퀴즈/상식/스피드', category: 'quiz' as const },
  { id: 'deduction', label: '# 추리/심리', category: 'deduction' as const },
  { id: 'tournament', label: '# 투표/월드컵', category: 'tournament' as const },
  { id: 'action', label: '# 피지컬/액션', category: 'action' as const },
  { id: 'drawing', label: '# 드로잉/창작', category: 'drawing' as const },
  { id: 'casual', label: '# 토론/토크/친목', category: 'casual' as const },
  { id: 'roleplay', label: '# TRPG/상황극', category: 'roleplay' as const },
];

export const PLAYER_COUNT_FILTERS = [
  { id: 'all', label: '전체' },
  { id: '2-4', label: '2~4인' },
  { id: '5-8', label: '5~8인' },
  { id: '9+', label: '9인 이상 (대규모)' },
];

export const DEFAULT_AVATARS = [
  '🦊', '🐱', '🐶', '🐼', '🐯', '🦁', '🐸', '🐵', 
  '🦄', '🐙', '👾', '🤖', '👻', '🧙‍♂️', '🥷', '🧑‍🚀'
];

export const RANDOM_NICKNAMES = [
  '신속한고양이', '졸린판다', '폭풍여우', '게임마스터', '디코의제왕',
  '용감한사자', '빛나는별', '천재추리러', '스피드러너', '파티피플',
  '피자매니아', '새벽감성', '귀여운오리', '장난꾸러기', '행복한쿼카'
];

export { getLocalizedGame } from './gamesLocalization';
