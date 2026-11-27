import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  ChevronRight,
  PenTool,
  Volume2,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { WRITING_GUIDE_GROUPS } from '../../data/learning';
import type { GrammarGuide, TopikLevel, WritingGuideGroup } from '../../types';
import { speakKorean } from '../../utils/tts';
import { PillBadge } from '../common/PillBadge';
import { CircleIconButton, TopBar } from '../common/TopBar';

function renderHighlightedKorean(sentence: string, highlight: string) {
  if (!highlight || !sentence.includes(highlight)) {
    return sentence;
  }
  const parts = sentence.split(highlight);
  return (
    <>
      {parts[0]}
      <span className="px-1.5 py-0.5 rounded-md bg-[#EFF6FF] text-[#2563EB] font-bold">
        {highlight}
      </span>
      {parts.slice(1).join(highlight)}
    </>
  );
}

export function GrammarDetailView({
  guide,
  onBack,
}: {
  guide: GrammarGuide;
  onBack: () => void;
}) {
  const { state, toggleBookmarkGrammar } = useAppState();
  const isBookmarked = state.bookmarkedGrammarIds.includes(guide.id);

  return (
    <div className="flex flex-col min-h-dvh sm:min-h-[calc(100dvh-2rem)] bg-[#F5F6FA]">
      <TopBar
        left={
          <CircleIconButton onClick={onBack} label="Back to Grammar list">
            <ArrowLeft className="w-5 h-5" />
          </CircleIconButton>
        }
        center={<span className="text-sm font-bold text-slate-900">Grammar Guide</span>}
        right={
          <CircleIconButton
            onClick={() => toggleBookmarkGrammar(guide.id)}
            label="Bookmark grammar"
            active={isBookmarked}
            tone="amber"
          >
            <Bookmark className={`w-4.5 h-4.5 ${isBookmarked ? 'fill-current' : ''}`} />
          </CircleIconButton>
        }
      />

      <div className="flex-1 px-4 pb-8 space-y-4 overflow-y-auto">
        <div className="bg-white rounded-[26px] border border-[#EAEDF3] p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)] space-y-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <PillBadge tone={guide.level === 'TOPIK I' ? 'mint' : 'purple'}>
              {guide.level}
            </PillBadge>
            <PillBadge tone="blue">{guide.category}</PillBadge>
          </div>
          <h1 className="font-kr text-2xl font-bold text-slate-900 pt-1">
            {guide.pattern}
          </h1>
          <p className="text-sm font-semibold text-[#2563EB]">{guide.title}</p>
          <p className="text-[13.5px] text-slate-600 leading-relaxed pt-1">
            {guide.description}
          </p>
        </div>

        {/* Structural Formula */}
        <div className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Structural Formula
          </h3>
          <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl px-4 py-3 font-kr text-sm font-bold text-[#1E3A8A]">
            {guide.formula}
          </div>
        </div>

        {/* Usage Rules */}
        <div className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Usage Rules
          </h3>
          <ul className="space-y-2">
            {guide.usageRules.map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-[13px] text-slate-700 leading-relaxed"
              >
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Numbered Examples */}
        <div className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Example Sentences
          </h3>
          <div className="space-y-2.5">
            {guide.examples.map((ex, idx) => (
              <div
                key={idx}
                className="bg-[#F5F6FA] rounded-2xl border border-slate-100 p-3.5 space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-bold text-[#2563EB] mt-0.5">
                      {idx + 1}.
                    </span>
                    <p className="font-kr text-[14.5px] font-medium text-slate-900 leading-relaxed">
                      {renderHighlightedKorean(ex.ko, ex.highlight)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakKorean(ex.ko)}
                    aria-label="Listen to example"
                    className="w-7 h-7 rounded-full bg-white border border-[#EAEDF3] text-[#2563EB] flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs text-slate-500 pl-5">{ex.en}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function WritingDetailView({
  group,
  onBack,
}: {
  group: WritingGuideGroup;
  onBack: () => void;
}) {
  return (
    <div className="flex flex-col min-h-dvh sm:min-h-[calc(100dvh-2rem)] bg-[#F5F6FA]">
      <TopBar
        left={
          <CircleIconButton onClick={onBack} label="Back to Writing Guides">
            <ArrowLeft className="w-5 h-5" />
          </CircleIconButton>
        }
        center={<span className="text-sm font-bold text-slate-900">Writing Guide</span>}
      />

      <div className="flex-1 px-4 pb-8 space-y-4 overflow-y-auto">
        <div className="bg-white rounded-[26px] border border-[#EAEDF3] p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)] space-y-2">
          <PillBadge tone="purple">Writing Connector</PillBadge>
          <h1 className="text-xl font-bold text-slate-900 pt-1">{group.title}</h1>
          <p className="text-xs font-semibold text-[#2563EB]">{group.subtitle}</p>
          <p className="text-[13.5px] text-slate-600 leading-relaxed pt-1">
            {group.description}
          </p>
        </div>

        {/* Formula */}
        <div className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Pattern Structure
          </h3>
          <div className="bg-[#F5F3FF] border border-[#C4B5FD] rounded-2xl px-4 py-3 font-kr text-xs font-bold text-[#5B21B6]">
            {group.formula}
          </div>
        </div>

        {/* Usage Rules */}
        <div className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Usage Rules
          </h3>
          <ul className="space-y-2">
            {group.usageRules.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-[13px] text-slate-700">
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Expressions & Numbered Examples */}
        <div className="space-y-3">
          {group.expressions.map((expr) => (
            <div
              key={expr.word}
              className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-kr text-lg font-bold text-slate-900">
                      {expr.word}
                    </span>
                    <span className="text-xs text-slate-400">
                      [{expr.romanization}]
                    </span>
                    <PillBadge tone="blue">{expr.formality}</PillBadge>
                  </div>
                  <p className="text-sm font-semibold text-[#2563EB] mt-0.5">
                    {expr.meaning}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakKorean(expr.word)}
                  aria-label={`Listen to ${expr.word}`}
                  className="w-8 h-8 rounded-full bg-slate-50 border border-[#EAEDF3] text-slate-600 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-600">{expr.usageNote}</p>

              <div className="space-y-2">
                {expr.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="bg-[#F5F6FA] rounded-xl p-3 border border-slate-100 space-y-1"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-kr text-[13.5px] font-medium text-slate-900">
                        <span className="text-[#2563EB] font-bold mr-1.5">
                          {idx + 1}.
                        </span>
                        {ex.ko}
                      </p>
                      <button
                        type="button"
                        onClick={() => speakKorean(ex.ko)}
                        aria-label="Listen to example"
                        className="text-[#2563EB] shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 pl-4">{ex.en}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function GrammarList({
  onSelectGuide,
}: {
  onSelectGuide: (guide: GrammarGuide) => void;
}) {
  const [levelFilter, setLevelFilter] = useState<'All' | TopikLevel>('All');
  const { state, allGrammarGuides } = useAppState();

  const items = allGrammarGuides.filter(
    (g) => levelFilter === 'All' || g.level === levelFilter
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {(['All', 'TOPIK I', 'TOPIK II'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-white text-slate-600 border-[#EAEDF3]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
        <span className="text-xs font-medium text-slate-500">
          {items.length} patterns
        </span>
      </div>

      <div className="space-y-2.5">
        {items.map((g) => {
          const isSaved = state.bookmarkedGrammarIds.includes(g.id);
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => onSelectGuide(g)}
              className="w-full text-left bg-white rounded-[22px] border border-[#EAEDF3] p-4 shadow-xs hover:border-blue-300 transition flex items-center justify-between gap-3 cursor-pointer"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <PillBadge tone={g.level === 'TOPIK I' ? 'mint' : 'purple'}>
                    {g.level}
                  </PillBadge>
                  <PillBadge tone="neutral">{g.category}</PillBadge>
                  {isSaved && (
                    <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-current" />
                  )}
                </div>
                <p className="font-kr text-base font-bold text-slate-900 pt-0.5">
                  {g.pattern}
                </p>
                <p className="text-xs text-slate-500">{g.title}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function WritingList({
  onSelectGroup,
}: {
  onSelectGroup: (group: WritingGuideGroup) => void;
}) {
  return (
    <div className="space-y-2.5">
      {WRITING_GUIDE_GROUPS.map((group) => (
        <button
          key={group.id}
          type="button"
          onClick={() => onSelectGroup(group)}
          className="w-full text-left bg-white rounded-[22px] border border-[#EAEDF3] p-4 shadow-xs hover:border-blue-300 transition flex items-center justify-between gap-3 cursor-pointer"
        >
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#F5F3FF] text-[#7C3AED] flex items-center justify-center shrink-0">
                <PenTool className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900">{group.title}</h3>
                <p className="text-xs text-slate-500 truncate">{group.subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
              {group.expressions.map((ex) => (
                <PillBadge key={ex.word} tone="blue" className="font-kr">
                  {ex.word}
                </PillBadge>
              ))}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
        </button>
      ))}
    </div>
  );
}
