"use client";

import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@ui-sdk/react/popover";
import { Switch, SwitchThumb } from "@ui-sdk/react/switch";
import {
  IconArrowDoorOut3FillDuo18,
  IconBellFillDuo18,
  IconChevronRightFillDuo18,
  IconGear2FillDuo18,
  IconPaintbrushFillDuo18,
  IconPuzzlePieceFillDuo18,
  IconUserFillDuo18,
  IconWallet2FillDuo18,
} from "nucleo-ui-essential-fill-duo-18";
import type { DemoUserProfile } from "@/demo-data";
import { SPRING } from "@/components/motion/springEase";
import { getAccentIconColor } from "@/features/decks/utils/deckHierarchyHelpers";

interface SidebarUserFooterProps {
  user: DemoUserProfile;
  isCollapsed: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function SidebarUserFooter({
  user,
  isCollapsed,
  isDark,
  onToggleTheme,
}: SidebarUserFooterProps) {
  const referColor = getAccentIconColor("blue", isDark);
  const logoutColor = getAccentIconColor("red", isDark);

  const itemClasses =
    "flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-[10px] px-2.5 py-2 text-[13.5px] font-medium transition-colors duration-150 hover:bg-[var(--btn-soft-bg)] focus-visible:outline-2 focus-visible:outline-offset-1";

  return (
    <div
      className="mt-auto shrink-0 border-t p-2.5"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <Popover>
        <PopoverTrigger
          aria-label="Open account menu"
          className={`flex w-full cursor-pointer items-center rounded-[12px] p-1.5 text-left transition-colors duration-150 hover:bg-[var(--btn-soft-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 ${
            isCollapsed ? "justify-center" : "gap-2.5"
          }`}
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold"
            style={{
              backgroundColor: "var(--chip-bg)",
              color: "var(--text-primary)",
            }}
            aria-hidden="true"
          >
            {user.initials}
          </span>

          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <p
                className="truncate text-[13.5px] font-semibold leading-tight"
                style={{ color: "var(--text-primary)" }}
              >
                {user.fullName}
              </p>
              <p
                className="mt-0.5 truncate text-[12px] font-semibold leading-tight"
                style={{
                  color: isDark ? "#c4c4cc" : "var(--text-secondary)",
                }}
              >
                {user.planLabel}
              </p>
            </div>
          )}
        </PopoverTrigger>

        <PopoverContent
          side="right"
          align="end"
          sideOffset={12}
          className="dashboard-popover"
        >
          <div className="space-y-0.5">
            <PopoverClose
              className={itemClasses}
              style={{ color: "var(--text-secondary)" }}
            >
              <span className="flex items-center gap-2.5">
                <IconUserFillDuo18 size={16} aria-hidden="true" />
                <span style={{ color: "var(--text-primary)" }}>Profile</span>
              </span>
            </PopoverClose>

            <PopoverClose
              className={itemClasses}
              style={{ color: "var(--text-secondary)" }}
            >
              <span className="flex items-center gap-2.5">
                <IconGear2FillDuo18 size={16} aria-hidden="true" />
                <span style={{ color: "var(--text-primary)" }}>Account</span>
              </span>
              <IconChevronRightFillDuo18
                size={13}
                aria-hidden="true"
                style={{ color: "var(--text-muted)" }}
              />
            </PopoverClose>

            <PopoverClose
              className={itemClasses}
              style={{ color: "var(--text-secondary)" }}
            >
              <span className="flex items-center gap-2.5">
                <IconPuzzlePieceFillDuo18 size={16} aria-hidden="true" />
                <span style={{ color: "var(--text-primary)" }}>
                  Troubleshooting
                </span>
              </span>
            </PopoverClose>

            <PopoverClose
              className={itemClasses}
              style={{ color: "var(--text-secondary)" }}
            >
              <span className="flex items-center gap-2.5">
                <IconBellFillDuo18 size={16} aria-hidden="true" />
                <span style={{ color: "var(--text-primary)" }}>
                  Notifications
                </span>
              </span>
            </PopoverClose>
          </div>

          <div
            className="my-1.5 h-px w-full"
            style={{ backgroundColor: "var(--border-hairline)" }}
          />

          <PopoverClose
            className={itemClasses}
            style={{ color: referColor }}
          >
            <span className="flex items-center gap-2.5">
              <IconWallet2FillDuo18 size={16} aria-hidden="true" />
              <span>Refer &amp; Earn</span>
            </span>
          </PopoverClose>

          <div
            className="my-1.5 h-px w-full"
            style={{ backgroundColor: "var(--border-hairline)" }}
          />

          <div className="flex items-center justify-between gap-2.5 rounded-[10px] px-2.5 py-2 text-[13.5px] font-medium">
            <span
              className="flex items-center gap-2.5"
              style={{ color: "var(--text-secondary)" }}
            >
              <IconPaintbrushFillDuo18 size={16} aria-hidden="true" />
              <span style={{ color: "var(--text-primary)" }}>Theme</span>
            </span>

            <Switch
              checked={isDark}
              onCheckedChange={() => onToggleTheme()}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="relative flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: "var(--well-bg)",
                boxShadow: "inset 0 0 0 1px var(--card-border)",
              }}
            >
              <SwitchThumb
                className="flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-300 data-checked:translate-x-5"
                style={{
                  backgroundColor: "var(--knob-bg)",
                  color: "var(--text-primary)",
                  boxShadow: "var(--knob-shadow)",
                  transitionTimingFunction: SPRING,
                }}
              >
                {isDark ? (
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  </svg>
                ) : (
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2" />
                    <path d="M12 20v2" />
                    <path d="m4.93 4.93 1.41 1.41" />
                    <path d="m17.66 17.66 1.41 1.41" />
                    <path d="M2 12h2" />
                    <path d="M20 12h2" />
                    <path d="m6.34 17.66-1.41 1.41" />
                    <path d="m19.07 4.93-1.41 1.41" />
                  </svg>
                )}
              </SwitchThumb>
            </Switch>
          </div>

          <div
            className="my-1.5 h-px w-full"
            style={{ backgroundColor: "var(--border-hairline)" }}
          />

          <PopoverClose
            className={itemClasses}
            style={{ color: logoutColor }}
          >
            <span className="flex items-center gap-2.5">
              <IconArrowDoorOut3FillDuo18 size={16} aria-hidden="true" />
              <span>Logout</span>
            </span>
          </PopoverClose>
        </PopoverContent>
      </Popover>
    </div>
  );
}
