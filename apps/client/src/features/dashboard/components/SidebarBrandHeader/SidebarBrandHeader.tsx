"use client";

import Link from "next/link";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/components/ui/Tooltip";
import { cn } from "@/shared/lib/cn";
import styles from "./SidebarBrandHeader.module.css";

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
      className={cn(styles.header, isCollapsed && styles.headerCollapsed)}
    >
      {!isCollapsed && (
        <Link href="/" className={styles.brandLink}>
          <span className={styles.logoMark}>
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
          <span className={styles.brandName}>TalkAI</span>
        </Link>
      )}

      <Tooltip>
        <TooltipTrigger
          type="button"
          onClick={onToggleCollapse}
          aria-label={buttonLabel}
          className={styles.toggleButton}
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
        <TooltipContent side="right">{buttonLabel}</TooltipContent>
      </Tooltip>
    </div>
  );
}
