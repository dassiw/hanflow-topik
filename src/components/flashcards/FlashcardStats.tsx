import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { summarizeCards } from '../../utils/srs';
import { MasteryDonut, WeeklyActivityChart } from '../common/Charts';
import { CircleIconButton, TopBar } from '../common/TopBar';

interface FlashcardStatsProps {
  onBack: () => void;
}

export function FlashcardStats({ onBack }: FlashcardStatsProps) {
  const { state, allDecks } = useAppState();
  const [selectedDeckId, setSelectedDeckId] = useState<string>('all');

  const summary = useMemo(() => {
    const cards =
      selectedDeckId === 'all'
        ? allDecks.flatMap((d) => d.cards)
        : allDecks.find((d) => d.id === selectedDeckId)?.cards ?? [];
    return summarizeCards(cards);
  }, [allDecks, selectedDeckId]);

  const totalReviewed = state.reviewLogs.reduce((acc, l) => acc + l.count, 0);

  let streak = 0;
  const reversed = [...state.reviewLogs].reverse();
  for (let i = 0; i < reversed.length; i += 1) {
    if (reversed[i].count > 0) {
      streak += 1;
    } else if (i === 0) {
      continue;
    } else {
      break;
    }
  }

  return (
    <div className="flex flex-col min-h-dvh sm:min-h-[calc(100dvh-2rem)] bg-[#F5F6FA]">
      <TopBar
        left={
          <CircleIconButton onClick={onBack} label="Back to Flashcards">
            <ArrowLeft className="w-5 h-5" />
          </CircleIconButton>
        }
        center={<span className="text-sm font-bold text-slate-900">Retention & Stats</span>}
      />

      <div className="flex-1 px-4 pb-8 space-y-4 overflow-y-auto">
        {/* Deck Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSelectedDeckId('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
              selectedDeckId === 'all'
                ? 'bg-[#2563EB] text-white border-[#2563EB]'
                : 'bg-white text-slate-600 border-[#EAEDF3]'
            }`}
          >
            All Decks
          </button>
          {allDecks.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedDeckId(d.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
                selectedDeckId === d.id
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-white text-slate-600 border-[#EAEDF3]'
              }`}
            >
              {d.title}
            </button>
          ))}
        </div>

        {/* Overall Mastery Card */}
        <div className="bg-white rounded-[26px] border border-[#EAEDF3] p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
              Overall Mastery
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              {summary.masteredCount.toLocaleString()} / {summary.total.toLocaleString()} Mastered
            </h2>
            <p className="text-xs text-slate-500">
              {summary.dueCount.toLocaleString()} cards ready to study now
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFFBEB] border border-[#FCD34D] text-[#D97706] text-xs font-semibold mt-1">
              <Flame className="w-3.5 h-3.5" /> {streak}-Day Streak
            </div>
          </div>
          <MasteryDonut percent={summary.masteryPercent} label="Mastery" />
        </div>

        {/* Card Lifecycle Stages (2x2) */}
        <div className="bg-white rounded-[24px] border border-[#EAEDF3] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Card Lifecycle Stages</h3>
            <span className="text-xs text-slate-400">
              {summary.total.toLocaleString()} total
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#2563EB]">New</span>
                <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
              </div>
              <p className="text-xl font-bold text-[#1E3A8A] mt-1">
                {summary.newCount.toLocaleString()}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFBEB] border border-[#FCD34D] p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#D97706]">Learning</span>
                <Clock className="w-3.5 h-3.5 text-[#D97706]" />
              </div>
              <p className="text-xl font-bold text-[#92400E] mt-1">
                {summary.learningCount.toLocaleString()}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F5F3FF] border border-[#C4B5FD] p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#7C3AED]">Review</span>
                <Layers className="w-3.5 h-3.5 text-[#7C3AED]" />
              </div>
              <p className="text-xl font-bold text-[#5B21B6] mt-1">
                {summary.reviewCount.toLocaleString()}
              </p>
            </div>

            <div className="rounded-2xl bg-[#ECFDF5] border border-[#6EE7B7] p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#059669]">Mastered</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
              </div>
              <p className="text-xl font-bold text-[#065F46] mt-1">
                {summary.masteredCount.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Key Retention Metrics */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-white rounded-2xl border border-[#EAEDF3] p-3 text-center">
            <p className="text-[11px] font-medium text-slate-500">Due Now</p>
            <p className="text-lg font-bold text-[#2563EB] mt-0.5">
              {summary.dueCount.toLocaleString()}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[#EAEDF3] p-3 text-center">
            <p className="text-[11px] font-medium text-slate-500">Avg Interval</p>
            <p className="text-lg font-bold text-slate-900 mt-0.5">
              {summary.avgIntervalDays}d
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[#EAEDF3] p-3 text-center">
            <p className="text-[11px] font-medium text-slate-500">7d Reviews</p>
            <p className="text-lg font-bold text-slate-900 mt-0.5">{totalReviewed}</p>
          </div>
        </div>

        {/* 7-Day Review Activity Bar Chart */}
        <div className="bg-white rounded-[24px] border border-[#EAEDF3] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-[#2563EB]" />
              <h3 className="text-sm font-bold text-slate-900">
                7-Day Review Activity
              </h3>
            </div>
            <span className="text-xs font-medium text-slate-500">Cards / day</span>
          </div>
          <WeeklyActivityChart logs={state.reviewLogs} />
        </div>
      </div>
    </div>
  );
}
