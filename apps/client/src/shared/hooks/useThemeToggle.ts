"use client";

import {
  setTheme,
  type ThemeMode,
  useAppDispatch,
  useAppSelector,
} from "@/providers";
import { THEME_STORAGE_KEY } from "../constants/theme";

export function useThemeToggle() {
  
  const mode = useAppSelector((state) => state.theme.mode);
  const dispatch = useAppDispatch();

  const toggleTheme = () => {
    const nextMode: ThemeMode = mode === "dark" ? "light" : "dark";
    dispatch(setTheme(nextMode));

    try{
      localStorage.setItem(THEME_STORAGE_KEY, nextMode);
    }
    catch{

    }
  }

  return {
    isDark: mode === "dark",
    toggleTheme,
  };
}
