import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { VOCAB_LIBRARY } from '../../data/learning';
import { speakKorean } from '../../utils/tts';
import { PillBadge } from '../common/PillBadge';
import { CircleIconButton, TopBar } from '../common/TopBar';

interface QuizWordItem {
  id: string;
  hangul: string;
  romanization: string;
  meaning: string;
  pos: string;
}

interface QuizQuestion {
  target: QuizWordItem;
  options: QuizWordItem[];
  correctIndex: number;
}

function buildQuizQuestions(
  words: QuizWordItem[],
  distractorPool: QuizWordItem[],
  limit = 10
): QuizQuestion[] {
  const pool = distractorPool.length >= 4 ? distractorPool : words;
  const shuffled = [...words].sort(() => Math.random() - 0.5).slice(0, limit);
  return shuffled.map((target) => {
    const distractors = pool
      .filter((w) => w.id !== target.id && w.meaning !== target.meaning)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const allOptions = [target, ...distractors].sort(() => Math.random() - 0.5);
    return {
      target,
      options: allOptions,
      correctIndex: allOptions.findIndex((o) => o.id === target.id),
    };
  });
}

interface ActiveQuizProps {
  title: string;
  initialWords: QuizWordItem[];
  distractorPool: QuizWordItem[];
  onExit: () => void;
}

