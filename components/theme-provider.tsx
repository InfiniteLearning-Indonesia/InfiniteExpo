"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

type Theme = "light" | "dark";
const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void; setTheme: (value: Theme) => void } | null>(null);

function getTheme(): Theme {
  return localStorage.getItem("theme") === "light" ? "light" : "dark";
}

function subscribe(callback: () => void) {
  window.addEventListener("expo-theme", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("expo-theme", callback);
    window.removeEventListener("storage", callback);
  };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<Theme>(subscribe, getTheme, () => "dark");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  function setTheme(value: Theme) {
    localStorage.setItem("theme", value);
    window.dispatchEvent(new Event("expo-theme"));
  }

  return <ThemeContext.Provider value={{ theme, setTheme, toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark") }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}
