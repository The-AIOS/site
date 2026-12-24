"use client";

/* The road itself: one line across every screen, and the dot that travels it.
 *
 * Each screen marks where the line crosses it (a [data-node] element), so the road bends between
 * screens and stays true in every language and window. Moving to a stretch glides there: the dot
 * leaves first and the view follows it, on two springs, so a second key press on the way bends the
 * glide instead of restarting it. A trackpad or a finger moves the road itself, and the dot stays
 * with the reader. Not drawn on a phone, where the road runs down the page. */

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

type Geo = { W: number; H: number; ys: number[]; bend: number };
/** Speed of the two springs, per second: the dot, then the view. */
const DOT = 11.5, VIEW = 9;
const COLOURS = ["--dawn", "--hum", "--coral", "--gov", "--trust", "--ok", "--coral"];

/** The road's height at x: level across a screen, an even curve from one to the next. */
function heightAt(g: Geo, x: number): number {
  const n = g.ys.length;
  const k = Math.min(n - 1, Math.max(0, Math.round(x / g.W)));
  if (k < 1 || Math.abs(x - k * g.W) >= g.bend) return g.ys[Math.min(n - 1, Math.max(0, Math.floor(x / g.W)))];
  const p = (x - k * g.W + g.bend) / (2 * g.bend);
  return g.ys[k - 1] + (g.ys[k] - g.ys[k - 1]) * p * p * p * (p * (p * 6 - 15) + 10);
}
function line(g: Geo, from: number, to: number): string {
  const xs = [from];
  for (let k = 1; k < g.ys.length; k++) for (let i = 0; i <= 20; i++) {
    const x = k * g.W - g.bend + (2 * g.bend * i) / 20;
    if (x > from && x < to) xs.push(x);
  }
  return [...xs, to].map((x, i) => `${i ? "L" : "M"}${x.toFixed(1)} ${heightAt(g, x).toFixed(1)}`).join("");
}
/** One spring step, exact for any frame length: it slows into place and never overshoots. */
function spring(x: number, v: number, to: number, w: number, dt: number): [number, number] {
  const c = x - to, d = v + w * c, e = Math.exp(-w * dt);
  return [to + (c + d * dt) * e, (d - w * (c + d * dt)) * e];
}

