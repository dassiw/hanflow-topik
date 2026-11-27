import { useState } from 'react';
import {
  BarChart3,
  Flame,
  Languages,
  Layers,
  Play,
  Plus,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useAppState, type NewWordPayload } from '../../context/AppStateContext';
import type { FlashcardDeck, FlashcardItem, StudyMode } from '../../types';
import { getDeckStats, getLocalDateKey, isCardDue } from '../../utils/srs';
import { PillBadge } from '../common/PillBadge';
import { CircleIconButton } from '../common/TopBar';
import { FlashcardSession } from './FlashcardSession';
import { FlashcardStats } from './FlashcardStats';

type DeckFilter =
  | 'All'
  | 'Anki Imports'
  | 'Curated'
  | 'TOPIK I'
  | 'TOPIK II'
  | 'Grammar & Hanja'
  | 'Personal';

interface FlashcardTabProps {
  onFullScreenChange: (isFullScreen: boolean) => void;
}

export function FlashcardTab({ onFullScreenChange }: FlashcardTabProps) {
  const {
    state,
    allDecks,
    dataStats,
    updateDeckLimits,
    createDeck,
    importCardsToDeck,
  } = useAppState();

  const [deckFilter, setDeckFilter] = useState<DeckFilter>('All');
  const [sessionState, setSessionState] = useState<{
    deck: FlashcardDeck;
    queue: FlashcardItem[];
    mode: StudyMode;
  } | null>(null);
  const [showStats, setShowStats] = useState(false);
  const [editingDeck, setEditingDeck] = useState<FlashcardDeck | null>(null);
  const [limitNew, setLimitNew] = useState(20);
  const [limitReview, setLimitReview] = useState(100);

  const [showImportModal, setShowImportModal] = useState(false);
  const [importTitle, setImportTitle] = useState('');
  const [importTargetDeckId, setImportTargetDeckId] = useState<string>('new');
  const [importText, setImportText] = useState(
    '도전, challenge, noun, dojeon\n발전, development, noun, baljeon\n꾸준히, steadily, adverb, kkujunhi'
  );

  const startSession = (deck: FlashcardDeck, mode: StudyMode) => {
    let queue: FlashcardItem[] = [];
    if (mode === 'due') {
      const dueCards = deck.cards.filter((c) => isCardDue(c));
      const newCards = dueCards
        .filter((c) => c.srs.stage === 'new')
        .slice(0, deck.dailyNewLimit);
      const reviewCards = dueCards
        .filter((c) => c.srs.stage !== 'new')
        .slice(0, deck.dailyReviewLimit);
      queue = [...reviewCards, ...newCards];
    } else {
      // Cap Study All / Native batch to 50 cards for snappy mobile sessions
      queue = deck.cards.slice(0, 50);
    }
    setSessionState({ deck, queue, mode });
    onFullScreenChange(true);
  };

  const exitFullScreen = () => {
    setSessionState(null);
    setShowStats(false);
    onFullScreenChange(false);
  };

  if (sessionState) {
    return (
      <FlashcardSession
        deck={sessionState.deck}
        queue={sessionState.queue}
        mode={sessionState.mode}
        onExit={exitFullScreen}
        onOpenStats={() => {
          setSessionState(null);
          setShowStats(true);
        }}
      />
    );
  }

  if (showStats) {
    return <FlashcardStats onBack={exitFullScreen} />;
  }

  const todayKey = getLocalDateKey();
  const todayLog = state.reviewLogs.find((l) => l.date === todayKey);
  const todayCount = todayLog?.count ?? 0;
  const totalDue = allDecks.reduce((acc, d) => acc + getDeckStats(d).dueCount, 0);
  const totalCards = allDecks.reduce((acc, d) => acc + d.cards.length, 0);

  const filteredDecks = allDecks.filter((deck) => {
    if (deckFilter === 'Anki Imports') return deck.source === 'anki';
    if (deckFilter === 'Curated') return deck.source !== 'anki';
    if (deckFilter === 'TOPIK I') return deck.category.includes('TOPIK I');
    if (deckFilter === 'TOPIK II') return deck.category.includes('TOPIK II');
    if (deckFilter === 'Grammar & Hanja') {
      return (
        deck.category.includes('Grammar') ||
        deck.category.includes('Hanja') ||
        deck.category.includes('Writing') ||
        deck.category.includes('Immersion')
      );
    }
    if (deckFilter === 'Personal') {
      return deck.category === 'Personal' || deck.source === 'custom';
    }
    return true;
  });

  const filterPills: DeckFilter[] = [
    'All',
    'Anki Imports',
    'Curated',
    'TOPIK I',
    'TOPIK II',
    'Grammar & Hanja',
    'Personal',
  ];

  const openDeckSettings = (deck: FlashcardDeck) => {
    setEditingDeck(deck);
    setLimitNew(deck.dailyNewLimit);
    setLimitReview(deck.dailyReviewLimit);
  };

  const handleSaveLimits = () => {
    if (!editingDeck) return;
    updateDeckLimits(editingDeck.id, limitNew, limitReview);
    setEditingDeck(null);
  };

  const handleImportSubmit = () => {
    const lines = importText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const parsed: NewWordPayload[] = [];
    for (const line of lines) {
      const parts = line.includes('\t') ? line.split('\t') : line.split(',');
      const [front, meaning, pos, romanization] = parts.map((p) => p.trim());
      if (front && meaning) {
        parsed.push({
          front,
          meaning,
          pos: pos || 'noun',
          romanization: romanization || '',
        });
      }
    }
    if (parsed.length === 0) return;

    if (importTargetDeckId === 'new') {
      createDeck(
        importTitle || 'Custom Vocabulary Deck',
        `${parsed.length} imported Korean cards`,
        parsed
      );
    } else {
      importCardsToDeck(importTargetDeckId, parsed);
    }
    setShowImportModal(false);
    setImportTitle('');
  };

  return (
    <div className="px-4 pt-5 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
            Spaced Repetition
          </span>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
            Flashcard Decks
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {totalCards.toLocaleString()} cards ({dataStats.ankiCardCount.toLocaleString()} Anki) ·{' '}
            {totalDue.toLocaleString()} due
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <CircleIconButton
            onClick={() => {
              setShowStats(true);
              onFullScreenChange(true);
            }}
            label="Open Flashcard Stats"
          >
            <BarChart3 className="w-4.5 h-4.5" />
          </CircleIconButton>
          <CircleIconButton
            onClick={() => setShowImportModal(true)}
            label="Import or Create Deck"
            tone="blue"
          >
            <Plus className="w-5 h-5" />
          </CircleIconButton>
        </div>
      </div>

      {/* Daily Progress Banner */}
      <div className="bg-white rounded-[22px] border border-[#EAEDF3] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#FFFBEB] border border-[#FCD34D] text-[#D97706] flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">
              {todayCount} Reviewed Today
            </p>
            <p className="text-xs text-slate-500">
              Includes TOPIK 6000, TTMIK 500, Evita Sentences & Hanja
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowStats(true);
            onFullScreenChange(true);
          }}
          className="px-3 py-1.5 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold shrink-0 cursor-pointer"
        >
          Stats
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {filterPills.map((pill) => {
          const active = deckFilter === pill;
          return (
            <button
              key={pill}
              type="button"
              onClick={() => setDeckFilter(pill)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
                active
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-[0_3px_10px_rgba(37,99,235,0.22)]'
                  : 'bg-white text-slate-600 border-[#EAEDF3] hover:bg-slate-50'
              }`}
            >
              {pill}
            </button>
          );
        })}
      </div>

      {/* Deck Cards */}
      <div className="space-y-3">
        {filteredDecks.map((deck) => {
          const stats = getDeckStats(deck);
          return (
            <div
              key={deck.id}
              className="bg-white rounded-[24px] border border-[#EAEDF3] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <PillBadge tone="blue">{deck.category}</PillBadge>
                    {deck.source === 'anki' && (
                      <PillBadge tone="purple">Anki Import</PillBadge>
                    )}
                    <PillBadge tone="mint">{stats.masteredCount} mastered</PillBadge>
                    {stats.dueCount > 0 && (
                      <PillBadge tone="amber">
                        {stats.dueCount.toLocaleString()} due
                      </PillBadge>
                    )}
                  </div>
                  <h2 className="text-[17px] font-bold text-slate-900 mt-1.5">
                    {deck.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">{deck.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => openDeckSettings(deck)}
                  aria-label={`Deck limits for ${deck.title}`}
                  className="w-9 h-9 rounded-full bg-slate-50 border border-[#EAEDF3] text-slate-600 hover:text-[#2563EB] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
              </div>

              {/* Mastery Progress Bar */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
                  <span>
                    {stats.total.toLocaleString()} cards · {deck.dailyNewLimit} new/day ·{' '}
                    {deck.dailyReviewLimit} rev/day
                  </span>
                  <span className="font-bold text-slate-700">
                    {stats.masteryPercent}% mastery
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                    style={{ width: `${stats.masteryPercent}%` }}
                  />
                </div>
              </div>

              {/* Study Mode Launchers */}
              <div className="grid grid-cols-3 gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => startSession(deck, 'due')}
                  className="py-2.5 px-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-[0_4px_12px_rgba(37,99,235,0.22)] inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Study Due
                </button>
                <button
                  type="button"
                  onClick={() => startSession(deck, 'all')}
                  className="py-2.5 px-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Layers className="w-3 h-3" />
                  Study All
                </button>
                <button
                  type="button"
                  onClick={() => startSession(deck, 'native')}
                  className="py-2.5 px-2 rounded-full bg-[#F5F3FF] border border-[#C4B5FD] text-[#7C3AED] hover:bg-purple-100 text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Languages className="w-3 h-3" />
                  Native
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Deck Daily Limits Modal */}
      {editingDeck && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setEditingDeck(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] bg-white rounded-t-[28px] p-5 space-y-4 animate-sheet-up"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Deck Daily Limits
                </h3>
                <p className="text-xs text-slate-500">{editingDeck.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingDeck(null)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">
                  New cards per day
                </span>
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={limitNew}
                  onChange={(e) => setLimitNew(Number(e.target.value) || 20)}
                  className="mt-1 w-full rounded-xl border border-[#EAEDF3] bg-[#F5F6FA] px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#2563EB]"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">
                  Max reviews per day
                </span>
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={limitReview}
                  onChange={(e) => setLimitReview(Number(e.target.value) || 100)}
                  className="mt-1 w-full rounded-xl border border-[#EAEDF3] bg-[#F5F6FA] px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#2563EB]"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={handleSaveLimits}
              className="w-full py-3 rounded-full bg-[#2563EB] text-white text-sm font-semibold cursor-pointer"
            >
              Save Deck Limits
            </button>
          </div>
        </div>
      )}

      {/* Import / Create Deck Modal */}
      {showImportModal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setShowImportModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] bg-white rounded-t-[28px] p-5 space-y-4 animate-sheet-up max-h-[85dvh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Import or Create Deck
                </h3>
                <p className="text-xs text-slate-500">
                  Paste CSV or Tab-separated lines: hangul, meaning, pos, romanization
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">
                  Destination
                </span>
                <select
                  value={importTargetDeckId}
                  onChange={(e) => setImportTargetDeckId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#EAEDF3] bg-[#F5F6FA] px-3 py-2.5 text-sm font-medium text-slate-900"
                >
                  <option value="new">+ Create New Custom Deck</option>
                  {allDecks.map((d) => (
                    <option key={d.id} value={d.id}>
                      Add to: {d.title}
                    </option>
                  ))}
                </select>
              </label>

              {importTargetDeckId === 'new' && (
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">
                    Deck Name
                  </span>
                  <input
                    type="text"
                    placeholder="e.g., TOPIK II Writing Vocab"
                    value={importTitle}
                    onChange={(e) => setImportTitle(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#EAEDF3] bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-slate-900"
                  />
                </label>
              )}

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">
                  Cards (one per line)
                </span>
                <textarea
                  rows={5}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#EAEDF3] bg-[#F5F6FA] p-3 font-kr text-xs text-slate-900 leading-relaxed"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={handleImportSubmit}
              className="w-full py-3 rounded-full bg-[#2563EB] text-white text-sm font-semibold cursor-pointer"
            >
              Import Cards
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
