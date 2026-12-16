"use client";

import type { DemoUserProfile } from "@/demo-data";
import type { Flashcard } from "@/features/card/types";
import type { Deck } from "@/features/decks/types";
import { cn } from "@/shared/lib/cn";
import { SPRING } from "@/shared/utils/springEase";
import { SidebarBrandHeader } from "../SidebarBrandHeader";
import { SidebarCreateDock } from "../SidebarCreateDock";
import { SidebarDeckList } from "../SidebarDeckList";
import { SidebarUserFooter } from "../SidebarUserFooter";
import styles from "./DashboardSidebar.module.css";

interface DashboardSidebarProps {
  user: DemoUserProfile;
  activeDeck: Deck | null;
  parentDeck: Deck | null;
  subDecks: Deck[];
  allDecks: Deck[];
  cards: Flashcard[];
  isCollapsed: boolean;
  isMobileOpen: boolean;
  isDark: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onSelectDeck: (deckId: string | null) => void;
  onOpenCreateDeck: () => void;
  onToggleTheme: () => void;
}

export function DashboardSidebar({
  user,
  activeDeck,
  parentDeck,
  subDecks,
  allDecks,
  cards,
  isCollapsed,
  isMobileOpen,
  isDark,
  onToggleCollapse,
  onCloseMobile,
  onSelectDeck,
  onOpenCreateDeck,
  onToggleTheme,
}: DashboardSidebarProps) {
  const renderSidebarContent = (collapsed: boolean, isMobileDrawer: boolean) => (
    <div className={styles.content}>
      <SidebarBrandHeader
        isCollapsed={collapsed}
        toggleLabel={isMobileDrawer ? "Close sidebar" : undefined}
        onToggleCollapse={isMobileDrawer ? onCloseMobile : onToggleCollapse}
      />

      <SidebarDeckList
        activeDeck={activeDeck}
        parentDeck={parentDeck}
        subDecks={subDecks}
        allDecks={allDecks}
        cards={cards}
        isCollapsed={collapsed}
        isDark={isDark}
        onSelectDeck={onSelectDeck}
      />

      <SidebarCreateDock
        isCollapsed={collapsed}
        onOpenCreateDeck={onOpenCreateDeck}
      />

      <SidebarUserFooter
        user={user}
        isCollapsed={collapsed}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          styles.desktopAside,
          isCollapsed && styles.desktopAsideCollapsed,
        )}
        style={{ transition: `width 340ms ${SPRING}` }}
      >
        <div className={styles.panelSurface}>
          {renderSidebarContent(isCollapsed, false)}
        </div>
      </aside>

      {isMobileOpen && (
        <div className={styles.mobileOverlay}>
          <div
            className={styles.mobileBackdrop}
            aria-hidden="true"
            onClick={onCloseMobile}
          />
          <aside className={styles.mobileDrawer}>
            {renderSidebarContent(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
