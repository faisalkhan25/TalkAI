"use client";

import { useThemeToggle } from "@/shared/hooks/useThemeToggle";
import { BackgroundCardShades } from "../BackgroundCardShades";
import { HeroCopy } from "../HeroCopy";
import { LandingNavbar } from "../LandingNavbar";
import { RecallShowcase } from "../RecallShowcase";
import styles from "./LandingPage.module.css";

export function LandingPage() {
  const { isDark, toggleTheme } = useThemeToggle();

  return (
    <div className={styles.page}>
      <BackgroundCardShades />

      <LandingNavbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <HeroCopy />
            <RecallShowcase isDark={isDark} />
          </div>
        </div>
      </main>
    </div>
  );
}
