"use client";

/* Screen 3, one sentence, a whole team: three states of the real App play once as the screen enters,
 * then hold on the last; a tap replays (marketing's walk § 2, screen 3). Cause and effect, one
 * sentence becoming a team, is the one claim on the page a still cannot show. Under reduced motion,
 * and without scripts, the three states stand one after another and nothing plays. */

import { useEffect, useRef, useState } from "react";

const HOLD = [2600, 3600]; // how long the sentence, then the proposal, stay before the next state

export function TeamPlay({ states }: { states: React.ReactNode[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(states.length - 1);
  const [still, setStill] = useState(false);
  const timers = useRef<number[]>([]);

  const play = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setCur(0);
    let t = 0;
    HOLD.forEach((h, i) => { t += h; timers.current.push(window.setTimeout(() => setCur(i + 1), t)); });
  };

  useEffect(() => {
    /* on a phone the stack is the cause read top to bottom: no motion there (marketing's walk § 6.4, rule 4) */
    if (matchMedia("(prefers-reduced-motion: reduce), (max-width: 820px)").matches || !("IntersectionObserver" in window)) { setStill(true); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); play(); } }), { threshold: 0.45 });
    io.observe(stage.current!);
    const ts = timers.current;
    return () => { io.disconnect(); ts.forEach(clearTimeout); };
  }, []);

  return (
    <div ref={stage} className={`ld-stage${still ? " still" : ""}`} onClick={() => { if (!still && cur === states.length - 1) play(); }}>
      {states.map((s, i) => (
        <div key={i} className={`ld-state${i === cur ? " is-on" : ""}`} aria-hidden={!still && i !== cur ? true : undefined}>{s}</div>
      ))}
    </div>
  );
}
