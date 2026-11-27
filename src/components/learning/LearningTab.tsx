import { useState } from 'react';
import type { GrammarGuide, WritingGuideGroup } from '../../types';
import {
  GrammarDetailView,
  GrammarList,
  WritingDetailView,
  WritingList,
} from './GrammarAndWriting';
import { VocabQuizSelector } from './VocabQuiz';
import { VocabularyLibrary } from './VocabularyLibrary';

type LearningSection = 'vocabulary' | 'grammar' | 'writing' | 'quizzes';

interface LearningTabProps {
  onFullScreenChange: (isFullScreen: boolean) => void;
}

export function LearningTab({ onFullScreenChange }: LearningTabProps) {
  const [section, setSection] = useState<LearningSection>('vocabulary');
  const [selectedGrammar, setSelectedGrammar] = useState<GrammarGuide | null>(null);
  const [selectedWriting, setSelectedWriting] = useState<WritingGuideGroup | null>(null);

  if (selectedGrammar) {
    return (
      <GrammarDetailView
        guide={selectedGrammar}
        onBack={() => {
          setSelectedGrammar(null);
          onFullScreenChange(false);
        }}
      />
    );
  }

  if (selectedWriting) {
    return (
      <WritingDetailView
        group={selectedWriting}
        onBack={() => {
          setSelectedWriting(null);
          onFullScreenChange(false);
        }}
      />
    );
  }

  const tabs: { id: LearningSection; label: string }[] = [
    { id: 'vocabulary', label: 'Vocabulary' },
    { id: 'grammar', label: 'Grammar' },
    { id: 'writing', label: 'Writing' },
    { id: 'quizzes', label: 'Quizzes' },
  ];

  return (
    <div className="px-4 pt-5 space-y-4">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
          Structured Curriculum
        </span>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
          Korean Learning Hub
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Vocabulary lists, grammar patterns, writing connectors & quizzes
        </p>
      </div>

      {/* Segmented Control */}
      <div className="grid grid-cols-4 gap-1 bg-white border border-[#EAEDF3] p-1 rounded-2xl shadow-xs">
        {tabs.map((t) => {
          const active = section === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSection(t.id)}
              className={`py-2 px-1 rounded-xl text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {section === 'vocabulary' && <VocabularyLibrary />}

      {section === 'grammar' && (
        <GrammarList
          onSelectGuide={(guide) => {
            setSelectedGrammar(guide);
            onFullScreenChange(true);
          }}
        />
      )}

      {section === 'writing' && (
        <WritingList
          onSelectGroup={(group) => {
            setSelectedWriting(group);
            onFullScreenChange(true);
          }}
        />
      )}

      {section === 'quizzes' && (
        <VocabQuizSelector onStartFullScreen={onFullScreenChange} />
      )}
    </div>
  );
}
