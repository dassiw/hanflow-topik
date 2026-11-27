import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { createInitialDecks, createInitialReviewLogs } from '../data/decks';
import { MOCK_EXAMS } from '../data/exams';
import { GRAMMAR_GUIDES } from '../data/learning';
import type {
  DailyReviewLog,
  ExamAttempt,
  FlashcardDeck,
  FlashcardItem,
  GrammarGuide,
  MockExam,
  PersistedAppState,
  RawAnkiDeck,
  SrsRating,
  SrsState,
  TopikVocabEntry,
  UserSettings,
} from '../types';
import { applySrsRating, createInitialSrsState, getLocalDateKey } from '../utils/srs';
import { buildVocabLookupMap } from '../utils/explainPastQuestion';

const STORAGE_KEY_V2 = 'topik_prep_state_v2';
const STORAGE_KEY_V1 = 'topik_prep_state_v1';

const DEFAULT_SETTINGS: UserSettings = {
  showRomanization: true,
  autoPlayAudio: false,
  instantFeedbackDefault: true,
  defaultNewLimit: 20,
  defaultReviewLimit: 100,
};

function createDefaultState(): PersistedAppState {
  return {
    version: 2,
    attempts: [],
    bookmarkedQuestionIds: ['t35-ii-q1'],
    cardSrsById: {},
    deckLimitsById: {},
    customDecks: [],
    addedCardsByDeckId: {},
    reviewLogs: createInitialReviewLogs(),
    bookmarkedVocabIds: ['v01', 'v17'],
    bookmarkedGrammarIds: ['gram-chae'],
    settings: DEFAULT_SETTINGS,
  };
}

function loadInitialState(): PersistedAppState {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const rawV2 = window.localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<PersistedAppState>;
      const defaults = createDefaultState();
      return {
        version: 2,
        attempts: Array.isArray(parsed.attempts) ? parsed.attempts : defaults.attempts,
        bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
          ? parsed.bookmarkedQuestionIds
          : defaults.bookmarkedQuestionIds,
        cardSrsById: parsed.cardSrsById ?? {},
        deckLimitsById: parsed.deckLimitsById ?? {},
        customDecks: Array.isArray(parsed.customDecks) ? parsed.customDecks : [],
        addedCardsByDeckId: parsed.addedCardsByDeckId ?? {},
        reviewLogs: Array.isArray(parsed.reviewLogs)
          ? parsed.reviewLogs
          : defaults.reviewLogs,
        bookmarkedVocabIds: Array.isArray(parsed.bookmarkedVocabIds)
          ? parsed.bookmarkedVocabIds
          : defaults.bookmarkedVocabIds,
        bookmarkedGrammarIds: Array.isArray(parsed.bookmarkedGrammarIds)
          ? parsed.bookmarkedGrammarIds
          : defaults.bookmarkedGrammarIds,
        settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
      };
    }

    // Migrate from v1 if present
    const rawV1 = window.localStorage.getItem(STORAGE_KEY_V1);
    if (rawV1) {
      const old = JSON.parse(rawV1) as {
        attempts?: ExamAttempt[];
        bookmarkedQuestionIds?: string[];
        decks?: FlashcardDeck[];
        reviewLogs?: DailyReviewLog[];
        bookmarkedVocabIds?: string[];
        bookmarkedGrammarIds?: string[];
        settings?: UserSettings;
      };
      const defaults = createDefaultState();
      const cardSrsById: Record<string, SrsState> = {};
      const deckLimitsById: Record<
        string,
        { dailyNewLimit: number; dailyReviewLimit: number }
      > = {};
      const curatedIds = new Set(createInitialDecks().map((d) => d.id));
      const customDecks: FlashcardDeck[] = [];

      for (const d of old.decks ?? []) {
        deckLimitsById[d.id] = {
          dailyNewLimit: d.dailyNewLimit,
          dailyReviewLimit: d.dailyReviewLimit,
        };
        if (!curatedIds.has(d.id)) {
          customDecks.push(d);
        }
        for (const c of d.cards) {
          if (c.srs && c.srs.reps > 0) {
            cardSrsById[c.id] = c.srs;
          }
        }
      }

      return {
        version: 2,
        attempts: Array.isArray(old.attempts) ? old.attempts : defaults.attempts,
        bookmarkedQuestionIds: Array.isArray(old.bookmarkedQuestionIds)
          ? old.bookmarkedQuestionIds
          : defaults.bookmarkedQuestionIds,
        cardSrsById,
        deckLimitsById,
        customDecks,
        addedCardsByDeckId: {},
        reviewLogs: Array.isArray(old.reviewLogs)
          ? old.reviewLogs
          : defaults.reviewLogs,
        bookmarkedVocabIds: Array.isArray(old.bookmarkedVocabIds)
          ? old.bookmarkedVocabIds
          : defaults.bookmarkedVocabIds,
        bookmarkedGrammarIds: Array.isArray(old.bookmarkedGrammarIds)
          ? old.bookmarkedGrammarIds
          : defaults.bookmarkedGrammarIds,
        settings: { ...DEFAULT_SETTINGS, ...(old.settings ?? {}) },
      };
    }

    return createDefaultState();
  } catch {
    return createDefaultState();
  }
}

