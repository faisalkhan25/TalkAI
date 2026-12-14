"use client";

import { BackgroundCardShades } from "./components/BackgroundCardShades";
import { HeroCopy } from "./components/HeroCopy";
import { LandingNavbar } from "./components/LandingNavbar";
import { RecallShowcase } from "./components/RecallShowcase";
import { useThemeToggle } from "./hooks/useThemeToggle";

export default function LandingFeature() {
  const { isDark, toggleTheme } = useThemeToggle();

  return (
    <div className="relative flex min-h-dvh w-full flex-col lg:h-dvh lg:overflow-hidden">
      <BackgroundCardShades />

      <LandingNavbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main className="relative z-10 flex min-h-0 w-full flex-1 items-center">
        <div className="mx-auto w-full max-w-[640px] px-4 py-8 sm:px-10 lg:max-w-[1160px] lg:py-4">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <HeroCopy />
            <RecallShowcase isDark={isDark} />
          </div>
        </div>
      </main>
    </div>
  );
}
