"use client";

import { IconChevronRightFillDuo18 } from "nucleo-ui-essential-fill-duo-18";
import { Flow } from "@/components/motion/Flow";
import type { Deck, DeckStats } from "../types";
import { DeckIcon } from "./DeckIcon";

interface SubDeckCardProps {
  deck: Deck;
  stats: DeckStats;
  isDark: boolean;
  onOpenDeck: (deckId: string) => void;
}

export function SubDeckCard({
  deck,
  stats,
  isDark,
  onOpenDeck,
}: SubDeckCardProps) {
  const solvedRatio =
    stats.totalCardCount > 0
      ? Math.round((stats.solvedCardCount / stats.totalCardCount) * 100)
      : 0;

  return (
    <button
      type="button"
      onClick={() => onOpenDeck(deck.id)}
      className="dashboard-surface group flex w-full cursor-pointer flex-col justify-between rounded-[16px] p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <DeckIcon
              icon={deck.icon}
              accent={deck.accent}
              isDark={isDark}
              size={18}
            />
            <h3
              className="truncate text-[14.5px] font-semibold tracking-[-0.015em]"
              style={{ color: "var(--text-primary)" }}
            >
              {deck.name}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {stats.dueCardCount > 0 && (
              <span
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] font-medium tabular-nums"
                style={{
                  backgroundColor: isDark
                    ? "rgba(245, 158, 11, 0.14)"
                    : "rgba(217, 119, 6, 0.1)",
                  color: isDark ? "#fbbf24" : "#b45309",
                }}
              >
                <Flow value={stats.dueCardCount} /> due
              </span>
            )}
            <IconChevronRightFillDuo18
              size={14}
              aria-hidden="true"
              className="transition-colors"
              style={{ color: "var(--text-muted)" }}
            />
          </div>
        </div>

        <p
          className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {deck.description}
        </p>
      </div>

      <div className="mt-4">
        <div
          className="flex items-center justify-between text-[11.5px] tabular-nums"
          style={{ color: "var(--text-muted)" }}
        >
          <span>
            {stats.subDeckCount > 0 ? (
              <>
                <Flow value={stats.subDeckCount} />{" "}
                {stats.subDeckCount === 1 ? "sub-deck" : "sub-decks"} ·{" "}
              </>
            ) : null}
            <Flow value={stats.totalCardCount} />{" "}
            {stats.totalCardCount === 1 ? "card" : "cards"}
          </span>
          <span>
            <Flow value={solvedRatio} />%
          </span>
        </div>

        <div
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: "var(--bar-track)" }}
        >
          <div
            className="bar-transition h-full rounded-full"
            style={{
              width: `${solvedRatio}%`,
              backgroundColor:
                solvedRatio === 100
                  ? isDark
                    ? "#34d399"
                    : "#10b981"
                  : "var(--curve-active)",
            }}
          />
        </div>
      </div>
    </button>
  );
}
