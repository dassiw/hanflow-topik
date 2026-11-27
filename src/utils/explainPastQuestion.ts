import type {
  ExamQuestion,
  GrammarGuide,
  GrammarPoint,
  QuestionExplanation,
  TopikVocabEntry,
  VocabBreakdown,
} from '../types';

const OPTION_CIRCLES = ['①', '②', '③', '④'];

const SUFFIXES = [
  '하겠습니다',
  '했습니다',
  '았습니다',
  '었습니다',
  '습니다',
  'ㅂ니다',
  '하세요',
  '십시오',
  '겠어요',
  '했어요',
  '었어요',
  '았어요',
  '에서는',
  '으로는',
  '에게는',
  '까지도',
  '부터는',
  '에서',
  '으로',
  '에게',
  '한테',
  '까지',
  '부터',
  '처럼',
  '보다',
  '지만',
  '거나',
  '는데',
  '면서',
  '어서',
  '아서',
  '해서',
  '니까',
  '려고',
  '도록',
  '어요',
  '아요',
  '해요',
  '은',
  '는',
  '이',
  '가',
  '을',
  '를',
  '에',
  '의',
  '와',
  '과',
  '로',
  '도',
  '만',
  '고',
  '며',
  '서',
  '면',
  '지',
  '게',
];

export function buildVocabLookupMap(
  vocabIndex: TopikVocabEntry[]
): Map<string, TopikVocabEntry> {
  const map = new Map<string, TopikVocabEntry>();
  for (const entry of vocabIndex) {
    if (!map.has(entry.w)) {
      map.set(entry.w, entry);
    }
  }
  return map;
}

function lookupToken(
  rawToken: string,
  vocabMap: Map<string, TopikVocabEntry>
): TopikVocabEntry | null {
  const tok = rawToken.trim();
  if (tok.length < 2) return null;
  if (vocabMap.has(tok)) return vocabMap.get(tok)!;
  if (vocabMap.has(`${tok}다`)) return vocabMap.get(`${tok}다`)!;

  for (const suf of SUFFIXES) {
    if (tok.length > suf.length + 1 && tok.endsWith(suf)) {
      const stem = tok.slice(0, -suf.length);
      if (vocabMap.has(stem)) return vocabMap.get(stem)!;
      if (vocabMap.has(`${stem}다`)) return vocabMap.get(`${stem}다`)!;
      if (vocabMap.has(`${stem}하다`)) return vocabMap.get(`${stem}하다`)!;
    }
  }

  // Try 2-4 character root prefix for tightly spaced PDF extractions
  for (let len = Math.min(4, tok.length); len >= 2; len -= 1) {
    const sub = tok.slice(0, len);
    if (vocabMap.has(sub)) return vocabMap.get(sub)!;
    if (vocabMap.has(`${sub}다`)) return vocabMap.get(`${sub}다`)!;
  }
  return null;
}

function extractKoreanWords(
  text: string,
  vocabMap: Map<string, TopikVocabEntry>,
  limit = 12
): VocabBreakdown[] {
  const tokens = text.match(/[\uAC00-\uD7A3]{2,}/g) ?? [];
  const seen = new Set<string>();
  const results: VocabBreakdown[] = [];

  for (const tok of tokens) {
    const entry = lookupToken(tok, vocabMap);
    if (!entry || seen.has(entry.w)) continue;
    seen.add(entry.w);
    results.push({
      word: entry.w,
      romanization: entry.h ? `Hanja ${entry.h} · #${entry.n}` : `Rank #${entry.n}`,
      pos: entry.p,
      meaning: entry.e,
    });
    if (results.length >= limit) break;
  }

  return results;
}

function glossOption(
  optionText: string,
  vocabMap: Map<string, TopikVocabEntry>
): string {
  const matches = extractKoreanWords(optionText, vocabMap, 3);
  if (matches.length === 0) return optionText;
  return matches.map((m) => `${m.word} (${m.meaning})`).join(' · ');
}

