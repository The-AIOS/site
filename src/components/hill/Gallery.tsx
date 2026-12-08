"use client";

/* The gallery: "Ten things you rent today. Done by a team you own." — the ledger (#48, signed
 * 13:27, 8 Dec) as one horizontal tunnel just under the surface.
 *
 * Wide screens: the section pins under the header and the page's own vertical scroll moves the
 * cards sideways, so a mouse wheel, a trackpad, the space bar and the arrow keys all work without
 * the reader finding a horizontal control. Narrow screens: a native horizontal scroller with snap,
 * swiped with a thumb. Both have Previous/Next buttons and a counter.
 *
 * Each card rests on its result frame at 60%. When a card reaches the middle it turns on: full
 * strength, its tick drawn, and its earlier frames play once over the result before it rests on
 * the result again (the ledger's L7, as signed). Scrolling back never turns a card off. Reduced
 * motion: every card is on and nothing plays. The ant on the floor walks with the reader. */

import { useEffect, useRef, useState } from "react";
import { COPY, ROWS } from "@/data/hill";

const HDR = 60; // the site header's height; the pin sits under it

export function Gallery() {
  const section = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const ant = useRef<SVGGElement>(null);
  const floor = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const go = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const sec = section.current!, v = view.current!, tr = track.current!;
    const cards = Array.from(tr.querySelectorAll<HTMLLIElement>(".g-card"));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wideQ = matchMedia("(min-width: 1000px)");
    let wide = wideQ.matches, dist = 0, p = 0, lastP = 0, raf = 0;
    const timers = new Map<HTMLLIElement, number[]>();

    const load = (card: HTMLLIElement, cls: string) => {
      const imgs = Array.from(card.querySelectorAll<HTMLImageElement>("img." + cls));
      imgs.forEach((img) => { const d = img.getAttribute("data-src"); if (!img.getAttribute("src") && d) img.setAttribute("src", d); });
      return imgs;
    };
    const play = (card: HTMLLIElement) => {
      if (reduce) return;
      const steps = load(card, "g-step");
      if (!steps.length) return;
      (timers.get(card) || []).forEach(clearTimeout);
      const ts: number[] = [];
      timers.set(card, ts);
      let ready = 0;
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
      steps.forEach((s) => {
        if (s.complete && s.naturalWidth) { if (++ready === steps.length) run(); }
        else s.addEventListener("load", () => { if (++ready === steps.length) run(); }, { once: true });
      });
    };
    const turnOn = (card: HTMLLIElement, andPlay: boolean) => {
      load(card, "g-rest");
      if (!card.classList.contains("on")) card.classList.add("on");
      if (andPlay && !card.dataset.played) { card.dataset.played = "1"; play(card); }
    };
    const prefetch = (card?: HTMLLIElement) => {
      if (!card || reduce || card.dataset.pre) return;
      card.dataset.pre = "1";
      card.querySelectorAll("img.g-step[data-src]").forEach((i) => { new Image().src = i.getAttribute("data-src")!; });
    };

    /* layout: on wide screens the section is as tall as the sideways distance plus one screen */
    const measure = () => {
      wide = wideQ.matches;
      if (wide) {
        dist = Math.max(0, tr.scrollWidth - v.clientWidth);
        sec.style.height = `calc(100svh - ${HDR}px + ${dist}px)`;
      } else {
        sec.style.height = "";
        tr.style.transform = "";
      }
      update();
    };
    const progress = () => {
      if (wide) return dist ? Math.min(1, Math.max(0, (HDR - sec.getBoundingClientRect().top) / dist)) : 0;
      const max = v.scrollWidth - v.clientWidth;
      return max > 0 ? v.scrollLeft / max : 0;
    };
    let shown = -1;
    const update = () => {
      raf = 0;
      p = progress();
      if (wide) tr.style.transform = `translate3d(${-p * dist}px,0,0)`;
      /* the card nearest the middle of the view */
      const vr = v.getBoundingClientRect(), mid = vr.left + vr.width / 2;
      let best = 0, bd = Infinity;
      cards.forEach((c, i) => { const r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
      const r = cards[best].getBoundingClientRect();
      /* it turns on once its middle is within a third of a card of the view's middle, and the section is on screen */
      const secR = sec.getBoundingClientRect();
      const onScreen = secR.top < innerHeight * 0.5 && secR.bottom > innerHeight * 0.5;
      if (bd < r.width / 3 && (onScreen || !wide)) turnOn(cards[best], true);
      prefetch(cards[best + 1]);
      if (best !== shown) { shown = best; setActive(best); }
      /* the ant: across the floor with the reader, facing the way they are going */
      const fl = floor.current, a = ant.current;
      if (fl && a) {
        const w = fl.clientWidth - 80;
        if (p !== lastP) a.dataset.dir = p < lastP ? "l" : "r";
        lastP = p;
        a.style.transform = `translate(${40 + p * w}px, 32px)` + (a.dataset.dir === "l" ? " scale(-1,1)" : "");
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    go.current = (i: number) => {
      const c = cards[Math.max(0, Math.min(cards.length - 1, i))];
      const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
      const target = c.offsetLeft + c.offsetWidth / 2 - v.clientWidth / 2;
      if (wide) {
        const q = dist ? Math.min(1, Math.max(0, target / dist)) : 0;
        const y = sec.getBoundingClientRect().top + scrollY - HDR + q * dist;
        scrollTo({ top: y, behavior });
      } else {
        v.scrollTo({ left: target, behavior });
      }
    };

    if (reduce) cards.forEach((c) => turnOn(c, false));
    const first = window.setTimeout(() => turnOn(cards[0], false), reduce ? 0 : 700);
    /* every result frame loads quietly once the page has painted, so none waits for its turn */
    const idle = (window as Window & { requestIdleCallback?: (f: () => void) => number }).requestIdleCallback || ((fn: () => void) => window.setTimeout(fn, 300));
    const onLoad = () => idle(() => cards.forEach((c) => load(c, "g-rest")));
    if (document.readyState === "complete") onLoad(); else addEventListener("load", onLoad, { once: true });

    measure();
    const ro = "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    ro?.observe(v);
    ro?.observe(tr);
    addEventListener("scroll", onScroll, { passive: true });
    v.addEventListener("scroll", onScroll, { passive: true });
    wideQ.addEventListener("change", measure);
    return () => {
      ro?.disconnect();
      removeEventListener("scroll", onScroll);
      v.removeEventListener("scroll", onScroll);
      wideQ.removeEventListener("change", measure);
      removeEventListener("load", onLoad);
      clearTimeout(first);
      cancelAnimationFrame(raf);
      timers.forEach((ts) => ts.forEach(clearTimeout));
    };
  }, []);

  const n = ROWS.length;
  return (
    <section ref={section} className="h-layer h-gallery" data-layer="gallery" aria-labelledby="h-gallery">
      <div className="g-pin">
        <div className="h-in g-head">
          <div>
            <p className="h-lbl">{COPY.gallery.lbl}</p>
            <h2 id="h-gallery" className="h-fit"><span className="g-l">{COPY.gallery.h[0]}</span> <span className="g-l">{COPY.gallery.h[1]}</span></h2>
          </div>
          <div className="g-nav">
            <span className="g-count" aria-hidden="true">{String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
            <button type="button" className="g-arrow" aria-label={COPY.gallery.prev} disabled={active === 0} onClick={() => go.current(active - 1)}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10 3 L5 8 L10 13" /></svg>
            </button>
            <button type="button" className="g-arrow" aria-label={COPY.gallery.next} disabled={active === n - 1} onClick={() => go.current(active + 1)}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M6 3 L11 8 L6 13" /></svg>
            </button>
          </div>
        </div>
        <div ref={view} className="g-view" tabIndex={0} role="region" aria-label={`${COPY.gallery.h[0]} ${COPY.gallery.h[1]}`}>
          <ol ref={track} className="g-track">
            {ROWS.map((r, i) => (
              <li key={r.n} className="g-card">
                <div className="g-words">
                  <div className="g-idx" aria-hidden="true">
                    <span className="g-num">{r.n}</span>
                    <svg className="g-tick" viewBox="0 0 14 12" width="14" height="12"><path d="M1.5 6.5 L5.2 10 L12.5 1.8" /></svg>
                  </div>
                  <h3 className="g-before"><span className="h-sr">{r.n}. </span>{r.before}</h3>
                  <p className="g-line">{r.line}</p>
                  <div className="g-chips">
                    {r.chips.map((c) => <span key={c.t} className={c.later ? "g-chip later" : "g-chip"}>{c.t}</span>)}
                  </div>
                </div>
                <figure className="g-screen">
                  {/* The result loads with the page for the first card, and shortly after for the rest. */}
                  <img className="g-rest" {...(i === 0 ? { src: r.rest.src, fetchPriority: "high" as const } : { "data-src": r.rest.src })} width={r.rest.w} height={r.rest.h} decoding="async" alt={r.rest.alt} />
                  {i > 0 && <noscript><img className="g-rest" src={r.rest.src} width={r.rest.w} height={r.rest.h} loading="lazy" alt={r.rest.alt} /></noscript>}
                  {r.steps.map((s) => (
                    <img key={s.src} className="g-step" data-src={s.src} width={s.w} height={s.h} decoding="async" alt={s.alt} />
                  ))}
                </figure>
              </li>
            ))}
          </ol>
        </div>
        <div ref={floor} className="g-floor" aria-hidden="true">
          <svg className="g-floor-svg"><g ref={ant} className="g-ant"><use href="#hill-ant" /></g></svg>
        </div>
      </div>
    </section>
  );
}