export interface NewWordPayload {
  front: string;
  romanization: string;
  pos: string;
  meaning: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  exampleKo?: string;
  exampleEn?: string;
  note?: string;
}

interface AppStateContextValue {
  state: PersistedAppState;
  externalDataLoaded: boolean;
  allExams: MockExam[];
  allDecks: FlashcardDeck[];
  vocabIndex: TopikVocabEntry[];
  vocabMap: Map<string, TopikVocabEntry>;
  allGrammarGuides: GrammarGuide[];
  dataStats: {
    pastExamCount: number;
    pastQuestionCount: number;
    ankiCardCount: number;
    vocabCount: number;
  };
  recordAttempt: (attempt: ExamAttempt) => void;
  toggleBookmarkQuestion: (questionId: string) => void;
  rateFlashcard: (deckId: string, cardId: string, rating: SrsRating) => SrsState | null;
  restoreFlashcardState: (
    deckId: string,
    cardId: string,
    previousSrs: SrsState,
    wasCorrectRating: boolean
  ) => void;
  updateDeckLimits: (deckId: string, dailyNewLimit: number, dailyReviewLimit: number) => void;
  createDeck: (title: string, subtitle: string, cards: NewWordPayload[]) => string;
  importCardsToDeck: (deckId: string, cards: NewWordPayload[]) => number;
  saveWordToSavedDeck: (word: NewWordPayload) => boolean;
  isWordInSavedDeck: (front: string) => boolean;
  toggleBookmarkVocab: (vocabId: string) => void;
  toggleBookmarkGrammar: (grammarId: string) => void;
  updateSettings: (partial: Partial<UserSettings>) => void;
  exportBackupJson: () => string;
  importBackupJson: (jsonText: string) => { ok: boolean; error?: string };
  resetAllProgress: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

function normalizeLogsWithToday(logs: DailyReviewLog[]): DailyReviewLog[] {
  const todayKey = getLocalDateKey();
  const byDate = new Map<string, DailyReviewLog>();
  for (const log of logs) {
    byDate.set(log.date, log);
  }
  if (!byDate.has(todayKey)) {
    byDate.set(todayKey, { date: todayKey, count: 0, correctCount: 0 });
  }
  return Array.from(byDate.values()).sort((a, b) => a.date.localeCompare(b.date));
}

const INITIAL_CURATED_DECKS = createInitialDecks().map((d) => ({
  ...d,
  source: 'curated' as const,
}));

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedAppState>(() => {
    const initial = loadInitialState();
    return {
      ...initial,
      reviewLogs: normalizeLogsWithToday(initial.reviewLogs),
    };
  });

