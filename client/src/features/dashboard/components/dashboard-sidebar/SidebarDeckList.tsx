"use client";

import {
  IconChevronLeftFillDuo18,
  IconLayers3FillDuo18,
} from "nucleo-ui-essential-fill-duo-18";
import { Flow } from "@/components/motion/Flow";
import type { Flashcard } from "@/features/card/types";
import { DeckIcon } from "@/features/decks/components/DeckIcon";
import type { Deck } from "@/features/decks/types";
import {
  getAccentIconColor,
  getDeckStats,
} from "@/features/decks/utils/deckHierarchyHelpers";
import { SidebarActionButton } from "./SidebarActionButton";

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
    <nav
      aria-label="Decks"
      className="flex min-h-0 flex-1 flex-col overflow-y-auto px-2.5 py-3"
    >
      {/* Fixed top navigation slot so deck list never shifts vertically */}
      <div className="mb-2 shrink-0">
        {activeDeck ? (
          <SidebarActionButton
            label={`Back to ${backLabel}`}
            isCollapsed={isCollapsed}
            icon={<IconChevronLeftFillDuo18 size={15} aria-hidden="true" />}
            onClick={() => onSelectDeck(activeDeck.parentId)}
          />
        ) : (
          <div
            className={`flex h-9 items-center rounded-[10px] text-[13.5px] font-medium ${
              isCollapsed ? "justify-center px-0" : "gap-2.5 px-2.5"
            }`}
            style={{
              backgroundColor: "var(--btn-soft-bg)",
              color: "var(--text-primary)",
            }}
          >
            <IconLayers3FillDuo18
              size={16}
              style={{ color: getAccentIconColor("blue", isDark) }}
              aria-hidden="true"
            />
            {!isCollapsed && <span className="truncate">Root</span>}
          </div>
        )}

        {!isCollapsed && (
          <div
            className="mt-2 flex h-5 items-center truncate px-2.5 text-[11px] font-medium tracking-[0.04em] uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            {activeDeck ? activeDeck.name : "Decks"}
          </div>
        )}
      </div>

      {subDecks.length === 0 ? (
        !isCollapsed && (
          <p
            className="px-2.5 py-2 text-[12.5px]"
            style={{ color: "var(--text-muted)" }}
          >
            No sub-decks in this deck.
          </p>
        )
      ) : (
        <div className="space-y-0.5">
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
                    <span
                      className="inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-medium tabular-nums"
                      style={{
                        backgroundColor: isDark
                          ? "rgba(245, 158, 11, 0.14)"
                          : "rgba(217, 119, 6, 0.1)",
                        color: isDark ? "#fbbf24" : "#b45309",
                      }}
                    >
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
