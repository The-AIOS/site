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
  { key: "market", session: "bakery-market", agent: "market-researcher" },
  { key: "costs", session: "bakery-costs", agent: "accountant" },
] as const;

function Team({ w }: { w: SceneWords["team"] }) {
  const tabs = ["bakery-lead", ...MEMBERS.map((m) => m.session)];
  const role = (r: { role: string; owns: string }, agent: string, session: string, from: number, starts: number, chief = "") => (
    <div key={session} className={`lv-role${chief} lv-a`} style={at(from)}>
      <span className="lv-role-top"><b>{r.role}</b><small>{agent}</small></span>
      <span className="lv-owns">{r.owns}</span>
      <span className="lv-work lv-a" style={at(starts)}><i className="lv-dot" /><code>{session}</code><span>{w.working}</span></span>
    </div>
  );
  return (
    <>
      <div className="lv-bar lv-tabs" aria-hidden="true">
        <span className="lv-tab on">my-aios</span>
        {tabs.map((t, i) => <span key={t} className="lv-tab lv-new lv-a" style={at(8.6 + i * 0.25)}><i className="lv-dot" />{t}</span>)}
      </div>
      <div className="lv-body">
        <p className="lv-me lv-a" style={at(0.2)}><Type text={w.ask} from={0.5} seconds={2.2} /></p>
        <p className="lv-ai lv-a" style={at(3.1)}>{w.charter}</p>
        <div className="lv-org">
          {role(w.lead, "consultant", tabs[0], 4.3, 8.6, " lv-chief")}
          <div className="lv-wires" aria-hidden="true">
            <i className="lv-v lv-draw-y" style={at(4.8, { left: "50%", top: 0 })} />
            <i className="lv-h lv-draw-x" style={at(5)} />
            {[25, 75].map((x) => <i key={x} className="lv-v lv-draw-y" style={at(5.25, { left: `${x}%`, top: "50%" })} />)}
            {[25, 75].map((x, i) => <i key={`p${x}`} className="lv-packet" style={at(9.7 + i * 0.4, { "--x": `${x}%` })} />)}
          </div>
          <div className="lv-members">{MEMBERS.map((m, i) => role(w[m.key], m.agent, m.session, 5.4 + i * 0.45, 8.85 + i * 0.25))}</div>
        </div>
        <p className="lv-ai lv-a" style={at(6.7)}>{w.launch}</p>
        <p className="lv-me lv-a" style={at(8)}>{w.yes}</p>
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
        <p className="lv-prompt lv-a" style={at(5.9)}><b>›</b> <Type text={w.pick} from={6.1} seconds={1.2} /></p>
        <p className="lv-mono lv-a" style={at(7.8)}><b>lead-generator</b> · {w.who}</p>
        <ul className="lv-leads">
          {w.leads.map((name, i) => (
            <li key={name} className="lv-a" style={at(8.2 + i * 0.3)}>
              <span>{name}</span>
              <span className="lv-score"><Count to={SCORES[i]} from={8.4 + i * 0.3} seconds={1} />/20</span>
              <i className="lv-meter"><i style={at(8.4 + i * 0.3, { "--v": SCORES[i] / 20 })} /></i>
            </li>
          ))}
        </ul>
        <p className="lv-end lv-a" style={at(10.5)}>{w.end}</p>
      </div>
    </>
  );
}

/* ---------- A card on the sidebar ---------- */
/** One thing until a moment of the scene, another after it. */
function Until({ at: when, first, then }: { at: number; first: ReactNode; then: ReactNode }) {
  return <>{useSpan(when, 0.05) < 1 ? first : then}</>;
}
function Boards({ w }: { w: SceneWords["boards"] }) {
  return (
    <>
      <div className="lv-bar"><i /><i /><i /><span>AIOS App</span></div>
      <div className="lv-app">
        <div className="lv-side">
          <div className="lv-board lv-old">
            <div className="lv-board-top"><b>{w.card2}</b><span className="lv-num">34</span></div>
            <ul>{w.rows2.map((r) => <li key={r}><span>{r}</span></li>)}</ul>
          </div>
          <div className="lv-board lv-new-board lv-a" style={at(2.2)}>
            <div className="lv-board-top">
              <b>{w.card}</b>
              <span className="lv-num" style={at(8.2)}><Until at={8.2} first="3" then="2" /></span>
            </div>
            <div className="lv-rows">
              <ul>{w.rows.map((r, i) => <li key={r} className={`lv-a${i ? "" : " lv-gone"}`} style={at(2.6 + i * 0.3, { "--gone": `${7.9 * PACE}s` })}><span>{r}</span></li>)}</ul>
              {/* unseen: it keeps the room of the whole list when a row goes */}
              <ul className="lv-twin" aria-hidden="true">{w.rows.map((r) => <li key={r}><span>{r}</span></li>)}</ul>
            </div>
            <small><Until at={8.4} first={w.at[0]} then={w.at[1]} /></small>
          </div>
          <div className="lv-ghost" aria-hidden="true"><i /><i /></div>
        </div>
        <div className="lv-body">
          <p className="lv-me lv-a" style={at(0.1)}><Type text={w.ask} from={0.35} seconds={1.6} /></p>
          <p className="lv-ai lv-a" style={at(3.8)}>{w.done}</p>
          <p className="lv-me lv-a" style={at(5.4)}>{w.yes}</p>
          <p className="lv-later lv-a" style={at(6.7)}>{w.later}</p>
        </div>
      </div>
    </>
  );
}

