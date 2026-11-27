import type { DailyReviewLog, FlashcardDeck, FlashcardItem } from '../types';
import { createInitialSrsState, getLocalDateKey } from '../utils/srs';

const DAY_MS = 24 * 60 * 60 * 1000;

function makeCard(
  id: string,
  front: string,
  romanization: string,
  pos: string,
  difficulty: 'easy' | 'medium' | 'hard',
  meaning: string,
  exampleKo: string,
  exampleEn: string,
  srsOverrides?: Partial<FlashcardItem['srs']>,
  note?: string
): FlashcardItem {
  return {
    id,
    front,
    romanization,
    pos,
    difficulty,
    meaning,
    exampleKo,
    exampleEn,
    note,
    srs: createInitialSrsState(srsOverrides),
  };
}

export function createInitialDecks(): FlashcardDeck[] {
  const now = Date.now();
  const pastDue = new Date(now - 2 * 60 * 60 * 1000).toISOString();
  const future3d = new Date(now + 3 * DAY_MS).toISOString();
  const future8d = new Date(now + 8 * DAY_MS).toISOString();
  const future25d = new Date(now + 25 * DAY_MS).toISOString();

  return [
    {
      id: 'road-to-success',
      title: 'Road to Success',
      subtitle: 'TOPIK II High-Frequency Vocabulary & Idioms',
      category: 'TOPIK II',
      dailyNewLimit: 20,
      dailyReviewLimit: 100,
      cards: [
        makeCard('rts-1', '성취', 'seongchwi', 'noun', 'medium', 'achievement, accomplishment', '목표를 향한 꾸준한 노력이 큰 성취로 이어졌다.', 'Steady effort toward the goal led to a great achievement.', { stage: 'learning', intervalDays: 0.5, reps: 1, dueDate: pastDue }),
        makeCard('rts-2', '극복하다', 'geukbokhada', 'verb', 'medium', 'to overcome, conquer', '어려운 상황을 지혜롭게 극복했다.', 'We wisely overcame the difficult situation.', { stage: 'review', intervalDays: 4, reps: 2, dueDate: pastDue }),
        makeCard('rts-3', '발휘하다', 'balhwihada', 'verb', 'hard', 'to demonstrate, exert (ability)', '위기 속에서 뛰어난 지도력을 발휘했다.', 'They demonstrated outstanding leadership in a crisis.', { stage: 'new' }),
        makeCard('rts-4', '꾸준하다', 'kkujunhada', 'adjective', 'medium', 'steady, consistent', '매일 꾸준히 공부하는 습관이 중요하다.', 'The habit of studying steadily every day is important.', { stage: 'mastered', intervalDays: 24, reps: 4, dueDate: future25d }),
        makeCard('rts-5', '효율적', 'hyoyuljeok', 'noun / modifier', 'medium', 'efficient', '시간을 효율적으로 관리해야 한다.', 'You need to manage your time efficiently.', { stage: 'new' }),
        makeCard('rts-6', '경쟁력', 'gyeongjaengnyeok', 'noun', 'hard', 'competitiveness', '기술 혁신을 통해 기업의 경쟁력을 높였다.', 'The company raised its competitiveness through tech innovation.', { stage: 'learning', intervalDays: 1, reps: 1, dueDate: pastDue }),
        makeCard('rts-7', '시행착오', 'sihaengchago', 'noun', 'hard', 'trial and error', '수많은 시행착오 끝에 해결책을 찾았다.', 'After countless trials and errors, we found a solution.', { stage: 'new' }),
        makeCard('rts-8', '도전하다', 'dojeonhada', 'verb', 'easy', 'to challenge, take on', '새로운 분야에 망설이지 않고 도전했다.', 'I took on a new field without hesitation.', { stage: 'mastered', intervalDays: 28, reps: 5, dueDate: future25d }),
        makeCard('rts-9', '기여하다', 'giyeohada', 'verb', 'medium', 'to contribute to', '이 연구는 의학 발전에 크게 기여했다.', 'This study greatly contributed to medical advancement.', { stage: 'review', intervalDays: 6, reps: 2, dueDate: future3d }),
        makeCard('rts-10', '유지하다', 'yujihada', 'verb', 'medium', 'to maintain, preserve', '건강을 유지하기 위해 규칙적으로 운동한다.', 'I exercise regularly to maintain my health.', { stage: 'review', intervalDays: 9, reps: 3, dueDate: future8d }),
        makeCard('rts-11', '대안', 'daean', 'noun', 'hard', 'alternative (plan)', '현실적인 대안을 마련할 필요가 있다.', 'There is a need to prepare a realistic alternative.', { stage: 'new' }),
        makeCard('rts-12', '개선하다', 'gaeseonhada', 'verb', 'medium', 'to improve, reform', '근무 환경을 개선하기 위해 노력하고 있다.', 'We are working to improve the working environment.', { stage: 'learning', intervalDays: 0.5, reps: 1, dueDate: pastDue }),
        makeCard('rts-13', '필수적', 'pilsujeok', 'noun / modifier', 'medium', 'essential, indispensable', '충분한 수면은 건강에 필수적이다.', 'Sufficient sleep is essential for health.', { stage: 'mastered', intervalDays: 22, reps: 4, dueDate: future25d }),
        makeCard('rts-14', '강조하다', 'gangjohada', 'verb', 'medium', 'to emphasize, stress', '선생님은 복습의 중요성을 거듭 강조했다.', 'The teacher repeatedly emphasized the importance of review.', { stage: 'new' }),
        makeCard('rts-15', '파악하다', 'paakhada', 'verb', 'hard', 'to grasp, figure out', '문제의 핵심을 정확히 파악해야 한다.', 'You must accurately grasp the core of the problem.', { stage: 'new' }),
        makeCard('rts-16', '성장', 'seongjang', 'noun', 'easy', 'growth, development', '독서는 내면의 성장을 돕는다.', 'Reading helps inner growth.', { stage: 'mastered', intervalDays: 30, reps: 4, dueDate: future25d }),
        makeCard('rts-17', '집중력', 'jipjungnyeok', 'noun', 'medium', 'concentration, focus', '짧은 휴식이 집중력을 높여 준다.', 'A short break boosts concentration.', { stage: 'review', intervalDays: 5, reps: 2, dueDate: pastDue }),
        makeCard('rts-18', '적응하다', 'jeogeunghada', 'verb', 'medium', 'to adapt, adjust', '새로운 환경에 빠르게 적응했다.', 'I adapted quickly to the new environment.', { stage: 'new' }),
        makeCard('rts-19', '책임감', 'chaegimgam', 'noun', 'medium', 'sense of responsibility', '그는 맡은 일에 책임감이 강하다.', 'He has a strong sense of responsibility for his tasks.', { stage: 'learning', intervalDays: 1, reps: 1, dueDate: pastDue }),
        makeCard('rts-20', '비율', 'biyul', 'noun', 'medium', 'ratio, proportion', '재활용 쓰레기의 비율이 점차 늘고 있다.', 'The proportion of recyclable waste is gradually increasing.', { stage: 'new' }),
      ],
    },
    {
      id: 'topik-1-beginner',
      title: 'TOPIK I Beginner',
      subtitle: 'Essential Daily Korean Words (Levels 1–2)',
      category: 'TOPIK I',
      dailyNewLimit: 20,
      dailyReviewLimit: 100,
      cards: [
        makeCard('t1-1', '약속', 'yaksok', 'noun', 'easy', 'promise, appointment', '오늘 저녁에 친구와 약속이 있어요.', 'I have plans with a friend this evening.', { stage: 'mastered', intervalDays: 25, reps: 4, dueDate: future25d }),
        makeCard('t1-2', '준비하다', 'junbihada', 'verb', 'easy', 'to prepare', '시험을 열심히 준비하고 있습니다.', 'I am preparing hard for the exam.', { stage: 'learning', intervalDays: 0.5, reps: 1, dueDate: pastDue }),
        makeCard('t1-3', '도서관', 'doseogwan', 'noun', 'easy', 'library', '도서관에서 조용히 공부해요.', 'I study quietly at the library.', { stage: 'mastered', intervalDays: 21, reps: 3, dueDate: future25d }),
        makeCard('t1-4', '지하철', 'jihacheol', 'noun', 'easy', 'subway', '출근 시간에는 지하철이 복잡해요.', 'The subway is crowded during commute hours.', { stage: 'review', intervalDays: 4, reps: 2, dueDate: pastDue }),
        makeCard('t1-5', '편리하다', 'pyeollihada', 'adjective', 'easy', 'to be convenient', '집 근처에 마트가 있어서 편리해요.', 'It is convenient because there is a mart near home.', { stage: 'new' }),
        makeCard('t1-6', '기다리다', 'gidarida', 'verb', 'easy', 'to wait', '버스 정류장에서 10분 동안 기다렸어요.', 'I waited at the bus stop for 10 minutes.', { stage: 'new' }),
        makeCard('t1-7', '건강', 'geongang', 'noun', 'easy', 'health', '건강을 위해 매일 물을 많이 마셔요.', 'I drink plenty of water every day for my health.', { stage: 'review', intervalDays: 7, reps: 2, dueDate: future3d }),
        makeCard('t1-8', '날씨', 'nalssi', 'noun', 'easy', 'weather', '오늘은 날씨가 맑고 따뜻해요.', 'Today the weather is clear and warm.', { stage: 'mastered', intervalDays: 30, reps: 5, dueDate: future25d }),
        makeCard('t1-9', '쇼핑', 'syoping', 'noun', 'easy', 'shopping', '주말에 백화점에서 쇼핑을 했어요.', 'I went shopping at the department store on the weekend.', { stage: 'new' }),
        makeCard('t1-10', '초대하다', 'chodaehada', 'verb', 'easy', 'to invite', '생일 파티에 친구들을 초대했어요.', 'I invited friends to my birthday party.', { stage: 'learning', intervalDays: 1, reps: 1, dueDate: pastDue }),
        makeCard('t1-11', '선물', 'seonmul', 'noun', 'easy', 'gift, present', '어머니께 꽃 선물을 드렸어요.', 'I gave my mother a gift of flowers.', { stage: 'new' }),
        makeCard('t1-12', '빌리다', 'billida', 'verb', 'easy', 'to borrow', '친구에게 우산을 잠깐 빌렸어요.', 'I borrowed an umbrella from a friend for a moment.', { stage: 'new' }),
        makeCard('t1-13', '경험', 'gyeongheom', 'noun', 'easy', 'experience', '한국 여행은 아주 좋은 경험이었어요.', 'Traveling to Korea was a very good experience.', { stage: 'review', intervalDays: 5, reps: 2, dueDate: pastDue }),
        makeCard('t1-14', '관심', 'gwansim', 'noun', 'easy', 'interest', '요즘 한국 요리에 관심이 많아요.', 'I have a lot of interest in Korean cooking lately.', { stage: 'new' }),
        makeCard('t1-15', '연습하다', 'yeonseuphada', 'verb', 'easy', 'to practice', '매일 아침 한국어 발음을 연습해요.', 'I practice Korean pronunciation every morning.', { stage: 'new' }),
        makeCard('t1-16', '설명하다', 'seolmyeonghada', 'verb', 'easy', 'to explain', '선생님께서 문법을 쉽게 설명해 주셨어요.', 'The teacher explained the grammar easily.', { stage: 'learning', intervalDays: 0.5, reps: 1, dueDate: pastDue }),
        makeCard('t1-17', '휴가', 'hyuga', 'noun', 'easy', 'vacation, leave', '여름 휴가 때 바다에 갈 거예요.', 'I will go to the beach during summer vacation.', { stage: 'new' }),
        makeCard('t1-18', '청소하다', 'cheongsohada', 'verb', 'easy', 'to clean', '일요일 오전에 방을 깨끗이 청소했어요.', 'I cleaned my room neatly on Sunday morning.', { stage: 'new' }),
        makeCard('t1-19', '무겁다', 'mugeopda', 'adjective', 'easy', 'to be heavy', '가방이 너무 무거워서 들기 힘들어요.', 'The bag is so heavy that it is hard to carry.', { stage: 'new' }),
        makeCard('t1-20', '반갑다', 'bangapda', 'adjective', 'easy', 'to be glad (to see/meet)', '오랜만에 친구를 만나서 정말 반가웠어요.', 'I was really glad to meet my friend after a long time.', { stage: 'mastered', intervalDays: 22, reps: 4, dueDate: future25d }),
      ],
    },
    {
      id: 'topik-connectors',
      title: 'TOPIK Connectors & Expressions',
      subtitle: 'High-Score Essay & Reading Transitions',
      category: 'Writing',
      dailyNewLimit: 20,
      dailyReviewLimit: 100,
      cards: [
        makeCard('tc-1', '먼저', 'meonjeo', 'adverb', 'easy', 'first, before anything else', '먼저 오늘 회의 주제를 말씀드리겠습니다.', 'First, I will share today’s meeting topic.', { stage: 'mastered', intervalDays: 24, reps: 4, dueDate: future25d }),
        makeCard('tc-2', '우선', 'useon', 'adverb', 'medium', 'first of all, primarily', '우선 문제의 원인을 정확히 파악해야 한다.', 'First of all, we must accurately identify the cause.', { stage: 'learning', intervalDays: 1, reps: 1, dueDate: pastDue }),
        makeCard('tc-3', '따라서', 'ttaraseo', 'adverb', 'medium', 'therefore, accordingly', '비용이 증가했다. 따라서 예산을 조정해야 한다.', 'Costs increased. Therefore, we must adjust the budget.', { stage: 'review', intervalDays: 5, reps: 2, dueDate: pastDue }),
        makeCard('tc-4', '반면에', 'banmyeone', 'expression', 'medium', 'on the other hand, whereas', '여름은 더운 반면에 겨울은 매우 춥다.', 'Summer is hot, whereas winter is very cold.', { stage: 'new' }),
        makeCard('tc-5', '그럼에도 불구하고', 'geureomedo bulguhago', 'expression', 'hard', 'nevertheless, despite that', '비가 많이 왔다. 그럼에도 불구하고 행사는 열렸다.', 'It rained heavily. Nevertheless, the event was held.', { stage: 'new' }),
        makeCard('tc-6', '그 결과', 'geu gyeolgwa', 'expression', 'medium', 'as a result', '꾸준히 연습했다. 그 결과 대회에서 우승했다.', 'I practiced steadily. As a result, I won the contest.', { stage: 'new' }),
        makeCard('tc-7', '요약하자면', 'yoyakhajamyeon', 'expression', 'hard', 'to summarize, in short', '요약하자면, 예방이 치료보다 중요하다.', 'To summarize, prevention is more important than treatment.', { stage: 'new' }),
        makeCard('tc-8', '결론적으로', 'gyeollonjeogeuro', 'adverb', 'hard', 'in conclusion', '결론적으로 균형 잡힌 정책이 필요하다.', 'In conclusion, a balanced policy is necessary.', { stage: 'learning', intervalDays: 0.5, reps: 1, dueDate: pastDue }),
        makeCard('tc-9', '게다가', 'gedaga', 'adverb', 'medium', 'moreover, besides', '그 식당은 맛이 좋다. 게다가 가격도 저렴하다.', 'That restaurant tastes good. Moreover, its prices are affordable.', { stage: 'new' }),
        makeCard('tc-10', '마지막으로', 'majimageuro', 'adverb', 'easy', 'lastly, finally', '마지막으로 질의응답 시간을 갖겠습니다.', 'Lastly, we will have a Q&A session.', { stage: 'new' }),
        makeCard('tc-11', '예를 들면', 'yereul deulmyeon', 'expression', 'easy', 'for example', '예를 들면 대중교통 이용이 환경을 돕는다.', 'For example, using public transit helps the environment.', { stage: 'review', intervalDays: 6, reps: 2, dueDate: future3d }),
        makeCard('tc-12', '즉', 'jeuk', 'adverb', 'medium', 'that is to say, namely', '소통, 즉 서로의 의견을 듣는 태도가 중요하다.', 'Communication—that is, listening to each other—is important.', { stage: 'new' }),
      ],
    },
    {
      id: 'saved-from-exams',
      title: 'Saved from Exams',
      subtitle: 'Words bookmarked from AI Explanations & Library',
      category: 'Personal',
      dailyNewLimit: 20,
      dailyReviewLimit: 100,
      cards: [
        makeCard('sfe-1', '구애받다', 'guaebatda', 'verb', 'hard', 'to be restricted/bound by', '시간과 장소에 구애받지 않고 공부할 수 있다.', 'You can study without being bound by time or place.', { stage: 'new' }),
        makeCard('sfe-2', '발길이 이어지다', 'balgiri ieojida', 'expression', 'hard', 'visitors keep coming steadily', '맛집 소문이 나면서 손님들의 발길이 이어졌다.', 'As word spread about the great restaurant, customers kept coming.', { stage: 'learning', intervalDays: 0.5, reps: 1, dueDate: pastDue }),
        makeCard('sfe-3', '감소하다', 'gamsohada', 'verb', 'medium', 'to decrease, decline', '인구 감소 문제가 심각하게 다뤄지고 있다.', 'The population decline issue is being treated seriously.', { stage: 'new' }),
      ],
    },
  ];
}

export function createInitialReviewLogs(): DailyReviewLog[] {
  const sampleCounts = [14, 22, 18, 31, 25, 19, 0]; // oldest -> today
  const logs: DailyReviewLog[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today.getTime() - i * DAY_MS);
    const count = sampleCounts[6 - i];
    logs.push({
      date: getLocalDateKey(d),
      count,
      correctCount: Math.round(count * 0.85),
    });
  }
  return logs;
}
