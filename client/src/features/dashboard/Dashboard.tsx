"use client";

import { DEMO_USER_PROFILE } from "@/demo-data";
import { CreateDeckDialog } from "@/features/decks/components/CreateDeckDialog";
import { CreateCardUploadDialog } from "@/features/upload/components/CreateCardUploadDialog";
import { useThemeToggle } from "@/hooks/useThemeToggle";
import { DashboardSidebar } from "./components/DashboardSidebar";
import { DeckWorkspace } from "./components/DeckWorkspace";
import { useDashboardWorkspace } from "./hooks/useDashboardWorkspace";

export default function DashboardFeature() {
  const { isDark, toggleTheme } = useThemeToggle();
  const workspace = useDashboardWorkspace();

  return (
    <div
      className="flex min-h-dvh w-full flex-col md:h-dvh md:overflow-hidden"
      style={{ backgroundColor: "var(--page-bg)" }}
    >
      {/* Compact mobile top bar */}
      <div
        className="flex h-13 shrink-0 items-center justify-between border-b px-4 md:hidden"
        style={{
          backgroundColor: "var(--panel-bg)",
          borderColor: "var(--border-hairline)",
        }}
      >
        <button
          type="button"
          onClick={() => workspace.setIsMobileSidebarOpen(true)}
          aria-label="Open decks sidebar"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg"
          style={{ color: "var(--text-primary)" }}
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

        <span
          className="text-[14.5px] font-semibold tracking-[-0.02em]"
          style={{ color: "var(--text-primary)" }}
        >
          TalkAI
        </span>

        <span className="h-8 w-8" aria-hidden="true" />
      </div>

      {/* Main 3-column dashboard frame */}
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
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
