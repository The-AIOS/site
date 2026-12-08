/* Theme state — `data-theme="light"` on <html> for light; no attribute is dark.
 *
 * Which one a visitor gets: their own choice from the header switch if they made one (kept in
 * localStorage); otherwise their system's (prefers-color-scheme), followed live while the page is
 * open; light when the system states no preference. The no-flash inline script in RootShell
 * decides before first paint. The toggle persists the choice and broadcasts a window event so
 * theme-dependent surfaces (the manual PDF embed + download links) re-render without a reload.
 */

"use client";

import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

export const PDF_DARK = "/manual/the-aios-operating-manual.pdf";
export const PDF_LIGHT = "/manual/the-aios-operating-manual-light.pdf";

const THEME_EVENT = "aios-themechange";

export function getTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

export function setTheme(t: Theme): void {
  if (typeof document === "undefined") return;
  if (t === "light") document.documentElement.setAttribute("data-theme", "light");
  else document.documentElement.removeAttribute("data-theme");
  /* A choice that matches the system is no choice: forget it, so the page follows the system
     again (a second click on the switch returns to following it). One that differs is kept. */
  const system: Theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  try {
    if (t === system) localStorage.removeItem("theme");
    else localStorage.setItem("theme", t);
  } catch {
    /* storage unavailable — choice just won't persist */
  }
  window.dispatchEvent(new CustomEvent(THEME_EVENT));
}

/** While the visitor has made no choice of their own, follow their system as it changes. */
export function followSystemTheme(onChange: () => void): () => void {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const apply = () => {
    let stored: string | null = null;
    try { stored = localStorage.getItem("theme"); } catch { /* no storage: follow the system */ }
    if (stored === "light" || stored === "dark") return;
    if (mq.matches) document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", "light");
    window.dispatchEvent(new CustomEvent(THEME_EVENT));
    onChange();
  };
  mq.addEventListener("change", apply);
  return () => mq.removeEventListener("change", apply);
}

/** Subscribe to the active theme. Returns "dark" on first render (SSR-safe),
 *  then corrects to the real value after mount and on every toggle. */
export function useTheme(): Theme {
  const [theme, setLocal] = useState<Theme>("dark");
  useEffect(() => {
    setLocal(getTheme());
    const onChange = () => setLocal(getTheme());
    window.addEventListener(THEME_EVENT, onChange);
    return () => window.removeEventListener(THEME_EVENT, onChange);
  }, []);
  return theme;
}
