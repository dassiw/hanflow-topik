import type { MockExam } from '../types';

export const MOCK_EXAMS: MockExam[] = [
  {
    id: 'topik-35-i',
    title: '제35회 한국어능력시험',
    subtitle: '35th TOPIK I · Reading Comprehension',
    level: 'TOPIK I',
    section: 'Reading (읽기)',
    durationMinutes: 15,
    featured: true,
    questions: [
      {
        id: 't35-i-q1',
        number: 1,
        typeLabel: 'Grammar · Fill in the Blank',
        prompt: '저는 매일 아침 공원에서 (     ).',
        options: ['먹습니다', '운동합니다', '공부합니다', '읽습니다'],
        correctIndex: 1,
        explanation: {
          translationPrompt: 'Every morning, I (     ) at the park.',
          translationOptions: ['eat', 'exercise', 'study', 'read'],
          words: [
            { word: '매일', romanization: 'maeil', pos: 'adverb', meaning: 'every day' },
            { word: '아침', romanization: 'achim', pos: 'noun', meaning: 'morning' },
            { word: '공원', romanization: 'gongwon', pos: 'noun', meaning: 'park' },
            { word: '운동하다', romanization: 'undonghada', pos: 'verb', meaning: 'to exercise' },
          ],
          grammar: [
            {
              pattern: '-에서',
              title: 'Location of Action Particle',
              explanation: 'Attached to a place noun to mark where an action takes place.',
              example: '도서관에서 책을 읽어요.',
              exampleTranslation: 'I read a book at the library.',
            },
            {
              pattern: '-ㅂ니다 / -습니다',
              title: 'Formal Polite Ending',
              explanation: 'Used in formal statements and standard TOPIK I sentences.',
              example: '아침에 일찍 일어납니다.',
              exampleTranslation: 'I wake up early in the morning.',
            },
          ],
          summary:
            'The sentence describes a daily morning routine happening at a park (공원). Among the four verbs, exercising (운동합니다) is the most natural and contextually logical action to do in a park every morning.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: false,
              reason: '"먹습니다" means "eat", which lacks a food object and does not fit a typical morning park routine.',
            },
            {
              optionIndex: 1,
              isCorrect: true,
              reason: '"운동합니다" means "exercise", which naturally pairs with "매일 아침 공원에서" (at the park every morning).',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"공부합니다" means "study", which typically occurs at a library or desk rather than a park.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"읽습니다" means "read", which normally requires an object like 책 (book) or 신문 (newspaper).',
            },
          ],
        },
      },
      {
        id: 't35-i-q2',
        number: 2,
        typeLabel: 'Vocabulary · Sentence Completion',
        prompt: '오늘은 날씨가 (     ) 집에 있고 싶습니다.',
        options: ['좋아서', '추워서', '시원해서', '따뜻해서'],
        correctIndex: 1,
        explanation: {
          translationPrompt: 'Because the weather is (     ) today, I want to stay at home.',
          translationOptions: [
            'because it is nice',
            'because it is cold',
            'because it is cool/refreshing',
            'because it is warm',
          ],
          words: [
            { word: '날씨', romanization: 'nalssi', pos: 'noun', meaning: 'weather' },
            { word: '춥다', romanization: 'chupda', pos: 'adjective', meaning: 'to be cold' },
            { word: '집', romanization: 'jip', pos: 'noun', meaning: 'home, house' },
            { word: '-고 싶다', romanization: '-go sipda', pos: 'expression', meaning: 'want to (do)' },
          ],
          grammar: [
            {
              pattern: '-아/어서',
              title: 'Cause and Reason Connector',
              explanation: 'Links a cause in the first clause to a natural result in the second clause. Irregular ㅂ adjectives like 춥다 change ㅂ to 우 → 추워서.',
              example: '비가 와서 우산을 썼어요.',
              exampleTranslation: 'Because it rained, I used an umbrella.',
            },
          ],
          summary:
            'The second clause expresses a desire to stay indoors ("집에 있고 싶습니다"). Therefore, the weather condition must give a reason not to go outside—being cold ("추워서") fits best.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: false,
              reason: '"좋아서" (because it is nice) usually leads to going outside, not staying indoors.',
            },
            {
              optionIndex: 1,
              isCorrect: true,
              reason: '"추워서" (because it is cold) logically explains why someone prefers to stay at home.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"시원해서" (because it is pleasantly cool) suggests pleasant weather for outdoor activities.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"따뜻해서" (because it is warm) also encourages going out rather than staying inside.',
            },
          ],
        },
      },
      {
        id: 't35-i-q3',
        number: 3,
        typeLabel: 'Topic · Sign & Notice',
        prompt: '무엇에 대한 이야기입니까? <보기>를 보고 알맞은 것을 고르십시오.',
        passage: '토요일과 일요일에는 문을 열지 않습니다.\n월요일부터 금요일까지 오전 9시에 엽니다.',
        options: ['쉬는 날', '가는 길', '만나는 곳', '사는 물건'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'What is this passage about? Look at the box and choose the correct answer.',
          translationPassage:
            'We do not open on Saturdays and Sundays.\nFrom Monday to Friday, we open at 9:00 AM.',
          translationOptions: ['Days off / closed days', 'Directions to go', 'Meeting place', 'Items to buy'],
          words: [
            { word: '문을 열다', romanization: 'muneul yeolda', pos: 'expression', meaning: 'to open (for business)' },
            { word: '토요일', romanization: 'toyoil', pos: 'noun', meaning: 'Saturday' },
            { word: '일요일', romanization: 'iryoil', pos: 'noun', meaning: 'Sunday' },
            { word: '쉬는 날', romanization: 'swineun nal', pos: 'noun', meaning: 'day off, holiday' },
          ],
          grammar: [
            {
              pattern: '-지 않다',
              title: 'Negation Pattern',
              explanation: 'Attached to verb or adjective stems to negate an action or state.',
              example: '주말에는 일하지 않습니다.',
              exampleTranslation: 'I do not work on weekends.',
            },
          ],
          summary:
            'The notice states which days the place does not open (weekends) and its weekday opening hours. This directly refers to business days off and operating schedule ("쉬는 날").',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"쉬는 날" (closed days / days off) matches the statement about not opening on Saturday and Sunday.',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"가는 길" (way to get there) would mention directions, subway stations, or distances.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"만나는 곳" (meeting place) refers to an appointment location, which is not mentioned.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"사는 물건" (items for purchase) does not appear anywhere in the notice.',
            },
          ],
        },
      },
      {
        id: 't35-i-q4',
        number: 4,
        typeLabel: 'Grammar · Particle Contrast',
        prompt: '내일 친구(     ) 영화를 보러 갈 겁니다.',
        options: ['에', '와', '을', '에서'],
        correctIndex: 1,
        explanation: {
          translationPrompt: 'Tomorrow, I am going to see a movie (     ) my friend.',
          translationOptions: ['at/to', 'with', 'object marker', 'from/at'],
          words: [
            { word: '내일', romanization: 'naeil', pos: 'noun', meaning: 'tomorrow' },
            { word: '친구', romanization: 'chingu', pos: 'noun', meaning: 'friend' },
            { word: '영화', romanization: 'yeonghwa', pos: 'noun', meaning: 'movie' },
            { word: '보다', romanization: 'boda', pos: 'verb', meaning: 'to watch, see' },
          ],
          grammar: [
            {
              pattern: '-와/과',
              title: 'Accompaniment Particle ("with")',
              explanation: 'Use -와 after a vowel (친구와) and -과 after a consonant (선생님과) to mean "with someone".',
              example: '동생과 같이 밥을 먹었어요.',
              exampleTranslation: 'I ate a meal together with my younger sibling.',
            },
            {
              pattern: '-(으)러 가다',
              title: 'Purpose of Movement',
              explanation: 'Expresses going somewhere in order to perform an action.',
              example: '커피를 마시러 카페에 갑니다.',
              exampleTranslation: 'I am going to a cafe to drink coffee.',
            },
          ],
          summary:
            'The noun before the blank is a person ("친구"), and the rest of the sentence describes going to watch a movie. To express doing something together with a person, attach "-와" after a vowel-ending noun.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: false,
              reason: '"에" marks a destination or time, not a person you go with.',
            },
            {
              optionIndex: 1,
              isCorrect: true,
              reason: '"와" means "with" and attaches correctly after 친구, which ends in a vowel (ㅜ).',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"을" is an object marker used after consonants; 친구 is not the object of watching here.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"에서" indicates a location where an action happens, not a companion.',
            },
          ],
        },
      },
      {
        id: 't35-i-q5',
        number: 5,
        typeLabel: 'Vocabulary · Opposite / Context',
        prompt: '방이 너무 어둡습니다. 불을 (     ).',
        options: ['끄십시오', '켜십시오', '닫으십시오', '내리십시오'],
        correctIndex: 1,
        explanation: {
          translationPrompt: 'The room is too dark. Please (     ) the light.',
          translationOptions: ['turn off', 'turn on', 'close', 'lower / get off'],
          words: [
            { word: '방', romanization: 'bang', pos: 'noun', meaning: 'room' },
            { word: '어둡다', romanization: 'eodupda', pos: 'adjective', meaning: 'to be dark' },
            { word: '불', romanization: 'bul', pos: 'noun', meaning: 'light, fire' },
            { word: '켜다', romanization: 'kyeoda', pos: 'verb', meaning: 'to turn on' },
          ],
          grammar: [
            {
              pattern: '-(으)십시오',
              title: 'Formal Polite Imperative',
              explanation: 'Used to make polite requests or instructions ("Please do...").',
              example: '여기에 이름을 쓰십시오.',
              exampleTranslation: 'Please write your name here.',
            },
          ],
          summary:
            'Because the room is described as too dark ("어둡습니다"), the appropriate action with "불" (light) is turning it on ("켜십시오").',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: false,
              reason: '"끄십시오" means "turn off", which would make a dark room even darker.',
            },
            {
              optionIndex: 1,
              isCorrect: true,
              reason: '"켜십시오" means "please turn on", which directly solves the problem of the room being dark.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"닫으십시오" means "close" (used for doors or windows, not lights).',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"내리십시오" means "get off" (a vehicle) or "lower" (curtains/blinds).',
            },
          ],
        },
      },
      {
        id: 't35-i-q6',
        number: 6,
        typeLabel: 'Reading · Practical Notice',
        prompt: '다음 안내문의 내용과 같은 것을 고르십시오.',
        passage: '한국어 말하기 대회\n일시: 5월 18일 오후 2시\n장소: 학생회관 3층 대강당\n신청: 5월 10일까지 홈페이지에서 신청',
        options: [
          '대회는 오전에 시작합니다.',
          '학생회관 1층에서 대회를 합니다.',
          '신청은 5월 18일까지 할 수 있습니다.',
          '인터넷 홈페이지에서 신청해야 합니다.',
        ],
        correctIndex: 3,
        explanation: {
          translationPrompt: 'Choose the statement that matches the contents of the following notice.',
          translationPassage:
            'Korean Speaking Contest\nDate & Time: May 18, 2:00 PM\nLocation: Student Union Building, 3rd Floor Main Auditorium\nRegistration: Apply on the website by May 10',
          translationOptions: [
            'The contest starts in the morning.',
            'The contest is held on the 1st floor of the Student Union Building.',
            'You can register until May 18.',
            'You must apply on the internet website.',
          ],
          words: [
            { word: '대회', romanization: 'daehoe', pos: 'noun', meaning: 'contest, competition' },
            { word: '일시', romanization: 'ilsi', pos: 'noun', meaning: 'date and time' },
            { word: '장소', romanization: 'jangso', pos: 'noun', meaning: 'location, venue' },
            { word: '신청하다', romanization: 'sincheonghada', pos: 'verb', meaning: 'to apply, register' },
          ],
          grammar: [
            {
              pattern: '-까지',
              title: 'Deadline Particle ("by / until")',
              explanation: 'Indicates the time limit or deadline by which an action must happen.',
              example: '금요일까지 숙제를 내세요.',
              exampleTranslation: 'Please submit your homework by Friday.',
            },
          ],
          summary:
            'Checking each detail against the flyer: the time is 2 PM (오후), the floor is 3rd floor (3층), and the registration deadline is May 10 (5월 10일). Only option 4 accurately states that registration is done on the website.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: false,
              reason: 'The notice specifies "오후 2시" (2:00 PM), not morning (오전).',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: 'The venue is on the 3rd floor ("3층"), not the 1st floor ("1층").',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: 'May 18 is the contest date; the registration deadline is May 10 ("5월 10일까지").',
            },
            {
              optionIndex: 3,
              isCorrect: true,
              reason: '"홈페이지에서 신청" directly matches applying via the internet website.',
            },
          ],
        },
      },
      {
        id: 't35-i-q7',
        number: 7,
        typeLabel: 'Reading · Passage Comprehension',
        prompt: '윗글의 내용과 같은 것을 고르십시오.',
        passage: '저는 주말마다 요리하는 것을 좋아합니다. 평일에는 회사가 바빠서 요리를 자주 못 하지만 토요일에는 시장에서 재료를 사서 직접 음식을 만듭니다. 가족들이 제가 만든 음식을 맛있게 먹을 때 가장 기쁩니다.',
        options: [
          '이 사람은 평일에도 매일 요리합니다.',
          '이 사람은 백화점에서 요리 재료를 삽니다.',
          '이 사람은 가족과 함께 음식을 먹습니다.',
          '이 사람은 요리하는 것을 좋아하지 않습니다.',
        ],
        correctIndex: 2,
        explanation: {
          translationPrompt: 'Choose the option that matches the content of the passage above.',
          translationPassage:
            'I like cooking every weekend. On weekdays I am busy at the company so I cannot cook often, but on Saturdays I buy ingredients at the market and make food myself. I am happiest when my family deliciously eats the food I made.',
          translationOptions: [
            'This person cooks every day even on weekdays.',
            'This person buys cooking ingredients at a department store.',
            'This person eats food together with their family.',
            'This person does not like cooking.',
          ],
          words: [
            { word: '평일', romanization: 'pyeongil', pos: 'noun', meaning: 'weekday' },
            { word: '재료', romanization: 'jaeryo', pos: 'noun', meaning: 'ingredients' },
            { word: '직접', romanization: 'jikjeop', pos: 'adverb', meaning: 'in person, oneself' },
            { word: '기쁘다', romanization: 'gippeuda', pos: 'adjective', meaning: 'to be happy, glad' },
          ],
          grammar: [
            {
              pattern: '-(으)ㄹ 때',
              title: 'Time Clause ("when...")',
              explanation: 'Marks the moment or situation when something happens.',
              example: '시간이 있을 때 영화를 봐요.',
              exampleTranslation: 'When I have time, I watch movies.',
            },
          ],
          summary:
            'The writer cooks on weekends, buys ingredients at the market (시장), and feels happiest watching family members enjoy the food. Only option 3 aligns with the passage.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: false,
              reason: 'The text states they cannot cook often on weekdays ("평일에는 ... 자주 못 하지만").',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: 'They buy ingredients at a market ("시장에서"), not a department store.',
            },
            {
              optionIndex: 2,
              isCorrect: true,
              reason: 'The passage mentions family eating the food the writer prepared ("가족들이 제가 만든 음식을 맛있게 먹을 때").',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: 'The very first sentence says they like cooking every weekend ("요리하는 것을 좋아합니다").',
            },
          ],
        },
      },
      {
        id: 't35-i-q8',
        number: 8,
        typeLabel: 'Grammar · Tense & Time Marker',
        prompt: '작년에 한국에 (     ) 지금 한국 회사에서 일합니다.',
        options: ['와서', '오면', '오지만', '오려고'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'Having come to Korea last year, I now work at a Korean company.',
          translationOptions: [
            'came and (so)',
            'if (I) come',
            'come, but',
            'in order to come',
          ],
          words: [
            { word: '작년', romanization: 'jangnyeon', pos: 'noun', meaning: 'last year' },
            { word: '한국', romanization: 'hanguk', pos: 'noun', meaning: 'Korea' },
            { word: '지금', romanization: 'jigeum', pos: 'adverb', meaning: 'now' },
            { word: '일하다', romanization: 'ilhada', pos: 'verb', meaning: 'to work' },
          ],
          grammar: [
            {
              pattern: '-아/어서 (Sequential)',
              title: 'Sequential Action ("did X and then Y")',
              explanation: 'When linking two related sequential actions, the first action remains in the state resulting from it (came to Korea and now works here). Tense is marked only on the final verb.',
              example: '친구 집에 가서 숙제를 했어요.',
              exampleTranslation: 'I went to my friend’s house and did homework.',
            },
          ],
          summary:
            'The speaker came to Korea last year and, as a continuing sequence, now works at a Korean company. "-아/어서" connects sequential events where the second action happens in the place/state of the first.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"와서" connects coming to Korea last year to the resulting present state of working at a Korean company.',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"오면" means "if/when coming" in the future, which contradicts "작년에" (last year).',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"오지만" implies contrast ("came, but..."), which does not fit working in Korea now.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"오려고" means "intending to come", which clashes with past time marker 작년에.',
            },
          ],
        },
      },
      {
        id: 't35-i-q9',
        number: 9,
        typeLabel: 'Reading · Main Idea',
        prompt: '이 글의 중심 생각을 고르십시오.',
        passage: '요즘 스마트폰을 너무 오래 보는 사람들이 많습니다. 스마트폰을 밤늦게까지 보면 눈이 아프고 잠도 잘 못 잡니다. 그래서 자기 전 한 시간 동안은 스마트폰을 보지 않는 것이 좋습니다.',
        options: [
          '밤에는 눈이 아파서 스마트폰이 필요합니다.',
          '잠을 잘 자기 위해 자기 전에 스마트폰을 보지 말아야 합니다.',
          '스마트폰은 밤보다 낮에 더 재미있습니다.',
          '요즘 사람들은 하루에 한 시간만 스마트폰을 봅니다.',
        ],
        correctIndex: 1,
        explanation: {
          translationPrompt: 'Choose the central idea of this passage.',
          translationPassage:
            'These days, many people look at their smartphones for too long. If you look at a smartphone late at night, your eyes hurt and you cannot sleep well. Therefore, it is good not to look at your smartphone for one hour before sleeping.',
          translationOptions: [
            'At night, you need a smartphone because your eyes hurt.',
            'To sleep well, you should avoid looking at your smartphone before bed.',
            'Smartphones are more fun during the day than at night.',
            'People these days only look at smartphones for one hour a day.',
          ],
          words: [
            { word: '중심 생각', romanization: 'jungsim saenggak', pos: 'noun', meaning: 'central idea, main point' },
            { word: '오래', romanization: 'orae', pos: 'adverb', meaning: 'for a long time' },
            { word: '잠을 자다', romanization: 'jameul jada', pos: 'expression', meaning: 'to sleep' },
            { word: '자기 전', romanization: 'jagi jeon', pos: 'noun', meaning: 'before sleeping' },
          ],
          grammar: [
            {
              pattern: '-지 않는 것이 좋다',
              title: 'Recommendation ("It is good not to...")',
              explanation: 'Used to gently advise against doing something.',
              example: '밤에 커피를 마시지 않는 것이 좋아요.',
              exampleTranslation: 'It is better not to drink coffee at night.',
            },
          ],
          summary:
            'The final sentence starting with "그래서" (therefore) gives the author’s core advice: avoid using your smartphone for one hour before sleeping so you can protect your eyes and sleep well.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: false,
              reason: 'Looking at a smartphone causes eye pain; it does not solve eye pain.',
            },
            {
              optionIndex: 1,
              isCorrect: true,
              reason: 'Directly paraphrases the passage’s recommendation to stop using smartphones before bed for better sleep.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: 'The passage never compares daytime vs. nighttime entertainment.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: 'One hour refers to the screen-free period before sleep, not total daily usage.',
            },
          ],
        },
      },
      {
        id: 't35-i-q10',
        number: 10,
        typeLabel: 'Reading · Blank in Paragraph',
        prompt: '다음 글을 읽고 (     )에 들어갈 알맞은 말을 고르십시오.',
        passage: '저는 어렸을 때부터 그림 그리기를 좋아했습니다. (     ) 지금은 대학교에서 미술을 전공하고 있습니다.',
        options: ['그러나', '그래서', '그런데', '하지만'],
        correctIndex: 1,
        explanation: {
          translationPrompt: 'Read the passage and choose the appropriate word to fill in the blank.',
          translationPassage:
            'I have liked drawing pictures since I was young. (     ) Now I am majoring in fine arts at university.',
          translationOptions: ['However', 'Therefore / So', 'By the way', 'But'],
          words: [
            { word: '어렸을 때', romanization: 'eoryeosseul ttae', pos: 'expression', meaning: 'when (one) was young' },
            { word: '그림 그리기', romanization: 'geurim geurigi', pos: 'noun', meaning: 'drawing pictures' },
            { word: '미술', romanization: 'misul', pos: 'noun', meaning: 'fine arts' },
            { word: '전공하다', romanization: 'jeongonghada', pos: 'verb', meaning: 'to major in' },
          ],
          grammar: [
            {
              pattern: '그래서',
              title: 'Causal Conjunctive Adverb',
              explanation: 'Connects an earlier reason or background fact to a logical outcome in the next sentence.',
              example: '한국 음식을 좋아해요. 그래서 한국에 왔어요.',
              exampleTranslation: 'I like Korean food. So I came to Korea.',
            },
          ],
          summary:
            'Liking drawing from a young age naturally led to majoring in art at university. Cause-to-result connection requires "그래서" (so / therefore).',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: false,
              reason: '"그러나" (however) introduces contrast, which contradicts the consistent interest in art.',
            },
            {
              optionIndex: 1,
              isCorrect: true,
              reason: '"그래서" (so/therefore) shows the natural progression from childhood passion to university major.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"그런데" shifts topics or introduces mild contrast.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"하지만" (but) signals an opposing statement, which does not apply here.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'topik-35-ii',
    title: '제35회 한국어능력시험',
    subtitle: '35th TOPIK II · Intermediate–Advanced Reading',
    level: 'TOPIK II',
    section: 'Reading (읽기)',
    durationMinutes: 20,
    featured: true,
    questions: [
      {
        id: 't35-ii-q1',
        number: 1,
        typeLabel: 'Grammar · State Continuation',
        prompt: '피곤해서 불을 (     ) 그냥 잠이 들어 버렸다.',
        options: ['켠 채로', '끄면서', '켜기 위해', '꺼서'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'Because I was tired, I fell asleep just as I was, (     ) the light.',
          translationOptions: [
            'with the light left on',
            'while turning off',
            'in order to turn on',
            'because I turned off',
          ],
          words: [
            { word: '피곤하다', romanization: 'pigonhada', pos: 'adjective', meaning: 'to be tired' },
            { word: '불을 켜다', romanization: 'bureul kyeoda', pos: 'expression', meaning: 'to turn on the light' },
            { word: '그냥', romanization: 'geunyang', pos: 'adverb', meaning: 'just as is, simply' },
            { word: '잠이 들다', romanization: 'jami deulda', pos: 'expression', meaning: 'to fall asleep' },
          ],
          grammar: [
            {
              pattern: '-(으)ㄴ 채(로)',
              title: 'Maintaining an Existing State',
              explanation: 'Attaches to action verbs to indicate that a second action happens while the state resulting from the first action remains unchanged (e.g., sleeping with the light still on).',
              example: '안경을 쓴 채로 세수를 했어요.',
              exampleTranslation: 'I washed my face with my glasses still on.',
            },
            {
              pattern: '-아/어 버리다',
              title: 'Completion / Unintended Result',
              explanation: 'Shows an action was completed completely or accidentally/unintentionally.',
              example: '지갑을 잃어버렸어요.',
              exampleTranslation: 'I lost my wallet.',
            },
          ],
          summary:
            'The adverb "그냥" (just like that) and "잠이 들어 버렸다" (ended up falling asleep) point to falling asleep without changing the current state—leaving the light on ("켠 채로").',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"켠 채로" means "with (the light) left turned on", pairing naturally with "그냥 잠이 들어 버렸다".',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"끄면서" means falling asleep simultaneously while turning off the light, which is unnatural with "그냥".',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"켜기 위해" means "in order to turn on the light", which makes no sense before falling asleep.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"꺼서" (because I turned it off) would require a reason why turning it off caused sleep, not "그냥".',
            },
          ],
        },
      },
      {
        id: 't35-ii-q2',
        number: 2,
        typeLabel: 'Grammar · Negative Cause',
        prompt: '갑자기 비가 (     ) 야외 행사가 취소되었다.',
        options: ['오는 바람에', '오기 마련이라', '오는 반면에', '올 뿐만 아니라'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'Because it suddenly started raining, the outdoor event was canceled.',
          translationOptions: [
            'due to (rain) coming unexpectedly',
            'because it is bound to come',
            'on the other hand, while coming',
            'not only coming, but also',
          ],
          words: [
            { word: '갑자기', romanization: 'gapjagi', pos: 'adverb', meaning: 'suddenly' },
            { word: '야외 행사', romanization: 'yaoe haengsa', pos: 'noun', meaning: 'outdoor event' },
            { word: '취소되다', romanization: 'chwisodoeda', pos: 'verb', meaning: 'to be canceled' },
          ],
          grammar: [
            {
              pattern: '-는 바람에',
              title: 'Unexpected Negative Cause',
              explanation: 'Expresses that an unexpected or external event caused a negative or unplanned outcome.',
              example: '늦잠을 자는 바람에 기차를 놓쳤어요.',
              exampleTranslation: 'Because I overslept, I missed the train.',
            },
          ],
          summary:
            'Sudden rain ("갑자기 비가...") directly caused an undesirable outcome—the cancellation of an outdoor event ("취소되었다"). "-는 바람에" specifically expresses unexpected causes leading to negative outcomes.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"오는 바람에" accurately conveys an unexpected cause (sudden rain) resulting in a setback (event canceled).',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"-기 마련이다" means "bound to happen naturally", which contradicts "갑자기" (suddenly).',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"-는 반면에" indicates contrast between two subjects/aspects, not cause and effect.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"-(으)ㄹ 뿐만 아니라" means "not only A, but also B", which requires an additive second clause.',
            },
          ],
        },
      },
      {
        id: 't35-ii-q3',
        number: 3,
        typeLabel: 'Grammar · Addition & Emphasis',
        prompt: '이 도서관은 책이 (     ) 시설도 매우 깨끗하다.',
        options: ['많을 뿐만 아니라', '많은 탓에', '많더라도', '많았더라면'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'This library not only has many books, but its facilities are also very clean.',
          translationOptions: [
            'not only has many (books), but also',
            'due to having many',
            'even if there are many',
            'if there had been many',
          ],
          words: [
            { word: '도서관', romanization: 'doseogwan', pos: 'noun', meaning: 'library' },
            { word: '시설', romanization: 'siseol', pos: 'noun', meaning: 'facilities' },
            { word: '깨끗하다', romanization: 'kkaekkeuthada', pos: 'adjective', meaning: 'to be clean' },
          ],
          grammar: [
            {
              pattern: '-(으)ㄹ 뿐만 아니라',
              title: 'Not Only A, But Also B',
              explanation: 'Adds another positive or negative attribute using "-도" or "또한" in the following clause.',
              example: '그는 노래를 잘 부를 뿐만 아니라 춤도 잘 춘다.',
              exampleTranslation: 'He not only sings well, he also dances well.',
            },
          ],
          summary:
            'Look for the parallel additive marker "-도" in "시설도 매우 깨끗하다" (the facilities are ALSO very clean). That signals the "not only A, but also B" construction "-(으)ㄹ 뿐만 아니라".',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"많을 뿐만 아니라" pairs with "시설도" to list two positive qualities of the library.',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"-은 탓에" blames a negative outcome on something, which clashes with clean facilities.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"-더라도" means "even if", introducing a hypothetical concession that does not fit.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"-았더라면" is a past counterfactual ("if it had been"), contradicting the present fact.',
            },
          ],
        },
      },
      {
        id: 't35-ii-q4',
        number: 4,
        typeLabel: 'Writing · Ordering Expressions',
        prompt: '보고서를 작성할 때는 (     ) 자료를 충분히 조사한 후에 개요를 짜야 한다.',
        options: ['우선', '따라서', '반면에', '오히려'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'When writing a report, (     ) you must thoroughly research materials and then draft an outline.',
          translationOptions: ['first / first of all', 'therefore', 'on the other hand', 'rather / on the contrary'],
          words: [
            { word: '보고서', romanization: 'bogoseo', pos: 'noun', meaning: 'report' },
            { word: '작성하다', romanization: 'jakseonghada', pos: 'verb', meaning: 'to draft, write up' },
            { word: '조사하다', romanization: 'josahada', pos: 'verb', meaning: 'to research, investigate' },
            { word: '개요', romanization: 'gaeyo', pos: 'noun', meaning: 'outline' },
          ],
          grammar: [
            {
              pattern: '우선 / 먼저',
              title: 'Ordering Expressions',
              explanation: 'Used at the start of a process or step-by-step explanation to signal the very first priority action before subsequent steps (-한 후에).',
              example: '우선 문제의 원인을 파악해야 한다.',
              exampleTranslation: 'First of all, we must identify the cause of the problem.',
            },
          ],
          summary:
            'The phrase "-한 후에" (after doing X, do Y) sets up a chronological sequence. "우선" (first / above all) introduces the initial step of researching materials before making an outline.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"우선" means "first of all", setting up the sequence leading into "조사한 후에" (after researching).',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"따라서" means "therefore", linking a preceding reason to a conclusion rather than marking step one.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"반면에" signals contrast, which does not fit a procedural instruction.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"오히려" means "on the contrary", used when reversing expectations.',
            },
          ],
        },
      },
      {
        id: 't35-ii-q5',
        number: 5,
        typeLabel: 'Vocabulary · Synonym Replacement',
        prompt: '밑줄 친 부분과 의미가 가장 비슷한 것을 고르십시오.\n\n새로운 정책이 시행되면서 시민들의 불편이 크게 <u>줄어들었다</u>.',
        options: ['감소했다', '증가했다', '유지되었다', '발생했다'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'Choose the word closest in meaning to the underlined part.\n\nAs the new policy was implemented, citizens’ inconvenience greatly decreased.',
          translationOptions: ['decreased (감소했다)', 'increased (증가했다)', 'was maintained (유지되었다)', 'occurred (발생했다)'],
          words: [
            { word: '정책', romanization: 'jeongchaek', pos: 'noun', meaning: 'policy' },
            { word: '시행되다', romanization: 'sihaengdoeda', pos: 'verb', meaning: 'to be implemented' },
            { word: '불편', romanization: 'bulpyeon', pos: 'noun', meaning: 'inconvenience' },
            { word: '줄어들다', romanization: 'jureodeulda', pos: 'verb', meaning: 'to shrink, decrease' },
          ],
          grammar: [
            {
              pattern: '-(으)면서',
              title: 'Simultaneous Progression',
              explanation: 'Shows that as one event or policy progresses, another change occurs alongside it.',
              example: '경제가 발전하면서 생활 수준이 높아졌다.',
              exampleTranslation: 'As the economy developed, living standards rose.',
            },
          ],
          summary:
            '"줄어들다" is a native Korean verb meaning "to decrease / shrink". Its direct Sino-Korean equivalent frequently tested in TOPIK II is "감소하다".',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"감소했다" (decreased) is the exact Sino-Korean synonym for "줄어들었다".',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"증가했다" means "increased", which is the antonym.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"유지되었다" means "was maintained / remained unchanged".',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"발생했다" means "occurred / broke out".',
            },
          ],
        },
      },
      {
        id: 't35-ii-q6',
        number: 6,
        typeLabel: 'Reading · Newspaper Headline',
        prompt: '다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.\n\n[ 전통 시장 살리기, 젊은 층 발길 이어져 ]',
        options: [
          '전통 시장 활성화 노력으로 젊은 손님들이 계속 찾아오고 있다.',
          '전통 시장이 문을 닫아 젊은 사람들이 다른 곳으로 가고 있다.',
          '젊은 층이 전통 시장을 떠난 후 매출이 크게 떨어졌다.',
          '백화점이 전통 시장을 대신해 인기를 얻고 있다.',
        ],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'Choose the best explanation of the following newspaper headline.\n\n[ Reviving Traditional Markets, Young Generation’s Footsteps Continue ]',
          translationOptions: [
            'Due to efforts to revitalize traditional markets, young customers continue to visit.',
            'Traditional markets closed, so young people are going elsewhere.',
            'After young people left traditional markets, sales dropped sharply.',
            'Department stores are gaining popularity instead of traditional markets.',
          ],
          words: [
            { word: '전통 시장', romanization: 'jeontong sijang', pos: 'noun', meaning: 'traditional market' },
            { word: '살리기', romanization: 'salligi', pos: 'noun', meaning: 'reviving, revitalizing' },
            { word: '발길이 이어지다', romanization: 'balgiri ieojida', pos: 'expression', meaning: 'visitors keep coming' },
            { word: '활성화', romanization: 'hwalseonghwa', pos: 'noun', meaning: 'revitalization' },
          ],
          grammar: [
            {
              pattern: '-기 (Nominalization)',
              title: 'Action Noun Form',
              explanation: 'Turns a verb like 살리다 (to revive) into a noun phrase ("reviving") common in headlines and campaigns.',
              example: '환경 보호하기 운동',
              exampleTranslation: 'Environmental protection campaign',
            },
          ],
          summary:
            'In TOPIK II headline questions, "발길이 이어지다" is a key idiom meaning "people keep visiting". Combined with "전통 시장 살리기" (revitalizing traditional markets), it means efforts to revive markets are bringing in steady young visitors.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: 'Accurately unpacks "살리기" as revitalization efforts and "발길이 이어져" as continued visits by young customers.',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: 'The headline describes revival and visits, not closures.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: 'Opposite meaning: young visitors are arriving ("이어져"), not leaving.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: 'Department stores are not mentioned anywhere in the headline.',
            },
          ],
        },
      },
      {
        id: 't35-ii-q7',
        number: 7,
        typeLabel: 'Grammar · Contrastive Comparison',
        prompt: '온라인 쇼핑은 시간과 장소에 구애받지 않는 (     ) 직접 물건을 만져 볼 수 없다는 단점이 있다.',
        options: ['반면에', '바람에', '덕분에', '까닭에'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'Online shopping is not restricted by time or place, (     ) it has the disadvantage of not being able to touch items directly.',
          translationOptions: [
            'on the other hand / whereas',
            'because of (unexpectedly)',
            'thanks to',
            'for the reason that',
          ],
          words: [
            { word: '구애받다', romanization: 'guaebatda', pos: 'verb', meaning: 'to be restricted/bound by' },
            { word: '직접', romanization: 'jikjeop', pos: 'adverb', meaning: 'directly, in person' },
            { word: '단점', romanization: 'danjeom', pos: 'noun', meaning: 'disadvantage, drawback' },
          ],
          grammar: [
            {
              pattern: '-(으)ㄴ/는 반면에',
              title: 'Contrasting Two Aspects',
              explanation: 'Highlights an opposing quality (e.g., an advantage vs. a disadvantage) of the same or compared subjects.',
              example: '이 집은 교통이 편리한 반면에 월세가 비싸다.',
              exampleTranslation: 'This house has convenient transit, whereas the monthly rent is expensive.',
            },
          ],
          summary:
            'The first clause presents an advantage of online shopping (no time/place restrictions), while the second presents a disadvantage ("단점이 있다"). "-는 반면에" contrasts pros and cons cleanly.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"반면에" contrasts the convenience of online shopping with its drawback of not touching items.',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"바람에" expresses an unexpected cause, not a pros-and-cons contrast.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"덕분에" means "thanks to", used before a positive result.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"까닭에" means "because", which does not logically link an advantage to a disadvantage.',
            },
          ],
        },
      },
      {
        id: 't35-ii-q8',
        number: 8,
        typeLabel: 'Reading · Author’s Attitude',
        prompt: '다음 글을 읽고 글쓴이의 생각으로 가장 알맞은 것을 고르십시오.',
        passage: '실패를 두려워하면 새로운 도전을 하기 어렵다. 누구나 처음부터 완벽할 수는 없으며, 시행착오를 겪으면서 조금씩 성장하게 된다. 중요한 것은 실패하지 않는 것이 아니라 실패에서 무엇을 배우느냐이다.',
        options: [
          '처음부터 실수 없이 완벽하게 해내는 것이 가장 중요하다.',
          '실패는 성장의 과정이므로 그 안에서 배움을 얻어야 한다.',
          '어려운 도전보다는 안전한 길을 선택하는 편이 낫다.',
          '시행착오가 반복되면 도전을 즉시 멈춰야 한다.',
        ],
        correctIndex: 1,
        explanation: {
          translationPrompt: 'Read the passage and choose the statement that best reflects the writer’s opinion.',
          translationPassage:
            'If you fear failure, it is hard to take on new challenges. Nobody can be perfect from the start, and one grows little by little while going through trial and error. What matters is not avoiding failure, but what you learn from failure.',
          translationOptions: [
            'Achieving perfection without mistakes from the start is most important.',
            'Since failure is a process of growth, we should gain lessons from it.',
            'Choosing a safe path is better than taking on difficult challenges.',
            'If trial and error repeats, you should immediately stop challenging yourself.',
          ],
          words: [
            { word: '실패', romanization: 'silpae', pos: 'noun', meaning: 'failure' },
            { word: '도전', romanization: 'dojeon', pos: 'noun', meaning: 'challenge' },
            { word: '시행착오', romanization: 'sihaengchago', pos: 'noun', meaning: 'trial and error' },
            { word: '성장하다', romanization: 'seongjanghada', pos: 'verb', meaning: 'to grow, mature' },
          ],
          grammar: [
            {
              pattern: '-는 것이 아니라',
              title: 'Not A, Rather B',
              explanation: 'Explicitly rejects one premise (A) to emphasize the true point (B).',
              example: '말이 아니라 행동으로 보여 주세요.',
              exampleTranslation: 'Show it not through words, but through actions.',
            },
          ],
          summary:
            'The writer emphasizes via "-는 것이 아니라" that trial and error drives growth, and learning from failure matters more than avoiding failure altogether.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: false,
              reason: 'Directly contradicts "누구나 처음부터 완벽할 수는 없으며" (nobody can be perfect from the start).',
            },
            {
              optionIndex: 1,
              isCorrect: true,
              reason: 'Synthesizes both core points: growing through trial and error and learning from failure.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: 'The text encourages new challenges rather than playing it safe out of fear.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: 'The passage values trial and error as growth, not a sign to quit.',
            },
          ],
        },
      },
      {
        id: 't35-ii-q9',
        number: 9,
        typeLabel: 'Grammar · Inevitable Outcome',
        prompt: '아무리 맛있는 음식이라도 매일 똑같은 것만 먹으면 (     ).',
        options: ['질리기 마련이다', '질릴 뻔했다', '질린 채로 있다', '질리는 셈이다'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'No matter how delicious a food is, if you eat only the same thing every day, (     ).',
          translationOptions: [
            'you are bound to get tired of it',
            'you almost got tired of it',
            'you remain tired of it',
            'it amounts to getting tired of it',
          ],
          words: [
            { word: '아무리 -아/어도', romanization: 'amuri -ado', pos: 'expression', meaning: 'no matter how...' },
            { word: '똑같다', romanization: 'ttokgatda', pos: 'adjective', meaning: 'to be identical' },
            { word: '질리다', romanization: 'jillida', pos: 'verb', meaning: 'to get tired/sick of' },
          ],
          grammar: [
            {
              pattern: '-기 마련이다',
              title: 'Natural / Inevitable Tendency',
              explanation: 'States a general truth or natural outcome that inevitably happens under certain conditions ("is bound to").',
              example: '노력을 하면 좋은 결과를 얻기 마련이다.',
              exampleTranslation: 'If you put in effort, you are bound to get good results.',
            },
          ],
          summary:
            'The sentence states a universal human tendency: eating the exact same dish every day inevitably leads to getting tired of it ("질리기 마련이다").',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"질리기 마련이다" expresses a natural, expected truth ("bound to get tired of it").',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"-(으)ㄹ 뻔했다" refers to a specific past near-miss ("almost happened"), not a general rule.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"-ㄴ 채로 있다" describes maintaining a physical state, not an inevitable tendency.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"-는 셈이다" summarizes or equates one thing with another ("practically means").',
            },
          ],
        },
      },
      {
        id: 't35-ii-q10',
        number: 10,
        typeLabel: 'Reading · Sentence Insertion',
        prompt: '다음 글에서 <보기>의 문장이 들어가기에 가장 알맞은 곳을 고르십시오.',
        passage: '<보기> 또한 숲은 수많은 동물들의 소중한 보금자리가 되어 준다.\n\n( ㉠ ) 나무는 공기 중의 이산화탄소를 흡수하고 깨끗한 산소를 만들어 낸다. ( ㉡ ) 산림이 파괴되면 지구 온난화가 더욱 빨라진다. ( ㉢ ) 따라서 우리는 나무를 심고 숲을 보호하는 데 힘써야 한다. ( ㉣ )',
        options: ['㉠', '㉡', '㉢', '㉣'],
        correctIndex: 1,
        explanation: {
          translationPrompt: 'Choose the best place in the passage for the sentence in the <Box>.',
          translationPassage:
            '<Box> In addition, forests also serve as a precious home for countless animals.\n\n( ㉠ ) Trees absorb carbon dioxide in the air and produce clean oxygen. ( ㉡ ) If forests are destroyed, global warming accelerates even more. ( ㉢ ) Therefore, we must strive to plant trees and protect forests. ( ㉣ )',
          translationOptions: ['Position ㉠', 'Position ㉡', 'Position ㉢', 'Position ㉣'],
          words: [
            { word: '또한', romanization: 'ttohan', pos: 'adverb', meaning: 'also, in addition' },
            { word: '보금자리', romanization: 'bogeumjari', pos: 'noun', meaning: 'nest, habitat, home' },
            { word: '산림', romanization: 'sallim', pos: 'noun', meaning: 'forest, woodland' },
            { word: '온난화', romanization: 'onnanhwa', pos: 'noun', meaning: 'global warming' },
          ],
          grammar: [
            {
              pattern: '또한',
              title: 'Additive Discourse Marker',
              explanation: 'Introduces an additional supporting point of the same positive or descriptive category right after the first point.',
              example: '운동은 체력을 길러 준다. 또한 스트레스 해소에도 좋다.',
              exampleTranslation: 'Exercise builds stamina. Moreover, it is good for relieving stress.',
            },
          ],
          summary:
            'Look at the clue word "또한" (In addition) in <보기>: it adds a second benefit of forests/trees right after the first benefit (absorbing CO2 and producing oxygen at ㉠–㉡), before shifting to the consequence of destruction.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: false,
              reason: 'At ㉠, no previous benefit has been stated yet, so "또한" (in addition) cannot open the paragraph.',
            },
            {
              optionIndex: 1,
              isCorrect: true,
              reason: 'Right after explaining oxygen production, ㉡ naturally adds the second ecological benefit with "또한" before discussing deforestation.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: 'At ㉢, the previous sentence is about forest destruction, which breaks the link to "따라서" (therefore, protect forests).',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: 'At ㉣, the passage has already reached its conclusion ("따라서"), so adding another detail feels tacked on.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'topik-83-ii',
    title: '제83회 한국어능력시험',
    subtitle: '83rd TOPIK II · Grammar & Discourse Drill',
    level: 'TOPIK II',
    section: 'Grammar & Reading',
    durationMinutes: 12,
    questions: [
      {
        id: 't83-ii-q1',
        number: 1,
        typeLabel: 'Grammar · Near Miss',
        prompt: '아침에 알람 소리를 못 들어서 회사에 (     ).',
        options: ['지각할 뻔했다', '지각하기 마련이다', '지각한 채로 있다', '지각할 뿐만 아니다'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'Because I could not hear my alarm in the morning, I (     ) late for work.',
          translationOptions: [
            'almost was',
            'am bound to be',
            'remained being',
            'not only am',
          ],
          words: [
            { word: '알람 소리', romanization: 'allam sori', pos: 'noun', meaning: 'alarm sound' },
            { word: '회사', romanization: 'hoesa', pos: 'noun', meaning: 'company, workplace' },
            { word: '지각하다', romanization: 'jigakhada', pos: 'verb', meaning: 'to be late' },
          ],
          grammar: [
            {
              pattern: '-(으)ㄹ 뻔하다',
              title: 'Near-Miss Expression ("almost did")',
              explanation: 'Always used in the past tense (-ㄹ 뻔했다) to describe an undesirable thing that very nearly happened, though it was avoided.',
              example: '계단에서 넘어질 뻔했어요.',
              exampleTranslation: 'I almost fell down the stairs.',
            },
          ],
          summary:
            'Missing the alarm created a close call for being late to work. "-(으)ㄹ 뻔했다" captures that something almost happened without actually occurring.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"지각할 뻔했다" means "I almost was late", matching a past alarm mishap.',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"-기 마련이다" describes a general rule, not a one-time morning incident.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"-ㄴ 채로 있다" cannot attach meaningfully to being late as a physical state.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"-ㄹ 뿐만 아니다" requires a second clause and is grammatically incomplete here.',
            },
          ],
        },
      },
      {
        id: 't83-ii-q2',
        number: 2,
        typeLabel: 'Writing · Cause & Effect Connector',
        prompt: '최근 일회용품 사용량이 급증하고 있다. (     ) 환경 오염 문제가 갈수록 심각해지고 있다.',
        options: ['그 결과', '그렇지만', '우선', '오히려'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'Recently, the usage of disposable items has surged rapidly. (     ) Environmental pollution is becoming increasingly serious.',
          translationOptions: ['As a result', 'However', 'First of all', 'On the contrary'],
          words: [
            { word: '일회용품', romanization: 'ilhoeyongpum', pos: 'noun', meaning: 'disposable items' },
            { word: '급증하다', romanization: 'geupjeunghada', pos: 'verb', meaning: 'to surge rapidly' },
            { word: '환경 오염', romanization: 'hwangyeong oyeom', pos: 'noun', meaning: 'environmental pollution' },
            { word: '갈수록', romanization: 'galsurok', pos: 'adverb', meaning: 'increasingly, as time goes on' },
          ],
          grammar: [
            {
              pattern: '그 결과 / 따라서',
              title: 'Cause-and-Result Discourse Link',
              explanation: 'Common in TOPIK II Writing Task 53 & 54 to transition from data/cause to its measurable consequence.',
              example: '교통량이 늘었다. 그 결과 대기 오염이 심해졌다.',
              exampleTranslation: 'Traffic volume increased. As a result, air pollution worsened.',
            },
          ],
          summary:
            'Surging disposable product usage directly leads to worsening environmental pollution. "그 결과" (As a result) links the trend to its consequence.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"그 결과" clearly links rising disposable waste to escalating pollution.',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"그렇지만" introduces contrast, which contradicts a direct causal link.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"우선" marks the first step in an order, not an environmental consequence.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"오히려" indicates an unexpected opposite outcome.',
            },
          ],
        },
      },
      {
        id: 't83-ii-q3',
        number: 3,
        typeLabel: 'Grammar · Proportional Change',
        prompt: '외국어는 자주 (     ) 실력이 빨리 늘기 마련이다.',
        options: ['사용할수록', '사용하더라도', '사용한 채로', '사용할 뻔해서'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'The more frequently you use a foreign language, the faster your skills are bound to improve.',
          translationOptions: [
            'the more you use it',
            'even if you use it',
            'with it used',
            'because you almost used it',
          ],
          words: [
            { word: '외국어', romanization: 'oegugeo', pos: 'noun', meaning: 'foreign language' },
            { word: '실력', romanization: 'sillyeok', pos: 'noun', meaning: 'skill, ability' },
            { word: '늘다', romanization: 'neulda', pos: 'verb', meaning: 'to improve, increase' },
          ],
          grammar: [
            {
              pattern: '-(으)ㄹ수록',
              title: 'Proportional Degree ("the more..., the more...")',
              explanation: 'Expresses that as the action in the first clause increases in degree or frequency, the result in the second clause increases proportionally.',
              example: '책은 읽을수록 지혜가 쌓인다.',
              exampleTranslation: 'The more you read books, the more wisdom accumulates.',
            },
          ],
          summary:
            'Frequent practice directly scales up language proficiency. "-(으)ㄹ수록" expresses "the more A, the more B".',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"사용할수록" means "the more you use (it)", matching "실력이 빨리 늘기 마련이다".',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"-더라도" means "even if", implying skills grow despite using the language.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"-ㄴ 채로" indicates an unchanged physical state.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"-ㄹ 뻔해서" is ungrammatical and semantically wrong here.',
            },
          ],
        },
      },
      {
        id: 't83-ii-q4',
        number: 4,
        typeLabel: 'Reading · Graph / Survey Interpretation',
        prompt: '다음 조사 결과의 내용과 일치하는 것을 고르십시오.',
        passage: '20대 직장인 500명을 대상으로 여가 활동에 대해 조사한 결과, 응답자의 48%가 "영상 시청"을 1위로 꼽았다. 이어서 "운동"(27%)과 "여행"(15%)이 뒤를 이었다.',
        options: [
          '직장인의 절반 이상이 여가 시간에 운동을 한다.',
          '여행은 운동보다 응답 비율이 더 높았다.',
          '가장 많은 응답자가 영상 시청을 여가 활동으로 선택했다.',
          '이번 조사는 50대 이상을 대상으로 진행되었다.',
        ],
        correctIndex: 2,
        explanation: {
          translationPrompt: 'Choose the statement that matches the survey results.',
          translationPassage:
            'In a survey of 500 office workers in their 20s regarding leisure activities, 48% of respondents ranked "watching videos" 1st. This was followed by "exercise" (27%) and "travel" (15%).',
          translationOptions: [
            'More than half of office workers exercise in their free time.',
            'Travel had a higher response rate than exercise.',
            'The largest number of respondents chose watching videos as their leisure activity.',
            'This survey was conducted on people in their 50s and older.',
          ],
          words: [
            { word: '직장인', romanization: 'jikjangin', pos: 'noun', meaning: 'office worker' },
            { word: '여가 활동', romanization: 'yeoga hwaldong', pos: 'noun', meaning: 'leisure activity' },
            { word: '응답자', romanization: 'eungdapja', pos: 'noun', meaning: 'respondent' },
            { word: '뒤를 잇다', romanization: 'dwireul itda', pos: 'expression', meaning: 'to follow behind' },
          ],
          grammar: [
            {
              pattern: '-을/를 대상으로',
              title: 'Targeting a Group ("targeting...")',
              explanation: 'Indicates the group of subjects studied in a survey, research, or event.',
              example: '대학생을 대상으로 설문 조사를 했다.',
              exampleTranslation: 'A survey was conducted targeting university students.',
            },
          ],
          summary:
            'Watch out for exact percentages and age groups: respondents were in their 20s (20대), video watching was 1st at 48% (not over 50%), exercise was 27%, and travel was 15%.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: false,
              reason: 'Exercise is 27%, which is far below half (50%).',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: 'Travel (15%) was lower than exercise (27%).',
            },
            {
              optionIndex: 2,
              isCorrect: true,
              reason: '"영상 시청" ranked 1st at 48%, the highest share among all choices.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: 'The survey targeted people in their 20s ("20대"), not 50s+.',
            },
          ],
        },
      },
      {
        id: 't83-ii-q5',
        number: 5,
        typeLabel: 'Grammar · Purpose & Goal',
        prompt: '모든 학생이 내용을 잘 이해할 수 (     ) 천천히 설명했다.',
        options: ['있도록', '있거나', '있지만', '있는데'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'I explained slowly (     ) all students could understand the content well.',
          translationOptions: [
            'so that (they could)',
            'or',
            'but',
            'and / while',
          ],
          words: [
            { word: '내용', romanization: 'naeyong', pos: 'noun', meaning: 'content' },
            { word: '이해하다', romanization: 'ihaehada', pos: 'verb', meaning: 'to understand' },
            { word: '천천히', romanization: 'cheoncheonhi', pos: 'adverb', meaning: 'slowly' },
            { word: '설명하다', romanization: 'seolmyeonghada', pos: 'verb', meaning: 'to explain' },
          ],
          grammar: [
            {
              pattern: '-도록',
              title: 'Purpose / Goal ("so that...")',
              explanation: 'Attaches to a verb stem to express the intended purpose or target state of the following action.',
              example: '감기에 걸리지 않도록 따뜻하게 입으세요.',
              exampleTranslation: 'Dress warmly so that you do not catch a cold.',
            },
          ],
          summary:
            'Explaining slowly has a clear goal: enabling every student to understand. "-도록" expresses "so that / in order that".',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"있도록" means "so that (all students) can", fitting the purpose of speaking slowly.',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"-거나" means "or", offering alternatives rather than purpose.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"-지만" means "but", creating an illogical contrast.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"-는데" provides background context rather than explicit purpose.',
            },
          ],
        },
      },
      {
        id: 't83-ii-q6',
        number: 6,
        typeLabel: 'Writing · Summary Connector',
        prompt: '꾸준한 독서는 어휘력을 높여 주고 사고력도 키워 준다. (     ), 독서는 평생 학습의 가장 좋은 도구이다.',
        options: ['요약하자면', '왜냐하면', '그뿐만 아니라', '예를 들면'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'Consistent reading improves vocabulary and builds thinking skills. (     ), reading is the best tool for lifelong learning.',
          translationOptions: ['To summarize', 'Because', 'Moreover', 'For example'],
          words: [
            { word: '꾸준하다', romanization: 'kkujunhada', pos: 'adjective', meaning: 'consistent, steady' },
            { word: '어휘력', romanization: 'eohwiryeok', pos: 'noun', meaning: 'vocabulary power' },
            { word: '사고력', romanization: 'sagoryeok', pos: 'noun', meaning: 'thinking ability' },
            { word: '평생 학습', romanization: 'pyeongsaeng hakseup', pos: 'noun', meaning: 'lifelong learning' },
          ],
          grammar: [
            {
              pattern: '요약하자면 / 결론적으로',
              title: 'Summary & Concluding Connectors',
              explanation: 'Used to wrap up key points into one overarching takeaway statement.',
              example: '요약하자면, 균형 잡힌 식단이 건강의 기본이다.',
              exampleTranslation: 'To summarize, a balanced diet is the foundation of health.',
            },
          ],
          summary:
            'The second sentence synthesizes the specific benefits (vocabulary + thinking skills) into a single big conclusion ("best tool for lifelong learning"). "요약하자면" (To summarize) marks that wrap-up.',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"요약하자면" smoothly introduces the overarching summary statement.',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"왜냐하면" introduces a reason explaining the previous sentence, not a conclusion.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"그뿐만 아니라" adds another parallel item rather than concluding the thought.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"예를 들면" introduces a specific example, whereas the second sentence is a broad conclusion.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'topik-quick-drill',
    title: 'Quick TOPIK Core Drill',
    subtitle: 'Mixed TOPIK I & II · 4-Question Sprint',
    level: 'TOPIK I',
    section: 'Mixed Core',
    durationMinutes: 6,
    questions: [
      {
        id: 'tqd-q1',
        number: 1,
        typeLabel: 'Grammar · Past Experience',
        prompt: '저는 제주도에 한 번 (     ).',
        options: ['가 봤습니다', '가고 싶습니다', '가겠습니다', '가야 합니다'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'I have (     ) to Jeju Island once.',
          translationOptions: [
            'tried going / been',
            'want to go',
            'will go',
            'must go',
          ],
          words: [
            { word: '제주도', romanization: 'Jejudo', pos: 'noun', meaning: 'Jeju Island' },
            { word: '한 번', romanization: 'han beon', pos: 'adverb', meaning: 'once, one time' },
          ],
          grammar: [
            {
              pattern: '-아/어 보다',
              title: 'Trying / Past Experience',
              explanation: 'In the past tense (-아/어 봤다), expresses having experienced something before.',
              example: '비빔밥을 먹어 봤어요.',
              exampleTranslation: 'I have tried eating bibimbap.',
            },
          ],
          summary:
            '"한 번" (once) paired with past experience typically calls for "-아/어 봤습니다" ("have been there once").',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"가 봤습니다" expresses having visited Jeju Island once before.',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"가고 싶습니다" expresses desire ("want to go"), not a completed past count.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"가겠습니다" expresses future intention ("I will go").',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"가야 합니다" means obligation ("must go").',
            },
          ],
        },
      },
      {
        id: 'tqd-q2',
        number: 2,
        typeLabel: 'Vocabulary · Appearance',
        prompt: '오늘 따라 기분이 아주 (     ).',
        options: ['좋아 보입니다', '좋기 마련입니다', '좋은 편입니다', '좋을 뻔했습니다'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'You (     ) in a very good mood today.',
          translationOptions: [
            'look (good)',
            'are bound to be',
            'tend to be',
            'almost were',
          ],
          words: [
            { word: '오늘 따라', romanization: 'oneul ttara', pos: 'expression', meaning: 'especially today' },
            { word: '기분', romanization: 'gibun', pos: 'noun', meaning: 'mood, feeling' },
            { word: '좋다', romanization: 'jota', pos: 'adjective', meaning: 'to be good' },
          ],
          grammar: [
            {
              pattern: '-아/어 보이다',
              title: 'Observing Appearance ("looks / seems")',
              explanation: 'Attaches to adjective stems when describing how someone or something looks from the outside.',
              example: '오늘 피곤해 보여요.',
              exampleTranslation: 'You look tired today.',
            },
          ],
          summary:
            'Describing someone else’s mood based on visual impression uses "-아/어 보입니다" ("looks happy/good").',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"좋아 보입니다" accurately conveys "looks to be in a good mood" based on observation.',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"-기 마련입니다" states a universal rule, not an observation about today.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"좋은 편입니다" describes a general tendency, clashing with "오늘 따라" (especially today).',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"-을 뻔했습니다" does not attach grammatically to adjectives like 좋다 in this sense.',
            },
          ],
        },
      },
      {
        id: 'tqd-q3',
        number: 3,
        typeLabel: 'Grammar · Ordering Steps',
        prompt: '한국어 실력을 기르려면 (     ) 기본 단어부터 확실히 외워야 합니다.',
        options: ['먼저', '반면에', '따라서', '결국'],
        correctIndex: 0,
        explanation: {
          translationPrompt: 'To build Korean skills, (     ) you must firmly memorize basic words first.',
          translationOptions: ['first', 'on the other hand', 'therefore', 'eventually'],
          words: [
            { word: '실력을 기르다', romanization: 'sillyeogeul gireuda', pos: 'expression', meaning: 'to build skills' },
            { word: '기본 단어', romanization: 'gibon daneo', pos: 'noun', meaning: 'basic vocabulary' },
            { word: '확실히', romanization: 'hwaksilhi', pos: 'adverb', meaning: 'firmly, certainly' },
            { word: '외우다', romanization: 'oeuda', pos: 'verb', meaning: 'to memorize' },
          ],
          grammar: [
            {
              pattern: '먼저',
              title: 'First Step Indicator',
              explanation: 'Marks the initial step in an action sequence, often paired with "-부터" (starting from).',
              example: '먼저 손을 씻으세요.',
              exampleTranslation: 'Wash your hands first.',
            },
          ],
          summary:
            'The particle "-부터" ("starting from basic words") naturally reinforces the ordering adverb "먼저" (first).',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: true,
              reason: '"먼저" pairs naturally with "기본 단어부터" to indicate the very first step.',
            },
            {
              optionIndex: 1,
              isCorrect: false,
              reason: '"반면에" expresses contrast, not starting order.',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: '"따라서" means "therefore", which does not match "-부터".',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: '"결국" means "in the end", the opposite of a first step.',
            },
          ],
        },
      },
      {
        id: 'tqd-q4',
        number: 4,
        typeLabel: 'Reading · Short Dialogue Inference',
        prompt: '다음 대화에서 여자가 하려는 행동은 무엇입니까?',
        passage: '남자: 밖에 비가 많이 오는데 우산 있어요?\n여자: 아니요, 안 가지고 왔어요. 편의점에 들러서 하나 사야겠어요.',
        options: [
          '남자에게 우산을 빌린다.',
          '편의점에서 우산을 산다.',
          '집에 돌아가서 우산을 가져온다.',
          '비가 그칠 때까지 기다린다.',
        ],
        correctIndex: 1,
        explanation: {
          translationPrompt: 'What action is the woman about to take in the dialogue?',
          translationPassage:
            'Man: It is raining heavily outside; do you have an umbrella?\nWoman: No, I did not bring one. I should stop by the convenience store and buy one.',
          translationOptions: [
            'Borrow an umbrella from the man.',
            'Buy an umbrella at the convenience store.',
            'Go back home and bring an umbrella.',
            'Wait until the rain stops.',
          ],
          words: [
            { word: '우산', romanization: 'usan', pos: 'noun', meaning: 'umbrella' },
            { word: '편의점', romanization: 'pyeonuijeom', pos: 'noun', meaning: 'convenience store' },
            { word: '들르다', romanization: 'deulleuda', pos: 'verb', meaning: 'to stop by' },
          ],
          grammar: [
            {
              pattern: '-아야/어야겠다',
              title: 'Speaker’s Decision ("I should / must")',
              explanation: 'Expresses the speaker’s immediate decision or intention based on the situation.',
              example: '배고파서 밥을 먹어야겠어요.',
              exampleTranslation: 'I am hungry, so I should eat.',
            },
          ],
          summary:
            'The woman explicitly states her plan: "편의점에 들러서 하나 사야겠어요" (I should stop by the convenience store and buy one).',
          answerAnalysis: [
            {
              optionIndex: 0,
              isCorrect: false,
              reason: 'She does not ask to borrow the man’s umbrella.',
            },
            {
              optionIndex: 1,
              isCorrect: true,
              reason: 'Directly matches "편의점에 들러서 하나 사야겠어요".',
            },
            {
              optionIndex: 2,
              isCorrect: false,
              reason: 'She plans to buy one at a store, not return home.',
            },
            {
              optionIndex: 3,
              isCorrect: false,
              reason: 'Waiting for the rain to stop is never mentioned.',
            },
          ],
        },
      },
    ],
  },
];
