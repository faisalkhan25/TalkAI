"use client";

import { SectionHeader } from "@/shared/components/ui/SectionHeader";
import type { Flashcard, ReviewIntervalOption } from "../../types";
import { FlashcardItem } from "../FlashcardItem";
import styles from "./FlashcardGrid.module.css";

interface FlashcardGridProps {
  cards: Flashcard[];
  revealedCardIds: Set<string>;
  isDark: boolean;
  onToggleReveal: (cardId: string) => void;
  onRateCard: (cardId: string, interval: ReviewIntervalOption) => void;
}

export function FlashcardGrid({
  cards,
  revealedCardIds,
  isDark,
  onToggleReveal,
  onRateCard,
}: FlashcardGridProps) {
  if (cards.length === 0) return null;

  return (
    <section aria-labelledby="cards-heading">
      <SectionHeader id="cards-heading" title="Cards" count={cards.length} />

      <div className={styles.grid}>
        {cards.map((card) => (
          <FlashcardItem
            key={card.id}
            card={card}
            isRevealed={revealedCardIds.has(card.id)}
            isDark={isDark}
            onToggleReveal={onToggleReveal}
            onRateCard={onRateCard}
          />
        ))}
      </div>
    </section>
  );
}
