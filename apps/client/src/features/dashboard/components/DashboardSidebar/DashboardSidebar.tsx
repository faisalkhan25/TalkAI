"use client";

import { IconFolderOpenFillDuo18 } from "nucleo-ui-essential-fill-duo-18";
import { cn } from "@/shared/lib/cn";
import { SPRING } from "@/shared/utils/springEase";
import { SidebarActionButton } from "../SidebarActionButton";
import { SidebarBrandHeader } from "../SidebarBrandHeader";
import { SidebarDeckList } from "../SidebarDeckList";
import { SidebarUserFooter } from "../SidebarUserFooter";
import styles from "./DashboardSidebar.module.css";

interface DashboardSidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onCreateDeck?: () => void;
}

export function DashboardSidebar({
  isCollapsed,
  isMobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onCreateDeck,
}: DashboardSidebarProps) {
  const renderSidebarContent = (collapsed: boolean, isMobileDrawer: boolean) => (
    <div className={styles.content}>
      <SidebarBrandHeader
        isCollapsed={collapsed}
        toggleLabel={isMobileDrawer ? "Close sidebar" : undefined}
        onToggleCollapse={isMobileDrawer ? onCloseMobile : onToggleCollapse}
      />

      <SidebarDeckList isCollapsed={collapsed} />

      <div className={styles.createDock}>
        <SidebarActionButton
          label="Create deck"
          isCollapsed={collapsed}
          emphasis="primary"
          icon={<IconFolderOpenFillDuo18 size={16} aria-hidden="true" />}
          onClick={() => onCreateDeck?.()}
        />
      </div>

      <SidebarUserFooter isCollapsed={collapsed} />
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
