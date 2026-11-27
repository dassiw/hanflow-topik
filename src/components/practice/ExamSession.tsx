import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Headphones,
  LayoutGrid,
  Pause,
  Play,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import type { ExamAttempt, MockExam } from '../../types';
import { speakKorean } from '../../utils/tts';
import { PillBadge } from '../common/PillBadge';
import { CircleIconButton, TopBar } from '../common/TopBar';
import { ExplanationSheet } from './ExplanationSheet';

interface ExamSessionProps {
  exam: MockExam;
  onExit: () => void;
  onComplete: (attempt: ExamAttempt) => void;
}

const OPTION_CIRCLES = ['①', '②', '③', '④'];

function formatClock(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ExamSession({ exam, onExit, onComplete }: ExamSessionProps) {
  const { state, toggleBookmarkQuestion, recordAttempt } = useAppState();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [timeSpentByQuestion, setTimeSpentByQuestion] = useState<Record<string, number>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(exam.durationMinutes * 60);
  const [isPaused, setIsPaused] = useState(false);
  const [instantFeedback, setInstantFeedback] = useState(
    state.settings.instantFeedbackDefault
  );
  const [showExplanation, setShowExplanation] = useState(false);
  const [showNavGrid, setShowNavGrid] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  const questions = exam.questions;
  const currentQ = questions[currentIndex];
  const currentQIdRef = useRef(currentQ.id);
  currentQIdRef.current = currentQ.id;

  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;

  useEffect(() => {
    setShowTranscript(false);
  }, [currentIndex]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (isPausedRef.current) return;
      setRemainingSeconds((prev) => Math.max(0, prev - 1));
      const activeId = currentQIdRef.current;
      setTimeSpentByQuestion((prev) => ({
        ...prev,
        [activeId]: (prev[activeId] ?? 0) + 1,
      }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const selectedChoice = answers[currentQ.id] ?? null;
  const isAnswered = selectedChoice !== null;
  const isBookmarked = state.bookmarkedQuestionIds.includes(currentQ.id);

  const handleSelectOption = (optIdx: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optIdx,
    }));
  };

  const handleFinish = () => {
    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;
    let totalSeconds = 0;

    for (const q of questions) {
      const picked = answers[q.id];
      const qSec = timeSpentByQuestion[q.id] ?? 0;
      totalSeconds += qSec;
      if (picked === undefined || picked === null) {
        skippedCount += 1;
      } else if (picked === q.correctIndex) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    }

    const scorePercent = Math.round((correctCount / questions.length) * 100);
    const attempt: ExamAttempt = {
      id: `att-${Date.now()}`,
      examId: exam.id,
      completedAt: new Date().toISOString(),
      answers,
      timeSpentByQuestion,
      totalSeconds,
      scorePercent,
      correctCount,
      wrongCount,
      skippedCount,
    };

    recordAttempt(attempt);
    onComplete(attempt);
  };

  const handleNextOrFinish = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      handleFinish();
    }
  };

  const handleSkip = () => {
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: prev[currentQ.id] ?? null,
    }));
    handleNextOrFinish();
  };

  const answeredCount = questions.filter(
    (q) => answers[q.id] !== undefined && answers[q.id] !== null
  ).length;

  return (
    <div className="flex flex-col min-h-dvh sm:min-h-[calc(100dvh-2rem)] bg-[#F5F6FA]">
      <TopBar
        left={
          <CircleIconButton onClick={onExit} label="Exit exam">
            <ArrowLeft className="w-5 h-5" />
          </CircleIconButton>
        }
        center={
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border shadow-xs cursor-pointer ${
                isPaused
                  ? 'bg-[#FFFBEB] text-[#D97706] border-[#FCD34D]'
                  : 'bg-white text-slate-800 border-[#EAEDF3]'
              }`}
              title="Toggle timer pause"
            >
              <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
              <span className="tabular-nums">{formatClock(remainingSeconds)}</span>
              {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3 text-slate-400" />}
            </button>
            <button
              type="button"
              onClick={() => setShowNavGrid(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-white text-slate-800 border border-[#EAEDF3] shadow-xs cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-slate-500" />
              <span>
                {currentIndex + 1} / {questions.length}
              </span>
            </button>
          </div>
        }
        right={
          <>
            <CircleIconButton
              onClick={() => toggleBookmarkQuestion(currentQ.id)}
              label="Bookmark question"
              active={isBookmarked}
              tone="amber"
            >
              <Bookmark className={`w-4.5 h-4.5 ${isBookmarked ? 'fill-current' : ''}`} />
            </CircleIconButton>
            <CircleIconButton
              onClick={() => setShowExplanation(true)}
              label="Open AI Explanation"
              tone="blue"
            >
              <Sparkles className="w-4.5 h-4.5" />
            </CircleIconButton>
          </>
        }
      />

      {/* Thin progress strip */}
      <div className="px-4 pb-2">
        <div className="h-1.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
          <div
            className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Main question area */}
      <div className="flex-1 px-4 pb-28 space-y-3.5 overflow-y-auto">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap min-w-0">
            <PillBadge tone="blue">{exam.level}</PillBadge>
            {currentQ.points && <PillBadge tone="amber">{currentQ.points}점</PillBadge>}
            <span className="text-xs font-medium text-slate-500 truncate">
              {currentQ.typeLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setInstantFeedback((v) => !v)}
            className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 shrink-0 cursor-pointer"
          >
            Instant Check: {instantFeedback ? 'On' : 'Off'}
          </button>
        </div>

        {/* Instruction banner if present */}
        {currentQ.instruction && (
          <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] px-3.5 py-2 text-xs font-kr font-medium text-[#1E3A8A]">
            ※ {currentQ.instruction}
          </div>
        )}

        {/* Listening Audio Player + Toggleable Transcript */}
        {currentQ.transcript && (
          <div className="bg-white rounded-[24px] border border-[#C4B5FD] p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-[#F5F3FF] text-[#7C3AED] flex items-center justify-center shrink-0">
                  <Headphones className="w-4.5 h-4.5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Listening Audio (Korean TTS)
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Listen to the dialogue before choosing
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => speakKorean(currentQ.transcript ?? '')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold shrink-0 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Play
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              className="w-full py-2 px-3 rounded-xl bg-[#F5F6FA] border border-[#EAEDF3] text-xs font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {showTranscript ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" /> Hide Transcript
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" /> Show Transcript
                </>
              )}
            </button>

            {showTranscript && (
              <div className="bg-[#F5F6FA] rounded-2xl border border-[#EAEDF3] p-3.5">
                <p className="font-kr text-[14px] text-slate-800 leading-relaxed whitespace-pre-line">
                  {currentQ.transcript}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Question Prompt Card */}
        <div className="bg-white rounded-[24px] border border-[#EAEDF3] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] space-y-3">
          <div className="flex items-start justify-between gap-3">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold shrink-0">
              {currentQ.number}
            </span>
            <button
              type="button"
              onClick={() =>
                speakKorean(
                  currentQ.passage ? `${currentQ.prompt} ${currentQ.passage}` : currentQ.prompt
                )
              }
              aria-label="Listen to question"
              className="w-8 h-8 rounded-full bg-slate-50 border border-[#EAEDF3] text-slate-600 hover:text-[#2563EB] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <p
            className="font-kr text-[16px] font-semibold text-slate-900 leading-relaxed whitespace-pre-line"
            dangerouslySetInnerHTML={{ __html: currentQ.prompt }}
          />

          {currentQ.passage && (
            <div className="bg-[#F5F6FA] rounded-2xl border border-[#EAEDF3] p-3.5">
              <p className="font-kr text-[14.5px] text-slate-800 leading-relaxed whitespace-pre-line">
                {currentQ.passage}
              </p>
            </div>
          )}
        </div>

        {/* Multiple-choice options */}
        <div className="space-y-2.5">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedChoice === idx;
            const isCorrectOpt = idx === currentQ.correctIndex;
            const showResult = instantFeedback && isAnswered;

            let cardStyle =
              'bg-white border-[#EAEDF3] text-slate-800 hover:border-blue-300';
            if (showResult) {
              if (isCorrectOpt) {
                cardStyle = 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]';
              } else if (isSelected && !isCorrectOpt) {
                cardStyle = 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]';
              } else {
                cardStyle = 'bg-white/70 border-[#EAEDF3] text-slate-400';
              }
            } else if (isSelected) {
              cardStyle = 'bg-[#EFF6FF] border-[#2563EB] text-[#1E3A8A]';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left rounded-[20px] border p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition-all active:scale-[0.99] flex items-center justify-between gap-3 cursor-pointer ${cardStyle}`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="font-kr text-sm font-bold shrink-0 mt-0.5">
                    {OPTION_CIRCLES[idx]}
                  </span>
                  <span className="font-kr text-[14.5px] font-medium leading-snug">
                    {opt}
                  </span>
                </div>
                {showResult && isCorrectOpt && (
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                )}
                {showResult && isSelected && !isCorrectOpt && (
                  <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant feedback & AI Explanation trigger */}
        {instantFeedback && isAnswered && (
          <div
            className={`rounded-2xl border p-3.5 flex items-center justify-between gap-3 ${
              selectedChoice === currentQ.correctIndex
                ? 'bg-[#ECFDF5] border-[#6EE7B7]'
                : 'bg-[#FEF2F2] border-[#FCA5A5]'
            }`}
          >
            <div className="min-w-0">
              <p
                className={`text-xs font-bold ${
                  selectedChoice === currentQ.correctIndex
                    ? 'text-[#059669]'
                    : 'text-[#DC2626]'
                }`}
              >
                {selectedChoice === currentQ.correctIndex
                  ? 'Correct! Well done.'
                  : `Incorrect — Answer is ${OPTION_CIRCLES[currentQ.correctIndex]}`}
              </p>
              <p className="text-xs text-slate-600 truncate mt-0.5">
                Tap AI Explain for breakdown, words & analysis
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowExplanation(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#BFDBFE] text-[#2563EB] text-xs font-semibold shadow-xs shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" /> AI Explain
            </button>
          </div>
        )}
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/95 backdrop-blur-md border-t border-[#EAEDF3] px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex items-center justify-between gap-2 z-30">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          className="px-3.5 py-2.5 rounded-full border border-[#EAEDF3] bg-slate-50 text-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
        >
          Previous
        </button>

        <button
          type="button"
          onClick={handleSkip}
          className="px-3.5 py-2.5 rounded-full border border-[#EAEDF3] bg-white text-slate-600 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
        >
          Skip
        </button>

        <button
          type="button"
          onClick={handleNextOrFinish}
          className="flex-1 py-2.5 px-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(37,99,235,0.28)] inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
        >
          <span>
            {currentIndex === questions.length - 1 ? 'Finish Exam' : 'Next'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Question Navigator Grid Sheet */}
      {showNavGrid && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setShowNavGrid(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] bg-white rounded-t-[28px] p-5 space-y-4 animate-sheet-up max-h-[80dvh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Question Navigator
                </h3>
                <p className="text-xs text-slate-500">
                  {answeredCount} of {questions.length} answered
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowNavGrid(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-5 gap-2.5">
              {questions.map((q, idx) => {
                const picked = answers[q.id];
                const isCurrent = idx === currentIndex;
                const isSaved = state.bookmarkedQuestionIds.includes(q.id);

                let style = 'bg-slate-100 text-slate-600 border-slate-200';
                if (picked !== undefined && picked !== null) {
                  if (instantFeedback) {
                    style =
                      picked === q.correctIndex
                        ? 'bg-[#ECFDF5] text-[#059669] border-[#6EE7B7]'
                        : 'bg-[#FEF2F2] text-[#DC2626] border-[#FCA5A5]';
                  } else {
                    style = 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]';
                  }
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowNavGrid(false);
                    }}
                    className={`relative h-11 rounded-2xl border font-bold text-sm flex items-center justify-center cursor-pointer ${style} ${
                      isCurrent ? 'ring-2 ring-[#2563EB] ring-offset-1' : ''
                    }`}
                  >
                    {q.number}
                    {isSaved && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 border-2 border-white" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setShowNavGrid(false);
                handleFinish();
              }}
              className="w-full py-3 rounded-full bg-[#2563EB] text-white text-sm font-semibold cursor-pointer"
            >
              Submit & View Summary
            </button>
          </div>
        </div>
      )}

      {showExplanation && (
        <ExplanationSheet
          question={currentQ}
          selectedOptionIndex={selectedChoice}
          onClose={() => setShowExplanation(false)}
        />
      )}
    </div>
  );
}
