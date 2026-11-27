import type { CardStage, FlashcardDeck, FlashcardItem, SrsRating, SrsState } from '../types';

const DAY_MS = 24 * 60 * 60 * 1000;

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createInitialSrsState(
  overrides?: Partial<SrsState>,
  now: Date = new Date()
): SrsState {
  return {
    stage: 'new',
    easeFactor: 2.5,
    intervalDays: 0,
    reps: 0,
    lapses: 0,
    dueDate: now.toISOString(),
    ...overrides,
  };
}

/**
 * Computes the next SRS state using an SM-2 style progression across
 * new -> learning -> review -> mastered (intervalDays >= 21 && reps >= 3).
 */
export function applySrsRating(
  current: SrsState,
  rating: SrsRating,
  now: Date = new Date()
): SrsState {
  let { easeFactor, intervalDays, reps, lapses } = current;
  let nextStage: CardStage = current.stage;

  if (rating === 'again') {
    reps = 0;
    lapses += 1;
    easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
    intervalDays = 0;
    nextStage = 'learning';
    const due = new Date(now.getTime() + 60 * 1000);
    return {
      stage: nextStage,
      easeFactor,
      intervalDays,
      reps,
      lapses,
      dueDate: due.toISOString(),
    };
  }

  if (rating === 'hard') {
    easeFactor = Math.max(1.3, Number((easeFactor - 0.14).toFixed(2)));
    if (current.stage === 'new' || intervalDays < 1) {
      intervalDays = 0.5;
      reps = Math.max(1, reps + 1);
      nextStage = 'learning';
    } else {
      intervalDays = Math.max(1, Math.round(intervalDays * 1.2));
      reps += 1;
      nextStage = intervalDays >= 21 && reps >= 3 ? 'mastered' : 'review';
    }
  } else if (rating === 'good') {
    if (current.stage === 'new' || reps === 0) {
      intervalDays = 1;
      reps = 1;
      nextStage = 'learning';
    } else if (reps === 1) {
      intervalDays = 4;
      reps = 2;
      nextStage = 'review';
    } else {
      intervalDays = Math.max(2, Math.round(intervalDays * easeFactor));
      reps += 1;
      nextStage = intervalDays >= 21 && reps >= 3 ? 'mastered' : 'review';
    }
  } else {
    // easy
    easeFactor = Number((easeFactor + 0.15).toFixed(2));
    if (current.stage === 'new' || reps === 0) {
      intervalDays = 4;
      reps = 2;
      nextStage = 'review';
    } else {
      intervalDays = Math.max(4, Math.round(intervalDays * easeFactor * 1.3));
      reps += 1;
      nextStage = intervalDays >= 21 && reps >= 3 ? 'mastered' : 'review';
    }
  }

  const due = new Date(now.getTime() + intervalDays * DAY_MS);
  return {
    stage: nextStage,
    easeFactor,
    intervalDays,
    reps,
    lapses,
    dueDate: due.toISOString(),
  };
}

export function formatIntervalLabel(intervalDays: number, rating?: SrsRating): string {
  if (rating === 'again' || intervalDays === 0) return '< 1m';
  if (intervalDays < 1) {
    const hours = Math.max(1, Math.round(intervalDays * 24));
    return `${hours}h`;
  }
  if (intervalDays < 7) {
    return `${Math.round(intervalDays)}d`;
  }
  if (intervalDays < 30) {
    const weeks = Math.round(intervalDays / 7);
    return `${weeks}w`;
  }
  const months = Math.max(1, Math.round(intervalDays / 30));
  return `${months}mo`;
}

export function getIntervalPreview(state: SrsState, rating: SrsRating): string {
  const next = applySrsRating(state, rating);
  return formatIntervalLabel(next.intervalDays, rating);
}

export function isCardDue(card: FlashcardItem, now: Date = new Date()): boolean {
  if (card.srs.stage === 'new') return true;
  return new Date(card.srs.dueDate).getTime() <= now.getTime();
}

export interface DeckStatsSummary {
  total: number;
  newCount: number;
  learningCount: number;
  reviewCount: number;
  masteredCount: number;
  dueCount: number;
  masteryPercent: number;
  avgIntervalDays: number;
}

export function getDeckStats(
  deck: FlashcardDeck,
  now: Date = new Date()
): DeckStatsSummary {
  return summarizeCards(deck.cards, now);
}

export function summarizeCards(
  cards: FlashcardItem[],
  now: Date = new Date()
): DeckStatsSummary {
  const total = cards.length;
  let newCount = 0;
  let learningCount = 0;
  let reviewCount = 0;
  let masteredCount = 0;
  let dueCount = 0;
  let intervalSum = 0;
  let intervalCount = 0;

  for (const card of cards) {
    switch (card.srs.stage) {
      case 'new':
        newCount += 1;
        break;
      case 'learning':
        learningCount += 1;
        break;
      case 'review':
        reviewCount += 1;
        break;
      case 'mastered':
        masteredCount += 1;
        break;
    }
    if (isCardDue(card, now)) {
      dueCount += 1;
    }
    if (card.srs.intervalDays > 0) {
      intervalSum += card.srs.intervalDays;
      intervalCount += 1;
    }
  }

  // Mastery weights: mastered = 100%, review = 60%, learning = 25%
  const weighted = masteredCount * 1 + reviewCount * 0.6 + learningCount * 0.25;
  const masteryPercent = total > 0 ? Math.round((weighted / total) * 100) : 0;
  const avgIntervalDays =
    intervalCount > 0 ? Number((intervalSum / intervalCount).toFixed(1)) : 0;

  return {
    total,
    newCount,
    learningCount,
    reviewCount,
    masteredCount,
    dueCount,
    masteryPercent,
    avgIntervalDays,
  };
}
