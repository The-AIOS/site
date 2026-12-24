"use client";

/* The road (#roadmap): one horizontal walk from the first release to the shipments ahead.
 *
 * Seeded by a follow-up deck's horizontal walk, made a section of the page rather than the page:
 * the keys work only while the track has focus, the wheel is never taken over, the theme follows
 * the site's rule. Every word is server-rendered; each card is a <details> that opens in place
 * without scripts, and with scripts opens a dialog with its scene. On a phone the road runs
 * down the page. With reduced motion nothing plays by itself and nothing scrolls smoothly. */

import { useCallback, useEffect, useRef, useState } from "react";
import type { CardView, Step } from "@/data/roadmap";
import { day } from "@/data/roadmap-format";
import { AHEAD, HERE, UI } from "@/data/roadmap-story";
import "./roadmap-story.css";

const pad = (n: number) => String(n).padStart(2, "0");

function reduced(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Rels({ rels }: { rels: CardView["rels"] }) {
  return (
    <ul className="rs-rels">
      {rels.map((r) => (
        <li key={r.label + r.date}>
          <a href={r.url} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
            <b>{r.label}</b> · {day(r.date)}
          </a>
        </li>
      ))}
    </ul>
  );
}

function CardBox({ c, dateLabel, onOpen }: { c: CardView; dateLabel?: string; onOpen: (c: CardView) => void }) {
  return (
    <details className="rs-card" onToggle={(e) => e.currentTarget.open && e.currentTarget.removeAttribute("open")}>
      <summary
        onClick={(e) => {
          e.preventDefault();
          onOpen(c);
        }}
      >
        {dateLabel && <span className="rs-card-date">{dateLabel}</span>}
        <span className="rs-card-title">{c.title}</span>
        <span className="rs-card-line">{c.line}</span>
        <span className="rs-card-foot">
          <span className="rs-card-rel">{c.rels.map((r) => r.label).join(" · ")}</span>
          {c.scene && "frames" in c.scene && <span className="rs-card-scene" aria-hidden="true">▶</span>}
        </span>
      </summary>
      {/* Read without scripts: the same detail the dialog shows. */}
      <div className="rs-card-more">
        <p>{c.body}</p>
        {c.tryIt && <p className="rs-try-plain">{UI.tryIt}: <code>{c.tryIt}</code></p>}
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
    <div className="rs-scene">
      <div className="rs-scene-stage">
        {frames.map((f, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={f.src} src={f.src} width={f.w} height={f.h} alt={k === i ? f.alt : ""} aria-hidden={k !== i} className={k === i ? "on" : ""} loading="lazy" />
        ))}
      </div>
      {frames.length > 1 && (
        <div className="rs-scene-ctl">
          <span className="rs-scene-dots" aria-hidden="true">{frames.map((f, k) => <i key={f.src} className={k === i ? "on" : ""} />)}</span>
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
    <div className="rs-try">
      <div className="rs-try-lbl">{UI.tryIt}</div>
      <div className="rs-try-cmd">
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

/** The phone's fold button, under an era or a month. */
function Fold({ open, label, onClick }: { open: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" className="rs-fold" aria-expanded={open} onClick={onClick}>
      {label} <span aria-hidden="true">{open ? "▴" : "▾"}</span>
    </button>
  );
}

/** What a step is called, for the buttons' "Go to {milestone}". */
function nameOf(st: Step | undefined): string {
  if (!st) return "";
  if (st.kind === "era") return st.title;
  if (st.kind === "card") return st.card.title;
  if (st.kind === "shipment") return `${UI.shipment} ${pad(st.n)} · ${st.title}`;
  if (st.kind === "month") return st.label;
  if (st.kind === "mark") return st.dateLabel;
  if (st.kind === "here") return HERE.eyebrow;
  return AHEAD.eyebrow;
}

export default function RoadmapStory({ steps, footnote }: { steps: Step[]; footnote: string }) {
  const track = useRef<HTMLOListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState<CardView | null>(null);
  const [at, setAt] = useState(1);
  const [progress, setProgress] = useState(0);
  // Phones fold each era under its header (closed until tapped). Without scripts nothing folds.
  const [js, setJs] = useState(false);
  const [unfolded, setUnfolded] = useState<Set<string>>(() => new Set());
  useEffect(() => setJs(true), []);
  const folded = (era?: string) => js && era !== undefined && !unfolded.has(era);
  const toggle = (id: string) => setUnfolded((u) => { const n = new Set(u); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  // The step a button or key last aimed at: during a smooth scroll the position lags, so the
  // next press counts from the target, not from where the track happens to be.
  const aim = useRef<{ k: number; t: number }>({ k: 0, t: 0 });

  const items = () => Array.from(track.current?.children ?? []) as HTMLElement[];

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setProgress(max > 0 ? t.scrollLeft / max : 0);
    const els = items();
    let k = 0;
    els.forEach((el, n) => { if (el.offsetLeft - t.offsetLeft <= t.scrollLeft + 24) k = n; });
    if (max > 0 && t.scrollLeft >= max - 4) k = els.length - 1;
    if (Date.now() - aim.current.t > 700) aim.current.k = k;
    setAt((Date.now() - aim.current.t > 700 ? k : aim.current.k) + 1);
  }, []);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    update();
    t.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { t.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [update]);

  const go = (dir: 1 | -1 | "home" | "end") => {
    const t = track.current;
    if (!t) return;
    const els = items();
    const behavior: ScrollBehavior = reduced() ? "auto" : "smooth";
    if (dir === "home") { aim.current = { k: 0, t: Date.now() }; setAt(1); return t.scrollTo({ left: 0, behavior }); }
    if (dir === "end") { aim.current = { k: els.length - 1, t: Date.now() }; setAt(els.length); return t.scrollTo({ left: t.scrollWidth, behavior }); }
    const k = Math.min(els.length - 1, Math.max(0, aim.current.k + dir));
    aim.current = { k, t: Date.now() };
    setAt(k + 1);
    t.scrollTo({ left: els[k].offsetLeft - t.offsetLeft, behavior });
  };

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

  return (
    <div className="rs">
      <div className="rs-ctl">
        <button type="button" className="rs-btn" title={UI.earlier} aria-label={UI.goTo(nameOf(steps[at - 2]))} onClick={() => go(-1)} disabled={at <= 1}>‹</button>
        <span className="rs-count" aria-live="polite">{UI.count(at, steps.length)}</span>
        <button type="button" className="rs-btn" title={UI.later} aria-label={UI.goTo(nameOf(steps[at]))} onClick={() => go(1)} disabled={at >= steps.length}>›</button>
        <span className="rs-bar" aria-hidden="true"><i style={{ width: `${progress * 100}%` }} /></span>
      </div>

      <ol
        ref={track}
        className="rs-track"
        tabIndex={0}
        aria-label={UI.track}
        onKeyDown={(e) => {
          const k = e.key;
          if (k === "ArrowRight" || k === "PageDown") { e.preventDefault(); go(1); }
          else if (k === "ArrowLeft" || k === "PageUp") { e.preventDefault(); go(-1); }
          else if (k === "Home") { e.preventDefault(); go("home"); }
          else if (k === "End") { e.preventDefault(); go("end"); }
        }}
      >
        {steps.map((st) => {
          if (st.kind === "era") {
            const open = st.byMonth || !folded(st.id);
            return (
              <li key={`era-${st.id}`} className={`rs-step rs-era${open ? "" : " rs-era-shut"}`}>
                <span className="rs-era-months">{st.months}</span>
                <h3 className="rs-era-title">{st.title}</h3>
                <p className="rs-era-sub">{st.sub}</p>
                {st.also && <p className={`rs-also${open ? "" : " rs-folded"}`}>{st.also}</p>}
                {js && !st.byMonth && <Fold open={open} label={UI.fold(st.count)} onClick={() => toggle(st.id)} />}
              </li>
            );
          }
          if (st.kind === "month") {
            const open = !folded(st.id);
            return (
              <li key={st.id} className="rs-step rs-month">
                <h3 className="rs-month-name">{st.label}</h3>
                <p className="rs-month-count">{UI.fold(st.count, true)}</p>
                {js && <Fold open={open} label={UI.fold(st.count, true)} onClick={() => toggle(st.id)} />}
              </li>
            );
          }
          const fold = folded(st.era) ? " rs-folded" : "";
          if (st.kind === "card") {
            return <li key={`card-${st.card.id}`} className={`rs-step${fold}`}><CardBox c={st.card} dateLabel={st.dateLabel} onOpen={openCard} /></li>;
          }
          if (st.kind === "shipment") {
            return (
              <li key={`ship-${st.n}`} className={`rs-step rs-ship${fold}`}>
                <div className="rs-ship-head">
                  <span className="rs-dot" aria-hidden="true" />
                  <span className="rs-ship-n">{UI.shipment} {pad(st.n)}</span>
                  <span className="rs-ship-date">{UI.shipped} {st.dateLabel}</span>
                </div>
                <h3 className="rs-ship-title">{st.url ? <a href={st.url} target="_blank" rel="noreferrer">{st.title}</a> : st.title}</h3>
                <p className="rs-ship-value">{st.value}</p>
                {st.versions.length > 0 && <p className="rs-ship-vers">{st.versions.join(" · ")}</p>}
                {st.card && <CardBox c={st.card} onOpen={openCard} />}
              </li>
            );
          }
          if (st.kind === "mark") {
            return (
              <li key={st.id} className={`rs-step rs-mark${fold}`}>
                <span className="rs-mark-date">{st.dateLabel}</span>
                <p>{st.text}</p>
              </li>
            );
          }
          if (st.kind === "here") {
            return (
              <li key="here" className="rs-step rs-here">
                <span className="rs-eyebrow">{HERE.eyebrow}</span>
                <h3>{HERE.h}</h3>
                <p className="rs-here-sub">{HERE.sub}</p>
                {st.versions.length > 0 && <p className="rs-here-vers">{st.versions.join(" · ")}</p>}
                {st.shipment && <p className="rs-here-ship">{UI.shipment} {pad(st.shipment.n)} · {st.shipment.title} · {UI.shipped} {day(st.shipment.date, true)}</p>}
                {st.people && <p className="rs-people">{st.people}</p>}
              </li>
            );
          }
          return (
            <li key="ahead" className="rs-step rs-ahead">
              <span className="rs-eyebrow">{AHEAD.eyebrow}</span>
              <h3>{AHEAD.h}</h3>
              <p className="rs-ahead-line">{AHEAD.line}</p>
              <ol className="rs-ahead-list">
                {st.items.map((s) => (
                  <li key={s.n}>
                    <span className="rs-ship-n">{UI.shipment} {pad(s.n)}</span>
                    <b>{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> : s.title}</b>
                    <span>{s.value}</span>
                  </li>
                ))}
              </ol>
              <a className="rs-more" href={AHEAD.href} target="_blank" rel="noreferrer">{AHEAD.link} ↗</a>
            </li>
          );
        })}
      </ol>

      <p className="rs-foot">{footnote}</p>

      <dialog
        ref={dialog}
        className="rs-dialog"
        aria-labelledby="rs-d-title"
        onClose={() => { setOpen(null); opener.current?.focus(); }}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      >
        {open && (
          <div className="rs-d">
            <button type="button" className="rs-d-close" aria-label={UI.close} onClick={() => dialog.current?.close()}>×</button>
            <Rels rels={open.rels} />
            <h3 id="rs-d-title">{open.title}</h3>
            <p className="rs-d-line">{open.line}</p>
            {open.body && <p>{open.body}</p>}
            <ScenePlayer key={open.id} c={open} />
            {open.tryIt && <TryIt text={open.tryIt} />}
          </div>
        )}
      </dialog>
    </div>
  );
}
