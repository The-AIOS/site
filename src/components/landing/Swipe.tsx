"use client";

/* A row of App windows that, on a phone, is swiped one per view: the dots under it say there is more
 * and which one is showing (sarah's phone walk, r3-mobile item 4). On a wide screen the row stands
 * whole and the dots are hidden (landing.css). The dots are decoration a finger can also use. */

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

export function Swipe({ className, children }: { className?: string; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const n = Children.count(children);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const v = row.current!;
    const items = () => Array.from(v.children) as HTMLElement[];
    const update = () => {
      const left = v.getBoundingClientRect().left;
      let best = 0, bd = Infinity;
      items().forEach((c, i) => { const d = Math.abs(c.getBoundingClientRect().left - left); if (d < bd) { bd = d; best = i; } });
      if (v.scrollLeft >= v.scrollWidth - v.clientWidth - 2) best = n - 1;
      setOn(best);
    };
    v.addEventListener("scroll", update, { passive: true });
    return () => v.removeEventListener("scroll", update);
  }, [n]);

  const go = (i: number) => {
    const v = row.current!, c = v.children[i] as HTMLElement;
    v.scrollTo({ left: v.scrollLeft + c.getBoundingClientRect().left - v.getBoundingClientRect().left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <>
      <div ref={row} className={className}>{children}</div>
      <div className="ld-dots" aria-hidden="true">
        {Array.from({ length: n }, (_, i) => <span key={i} className={i === on ? "on" : ""} onClick={(e) => { e.stopPropagation(); go(i); }} />)}
      </div>
    </>
  );
}
