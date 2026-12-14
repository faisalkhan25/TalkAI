"use client";

import { Flow } from "@/components/motion/Flow";
import type { Flashcard, ReviewIntervalOption } from "../types";
import { FlashcardItem } from "./FlashcardItem";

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
      <div className="mb-3 flex items-baseline gap-2">
        <h2
          id="cards-heading"
          className="text-[14px] font-semibold tracking-[-0.015em]"
          style={{ color: "var(--text-primary)" }}
        >
          Cards
        </h2>
        <span
          className="text-[12px] tabular-nums"
          style={{ color: "var(--text-muted)" }}
        >
          <Flow value={cards.length} />
        </span>
      </div>

      <div
        className="grid gap-3"
        style={{
          gridTemplateColumns:
            "repeat(auto-fill, minmax(min(100%, 204px), 1fr))",
        }}
      >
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
