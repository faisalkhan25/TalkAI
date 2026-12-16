"use client";

import { DEMO_USER_PROFILE } from "@/demo-data";
import { CreateDeckDialog } from "@/features/decks";
import { CreateCardUploadDialog } from "@/features/upload";
import { useThemeToggle } from "@/shared/hooks/useThemeToggle";
import { useDashboardWorkspace } from "../../hooks/useDashboardWorkspace";
import { DashboardSidebar } from "../DashboardSidebar";
import { DeckWorkspace } from "../DeckWorkspace";
import styles from "./Dashboard.module.css";

export function Dashboard() {
  const { isDark, toggleTheme } = useThemeToggle();
  const workspace = useDashboardWorkspace();

  return (
    <div className={styles.shell}>
      {/* Compact mobile top bar */}
      <div className={styles.mobileTopBar}>
        <button
          type="button"
          onClick={() => workspace.setIsMobileSidebarOpen(true)}
          aria-label="Open decks sidebar"
          className={styles.menuButton}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16" />
            <path d="M4 12h16" />
            <path d="M4 17h16" />
          </svg>
        </button>

        <span className={styles.mobileBrand}>TalkAI</span>

        <span className={styles.mobileSpacer} aria-hidden="true" />
      </div>

      {/* Main dashboard frame */}
      <div className={styles.frame}>
        <DashboardSidebar
          user={DEMO_USER_PROFILE}
          activeDeck={workspace.activeDeck}
          parentDeck={workspace.parentDeck}
          subDecks={workspace.currentSubDecks}
          allDecks={workspace.decks}
          cards={workspace.cards}
          isCollapsed={workspace.isSidebarCollapsed}
          isMobileOpen={workspace.isMobileSidebarOpen}
          isDark={isDark}
          onToggleCollapse={workspace.toggleSidebarCollapsed}
          onCloseMobile={() => workspace.setIsMobileSidebarOpen(false)}
          onSelectDeck={workspace.navigateToDeck}
          onOpenCreateDeck={() => workspace.setIsCreateDeckOpen(true)}
          onToggleTheme={toggleTheme}
        />

        <DeckWorkspace
          userFirstName={DEMO_USER_PROFILE.firstName}
          activeDeck={workspace.activeDeck}
          breadcrumb={workspace.breadcrumb}
          cards={workspace.currentCards}
          totalDueCount={workspace.progressStats.dueCount}
          dueDeckCount={workspace.dueDecks.length}
          filter={workspace.filter}
          revealedCardIds={workspace.revealedCardIds}
          isDark={isDark}
          onFilterChange={workspace.setFilter}
          onNavigateDeck={workspace.navigateToDeck}
          onToggleReveal={workspace.toggleCardReveal}
          onRateCard={workspace.rateCard}
          onOpenCreateCard={() => workspace.setIsCreateCardOpen(true)}
        />
      </div>

      <CreateDeckDialog
        open={workspace.isCreateDeckOpen}
        currentDeck={workspace.activeDeck}
        isDark={isDark}
        onOpenChange={workspace.setIsCreateDeckOpen}
        onCreateDeck={workspace.createDeck}
      />

      <CreateCardUploadDialog
        open={workspace.isCreateCardOpen}
        currentDeck={workspace.activeDeck}
        isDark={isDark}
        onOpenChange={workspace.setIsCreateCardOpen}
        onUploadFiles={workspace.createCardsFromUpload}
      />
    </div>
  );
}