const GRAMMAR_PATTERNS: { regex: RegExp; key: string }[] = [
  { regex: /채로|채\s/, key: '채' },
  { regex: /뿐만\s*아니라/, key: '뿐만' },
  { regex: /바람에/, key: '바람에' },
  { regex: /반면에/, key: '반면에' },
  { regex: /기\s*마련/, key: '마련' },
  { regex: /뻔했/, key: '뻔하다' },
  { regex: /수록/, key: '수록' },
  { regex: /도록/, key: '도록' },
  { regex: /고\s*싶/, key: '고 싶다' },
  { regex: /수\s*(있|없)/, key: '수 있다' },
  { regex: /기\s*때문/, key: '때문' },
  { regex: /면서/, key: '면서' },
  { regex: /는데|은데/, key: '는데' },
  { regex: /니까/, key: '니까' },
  { regex: /보이/, key: '보이다' },
  { regex: /지\s*않/, key: '지 않' },
  { regex: /아야|어야/, key: '아야' },
  { regex: /고\s*있/, key: '고 있다' },
];

function matchGrammarGuides(
  combinedText: string,
  grammarGuides: GrammarGuide[]
): GrammarPoint[] {
  const matched: GrammarPoint[] = [];
  const usedIds = new Set<string>();

  for (const { regex, key } of GRAMMAR_PATTERNS) {
    if (!regex.test(combinedText)) continue;
    const guide = grammarGuides.find(
      (g) => !usedIds.has(g.id) && (g.pattern.includes(key) || g.description.includes(key))
    );
    if (guide) {
      usedIds.add(guide.id);
      const ex = guide.examples[0];
      matched.push({
        pattern: guide.pattern,
        title: guide.title,
        explanation: guide.description,
        example: ex?.ko ?? guide.formula,
        exampleTranslation: ex?.en ?? guide.usageRules[0] ?? '',
      });
      if (matched.length >= 3) break;
    }
  }

  if (matched.length === 0) {
    matched.push({
      pattern: 'TOPIK Exam Strategy',
      title: 'Context & Keyword Matching',
      explanation:
        'Check verb endings, discourse connectors (따라서, 반면에, 먼저), and key nouns shared between the stem and the four choices.',
      example: '핵심 단어와 문맥의 연결 표현을 먼저 확인하세요.',
      exampleTranslation: 'First check the core keywords and contextual connectors.',
    });
  }

  return matched;
}

export function resolveQuestionExplanation(
  question: ExamQuestion,
  vocabIndex: TopikVocabEntry[],
  grammarGuides: GrammarGuide[],
  existingMap?: Map<string, TopikVocabEntry>
): QuestionExplanation {
  if (question.explanation) {
    return question.explanation;
  }

  const vocabMap = existingMap ?? buildVocabLookupMap(vocabIndex);
  const fullText = [
    question.prompt,
    question.passage ?? '',
    question.transcript ?? '',
    ...question.options,
  ].join(' ');

  const words = extractKoreanWords(fullText, vocabMap, 12);
  const grammar = matchGrammarGuides(fullText, grammarGuides);
  const optionGlosses = question.options.map((opt) => glossOption(opt, vocabMap));
  const correctOpt = question.options[question.correctIndex];
  const correctGloss = optionGlosses[question.correctIndex];

  const translationPrompt = question.instruction
    ? `Official Task: ${question.instruction}`
    : question.transcript
    ? 'Official TOPIK Listening Question — Listen to the Korean audio or review the transcript.'
    : 'Official TOPIK Reading Question — Read the Korean prompt and passage carefully.';

  const translationPassage = question.transcript
    ? `Listening Transcript:\n${question.transcript}`
    : question.passage
    ? `Korean Passage:\n${question.passage}`
    : undefined;

  const summary = `Official TOPIK Answer Key: ${OPTION_CIRCLES[question.correctIndex]} "${correctOpt}"${
    correctGloss !== correctOpt ? ` (${correctGloss})` : ''
  }. Value: ${question.points ?? 2} points. Review the matched TOPIK 6000 vocabulary in the Words tab and save unfamiliar terms to your flashcard deck.`;

  const answerAnalysis = question.options.map((opt, idx) => {
    const isCorrect = idx === question.correctIndex;
    const gloss = optionGlosses[idx];
    const hasGloss = gloss !== opt;
    return {
      optionIndex: idx,
      isCorrect,
      reason: isCorrect
        ? `Official correct answer (${OPTION_CIRCLES[idx]}). ${
            hasGloss ? `Key vocabulary: ${gloss}.` : 'Matches the passage/audio context.'
          }`
        : `Distractor (${OPTION_CIRCLES[idx]}). ${
            hasGloss
              ? `Key vocabulary: ${gloss} — does not fit the official answer key.`
              : 'Does not match the official answer key for this item.'
          }`,
    };
  });

  return {
    translationPrompt,
    translationPassage,
    translationOptions: optionGlosses,
    words,
    grammar,
    summary,
    answerAnalysis,
  };
}
