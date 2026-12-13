"use client";

/* Screen 2, a day with your team: four moments on a native horizontal rail (marketing's walk § 2).
 * Two cards per view on desktop and one on a phone; the day's middle moment is a double card holding
 * its three sessions side by side. The labels above the rail are the moments' own names and jump to
 * their card; the scroller never moves by itself and never captures the page's vertical scroll. */

import { useEffect, useRef, useState } from "react";

export type Moment = { id: string; label: string; children: React.ReactNode; wide?: boolean };

/* Where a card rests: the track's left padding, read as resolved px. (The rail's scroll-padding is a
   max() expression, which getComputedStyle returns unresolved, so it cannot be parsed into a number.) */
const inset = (v: HTMLElement) => parseFloat(getComputedStyle(v.querySelector(".ld-track")!).paddingLeft) || 0;

export function DayRail({ moments, label }: { moments: Moment[]; label: string }) {
  const view = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const v = view.current!;
    const cards = Array.from(v.querySelectorAll<HTMLElement>(".ld-card"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vr = v.getBoundingClientRect(), pad = inset(v);
      let best = 0, bd = Infinity;
      cards.forEach((c, i) => { const d = Math.abs(c.getBoundingClientRect().left - vr.left - pad); if (d < bd) { bd = d; best = i; } });
      setOn(best);
      fit();
    };
    /* On a phone the rail is as tall as the window in view, not the tallest one, so no gap opens under
       a short card (sarah's phone walk, r3-mobile items 2 and 5). */
    const phone = matchMedia("(max-width: 999px)");
    const fit = () => {
      if (!phone.matches) { v.style.height = ""; return; }
      const vr = v.getBoundingClientRect(), top = v.querySelector(".ld-track")!.getBoundingClientRect().top, pad = inset(v);
      let item: HTMLElement | null = null, bd = Infinity;
      v.querySelectorAll<HTMLElement>(".ld-card:not(.ld-wide), .ld-wide .ld-win").forEach((c) => { const d = Math.abs(c.getBoundingClientRect().left - vr.left - pad); if (d < bd) { bd = d; item = c; } });
      if (item) v.style.height = `${Math.ceil((item as HTMLElement).getBoundingClientRect().bottom - top + 16)}px`;
    };
    const onResize = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("resize", onResize);
    v.querySelectorAll("img").forEach((im) => im.addEventListener("load", onResize));
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    v.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => { v.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); cancelAnimationFrame(raf); };
  }, []);

  const go = (i: number) => {
    const v = view.current!, c = v.querySelectorAll<HTMLElement>(".ld-card")[i];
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
          {moments.map((m) => (
            <li key={m.id} id={`ld-${m.id}`} className={m.wide ? "ld-card ld-wide" : "ld-card"}>{m.children}</li>
          ))}
        </ol>
      </div>
    </>
  );
}
