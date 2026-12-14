import type { Flashcard } from "@/features/card/types";
import {
  getTodayIsoDate,
  isCardDue,
  isCardOverdue,
} from "@/features/card/utils/cardSchedulingHelpers";
import type {
  Deck,
  DeckAccentHue,
  DeckStats,
  DueDeckSummary,
} from "../types";

export function getChildDecks(decks: Deck[], parentId: string | null): Deck[] {
  return decks.filter((deck) => deck.parentId === parentId);
}

export function getDescendantDeckIds(decks: Deck[], rootDeckId: string): Set<string> {
  const collected = new Set<string>([rootDeckId]);
  let added = true;

  while (added) {
    added = false;
    for (const deck of decks) {
      if (deck.parentId && collected.has(deck.parentId) && !collected.has(deck.id)) {
        collected.add(deck.id);
        added = true;
      }
    }
  }

  return collected;
}

export function getDeckStats(
  deckId: string,
  decks: Deck[],
  cards: Flashcard[],
): DeckStats {
  const subDeckCount = decks.filter((d) => d.parentId === deckId).length;
  const directCardCount = cards.filter((c) => c.deckId === deckId).length;
  const scopeIds = getDescendantDeckIds(decks, deckId);
  const scopedCards = cards.filter((c) => c.deckId !== null && scopeIds.has(c.deckId));
  const todayIso = getTodayIsoDate();

  let dueCardCount = 0;
  let solvedCardCount = 0;
  for (const card of scopedCards) {
    if (card.isSolved) solvedCardCount += 1;
    if (isCardDue(card, todayIso)) dueCardCount += 1;
  }

  return {
    subDeckCount,
    directCardCount,
    totalCardCount: scopedCards.length,
    dueCardCount,
    solvedCardCount,
  };
}

export function getDeckBreadcrumb(
  decks: Deck[],
  activeDeckId: string | null,
): Deck[] {
  if (!activeDeckId) return [];
  const deckMap = new Map(decks.map((d) => [d.id, d]));
  const chain: Deck[] = [];
  let cursor: Deck | undefined = deckMap.get(activeDeckId);

  while (cursor) {
    chain.unshift(cursor);
    cursor = cursor.parentId ? deckMap.get(cursor.parentId) : undefined;
  }

  return chain;
}

export function getDeckParentPathLabel(
  decks: Deck[],
  deck: Deck,
): string | null {
  if (!deck.parentId) return null;
  const ancestors = getDeckBreadcrumb(decks, deck.parentId);
  return ancestors.map((item) => item.name).join(" / ");
}

export function getDueDecksSummary(
  decks: Deck[],
  cards: Flashcard[],
): DueDeckSummary[] {
  const todayIso = getTodayIsoDate();
  const deckMap = new Map(decks.map((d) => [d.id, d]));
  const buckets = new Map<string, DueDeckSummary>();

  for (const card of cards) {
    if (!isCardDue(card, todayIso)) continue;

    const key = card.deckId ?? "__root__";
    const existing = buckets.get(key);
    const overdue = isCardOverdue(card, todayIso) ? 1 : 0;

    if (existing) {
      existing.dueCount += 1;
      existing.overdueCount += overdue;
      continue;
    }

    if (card.deckId === null) {
      buckets.set(key, {
        deckId: null,
        deckName: "Root deck",
        parentPath: null,
        dueCount: 1,
        overdueCount: overdue,
        accent: "blue",
        icon: "layers",
      });
    } else {
      const deck = deckMap.get(card.deckId);
      if (!deck) continue;
      buckets.set(key, {
        deckId: deck.id,
        deckName: deck.name,
        parentPath: getDeckParentPathLabel(decks, deck),
        dueCount: 1,
        overdueCount: overdue,
        accent: deck.accent,
        icon: deck.icon,
      });
    }
  }

  return Array.from(buckets.values()).sort((a, b) => {
    if (b.overdueCount !== a.overdueCount) return b.overdueCount - a.overdueCount;
    if (b.dueCount !== a.dueCount) return b.dueCount - a.dueCount;
    return a.deckName.localeCompare(b.deckName);
  });
}

export function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

const ACCENT_ICON_COLORS: Record<DeckAccentHue, { light: string; dark: string }> = {
  blue: { light: "oklch(0.56 0.2 255)", dark: "oklch(0.7 0.19 255)" },
  green: { light: "oklch(0.6 0.19 148)", dark: "oklch(0.77 0.2 148)" },
  orange: { light: "oklch(0.64 0.19 52)", dark: "oklch(0.76 0.19 52)" },
  violet: { light: "oklch(0.56 0.21 298)", dark: "oklch(0.7 0.21 298)" },
  red: { light: "oklch(0.58 0.21 27)", dark: "oklch(0.69 0.22 27)" },
  cyan: { light: "oklch(0.58 0.14 212)", dark: "oklch(0.78 0.15 212)" },
};

export function getAccentIconColor(accent: DeckAccentHue, isDark: boolean): string {
  return isDark ? ACCENT_ICON_COLORS[accent].dark : ACCENT_ICON_COLORS[accent].light;
}
