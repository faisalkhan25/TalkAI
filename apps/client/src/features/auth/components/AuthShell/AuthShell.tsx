import type { ReactNode } from "react";
import Link from "next/link";
import { IconChevronLeftFillDuo18 } from "nucleo-ui-essential-fill-duo-18";
import styles from "./AuthShell.module.css";

export interface AuthShellProps {
  title: string;
  subtitle?: ReactNode;
  footerPrompt?: string;
  footerLinkLabel?: string;
  footerLinkHref?: string;
  backHref?: string;
  backLabel?: string;
  onBack?: () => void;
  children: ReactNode;
}

export function AuthShell({
  title,
  subtitle,
  footerPrompt,
  footerLinkLabel,
  footerLinkHref,
  backHref = "/",
  backLabel = "Back",
  onBack,
  children,
}: AuthShellProps) {
  const showFooter = Boolean(footerPrompt && footerLinkLabel && footerLinkHref);

  return (
    <section className={styles.card} aria-labelledby="auth-heading">
      <div className={styles.header}>
        <Link href="/" className={styles.brand}>
          <span className={styles.logoMark} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12C5 8.13401 8.13401 5 12 5C15.866 5 19 8.13401 19 12"
                stroke="var(--ink-graphite-fg)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M8.5 14.5C8.5 12.567 10.067 11 12 11C13.933 11 15.5 12.567 15.5 14.5"
                stroke="var(--ink-graphite-fg)"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.7"
              />
              <circle cx="12" cy="17.5" r="1.8" fill="var(--ink-graphite-fg)" />
            </svg>
          </span>
          <span className={styles.brandName}>TalkAI</span>
        </Link>

        {onBack ? (
          <button type="button" onClick={onBack} className={styles.backLink}>
            <span className={styles.backIcon} aria-hidden="true">
              <IconChevronLeftFillDuo18 size={14} />
            </span>
            <span>{backLabel}</span>
          </button>
        ) : (
          <Link href={backHref} className={styles.backLink}>
            <span className={styles.backIcon} aria-hidden="true">
              <IconChevronLeftFillDuo18 size={14} />
            </span>
            <span>{backLabel}</span>
          </Link>
        )}
      </div>

      <div className={styles.headingGroup}>
        <h1 id="auth-heading" className={styles.title}>
          {title}
        </h1>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </div>

      {children}

      {showFooter ? (
        <p className={styles.footer}>
          {footerPrompt}{" "}
          <Link href={footerLinkHref!} className={styles.footerLink}>
            {footerLinkLabel}
          </Link>
        </p>
      ) : null}
    </section>
  );
}