/* ---------- The agent that fits, on its own ---------- */
function Hookg({ w }: { w: SceneWords["hookg"] }) {
  const [before, after] = w.worn.split("invoice-tracker");
  return (
    <>
      <div className="lv-bar lv-tabs"><span className="lv-tab on">my-aios</span><span className="lv-hat lv-a" style={at(4)}><Robot /> invoice-tracker</span></div>
      <div className="lv-body">
        <p className="lv-me lv-a" style={at(0.1)}><Type text={w.ask} from={0.35} seconds={2} /></p>
        <div className="lv-agent lv-a" style={at(3)}>
          <small>{w.label}</small>
          <b><Robot /> invoice-tracker</b>
          <span className="lv-a" style={at(4)}>{before}<b>invoice-tracker</b>{after}</span>
          <span className="lv-off lv-a" style={at(4.4)}>{w.off}</span>
        </div>
        <div className="lv-slot">
          <p className="lv-ai lv-a" style={at(5.8)}><Type text={w.draft} from={5.9} seconds={2.4} /></p>
          <p className="lv-think" style={at(4.7)} aria-hidden="true"><i /><i /><i /></p>
        </div>
        <p className="lv-end lv-a" style={at(8.7)}>{w.end}</p>
      </div>
    </>
  );
}
const Robot = () => (
  <svg className="lv-robot" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7V3.5M5 8h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 8ZM9 12.5v2M15 12.5v2M1.5 12v3M22.5 12v3" /></svg>
);

/* ---------- Ask from any app ---------- */
function Cockpit({ w }: { w: SceneWords["cockpit"] }) {
  return (
    <>
      <div className="lv-bar"><i /><i /><i /></div>
      <div className="lv-desk">
        <div className="lv-other" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="lv-quick lv-a" style={at(0.5)}>
          <span className="lv-field"><Type text={w.ask} from={1.35} seconds={1.5} /><Until at={1.3} first={<span className="lv-hint lv-over">{w.bar}</span>} then={null} /></span>
          <span className="lv-to">→ {w.to}</span>
        </div>
      </div>
      <div className="lv-body lv-chat lv-a" style={at(3.4)}>
        <p className="lv-me lv-a" style={at(3.7)}>{w.ask}</p>
        <div className="lv-slot">
          <p className="lv-plain lv-a" style={at(5.2)}><Type text={w.answer} from={5.25} seconds={2.2} /></p>
          <p className="lv-think" style={at(4.1)} aria-hidden="true"><i /><i /><i /></p>
        </div>
        <p className="lv-field lv-next"><span className="lv-hint lv-a" style={at(8)}>{w.next}</span></p>
      </div>
    </>
  );
}

/* ---------- The morning plan ---------- */
function Morning({ w }: { w: SceneWords["morning"] }) {
  return (
    <>
      <div className="lv-bar"><i /><i /><i /><span>my-aios</span></div>
      <div className="lv-body">
        <p className="lv-me lv-a" style={at(0.1)}><Type text={w.ask} from={0.35} seconds={1.8} /></p>
        <ul className="lv-reads">
          {w.reads.map((r, i) => (
            <li key={r} className="lv-a" style={at(2.6 + i * 0.45)}>
              <svg className="lv-tick" viewBox="0 0 24 24" aria-hidden="true"><path className="lv-a" style={at(2.95 + i * 0.45)} d="M5 12.5l4.5 4.5L19 7.5" /></svg>{r}
            </li>
          ))}
        </ul>
        <div className="lv-day lv-a" style={at(4.8)}>
          <p className="lv-ship"><Type text={w.ship} from={5} seconds={1.6} /></p>
          <p className="lv-a" style={at(7)}>{w.slack}</p>
        </div>
        <p className="lv-end lv-a" style={at(8.4)}>{w.end}</p>
      </div>
    </>
  );
}

const SCENES: Record<SceneId, { seconds: number; draw: (w: SceneWords) => ReactNode }> = {
  team: { seconds: 11.2, draw: (w) => <Team w={w.team} /> },
  boards: { seconds: 9.6, draw: (w) => <Boards w={w.boards} /> },
  morning: { seconds: 9.2, draw: (w) => <Morning w={w.morning} /> },
  cockpit: { seconds: 9, draw: (w) => <Cockpit w={w.cockpit} /> },
  hookg: { seconds: 9.5, draw: (w) => <Hookg w={w.hookg} /> },
  prospect: { seconds: 11.4, draw: (w) => <Prospect w={w.prospect} /> },
};

/** `rest` stops it on its last frame, for when something else opens over it. */
export function Live({ id, words, title, rest = false }: { id: SceneId; words: SceneWords; title?: string; rest?: boolean }) {
  const scene = SCENES[id];
  const box = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("still");
  const [js, setJs] = useState(false);

  // It plays once, when most of it has been in view for a moment, and rests when it leaves. On a
  // phone its top is enough: a scene is about as tall as the window there.
  useEffect(() => {
    setJs(true);
    const el = box.current;
    if (!el || reduced()) return;
    setMode("armed");
    const enough = window.matchMedia("(max-width: 820px)").matches ? 0.2 : 0.6;
    let played = false, wait: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(wait);
      if (e.intersectionRatio >= enough && !played) wait = setTimeout(() => { played = true; setMode("play"); }, 220);
      else if (e.intersectionRatio < 0.1 && played) setMode("still");
    }, { threshold: [0, 0.1, enough] });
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
