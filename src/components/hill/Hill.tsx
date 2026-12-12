"use client";

/* The hill: a cross-section of an ant colony drawn behind the landing, measured from the page.
 *
 * Ported from the ant-hill concept (#47, signed 13:22, 8 Dec). Wide screens get the full
 * cross-section: a mound holding the hero screen, one earth band per layer, a chamber around each
 * screen, shafts between them, trails coming in, the way out climbing up and out. Narrow screens get
 * the hill as a thin margin down the left edge. One ant per layer; it walks in once as its layer
 * enters, then stands still. Reduced motion: every ant is already where it ends.
 *
 * Colours are the site's theme variables, so the hill re-themes with the page (dark is the site's
 * default). The ten things run along one horizontal gallery cut across the page; its ant walks the
 * gallery's floor and lives in Gallery. */

import { useEffect } from "react";

const NS = "http://www.w3.org/2000/svg";
const CANVAS = "var(--color-canvas)";
const INK = "var(--color-ink)";
const CORAL = "var(--color-accent)";
const TONE: Record<string, string> = {
  surface: "var(--hill-t0)", trails: "var(--hill-t0)", chambers: "var(--hill-t1)", gallery: "var(--hill-t1)",
  rules: "var(--hill-t2)", wayout: "var(--hill-t1)", night: "var(--hill-t0)",
};
const ORDER = ["trails", "chambers", "gallery", "rules", "wayout", "night"];

type Pt = [number, number];
type Pose = [number, number, number]; // x, y, heading in degrees
type Box = { x: number; y: number; w: number; h: number; r: number; b: number };
type Ant = { layer: string; el: SVGGElement; from: Pose; to: Pose; still: boolean };

function rng(seed: number) {
  let s = seed;
  return () => {
    s |= 0; s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n: number) => Math.round(n * 10) / 10;

/** Attributes, with colours that are CSS variables set as style (an SVG attribute can't hold var()). */
function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>, parent?: Element): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) {
    const v = String(attrs[k]);
    if ((k === "fill" || k === "stroke") && v.startsWith("var(")) e.style.setProperty(k, v);
    else e.setAttribute(k, v);
  }
  if (parent) parent.appendChild(e);
  return e;
}

