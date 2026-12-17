"use client";

import { useState, type ReactNode } from "react";
import { DashboardSidebar } from "../DashboardSidebar";
import styles from "./AppShell.module.css";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className={styles.shell}>
      {/* Compact mobile top bar */}
      <div className={styles.mobileTopBar}>
        <button
          type="button"
          onClick={() => setIsMobileOpen(true)}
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

      {/* Persistent sidebar + active route workspace */}
      <div className={styles.frame}>
        <DashboardSidebar
          isCollapsed={isCollapsed}
          isMobileOpen={isMobileOpen}
          onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
          onCloseMobile={() => setIsMobileOpen(false)}
        />

        {children}
      </div>
    </div>
  );
}
