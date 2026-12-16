"use client";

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
import { getAccentIconColor } from "@/features/decks/utils/deckHierarchyHelpers";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/components/ui/Popover";
import { cn } from "@/shared/lib/cn";
import { SPRING } from "@/shared/utils/springEase";
import styles from "./SidebarUserFooter.module.css";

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

  return (
    <div className={styles.footer}>
      <Popover>
        <PopoverTrigger
          aria-label="Open account menu"
          className={cn(styles.trigger, isCollapsed && styles.triggerCollapsed)}
        >
          <span className={styles.avatar} aria-hidden="true">
            {user.initials}
          </span>

          {!isCollapsed && (
            <div className={styles.userMeta}>
              <p className={styles.userName}>{user.fullName}</p>
              <p className={styles.planLabel}>{user.planLabel}</p>
            </div>
          )}
        </PopoverTrigger>

        <PopoverContent side="right" align="end" sideOffset={12}>
          <div className={styles.menuGroup}>
            <PopoverClose className={styles.menuItem}>
              <span className={styles.menuItemLeading}>
                <IconUserFillDuo18 size={16} aria-hidden="true" />
                <span className={styles.menuItemLabel}>Profile</span>
              </span>
            </PopoverClose>

            <PopoverClose className={styles.menuItem}>
              <span className={styles.menuItemLeading}>
                <IconGear2FillDuo18 size={16} aria-hidden="true" />
                <span className={styles.menuItemLabel}>Account</span>
              </span>
              <IconChevronRightFillDuo18
                size={13}
                aria-hidden="true"
                className={styles.chevron}
              />
            </PopoverClose>

            <PopoverClose className={styles.menuItem}>
              <span className={styles.menuItemLeading}>
                <IconPuzzlePieceFillDuo18 size={16} aria-hidden="true" />
                <span className={styles.menuItemLabel}>Troubleshooting</span>
              </span>
            </PopoverClose>

            <PopoverClose className={styles.menuItem}>
              <span className={styles.menuItemLeading}>
                <IconBellFillDuo18 size={16} aria-hidden="true" />
                <span className={styles.menuItemLabel}>Notifications</span>
              </span>
            </PopoverClose>
          </div>

          <div className={styles.divider} />

          <PopoverClose className={styles.menuItem} style={{ color: referColor }}>
            <span className={styles.menuItemLeading}>
              <IconWallet2FillDuo18 size={16} aria-hidden="true" />
              <span>Refer &amp; Earn</span>
            </span>
          </PopoverClose>

          <div className={styles.divider} />

          <div className={styles.themeRow}>
            <span className={styles.menuItemLeading}>
              <IconPaintbrushFillDuo18 size={16} aria-hidden="true" />
              <span className={styles.menuItemLabel}>Theme</span>
            </span>

            <Switch
              checked={isDark}
              onCheckedChange={() => onToggleTheme()}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className={styles.switchTrack}
            >
              <SwitchThumb
                className={styles.switchThumb}
                style={{ transitionTimingFunction: SPRING }}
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

          <div className={styles.divider} />

          <PopoverClose className={styles.menuItem} style={{ color: logoutColor }}>
            <span className={styles.menuItemLeading}>
              <IconArrowDoorOut3FillDuo18 size={16} aria-hidden="true" />
              <span>Logout</span>
            </span>
          </PopoverClose>
        </PopoverContent>
      </Popover>
    </div>
  );
}