/** A smooth curve through points (Catmull-Rom as cubic Béziers). */
function curve(pts: Pt[], closed = false, start = "M") {
  const n = pts.length;
  let d = start + f(pts[0][0]) + " " + f(pts[0][1]);
  const get = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
/** A gently uneven line across the page. */
function wave(y0: number, W: number, seed: number, amp: number): Pt[] {
  const R = rng(seed), a1 = R() * 6, a2 = R() * 6, k1 = 0.004 + R() * 0.003, k2 = 0.011 + R() * 0.006, pts: Pt[] = [];
  for (let x = -40; x <= W + 40; x += 60) pts.push([x, y0 + amp * Math.sin(x * k1 + a1) + amp * 0.45 * Math.sin(x * k2 + a2)]);
  return pts;
}
/** A chamber: a soft cavity around a screen, with a flat floor. */
function chamberPts(b: Box, pad: { t: number; r: number; b: number; l: number }, seed: number): Pt[] {
  const R = rng(seed), j = (a: number) => (R() - 0.5) * a;
  const x0 = b.x - pad.l, x1 = b.r + pad.r, y0 = b.y - pad.t, y1 = b.b + pad.b, w = x1 - x0, h = y1 - y0;
  return [
    [x0 + 16 + j(6), y0 + 18 + j(6)], [x0 + w * 0.34 + j(30), y0 - 6 + j(10)], [x0 + w * 0.68 + j(30), y0 + 2 + j(10)],
    [x1 - 16 + j(6), y0 + 16 + j(6)], [x1 + 8 + j(6), y0 + h * 0.5 + j(30)], [x1 - 12, y1 - 12],
    [x0 + w * 0.64, y1], [x0 + w * 0.34, y1], [x0 + 12, y1 - 12], [x0 - 8 + j(6), y0 + h * 0.5 + j(30)],
  ];
}
/** A meandering trail between two points. */
function trailPts(a: Pt, b: Pt, seed: number, amp: number): Pt[] {
  const R = rng(seed), pts: Pt[] = [], n = 6, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  for (let i = 0; i <= n; i++) {
    const t = i / n, o = i === 0 || i === n ? 0 : Math.sin(t * Math.PI * (1.3 + R())) * amp * (R() - 0.3);
    pts.push([a[0] + dx * t + nx * o, a[1] + dy * t + ny * o]);
  }
  return pts;
}
/** A shaft from one chamber's floor to the next chamber's roof: a short gallery, then down. */
function shaftPts(a: Pt, b: Pt, elbowY: number, seed: number): Pt[] {
  const R = rng(seed), j = (v: number) => (R() - 0.5) * v;
  if (Math.abs(a[0] - b[0]) < 40) return [a, [a[0] + j(14), a[1] + (b[1] - a[1]) * 0.35], [b[0] + j(14), a[1] + (b[1] - a[1]) * 0.7], b];
  const dir = b[0] > a[0] ? 1 : -1;
  return [a, [a[0] + dir * 8, elbowY - 26], [(a[0] + b[0]) / 2 + j(20), elbowY + j(10)], [b[0] - dir * 10, elbowY + 30], [b[0] + j(10), elbowY + (b[1] - elbowY) * 0.55], b];
}

/** The ant, from the brand kit's ant-from-mark anatomy: the mark as its head (with the mark's coral
 *  block), a thorax, an abdomen, six hairline legs, two antennae. The symbol's origin is between its
 *  feet, so an ant stands on whatever line it is put on. */
export function antDefs(defs: Element, s: number) {
  const mk = (id: string, dot: boolean) => {
    const root = el("g", { id }, defs);
    const g = el("g", { transform: `scale(${s}) translate(1.25 -22)` }, root);
    const st = (tag: "path" | "rect" | "line", a: Record<string, string | number>, w: number, op?: number) => {
      const at: Record<string, string | number> = { fill: "none", ...a, stroke: INK, "stroke-width": w, "vector-effect": "non-scaling-stroke", "stroke-linecap": "round", "stroke-linejoin": "round" };
      if (op) at["stroke-opacity"] = op;
      return el(tag, at, g);
    };
    ["M -2.6 11.2 L 2.6 13.8 L 6.6 20.6", "M -4.6 11.6 L -3 15.2 L -2.4 20.8", "M -7 11.4 L -12.2 13.6 L -18.4 20.6"].forEach((d) => st("path", { d }, 1, 0.45));
    st("rect", { x: -19.5, y: 4.6, width: 10.4, height: 8.8, rx: 1.5, fill: CANVAS }, 1.35);
    st("line", { x1: -9.8, y1: 9, x2: -8, y2: 9 }, 1.35);
    st("rect", { x: -8, y: 6, width: 7, height: 6, rx: 1, fill: CANVAS }, 1.35);
    st("line", { x1: -1, y1: 9, x2: 1, y2: 9 }, 1.35);
    st("rect", { x: 1, y: 1, width: 16, height: 16, rx: 2, fill: CANVAS }, 1.35);
    el("rect", { x: 9, y: 2, width: 6, height: 6, rx: 1, fill: CORAL }, g);
    st("path", { d: "M 11.5 1 C 12 -1.5, 13.5 -3, 15.5 -3.5" }, 1.1);
    st("path", { d: "M 7 1 C 7 -2, 8.3 -3.7, 10.3 -4.3" }, 1.1);
    el("circle", { cx: 15.9, cy: -3.6, r: 0.9, fill: INK }, g);
    el("circle", { cx: 10.7, cy: -4.4, r: 0.9, fill: INK }, g);
    ["M -2.2 11.6 L 1.4 15.2 L 3.8 22", "M -4.5 12 L -5 15.8 L -6.4 22", "M -6.8 11.6 L -10.6 15 L -15.2 22"].forEach((d) => st("path", { d }, 1.2));
    if (dot) el("circle", { cx: 19.8, cy: 14.2, r: 2, fill: CORAL }, g);
  };
  mk("hill-ant", false);
  mk("hill-antd", true);
}

/** [x, y, heading]: an ant heading left is mirrored, never turned upside down. */
function T(p: Pose) {
  let a = (((p[2] % 360) + 540) % 360) - 180;
  const flip = a > 90 || a < -90;
  if (flip) a = a > 0 ? a - 180 : a + 180;
  return `translate(${f(p[0])}px,${f(p[1])}px) rotate(${f(a)}deg)` + (flip ? " scale(-1,1)" : "");
}

export function Hill() {
  useEffect(() => {
    const svg = document.getElementById("hill") as unknown as SVGSVGElement | null;
    const page = document.getElementById("hill-page");
    if (!svg || !page) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const entered: Record<string, boolean> = {};
    let ants: Ant[] = [];
    let antLayer: SVGGElement;
    let scratch: SVGGElement;

    const box = (n: Element): Box => {
      const r = n.getBoundingClientRect(), p = page.getBoundingClientRect();
      return { x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height, r: r.right - p.left, b: r.bottom - p.top };
    };
    const placeAnt = (layer: string, sym: string, from: Pose | null, to: Pose) => {
      const g = el("g", { class: "ant" }, antLayer);
      el("use", { href: "#" + sym }, g);
      const a: Ant = { layer, el: g, from: from || to, to, still: !from };
      g.style.transform = T(entered[layer] || reduce || a.still ? a.to : a.from);
      ants.push(a);
    };
    const onPath = (d: string, t: number): Pose => {
      const p = el("path", { d }, scratch), L = p.getTotalLength(), l = Math.max(1, Math.min(L - 1, L * t));
      const A = p.getPointAtLength(l - 1), B = p.getPointAtLength(l + 1), P = p.getPointAtLength(l);
      return [P.x, P.y, (Math.atan2(B.y - A.y, B.x - A.x) * 180) / Math.PI];
    };

    function draw() {
      ants = [];
      while (svg!.firstChild) svg!.removeChild(svg!.firstChild);
      const W = page!.clientWidth, H = page!.scrollHeight, wide = W >= 1000;
      svg!.setAttribute("width", String(W));
      svg!.setAttribute("height", String(H));
      svg!.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const defs = el("defs", {}, svg!);
      antDefs(defs, wide ? 1.75 : 1.1); // 64px long on wide screens, 40px on a phone
      scratch = el("g", { visibility: "hidden" }, svg!);
      const L: Record<string, HTMLElement> = {};
      page!.querySelectorAll<HTMLElement>("[data-layer]").forEach((s) => (L[s.dataset.layer!] = s));
      const C: Record<string, Box> = {};
      page!.querySelectorAll<HTMLElement>("[data-chamber]").forEach((c) => (C[c.dataset.chamber!] = box(c)));
      const top = (n: string) => box(L[n]).y;
      if (wide) drawHill(W, H, defs, L, C, top);
      else drawStrip(W, L, top);
    }

    /* ---------- the full cross-section (wide screens) ---------- */
    function drawHill(W: number, H: number, defs: Element, L: Record<string, HTMLElement>, C: Record<string, Box>, top: (n: string) => number) {
      const hero = C.surface, pad = { t: 40, r: 34, b: 44, l: 34 };
      const pb = page!.getBoundingClientRect();
      const ctaB = box(page!.querySelector(".h-surface [data-cta]")!), markB = { b: box(L.surface).y }; // the crest stays below the top of the surface layer
      /* every line of words on the surface: the hill may not rise into any of them */
      const lines: { l: number; r: number; b: number }[] = [];
      page!.querySelectorAll(".h-hero .h-txt > *, .h-hero .h-cta .h-btn, .h-hero .h-cta li, .h-hero .h-cta .h-dev").forEach((n) => {
        const rg = document.createRange();
        rg.selectNodeContents(n);
        const rs = n.classList.contains("h-btn") ? [n.getBoundingClientRect()] : Array.from(rg.getClientRects());
        rs.forEach((q) => { if (q.width > 0) lines.push({ l: q.left - pb.left, r: q.right - pb.left, b: q.bottom - pb.top }); });
      });
      const gy = ctaB.b + 56;
      const x0c = hero.x - pad.l, y0c = hero.y - pad.t, x1c = hero.r + pad.r;
      const cx = x0c + (x1c - x0c) * 0.34;
      const C0 = 0.72, N = 4, prof = (u: number) => Math.exp(-Math.pow(Math.abs(u) / C0, N));
      const R3 = rng(3), a1 = R3() * 6, a2 = R3() * 6, wob = (x: number) => 3 * Math.sin(x * 0.005 + a1) + 1.4 * Math.sin(x * 0.013 + a2);
      const sL = (x: number, cy: number, aL: number) => gy + wob(x) - (gy - cy) * prof((x - cx) / aL);
      const clear = (cy: number, aL: number) => {
        for (const q of lines) for (let x = q.l - 8; x <= q.r + 18; x += 6) if (x < cx && sL(x, cy, aL) < q.b + 14) return false;
        return true;
      };
      const inside = (cy: number, aL: number) => sL(x0c - 4, cy, aL) <= y0c - 14 && sL(x0c + 30, cy, aL) <= y0c - 14;
      /* the lowest crest, then the gentlest flank, that holds the screen and leaves the words in open sky */
      let cy0: number | null = null, aL0 = 0;
      for (let cy = y0c - 70; cy >= markB.b + 60 && cy0 === null; cy -= 6) {
        for (let aL = 1100; aL >= 120; aL -= 10) {
          if (!clear(cy, aL)) continue;
          if (inside(cy, aL)) { cy0 = cy; aL0 = aL; }
          break;
        }
      }
      if (cy0 === null) { cy0 = markB.b + 60; aL0 = cx - (ctaB.x + 360); }
      const h = gy - cy0, aL1 = aL0;
      const q = Math.min(0.97, (gy - (y0c - 14)) / h), aR = Math.max(aL1 * 1.2, ((x1c + 6 - cx) / (C0 * Math.pow(-Math.log(q), 1 / N))) * 1.05);
      const surfacePts: Pt[] = [];
      for (let x = -40; x <= W + 40; x += 12) { const u = (x - cx) / (x < cx ? aL1 : aR); surfacePts.push([x, gy + wob(x) - h * prof(u)]); }
      const surfY = (x: number) => {
        for (let i = 1; i < surfacePts.length; i++) { const a = surfacePts[i - 1], b = surfacePts[i]; if (x <= b[0]) return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); }
        return gy;
      };
      const cyE = surfY(cx);

      /* layer boundaries */
      const bounds: Record<string, Pt[]> = {};
      ORDER.forEach((n, i) => (bounds[n] = wave(top(n) + (n === "trails" ? 40 : 0), W, 10 + i, 9)));
      const endPts = wave(top("again") + 30, W, 31, 7), endD = curve(endPts);

      const earth = el("g", {}, svg!);
      const surfD = curve(surfacePts);
      const earthD = surfD + " L" + (W + 40) + " " + f(surfY(W + 40) + 1) + " " + curve(endPts.slice().reverse(), false, "L") + " Z";
      const clip = el("clipPath", { id: "hill-earth" }, defs);
      el("path", { d: earthD }, clip);
      el("path", { d: surfD + " L" + (W + 40) + " " + H + " L-40 " + H + " Z", fill: TONE.surface }, earth);
      ORDER.forEach((n) => el("path", { d: curve(bounds[n]) + " L" + (W + 40) + " " + H + " L-40 " + H + " Z", fill: TONE[n] }, earth));
      el("path", { d: endD + " L" + (W + 40) + " " + H + " L-40 " + H + " Z", fill: CANVAS }, earth);
      const strata = el("g", { fill: "none", stroke: INK, "stroke-opacity": 0.07, "stroke-width": 1, "clip-path": "url(#hill-earth)" }, earth);
      const bandTops = [gy].concat(ORDER.map(top)), bandBots = ORDER.map(top).concat([top("again")]);
      bandTops.forEach((t, i) => {
        const b = bandBots[i];
        [0.36, 0.72].forEach((k, j) => el("path", { d: curve(wave(t + (b - t) * k, W, 50 + i * 7 + j, 14)) }, strata));
      });
      const seams = el("g", { fill: "none", stroke: INK, "stroke-opacity": 0.16, "stroke-width": 1 }, earth);
      ORDER.forEach((n) => el("path", { d: curve(bounds[n]) }, seams));

      /* ---- the cavities: chambers and tunnels ---- */
      const cav: { tunnels: { d: string; w: number }[]; rooms: string[] } = { tunnels: [], rooms: [] };
      type Room = { x0: number; x1: number; y0: number; y1: number; b: Box; w: number };
      const room = (key: string, p: { t: number; r: number; b: number; l: number }, seed: number): Room => {
        const b = C[key];
        cav.rooms.push(curve(chamberPts(b, p, seed), true));
        return { x0: b.x - p.l, x1: b.r + p.r, y0: b.y - p.t, y1: b.b + p.b, b, w: b.w + p.l + p.r };
      };
      const floorPad = { t: 40, r: 34, b: 58, l: 34 };
      const R0 = room("surface", pad, 7);
      const Rt = room("trails", floorPad, 8);
      const Rc1 = room("c1", floorPad, 9), Rc2 = room("c2", { t: 40, r: 34, b: 44, l: 34 }, 11), Rc3 = room("c3", { t: 40, r: 34, b: 44, l: 34 }, 12);
      const Rr = room("rules", { t: 56, r: 160, b: 58, l: 44 }, 13);
      const Rw = room("wayout", { t: 40, r: 34, b: 66, l: 34 }, 14);
      const Rn = room("night", floorPad, 15);
      const tun = (pts: Pt[], w: number) => { const d = curve(pts); cav.tunnels.push({ d, w }); return d; };
      const at = (R: Room, k: number) => R.x0 + R.w * k;
      const floorAt = (R: Room, k: number): Pt => [at(R, k), R.y1 - 10], roofAt = (R: Room, k: number): Pt => [at(R, k), R.y0 + 12];
      /* the entrance */
      tun([[cx, cyE - 14], [cx - 5, cyE + (R0.y0 - cyE) * 0.45], [cx + 4, cyE + (R0.y0 - cyE) * 0.8], [cx + 2, R0.y0 + 14]], 16);
      /* the main shaft, chamber to chamber, on the side away from the words */
      tun(shaftPts(floorAt(R0, 0.1), roofAt(Rt, 0.3), R0.y1 + 64, 21), 18);
      tun(shaftPts(floorAt(Rt, 0.88), roofAt(Rc1, 0.74), Rt.y1 + 70, 22), 18);
      tun(shaftPts(floorAt(Rc1, 0.14), roofAt(Rc2, 0.72), (Rc1.y1 + Rc2.y0) / 2, 26), 18);
      tun(shaftPts(floorAt(Rc2, 0.86), roofAt(Rc3, 0.3), (Rc2.y1 + Rc3.y0) / 2, 27), 18);
      /* the gallery: one horizontal tunnel across the page, the ten things standing in it */
      const gv = box(page!.querySelector(".g-view")!), gf = box(page!.querySelector(".g-floor")!);
      const gy0 = gv.y - 8, gy1 = gf.y + 40, gR = rng(29);
      const galPts: Pt[] = [[-60, gy0 + 10], [W * 0.25, gy0 - 4 + gR() * 8], [W * 0.5, gy0 + 6 * gR()], [W * 0.75, gy0 - 6 + gR() * 8], [W + 60, gy0 + 8],
        [W + 60, gy1 - 6], [W * 0.75, gy1 + 2], [W * 0.5, gy1 - 4 + gR() * 6], [W * 0.25, gy1 + 4], [-60, gy1 - 8]];
      cav.rooms.push(curve(galPts, true));
      /* down into the gallery through the open ground between its words and its arrows */
      const gTxt = box(page!.querySelector(".g-head > div")!), gNav = box(page!.querySelector(".g-nav")!);
      const gx3 = Math.min(Math.max((gTxt.r + gNav.x) / 2, Rc3.x0 + 40), Rc3.x1 - 40), gxr = at(Rr, 0.3);
      tun(shaftPts([gx3, Rc3.y1 - 10], [gx3 + 8, gy0 + 14], (Rc3.y1 + gy0) / 2, 23), 18);
      tun(shaftPts([gxr - 20, gy1 - 14], roofAt(Rr, 0.3), (gy1 + Rr.y0) / 2, 28), 18);
      tun(shaftPts(floorAt(Rr, 0.9), roofAt(Rw, 0.84), Rr.y1 + 80, 24), 18);
      tun(shaftPts(floorAt(Rw, 0.16), roofAt(Rn, 0.36), Rw.y1 + 70, 25), 18);
      tun([floorAt(Rn, 0.5), [at(Rn, 0.52), (Rn.y1 + top("again")) / 2], [at(Rn, 0.5), top("again") + 60]], 18);
      /* the trails: what it knows, coming in from every side */
      const tY = (k: number) => Rt.b.y + Rt.b.h * k;
      tun(trailPts([-30, tY(0.16)], [Rt.x0 + 12, tY(0.28)], 41, 26), 11);
      tun(trailPts([-30, tY(0.84)], [Rt.x0 + 12, tY(0.7)], 42, 30), 11);
      tun(trailPts([Rt.x1 - 12, tY(0.34)], [W + 30, tY(0.2)], 43, 26), 11);
      tun(trailPts([Rt.x1 - 12, Rt.y1 - 24], [W + 30, tY(0.98)], 44, 20), 11);
      /* the way out: a passage climbing up and out of the hill, wide enough to carry something */
      const outD = tun([[Rw.x1 - 24, Rw.y0 + 90], [Rw.x1 + 30, Rw.y0 + 26], [Rw.x1 + (W - Rw.x1) * 0.6, Rw.y0 - 70], [W + 80, Rw.y0 - 170]], 56);
      /* the night trails: the colony coming home */
      const nY = (k: number) => Rn.b.y + Rn.b.h * k;
      tun(trailPts([W + 30, nY(0.14)], [Rn.x1 - 12, nY(0.26)], 51, 28), 11);
      tun(trailPts([W + 30, nY(0.6)], [Rn.x1 - 12, nY(0.56)], 52, 30), 11);
      tun(trailPts([W + 30, Rn.y1 + 40], [Rn.x1 - 12, Rn.y1 - 22], 53, 20), 11);

      const ink = el("g", { "clip-path": "url(#hill-earth)", opacity: 0.5 }, svg!);
      cav.tunnels.forEach((t) => el("path", { d: t.d, fill: "none", stroke: INK, "stroke-width": t.w + 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, ink));
      cav.rooms.forEach((d) => el("path", { d, fill: INK, stroke: INK, "stroke-width": 2 }, ink));
      const hol = el("g", { "clip-path": "url(#hill-earth)" }, svg!);
      cav.tunnels.forEach((t) => el("path", { d: t.d, fill: "none", stroke: CANVAS, "stroke-width": t.w, "stroke-linecap": "round", "stroke-linejoin": "round" }, hol));
      cav.rooms.forEach((d) => el("path", { d, fill: CANVAS }, hol));

      const lns = el("g", { fill: "none", stroke: INK, "stroke-opacity": 0.62, "stroke-width": 1.1 }, svg!);
      el("path", { d: surfD }, lns);
      el("path", { d: endD }, lns);
      el("rect", { x: cx - 8, y: cyE - 8, width: 16, height: 16, fill: CANVAS }, svg!);
      el("rect", { x: at(Rn, 0.5) - 9, y: top("again") + 16, width: 18, height: 22, fill: CANVAS }, svg!);

      /* ---- one ant per layer: it arrives as its layer enters, then stands still ---- */
      antLayer = el("g", {}, svg!);
      const slope = (x: number) => (Math.atan2(surfY(x + 3) - surfY(x - 3), 6) * 180) / Math.PI;
      const onSurf = (x: number): Pose => [x, surfY(x), slope(x)];
      const fl = (R: Room, k: number, dir: number): Pose => [at(R, k), R.y1 - 3, dir];
      placeAnt("surface", "hill-ant", onSurf(cx - 230), onSurf(cx - 44));                     // the entrance: the page's character
      placeAnt("trails", "hill-ant", fl(Rt, 0.97, 180), fl(Rt, 0.72, 180));                     // in from the trails, along the floor
      placeAnt("chambers", "hill-ant", fl(Rc1, 0.62, 180), fl(Rc1, 0.36, 180));                 // into the first chamber
      placeAnt("rules", "hill-ant", [Rr.b.r + 150, Rr.y1 - 3, 180], [Rr.b.r + 82, Rr.y1 - 3, 180]); // beside the file
      placeAnt("wayout", "hill-antd", onPath(outD, 0.1), onPath(outD, 0.42));                  // climbing out, carrying the dot
      placeAnt("night", "hill-ant", fl(Rn, 1.02, 180), fl(Rn, 0.8, 180));                      // home for the night
    }

    /* ---------- the hill as a thin margin (narrow screens) ---------- */
    function drawStrip(W: number, L: Record<string, HTMLElement>, top: (n: string) => number) {
      const X = 34, names = ["surface", "trails", "chambers", "gallery", "rules", "wayout", "night"];
      const g = el("g", {}, svg!);
      const hero = box(L.surface.querySelector(".h-lbl")!);
      const y0 = hero.y - 14, yEnd = top("again") + 40;
      const ys = [y0].concat(names.slice(1).map(top), [yEnd]);
      const edge = (a: number, b: number, seed: number): Pt[] => {
        const R = rng(seed), pts: Pt[] = [];
        for (let y = a; y <= b; y += 46) pts.push([X + (R() - 0.5) * 3.2, y]);
        pts.push([X, b]);
        return pts;
      };
      names.forEach((n, i) => el("path", { d: "M-2 " + f(ys[i]) + " " + curve(edge(ys[i], ys[i + 1], 60 + i), false, "L") + " L-2 " + f(ys[i + 1]) + " Z", fill: TONE[n] }, g));
      const ln = el("g", { fill: "none", stroke: INK, "stroke-opacity": 0.55, "stroke-width": 1 }, svg!);
      el("path", { d: curve(edge(y0, yEnd, 77)) }, ln);
      el("path", { d: "M-2 " + f(y0) + " H" + (X + 14) }, ln);
      el("path", { d: "M-2 " + f(yEnd) + " H" + (X + 14) }, ln);
      const seam = el("g", { stroke: INK, "stroke-opacity": 0.2, "stroke-width": 1 }, svg!);
      ys.slice(1, -1).forEach((y) => el("path", { d: "M-2 " + f(y) + " H" + X }, seam));
      antLayer = el("g", {}, svg!);
      const at = (n: string) => box(L[n].querySelector(".h-lbl")!).y - 6;
      /* heading down: the body lies to the right of the feet; heading up: to the left */
      const dn = (y: number): Pose => [3, y, 90], up = (y: number): Pose => [X - 3, y, -90];
      placeAnt("surface", "hill-ant", dn(y0 - 60), dn(y0 + 6));
      ["trails", "chambers", "rules"].forEach((n) => placeAnt(n, "hill-ant", dn(at(n) - 70), dn(at(n))));
      placeAnt("wayout", "hill-antd", up(at("wayout") + 110), up(at("wayout") + 40));
      placeAnt("night", "hill-ant", up(at("night") + 110), up(at("night") + 40));
      void W;
    }

    /* ---------- motion: ants move only while their layer is entering ---------- */
    const timers: number[] = [];
    function enter(layer: string) {
      if (entered[layer]) return;
      entered[layer] = true;
      ants.forEach((a) => {
        if (a.layer !== layer || a.still || reduce) return;
        a.el.getBoundingClientRect();
        a.el.classList.add("go");
        requestAnimationFrame(() => (a.el.style.transform = T(a.to)));
        timers.push(window.setTimeout(() => a.el.classList.remove("go"), 3100));
      });
    }
    /* a headline never runs past two lines: step each group down together until all fit */
    function fitHeads() {
      const hs = Array.from(page!.querySelectorAll<HTMLElement>(".h-fit"));
      hs.forEach((h) => (h.style.fontSize = ""));
      if (!hs.length) return;
      [hs.slice(0, 1), hs.slice(1)].forEach((group) => {
        if (!group.length) return;
        let s = parseFloat(getComputedStyle(group[0]).fontSize);
        const over = () => group.some((h) => { const lh = parseFloat(getComputedStyle(h).lineHeight) || s * 1.03; return h.getBoundingClientRect().height > lh * 2.5; });
        while (over() && s > 24) { s -= 1; group.forEach((h) => (h.style.fontSize = s + "px")); }
      });
    }
    const render = () => { fitHeads(); draw(); };
    let rt = 0, lastW = innerWidth;
    const redraw = () => { clearTimeout(rt); rt = window.setTimeout(render, 120); };
    const onResize = () => { if (innerWidth !== lastW) { lastW = innerWidth; redraw(); } };
    /* the gallery sets its own height once it has measured its track; redraw when the page's height changes */
    const ro = "ResizeObserver" in window ? new ResizeObserver(() => redraw()) : null;
    ro?.observe(page);

    render();
    document.fonts?.ready.then(render);
    addEventListener("load", render);
    addEventListener("resize", onResize);

    let io: IntersectionObserver | null = null, io2: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { enter((e.target as HTMLElement).dataset.layer!); io!.unobserve(e.target); } }), { rootMargin: "0px 0px -25% 0px", threshold: 0 });
      page.querySelectorAll("[data-layer]").forEach((s) => io!.observe(s));
      io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("seen"); io2!.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
      page.querySelectorAll(".h-win:not(.now)").forEach((w) => io2!.observe(w));
    } else {
      page.querySelectorAll(".h-win").forEach((w) => w.classList.add("seen"));
      ["surface", "trails", "chambers", "rules", "wayout", "night"].forEach(enter);
    }
    return () => {
      removeEventListener("load", render);
      removeEventListener("resize", onResize);
      ro?.disconnect(); io?.disconnect(); io2?.disconnect();
      clearTimeout(rt); timers.forEach(clearTimeout);
    };
  }, []);

  return <svg id="hill" aria-hidden="true" focusable="false" />;
}
