import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ThemeMode = "light" | "dark";

interface ThemeState {
  mode: ThemeMode;
  isLoaded: boolean;
}

const initialState: ThemeState = {
  mode: "light",
  isLoaded: false,
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === "dark" ? "light" : "dark";
      state.isLoaded=true;
    },
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
      state.isLoaded=true;
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
