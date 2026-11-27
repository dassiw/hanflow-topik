import { useMemo, useState } from 'react';
import { Bookmark, Check, Plus, Search, Volume2, X } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { VOCAB_CATEGORIES, VOCAB_LIBRARY } from '../../data/learning';
import { speakKorean } from '../../utils/tts';
import { PillBadge, type PillTone } from '../common/PillBadge';

const DIFFICULTY_TONE: Record<'easy' | 'medium' | 'hard', PillTone> = {
  easy: 'mint',
  medium: 'amber',
  hard: 'coral',
};

type VocabSource = 'curated' | 'topik6000';

export function VocabularyLibrary() {
  const {
    state,
    vocabIndex,
    saveWordToSavedDeck,
    isWordInSavedDeck,
    toggleBookmarkVocab,
  } = useAppState();
  const [source, setSource] = useState<VocabSource>('curated');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [ankiDiff, setAnkiDiff] = useState<'All' | 'easy' | 'medium' | 'hard'>('All');
  const [ankiPos, setAnkiPos] = useState<'All' | 'noun' | 'verb' | 'adjective' | 'adverb'>('All');
  const [query, setQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(50);

  const filteredCurated = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VOCAB_LIBRARY.filter((word) => {
      const matchesCat =
        selectedCategory === 'All' || word.categories.includes(selectedCategory);
      const matchesQuery =
        !q ||
        word.hangul.toLowerCase().includes(q) ||
        word.romanization.toLowerCase().includes(q) ||
        word.meaning.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  const filteredAnki = useMemo(() => {
    if (source !== 'topik6000') return [];
    const q = query.trim().toLowerCase();
    return vocabIndex.filter((item) => {
      if (ankiDiff !== 'All' && item.d !== ankiDiff) return false;
      if (ankiPos !== 'All' && item.p !== ankiPos) return false;
      if (
        q &&
        !item.w.toLowerCase().includes(q) &&
        !item.e.toLowerCase().includes(q) &&
        !item.h.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [source, vocabIndex, ankiDiff, ankiPos, query]);

  const visibleAnki = filteredAnki.slice(0, visibleLimit);

  return (
    <div className="space-y-3.5">
      {/* Source Toggle */}
      <div className="grid grid-cols-2 gap-1.5 bg-white border border-[#EAEDF3] p-1 rounded-2xl shadow-xs">
        <button
          type="button"
          onClick={() => setSource('curated')}
          className={`py-2 px-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
            source === 'curated'
              ? 'bg-[#EFF6FF] text-[#2563EB]'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Curated Core ({VOCAB_LIBRARY.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setSource('topik6000');
            setVisibleLimit(50);
          }}
          className={`py-2 px-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
            source === 'topik6000'
              ? 'bg-[#EFF6FF] text-[#2563EB]'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          TOPIK 6000 Anki ({vocabIndex.length.toLocaleString()})
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleLimit(50);
          }}
          placeholder={
            source === 'curated'
              ? 'Search Korean, romanization, or English...'
              : 'Search Hangul, English meaning, or Hanja...'
          }
          className="w-full pl-9 pr-9 py-2.5 rounded-full bg-white border border-[#EAEDF3] text-sm text-slate-900 placeholder:text-slate-400 shadow-xs focus:outline-none focus:border-[#2563EB]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {source === 'curated' ? (
        <>
          {/* Horizontal Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {VOCAB_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-[0_3px_10px_rgba(37,99,235,0.22)]'
                      : 'bg-white text-slate-600 border-[#EAEDF3] hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-medium text-slate-500">
              Showing {filteredCurated.length} words
            </span>
          </div>

          {/* Numbered Word List */}
          <div className="space-y-2.5">
            {filteredCurated.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#EAEDF3] p-6 text-center text-xs text-slate-500">
                No vocabulary words match your search.
              </div>
            ) : (
              filteredCurated.map((word) => {
                const numLabel = String(word.number).padStart(2, '0');
                const isSaved = isWordInSavedDeck(word.hangul);
                const isBookmarked = state.bookmarkedVocabIds.includes(word.id);

                return (
                  <div
                    key={word.id}
                    className="bg-white rounded-[22px] border border-[#EAEDF3] p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {numLabel}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-kr text-base font-bold text-slate-900">
                              {word.hangul}
                            </span>
                            {state.settings.showRomanization && (
                              <span className="text-xs text-slate-400">
                                [{word.romanization}]
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-medium text-slate-700 mt-0.5">
                            {word.meaning}
                          </p>
                          <div className="flex items-center gap-1.5 flex-wrap mt-1.5">
                            <PillBadge tone="blue">{word.pos}</PillBadge>
                            <PillBadge tone={DIFFICULTY_TONE[word.difficulty]}>
                              {word.difficulty}
                            </PillBadge>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakKorean(word.hangul)}
                          aria-label={`Listen to ${word.hangul}`}
                          className="w-8 h-8 rounded-full bg-slate-50 border border-[#EAEDF3] text-slate-600 hover:text-[#2563EB] flex items-center justify-center cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleBookmarkVocab(word.id)}
                          aria-label={`Bookmark ${word.hangul}`}
                          className={`w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer ${
                            isBookmarked
                              ? 'bg-[#FFFBEB] border-[#FCD34D] text-[#D97706]'
                              : 'bg-slate-50 border-[#EAEDF3] text-slate-400'
                          }`}
                        >
                          <Bookmark
                            className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                          />
                        </button>
                        <button
                          type="button"
                          disabled={isSaved}
                          onClick={() =>
                            saveWordToSavedDeck({
                              front: word.hangul,
                              romanization: word.romanization,
                              pos: word.pos,
                              difficulty: word.difficulty,
                              meaning: word.meaning,
                              exampleKo: word.exampleKo,
                              exampleEn: word.exampleEn,
                            })
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold border cursor-pointer ${
                            isSaved
                              ? 'bg-[#ECFDF5] text-[#059669] border-[#6EE7B7]'
                              : 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
                          }`}
                        >
                          {isSaved ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Plus className="w-3 h-3" />
                          )}
                          {isSaved ? 'Deck' : 'Add'}
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#F5F6FA] rounded-xl px-3 py-2 border border-slate-100">
                      <p className="font-kr text-xs font-medium text-slate-800">
                        {word.exampleKo}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{word.exampleEn}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      ) : (
        /* TOPIK 6000 Anki Browser */
        <>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {(['All', 'easy', 'medium', 'hard'] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setAnkiDiff(d);
                  setVisibleLimit(50);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
                  ankiDiff === d
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-white text-slate-600 border-[#EAEDF3]'
                }`}
              >
                {d === 'All' ? 'All Levels' : d}
              </button>
            ))}
            {(['noun', 'verb', 'adjective', 'adverb'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setAnkiPos(ankiPos === p ? 'All' : p);
                  setVisibleLimit(50);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
                  ankiPos === p
                    ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                    : 'bg-white text-slate-600 border-[#EAEDF3]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-medium text-slate-500">
              Showing {visibleAnki.length} of {filteredAnki.length.toLocaleString()} words
            </span>
          </div>

          <div className="space-y-2.5">
            {visibleAnki.map((item) => {
              const isSaved = isWordInSavedDeck(item.w);
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-[22px] border border-[#EAEDF3] p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="px-2 h-7 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        #{item.n}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-kr text-base font-bold text-slate-900">
                            {item.w}
                          </span>
                          {item.h && (
                            <span className="text-xs font-medium text-slate-400">
                              [{item.h}]
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-medium text-slate-700 mt-0.5">
                          {item.e}
                        </p>
                        <div className="flex items-center gap-1.5 flex-wrap mt-1.5">
                          <PillBadge tone="blue">{item.p}</PillBadge>
                          <PillBadge tone={DIFFICULTY_TONE[item.d]}>{item.d}</PillBadge>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakKorean(item.w)}
                        aria-label={`Listen to ${item.w}`}
                        className="w-8 h-8 rounded-full bg-slate-50 border border-[#EAEDF3] text-slate-600 hover:text-[#2563EB] flex items-center justify-center cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={isSaved}
                        onClick={() =>
                          saveWordToSavedDeck({
                            front: item.w,
                            romanization: '',
                            pos: item.p,
                            difficulty: item.d,
                            meaning: item.e,
                            note: item.h ? `Hanja: ${item.h}` : item.note,
                          })
                        }
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold border cursor-pointer ${
                          isSaved
                            ? 'bg-[#ECFDF5] text-[#059669] border-[#6EE7B7]'
                            : 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
                        }`}
                      >
                        {isSaved ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        {isSaved ? 'Deck' : 'Add'}
                      </button>
                    </div>
                  </div>
                  {item.note && (
                    <p className="text-[11px] text-slate-500 bg-[#F5F6FA] rounded-xl px-3 py-1.5">
                      {item.note}
                    </p>
                  )}
                </div>
              );
            })}

            {visibleAnki.length < filteredAnki.length && (
              <button
                type="button"
                onClick={() => setVisibleLimit((v) => v + 50)}
                className="w-full py-3 rounded-full bg-white border border-[#EAEDF3] text-xs font-semibold text-[#2563EB] hover:bg-[#EFF6FF] cursor-pointer"
              >
                Show 50 more ({(filteredAnki.length - visibleAnki.length).toLocaleString()} remaining)
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
