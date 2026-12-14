"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

const STORAGE_KEY = "talkai-theme";
const THEME_EVENT = "talkai-theme-change";

interface UseThemeToggleResult {
  isDark: boolean;
  toggleTheme: () => void;
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getSnapshot(): boolean {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "light") return false;
  if (saved === "dark") return true;
  return true;
}

function getServerSnapshot(): boolean {
  return true;
}

export function useThemeToggle(): UseThemeToggleResult {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    const nextTheme = isDark ? "light" : "dark";
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, [isDark]);

  return { isDark, toggleTheme };
}
