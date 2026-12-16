"use client";

import type { Flashcard } from "@/features/card/types";
import { SectionHeader } from "@/shared/components/ui/SectionHeader";
import type { Deck } from "../../types";
import { getDeckStats } from "../../utils/deckHierarchyHelpers";
import { SubDeckCard } from "../SubDeckCard";
import styles from "./SubDeckGrid.module.css";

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
      <SectionHeader
        id="sub-decks-heading"
        title={isRootLevel ? "Decks" : "Sub-decks"}
        count={decks.length}
      />

      <div className={styles.grid}>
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
