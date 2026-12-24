"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/messages";
import { COOKIE_COPY, type Choice } from "./cookieChoice";

/** `focus`: the visitor opened it from the footer, so take them to it and back.
 *  On a first visit it never takes the focus. */
export function CookieBox({ locale, focus, onChoice, onClose }: {
  locale: Locale;
  focus: boolean;
  onChoice: (choice: Choice) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const c = COOKIE_COPY[locale];

  /* Room at the end of the page for the box, so nothing stays under it. */
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      const room = `${box.offsetHeight + 32}px`;
      document.body.style.paddingBottom = room;
      root.style.scrollPaddingBottom = room;
    });
    observer.observe(box);
    return () => {
      observer.disconnect();
      document.body.style.paddingBottom = "";
      root.style.scrollPaddingBottom = "";
    };
  }, []);

  useEffect(() => {
    if (!focus) return;
    const opener = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    return () => opener?.focus({ preventScroll: true });
  }, [focus]);

  return (
    <section
      ref={ref}
      className="cookie-box"
      aria-label={c.settings}
      tabIndex={-1}
      onKeyDown={(e) => { if (e.key === "Escape") onClose(); }}
    >
      <p>{c.text}</p>
      <div className="cookie-box-actions">
        <button type="button" className="btn-secondary" onClick={() => onChoice("yes")}>{c.yes}</button>
        <button type="button" className="btn-secondary" onClick={() => onChoice("no")}>{c.no}</button>
      </div>
    </section>
  );
}
