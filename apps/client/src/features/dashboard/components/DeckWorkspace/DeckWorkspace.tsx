"use client";

import { useState, type ReactNode } from "react";
import { EmptyCardsState } from "@/features/card";
import type { WorkspaceFilter } from "../../types";
import { WorkspaceHeader } from "../WorkspaceHeader";
import styles from "./DeckWorkspace.module.css";

interface DeckWorkspaceProps {
  title?: string;
  subtitle?: string;
  onOpenCreateCard?: () => void;
  children?: ReactNode;
}

export function DeckWorkspace({
  title,
  subtitle,
  onOpenCreateCard,
  children,
}: DeckWorkspaceProps) {
  const [filter, setFilter] = useState<WorkspaceFilter>("all");

  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        <WorkspaceHeader
          title={title}
          subtitle={subtitle}
          filter={filter}
          onFilterChange={setFilter}
          onOpenCreateCard={onOpenCreateCard}
        />

        {children ?? (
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
            onCreateCard={() => onOpenCreateCard?.()}
          />
        )}
      </div>
    </main>
  );
}
