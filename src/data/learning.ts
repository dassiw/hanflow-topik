import type { GrammarGuide, VocabWord, WritingGuideGroup } from '../types';

export const VOCAB_CATEGORIES = [
  'All',
  'Korean',
  'ability',
  'action',
  'daily life',
  'emotion',
  'academic',
  'time',
  'society',
] as const;

export const VOCAB_LIBRARY: VocabWord[] = [
  { id: 'v01', number: 1, hangul: '한국어', romanization: 'hangugeo', meaning: 'Korean language', pos: 'noun', difficulty: 'easy', categories: ['Korean', 'academic'], exampleKo: '한국어를 매일 30분씩 공부합니다.', exampleEn: 'I study Korean for 30 minutes every day.' },
  { id: 'v02', number: 2, hangul: '능력', romanization: 'neungnyeok', meaning: 'ability, capability', pos: 'noun', difficulty: 'easy', categories: ['ability', 'academic'], exampleKo: '한국어 능력을 키우기 위해 뉴스를 읽어요.', exampleEn: 'I read the news to build my Korean ability.' },
  { id: 'v03', number: 3, hangul: '실력', romanization: 'sillyeok', meaning: 'skill, proficiency', pos: 'noun', difficulty: 'easy', categories: ['ability', 'Korean'], exampleKo: '꾸준히 연습하면 실력이 금방 늘어요.', exampleEn: 'If you practice steadily, your skill improves quickly.' },
  { id: 'v04', number: 4, hangul: '노력하다', romanization: 'noryeokhada', meaning: 'to make an effort, try hard', pos: 'verb', difficulty: 'easy', categories: ['action', 'ability'], exampleKo: '목표를 이루기 위해 매일 노력하고 있어요.', exampleEn: 'I am making an effort every day to reach my goal.' },
  { id: 'v05', number: 5, hangul: '운동하다', romanization: 'undonghada', meaning: 'to exercise', pos: 'verb', difficulty: 'easy', categories: ['action', 'daily life'], exampleKo: '아침마다 공원에서 가볍게 운동합니다.', exampleEn: 'Every morning I exercise lightly at the park.' },
  { id: 'v06', number: 6, hangul: '준비하다', romanization: 'junbihada', meaning: 'to prepare', pos: 'verb', difficulty: 'easy', categories: ['action', 'daily life'], exampleKo: '다음 달 한국어 시험을 준비하고 있어요.', exampleEn: 'I am preparing for next month’s Korean exam.' },
  { id: 'v07', number: 7, hangul: '기억하다', romanization: 'gieokhada', meaning: 'to remember', pos: 'verb', difficulty: 'easy', categories: ['action', 'ability'], exampleKo: '새로운 단어를 예문과 함께 기억하세요.', exampleEn: 'Remember new words together with example sentences.' },
  { id: 'v08', number: 8, hangul: '기쁘다', romanization: 'gippeuda', meaning: 'to be happy, glad', pos: 'adjective', difficulty: 'easy', categories: ['emotion'], exampleKo: '시험에 합격해서 정말 기쁩니다.', exampleEn: 'I am really happy because I passed the exam.' },
  { id: 'v09', number: 9, hangul: '긴장되다', romanization: 'ginjangdoeda', meaning: 'to feel nervous', pos: 'verb', difficulty: 'medium', categories: ['emotion'], exampleKo: '발표하기 전에는 항상 조금 긴장돼요.', exampleEn: 'Before giving a presentation, I always feel a bit nervous.' },
  { id: 'v10', number: 10, hangul: '약속', romanization: 'yaksok', meaning: 'promise, appointment', pos: 'noun', difficulty: 'easy', categories: ['daily life', 'time'], exampleKo: '토요일 오후에 친구와 약속이 있어요.', exampleEn: 'I have an appointment with a friend on Saturday afternoon.' },
  { id: 'v11', number: 11, hangul: '습관', romanization: 'seupgwan', meaning: 'habit', pos: 'noun', difficulty: 'easy', categories: ['daily life', 'ability'], exampleKo: '좋은 공부 습관을 만드는 것이 중요합니다.', exampleEn: 'Building good study habits is important.' },
  { id: 'v12', number: 12, hangul: '경험', romanization: 'gyeongheom', meaning: 'experience', pos: 'noun', difficulty: 'easy', categories: ['daily life', 'ability'], exampleKo: '한국에서의 생활은 값진 경험이었어요.', exampleEn: 'Living in Korea was a valuable experience.' },
  { id: 'v13', number: 13, hangul: '발음', romanization: 'bareum', meaning: 'pronunciation', pos: 'noun', difficulty: 'easy', categories: ['Korean', 'academic'], exampleKo: '큰 소리로 읽으면 발음이 좋아집니다.', exampleEn: 'Reading aloud improves your pronunciation.' },
  { id: 'v14', number: 14, hangul: '문법', romanization: 'munbeop', meaning: 'grammar', pos: 'noun', difficulty: 'easy', categories: ['Korean', 'academic'], exampleKo: '이 문법은 두 가지 상황을 비교할 때 써요.', exampleEn: 'This grammar is used when comparing two situations.' },
  { id: 'v15', number: 15, hangul: '어휘', romanization: 'eohwi', meaning: 'vocabulary', pos: 'noun', difficulty: 'medium', categories: ['Korean', 'academic'], exampleKo: 'TOPIK II에서는 고급 어휘가 많이 나와요.', exampleEn: 'Many advanced vocabulary words appear in TOPIK II.' },
  { id: 'v16', number: 16, hangul: '표현', romanization: 'pyohyeon', meaning: 'expression, phrase', pos: 'noun', difficulty: 'easy', categories: ['Korean'], exampleKo: '상황에 맞는 자연스러운 표현을 배웠어요.', exampleEn: 'I learned a natural expression fitting the situation.' },
  { id: 'v17', number: 17, hangul: '집중하다', romanization: 'jipjunghada', meaning: 'to concentrate, focus', pos: 'verb', difficulty: 'medium', categories: ['action', 'ability'], exampleKo: '조용한 곳에서 수업에 집중할 수 있었어요.', exampleEn: 'I could concentrate on class in a quiet place.' },
  { id: 'v18', number: 18, hangul: '극복하다', romanization: 'geukbokhada', meaning: 'to overcome', pos: 'verb', difficulty: 'medium', categories: ['action', 'ability'], exampleKo: '슬럼프를 극복하고 다시 시작했어요.', exampleEn: 'I overcame the slump and started again.' },
  { id: 'v19', number: 19, hangul: '발휘하다', romanization: 'balhwihada', meaning: 'to display, exert (skill)', pos: 'verb', difficulty: 'hard', categories: ['action', 'ability'], exampleKo: '긴장하지 말고 실력을 마음껏 발휘하세요.', exampleEn: 'Do not be nervous and show your abilities fully.' },
  { id: 'v20', number: 20, hangul: '성취감', romanization: 'seongchwigam', meaning: 'sense of achievement', pos: 'noun', difficulty: 'medium', categories: ['emotion', 'ability'], exampleKo: '어려운 문제를 풀면 성취감을 느낀다.', exampleEn: 'When I solve a hard problem, I feel a sense of achievement.' },
  { id: 'v21', number: 21, hangul: '만족스럽다', romanization: 'manjokseureopda', meaning: 'to be satisfactory', pos: 'adjective', difficulty: 'medium', categories: ['emotion'], exampleKo: '이번 시험 결과가 매우 만족스럽다.', exampleEn: 'The results of this exam are very satisfactory.' },
  { id: 'v22', number: 22, hangul: '아쉽다', romanization: 'aswipda', meaning: 'to feel regretful / disappointed', pos: 'adjective', difficulty: 'medium', categories: ['emotion'], exampleKo: '시간이 부족해서 한 문제를 못 푼 것이 아쉽다.', exampleEn: 'It is regrettable I missed one question due to lack of time.' },
  { id: 'v23', number: 23, hangul: '편리하다', romanization: 'pyeollihada', meaning: 'to be convenient', pos: 'adjective', difficulty: 'easy', categories: ['daily life'], exampleKo: '대중교통이 잘 되어 있어서 아주 편리하다.', exampleEn: 'Public transit is well developed, so it is very convenient.' },
  { id: 'v24', number: 24, hangul: '복잡하다', romanization: 'bokjapada', meaning: 'to be crowded, complicated', pos: 'adjective', difficulty: 'easy', categories: ['daily life'], exampleKo: '퇴근 시간에는 도로가 몹시 복잡하다.', exampleEn: 'During rush hour, the roads are extremely congested.' },
  { id: 'v25', number: 25, hangul: '신청하다', romanization: 'sincheonghada', meaning: 'to apply, register', pos: 'verb', difficulty: 'easy', categories: ['action', 'daily life'], exampleKo: '마감일 전에 시험 접수를 신청해야 해요.', exampleEn: 'You must apply for exam registration before the deadline.' },
  { id: 'v26', number: 26, hangul: '참여하다', romanization: 'chamyeohada', meaning: 'to participate', pos: 'verb', difficulty: 'medium', categories: ['action', 'society'], exampleKo: '많은 시민이 봉사 활동에 참여했다.', exampleEn: 'Many citizens participated in volunteer activities.' },
  { id: 'v27', number: 27, hangul: '해결하다', romanization: 'haegyeolhada', meaning: 'to solve, resolve', pos: 'verb', difficulty: 'medium', categories: ['action', 'society'], exampleKo: '대화를 통해 오해를 원만하게 해결했다.', exampleEn: 'We smoothly resolved the misunderstanding through dialogue.' },
  { id: 'v28', number: 28, hangul: '분석하다', romanization: 'bunseokhada', meaning: 'to analyze', pos: 'verb', difficulty: 'hard', categories: ['action', 'academic'], exampleKo: '틀린 문제의 원인을 꼼꼼히 분석해 보자.', exampleEn: 'Let us carefully analyze the reason for wrong answers.' },
  { id: 'v29', number: 29, hangul: '비교하다', romanization: 'bigyohada', meaning: 'to compare', pos: 'verb', difficulty: 'medium', categories: ['action', 'academic'], exampleKo: '두 그래프의 수치를 서로 비교해 보십시오.', exampleEn: 'Please compare the figures in the two graphs.' },
  { id: 'v30', number: 30, hangul: '설명하다', romanization: 'seolmyeonghada', meaning: 'to explain', pos: 'verb', difficulty: 'easy', categories: ['action', 'academic'], exampleKo: '핵심 내용을 알기 쉽게 설명해 주었다.', exampleEn: 'They explained the core content clearly.' },
  { id: 'v31', number: 31, hangul: '문화', romanization: 'munhwa', meaning: 'culture', pos: 'noun', difficulty: 'easy', categories: ['Korean', 'society'], exampleKo: '한국의 전통 문화에 관심이 많아졌어요.', exampleEn: 'I became more interested in Korean traditional culture.' },
  { id: 'v32', number: 32, hangul: '사회', romanization: 'sahoe', meaning: 'society', pos: 'noun', difficulty: 'easy', categories: ['society'], exampleKo: '우리 사회는 빠르게 고령화되고 있다.', exampleEn: 'Our society is aging rapidly.' },
  { id: 'v33', number: 33, hangul: '환경', romanization: 'hwangyeong', meaning: 'environment', pos: 'noun', difficulty: 'easy', categories: ['society'], exampleKo: '환경을 지키기 위해 일회용품을 줄입시다.', exampleEn: 'Let us reduce disposables to protect the environment.' },
  { id: 'v34', number: 34, hangul: '정책', romanization: 'jeongchaek', meaning: 'policy', pos: 'noun', difficulty: 'hard', categories: ['society', 'academic'], exampleKo: '새로운 교육 정책이 내년부터 시행된다.', exampleEn: 'A new education policy takes effect next year.' },
  { id: 'v35', number: 35, hangul: '여론', romanization: 'yeoron', meaning: 'public opinion', pos: 'noun', difficulty: 'hard', categories: ['society'], exampleKo: '정부는 시민들의 여론에 귀를 기울여야 한다.', exampleEn: 'The government must listen to citizens’ public opinion.' },
  { id: 'v36', number: 36, hangul: '전통', romanization: 'jeontong', meaning: 'tradition', pos: 'noun', difficulty: 'medium', categories: ['Korean', 'society'], exampleKo: '오래된 전통을 현대적으로 계승하고 있다.', exampleEn: 'We are carrying on old traditions in a modern way.' },
  { id: 'v37', number: 37, hangul: '최근', romanization: 'choegeun', meaning: 'recently, lately', pos: 'noun', difficulty: 'easy', categories: ['time'], exampleKo: '최근에 1인 가구가 크게 증가하고 있다.', exampleEn: 'Recently, single-person households have increased sharply.' },
  { id: 'v38', number: 38, hangul: '꾸준히', romanization: 'kkujunhi', meaning: 'steadily, consistently', pos: 'adverb', difficulty: 'medium', categories: ['time', 'ability'], exampleKo: '매일 20개의 단어를 꾸준히 복습한다.', exampleEn: 'I steadily review 20 words every day.' },
  { id: 'v39', number: 39, hangul: '갑자기', romanization: 'gapjagi', meaning: 'suddenly', pos: 'adverb', difficulty: 'easy', categories: ['time'], exampleKo: '맑던 하늘에서 갑자기 소나기가 내렸다.', exampleEn: 'From a clear sky, a shower suddenly poured down.' },
  { id: 'v40', number: 40, hangul: '동시에', romanization: 'dongsie', meaning: 'at the same time', pos: 'adverb', difficulty: 'medium', categories: ['time'], exampleKo: '편리함과 동시에 개인 정보 보호도 중요하다.', exampleEn: 'Alongside convenience, protecting personal data is important.' },
  { id: 'v41', number: 41, hangul: '점차', romanization: 'jeomcha', meaning: 'gradually', pos: 'adverb', difficulty: 'hard', categories: ['time', 'academic'], exampleKo: '온라인 강의 이용자가 점차 늘어나고 있다.', exampleEn: 'Online lecture users are gradually increasing.' },
  { id: 'v42', number: 42, hangul: '미리', romanization: 'miri', meaning: 'in advance', pos: 'adverb', difficulty: 'easy', categories: ['time', 'daily life'], exampleKo: '기차표는 출발 전에 미리 예매하세요.', exampleEn: 'Book your train ticket in advance before departure.' },
  { id: 'v43', number: 43, hangul: '적극적', 'romanization': 'jeokgeukjeok', meaning: 'active, proactive', pos: 'noun', difficulty: 'medium', categories: ['ability', 'society'], exampleKo: '수업 시간에 적극적으로 질문하는 태도가 좋다.', exampleEn: 'An attitude of proactively asking questions in class is good.' },
  { id: 'v44', number: 44, hangul: '효율', romanization: 'hyoyul', meaning: 'efficiency', pos: 'noun', difficulty: 'hard', categories: ['ability', 'academic'], exampleKo: '간격 반복 학습은 암기 효율을 높여 준다.', exampleEn: 'Spaced-repetition study raises memorization efficiency.' },
  { id: 'v45', number: 45, hangul: '원인', romanization: 'wonin', meaning: 'cause, root reason', pos: 'noun', difficulty: 'medium', categories: ['academic', 'society'], exampleKo: '문제의 근본적인 원인을 먼저 찾아야 한다.', exampleEn: 'We must find the fundamental cause of the problem first.' },
];

