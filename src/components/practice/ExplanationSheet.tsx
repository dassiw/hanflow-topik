import { useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  Plus,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import type { ExamQuestion } from '../../types';
import { resolveQuestionExplanation } from '../../utils/explainPastQuestion';
import { speakKorean } from '../../utils/tts';
import { PillBadge } from '../common/PillBadge';

type ExplanationTab = 'translation' | 'words' | 'grammar' | 'explanation';

interface ExplanationSheetProps {
  question: ExamQuestion;
  selectedOptionIndex?: number | null;
  onClose: () => void;
}

const OPTION_CIRCLES = ['①', '②', '③', '④'];

export function ExplanationSheet({
  question,
  selectedOptionIndex = null,
  onClose,
}: ExplanationSheetProps) {
  const [activeTab, setActiveTab] = useState<ExplanationTab>('explanation');
  const {
    vocabIndex,
    vocabMap,
    allGrammarGuides,
    saveWordToSavedDeck,
    isWordInSavedDeck,
  } = useAppState();

  const explanation = useMemo(
    () =>
      resolveQuestionExplanation(
        question,
        vocabIndex,
        allGrammarGuides,
        vocabMap
      ),
    [question, vocabIndex, allGrammarGuides, vocabMap]
  );

  const tabs: { id: ExplanationTab; label: string }[] = [
    { id: 'translation', label: 'Translation' },
    { id: 'words', label: 'Words' },
    { id: 'grammar', label: 'Grammar' },
    { id: 'explanation', label: 'Explanation' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="AI Question Explanation"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[430px] max-h-[86dvh] bg-[#F5F6FA] rounded-t-[28px] shadow-2xl border-t border-white flex flex-col animate-sheet-up overflow-hidden"
      >
        {/* Drag handle & header */}
        <div className="bg-white px-4 pt-2.5 pb-3 border-b border-[#EAEDF3]">
          <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mb-3" />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">
                  AI Explanation · Q{question.number}
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  {question.typeLabel}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close explanation"
              className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 4-tab segmented control */}
          <div className="grid grid-cols-4 gap-1 bg-slate-100 p-1 rounded-2xl mt-3">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-1.5 px-1 rounded-xl text-[12px] font-semibold transition-all cursor-pointer ${
                    isActive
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

        {/* Tab body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {activeTab === 'translation' && (
            <>
              <div className="bg-white rounded-2xl border border-[#EAEDF3] p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <PillBadge tone="blue">Prompt</PillBadge>
                  <button
                    type="button"
                    onClick={() => speakKorean(question.prompt)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Listen
                  </button>
                </div>
                <p className="font-kr text-[15px] font-medium text-slate-900 leading-relaxed">
                  {question.prompt}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-2">
                  {explanation.translationPrompt}
                </p>
              </div>

              {(question.passage || question.transcript) &&
                explanation.translationPassage && (
                  <div className="bg-white rounded-2xl border border-[#EAEDF3] p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <PillBadge tone="purple">
                        {question.transcript ? 'Listening Script' : 'Reading Passage'}
                      </PillBadge>
                      <button
                        type="button"
                        onClick={() =>
                          speakKorean(
                            question.transcript ?? question.passage ?? ''
                          )
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Listen
                      </button>
                    </div>
                    <p className="font-kr text-[14px] text-slate-900 leading-relaxed whitespace-pre-line">
                      {question.transcript ?? question.passage}
                    </p>
                    <p className="text-[13px] text-slate-600 leading-relaxed whitespace-pre-line border-t border-slate-100 pt-2">
                      {explanation.translationPassage}
                    </p>
                  </div>
                )}

              <div className="bg-white rounded-2xl border border-[#EAEDF3] p-4 space-y-2">
                <PillBadge tone="neutral">Options Breakdown</PillBadge>
                <div className="space-y-2 pt-1">
                  {question.options.map((opt, idx) => {
                    const isCorrect = idx === question.correctIndex;
                    return (
                      <div
                        key={idx}
                        className={`p-2.5 rounded-xl border text-sm ${
                          isCorrect
                            ? 'bg-[#ECFDF5] border-[#6EE7B7]'
                            : 'bg-slate-50 border-slate-100'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-kr font-medium text-slate-900">
                            {OPTION_CIRCLES[idx]} {opt}
                          </span>
                          {isCorrect && <PillBadge tone="mint">Answer</PillBadge>}
                        </div>
                        <p className="text-xs text-slate-600 mt-1">
                          {explanation.translationOptions[idx]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {activeTab === 'words' && (
            <div className="space-y-2.5">
              {explanation.words.length === 0 ? (
                <div className="bg-white rounded-2xl border border-[#EAEDF3] p-6 text-center text-xs text-slate-500">
                  No matching TOPIK 6000 dictionary entries found for this item.
                </div>
              ) : (
                explanation.words.map((w) => {
                  const alreadySaved = isWordInSavedDeck(w.word);
                  return (
                    <div
                      key={w.word}
                      className="bg-white rounded-2xl border border-[#EAEDF3] p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-kr text-base font-bold text-slate-900">
                            {w.word}
                          </span>
                          <span className="text-xs text-slate-400">
                            [{w.romanization}]
                          </span>
                          <PillBadge tone="blue">{w.pos}</PillBadge>
                        </div>
                        <p className="text-sm text-slate-700 mt-1">{w.meaning}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakKorean(w.word)}
                          aria-label={`Listen to ${w.word}`}
                          className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={alreadySaved}
                          onClick={() =>
                            saveWordToSavedDeck({
                              front: w.word,
                              romanization: w.romanization,
                              pos: w.pos,
                              meaning: w.meaning,
                              exampleKo: question.prompt,
                              exampleEn: explanation.translationPrompt,
                            })
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                            alreadySaved
                              ? 'bg-[#ECFDF5] text-[#059669] border-[#6EE7B7]'
                              : 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE] hover:bg-blue-100'
                          }`}
                        >
                          {alreadySaved ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Saved
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" /> Save
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
              <p className="text-[11px] text-slate-500 text-center pt-1 flex items-center justify-center gap-1">
                <Bookmark className="w-3 h-3" /> Saved words go directly to your “Saved from Exams” flashcard deck.
              </p>
            </div>
          )}

          {activeTab === 'grammar' && (
            <div className="space-y-3">
              {explanation.grammar.map((g) => (
                <div
                  key={g.pattern}
                  className="bg-white rounded-2xl border border-[#EAEDF3] p-4 space-y-2.5"
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <PillBadge tone="purple" className="font-kr text-xs px-3 py-1">
                      {g.pattern}
                    </PillBadge>
                    <span className="text-sm font-bold text-slate-900">{g.title}</span>
                  </div>
                  <p className="text-[13px] text-slate-600 leading-relaxed">
                    {g.explanation}
                  </p>
                  <div className="bg-[#F5F6FA] rounded-xl p-3 border border-slate-100 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-kr text-sm font-medium text-slate-900">
                        {g.example}
                      </p>
                      <button
                        type="button"
                        onClick={() => speakKorean(g.example)}
                        aria-label="Listen to example"
                        className="text-[#2563EB] shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500">{g.exampleTranslation}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'explanation' && (
            <>
              <div className="bg-white rounded-2xl border border-[#EAEDF3] p-4 space-y-2">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#2563EB]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Plain-English Summary
                  </h4>
                </div>
                <p className="text-[14px] text-slate-700 leading-relaxed">
                  {explanation.summary}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-[#EAEDF3] p-4 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Answer Analysis
                </h4>
                <div className="space-y-2.5">
                  {explanation.answerAnalysis.map((item) => {
                    const isPicked = selectedOptionIndex === item.optionIndex;
                    return (
                      <div
                        key={item.optionIndex}
                        className={`p-3 rounded-xl border ${
                          item.isCorrect
                            ? 'bg-[#ECFDF5] border-[#6EE7B7]'
                            : 'bg-[#FEF2F2]/70 border-[#FCA5A5]/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-kr text-sm font-bold text-slate-900">
                            {OPTION_CIRCLES[item.optionIndex]}{' '}
                            {question.options[item.optionIndex]}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {isPicked && (
                              <PillBadge tone="blue">Your pick</PillBadge>
                            )}
                            {item.isCorrect ? (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#059669]">
                                <CheckCircle2 className="w-4 h-4" /> Correct
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#DC2626]">
                                <XCircle className="w-4 h-4" /> Incorrect
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {item.reason}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
