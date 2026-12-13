"use client";

/* Screen 2, a day with your team: four moments on a native horizontal rail (marketing's walk § 2).
 * Two cards per view on desktop and one on a phone; the day's middle moment is a double card holding
 * its three sessions side by side. The labels above the rail are the moments' own names and jump to
 * their card; the scroller never moves by itself and never captures the page's vertical scroll. */

import { useEffect, useRef, useState } from "react";

/** `parts`: on a phone the wide moment is these cards instead, one window each, under the one tab. */
export type Moment = { id: string; label: string; children: React.ReactNode; wide?: boolean; parts?: React.ReactNode[] };

/* Where a card rests: the track's left padding, read as resolved px. (The rail's scroll-padding is a
   max() expression, which getComputedStyle returns unresolved, so it cannot be parsed into a number.) */
const inset = (v: HTMLElement) => parseFloat(getComputedStyle(v.querySelector(".ld-track")!).paddingLeft) || 0;

export function DayRail({ moments, label }: { moments: Moment[]; label: string }) {
  const view = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const v = view.current!;
    const cards = () => Array.from(v.querySelectorAll<HTMLElement>(".ld-card")).filter((c) => c.offsetParent !== null);
    let raf = 0;
    const update = () => {
      raf = 0;
      const c = near();
      if (c) setOn(moments.findIndex((m) => m.id === c.dataset.m));
      fit();
    };
    /* the card resting at the rail's start */
    const near = () => {
      const vr = v.getBoundingClientRect(), pad = inset(v);
      let best: HTMLElement | null = null, bd = Infinity;
      cards().forEach((c) => { const d = Math.abs(c.getBoundingClientRect().left - vr.left - pad); if (d < bd) { bd = d; best = c; } });
      return best as HTMLElement | null;
    };
    /* On a phone the rail is as tall as the window in view, not the tallest one, so no gap opens under
       a short card (sarah's phone walk, r3-mobile items 2 and 5). */
    const phone = matchMedia("(max-width: 999px)");
    const fit = () => {
      if (!phone.matches) { v.style.height = ""; return; }
      const c = near();
      if (c) v.style.height = `${Math.ceil(c.getBoundingClientRect().bottom - v.querySelector(".ld-track")!.getBoundingClientRect().top + 16)}px`;
    };
    const onResize = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("resize", onResize);
    v.querySelectorAll("img").forEach((im) => im.addEventListener("load", onResize));
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    v.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => { v.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); cancelAnimationFrame(raf); };
  }, [moments]);

  const go = (i: number) => {
    const v = view.current!, c = Array.from(v.querySelectorAll<HTMLElement>(`.ld-card[data-m="${moments[i].id}"]`)).find((e) => e.offsetParent !== null);
    if (!c) return;
    const left = v.scrollLeft + c.getBoundingClientRect().left - v.getBoundingClientRect().left - inset(v);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    v.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <ol className="ld-moments" aria-label={label}>
        {moments.map((m, i) => (
          <li key={m.id}>
            <button type="button" className={i === on ? "on" : ""} aria-current={i === on ? "step" : undefined} onClick={() => go(i)}>{m.label}</button>
          </li>
        ))}
      </ol>
      <div ref={view} className="ld-rail" tabIndex={0} role="region" aria-label={label}>
        <ol className="ld-track">
          {moments.flatMap((m) => [
            <li key={m.id} id={`ld-${m.id}`} data-m={m.id} className={m.wide ? `ld-card ld-wide${m.parts ? " ld-desk" : ""}` : "ld-card"}>{m.children}</li>,
            ...(m.parts ?? []).map((part, k) => <li key={`${m.id}-${k}`} data-m={m.id} className="ld-card ld-ph">{part}</li>),
          ])}
        </ol>
      </div>
    </>
  );
}
