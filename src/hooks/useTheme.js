import { useCallback, useEffect, useState } from "react";
import config from "../data/config";

// Reads whatever index.html's no-flash inline script already set on
// <html data-theme>, so this hook's first render agrees with the
// very first paint instead of fighting it.
function getInitialTheme() {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") || "dark";
}

/**
 * Theme state + toggle, mirroring main.js's applyTheme(): write the
 * attribute onto document.documentElement (never a nested node — CSS
 * vars only cascade to descendants, so an inner div never reaches
 * fixed/sticky ancestors), persist to localStorage, and flip the
 * <meta name="theme-color"> to match.
 */
export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(config.themeStorageKey, theme);
    } catch {
      // storage blocked (private mode) — theme still applies for this load
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f2f5f2" : "#08090b");
    window.dispatchEvent(new CustomEvent("themechange"));
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      document.documentElement.classList.add("theme-anim");
      setTimeout(() => document.documentElement.classList.remove("theme-anim"), 420);
    }
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, []);

  return { theme, toggleTheme };
}
