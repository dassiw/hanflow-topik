import { useState } from 'react';
import {
  Award,
  Bookmark,
  ChevronRight,
  Clock,
  FileText,
  Headphones,
  HelpCircle,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import type { ExamAttempt, ExamQuestion, MockExam } from '../../types';
import { AppGuideModal } from '../common/AppGuideModal';
import { PillBadge } from '../common/PillBadge';
import { ExamSession } from './ExamSession';
import { ExamSummary } from './ExamSummary';
import { ExplanationSheet } from './ExplanationSheet';

type PracticeFilter =
  | 'All'
  | 'Official Papers'
  | 'Curated'
  | 'TOPIK I'
  | 'TOPIK II'
  | 'Listening'
  | 'Completed'
  | 'Bookmarked';

interface PracticeTabProps {
  onFullScreenChange: (isFullScreen: boolean) => void;
}

export function PracticeTab({ onFullScreenChange }: PracticeTabProps) {
  const { state, allExams, dataStats, toggleBookmarkQuestion } = useAppState();
  const [filter, setFilter] = useState<PracticeFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeExam, setActiveExam] = useState<MockExam | null>(null);
  const [summaryData, setSummaryData] = useState<{
    exam: MockExam;
    attempt: ExamAttempt;
  } | null>(null);
  const [inspectBookmarked, setInspectBookmarked] = useState<ExamQuestion | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  const startExam = (exam: MockExam) => {
    setSummaryData(null);
    setActiveExam(exam);
    onFullScreenChange(true);
  };

  const exitFullScreen = () => {
    setActiveExam(null);
    setSummaryData(null);
    onFullScreenChange(false);
  };

  if (activeExam) {
    return (
      <ExamSession
        exam={activeExam}
        onExit={exitFullScreen}
        onComplete={(attempt) => {
          setActiveExam(null);
          setSummaryData({ exam: activeExam, attempt });
        }}
      />
    );
  }

  if (summaryData) {
    return (
      <ExamSummary
        exam={summaryData.exam}
        attempt={summaryData.attempt}
        onRetake={() => startExam(summaryData.exam)}
        onBack={exitFullScreen}
      />
    );
  }

  const allQuestionsMap = new Map<string, { exam: MockExam; question: ExamQuestion }>();
  for (const exam of allExams) {
    for (const q of exam.questions) {
      allQuestionsMap.set(q.id, { exam, question: q });
    }
  }

  const bookmarkedItems = state.bookmarkedQuestionIds
    .map((id) => allQuestionsMap.get(id))
    .filter((v): v is { exam: MockExam; question: ExamQuestion } => Boolean(v));

  const getAttemptsForExam = (examId: string) =>
    state.attempts.filter((a) => a.examId === examId);

  const qLower = searchQuery.trim().toLowerCase();

  const filteredExams = allExams.filter((exam) => {
    if (filter === 'Official Papers' && !exam.isOfficialPastPaper) return false;
    if (filter === 'Curated' && exam.isOfficialPastPaper) return false;
    if (filter === 'TOPIK I' && exam.level !== 'TOPIK I') return false;
    if (filter === 'TOPIK II' && exam.level !== 'TOPIK II') return false;
    if (filter === 'Listening' && !exam.section.toLowerCase().includes('listening')) {
      return false;
    }
    if (filter === 'Completed' && getAttemptsForExam(exam.id).length === 0) {
      return false;
    }

    if (qLower) {
      const hay = `${exam.title} ${exam.subtitle} ${exam.level} ${exam.section} ${
        exam.session ?? ''
      }`.toLowerCase();
      if (!hay.includes(qLower)) return false;
    }
    return true;
  });

  const pills: PracticeFilter[] = [
    'All',
    'Official Papers',
    'Curated',
    'TOPIK I',
    'TOPIK II',
    'Listening',
    'Completed',
    'Bookmarked',
  ];

  return (
    <div className="px-4 pt-5 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-white border border-[#EAEDF3] shadow-xs p-1 flex items-center justify-center shrink-0 overflow-hidden">
            <img
              src="/logo.png"
              alt="HanFlow TOPIK Logo"
              className="w-full h-full object-contain rounded-xl"
            />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
              HanFlow TOPIK
            </span>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight truncate">
              Past Exam Practice
            </h1>
            <p className="text-xs text-slate-500 truncate">
              {allExams.length} papers · {dataStats.pastQuestionCount + 30} questions
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="px-3 py-1.5 rounded-full bg-white border border-[#EAEDF3] shadow-xs flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#2563EB]" />
            <span className="text-xs font-bold text-slate-800">
              {state.attempts.length} Done
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowGuide(true)}
            aria-label="Open app guide"
            title="How to use HanFlow TOPIK"
            className="w-8 h-8 rounded-full bg-white border border-[#EAEDF3] shadow-xs text-slate-600 hover:text-[#2563EB] flex items-center justify-center cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search exam (e.g., 60th, 41st, Listening, 제35회)..."
          className="w-full pl-9 pr-9 py-2.5 rounded-full bg-white border border-[#EAEDF3] text-sm text-slate-900 placeholder:text-slate-400 shadow-xs focus:outline-none focus:border-[#2563EB]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear exam search"
            className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Filter pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {pills.map((pill) => {
          const active = filter === pill;
          return (
            <button
              key={pill}
              type="button"
              onClick={() => setFilter(pill)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
                active
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-[0_4px_12px_rgba(37,99,235,0.22)]'
                  : 'bg-white text-slate-600 border-[#EAEDF3] hover:bg-slate-50'
              }`}
            >
              {pill}
              {pill === 'Bookmarked' && bookmarkedItems.length > 0
                ? ` (${bookmarkedItems.length})`
                : ''}
            </button>
          );
        })}
      </div>

      {/* Bookmarked Questions View */}
      {filter === 'Bookmarked' ? (
        <div className="space-y-2.5">
          {bookmarkedItems.length === 0 ? (
            <div className="bg-white rounded-[24px] border border-[#EAEDF3] p-6 text-center space-y-1">
              <Bookmark className="w-6 h-6 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-800">
                No bookmarked questions yet
              </p>
              <p className="text-xs text-slate-500">
                Tap the bookmark icon during any mock exam to save tricky items here.
              </p>
            </div>
          ) : (
            bookmarkedItems.map(({ exam, question }) => (
              <div
                key={question.id}
                className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 shadow-xs space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <PillBadge tone="blue">{exam.level}</PillBadge>
                    <span className="font-kr text-xs font-medium text-slate-500 truncate">
                      {exam.title} · Q{question.number}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleBookmarkQuestion(question.id)}
                    aria-label="Remove bookmark"
                    className="text-amber-500 cursor-pointer"
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>
                </div>
                <p className="font-kr text-sm font-semibold text-slate-900 line-clamp-2">
                  {question.prompt}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400">
                    {question.typeLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setInspectBookmarked(question)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> AI Explain
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* Exam Cards List */
        <div className="space-y-3">
          {filteredExams.length === 0 ? (
            <div className="bg-white rounded-[24px] border border-[#EAEDF3] p-6 text-center space-y-1">
              <FileText className="w-6 h-6 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-800">
                No matching exams
              </p>
              <p className="text-xs text-slate-500">
                Try another filter pill or clear your search query.
              </p>
            </div>
          ) : (
            filteredExams.map((exam) => {
              const attempts = getAttemptsForExam(exam.id);
              const latest = attempts[0];
              const bestScore =
                attempts.length > 0
                  ? Math.max(...attempts.map((a) => a.scorePercent))
                  : null;
              const isListening = exam.section.toLowerCase().includes('listening');

              return (
                <div
                  key={exam.id}
                  className="bg-white rounded-[24px] border border-[#EAEDF3] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <PillBadge tone={exam.level === 'TOPIK I' ? 'mint' : 'purple'}>
                          {exam.level}
                        </PillBadge>
                        {exam.isOfficialPastPaper ? (
                          <PillBadge tone="blue">Official Past Paper</PillBadge>
                        ) : (
                          <PillBadge tone="mint">Full AI Notes</PillBadge>
                        )}
                        {isListening && (
                          <PillBadge tone="purple">
                            <Headphones className="w-3 h-3" /> Listening
                          </PillBadge>
                        )}
                        {bestScore !== null && (
                          <PillBadge tone="amber">Best {bestScore}%</PillBadge>
                        )}
                      </div>
                      <h2 className="font-kr text-[17px] font-bold text-slate-900 pt-0.5">
                        {exam.title}
                      </h2>
                      <p className="text-xs text-slate-500">{exam.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-600 pt-0.5">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <FileText className="w-3.5 h-3.5 text-slate-400" />
                      {exam.questions.length} Questions
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {exam.durationMinutes} min
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#2563EB]">
                      <Sparkles className="w-3.5 h-3.5" /> AI Breakdown
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => startExam(exam)}
                      className="flex-1 py-2.5 px-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-[0_4px_14px_rgba(37,99,235,0.24)] inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      {latest ? 'Practice Again' : 'Start Practice'}
                    </button>
                    {latest && (
                      <button
                        type="button"
                        onClick={() => {
                          setSummaryData({ exam, attempt: latest });
                          onFullScreenChange(true);
                        }}
                        className="px-3.5 py-2.5 rounded-full border border-[#EAEDF3] bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        Last Result
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {inspectBookmarked && (
        <ExplanationSheet
          question={inspectBookmarked}
          onClose={() => setInspectBookmarked(null)}
        />
      )}

      {showGuide && <AppGuideModal onClose={() => setShowGuide(false)} />}
    </div>
  );
}
