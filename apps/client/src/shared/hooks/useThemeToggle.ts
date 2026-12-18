"use client";

import {
  setTheme,
  type ThemeMode,
  useAppDispatch,
  useAppSelector,
} from "@/providers";
import { THEME_STORAGE_KEY } from "../constants/theme";
import { useSyncExternalStore } from "react";


export function useThemeToggle() {

  const mode = useAppSelector((state) => state.theme.mode);
  const dispatch = useAppDispatch();

  const toggleTheme = () => {

    const nextMode: ThemeMode = mode === "dark" ? "light" : "dark";
    dispatch(setTheme(nextMode));

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextMode);
    }
    catch {
      
    }
  }

  const emptySubscribe = () => () => { }; 
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,   
    () => false   
  );

  return {
    isDark: isHydrated && mode === "dark",
    toggleTheme,
  };
}
