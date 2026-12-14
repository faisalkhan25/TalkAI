"use client";

import { IconFolderOpenFillDuo18 } from "nucleo-ui-essential-fill-duo-18";
import { SidebarActionButton } from "./SidebarActionButton";

interface SidebarCreateDockProps {
  isCollapsed: boolean;
  onOpenCreateDeck: () => void;
}

export function SidebarCreateDock({
  isCollapsed,
  onOpenCreateDeck,
}: SidebarCreateDockProps) {
  return (
    <div
      className="shrink-0 border-t px-2.5 py-2.5"
      style={{ borderColor: "var(--border-hairline)" }}
    >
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
