import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { WRITING_GUIDE_GROUPS } from '../../data/learning';
import { PillBadge } from './PillBadge';

type GuideSection = 'overview' | 'practice' | 'flashcards' | 'learning';

interface AppGuideModalProps {
  onClose: () => void;
}

export function AppGuideModal({ onClose }: AppGuideModalProps) {
  const [section, setSection] = useState<GuideSection>('overview');
  const { allExams, allDecks, vocabIndex, allGrammarGuides } = useAppState();

  const totalQuestions = allExams.reduce((sum, e) => sum + e.questions.length, 0);
  const totalCards = allDecks.reduce((sum, d) => sum + d.cards.length, 0);

  const tabs: { id: GuideSection; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'practice', label: 'Practice' },
    { id: 'flashcards', label: 'Flashcards' },
    { id: 'learning', label: 'Learning' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="How to Use HanFlow TOPIK"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[430px] max-h-[88dvh] bg-[#F5F6FA] rounded-t-[28px] shadow-2xl border-t border-white flex flex-col animate-sheet-up overflow-hidden"
      >
        {/* Header */}
        <div className="bg-white px-4 pt-2.5 pb-3 border-b border-[#EAEDF3]">
          <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mb-3" />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#F5F6FA] border border-[#EAEDF3] p-0.5 flex items-center justify-center shrink-0">
                <img
                  src="/logo.png"
                  alt="HanFlow TOPIK"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">
                  HanFlow TOPIK Guide
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  What&apos;s inside &amp; how to study effectively
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close guide"
              className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1 bg-slate-100 p-1 rounded-2xl mt-3">
            {tabs.map((tab) => {
              const active = section === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSection(tab.id)}
                  className={`py-1.5 px-1 rounded-xl text-[12px] font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-white text-[#2563EB] shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {section === 'overview' && (
            <>
              <div className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 space-y-2.5">
                <div className="flex items-center gap-2">
                  <PillBadge tone="mint">
                    <ShieldCheck className="w-3 h-3" /> 100% Offline · Zero Ads
                  </PillBadge>
                </div>
                <h2 className="text-base font-bold text-slate-900">
                  What&apos;s Inside HanFlow TOPIK
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Everything you need for TOPIK I &amp; II is bundled directly inside
                  the app—no login, no internet required, and all progress stays private
                  on your device.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-white rounded-2xl border border-[#EAEDF3] p-3.5 space-y-1">
                  <div className="w-8 h-8 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                    <ClipboardCheck className="w-4 h-4" />
                  </div>
                  <p className="text-lg font-bold text-slate-900 pt-1">
                    {allExams.length} Exams
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {totalQuestions.toLocaleString()} questions across 35th–60th TOPIK I &amp; II
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#EAEDF3] p-3.5 space-y-1">
                  <div className="w-8 h-8 rounded-xl bg-[#F5F3FF] text-[#7C3AED] flex items-center justify-center">
                    <Layers className="w-4 h-4" />
                  </div>
                  <p className="text-lg font-bold text-slate-900 pt-1">
                    {totalCards.toLocaleString()} Cards
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {allDecks.length} decks (TOPIK 6000, TTMIK 500, Evita Sentences &amp; Hanja)
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#EAEDF3] p-3.5 space-y-1">
                  <div className="w-8 h-8 rounded-xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <p className="text-lg font-bold text-slate-900 pt-1">
                    {vocabIndex.length.toLocaleString()} Words
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Searchable TOPIK 6000 dictionary + 45 curated core words
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#EAEDF3] p-3.5 space-y-1">
                  <div className="w-8 h-8 rounded-xl bg-[#FFFBEB] text-[#D97706] flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <p className="text-lg font-bold text-slate-900 pt-1">
                    {allGrammarGuides.length} Grammar
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Plus {WRITING_GUIDE_GROUPS.length} writing connector guides &amp; quizzes
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#EAEDF3] p-4 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Recommended Daily Flow
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>
                      <strong>10 min Flashcard:</strong> Clear your daily{' '}
                      <em>Study Due</em> queue on TOPIK 6000 or Road to Success.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>
                      <strong>15 min Practice:</strong> Take a past TOPIK paper and save
                      unknown words directly from the AI Breakdown sheet.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>
                      <strong>5 min Learning:</strong> Review 1 grammar pattern and run
                      a 10-question vocabulary quiz.
                    </span>
                  </li>
                </ul>
              </div>
            </>
          )}

          {section === 'practice' && (
            <div className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 space-y-3">
              <PillBadge tone="blue">Practice Tab</PillBadge>
              <h2 className="text-base font-bold text-slate-900">
                TOPIK Past Exam Simulator
              </h2>
              <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                <li>
                  <strong>1. Filter &amp; Search:</strong> Browse curated exams or
                  official 35th–60th TOPIK I &amp; II Reading and Listening papers using
                  the filter pills and search bar.
                </li>
                <li>
                  <strong>2. Listening &amp; Timer:</strong> Tap the timer pill to pause
                  anytime, or tap the grid pill (e.g. <em>1 / 40</em>) to jump to any
                  question. Listening items include a Korean TTS audio player and a
                  toggleable transcript.
                </li>
                <li>
                  <strong>3. 4-Tab AI Explanation:</strong> Tap the sparkle icon or{' '}
                  <em>AI Explain</em> after answering to open{' '}
                  <strong>Translation</strong>, <strong>Words</strong> (tap{' '}
                  <em>+ Save</em> to add to flashcards), <strong>Grammar</strong>, and{' '}
                  <strong>Explanation</strong> answer analysis.
                </li>
                <li>
                  <strong>4. Exam Summary:</strong> After submitting, review your score
                  donut, Correct/Wrong/Skipped counts, and the{' '}
                  <strong>Time Spent per Question</strong> bar chart.
                </li>
              </ul>
            </div>
          )}

          {section === 'flashcards' && (
            <div className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 space-y-3">
              <PillBadge tone="purple">Flashcard Tab</PillBadge>
              <h2 className="text-base font-bold text-slate-900">
                Spaced Repetition &amp; Anki Decks
              </h2>
              <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                <li>
                  <strong>1. Curated + Anki Decks:</strong> Switch pills between{' '}
                  <em>Anki Imports</em> (TOPIK 6000 Essential/Intermediate/Advanced,
                  TTMIK 500, Evita Sentences, Evita Hanja, HanFlow Immersion) and{' '}
                  <em>Curated</em> decks.
                </li>
                <li>
                  <strong>2. Three Study Modes:</strong> Use <strong>Study Due</strong>{' '}
                  for daily SM-2 reviews, <strong>Study All</strong> for a 50-card
                  practice batch, or <strong>Native</strong> to hide romanization.
                </li>
                <li>
                  <strong>3. 4-Tier Grading &amp; Undo:</strong> Tap a card to flip it,
                  then rate <strong>Again</strong>, <strong>Hard</strong>,{' '}
                  <strong>Good</strong>, or <strong>Easy</strong>. Made a mistake? Tap
                  the circular Undo button in the top bar.
                </li>
                <li>
                  <strong>4. Custom Limits, Import &amp; Stats:</strong> Customize daily
                  new/review limits per deck, paste CSV/TSV cards with <strong>+</strong>
                  , and track mastery &amp; 7-day activity in <strong>Stats</strong>.
                </li>
              </ul>
            </div>
          )}

          {section === 'learning' && (
            <div className="space-y-3">
              <div className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 space-y-2.5">
                <PillBadge tone="mint">Learning Tab</PillBadge>
                <h2 className="text-base font-bold text-slate-900">
                  Vocabulary, Grammar, Writing &amp; Quizzes
                </h2>
                <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                  <li>
                    <strong>Vocabulary:</strong> Switch between{' '}
                    <em>Curated Core (45)</em> and <em>TOPIK 6000 Anki (5,477)</em>,
                    filter by category, level, or part of speech, listen to Korean
                    audio, and add words to your deck.
                  </li>
                  <li>
                    <strong>Grammar &amp; Writing:</strong> Open detailed guides like{' '}
                    <code>-(으)ㄴ 채(로)</code> and <strong>Ordering Expressions</strong>{' '}
                    (<code>먼저</code>, <code>우선</code>) with formulas, rules, and
                    numbered examples.
                  </li>
                  <li>
                    <strong>Quizzes:</strong> Test yourself on Curated Core, TTMIK 500,
                    TOPIK 6000 Essential/Intermediate, or Evita Hanja with instant
                    feedback and missed-word retry.
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 space-y-1.5">
                <PillBadge tone="neutral">Settings Tab</PillBadge>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Toggle romanization, auto-play audio, and instant exam feedback;
                  export/import full JSON backups of your progress; or reopen this guide
                  and the Privacy Policy anytime.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="bg-white px-4 py-3 border-t border-[#EAEDF3]">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(37,99,235,0.28)] cursor-pointer"
          >
            Start Studying
          </button>
        </div>
      </div>
    </div>
  );
}
