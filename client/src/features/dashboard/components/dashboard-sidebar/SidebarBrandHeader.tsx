"use client";

import Link from "next/link";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip";

interface SidebarBrandHeaderProps {
  isCollapsed: boolean;
  toggleLabel?: string;
  onToggleCollapse: () => void;
}

export function SidebarBrandHeader({
  isCollapsed,
  toggleLabel,
  onToggleCollapse,
}: SidebarBrandHeaderProps) {
  const buttonLabel =
    toggleLabel ?? (isCollapsed ? "Expand sidebar" : "Collapse sidebar");
  return (
    <div
      className={`flex h-14 shrink-0 items-center border-b px-3 ${
        isCollapsed ? "justify-center" : "justify-between"
      }`}
      style={{ borderColor: "var(--border-hairline)" }}
    >
      {!isCollapsed && (
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 rounded-lg px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
            style={{ backgroundColor: "var(--logo-bg)" }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12C5 8.13401 8.13401 5 12 5C15.866 5 19 8.13401 19 12"
                stroke="var(--logo-fg)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M8.5 14.5C8.5 12.567 10.067 11 12 11C13.933 11 15.5 12.567 15.5 14.5"
                stroke="var(--logo-fg)"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.7"
              />
              <circle cx="12" cy="17.5" r="1.8" fill="var(--logo-fg)" />
            </svg>
          </span>
          <span
            className="truncate text-[15px] font-semibold tracking-[-0.025em]"
            style={{ color: "var(--text-primary)" }}
          >
            TalkAI
          </span>
        </Link>
      )}

      <Tooltip>
        <TooltipTrigger
          type="button"
          onClick={onToggleCollapse}
          aria-label={buttonLabel}
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[9px] transition-colors hover:bg-[var(--btn-soft-bg)]"
          style={{ color: "var(--text-secondary)" }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="18" height="18" x="3" y="3" rx="3" />
            <path d="M9 3v18" />
          </svg>
        </TooltipTrigger>
        <TooltipContent side="right" className="dashboard-tooltip">
          {buttonLabel}
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
