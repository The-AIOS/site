"use client";

/* A live scene: a small window drawn in code that plays once when it comes into view.
 *
 * The HTML always holds the finished scene, every word of it. Without scripts, and with reduced
 * motion, that is what the reader sees. With scripts the scene waits, plays once, and stops on the
 * same finished frame; the button skips to the end or plays it again. Everything is placed on one
 * clock: `at(1.2)` is a part that arrives 1.2 seconds in. The motion is CSS; only the typing and
 * the counting use a timer. */

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { SceneId, SceneWords } from "@/data/roadmap-scenes";
import "./live.css";

type Mode = "still" | "armed" | "play";
const ModeOf = createContext<Mode>("still");
/** One dial for the tempo of every scene: 1 is the time written in it, less is quicker. */
const PACE = 0.85;
const at = (s: number, more?: Record<string, string | number>) => ({ "--at": `${(s * PACE).toFixed(2)}s`, ...more }) as CSSProperties;
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs `step(0..1)` between two moments of the scene; before and after, it is 0 and 1. */
function useSpan(from: number, seconds: number): number {
  const mode = useContext(ModeOf);
  from *= PACE; seconds *= PACE;
  const [p, setP] = useState(1);
  useEffect(() => {
    if (mode !== "play") { setP(mode === "armed" ? 0 : 1); return; }
    setP(0);
    let raf = 0;
    const t0 = performance.now() + from * 1000;
    const tick = (now: number) => {
      const x = Math.min(1, Math.max(0, (now - t0) / (seconds * 1000)));
      setP(x);
      if (x < 1) raf = requestAnimationFrame(tick);
    };
    const wait = setTimeout(() => { raf = requestAnimationFrame(tick); }, from * 1000);
    return () => { clearTimeout(wait); cancelAnimationFrame(raf); };
  }, [mode, from, seconds]);
  return p;
}
/** Text that types itself. The rest of it is there, unseen, so nothing shifts. */
function Type({ text, from, seconds }: { text: string; from: number; seconds: number }) {
  const p = useSpan(from, seconds);
  const n = Math.round(p * text.length);
  return <span className="lv-type">{text.slice(0, n)}{p > 0 && p < 1 && <i className="lv-caret" />}{n < text.length && <span className="lv-rest">{text.slice(n)}</span>}</span>;
}
function Count({ to, from, seconds }: { to: number; from: number; seconds: number }) {
  const p = useSpan(from, seconds);
  return <>{Math.round((1 - (1 - p) ** 3) * to)}</>;
}

/* ---------- One sentence, a whole team ---------- */
const MEMBERS = [
  { key: "finance", session: "bakery-finance", model: "Opus" },
  { key: "market", session: "bakery-market", model: "Sonnet" },
  { key: "words", session: "bakery-words", model: "Sonnet" },
] as const;

