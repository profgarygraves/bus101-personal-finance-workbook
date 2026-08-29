/**
 * useTheme.ts — Light / Dark / Auto theming. "Auto" follows the device's
 * prefers-color-scheme. The effective theme is applied by toggling a
 * `.theme-dark` class on <html> (see index.css). A tiny inline script in
 * index.html applies the same class before first paint so the page never
 * flashes the wrong theme.
 */
import { create } from "zustand";

export type Theme = "light" | "dark" | "auto";
const KEY = "bus101-theme";

function systemPrefersDark(): boolean {
  return typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)").matches
    : false;
}

function effectiveIsDark(theme: Theme): boolean {
  return theme === "dark" || (theme === "auto" && systemPrefersDark());
}

function apply(theme: Theme): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const dark = effectiveIsDark(theme);
  root.classList.toggle("theme-dark", dark);
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = dark ? "dark" : "light";
}

function initial(): Theme {
  try {
    const v = localStorage.getItem(KEY);
    if (v === "dark" || v === "light" || v === "auto") return v;
  } catch {
    /* ignore */
  }
  return "auto";
}

interface ThemeState {
  theme: Theme;
  setTheme: (t: Theme) => void;
}

export const useTheme = create<ThemeState>((set) => {
  const theme = initial();
  // When in Auto, react to the OS switching between light and dark.
  if (typeof window !== "undefined" && window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener?.("change", () => {
      let current: Theme = "auto";
      try {
        current = (localStorage.getItem(KEY) as Theme) || "auto";
      } catch {
        /* ignore */
      }
      if (current === "auto") apply("auto");
    });
  }
  apply(theme);
  return {
    theme,
    setTheme: (t) => {
      try {
        localStorage.setItem(KEY, t);
      } catch {
        /* ignore */
      }
      apply(t);
      set({ theme: t });
    },
  };
});
