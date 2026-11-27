import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  RotateCcw,
  Sparkles,
  Undo2,
  Volume2,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import type {
  FlashcardDeck,
  FlashcardItem,
  SrsRating,
  SrsState,
  StudyMode,
} from '../../types';
import { getIntervalPreview } from '../../utils/srs';
import { speakKorean } from '../../utils/tts';
import { PillBadge } from '../common/PillBadge';
import { CircleIconButton, TopBar } from '../common/TopBar';

interface HistoryEntry {
  cardId: string;
  previousIndex: number;
  previousSrs: SrsState;
  rating: SrsRating;
}

interface FlashcardSessionProps {
  deck: FlashcardDeck;
  queue: FlashcardItem[];
  mode: StudyMode;
  onExit: () => void;
  onOpenStats: () => void;
}

const MODE_LABELS: Record<StudyMode, string> = {
  due: 'Study Due',
  all: 'Study All',
  native: 'Native Mode',
};

const STAGE_TONE: Record<
  FlashcardItem['srs']['stage'],
  'blue' | 'amber' | 'purple' | 'mint'
> = {
  new: 'blue',
  learning: 'amber',
  review: 'purple',
  mastered: 'mint',
};

export function FlashcardSession({
  deck,
  queue,
  mode,
  onExit,
  onOpenStats,
}: FlashcardSessionProps) {
  const { state, allDecks, rateFlashcard, restoreFlashcardState } = useAppState();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [ratingCounts, setRatingCounts] = useState<Record<SrsRating, number>>({
    again: 0,
    hard: 0,
    good: 0,
    easy: 0,
  });

  // Always pull freshest card object from hydrated deck state
  const liveDeck = allDecks.find((d) => d.id === deck.id) ?? deck;
  const sessionItem = queue[currentIndex];
  const liveCard = sessionItem
    ? liveDeck.cards.find((c) => c.id === sessionItem.id) ?? sessionItem
    : null;

  const isDone = currentIndex >= queue.length || !liveCard;

  useEffect(() => {
    if (!isDone && liveCard && state.settings.autoPlayAudio) {
      speakKorean(liveCard.front);
    }
  }, [currentIndex, isDone, liveCard?.id, state.settings.autoPlayAudio]);

  const handleRate = (rating: SrsRating) => {
    if (!liveCard) return;
    const prevSrsSnapshot = { ...liveCard.srs };
    rateFlashcard(liveDeck.id, liveCard.id, rating);

    setHistory((prev) => [
      ...prev,
      {
        cardId: liveCard.id,
        previousIndex: currentIndex,
        previousSrs: prevSrsSnapshot,
        rating,
      },
    ]);
    setRatingCounts((prev) => ({ ...prev, [rating]: prev[rating] + 1 }));
    setIsFlipped(false);
    setCurrentIndex((i) => i + 1);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    restoreFlashcardState(
      liveDeck.id,
      last.cardId,
      last.previousSrs,
      last.rating !== 'again'
    );
    setHistory((prev) => prev.slice(0, -1));
    setRatingCounts((prev) => ({
      ...prev,
      [last.rating]: Math.max(0, prev[last.rating] - 1),
    }));
    setCurrentIndex(last.previousIndex);
    setIsFlipped(false);
  };

  if (queue.length === 0) {
    return (
      <div className="flex flex-col min-h-dvh sm:min-h-[calc(100dvh-2rem)] bg-[#F5F6FA]">
        <TopBar
          left={
            <CircleIconButton onClick={onExit} label="Back to decks">
              <ArrowLeft className="w-5 h-5" />
            </CircleIconButton>
          }
          center={<span className="text-sm font-bold text-slate-900 truncate">{liveDeck.title}</span>}
        />
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#ECFDF5] border border-[#6EE7B7] text-[#059669] flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">All caught up!</h2>
            <p className="text-sm text-slate-500 mt-1">
              No due cards right now in {liveDeck.title}. Try “Study All” or check your Stats.
            </p>
          </div>
          <div className="flex items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={onOpenStats}
              className="px-4 py-2.5 rounded-full border border-[#EAEDF3] bg-white text-slate-700 text-xs font-semibold cursor-pointer"
            >
              View Stats
            </button>
            <button
              type="button"
              onClick={onExit}
              className="px-5 py-2.5 rounded-full bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
            >
              Back to Decks
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isDone) {
    const totalReviewed = history.length;
    return (
      <div className="flex flex-col min-h-dvh sm:min-h-[calc(100dvh-2rem)] bg-[#F5F6FA]">
        <TopBar
          left={
            <CircleIconButton onClick={onExit} label="Back to decks">
              <ArrowLeft className="w-5 h-5" />
            </CircleIconButton>
          }
          center={<span className="text-sm font-bold text-slate-900">Session Complete</span>}
          right={
            <CircleIconButton
              onClick={handleUndo}
              disabled={history.length === 0}
              label="Undo last rating"
            >
              <Undo2 className="w-4.5 h-4.5" />
            </CircleIconButton>
          }
        />

        <div className="flex-1 px-5 py-8 flex flex-col justify-center space-y-5">
          <div className="bg-white rounded-[28px] border border-[#EAEDF3] p-6 text-center shadow-[0_6px_24px_rgba(15,23,42,0.05)] space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#ECFDF5] border border-[#6EE7B7] text-[#059669] flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Great Review!</h2>
              <p className="text-xs text-slate-500 mt-1">
                You completed {totalReviewed} cards in {liveDeck.title}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2 pt-2">
              <div className="rounded-2xl bg-[#FEF2F2] border border-[#FCA5A5] py-2.5">
                <p className="text-[11px] font-semibold text-[#DC2626]">Again</p>
                <p className="text-base font-bold text-[#DC2626]">{ratingCounts.again}</p>
              </div>
              <div className="rounded-2xl bg-[#FFFBEB] border border-[#FCD34D] py-2.5">
                <p className="text-[11px] font-semibold text-[#D97706]">Hard</p>
                <p className="text-base font-bold text-[#D97706]">{ratingCounts.hard}</p>
              </div>
              <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] py-2.5">
                <p className="text-[11px] font-semibold text-[#2563EB]">Good</p>
                <p className="text-base font-bold text-[#2563EB]">{ratingCounts.good}</p>
              </div>
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#6EE7B7] py-2.5">
                <p className="text-[11px] font-semibold text-[#059669]">Easy</p>
                <p className="text-base font-bold text-[#059669]">{ratingCounts.easy}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onOpenStats}
              className="py-3 rounded-full border border-[#EAEDF3] bg-white text-slate-800 text-sm font-semibold cursor-pointer"
            >
              Open Stats
            </button>
            <button
              type="button"
              onClick={onExit}
              className="py-3 rounded-full bg-[#2563EB] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(37,99,235,0.28)] cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  const showRomanization =
    mode !== 'native' && state.settings.showRomanization && Boolean(liveCard.romanization);
  const isLongFront = liveCard.front.length > 14;

  const ratingButtons: {
    rating: SrsRating;
    label: string;
    classes: string;
  }[] = [
    {
      rating: 'again',
      label: 'Again',
      classes: 'bg-[#FEF2F2] text-[#DC2626] border-[#FCA5A5] hover:bg-rose-100',
    },
    {
      rating: 'hard',
      label: 'Hard',
      classes: 'bg-[#FFFBEB] text-[#D97706] border-[#FCD34D] hover:bg-amber-100',
    },
    {
      rating: 'good',
      label: 'Good',
      classes: 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE] hover:bg-blue-100',
    },
    {
      rating: 'easy',
      label: 'Easy',
      classes: 'bg-[#ECFDF5] text-[#059669] border-[#6EE7B7] hover:bg-emerald-100',
    },
  ];

  return (
    <div className="flex flex-col min-h-dvh sm:min-h-[calc(100dvh-2rem)] bg-[#F5F6FA]">
      <TopBar
        left={
          <CircleIconButton onClick={onExit} label="Exit study session">
            <ArrowLeft className="w-5 h-5" />
          </CircleIconButton>
        }
        center={
          <div className="flex items-center gap-1.5">
            <PillBadge tone={mode === 'native' ? 'purple' : 'blue'}>
              {MODE_LABELS[mode]}
            </PillBadge>
            <span className="text-xs font-bold text-slate-700 tabular-nums">
              {currentIndex + 1} / {queue.length}
            </span>
          </div>
        }
        right={
          <CircleIconButton
            onClick={handleUndo}
            disabled={history.length === 0}
            label="Undo last rating"
          >
            <Undo2 className="w-4.5 h-4.5" />
          </CircleIconButton>
        }
      />

      {/* Progress strip */}
      <div className="px-4 pb-3">
        <div className="h-1.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
          <div
            className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / queue.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Interactive Flip Card */}
      <div className="flex-1 px-4 flex flex-col justify-center pb-6">
        <div
          role="button"
          tabIndex={0}
          onClick={() => setIsFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              setIsFlipped((f) => !f);
            }
          }}
          className="perspective w-full cursor-pointer select-none"
        >
          <div
            className={`relative w-full min-h-[380px] transition-transform duration-500 preserve-3d ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front Face */}
            <div className="absolute inset-0 backface-hidden bg-white rounded-[30px] border border-[#EAEDF3] shadow-[0_12px_32px_rgba(15,23,42,0.06)] p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <PillBadge tone="blue">{liveCard.pos}</PillBadge>
                  <PillBadge tone={STAGE_TONE[liveCard.srs.stage]}>
                    {liveCard.srs.stage}
                  </PillBadge>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakKorean(liveCard.front);
                  }}
                  aria-label="Listen to Korean word"
                  className="w-9 h-9 rounded-full bg-[#F5F6FA] border border-[#EAEDF3] text-slate-600 hover:text-[#2563EB] flex items-center justify-center cursor-pointer"
                >
                  <Volume2 className="w-4.5 h-4.5" />
                </button>
              </div>

              <div className="text-center space-y-2 my-auto py-4">
                <p
                  className={`font-kr font-bold text-slate-900 leading-snug ${
                    isLongFront ? 'text-2xl' : 'text-4xl tracking-tight'
                  }`}
                >
                  {liveCard.front}
                </p>
                {showRomanization && (
                  <p className="text-sm font-medium text-slate-400">
                    [{liveCard.romanization}]
                  </p>
                )}
                {mode === 'native' && (
                  <p className="text-[11px] font-medium text-[#7C3AED] pt-1">
                    Native prompt · Romanization hidden
                  </p>
                )}
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-400">
                <Eye className="w-3.5 h-3.5" />
                <span>Tap card to reveal answer</span>
              </div>
            </div>

            {/* Back Face */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 bg-white rounded-[30px] border border-[#BFDBFE] shadow-[0_12px_32px_rgba(37,99,235,0.10)] p-6 flex flex-col justify-between overflow-y-auto">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <PillBadge tone="blue">{liveCard.pos}</PillBadge>
                  <PillBadge tone="neutral">{liveCard.difficulty}</PillBadge>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakKorean(liveCard.exampleKo || liveCard.front);
                  }}
                  aria-label="Listen to example"
                  className="w-9 h-9 rounded-full bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center cursor-pointer"
                >
                  <Volume2 className="w-4.5 h-4.5" />
                </button>
              </div>

              <div className="space-y-3 my-auto py-2">
                <div className="text-center">
                  <p
                    className={`font-kr font-bold text-slate-900 ${
                      isLongFront ? 'text-lg' : 'text-2xl'
                    }`}
                  >
                    {liveCard.front}
                  </p>
                  {liveCard.romanization && (
                    <p className="text-xs text-slate-400 mt-0.5">
                      [{liveCard.romanization}]
                    </p>
                  )}
                  <p className="text-lg font-bold text-[#2563EB] mt-2 leading-snug">
                    {liveCard.meaning}
                  </p>
                </div>

                {liveCard.exampleKo && (
                  <div className="bg-[#F5F6FA] rounded-2xl border border-[#EAEDF3] p-3 space-y-1">
                    <p className="font-kr text-xs font-medium text-slate-900 leading-relaxed">
                      {liveCard.exampleKo}
                    </p>
                    {liveCard.exampleEn && (
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {liveCard.exampleEn}
                      </p>
                    )}
                  </div>
                )}

                {liveCard.note && (
                  <div className="bg-[#EFF6FF]/60 rounded-2xl border border-[#BFDBFE]/60 px-3 py-2 text-xs text-slate-700 leading-relaxed">
                    {liveCard.note}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
                <RotateCcw className="w-3 h-3" />
                <span>Tap card to flip back</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grading Controls */}
      <div className="px-4 pb-6 pt-2">
        {!isFlipped ? (
          <button
            type="button"
            onClick={() => setIsFlipped(true)}
            className="w-full py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-[0_6px_20px_rgba(37,99,235,0.28)] transition cursor-pointer"
          >
            Show Answer
          </button>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {ratingButtons.map(({ rating, label, classes }) => (
              <button
                key={rating}
                type="button"
                onClick={() => handleRate(rating)}
                className={`py-2.5 px-1 rounded-2xl border flex flex-col items-center justify-center transition active:scale-95 cursor-pointer ${classes}`}
              >
                <span className="text-xs font-bold">{label}</span>
                <span className="text-[10px] opacity-80 mt-0.5">
                  {getIntervalPreview(liveCard.srs, rating)}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
