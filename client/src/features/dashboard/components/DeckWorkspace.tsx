"use client";

import { EmptyCardsState } from "@/features/card/components/EmptyCardsState";
import { FlashcardGrid } from "@/features/card/components/FlashcardGrid";
import type { Flashcard, ReviewIntervalOption } from "@/features/card/types";
import type { Deck } from "@/features/decks/types";
import type { WorkspaceFilter } from "../types";
import { WorkspaceHeader } from "./deck-workspace/WorkspaceHeader";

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
    <main className="min-w-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-[1040px] space-y-6">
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
