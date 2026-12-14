"use client";

import type { ReactNode } from "react";
import { Button } from "@ui-sdk/react/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip";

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

  const buttonClasses = [
    "group flex w-full cursor-pointer items-center rounded-[10px] text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2",
    isCollapsed ? "h-10 justify-center px-0" : "h-9 justify-between px-2.5",
    isPrimary
      ? "btn-primary"
      : isActive
        ? "bg-[var(--btn-soft-bg)] text-[var(--text-primary)]"
        : "text-[var(--text-secondary)] hover:bg-[var(--btn-soft-bg)] hover:text-[var(--text-primary)]",
  ].join(" ");

  const buttonNode = (
    <Button
      onClick={onClick}
      aria-label={label}
      aria-current={isActive ? "page" : undefined}
      className={buttonClasses}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <span className="flex shrink-0 items-center justify-center">{icon}</span>
        {!isCollapsed && <span className="truncate">{label}</span>}
      </span>
      {!isCollapsed && trailingBadge && (
        <span className="ml-2 shrink-0">{trailingBadge}</span>
      )}
    </Button>
  );

  if (!isCollapsed) {
    return buttonNode;
  }

  return (
    <Tooltip>
      <TooltipTrigger render={buttonNode} />
      <TooltipContent side="right" className="dashboard-tooltip">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
