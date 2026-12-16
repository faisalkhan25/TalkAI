"use client";

import type { ReactNode } from "react";
import { Button } from "@/shared/components/ui/Button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/components/ui/Tooltip";
import { cn } from "@/shared/lib/cn";
import styles from "./SidebarActionButton.module.css";

interface SidebarActionButtonProps {
  label: string;
  icon: ReactNode;
  isCollapsed: boolean;
  isActive?: boolean;
  emphasis?: "primary" | "default";
  trailingBadge?: ReactNode;
  onClick: () => void;
}

export function SidebarActionButton({
  label,
  icon,
  isCollapsed,
  isActive = false,
  emphasis = "default",
  trailingBadge,
  onClick,
}: SidebarActionButtonProps) {
  const isPrimary = emphasis === "primary";

  const buttonClasses = cn(
    styles.button,
    isCollapsed ? styles.collapsed : styles.expanded,
    !isPrimary && (isActive ? styles.active : styles.default),
  );

  const buttonNode = (
    <Button
      variant={isPrimary ? "primary" : "unstyled"}
      onClick={onClick}
      aria-label={label}
      aria-current={isActive ? "page" : undefined}
      className={buttonClasses}
    >
      <span className={styles.leading}>
        <span className={styles.iconWrap}>{icon}</span>
        {!isCollapsed && <span className={styles.label}>{label}</span>}
      </span>
      {!isCollapsed && trailingBadge && (
        <span className={styles.trailing}>{trailingBadge}</span>
      )}
    </Button>
  );

  if (!isCollapsed) {
    return buttonNode;
  }

  return (
    <Tooltip>
      <TooltipTrigger render={buttonNode} />
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  );
}
