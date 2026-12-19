import Link from "next/link";
import { buttonStyles } from "@/shared/components/ui/Button";
import { cn } from "@/shared/lib/cn";
import styles from "./LandingNavbar.module.css";

interface LandingNavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function LandingNavbar({ isDark, onToggleTheme }: LandingNavbarProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* Brand */}
        <Link href="/" className={styles.brand}>
          <div className={styles.logoMark}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
          </div>
          <span className={styles.brandName}>TalkAI</span>
        </Link>

        {/* Actions: Log in, Join for free, Dark Mode toggle */}
        <nav className={styles.nav} aria-label="Primary">
          <Link href="/login" className={styles.loginLink}>
            Log in
          </Link>

          <Link
            href="/register"
            className={cn(buttonStyles.primary, styles.signupButton)}
          >
            Join for free
          </Link>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={styles.themeToggle}
          >
            {isDark ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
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
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
