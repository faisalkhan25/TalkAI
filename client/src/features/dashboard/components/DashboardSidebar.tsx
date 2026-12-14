"use client";

import type { DemoUserProfile } from "@/demo-data";
import { SPRING } from "@/components/motion/springEase";
import type { Flashcard } from "@/features/card/types";
import type { Deck } from "@/features/decks/types";
import { SidebarBrandHeader } from "./dashboard-sidebar/SidebarBrandHeader";
import { SidebarCreateDock } from "./dashboard-sidebar/SidebarCreateDock";
import { SidebarDeckList } from "./dashboard-sidebar/SidebarDeckList";
import { SidebarUserFooter } from "./dashboard-sidebar/SidebarUserFooter";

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
    <div className="flex h-full flex-col">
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
        className="hidden shrink-0 p-2.5 pr-0 md:flex md:flex-col"
        style={{
          width: isCollapsed ? 76 : 258,
          transition: `width 340ms ${SPRING}`,
        }}
      >
        <div
          className="flex h-full flex-col overflow-hidden rounded-[18px]"
          style={{
            backgroundColor: "var(--panel-bg)",
            boxShadow: "0 0 0 1px var(--card-border)",
          }}
        >
          {renderSidebarContent(isCollapsed, false)}
        </div>
      </aside>

      {isMobileOpen && (
        <div className="fixed inset-0 z-40 flex p-2.5 md:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            aria-hidden="true"
            onClick={onCloseMobile}
          />
          <aside
            className="relative z-50 flex h-full w-[264px] max-w-[82vw] flex-col overflow-hidden rounded-[18px]"
            style={{
              backgroundColor: "var(--panel-bg)",
              boxShadow: "0 0 0 1px var(--card-border)",
            }}
          >
            {renderSidebarContent(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
