"use client";

import { IconFolderOpenFillDuo18 } from "nucleo-ui-essential-fill-duo-18";
import { SidebarActionButton } from "../SidebarActionButton";
import styles from "./SidebarCreateDock.module.css";

interface SidebarCreateDockProps {
  isCollapsed: boolean;
  onOpenCreateDeck: () => void;
}

export function SidebarCreateDock({
  isCollapsed,
  onOpenCreateDeck,
}: SidebarCreateDockProps) {
  return (
    <div className={styles.dock}>
      <SidebarActionButton
        label="Create deck"
        isCollapsed={isCollapsed}
        emphasis="primary"
        icon={<IconFolderOpenFillDuo18 size={16} aria-hidden="true" />}
        onClick={onOpenCreateDeck}
      />
    </div>
  );
}
