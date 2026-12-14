"use client";
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type ThemeMode = "light" | "dark";
export type AccentTheme = "sage" | "ocean" | "peach" | "lavender" | "rose";

export const ACCENT_THEMES: {
  id: AccentTheme;
  label: string;
  swatch: string;
}[] = [
  { id: "sage", label: "Sage", swatch: "#7B9E87" },
  { id: "ocean", label: "Ocean", swatch: "#4A90D9" },
  { id: "peach", label: "Peach", swatch: "#E8845A" },
  { id: "lavender", label: "Lavender", swatch: "#8E74B8" },
  { id: "rose", label: "Rose", swatch: "#D66D8B" },
];

interface ThemeContextType {
  mode: ThemeMode;
  accent: AccentTheme;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  setAccent: (accent: AccentTheme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>("light");
  const [accent, setAccentState] = useState<AccentTheme>("sage");

  useEffect(() => {
    const savedMode = localStorage.getItem("piwva-theme-mode") as ThemeMode | null;
    const savedAccent = localStorage.getItem("piwva-theme-accent") as AccentTheme | null;

    const initialMode = savedMode === "dark" ? "dark" : "light";
    const initialAccent =
      savedAccent && ACCENT_THEMES.some((t) => t.id === savedAccent) ? savedAccent : "sage";

    setModeState(initialMode);
    setAccentState(initialAccent);

    document.documentElement.classList.toggle("dark", initialMode === "dark");
    document.documentElement.setAttribute("data-accent", initialAccent);
  }, []);

  const setMode = useCallback((nextMode: ThemeMode) => {
    setModeState(nextMode);
    localStorage.setItem("piwva-theme-mode", nextMode);
    document.documentElement.classList.toggle("dark", nextMode === "dark");
  }, []);

  const toggleMode = useCallback(() => {
    setMode(mode === "dark" ? "light" : "dark");
  }, [mode, setMode]);

  const setAccent = useCallback((nextAccent: AccentTheme) => {
    setAccentState(nextAccent);
    localStorage.setItem("piwva-theme-accent", nextAccent);
    document.documentElement.setAttribute("data-accent", nextAccent);
  }, []);

  return (
    <ThemeContext.Provider value={{ mode, accent, setMode, toggleMode, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
