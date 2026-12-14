"use client";

import { Flow } from "@/components/motion/Flow";
import type { Flashcard } from "@/features/card/types";
import type { Deck } from "../types";
import { getDeckStats } from "../utils/deckHierarchyHelpers";
import { SubDeckCard } from "./SubDeckCard";

interface SubDeckGridProps {
  decks: Deck[];
  allDecks: Deck[];
  allCards: Flashcard[];
  isDark: boolean;
  isRootLevel: boolean;
  onOpenDeck: (deckId: string) => void;
}

export function SubDeckGrid({
  decks,
  allDecks,
  allCards,
  isDark,
  isRootLevel,
  onOpenDeck,
}: SubDeckGridProps) {
  if (decks.length === 0) return null;

  return (
    <section aria-labelledby="sub-decks-heading">
      <div className="mb-3 flex items-baseline gap-2">
        <h2
          id="sub-decks-heading"
          className="text-[14px] font-semibold tracking-[-0.015em]"
          style={{ color: "var(--text-primary)" }}
        >
          {isRootLevel ? "Decks" : "Sub-decks"}
        </h2>
        <span
          className="text-[12px] tabular-nums"
          style={{ color: "var(--text-muted)" }}
        >
          <Flow value={decks.length} />
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {decks.map((deck) => (
          <SubDeckCard
            key={deck.id}
            deck={deck}
            stats={getDeckStats(deck.id, allDecks, allCards)}
            isDark={isDark}
            onOpenDeck={onOpenDeck}
          />
        ))}
      </div>
    </section>
  );
}