export const GRAMMAR_GUIDES: GrammarGuide[] = [
  {
    id: 'gram-chae',
    pattern: '-(으)ㄴ 채(로)',
    title: 'While remaining in a state',
    level: 'TOPIK II',
    category: 'State & Manner',
    description:
      'Indicates that a second action occurs while the state resulting from the first action remains unchanged ("with ... still ..."). Very frequently tested in TOPIK II reading and grammar sections.',
    formula: 'Action Verb Stem + -(으)ㄴ 채(로) + Following Action',
    usageRules: [
      'Attach -은 채(로) after consonant stems (먹다 → 먹은 채로) and -ㄴ 채(로) after vowel/ㄹ stems (쓰다 → 쓴 채로, 열다 → 연 채로).',
      'Only attaches to action verbs (not adjectives or 이다).',
      'Both clauses must share the same subject, and the first state must visibly remain throughout the second action.',
    ],
    examples: [
      {
        ko: '너무 피곤해서 불을 켠 채로 잠이 들어 버렸다.',
        highlight: '켠 채로',
        en: 'Because I was so tired, I fell asleep with the light left on.',
      },
      {
        ko: '그는 신발을 신은 채 방 안으로 들어갔다.',
        highlight: '신은 채',
        en: 'He walked into the room with his shoes still on.',
      },
      {
        ko: '창문을 연 채로 외출하면 비가 들어올 수 있어요.',
        highlight: '연 채로',
        en: 'If you go out with the window left open, rain might come in.',
      },
    ],
  },
  {
    id: 'gram-ppunman-anira',
    pattern: '-(으)ㄹ 뿐만 아니라',
    title: 'Not only A, but also B',
    level: 'TOPIK II',
    category: 'Addition',
    description:
      'Used to stack two qualities, facts, or actions together, emphasizing that the second point applies in addition to the first.',
    formula: 'Verb/Adj Stem + -(으)ㄹ 뿐만 아니라 + [Clause 2 + -도]',
    usageRules: [
      'Present tense: -(으)ㄹ 뿐만 아니라 (많다 → 많을 뿐만 아니라); Past tense: -았/었을 뿐만 아니라.',
      'For nouns, attach 뿐만 아니라 directly after the noun (학생뿐만 아니라 선생님도).',
      'The second clause almost always includes -도 (also) or 또한.',
    ],
    examples: [
      {
        ko: '이 도서관은 책이 많을 뿐만 아니라 시설도 깨끗하다.',
        highlight: '많을 뿐만 아니라',
        en: 'This library not only has many books, but its facilities are also clean.',
      },
      {
        ko: '민수 씨는 한국어를 잘할 뿐만 아니라 성격도 좋다.',
        highlight: '잘할 뿐만 아니라',
        en: 'Minsu not only speaks Korean well, he also has a great personality.',
      },
      {
        ko: '온라인 수업은 시간 절약뿐만 아니라 비용도 줄여 준다.',
        highlight: '절약뿐만 아니라',
        en: 'Online classes not only save time, they also reduce costs.',
      },
    ],
  },
  {
    id: 'gram-barame',
    pattern: '-는 바람에',
    title: 'Because of (unexpected event)',
    level: 'TOPIK II',
    category: 'Cause & Reason',
    description:
      'Expresses that an unplanned or external event caused a negative or unintended result in the following clause.',
    formula: 'Action Verb Stem + -는 바람에 + Past Negative Result',
    usageRules: [
      'Always attaches to action verbs (오다 → 오는 바람에, 늦잠을 자다 → 늦잠을 자는 바람에).',
      'The second clause is typically in the past tense and expresses an unfavorable outcome.',
      'Cannot be used with imperatives (-세요) or propositions (-ㅂ시다).',
    ],
    examples: [
      {
        ko: '갑자기 비가 오는 바람에 야외 행사가 취소되었다.',
        highlight: '오는 바람에',
        en: 'Because it suddenly started raining, the outdoor event was canceled.',
      },
      {
        ko: '늦잠을 자는 바람에 아침 기차를 놓치고 말았다.',
        highlight: '자는 바람에',
        en: 'Because I overslept, I ended up missing the morning train.',
      },
      {
        ko: '버스가 연착되는 바람에 약속 시간에 늦었어요.',
        highlight: '연착되는 바람에',
        en: 'Because the bus was delayed, I was late for my appointment.',
      },
    ],
  },
  {
    id: 'gram-banmyeone',
    pattern: '-(으)ㄴ/는 반면에',
    title: 'On the other hand / Whereas',
    level: 'TOPIK II',
    category: 'Contrast',
    description:
      'Contrasts two opposing characteristics, advantages vs. disadvantages, or differing trends between two subjects or aspects.',
    formula: 'Verb: -는 반면에 | Adj: -(으)ㄴ 반면에 | Noun: -인 반면에',
    usageRules: [
      'Action verbs use -는 반면에 (늘다 → 느는 반면에); adjectives use -(으)ㄴ 반면에 (편리하다 → 편리한 반면에).',
      'Frequently appears in TOPIK II Writing Task 53 & 54 when comparing pros and cons.',
    ],
    examples: [
      {
        ko: '온라인 쇼핑은 편리한 반면에 물건을 직접 볼 수 없다.',
        highlight: '편리한 반면에',
        en: 'Online shopping is convenient, whereas you cannot see items in person.',
      },
      {
        ko: '여름에는 비가 많이 오는 반면에 겨울에는 매우 건조하다.',
        highlight: '오는 반면에',
        en: 'In summer it rains a lot, whereas in winter it is very dry.',
      },
      {
        ko: '이 집은 지하철역에서 가까운 반면에 방이 조금 좁다.',
        highlight: '가까운 반면에',
        en: 'This apartment is close to the subway station, whereas the room is a bit small.',
      },
    ],
  },
  {
    id: 'gram-maryeonida',
    pattern: '-기 마련이다',
    title: 'Is bound to / Inevitably',
    level: 'TOPIK II',
    category: 'Tendency & Truth',
    description:
      'Describes a natural law, universal tendency, or inevitable outcome that follows from a given situation.',
    formula: 'Verb/Adj Stem + -기 마련이다',
    usageRules: [
      'Attaches uniformly as -기 마련이다 regardless of final consonant.',
      'Often paired with conditional clauses (-면) or concessive expressions (아무리 -아/어도).',
    ],
    examples: [
      {
        ko: '매일 똑같은 음식만 먹으면 질리기 마련이다.',
        highlight: '질리기 마련이다',
        en: 'If you eat only the same food every day, you are bound to get tired of it.',
      },
      {
        ko: '자주 사용하는 언어일수록 실력이 늘기 마련이다.',
        highlight: '늘기 마련이다',
        en: 'The more frequently you use a language, the more your skill is bound to grow.',
      },
      {
        ko: '시간이 지나면 상처도 아물기 마련입니다.',
        highlight: '아물기 마련입니다',
        en: 'As time passes, wounds are bound to heal.',
      },
    ],
  },
  {
    id: 'gram-ppeonhada',
    pattern: '-(으)ㄹ 뻔하다',
    title: 'Almost did (near miss)',
    level: 'TOPIK II',
    category: 'Aspect',
    description:
      'Expresses that an undesirable event came very close to happening in the past, even though it was narrowly avoided.',
    formula: 'Action Verb Stem + -(으)ㄹ 뻔했다',
    usageRules: [
      'Always conjugated in the past tense (-뻔했다 / -뻔했어요).',
      'Never used for positive outcomes you wished happened; reserved for close calls or accidents.',
    ],
    examples: [
      {
        ko: '알람 소리를 못 들어서 회사에 지각할 뻔했다.',
        highlight: '지각할 뻔했다',
        en: 'Because I missed the alarm, I was almost late for work.',
      },
      {
        ko: '길이 미끄러워서 하마터면 넘어질 뻔했어요.',
        highlight: '넘어질 뻔했어요',
        en: 'The road was slippery, so I nearly fell.',
      },
      {
        ko: '비밀번호를 잊어버려서 로그인을 못 할 뻔했다.',
        highlight: '못 할 뻔했다',
        en: 'I forgot my password and almost could not log in.',
      },
    ],
  },
  {
    id: 'gram-surok',
    pattern: '-(으)ㄹ수록',
    title: 'The more..., the more...',
    level: 'TOPIK II',
    category: 'Degree & Proportion',
    description:
      'Shows that as the first condition increases or repeats, the outcome in the second clause intensifies proportionally.',
    formula: 'Verb/Adj Stem + -(으)ㄹ수록',
    usageRules: [
      'Can optionally pair with -(으)면 before it for emphasis: 갈수록 / 가면 갈수록 (as time goes on).',
      'Works with both verbs and adjectives.',
    ],
    examples: [
      {
        ko: '외국어는 자주 사용할수록 실력이 빨리 는다.',
        highlight: '사용할수록',
        en: 'The more frequently you use a foreign language, the faster your skills grow.',
      },
      {
        ko: '이 책은 읽을수록 새로운 의미가 느껴진다.',
        highlight: '읽을수록',
        en: 'The more you read this book, the more new meanings you notice.',
      },
      {
        ko: '날씨가 추울수록 따뜻한 국물이 생각난다.',
        highlight: '추울수록',
        en: 'The colder the weather gets, the more I crave warm soup.',
      },
    ],
  },
  {
    id: 'gram-dorok',
    pattern: '-도록',
    title: 'So that / In order to',
    level: 'TOPIK II',
    category: 'Purpose & Goal',
    description:
      'Connects an intended goal or target condition in the first clause to the deliberate action taken in the second clause.',
    formula: 'Verb Stem + -도록 + Action',
    usageRules: [
      'Often used with potential verbs like -할 수 있도록 (so that someone can...).',
      'Unlike -(으)러, the subject of the first and second clause can be different.',
    ],
    examples: [
      {
        ko: '모든 학생이 이해할 수 있도록 천천히 설명했다.',
        highlight: '이해할 수 있도록',
        en: 'I explained slowly so that every student could understand.',
      },
      {
        ko: '감기에 걸리지 않도록 따뜻하게 입고 나가세요.',
        highlight: '걸리지 않도록',
        en: 'Dress warmly so that you do not catch a cold.',
      },
      {
        ko: '늦지 않도록 일찍 출발합시다.',
        highlight: '늦지 않도록',
        en: 'Let us leave early so that we are not late.',
      },
    ],
  },
  {
    id: 'gram-boida',
    pattern: '-아/어 보이다',
    title: 'Looks / Seems (visual appearance)',
    level: 'TOPIK I',
    category: 'Appearance',
    description:
      'Attached to adjectives to express the speaker’s impression or guess based on how someone or something looks.',
    formula: 'Adjective Stem + -아/어 보이다',
    usageRules: [
      'Used primarily with adjectives (피곤하다 → 피곤해 보이다, 맛있다 → 맛있어 보이다).',
      'Turns the adjective into a verb-like form taking present/past endings (보여요, 보였습니다).',
    ],
    examples: [
      {
        ko: '오늘 따라 기분이 아주 좋아 보입니다.',
        highlight: '좋아 보입니다',
        en: 'You look to be in a very good mood today.',
      },
      {
        ko: '그 가방은 생각보다 무거워 보여요.',
        highlight: '무거워 보여요',
        en: 'That bag looks heavier than I thought.',
      },
      {
        ko: '사진 속 음식이 정말 맛있어 보인다.',
        highlight: '맛있어 보인다',
        en: 'The food in the photo looks really delicious.',
      },
    ],
  },
  {
    id: 'gram-myeonseo',
    pattern: '-(으)면서',
    title: 'While doing / Simultaneously',
    level: 'TOPIK I',
    category: 'Simultaneity',
    description:
      'Expresses two actions happening at the same time by the same subject, or two qualities belonging to the same subject.',
    formula: 'Verb/Adj Stem + -(으)면서',
    usageRules: [
      'Same subject is required for both clauses.',
      'Use -면서 after vowels or ㄹ (보다 → 보면서, 살다 → 살면서); -으면서 after consonants (먹다 → 먹으면서).',
    ],
    examples: [
      {
        ko: '음악을 들으면서 한국어 단어를 외워요.',
        highlight: '들으면서',
        en: 'I memorize Korean words while listening to music.',
      },
      {
        ko: '새로운 정책이 시행되면서 불편이 줄어들었다.',
        highlight: '시행되면서',
        en: 'As the new policy was implemented, inconvenience decreased.',
      },
      {
        ko: '커피를 마시면서 친구와 이야기를 나누었다.',
        highlight: '마시면서',
        en: 'I chatted with my friend while drinking coffee.',
      },
    ],
  },
  {
    id: 'gram-ttaemune',
    pattern: '-기 때문에',
    title: 'Because / Due to',
    level: 'TOPIK I',
    category: 'Cause & Reason',
    description:
      'Expresses a clear, objective reason or cause. Slightly more formal and emphatic than -아/어서, and works directly with past tense.',
    formula: 'Verb/Adj Stem + -기 때문에 | Noun + 때문에',
    usageRules: [
      'Can combine with past tense (-았/었기 때문에) and future (-겠기 때문에), unlike -아/어서.',
      'Cannot end in an imperative or suggestion; use -(으)니까 instead for commands.',
    ],
    examples: [
      {
        ko: '날씨가 추워졌기 때문에 두꺼운 옷을 꺼냈다.',
        highlight: '추워졌기 때문에',
        en: 'Because the weather got cold, I took out thick clothes.',
      },
      {
        ko: '이 책은 설명이 쉬워서 초보자도 읽기 쉽기 때문이다.',
        highlight: '쉽기 때문이다',
        en: 'It is because this book has easy explanations for beginners to read.',
      },
      {
        ko: '태풍 때문에 비행기가 지연되었습니다.',
        highlight: '때문에',
        en: 'The flight was delayed because of the typhoon.',
      },
    ],
  },
  {
    id: 'gram-neunde',
    pattern: '-(으)ㄴ/는데',
    title: 'Background context / Soft contrast',
    level: 'TOPIK I',
    category: 'Context & Flow',
    description:
      'One of the most versatile Korean connectors: sets up background information for a question, request, or mild contrast.',
    formula: 'Verb: -는데 | Adj: -(으)ㄴ데 | Past: -았/었는데',
    usageRules: [
      'Action verbs and 있다/없다 always take -는데.',
      'Adjectives take -은데 (작다 → 작은데) or -ㄴ데 (크다 → 큰데).',
    ],
    examples: [
      {
        ko: '밖에 비가 많이 오는데 우산 있어요?',
        highlight: '오는데',
        en: 'It is raining heavily outside; do you have an umbrella?',
      },
      {
        ko: '평일에는 바빠서 요리 못 하는데 주말에는 직접 해요.',
        highlight: '못 하는데',
        en: 'On weekdays I am busy so I cannot cook, but on weekends I do it myself.',
      },
      {
        ko: '이 식당은 가격은 좀 비싼데 정말 맛있어요.',
        highlight: '비싼데',
        en: 'This restaurant is a bit pricey, though it is really delicious.',
      },
    ],
  },
];

