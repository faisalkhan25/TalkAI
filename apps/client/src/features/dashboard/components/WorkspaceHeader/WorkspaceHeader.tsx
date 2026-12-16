"use client";

import { useSyncExternalStore } from "react";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import {
  IconChevronRightFillDuo18,
  IconSquarePlusFillDuo18,
} from "nucleo-ui-essential-fill-duo-18";
import type { Deck } from "@/features/decks/types";
import { getTimeGreeting } from "@/features/decks/utils/deckHierarchyHelpers";
import { Button } from "@/shared/components/ui/Button";
import { Flow } from "@/shared/components/ui/Flow";
import { SPRING } from "@/shared/utils/springEase";
import type { WorkspaceFilter } from "../../types";
import styles from "./WorkspaceHeader.module.css";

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
    <header className={styles.header}>
      {/* Fixed-height breadcrumb row so header never shifts vertically */}
      <nav aria-label="Deck breadcrumb" className={styles.breadcrumb}>
        {activeDeck ? (
          <>
            <button
              type="button"
              onClick={() => onNavigateDeck(null)}
              className={styles.crumbButton}
            >
              Root
            </button>
            {breadcrumb.map((crumb, index) => {
              const isLast = index === breadcrumb.length - 1;
              return (
                <span key={crumb.id} className={styles.crumbItem}>
                  <IconChevronRightFillDuo18 size={12} aria-hidden="true" />
                  {isLast ? (
                    <span className={styles.crumbCurrent}>{crumb.name}</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigateDeck(crumb.id)}
                      className={styles.crumbButton}
                    >
                      {crumb.name}
                    </button>
                  )}
                </span>
              );
            })}
          </>
        ) : (
          <span className={styles.crumbCurrent}>Root</span>
        )}
      </nav>

      {/* Title + actions row (wraps cleanly when space is narrow) */}
      <div className={styles.titleRow}>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>
            {activeDeck ? activeDeck.name : `${greeting}, ${userFirstName}`}
          </h1>

          <p className={styles.subtitle}>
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

        <div className={styles.actions}>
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
            variant="primary"
            onClick={onOpenCreateCard}
            className={styles.createButton}
          >
            <IconSquarePlusFillDuo18 size={15} aria-hidden="true" />
            Create card
          </Button>
        </div>
      </div>
    </header>
  );
}
