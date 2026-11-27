export type TopikLevel = 'TOPIK I' | 'TOPIK II';

export interface OptionAnalysis {
  optionIndex: number;
  isCorrect: boolean;
  reason: string;
}

export interface VocabBreakdown {
  word: string;
  romanization: string;
  pos: string;
  meaning: string;
}

export interface GrammarPoint {
  pattern: string;
  title: string;
  explanation: string;
  example: string;
  exampleTranslation: string;
}

export interface QuestionExplanation {
  translationPrompt: string;
  translationPassage?: string;
  translationOptions: string[];
  words: VocabBreakdown[];
  grammar: GrammarPoint[];
  summary: string;
  answerAnalysis: OptionAnalysis[];
}

export interface ExamQuestion {
  id: string;
  number: number;
  typeLabel: string;
  instruction?: string;
  prompt: string;
  passage?: string;
  transcript?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  points?: number;
  explanation?: QuestionExplanation;
}

export interface MockExam {
  id: string;
  title: string;
  subtitle: string;
  level: TopikLevel;
  section: string;
  durationMinutes: number;
  featured?: boolean;
  isOfficialPastPaper?: boolean;
  session?: string;
  questions: ExamQuestion[];
}

export interface ExamAttempt {
  id: string;
  examId: string;
  completedAt: string;
  answers: Record<string, number | null>;
  timeSpentByQuestion: Record<string, number>;
  totalSeconds: number;
  scorePercent: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
}

export type CardStage = 'new' | 'learning' | 'review' | 'mastered';
export type SrsRating = 'again' | 'hard' | 'good' | 'easy';
export type StudyMode = 'due' | 'all' | 'native';

export interface SrsState {
  stage: CardStage;
  easeFactor: number;
  intervalDays: number;
  reps: number;
  lapses: number;
  dueDate: string;
}

export interface FlashcardItem {
  id: string;
  front: string;
  romanization: string;
  pos: string;
  difficulty: 'easy' | 'medium' | 'hard';
  meaning: string;
  exampleKo: string;
  exampleEn: string;
  note?: string;
  srs: SrsState;
}

export interface FlashcardDeck {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  source?: 'curated' | 'anki' | 'custom';
  dailyNewLimit: number;
  dailyReviewLimit: number;
  cards: FlashcardItem[];
}

export interface RawAnkiCard {
  id: string;
  front: string;
  romanization: string;
  pos: string;
  difficulty: 'easy' | 'medium' | 'hard';
  meaning: string;
  exampleKo: string;
  exampleEn: string;
  note?: string;
}

export interface RawAnkiDeck {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  source: 'anki';
  dailyNewLimit: number;
  dailyReviewLimit: number;
  cards: RawAnkiCard[];
}

export interface TopikVocabEntry {
  id: string;
  n: number;
  w: string;
  p: string;
  d: 'easy' | 'medium' | 'hard';
  h: string;
  e: string;
  note: string;
}

export interface DailyReviewLog {
  date: string; // YYYY-MM-DD
  count: number;
  correctCount: number;
}

export interface VocabWord {
  id: string;
  number: number;
  hangul: string;
  romanization: string;
  meaning: string;
  pos: 'noun' | 'verb' | 'adjective' | 'adverb' | 'expression';
  difficulty: 'easy' | 'medium' | 'hard';
  categories: string[];
  exampleKo: string;
  exampleEn: string;
}

export interface GrammarExample {
  ko: string;
  highlight: string;
  en: string;
}

export interface GrammarGuide {
  id: string;
  pattern: string;
  title: string;
  level: TopikLevel;
  category: string;
  description: string;
  usageRules: string[];
  formula: string;
  examples: GrammarExample[];
}

export interface WritingExpression {
  word: string;
  romanization: string;
  meaning: string;
  formality: string;
  usageNote: string;
  examples: { ko: string; en: string }[];
}

export interface WritingGuideGroup {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  formula: string;
  usageRules: string[];
  expressions: WritingExpression[];
}

export interface UserSettings {
  showRomanization: boolean;
  autoPlayAudio: boolean;
  instantFeedbackDefault: boolean;
  defaultNewLimit: number;
  defaultReviewLimit: number;
}

export type AppTab = 'practice' | 'flashcard' | 'learning' | 'settings';

export interface PersistedAppState {
  version: number;
  attempts: ExamAttempt[];
  bookmarkedQuestionIds: string[];
  cardSrsById: Record<string, SrsState>;
  deckLimitsById: Record<string, { dailyNewLimit: number; dailyReviewLimit: number }>;
  customDecks: FlashcardDeck[];
  addedCardsByDeckId: Record<string, FlashcardItem[]>;
  reviewLogs: DailyReviewLog[];
  bookmarkedVocabIds: string[];
  bookmarkedGrammarIds: string[];
  settings: UserSettings;
}
