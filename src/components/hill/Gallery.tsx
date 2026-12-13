"use client";

/* Section 00, "Your AIOS", as one horizontal tunnel through the hill: the nine roles, each card
 * the role's name, its pain, the capture that shows it, and its six-months line (marketing's
 * mapping, § 2 row 2; words from content.ts `roles`). The design is the ledger's (#48).
 *
 * A native horizontal scroller everywhere: trackpad, shift-wheel, drag, and the arrow keys once it
 * has focus all move it; it snaps per card; two small arrows and a 01 / 09 index sit at its edge.
 * It never captures the page's vertical scroll. About two and a half cards show at 1440 so the hand
 * knows there is more; one per screen on a phone.
 *
 * Each card rests on its frame at 60%. When a card reaches the middle of the scroller (and the
 * scroller is on screen) it turns on: full strength, its tick drawn, and its earlier frames play once
 * over the result before it rests on the result again. Scrolling back never turns a card off; on a
 * phone, a tap on a card that is on plays it again. Reduced motion: every card is on, nothing plays.
 * The hero's role field and a #<role> address open the role's card here. The ant on the floor walks
 * with the reader. */

import { useEffect, useRef, useState } from "react";
import { CONTENT } from "@/content";
import { CARD_FRAMES } from "@/data/hill";
import { ROLE_EVENT, ROLE_SECTION_ID } from "@/components/RoleField";
import type { Locale } from "@/messages";