function Team({ w }: { w: SceneWords["team"] }) {
  const tabs = ["bakery-lead", ...MEMBERS.map((m) => m.session)];
  return (
    <>
      <div className="lv-bar lv-tabs" aria-hidden="true">
        <span className="lv-tab on">my-aios</span>
        {tabs.map((t, i) => <span key={t} className="lv-tab lv-new lv-a" style={at(7.1 + i * 0.22)}><i className="lv-dot" />{t}</span>)}
      </div>
      <div className="lv-body">
        <p className="lv-me lv-a" style={at(0.2)}><Type text={w.ask} from={0.5} seconds={1.9} /></p>
        <p className="lv-mono lv-a" style={at(2.7)}><b>team-composer</b> · {w.stage}</p>
        <div className="lv-org">
          <div className="lv-role lv-chief lv-a" style={at(3.3)}>
            <span className="lv-role-top"><b>{w.chief}</b><small>Opus</small></span>
            <code>bakery-lead</code>
            <span className="lv-owns">{w.owns.lead}</span>
            <span className="lv-work lv-a" style={at(7.1)}><i className="lv-dot" />{w.working}</span>
          </div>
          <div className="lv-wires" aria-hidden="true">
            <i className="lv-v lv-draw-y" style={at(3.8, { left: "50%", top: 0 })} />
            <i className="lv-h lv-draw-x" style={at(4)} />
            {[0, 1, 2].map((i) => <i key={i} className="lv-v lv-draw-y" style={at(4.25, { left: `${(100 / 6) * (2 * i + 1)}%`, top: "50%" })} />)}
            {[1, 0, 2].map((i, k) => <i key={`p${i}`} className="lv-packet" style={at(8.3 + k * 0.35, { "--x": `${(100 / 6) * (2 * i + 1)}%` })} />)}
          </div>
          <div className="lv-members">
            {MEMBERS.map((m, i) => (
              <div key={m.key} className="lv-role lv-a" style={at(4.4 + i * 0.35)}>
                <span className="lv-role-top"><b>{w.roles[m.key]}</b><small>{m.model}</small></span>
                <code>{m.session}</code>
                <span className="lv-owns">{w.owns[m.key]}</span>
                <span className="lv-work lv-a" style={at(7.32 + i * 0.22)}><i className="lv-dot" />{w.working}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="lv-ai lv-a" style={at(5.7)}>{w.charter}</p>
        <p className="lv-me lv-a" style={at(6.6)}>{w.yes}</p>
        <p className="lv-end lv-a" style={at(9.5)}>{w.report}</p>
      </div>
    </>
  );
}

/* ---------- What could you sell that you haven't named? ---------- */
const COLS = 14, ROWS = 4;
/** The notes each reading stops at: the two that agree are the first and the third. */
const LIT = [[17, 38], [24], [9, 31, 50], [44]];
const SCORES = [17, 14, 9];

function Prospect({ w }: { w: SceneWords["prospect"] }) {
  return (
    <>
      <div className="lv-bar"><i /><i /><i /><span>my-aios</span></div>
      <div className="lv-body">
        <p className="lv-prompt lv-a" style={at(0.2)}><b>›</b> <Type text="/aios:prospect" from={0.4} seconds={0.8} /></p>
        <p className="lv-mono lv-a" style={at(1.4)}>{w.lenses}</p>
        <div className="lv-lenses">
          {w.four.map((name, i) => (
            <div key={name} className={`lv-lens lv-a${i % 2 ? "" : " lv-agree"}`} style={at(1.6 + i * 0.12, { "--hit": `${4 * PACE}s` })}>
              <svg viewBox={`0 0 ${COLS * 6} ${ROWS * 6}`} aria-hidden="true">
                {Array.from({ length: COLS * ROWS }, (_, k) => (
                  <rect key={k} x={(k % COLS) * 6 + 1} y={Math.floor(k / COLS) * 6 + 1} width="4" height="4" rx="1" className={LIT[i].includes(k) ? "lit" : ""} style={at(2 + i * 0.12 + (k % COLS) * 0.11 + Math.floor(k / COLS) * 0.03)} />
                ))}
              </svg>
              <span>{name}</span>
            </div>
          ))}
        </div>
        <div className="lv-found lv-a" style={at(4.4)}>
          <small>{w.found}</small>
          <b>{w.offer}</b>
          <span>{w.why}</span>
        </div>
        <p className="lv-mono lv-a" style={at(5.7)}><b>lead-generator</b> · {w.who}</p>
        <ul className="lv-leads">
          {w.leads.map((name, i) => (
            <li key={name} className="lv-a" style={at(6 + i * 0.3)}>
              <span>{name}</span>
              <span className="lv-score"><Count to={SCORES[i]} from={6.2 + i * 0.3} seconds={1} />/20</span>
              <i className="lv-meter"><i style={at(6.2 + i * 0.3, { "--v": SCORES[i] / 20 })} /></i>
            </li>
          ))}
        </ul>
        <p className="lv-end lv-a" style={at(8.4)}>{w.end}</p>
      </div>
    </>
  );
}

const SCENES: Record<SceneId, { seconds: number; draw: (w: SceneWords) => ReactNode }> = {
  team: { seconds: 10.4, draw: (w) => <Team w={w.team} /> },
  prospect: { seconds: 9.2, draw: (w) => <Prospect w={w.prospect} /> },
};

/** `rest` stops it on its last frame, for when something else opens over it. */
export function Live({ id, words, title, rest = false }: { id: SceneId; words: SceneWords; title?: string; rest?: boolean }) {
  const scene = SCENES[id];
  const box = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("still");
  const [js, setJs] = useState(false);

  // It plays when most of it has been in view for a moment, once, and rests when it leaves.
  useEffect(() => {
    setJs(true);
    const el = box.current;
    if (!el || reduced()) return;
    setMode("armed");
    let played = false, wait: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(wait);
      if (e.intersectionRatio >= 0.6 && !played) wait = setTimeout(() => { played = true; setMode("play"); }, 220);
      else if (e.intersectionRatio < 0.1 && played) setMode("still");
    }, { threshold: [0, 0.1, 0.6] });
    io.observe(el);
    return () => { clearTimeout(wait); io.disconnect(); };
  }, []);
  useEffect(() => {
    if (mode !== "play") return;
    const end = setTimeout(() => setMode("still"), scene.seconds * PACE * 1000);
    return () => clearTimeout(end);
  }, [mode, scene.seconds]);

  useEffect(() => { if (rest) setMode((m) => (m === "play" ? "still" : m)); }, [rest]);

  const playing = mode === "play";
  return (
    <figure ref={box} className="lv" data-scene={id} data-mode={mode}>
      <ModeOf.Provider value={mode}><div className="lv-win">{scene.draw(words)}</div></ModeOf.Provider>
      <figcaption>
        <span>{title && <b>{title}</b>}{words.note}</span>
        {js && <button type="button" onClick={() => setMode(playing ? "still" : "play")}>{/* both labels hold the button's width; one shows */}
          <span className={playing ? "" : "off"}><i aria-hidden="true">»</i> {words.skip}</span><span className={playing ? "off" : ""}><i aria-hidden="true">↻</i> {words.replay}</span>
        </button>}
      </figcaption>
    </figure>
  );
}
