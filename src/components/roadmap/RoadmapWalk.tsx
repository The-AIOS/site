"use client";

/* /roadmap: the road from the first release to the shipments ahead, one screen per stretch.
 *
 * It borrows the design of our slides: the grid paper, a small mono line over a tight headline,
 * one colour per stretch, the line of stops across the top, and screens that change at once
 * while their content rises in. It stays a web page: the left and right arrow keys, Home and
 * End work anywhere on it, the wheel and a trackpad are never taken over, a screen taller than
 * the window scrolls with the page, and every stop is a link. Every word is server-rendered;
 * each card is a <details> that opens in place without scripts, and with scripts opens a
 * dialog with its scene. On a phone the road runs down the page and each stretch folds. With
 * reduced motion nothing moves by itself. */

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { CardView, Entry, Panel, Stage } from "@/data/roadmap";
import { day } from "@/data/roadmap-format";
import { AHEAD, HERE, PAGE, UI } from "@/data/roadmap-story";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import "./roadmap.css";

const PHONE = "(max-width: 820px)";
const pad = (n: number) => String(n).padStart(2, "0");

/** A headline with its accent words in the stretch's colour, as our slides set them. */
function Title({ as: Tag = "h2", text, accent }: { as?: "h1" | "h2"; text: string; accent: string }) {
  const at = text.indexOf(accent);
  if (at < 0) throw new Error(`roadmap: "${accent}" is not in the title "${text}"`);
  return <Tag className="rw-title">{text.slice(0, at)}<em>{accent}</em>{text.slice(at + accent.length)}</Tag>;
}
const ACCENT: Record<string, string> = {
  start: "what ships next", "era-1": "published", "era-2": "more than one session", "era-3": "measures itself",
  "era-4": "knowing you", "era-5": "a team", shipments: "shipments", here: "a team you can trust", ahead: "the promise",
};

function reduced(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(preferw-reduced-motion: reduce)").matches;
}

function Rels({ rels }: { rels: CardView["rels"] }) {
  return (
    <ul className="rw-rels">
      {rels.map((r) => (
        <li key={r.label + r.date}>
          <a href={r.url} target="_blank" rel="noreferrer">
            <b>{r.label}</b> · {day(r.date)}
          </a>
        </li>
      ))}
    </ul>
  );
}

function CardBox({ c, eyebrow, nested, onOpen }: { c: CardView; eyebrow?: string; nested?: boolean; onOpen: (c: CardView) => void }) {
  return (
    <details className={`rw-card${nested ? " rw-nested" : ""}`}>
      <summary
        onClick={(e) => {
          e.preventDefault();
          onOpen(c);
        }}
      >
        {eyebrow && <span className="rw-date">{eyebrow}</span>}
        <span className="rw-card-title">{c.title}</span>
        {!nested && <span className="rw-card-line">{c.line}</span>}
        <span className="rw-card-foot">
          {!nested && <span className="rw-rel">{c.rels.map((r) => r.label).join(" · ")}</span>}
          <span className="rw-open" aria-hidden="true">{c.scene ? "▶" : "+"}</span>
        </span>
      </summary>
      {/* Read without scripts: the same detail the dialog shows. */}
      <div className="rw-card-more">
        {nested && <p>{c.line}</p>}
        <p>{c.body}</p>
        {c.tryIt && <p>{UI.tryIt}: <code>{c.tryIt}</code></p>}
        <Rels rels={c.rels} />
      </div>
    </details>
  );
}

function ScenePlayer({ c }: { c: CardView }) {
  const s = c.scene;
  const frames = s ? s.frames : [];
  const [i, setI] = useState(() => (reduced() ? Math.max(0, frames.length - 1) : 0));
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (frames.length < 2 || reduced()) return;
    setI(0);
    const t = setInterval(() => setI((x) => (x + 1 < frames.length ? x + 1 : x)), 2600);
    return () => clearInterval(t);
  }, [frames.length, run]);
  if (!s) return null;
  return (
    <div className="rw-scene">
      <div className="rw-scene-stage">
        {frames.map((f, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={f.src} src={f.src} width={f.w} height={f.h} alt={k === i ? f.alt : ""} aria-hidden={k !== i} className={k === i ? "on" : ""} loading="lazy" />
        ))}
      </div>
      {frames.length > 1 && (
        <div className="rw-scene-ctl">
          <span className="rw-scene-dots" aria-hidden="true">{frames.map((f, k) => <i key={f.src} className={k === i ? "on" : ""} />)}</span>
          {reduced() ? (
            <button type="button" onClick={() => setI((x) => (x + 1) % frames.length)}>{UI.play} ›</button>
          ) : (
            <button type="button" onClick={() => setRun((r) => r + 1)}>{UI.play}</button>
          )}
        </div>
      )}
    </div>
  );
}

