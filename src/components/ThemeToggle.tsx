/* ThemeToggle — sun/moon button. Both icons are rendered and CSS shows the one for the theme on
   <html>, so the icon is right from first paint whatever the inline script chose (the server
   cannot know it). A click stores the visitor's choice, which then wins over their system's. */

"use client";

import { useEffect, useState } from "react";
import { followSystemTheme, getTheme, setTheme, type Theme } from "./theme";

const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

export function ThemeToggle() {
  const [theme, setLocal] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setLocal(getTheme());
    return followSystemTheme(() => setLocal(getTheme()));
  }, []);

  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="icon-btn"
      aria-label={mounted ? `Switch to ${next} theme` : "Switch theme"}
      title={mounted ? `Switch to ${next} theme` : "Switch theme"}
      onClick={() => {
        setTheme(next);
        setLocal(next);
      }}
    >
      <span className="theme-ic-sun"><SunIcon /></span>
      <span className="theme-ic-moon"><MoonIcon /></span>
    </button>
  );
}
