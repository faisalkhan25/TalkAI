import Link from "next/link";

interface LandingNavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function LandingNavbar({ isDark, onToggleTheme }: LandingNavbarProps) {
  return (
    <header
      className="relative z-10 w-full shrink-0 border-b backdrop-blur-sm transition-colors duration-200"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "color-mix(in srgb, var(--page-bg) 82%, transparent)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-2 px-4 sm:px-10">
        {/* Brand */}
        <Link href="/" className="flex shrink-0 items-center gap-2 focus:outline-none sm:gap-2.5">
          <div
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors duration-200"
            style={{ backgroundColor: "var(--logo-bg)" }}
          >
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
          <span
            className="text-[18px] font-semibold tracking-[-0.03em]"
            style={{ color: "var(--text-primary)" }}
          >
            TalkAI
          </span>
        </Link>

        {/* Actions: Log in, Join for free, Dark Mode toggle */}
        <nav className="flex shrink-0 items-center gap-2.5 sm:gap-5" aria-label="Primary">
          <Link
            href="/login"
            className="inline-flex min-h-[36px] items-center whitespace-nowrap px-1 text-[14px] font-medium transition-opacity hover:opacity-70"
            style={{ color: "var(--text-primary)" }}
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="btn-primary inline-flex min-h-[36px] items-center whitespace-nowrap rounded-full px-3 py-2 text-[14px] font-medium transition-all active:scale-[0.98] sm:px-4"
          >
            Join for free
          </Link>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="theme-toggle flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all active:scale-95"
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

