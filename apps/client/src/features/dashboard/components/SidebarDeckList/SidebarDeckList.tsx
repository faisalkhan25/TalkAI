"use client";

import {
  IconChevronLeftFillDuo18,
  IconLayers3FillDuo18,
} from "nucleo-ui-essential-fill-duo-18";
import type { Flashcard } from "@/features/card/types";
import { DeckIcon } from "@/features/decks";
import type { Deck } from "@/features/decks/types";
import {
  getAccentIconColor,
  getDeckStats,
} from "@/features/decks/utils/deckHierarchyHelpers";
import { Flow } from "@/shared/components/ui/Flow";
import { cn } from "@/shared/lib/cn";
import { SidebarActionButton } from "../SidebarActionButton";
import styles from "./SidebarDeckList.module.css";

interface SidebarDeckListProps {
  activeDeck: Deck | null;
  parentDeck: Deck | null;
  subDecks: Deck[];
  allDecks: Deck[];
  cards: Flashcard[];
  isCollapsed: boolean;
  isDark: boolean;
  onSelectDeck: (deckId: string | null) => void;
}

export function SidebarDeckList({
  activeDeck,
  parentDeck,
  subDecks,
  allDecks,
  cards,
  isCollapsed,
  isDark,
  onSelectDeck,
}: SidebarDeckListProps) {
  const backLabel = parentDeck ? parentDeck.name : "Root";

  return (
    <nav aria-label="Decks" className={styles.nav}>
      {/* Fixed top navigation slot so deck list never shifts vertically */}
      <div className={styles.topSlot}>
        {activeDeck ? (
          <SidebarActionButton
            label={`Back to ${backLabel}`}
            isCollapsed={isCollapsed}
            icon={<IconChevronLeftFillDuo18 size={15} aria-hidden="true" />}
            onClick={() => onSelectDeck(activeDeck.parentId)}
          />
        ) : (
          <div
            className={cn(
              styles.rootBadge,
              isCollapsed && styles.rootBadgeCollapsed,
            )}
          >
            <IconLayers3FillDuo18
              size={16}
              style={{ color: getAccentIconColor("blue", isDark) }}
              aria-hidden="true"
            />
            {!isCollapsed && <span className={styles.rootLabel}>Root</span>}
          </div>
        )}

        {!isCollapsed && (
          <div className={styles.sectionLabel}>
            {activeDeck ? activeDeck.name : "Decks"}
          </div>
        )}
      </div>

      {subDecks.length === 0 ? (
        !isCollapsed && (
          <p className={styles.emptyMessage}>No sub-decks in this deck.</p>
        )
      ) : (
        <div className={styles.deckList}>
          {subDecks.map((deck) => {
            const stats = getDeckStats(deck.id, allDecks, cards);
            return (
              <SidebarActionButton
                key={deck.id}
                label={deck.name}
                isCollapsed={isCollapsed}
                icon={
                  <DeckIcon
                    icon={deck.icon}
                    accent={deck.accent}
                    isDark={isDark}
                    size={16}
                  />
                }
                trailingBadge={
                  stats.dueCardCount > 0 ? (
                    <span className={styles.dueBadge}>
                      <Flow value={stats.dueCardCount} />
                    </span>
                  ) : null
                }
                onClick={() => onSelectDeck(deck.id)}
              />
            );
          })}
        </div>
      )}
    </nav>
  );
}