export function useRoad(track: RefObject<HTMLOListElement | null>, count: number, here: number, phone: string, stages: number[], at: number) {
  const [geo, setGeo] = useState<Geo | null>(null);
  const g = useRef<Geo | null>(null);
  const dot = useRef<HTMLElement>(null);
  const done = useRef<SVGRectElement>(null);
  const glide = useRef<{ to: number; raf: number } | null>(null);

  const paint = useCallback((x: number, v = 0) => {
    const q = g.current;
    if (!q || !dot.current) return;
    dot.current.style.transform = `translate3d(${x}px, ${heightAt(q, x)}px, 0) scaleX(${1 + Math.min(1.6, Math.abs(v) / 2200)})`;
    done.current?.setAttribute("width", String(Math.max(0, x)));
  }, []);
  const follow = useCallback(() => {
    const t = track.current;
    if (t && !glide.current) paint(t.scrollLeft + t.clientWidth / 2);
  }, [paint, track]);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const measure = () => {
      if (window.matchMedia(phone).matches) { g.current = null; setGeo(null); return; }
      const top = t.getBoundingClientRect().top, W = t.clientWidth;
      const ys = Array.from(t.querySelectorAll("[data-node]"), (n) => { const r = n.getBoundingClientRect(); return Math.round(r.top + r.height / 2 - top); });
      if (ys.length !== count) return;
      const inner = t.querySelector(".rw-inner")!.clientWidth;
      const next = { W, H: t.clientHeight, ys, bend: Math.max(24, (W - inner) / 2 - 8) };
      if (JSON.stringify(next) !== JSON.stringify(g.current)) { g.current = next; setGeo(next); }
    };
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    t.querySelectorAll(".rw-inner").forEach((n) => ro.observe(n));
    measure();
    t.addEventListener("scroll", follow, { passive: true });
    return () => { ro.disconnect(); t.removeEventListener("scroll", follow); };
  }, [track, count, phone, follow]);
  useEffect(follow, [geo, follow]);

  const stop = useCallback(() => {
    if (!glide.current) return;
    cancelAnimationFrame(glide.current.raf);
    glide.current = null;
    if (track.current) track.current.style.scrollSnapType = "";
    follow();
  }, [follow, track]);
  // The reader's own hand always wins over a glide.
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const own = (e: Event) => { if (e.type !== "wheel" || Math.abs((e as WheelEvent).deltaX) > Math.abs((e as WheelEvent).deltaY)) stop(); };
    t.addEventListener("wheel", own, { passive: true });
    t.addEventListener("touchstart", own, { passive: true });
    return () => { stop(); t.removeEventListener("wheel", own); t.removeEventListener("touchstart", own); };
  }, [stop, track]);

  const move = useRef({ x: 0, v: 0, dx: 0, dv: 0, then: 0 });
  const go = useCallback((to: number) => {
    const t = track.current;
    if (!t) return;
    const m = move.current;
    if (glide.current) { glide.current.to = to; return; }
    Object.assign(m, { x: t.scrollLeft, v: 0, dx: t.scrollLeft + t.clientWidth / 2, dv: 0, then: 0 });
    t.style.scrollSnapType = "none";
    const tick = (now: number) => {
      const q = glide.current;
      if (!q) return;
      const dt = m.then ? Math.min(0.05, (now - m.then) / 1000) : 1 / 60, W = t.clientWidth;
      m.then = now;
      [m.dx, m.dv] = spring(m.dx, m.dv, (q.to + 0.5) * W, DOT, dt);
      // The view is pulled by the dot, so it starts gently.
      [m.x, m.v] = spring(m.x, m.v, m.dx - W / 2, VIEW, dt);
      if (Math.abs(q.to * W - m.x) < 0.5 && Math.abs(m.v) < 12) {
        t.scrollLeft = q.to * W;
        glide.current = null;
        t.style.scrollSnapType = "";
        paint((q.to + 0.5) * W);
        return;
      }
      t.scrollLeft = m.x;
      paint(m.dx, m.dv);
      q.raf = requestAnimationFrame(tick);
    };
    glide.current = { to, raf: requestAnimationFrame(tick) };
  }, [paint, track]);
  /** Where the reader is heading, or null when the road is at rest. */
  const heading = useCallback(() => glide.current?.to ?? null, []);

  const total = geo ? geo.W * count : 0;
  const drawn = geo && (
    <li className="rw-road" aria-hidden="true" style={{ width: total }}>
      <svg width={total} height={geo.H}>
        <defs>
          <linearGradient id="rw-hue" gradientUnits="userSpaceOnUse" x1="0" x2={total} y1="0" y2="0">
            {stages.map((s, k) => <stop key={k} offset={(k + 0.5) / count} style={{ stopColor: `var(${COLOURS[Math.min(COLOURS.length - 1, Math.max(0, s))] ?? "--coral"})` }} />)}
          </linearGradient>
          <clipPath id="rw-done"><rect ref={done} x="0" y="0" width="0" height={geo.H} /></clipPath>
        </defs>
        {["rw-way", "rw-went"].map((c) => (
          <g key={c} className={c} clipPath={c === "rw-went" ? "url(#rw-done)" : undefined}>
            <path d={line(geo, geo.W / 2, (here + 0.5) * geo.W)} />
            <path d={line(geo, (here + 0.5) * geo.W, total)} className="rw-notyet" />
          </g>
        ))}
        {geo.ys.map((y, k) => k > 0 && <circle key={k} cx={(k + 0.5) * geo.W} cy={y} r={k === here ? 9 : 6} className={`rw-s${stages[k]}${k <= at ? " past" : ""}`} />)}
      </svg>
      <i ref={dot} className={`rw-dot rw-s${stages[at]}`} />
    </li>
  );
  return { road: drawn, go, heading };
}
