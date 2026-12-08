import { create } from "zustand";

export type ThemeMode = "dark" | "light";
const STORAGE_KEY = "copilot-clues.theme";

function readSaved(): ThemeMode {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

/** Setzt die Klasse auf <html>: Dark Mode (Deep Ink) ist der Standard, Light Mode legt Weiss als Bühne. */
function apply(mode: ThemeMode) {
  const root = document.documentElement;
  root.classList.toggle("theme-light", mode === "light");
  root.style.colorScheme = mode;
}

interface ThemeState {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

const initial = readSaved();
apply(initial);

export const useThemeStore = create<ThemeState>((set) => ({
  mode: initial,
  setMode: (mode) => {
    apply(mode);
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      /* Speicher nicht verfügbar: Wahl gilt nur für diese Sitzung */
    }
    set({ mode });
  },
}));