  const [pastExams, setPastExams] = useState<MockExam[]>([]);
  const [rawAnkiDecks, setRawAnkiDecks] = useState<RawAnkiDeck[]>([]);
  const [vocabIndex, setVocabIndex] = useState<TopikVocabEntry[]>([]);
  const [extraGrammar, setExtraGrammar] = useState<GrammarGuide[]>([]);
  const [externalDataLoaded, setExternalDataLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadExternalDatasets() {
      try {
        const [examsRes, ankiRes, vocabRes, gramRes] = await Promise.all([
          fetch('/data/past-exams.json'),
          fetch('/data/anki-decks.json'),
          fetch('/data/vocab-index.json'),
          fetch('/data/grammar-extra.json'),
        ]);
        if (!active) return;

        if (examsRes.ok) {
          setPastExams((await examsRes.json()) as MockExam[]);
        }
        if (ankiRes.ok) {
          setRawAnkiDecks((await ankiRes.json()) as RawAnkiDeck[]);
        }
        if (vocabRes.ok) {
          setVocabIndex((await vocabRes.json()) as TopikVocabEntry[]);
        }
        if (gramRes.ok) {
          setExtraGrammar((await gramRes.json()) as GrammarGuide[]);
        }
      } catch {
        // Offline/dev fallback gracefully keeps curated data active
      } finally {
        if (active) setExternalDataLoaded(true);
      }
    }
    loadExternalDatasets();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const allExams = useMemo(() => [...MOCK_EXAMS, ...pastExams], [pastExams]);

  const allGrammarGuides = useMemo(
    () => [...GRAMMAR_GUIDES, ...extraGrammar],
    [extraGrammar]
  );

  const vocabMap = useMemo(() => buildVocabLookupMap(vocabIndex), [vocabIndex]);

  const baseAnkiDecks: FlashcardDeck[] = useMemo(() => {
    const defaultDue = new Date().toISOString();
    return rawAnkiDecks.map((d) => ({
      id: d.id,
      title: d.title,
      subtitle: d.subtitle,
      category: d.category,
      source: 'anki' as const,
      dailyNewLimit: d.dailyNewLimit,
      dailyReviewLimit: d.dailyReviewLimit,
      cards: d.cards.map((c) => ({
        ...c,
        srs: {
          stage: 'new' as const,
          easeFactor: 2.5,
          intervalDays: 0,
          reps: 0,
          lapses: 0,
          dueDate: defaultDue,
        },
      })),
    }));
  }, [rawAnkiDecks]);

  const allDecks: FlashcardDeck[] = useMemo(() => {
    const combined = [
      ...state.customDecks.map((d) => ({ ...d, source: 'custom' as const })),
      ...INITIAL_CURATED_DECKS,
      ...baseAnkiDecks,
    ];

    return combined.map((deck) => {
      const customLimits = state.deckLimitsById[deck.id];
      const added = state.addedCardsByDeckId[deck.id] ?? [];
      const mergedCards = added.length > 0 ? [...added, ...deck.cards] : deck.cards;

      const hydratedCards = mergedCards.map((card) => {
        const savedSrs = state.cardSrsById[card.id];
        return savedSrs ? { ...card, srs: savedSrs } : card;
      });

      return {
        ...deck,
        dailyNewLimit: customLimits?.dailyNewLimit ?? deck.dailyNewLimit,
        dailyReviewLimit: customLimits?.dailyReviewLimit ?? deck.dailyReviewLimit,
        cards: hydratedCards,
      };
    });
  }, [
    state.customDecks,
    state.deckLimitsById,
    state.addedCardsByDeckId,
    state.cardSrsById,
    baseAnkiDecks,
  ]);

  const dataStats = useMemo(
    () => ({
      pastExamCount: pastExams.length,
      pastQuestionCount: pastExams.reduce((s, e) => s + e.questions.length, 0),
      ankiCardCount: rawAnkiDecks.reduce((s, d) => s + d.cards.length, 0),
      vocabCount: vocabIndex.length,
    }),
    [pastExams, rawAnkiDecks, vocabIndex]
  );

  const recordAttempt = (attempt: ExamAttempt) => {
    setState((prev) => ({
      ...prev,
      attempts: [attempt, ...prev.attempts],
    }));
  };

  const toggleBookmarkQuestion = (questionId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedQuestionIds.includes(questionId);
      return {
        ...prev,
        bookmarkedQuestionIds: exists
          ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedQuestionIds, questionId],
      };
    });
  };

  const rateFlashcard = (
    deckId: string,
    cardId: string,
    rating: SrsRating
  ): SrsState | null => {
    const deck = allDecks.find((d) => d.id === deckId);
    const card = deck?.cards.find((c) => c.id === cardId);
    if (!card) return null;

    const previousSrs = card.srs;
    const nextSrs = applySrsRating(previousSrs, rating);
    const todayKey = getLocalDateKey();

    setState((prev) => {
      const logs = normalizeLogsWithToday(prev.reviewLogs).map((log) => {
        if (log.date !== todayKey) return log;
        return {
          ...log,
          count: log.count + 1,
          correctCount: log.correctCount + (rating !== 'again' ? 1 : 0),
        };
      });

      return {
        ...prev,
        cardSrsById: {
          ...prev.cardSrsById,
          [cardId]: nextSrs,
        },
        reviewLogs: logs,
      };
    });

    return previousSrs;
  };

  const restoreFlashcardState = (
    _deckId: string,
    cardId: string,
    previousSrs: SrsState,
    wasCorrectRating: boolean
  ) => {
    const todayKey = getLocalDateKey();
    setState((prev) => {
      const logs = normalizeLogsWithToday(prev.reviewLogs).map((log) => {
        if (log.date !== todayKey) return log;
        return {
          ...log,
          count: Math.max(0, log.count - 1),
          correctCount: Math.max(0, log.correctCount - (wasCorrectRating ? 1 : 0)),
        };
      });

      return {
        ...prev,
        cardSrsById: {
          ...prev.cardSrsById,
          [cardId]: previousSrs,
        },
        reviewLogs: logs,
      };
    });
  };

  const updateDeckLimits = (
    deckId: string,
    dailyNewLimit: number,
    dailyReviewLimit: number
  ) => {
    setState((prev) => ({
      ...prev,
      deckLimitsById: {
        ...prev.deckLimitsById,
        [deckId]: {
          dailyNewLimit: Math.max(1, Math.min(200, dailyNewLimit)),
          dailyReviewLimit: Math.max(1, Math.min(500, dailyReviewLimit)),
        },
      },
    }));
  };

  const createDeck = (
    title: string,
    subtitle: string,
    cards: NewWordPayload[]
  ): string => {
    const id = `deck-${Date.now()}`;
    const newCards: FlashcardItem[] = cards.map((c, idx) => ({
      id: `${id}-c${idx + 1}`,
      front: c.front.trim(),
      romanization: c.romanization.trim(),
      pos: c.pos.trim() || 'noun',
      difficulty: c.difficulty ?? 'medium',
      meaning: c.meaning.trim(),
      exampleKo: c.exampleKo?.trim() || `${c.front.trim()}을(를) 공부해요.`,
      exampleEn: c.exampleEn?.trim() || `Studying "${c.meaning.trim()}".`,
      note: c.note,
      srs: createInitialSrsState(),
    }));

    const newDeck: FlashcardDeck = {
      id,
      title: title.trim() || 'Custom Deck',
      subtitle: subtitle.trim() || 'Imported Korean vocabulary deck',
      category: 'Custom',
      source: 'custom',
      dailyNewLimit: state.settings.defaultNewLimit,
      dailyReviewLimit: state.settings.defaultReviewLimit,
      cards: newCards,
    };

    setState((prev) => ({
      ...prev,
      customDecks: [newDeck, ...prev.customDecks],
    }));

    return id;
  };

  const importCardsToDeck = (deckId: string, cards: NewWordPayload[]): number => {
    const target = allDecks.find((d) => d.id === deckId);
    if (!target) return 0;

    const existing = new Set(target.cards.map((c) => c.front.trim()));
    const additions: FlashcardItem[] = [];
    for (const item of cards) {
      const front = item.front.trim();
      if (!front || existing.has(front)) continue;
      existing.add(front);
      additions.push({
        id: `${deckId}-imp-${Date.now()}-${additions.length}`,
        front,
        romanization: item.romanization.trim(),
        pos: item.pos.trim() || 'noun',
        difficulty: item.difficulty ?? 'medium',
        meaning: item.meaning.trim(),
        exampleKo: item.exampleKo?.trim() || '',
        exampleEn: item.exampleEn?.trim() || '',
        note: item.note,
        srs: createInitialSrsState(),
      });
    }

    if (additions.length === 0) return 0;

    setState((prev) => ({
      ...prev,
      addedCardsByDeckId: {
        ...prev.addedCardsByDeckId,
        [deckId]: [...additions, ...(prev.addedCardsByDeckId[deckId] ?? [])],
      },
    }));

    return additions.length;
  };

  const isWordInSavedDeck = (front: string): boolean => {
    const saved = allDecks.find((d) => d.id === 'saved-from-exams');
    if (!saved) return false;
    return saved.cards.some((c) => c.front.trim() === front.trim());
  };

  const saveWordToSavedDeck = (word: NewWordPayload): boolean => {
    const front = word.front.trim();
    if (!front || isWordInSavedDeck(front)) return false;

    const newCard: FlashcardItem = {
      id: `sfe-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      front,
      romanization: word.romanization,
      pos: word.pos || 'noun',
      difficulty: word.difficulty ?? 'medium',
      meaning: word.meaning,
      exampleKo: word.exampleKo || '',
      exampleEn: word.exampleEn || '',
      note: word.note,
      srs: createInitialSrsState(),
    };

    setState((prev) => ({
      ...prev,
      addedCardsByDeckId: {
        ...prev.addedCardsByDeckId,
        'saved-from-exams': [
          newCard,
          ...(prev.addedCardsByDeckId['saved-from-exams'] ?? []),
        ],
      },
    }));

    return true;
  };

  const toggleBookmarkVocab = (vocabId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedVocabIds.includes(vocabId);
      return {
        ...prev,
        bookmarkedVocabIds: exists
          ? prev.bookmarkedVocabIds.filter((id) => id !== vocabId)
          : [...prev.bookmarkedVocabIds, vocabId],
      };
    });
  };

  const toggleBookmarkGrammar = (grammarId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedGrammarIds.includes(grammarId);
      return {
        ...prev,
        bookmarkedGrammarIds: exists
          ? prev.bookmarkedGrammarIds.filter((id) => id !== grammarId)
          : [...prev.bookmarkedGrammarIds, grammarId],
      };
    });
  };

  const updateSettings = (partial: Partial<UserSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  };

  const exportBackupJson = (): string => {
    return JSON.stringify(state, null, 2);
  };

  const importBackupJson = (jsonText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonText) as PersistedAppState;
      if (!parsed || !parsed.settings) {
        return { ok: false, error: 'Invalid TOPIK Prep backup format.' };
      }
      setState({
        version: 2,
        attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
        bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
          ? parsed.bookmarkedQuestionIds
          : [],
        cardSrsById: parsed.cardSrsById ?? {},
        deckLimitsById: parsed.deckLimitsById ?? {},
        customDecks: Array.isArray(parsed.customDecks) ? parsed.customDecks : [],
        addedCardsByDeckId: parsed.addedCardsByDeckId ?? {},
        reviewLogs: normalizeLogsWithToday(
          Array.isArray(parsed.reviewLogs) ? parsed.reviewLogs : []
        ),
        bookmarkedVocabIds: Array.isArray(parsed.bookmarkedVocabIds)
          ? parsed.bookmarkedVocabIds
          : [],
        bookmarkedGrammarIds: Array.isArray(parsed.bookmarkedGrammarIds)
          ? parsed.bookmarkedGrammarIds
          : [],
        settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON file.' };
    }
  };

  const resetAllProgress = () => {
    const fresh = createDefaultState();
    setState({
      ...fresh,
      reviewLogs: normalizeLogsWithToday(fresh.reviewLogs),
    });
  };

  return (
    <AppStateContext.Provider
      value={{
        state,
        externalDataLoaded,
        allExams,
        allDecks,
        vocabIndex,
        vocabMap,
        allGrammarGuides,
        dataStats,
        recordAttempt,
        toggleBookmarkQuestion,
        rateFlashcard,
        restoreFlashcardState,
        updateDeckLimits,
        createDeck,
        importCardsToDeck,
        saveWordToSavedDeck,
        isWordInSavedDeck,
        toggleBookmarkVocab,
        toggleBookmarkGrammar,
        updateSettings,
        exportBackupJson,
        importBackupJson,
        resetAllProgress,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
}
