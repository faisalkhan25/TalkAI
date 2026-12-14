"use client";

import { useSyncExternalStore } from "react";
import { Button } from "@ui-sdk/react/button";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import {
  IconChevronRightFillDuo18,
  IconSquarePlusFillDuo18,
} from "nucleo-ui-essential-fill-duo-18";
import { Flow } from "@/components/motion/Flow";
import { SPRING } from "@/components/motion/springEase";
import type { Deck } from "@/features/decks/types";
import { getTimeGreeting } from "@/features/decks/utils/deckHierarchyHelpers";
import type { WorkspaceFilter } from "../../types";

const emptySubscribe = () => () => {};
const getServerGreeting = () => "Good afternoon";

interface WorkspaceHeaderProps {
  userFirstName: string;
  activeDeck: Deck | null;
  breadcrumb: Deck[];
  totalDueCount: number;
  dueDeckCount: number;
  filter: WorkspaceFilter;
  onFilterChange: (next: WorkspaceFilter) => void;
  onNavigateDeck: (deckId: string | null) => void;
  onOpenCreateCard: () => void;
}

const FILTER_ITEMS: { value: WorkspaceFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "due", label: "Due" },
];

export function WorkspaceHeader({
  userFirstName,
  activeDeck,
  breadcrumb,
  totalDueCount,
  dueDeckCount,
  filter,
  onFilterChange,
  onNavigateDeck,
  onOpenCreateCard,
}: WorkspaceHeaderProps) {
  const greeting = useSyncExternalStore(
    emptySubscribe,
    getTimeGreeting,
    getServerGreeting,
  );

  return (
    <header className="space-y-1.5">
      {/* Fixed-height breadcrumb row so header never shifts vertically */}
      <nav
        aria-label="Deck breadcrumb"
        className="flex h-6 flex-wrap items-center gap-1 text-[12.5px]"
        style={{ color: "var(--text-muted)" }}
      >
        {activeDeck ? (
          <>
            <button
              type="button"
              onClick={() => onNavigateDeck(null)}
              className="cursor-pointer rounded px-1 py-0.5 transition-colors hover:text-[var(--text-primary)]"
            >
              Root
            </button>
            {breadcrumb.map((crumb, index) => {
              const isLast = index === breadcrumb.length - 1;
              return (
                <span key={crumb.id} className="inline-flex items-center gap-1">
                  <IconChevronRightFillDuo18 size={12} aria-hidden="true" />
                  {isLast ? (
                    <span
                      className="px-1 font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {crumb.name}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigateDeck(crumb.id)}
                      className="cursor-pointer rounded px-1 py-0.5 transition-colors hover:text-[var(--text-primary)]"
                    >
                      {crumb.name}
                    </button>
                  )}
                </span>
              );
            })}
          </>
        ) : (
          <span
            className="px-1 font-medium"
            style={{ color: "var(--text-primary)" }}
          >
            Root
          </span>
        )}
      </nav>

      {/* Title + actions row (wraps cleanly when space is narrow) */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="min-w-[220px] flex-1">
          <h1
            className="text-[22px] font-semibold leading-tight tracking-[-0.03em] sm:text-[24px]"
            style={{ color: "var(--text-primary)" }}
          >
            {activeDeck ? activeDeck.name : `${greeting}, ${userFirstName}`}
          </h1>

          <p
            className="mt-1 min-h-[20px] text-[13.5px] leading-[1.45] tabular-nums"
            style={{ color: "var(--text-secondary)" }}
          >
            {activeDeck ? (
              activeDeck.description || "Cards in this deck."
            ) : totalDueCount > 0 ? (
              <>
                <Flow value={totalDueCount} />{" "}
                {totalDueCount === 1 ? "card" : "cards"} due across{" "}
                <Flow value={dueDeckCount} />{" "}
                {dueDeckCount === 1 ? "deck" : "decks"}
              </>
            ) : (
              "All cards are caught up for today."
            )}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5 self-start sm:self-center">
          <SegmentedControl
            aria-label="Filter cards"
            value={filter}
            onValueChange={(value) => onFilterChange(value as WorkspaceFilter)}
          >
            <SegmentedControlIndicator
              style={{ transitionTimingFunction: SPRING }}
            />
            {FILTER_ITEMS.map((item) => (
              <SegmentedControlItem key={item.value} value={item.value}>
                {item.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>

          <Button
            onClick={onOpenCreateCard}
            className="btn-primary inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[10px] px-3.5 text-[13px] font-medium whitespace-nowrap"
          >
            <IconSquarePlusFillDuo18 size={15} aria-hidden="true" />
            Create card
          </Button>
        </div>
      </div>
    </header>
  );
}