function TryIt({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="rw-try">
      <div className="rw-try-lbl">{UI.tryIt}</div>
      <div className="rw-try-cmd">
        <code>{text}</code>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1400); }, () => {});
          }}
        >
          {done ? UI.copied : UI.copy}
        </button>
      </div>
    </div>
  );
}

function EntryBox({ e, onOpen }: { e: Entry; onOpen: (c: CardView) => void }) {
  if (e.kind === "card") return <li><CardBox c={e.card} eyebrow={e.dateLabel} onOpen={onOpen} /></li>;
  if (e.kind === "mark") return <li className="rw-mark"><span className="rw-date">{e.dateLabel}</span><p>{e.text}</p></li>;
  return (
    <li className="rw-ship">
      <span className="rw-date"><b>{UI.shipment} {pad(e.n)}</b> · {UI.shipped} {e.dateLabel}</span>
      <h3>{e.url ? <a href={e.url} target="_blank" rel="noreferrer">{e.title}</a> : e.title}</h3>
      <p>{e.value}</p>
      {e.versions.length > 0 && <span className="rw-rel">{e.versions.join(" · ")}</span>}
      {e.card && <CardBox c={e.card} nested onOpen={onOpen} />}
    </li>
  );
}

export default function RoadmapWalk({ panels, stages }: { panels: Panel[]; stages: Stage[] }) {
  const track = useRef<HTMLOListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState<CardView | null>(null);
  const [at, setAt] = useState(0);
  // The screen a key, a button or a stop just opened: its content rises in, once.
  const [entered, setEntered] = useState<string | null>(null);
  // On a phone each stretch folds under its title. Without scripts nothing folds.
  const [js, setJs] = useState(false);
  const [unfolded, setUnfolded] = useState<Set<string>>(() => new Set());
  useEffect(() => setJs(true), []);
  const toggle = (id: string) => setUnfolded((u) => { const n = new Set(u); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  /** The screen in view: across on a computer, down the page on a phone. */
  const where = useCallback(() => {
    const t = track.current;
    if (!t) return 0;
    if (!window.matchMedia(PHONE).matches) return Math.round(t.scrollLeft / Math.max(1, t.clientWidth));
    let k = 0;
    Array.from(t.children).forEach((el, n) => { if (el.getBoundingClientRect().top < window.innerHeight / 2) k = n; });
    return k;
  }, []);
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const update = () => setAt(where());
    update();
    t.addEventListener("scroll", update, { passive: true });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { t.removeEventListener("scroll", update); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [where]);

  /** `focus`: the keys and the stops move the reader into the screen; the two buttons keep the focus. */
  const go = useCallback((k: number, focus = false) => {
    const t = track.current;
    const to = Math.min(panels.length - 1, Math.max(0, k));
    if (!t || to === where()) return;
    t.scrollTo({ left: to * t.clientWidth, behavior: "instant" });
    window.scrollTo({ top: 0, behavior: "instant" });
    if (focus) (t.children[to] as HTMLElement).focus({ preventScroll: true });
    window.history.replaceState(window.history.state, "", `#${panels[to].id}`);
    setEntered(panels[to].id);
    setAt(to);
  }, [panels, where]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (dialog.current?.open || window.matchMedia(PHONE).matches) return;
      if ((e.target as HTMLElement).closest?.("input, textarea, select, [contenteditable]")) return;
      const to = { ArrowRight: where() + 1, ArrowLeft: where() - 1, Home: 0, End: panels.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      go(to, true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, panels.length, where]);

  const openCard = (c: CardView) => {
    opener.current = document.activeElement as HTMLElement | null;
    setOpen(c);
  };
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const stage = panels[at]?.stage ?? -1;
  const label = (k: number) => stages[panels[k]?.stage]?.label ?? PAGE.eyebrow;

  const screen = (p: Panel): ReactNode => {
    if (p.kind === "cover") {
      return (
        <>
          <span className="rw-logo"><Logo size={72} /></span>
          <p className="rw-eyebrow"><b>{PAGE.eyebrow}</b></p>
          <Title as="h1" text={PAGE.h} accent={ACCENT.start} />
          <p className="rw-opening">{PAGE.opening}</p>
          <p className="rw-lede">{PAGE.intro}</p>
          <a className="rw-start" href={stages[0].href} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(1, true); }}>{UI.goTo(stages[0].label)} →</a>
          <p className="rw-foot">{PAGE.footnote}</p>
        </>
      );
    }
    if (p.kind === "here") {
      return (
        <>
          <p className="rw-eyebrow"><b>{HERE.eyebrow}</b></p>
          <Title text={HERE.h} accent={ACCENT.here} />
          <p className="rw-lede">{HERE.sub}</p>
          <ul className="rw-now">{p.versions.map((v) => <li key={v}>{v}</li>)}</ul>
          {p.shipment && <p className="rw-foot">{UI.shipment} {pad(p.shipment.n)} · {p.shipment.title} · {UI.shipped} {day(p.shipment.date, true)}</p>}
          {p.people && <p className="rw-foot">{p.people}</p>}
        </>
      );
    }
    if (p.kind === "ahead") {
      return (
        <>
          <p className="rw-eyebrow"><b>{AHEAD.eyebrow}</b></p>
          <Title text={AHEAD.h} accent={ACCENT.ahead} />
          <p className="rw-lede">{AHEAD.line}</p>
          <ol className="rw-grid rw-next">
            {p.items.map((s) => (
              <li key={s.n}>
                <span className="rw-date"><b>{UI.shipment} {pad(s.n)}</b></span>
                <h3>{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> : s.title}</h3>
                <p>{s.value}</p>
              </li>
            ))}
          </ol>
          <a className="rw-more" href={AHEAD.href} target="_blank" rel="noreferrer">{AHEAD.link} ↗</a>
        </>
      );
    }
    const shut = js && !unfolded.has(p.id);
    const month = p.kind === "month";
    const count = month ? p.count : p.entries.filter((e) => e.kind === "card").length;
    return (
      <>
        <p className="rw-eyebrow"><b>{stages[p.stage].label}</b>{month && p.title && <> · {p.label}</>}</p>
        {p.title ? <Title text={p.title} accent={ACCENT[month ? "shipments" : p.id]} /> : <h2 className="rw-title">{month && p.label}</h2>}
        {p.sub && <p className="rw-lede">{p.sub}</p>}
        {js && (
          <button type="button" className="rw-fold" aria-expanded={!shut} onClick={() => toggle(p.id)}>
            {UI.fold(count, month)} <span aria-hidden="true">{shut ? "▾" : "▴"}</span>
          </button>
        )}
        <ol className={`rw-grid rw-n${p.entries.length}${shut ? " rw-shut" : ""}`}>
          {p.entries.map((e) => <EntryBox key={e.kind === "card" ? e.card.id : e.kind === "mark" ? e.id : e.n} e={e} onOpen={openCard} />)}
        </ol>
        {p.kind === "era" && p.also && <p className={`rw-also${shut ? " rw-shut" : ""}`}>{p.also}</p>}
      </>
    );
  };

  return (
    <main className="rw">
      <header className="rw-top">
        <a className="rw-brand" href="/"><Logo size={22} /><b>The AIOS</b></a>
        <nav className="rw-stops" aria-label={UI.track}>
          {stages.map((s, k) => (
            <a
              key={s.href}
              href={s.href}
              className={`rw-s${k}${k === stage ? " on" : k < stage ? " past" : ""}`}
              aria-current={k === stage ? "step" : undefined}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || window.matchMedia(PHONE).matches) return;
                e.preventDefault();
                go(panels.findIndex((p) => p.stage === k), true);
              }}
            >
              <span>{s.label}</span>
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </header>

      <ol ref={track} className="rw-track">
        {panels.map((p) => (
          <li key={p.id} id={p.id} tabIndex={-1} className={`rw-panel rw-${p.kind} rw-s${p.stage}${entered === p.id ? " rw-in" : ""}`}>
            <div className="rw-inner">{screen(p)}</div>
          </li>
        ))}
      </ol>

      <footer className="rw-bar">
        <span className="rw-links">
          <a href="/">the-aios.com</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </span>
        {js && (
          <span className="rw-ctl">
            <button type="button" title={UI.earlier} aria-label={UI.goTo(label(at - 1))} disabled={at <= 0} onClick={() => go(at - 1)}>←</button>
            <span className="rw-count" aria-live="polite">{UI.count(at + 1, panels.length)}</span>
            <button type="button" title={UI.later} aria-label={UI.goTo(label(at + 1))} disabled={at >= panels.length - 1} onClick={() => go(at + 1)}>→</button>
          </span>
        )}
      </footer>

      <dialog
        ref={dialog}
        className="rw-dialog"
        aria-labelledby="rw-d-title"
        onClose={() => { setOpen(null); opener.current?.focus(); }}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      >
        {open && (
          <div className="rw-d">
            <button type="button" className="rw-d-close" aria-label={UI.close} onClick={() => dialog.current?.close()}>×</button>
            <Rels rels={open.rels} />
            <h3 id="rw-d-title">{open.title}</h3>
            <p className="rw-d-line">{open.line}</p>
            {open.body && <p>{open.body}</p>}
            <ScenePlayer key={open.id} c={open} />
            {open.tryIt && <TryIt text={open.tryIt} />}
          </div>
        )}
      </dialog>
    </main>
  );
}
