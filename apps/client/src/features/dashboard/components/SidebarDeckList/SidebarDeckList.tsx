"use client";

import { IconLayers3FillDuo18 } from "nucleo-ui-essential-fill-duo-18";
import { cn } from "@/shared/lib/cn";
import styles from "./SidebarDeckList.module.css";

interface SidebarDeckListProps {
  isCollapsed: boolean;
}

export function SidebarDeckList({ isCollapsed }: SidebarDeckListProps) {
  return (
    <nav aria-label="Decks" className={styles.nav}>
      <div className={styles.topSlot}>
        <div
          className={cn(
            styles.rootBadge,
            isCollapsed && styles.rootBadgeCollapsed,
          )}
        >
          <IconLayers3FillDuo18 size={16} aria-hidden="true" />
          {!isCollapsed && <span className={styles.rootLabel}>Root</span>}
        </div>

        {!isCollapsed && <div className={styles.sectionLabel}>Decks</div>}
      </div>

      {/* Render decks fetched from the backend API here */}
      <div className={styles.deckList} />
    </nav>
  );
}
