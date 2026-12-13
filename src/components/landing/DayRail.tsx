"use client";

/* Screen 2, a day with your team: four moments on a native horizontal rail (marketing's walk § 2).
 * Two cards per view on desktop and one on a phone; the day's middle moment is a double card holding
 * its three sessions side by side. The labels above the rail are the moments' own names and jump to
 * their card; the scroller never moves by itself and never captures the page's vertical scroll. */

import { useEffect, useRef, useState } from "react";

export type Moment = { id: string; label: string; children: React.ReactNode; wide?: boolean };

export function DayRail({ moments, label }: { moments: Moment[]; label: string }) {
  const view = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const v = view.current!;
    const cards = Array.from(v.querySelectorAll<HTMLElement>(".ld-card"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vr = v.getBoundingClientRect();
      let best = 0, bd = Infinity;
      cards.forEach((c, i) => { const d = Math.abs(c.getBoundingClientRect().left - vr.left - parseFloat(getComputedStyle(v).scrollPaddingLeft || "0")); if (d < bd) { bd = d; best = i; } });
      if (v.scrollLeft >= v.scrollWidth - v.clientWidth - 2) best = cards.length - 1;
      setOn(best);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    v.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => { v.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const go = (i: number) => {
    const v = view.current!, c = v.querySelectorAll<HTMLElement>(".ld-card")[i];
    const pad = parseFloat(getComputedStyle(v).scrollPaddingLeft || "0");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    v.scrollTo({ left: c.offsetLeft - pad, behavior: reduce ? "auto" : "smooth" });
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