export const WRITING_GUIDE_GROUPS: WritingGuideGroup[] = [
  {
    id: 'wg-ordering',
    title: 'Ordering Expressions',
    subtitle: 'Sequence & Priority Connectors (먼저, 우선, 첫째...)',
    description:
      'Essential transitions for structuring paragraphs, explaining processes, and organizing TOPIK II Writing Task 54 essays into logical steps.',
    formula: '[Ordering Connector] + Action / Argument 1 → [그다음에 / 둘째] + Action 2 → [마지막으로]',
    usageRules: [
      'Use 먼저 for chronological first steps ("do this before anything else").',
      'Use 우선 for priority ("above all / first of all, we need to...").',
      'Pair 첫째 (First), 둘째 (Second), 마지막으로 (Lastly) in formal essays.',
    ],
    expressions: [
      {
        word: '먼저',
        romanization: 'meonjeo',
        meaning: 'First, beforehand (chronological order)',
        formality: 'Neutral / Formal',
        usageNote: 'Indicates the earliest step in time or sequence.',
        examples: [
          {
            ko: '한국어 실력을 기르려면 먼저 기본 단어부터 외워야 합니다.',
            en: 'To build Korean skills, you must first memorize basic words.',
          },
          {
            ko: '먼저 오늘 발표할 주제를 간단히 소개하겠습니다.',
            en: 'First, I will briefly introduce today’s presentation topic.',
          },
        ],
      },
      {
        word: '우선',
        romanization: 'useon',
        meaning: 'First of all, primarily (priority)',
        formality: 'Semi-formal / Written',
        usageNote: 'Emphasizes what matters most to address right away.',
        examples: [
          {
            ko: '보고서를 작성할 때는 우선 자료를 충분히 조사해야 한다.',
            en: 'When writing a report, first of all you must thoroughly research materials.',
          },
          {
            ko: '우선 문제의 원인을 정확히 파악하는 것이 급선무다.',
            en: 'First of all, accurately identifying the cause of the problem is urgent.',
          },
        ],
      },
      {
        word: '첫째 / 그다음에 / 마지막으로',
        romanization: 'cheotjjae / geudaeume / majimageuro',
        meaning: 'First / Next / Finally',
        formality: 'Formal / Essay',
        usageNote: 'Creates clear structural signposting in multi-point TOPIK essays.',
        examples: [
          {
            ko: '첫째, 규칙적인 수면이 필요하다. 그다음에 균형 잡힌 식사를 해야 한다.',
            en: 'First, regular sleep is needed. Next, one must eat a balanced diet.',
          },
          {
            ko: '마지막으로 모든 시민의 적극적인 참여가 요구된다.',
            en: 'Finally, active participation from all citizens is required.',
          },
        ],
      },
    ],
  },
  {
    id: 'wg-cause',
    title: 'Cause & Effect',
    subtitle: 'Logical Result Connectors (따라서, 그러므로, 그 결과)',
    description:
      'Connects survey statistics, trends, or reasons directly to their consequences or policy recommendations in TOPIK II Writing.',
    formula: '[Cause / Data Trend] + 따라서 / 그 결과 + [Consequence / Conclusion]',
    usageRules: [
      '따라서 ("therefore") leads smoothly into recommendations (-아야 한다).',
      '그 결과 ("as a result") works best after factual data or events to show an observed outcome.',
      '그러므로 ("thus") is formal and ideal for analytical conclusions.',
    ],
    expressions: [
      {
        word: '따라서',
        romanization: 'ttaraseo',
        meaning: 'Therefore, accordingly',
        formality: 'Formal / Essay',
        usageNote: 'Standard TOPIK II connector linking evidence to a conclusion or call to action.',
        examples: [
          {
            ko: '산림이 파괴되면 온난화가 빨라진다. 따라서 숲을 보호해야 한다.',
            en: 'If forests are destroyed, warming accelerates. Therefore, we must protect forests.',
          },
        ],
      },
      {
        word: '그 결과',
        romanization: 'geu gyeolgwa',
        meaning: 'As a result',
        formality: 'Formal / Report',
        usageNote: 'Highlights measurable outcomes following a change.',
        examples: [
          {
            ko: '일회용품 사용량이 급증했다. 그 결과 환경 오염이 심각해졌다.',
            en: 'Disposable item usage surged. As a result, environmental pollution worsened.',
          },
        ],
      },
      {
        word: '그러므로',
        romanization: 'geureomeuro',
        meaning: 'Thus, consequently',
        formality: 'Academic / Formal',
        usageNote: 'Elevates tone in argumentative essays.',
        examples: [
          {
            ko: '언어는 습관이다. 그러므로 매일 조금씩 노출되는 것이 중요하다.',
            en: 'Language is a habit. Thus, daily exposure bit by bit is important.',
          },
        ],
      },
    ],
  },
  {
    id: 'wg-contrast',
    title: 'Contrast & Concession',
    subtitle: 'Balanced Argumentation (반면에, 그러나, 그럼에도 불구하고)',
    description:
      'Demonstrates analytical depth by acknowledging counterarguments, trade-offs, or unexpected resilience.',
    formula: '[Point A] + 반면에 / 그럼에도 불구하고 + [Opposing Point B]',
    usageRules: [
      'Use 반면에 when comparing two sides evenly (pros vs. cons).',
      'Use 그럼에도 불구하고 ("nevertheless") to show an outcome happened despite strong obstacles.',
    ],
    expressions: [
      {
        word: '반면에',
        romanization: 'banmyeone',
        meaning: 'On the other hand',
        formality: 'Written / Neutral',
        usageNote: 'Great for comparing two age groups, regions, or advantages and drawbacks.',
        examples: [
          {
            ko: '대중교통은 비용이 적게 든다. 반면에 출퇴근 시간에는 매우 혼잡하다.',
            en: 'Public transit costs little. On the other hand, it is very crowded during rush hour.',
          },
        ],
      },
      {
        word: '그러나',
        romanization: 'geureona',
        meaning: 'However',
        formality: 'Formal / Written',
        usageNote: 'More formal written equivalent of 하지만.',
        examples: [
          {
            ko: '기술은 빠르게 발전했다. 그러나 세대 간 격차는 여전히 존재한다.',
            en: 'Technology developed rapidly. However, the generation gap still exists.',
          },
        ],
      },
      {
        word: '그럼에도 불구하고',
        romanization: 'geureomedo bulguhago',
        meaning: 'Nevertheless, in spite of that',
        formality: 'Formal / Academic',
        usageNote: 'High-scoring TOPIK II transition showing strong concession.',
        examples: [
          {
            ko: '초기 비용이 높다. 그럼에도 불구하고 장기적인 가치는 매우 크다.',
            en: 'Initial costs are high. Nevertheless, the long-term value is very large.',
          },
        ],
      },
    ],
  },
  {
    id: 'wg-summary',
    title: 'Summary & Conclusion',
    subtitle: 'Wrap-Up Phrases (결론적으로, 요약하자면, 즉)',
    description:
      'Signals the final synthesis of an argument or clarifies a complex point into plain terms.',
    formula: '[Supporting Points] + 결론적으로 / 요약하자면 + [Core Takeaway]',
    usageRules: [
      'Place 결론적으로 at the start of your final paragraph.',
      'Use 즉 ("that is / namely") mid-paragraph to restate a technical concept more clearly.',
    ],
    expressions: [
      {
        word: '요약하자면',
        romanization: 'yoyakhajamyeon',
        meaning: 'To summarize, in short',
        formality: 'Formal / Essay',
        usageNote: 'Condenses multiple preceding ideas into one sentence.',
        examples: [
          {
            ko: '요약하자면, 꾸준한 독서는 평생 학습의 가장 효과적인 도구이다.',
            en: 'To summarize, consistent reading is the most effective tool for lifelong learning.',
          },
        ],
      },
      {
        word: '결론적으로',
        romanization: 'gyeollonjeogeuro',
        meaning: 'In conclusion',
        formality: 'Formal / Academic',
        usageNote: 'Opens the concluding paragraph cleanly.',
        examples: [
          {
            ko: '결론적으로 개인의 노력과 사회적 지원이 함께 이루어져야 한다.',
            en: 'In conclusion, individual effort and social support must go hand in hand.',
          },
        ],
      },
      {
        word: '즉',
        romanization: 'jeuk',
        meaning: 'That is to say, namely',
        formality: 'Formal / Written',
        usageNote: 'Clarifies or defines the preceding phrase immediately.',
        examples: [
          {
            ko: '진정한 배움, 즉 스스로 질문하고 탐구하는 자세가 중요하다.',
            en: 'True learning—that is, an attitude of questioning and exploring—is important.',
          },
        ],
      },
    ],
  },
];
