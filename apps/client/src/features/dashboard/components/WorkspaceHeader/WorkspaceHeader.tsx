"use client";

import { useSyncExternalStore } from "react";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { IconSquarePlusFillDuo18 } from "nucleo-ui-essential-fill-duo-18";
import { getTimeGreeting } from "@/features/decks/utils/deckHierarchyHelpers";
import { Button } from "@/shared/components/ui/Button";
import { SPRING } from "@/shared/utils/springEase";
import type { WorkspaceFilter } from "../../types";
import styles from "./WorkspaceHeader.module.css";

const emptySubscribe = () => () => {};
const getServerGreeting = () => "Good afternoon";

const FILTER_ITEMS: { value: WorkspaceFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "due", label: "Due" },
];

interface WorkspaceHeaderProps {
  title?: string;
  subtitle?: string;
  filter: WorkspaceFilter;
  onFilterChange: (next: WorkspaceFilter) => void;
  onOpenCreateCard?: () => void;
}

export function WorkspaceHeader({
  title,
  subtitle = "All cards are caught up for today.",
  filter,
  onFilterChange,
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
        <span className={styles.crumbCurrent}>Root</span>
      </nav>

      {/* Title + actions row */}
      <div className={styles.titleRow}>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{title ?? greeting}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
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
            onClick={() => onOpenCreateCard?.()}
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