function ActiveQuizSession({
  title,
  initialWords,
  distractorPool,
  onExit,
}: ActiveQuizProps) {
  const { state } = useAppState();
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    buildQuizQuestions(initialWords, distractorPool, Math.min(10, initialWords.length))
  );
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [missedWords, setMissedWords] = useState<QuizWordItem[]>([]);

  const isDone = index >= questions.length;
  const current = questions[index];

  const handleChoose = (optIdx: number) => {
    if (selected !== null || !current) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setCorrectCount((c) => c + 1);
    } else {
      setWrongCount((w) => w + 1);
      setMissedWords((prev) => [...prev, current.target]);
    }
  };

  const handleNext = () => {
    setSelected(null);
    setIndex((i) => i + 1);
  };

  const restartWithWords = (words: QuizWordItem[]) => {
    setQuestions(
      buildQuizQuestions(words, distractorPool, Math.min(10, words.length))
    );
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setWrongCount(0);
    setMissedWords([]);
  };

  if (isDone) {
    const pct =
      questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
    return (
      <div className="flex flex-col min-h-dvh sm:min-h-[calc(100dvh-2rem)] bg-[#F5F6FA]">
        <TopBar
          left={
            <CircleIconButton onClick={onExit} label="Back to Quizzes">
              <ArrowLeft className="w-5 h-5" />
            </CircleIconButton>
          }
          center={<span className="text-sm font-bold text-slate-900">Quiz Result</span>}
        />

        <div className="flex-1 px-5 py-8 flex flex-col justify-center space-y-5">
          <div className="bg-white rounded-[28px] border border-[#EAEDF3] p-6 text-center shadow-[0_6px_24px_rgba(15,23,42,0.05)] space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center mx-auto">
              <Trophy className="w-8 h-8" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">{title}</p>
              <h2 className="text-3xl font-bold text-slate-900 mt-1">{pct}%</h2>
              <p className="text-xs text-slate-500 mt-1">
                {correctCount} correct · {wrongCount} incorrect
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#6EE7B7] py-3">
                <p className="text-xs font-semibold text-[#059669]">Correct</p>
                <p className="text-xl font-bold text-[#059669]">{correctCount}</p>
              </div>
              <div className="rounded-2xl bg-[#FEF2F2] border border-[#FCA5A5] py-3">
                <p className="text-xs font-semibold text-[#DC2626]">Incorrect</p>
                <p className="text-xl font-bold text-[#DC2626]">{wrongCount}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {missedWords.length > 0 && (
              <button
                type="button"
                onClick={() => restartWithWords(missedWords)}
                className="w-full py-3 rounded-full bg-[#FFFBEB] border border-[#FCD34D] text-[#D97706] text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Retry {missedWords.length} Missed Words
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              className="w-full py-3 rounded-full bg-[#2563EB] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(37,99,235,0.28)] cursor-pointer"
            >
              Back to Learning
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-dvh sm:min-h-[calc(100dvh-2rem)] bg-[#F5F6FA]">
      <TopBar
        left={
          <CircleIconButton onClick={onExit} label="Exit quiz">
            <ArrowLeft className="w-5 h-5" />
          </CircleIconButton>
        }
        center={
          <span className="text-xs font-bold text-slate-700">
            {index + 1} / {questions.length}
          </span>
        }
        right={
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ECFDF5] border border-[#6EE7B7] text-[#059669] text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" /> {correctCount}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FCA5A5] text-[#DC2626] text-xs font-bold">
              <XCircle className="w-3.5 h-3.5" /> {wrongCount}
            </span>
          </div>
        }
      />

      {/* Linear Progress Bar */}
      <div className="px-4 pb-3">
        <div className="h-2 w-full rounded-full bg-slate-200/80 overflow-hidden">
          <div
            className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
            style={{ width: `${((index + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Prompt Card */}
      <div className="flex-1 px-4 pb-6 flex flex-col justify-between space-y-4">
        <div className="bg-white rounded-[28px] border border-[#EAEDF3] p-6 shadow-[0_6px_22px_rgba(15,23,42,0.04)] text-center space-y-2.5 relative">
          <div className="flex items-center justify-between">
            <PillBadge tone="blue">{current.target.pos}</PillBadge>
            <button
              type="button"
              onClick={() => speakKorean(current.target.hangul)}
              aria-label="Listen to word"
              className="w-9 h-9 rounded-full bg-[#F5F6FA] border border-[#EAEDF3] text-slate-600 hover:text-[#2563EB] flex items-center justify-center cursor-pointer"
            >
              <Volume2 className="w-4.5 h-4.5" />
            </button>
          </div>
          <p className="font-kr text-3xl font-bold text-slate-900 pt-2">
            {current.target.hangul}
          </p>
          {state.settings.showRomanization && current.target.romanization && (
            <p className="text-sm font-medium text-slate-400">
              [{current.target.romanization}]
            </p>
          )}
          <p className="text-xs text-slate-500 pt-1">
            Choose the accurate English meaning
          </p>
        </div>

        {/* 4 Multiple Choice Meaning Options */}
        <div className="space-y-2.5">
          {current.options.map((opt, optIdx) => {
            const isPicked = selected === optIdx;
            const isRight = optIdx === current.correctIndex;
            const isRevealed = selected !== null;

            let style =
              'bg-white border-[#EAEDF3] text-slate-800 hover:border-blue-300';
            if (isRevealed) {
              if (isRight) {
                style = 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]';
              } else if (isPicked && !isRight) {
                style = 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]';
              } else {
                style = 'bg-white/60 border-[#EAEDF3] text-slate-400';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isRevealed}
                onClick={() => handleChoose(optIdx)}
                className={`w-full text-left rounded-[20px] border p-4 shadow-xs transition flex items-center justify-between gap-3 cursor-pointer ${style}`}
              >
                <span className="text-sm font-semibold">{opt.meaning}</span>
                {isRevealed && isRight && (
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                )}
                {isRevealed && isPicked && !isRight && (
                  <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={selected === null}
          onClick={handleNext}
          className="w-full py-3.5 rounded-full bg-[#2563EB] disabled:bg-slate-200 disabled:text-slate-400 text-white text-sm font-semibold shadow-[0_6px_18px_rgba(37,99,235,0.25)] disabled:shadow-none inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
        >
          <span>{index === questions.length - 1 ? 'See Results' : 'Next Word'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function VocabQuizSelector({
  onStartFullScreen,
}: {
  onStartFullScreen: (active: boolean) => void;
}) {
  const { allDecks, vocabIndex } = useAppState();
  const [activeQuiz, setActiveQuiz] = useState<{
    title: string;
    words: QuizWordItem[];
    pool: QuizWordItem[];
  } | null>(null);

  if (activeQuiz) {
    return (
      <ActiveQuizSession
        title={activeQuiz.title}
        initialWords={activeQuiz.words}
        distractorPool={activeQuiz.pool}
        onExit={() => {
          setActiveQuiz(null);
          onStartFullScreen(false);
        }}
      />
    );
  }

  const curatedItems: QuizWordItem[] = VOCAB_LIBRARY.map((w) => ({
    id: w.id,
    hangul: w.hangul,
    romanization: w.romanization,
    meaning: w.meaning,
    pos: w.pos,
  }));

  const ttmikDeck = allDecks.find((d) => d.id === 'anki-ttmik-500');
  const hanjaDeck = allDecks.find((d) => d.id === 'anki-evita-hanja');

  const toQuizFromDeck = (deckId: string): QuizWordItem[] => {
    const deck = allDecks.find((d) => d.id === deckId);
    if (!deck) return [];
    return deck.cards.map((c) => ({
      id: c.id,
      hangul: c.front,
      romanization: c.romanization,
      meaning: c.meaning,
      pos: c.pos,
    }));
  };

  const toQuizFromVocab = (minRank: number, maxRank: number): QuizWordItem[] =>
    vocabIndex
      .filter((v) => v.n >= minRank && v.n <= maxRank)
      .map((v) => ({
        id: v.id,
        hangul: v.w,
        romanization: v.h ? `Hanja ${v.h}` : `#${v.n}`,
        meaning: v.e,
        pos: v.p,
      }));

  const presets = [
    {
      id: 'all',
      title: 'Curated Core Vocabulary Quiz',
      subtitle: '10 random Korean words from the curated library',
      badge: '10 Questions',
      tone: 'blue' as const,
      getWords: () => curatedItems,
      getPool: () => curatedItems,
    },
    ...(ttmikDeck
      ? [
          {
            id: 'ttmik-500',
            title: 'TTMIK First 500 Quiz',
            subtitle: 'Random 10-word drill from TTMIK 500 Anki deck',
            badge: 'Anki · 500 Words',
            tone: 'mint' as const,
            getWords: () => toQuizFromDeck('anki-ttmik-500'),
            getPool: () => toQuizFromDeck('anki-ttmik-500'),
          },
        ]
      : []),
    ...(vocabIndex.length > 0
      ? [
          {
            id: 'topik6000-essential',
            title: 'TOPIK 6000 Essential Quiz',
            subtitle: 'High-frequency words ranked #1–#500',
            badge: 'Anki · Top 500',
            tone: 'blue' as const,
            getWords: () => toQuizFromVocab(1, 500),
            getPool: () => toQuizFromVocab(1, 1000),
          },
          {
            id: 'topik6000-intermediate',
            title: 'TOPIK 6000 Intermediate Quiz',
            subtitle: 'Core TOPIK II words ranked #1001–#3000',
            badge: 'Anki · TOPIK II',
            tone: 'purple' as const,
            getWords: () => toQuizFromVocab(1001, 3000),
            getPool: () => toQuizFromVocab(1001, 3000),
          },
        ]
      : []),
    ...(hanjaDeck
      ? [
          {
            id: 'evita-hanja',
            title: 'Evita Korean Hanja Quiz',
            subtitle: 'Test Sino-Korean roots & meanings (314 characters)',
            badge: 'Anki · Hanja',
            tone: 'amber' as const,
            getWords: () => toQuizFromDeck('anki-evita-hanja'),
            getPool: () => toQuizFromDeck('anki-evita-hanja'),
          },
        ]
      : []),
    {
      id: 'action',
      title: 'Action Verbs Drill',
      subtitle: 'Practice high-frequency Korean action verbs',
      badge: 'Verbs',
      tone: 'amber' as const,
      getWords: () =>
        VOCAB_LIBRARY.filter((w) => w.categories.includes('action')).map((w) => ({
          id: w.id,
          hangul: w.hangul,
          romanization: w.romanization,
          meaning: w.meaning,
          pos: w.pos,
        })),
      getPool: () => curatedItems,
    },
  ];

  return (
    <div className="space-y-3">
      {presets.map((preset) => (
        <div
          key={preset.id}
          className="bg-white rounded-[24px] border border-[#EAEDF3] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] flex items-center justify-between gap-3"
        >
          <div className="min-w-0 space-y-1">
            <PillBadge tone={preset.tone}>{preset.badge}</PillBadge>
            <h3 className="text-base font-bold text-slate-900 pt-0.5">
              {preset.title}
            </h3>
            <p className="text-xs text-slate-500">{preset.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              const words = preset.getWords();
              const pool = preset.getPool();
              if (words.length === 0) return;
              setActiveQuiz({ title: preset.title, words, pool });
              onStartFullScreen(true);
            }}
            className="px-4 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center gap-1 shadow-[0_4px_12px_rgba(37,99,235,0.22)] shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Start
          </button>
        </div>
      ))}
    </div>
  );
}
