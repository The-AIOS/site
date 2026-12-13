"use client";

/* One window that tells a short sequence: it rests on its last frame, and the first time it is on
 * screen its earlier frames play once over it, then it rests again (the gallery's play-once, for a
 * beat whose mapping says "this, then that"). Reduced motion: the last frame only, nothing plays. */

import { useEffect, useRef } from "react";
import type { Play } from "@/data/hill";

export function PlayWin({ play }: { play: Play }) {
  const fig = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = fig.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const steps = Array.from(el.querySelectorAll<HTMLImageElement>("img.g-step"));
    const ts: number[] = [];
    const run = () => {
      let t = 0;
      steps.forEach((s, i) => {
        ts.push(window.setTimeout(() => {
          s.classList.add("vis");
          if (i > 0) ts.push(window.setTimeout(() => steps[i - 1].classList.remove("vis"), 320));
        }, t));
        t += i === 0 ? 2700 : 2300;
      });
      ts.push(window.setTimeout(() => steps.forEach((s) => s.classList.remove("vis")), t));
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let ready = 0;
      const one = () => { if (++ready === steps.length) run(); };
      steps.forEach((s) => { const d = s.getAttribute("data-src"); if (d && !s.getAttribute("src")) s.setAttribute("src", d); s.complete && s.naturalWidth ? one() : s.addEventListener("load", one, { once: true }); });
    }), { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); ts.forEach(clearTimeout); };
  }, []);
  return (
    <figure ref={fig} className="h-win h-play" style={{ aspectRatio: `${play.rest.w} / ${play.rest.h}` }}>
      <img className="h-rest" src={play.rest.src} width={play.rest.w} height={play.rest.h} alt={play.rest.alt} loading="lazy" decoding="async" />
      {play.steps.map((s) => <img key={s.src} className="g-step" data-src={s.src} width={s.w} height={s.h} alt={s.alt} decoding="async" />)}
    </figure>
  );
}
