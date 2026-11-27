import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock,
  MinusCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import type { ExamAttempt, ExamQuestion, MockExam } from '../../types';
import { MasteryDonut, TimeSpentChart } from '../common/Charts';
import { PillBadge } from '../common/PillBadge';
import { CircleIconButton, TopBar } from '../common/TopBar';
import { ExplanationSheet } from './ExplanationSheet';

type ReviewFilter = 'all' | 'wrong' | 'correct' | 'skipped' | 'bookmarked';

interface ExamSummaryProps {
  exam: MockExam;
  attempt: ExamAttempt;
  onRetake: () => void;
  onBack: () => void;
}

export function ExamSummary({ exam, attempt, onRetake, onBack }: ExamSummaryProps) {
  const { state } = useAppState();
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [inspectQuestion, setInspectQuestion] = useState<ExamQuestion | null>(null);

  const timePoints = exam.questions.map((q) => {
    const picked = attempt.answers[q.id];
    const status: 'correct' | 'wrong' | 'skipped' =
      picked === undefined || picked === null
        ? 'skipped'
        : picked === q.correctIndex
        ? 'correct'
        : 'wrong';
    return {
      label: `Q${q.number}`,
      seconds: attempt.timeSpentByQuestion[q.id] ?? 0,
      status,
    };
  });

  const answeredCount = attempt.correctCount + attempt.wrongCount;
  const accuracyOfAnswered =
    answeredCount > 0 ? Math.round((attempt.correctCount / answeredCount) * 100) : 0;

  const filteredQuestions = exam.questions.filter((q) => {
    const picked = attempt.answers[q.id];
    const isSkipped = picked === undefined || picked === null;
    const isCorrect = !isSkipped && picked === q.correctIndex;
    const isWrong = !isSkipped && picked !== q.correctIndex;
    const isBookmarked = state.bookmarkedQuestionIds.includes(q.id);

    if (filter === 'wrong') return isWrong;
    if (filter === 'correct') return isCorrect;
    if (filter === 'skipped') return isSkipped;
    if (filter === 'bookmarked') return isBookmarked;
    return true;
  });

  const filters: { id: ReviewFilter; label: string }[] = [
    { id: 'all', label: `All (${exam.questions.length})` },
    { id: 'wrong', label: `Wrong (${attempt.wrongCount})` },
    { id: 'correct', label: `Correct (${attempt.correctCount})` },
    { id: 'skipped', label: `Skipped (${attempt.skippedCount})` },
    { id: 'bookmarked', label: 'Bookmarked' },
  ];

  const totalMin = Math.floor(attempt.totalSeconds / 60);
  const totalSec = attempt.totalSeconds % 60;

  return (
    <div className="flex flex-col min-h-dvh sm:min-h-[calc(100dvh-2rem)] bg-[#F5F6FA]">
      <TopBar
        left={
          <CircleIconButton onClick={onBack} label="Back to Practice">
            <ArrowLeft className="w-5 h-5" />
          </CircleIconButton>
        }
        center={
          <span className="text-sm font-bold text-slate-900">Exam Summary</span>
        }
        right={
          <CircleIconButton onClick={onRetake} label="Retake Exam" tone="blue">
            <RotateCcw className="w-4.5 h-4.5" />
          </CircleIconButton>
        }
      />

      <div className="flex-1 px-4 pb-8 space-y-4 overflow-y-auto">
        {/* Hero Score Card */}
        <div className="bg-white rounded-[26px] border border-[#EAEDF3] p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <PillBadge tone="blue">{exam.level}</PillBadge>
              <h2 className="font-kr text-base font-bold text-slate-900 mt-2 truncate">
                {exam.title}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">{exam.subtitle}</p>
              <div className="flex items-center gap-3 mt-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                  {totalMin}m {totalSec}s
                </span>
                <span>·</span>
                <span className="font-medium">
                  Attempted Accuracy: <strong>{accuracyOfAnswered}%</strong>
                </span>
              </div>
            </div>
            <MasteryDonut
              percent={attempt.scorePercent}
              color={attempt.scorePercent >= 70 ? '#059669' : '#2563EB'}
              label="Score"
            />
          </div>

          {/* Correct / Wrong / Skipped Counts */}
          <div className="grid grid-cols-3 gap-2.5 mt-4 pt-4 border-t border-slate-100">
            <div className="rounded-2xl bg-[#ECFDF5] border border-[#6EE7B7] p-2.5 text-center">
              <div className="flex items-center justify-center gap-1 text-[#059669] text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Correct
              </div>
              <p className="text-lg font-bold text-[#059669] mt-0.5">
                {attempt.correctCount}
              </p>
            </div>
            <div className="rounded-2xl bg-[#FEF2F2] border border-[#FCA5A5] p-2.5 text-center">
              <div className="flex items-center justify-center gap-1 text-[#DC2626] text-xs font-semibold">
                <XCircle className="w-3.5 h-3.5" /> Wrong
              </div>
              <p className="text-lg font-bold text-[#DC2626] mt-0.5">
                {attempt.wrongCount}
              </p>
            </div>
            <div className="rounded-2xl bg-[#FFFBEB] border border-[#FCD34D] p-2.5 text-center">
              <div className="flex items-center justify-center gap-1 text-[#D97706] text-xs font-semibold">
                <MinusCircle className="w-3.5 h-3.5" /> Skipped
              </div>
              <p className="text-lg font-bold text-[#D97706] mt-0.5">
                {attempt.skippedCount}
              </p>
            </div>
          </div>
        </div>

        {/* Time Spent Bar Chart */}
        <div className="bg-white rounded-[24px] border border-[#EAEDF3] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)]">
          <TimeSpentChart points={timePoints} />
        </div>

        {/* Filterable Question Review */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Question Review</h3>
            <span className="text-xs text-slate-500">Tap any item for AI Explain</span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] text-white border-[#2563EB]'
                      : 'bg-white text-slate-600 border-[#EAEDF3]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            {filteredQuestions.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#EAEDF3] p-6 text-center text-xs text-slate-500">
                No questions match this filter.
              </div>
            ) : (
              filteredQuestions.map((q) => {
                const picked = attempt.answers[q.id];
                const isSkipped = picked === undefined || picked === null;
                const isCorrect = !isSkipped && picked === q.correctIndex;
                const isBookmarked = state.bookmarkedQuestionIds.includes(q.id);
                const sec = attempt.timeSpentByQuestion[q.id] ?? 0;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setInspectQuestion(q)}
                    className="w-full text-left bg-white rounded-2xl border border-[#EAEDF3] p-3.5 shadow-xs hover:border-blue-300 transition flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-slate-900">
                          Q{q.number}
                        </span>
                        {isCorrect && <PillBadge tone="mint">Correct</PillBadge>}
                        {!isCorrect && !isSkipped && (
                          <PillBadge tone="coral">Wrong</PillBadge>
                        )}
                        {isSkipped && <PillBadge tone="amber">Skipped</PillBadge>}
                        <span className="text-[11px] text-slate-400">{sec}s</span>
                        {isBookmarked && (
                          <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-current" />
                        )}
                      </div>
                      <p className="font-kr text-sm text-slate-800 line-clamp-2">
                        {q.prompt}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[11px] font-semibold shrink-0">
                      <Sparkles className="w-3 h-3" /> Explain
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Footer actions */}
        <div className="grid grid-cols-2 gap-2.5 pt-2">
          <button
            type="button"
            onClick={onRetake}
            className="py-3 rounded-full border border-[#EAEDF3] bg-white text-slate-800 text-sm font-semibold cursor-pointer"
          >
            Retake Exam
          </button>
          <button
            type="button"
            onClick={onBack}
            className="py-3 rounded-full bg-[#2563EB] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(37,99,235,0.28)] cursor-pointer"
          >
            Back to Practice
          </button>
        </div>
      </div>

      {inspectQuestion && (
        <ExplanationSheet
          question={inspectQuestion}
          selectedOptionIndex={attempt.answers[inspectQuestion.id] ?? null}
          onClose={() => setInspectQuestion(null)}
        />
      )}
    </div>
  );
}
