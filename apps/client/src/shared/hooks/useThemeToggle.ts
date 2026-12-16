"use client";

import {
  toggleTheme as toggleThemeAction,
  useAppDispatch,
  useAppSelector,
} from "@/providers";

export function useThemeToggle() {
  const mode = useAppSelector((state) => state.theme.mode);
  const dispatch = useAppDispatch();

  return {
    isDark: mode === "dark",
    toggleTheme: () => dispatch(toggleThemeAction()),
  };
}
