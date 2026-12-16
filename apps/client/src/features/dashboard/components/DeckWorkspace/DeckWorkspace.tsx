"use client";

import {
  EmptyCardsState,
  FlashcardGrid,
  type Flashcard,
  type ReviewIntervalOption,
} from "@/features/card";
import type { Deck } from "@/features/decks/types";
import type { WorkspaceFilter } from "../../types";
import { WorkspaceHeader } from "../WorkspaceHeader";
import styles from "./DeckWorkspace.module.css";

interface DeckWorkspaceProps {
  userFirstName: string;
  activeDeck: Deck | null;
  breadcrumb: Deck[];
  cards: Flashcard[];
  totalDueCount: number;
  dueDeckCount: number;
  filter: WorkspaceFilter;
  revealedCardIds: Set<string>;
  isDark: boolean;
  onFilterChange: (next: WorkspaceFilter) => void;
  onNavigateDeck: (deckId: string | null) => void;
  onToggleReveal: (cardId: string) => void;
  onRateCard: (cardId: string, interval: ReviewIntervalOption) => void;
  onOpenCreateCard: () => void;
}

export function DeckWorkspace({
  userFirstName,
  activeDeck,
  breadcrumb,
  cards,
  totalDueCount,
  dueDeckCount,
  filter,
  revealedCardIds,
  isDark,
  onFilterChange,
  onNavigateDeck,
  onToggleReveal,
  onRateCard,
  onOpenCreateCard,
}: DeckWorkspaceProps) {
  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        <WorkspaceHeader
          userFirstName={userFirstName}
          activeDeck={activeDeck}
          breadcrumb={breadcrumb}
          totalDueCount={totalDueCount}
          dueDeckCount={dueDeckCount}
          filter={filter}
          onFilterChange={onFilterChange}
          onNavigateDeck={onNavigateDeck}
          onOpenCreateCard={onOpenCreateCard}
        />

        {cards.length === 0 ? (
          <EmptyCardsState
            title={
              filter === "due"
                ? "No due cards in this deck"
                : "No cards in this deck yet"
            }
            description={
              filter === "due"
                ? "Every card in this deck is solved or scheduled for a later date."
                : "Add a flashcard to start practicing recall in this deck."
            }
            onCreateCard={onOpenCreateCard}
          />
        ) : (
          <FlashcardGrid
            cards={cards}
            revealedCardIds={revealedCardIds}
            isDark={isDark}
            onToggleReveal={onToggleReveal}
            onRateCard={onRateCard}
          />
        )}
      </div>
    </main>
  );
}