export function Gallery({ locale }: { locale: Locale }) {
  const r = CONTENT[locale].roles;
  const section = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const ant = useRef<SVGGElement>(null);
  const floor = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const go = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const sec = section.current!, v = view.current!;
    const cards = Array.from(v.querySelectorAll<HTMLLIElement>(".g-card"));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = matchMedia("(max-width: 999px)");
    let raf = 0, lastP = 0;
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
      steps.forEach((s) => s.classList.remove("vis"));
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
      const one = () => { if (++ready === steps.length) run(); };
      steps.forEach((s) => (s.complete && s.naturalWidth ? one() : s.addEventListener("load", one, { once: true })));
    };
    const turnOn = (card: HTMLLIElement, andPlay: boolean) => {
      load(card, "g-rest");
      card.classList.add("on");
      if (andPlay && !card.dataset.played) { card.dataset.played = "1"; play(card); }
    };
    const prefetch = (card?: HTMLLIElement) => {
      if (!card || reduce || card.dataset.pre) return;
      card.dataset.pre = "1";
      card.querySelectorAll("img.g-step[data-src]").forEach((i) => { new Image().src = i.getAttribute("data-src")!; });
    };

    let shown = -1;
    const update = () => {
      raf = 0;
      const max = v.scrollWidth - v.clientWidth;
      const p = max > 0 ? v.scrollLeft / max : 0;
      const vr = v.getBoundingClientRect(), mid = vr.left + vr.width / 2;
      let best = 0, bd = Infinity;
      cards.forEach((c, i) => { const r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
      /* at either end the end card counts as the middle one, so the first and the last can both be reached */
      if (v.scrollLeft <= 2) best = 0;
      else if (v.scrollLeft >= max - 2) best = cards.length - 1;
      const secR = sec.getBoundingClientRect();
      const onScreen = secR.top < innerHeight * 0.6 && secR.bottom > innerHeight * 0.4;
      if (onScreen) turnOn(cards[best], true);
      prefetch(cards[best + 1]);
      if (best !== shown) { shown = best; setActive(best); }
      const fl = floor.current, a = ant.current;
      if (fl && a) {
        if (p !== lastP) a.dataset.dir = p < lastP ? "l" : "r";
        lastP = p;
        a.style.transform = `translate(${40 + p * (fl.clientWidth - 80)}px, 32px)` + (a.dataset.dir === "l" ? " scale(-1,1)" : "");
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    go.current = (i: number) => {
      const c = cards[Math.max(0, Math.min(cards.length - 1, i))];
      const pad = parseFloat(getComputedStyle(v.querySelector(".g-track")!).paddingLeft) || 0;
      v.scrollTo({ left: c.offsetLeft - pad, behavior: reduce ? "auto" : "smooth" });
    };

    /* a mouse can drag the row sideways; a click that moved is not a click */
    let drag: { x: number; left: number; moved: boolean } | null = null;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, left: v.scrollLeft, moved: false };
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 4) { drag.moved = true; v.classList.add("dragging"); v.setPointerCapture(e.pointerId); }
      if (drag.moved) v.scrollLeft = drag.left - dx;
    };
    const up = () => {
      if (!drag) return;
      const moved = drag.moved;
      drag = null;
      v.classList.remove("dragging");
      if (moved) { const stop = (ev: Event) => { ev.stopPropagation(); ev.preventDefault(); }; v.addEventListener("click", stop, { capture: true, once: true }); setTimeout(() => v.removeEventListener("click", stop, { capture: true }), 0); }
    };
    v.addEventListener("pointerdown", down);
    v.addEventListener("pointermove", move);
    v.addEventListener("pointerup", up);
    v.addEventListener("pointercancel", up);

    /* a tap on a phone plays a row that is on again */
    const taps = cards.map((c) => {
      const f = () => { if (narrow.matches && c.classList.contains("on")) play(c); };
      c.querySelector(".g-screen")!.addEventListener("click", f);
      return f;
    });

    /* the hero's field (and a shared #<role> address) opens that role's card */
    const toRole = (id: string) => { const i = cards.findIndex((c) => c.id === id); if (i >= 0) go.current(i); };
    const onRole = (e: Event) => toRole((e as CustomEvent<string>).detail);
    window.addEventListener(ROLE_EVENT, onRole);
    if (location.hash.length > 1) toRole(decodeURIComponent(location.hash.slice(1)));

    if (reduce) cards.forEach((c) => turnOn(c, false));
    const first = window.setTimeout(() => turnOn(cards[0], false), reduce ? 0 : 700);
    /* every result frame loads quietly once the page has painted, so none waits for its turn */
    const idle = (window as Window & { requestIdleCallback?: (f: () => void) => number }).requestIdleCallback || ((fn: () => void) => window.setTimeout(fn, 300));
    const onLoad = () => idle(() => cards.forEach((c) => load(c, "g-rest")));
    if (document.readyState === "complete") onLoad(); else addEventListener("load", onLoad, { once: true });

    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    v.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      v.removeEventListener("scroll", onScroll);
      v.removeEventListener("pointerdown", down);
      v.removeEventListener("pointermove", move);
      v.removeEventListener("pointerup", up);
      v.removeEventListener("pointercancel", up);
      cards.forEach((c, i) => c.querySelector(".g-screen")!.removeEventListener("click", taps[i]));
      removeEventListener("load", onLoad);
      window.removeEventListener(ROLE_EVENT, onRole);
      clearTimeout(first);
      cancelAnimationFrame(raf);
      timers.forEach((ts) => ts.forEach(clearTimeout));
    };
  }, []);

  const n = r.items.length;
  const title = `${r.signoff[0]} ${r.signoff[1]}`;
  return (
    <section ref={section} id={ROLE_SECTION_ID} className="h-layer h-gallery" data-layer="gallery" aria-labelledby="h-gallery">
      <div className="h-in g-head">
        <div>
          <p className="h-lbl"><span className="h-num">00</span>{r.eyebrow}</p>
          <h2 id="h-gallery" className="h-fit"><span className="g-l">{r.signoff[0]}</span> <span className="g-l h-accent">{r.signoff[1]}</span></h2>
        </div>
        <div className="g-nav">
          <span className="g-count" aria-hidden="true">{String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
          <button type="button" className="g-arrow" aria-label={r.prev} disabled={active === 0} onClick={() => go.current(active - 1)}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10 3 L5 8 L10 13" /></svg>
          </button>
          <button type="button" className="g-arrow" aria-label={r.next} disabled={active === n - 1} onClick={() => go.current(active + 1)}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M6 3 L11 8 L6 13" /></svg>
          </button>
        </div>
      </div>
      <div ref={view} className="g-view" tabIndex={0} role="region" aria-label={`${r.tabsLabel}: ${title}`}>
        <ol className="g-track">
          {r.items.map((it, i) => {
            const fr = CARD_FRAMES[it.id];
            return (
              <li key={it.id} id={it.id} className="g-card">
                <div className="g-idx">
                  <span className="g-num">{it.label}</span>
                  <svg className="g-tick" viewBox="0 0 14 12" width="14" height="12" aria-hidden="true"><path d="M1.5 6.5 L5.2 10 L12.5 1.8" /></svg>
                </div>
                <h3 className="g-before">{it.painTitle}</h3>
                <figure className="g-screen">
                  <img className="g-rest" {...(i === 0 ? { src: fr.rest.src } : { "data-src": fr.rest.src })} width={fr.rest.w} height={fr.rest.h} decoding="async" draggable={false} alt={fr.rest.alt} />
                  {i > 0 && <noscript><img className="g-rest" src={fr.rest.src} width={fr.rest.w} height={fr.rest.h} loading="lazy" alt={fr.rest.alt} /></noscript>}
                  {fr.steps.map((st) => (
                    <img key={st.src} className="g-step" data-src={st.src} width={st.w} height={st.h} decoding="async" draggable={false} alt={st.alt} />
                  ))}
                </figure>
                <p className="g-line">{it.compound.marks[2]}</p>
                <div className="g-chips"><span className="g-chip">{r.horizon[2]}</span></div>
              </li>
            );
          })}
        </ol>
      </div>
      <div ref={floor} className="g-floor" aria-hidden="true">
        <svg className="g-floor-svg"><g ref={ant} className="g-ant"><use href="#hill-ant" /></g></svg>
      </div>
    </section>
  );
}
