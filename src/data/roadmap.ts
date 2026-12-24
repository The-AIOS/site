/* The roadmap story's model, built at build time from two inputs:
 *   - roadmap-story.ts: the words for the past (eras, cards), the fixed frames, the marks;
 *   - roadmap.public.json: four keys of the roadmap's public build (public/roadmap.json from
 *     build.py): when it was made, the shipments, the release history since v0.1.0 and the
 *     contributor count. scripts/roadmap-data.py copies them; the items stay out.
 *
 * Nothing here is computed from today's date. A shipment moves from "ahead" to the shipped
 * stretch when the data says it shipped, and its story card (if any) appears with it.
 * The build fails, rather than show a wrong page, if a card cites a release that is not in
 * the history or gives it a different date, or if a money word or a private key reaches
 * anything this section renders. */

import data from "./roadmap.public.json";
import { day, month } from "./roadmap-format";
import {
  ERAS, MARKS, PEOPLE, SHIPMENTS_ERA, SHIPMENT_CARDS, STORY_TOP,
  type Card, type Rel, type Repo, type Scene,
} from "./roadmap-story";

type Release = { repo: string; tag: string; date: string; url: string; name: string; prerelease?: boolean };
type Shipment = { n: number; title: string; value?: string; status?: string; shipped_on?: string; releases?: Record<string, string>; milestones?: Record<string, { url: string }> };

const RAW = data as unknown as { releases?: Release[]; shipments?: Shipment[]; contributors?: number };
const RELEASES = RAW.releases ?? [];
const SHIPMENTS = (RAW.shipments ?? []).slice().sort((x, y) => x.n - y.n);
const CONTRIBUTORS = RAW.contributors ?? 0;
const BY_TAG = new Map(RELEASES.map((r) => [`${r.repo}:${r.tag}`, r]));

export type RelView = { label: string; date: string; url: string };
export type CardView = { id: string; title: string; line: string; body: string; tryIt?: string; scene?: Scene; rels: RelView[]; date: string };
type Dated = { date: string; dateLabel: string };
export type Step = (
  | { kind: "era"; id: string; months: string; title: string; sub: string; also?: string; count: number; byMonth?: boolean }
  | { kind: "month"; id: string; label: string; count: number }
  | ({ kind: "card"; card: CardView } & Dated)
  | ({ kind: "shipment"; n: number; title: string; value: string; versions: string[]; url?: string; card?: CardView } & Dated)
  | ({ kind: "mark"; id: string; text: string } & Dated)
  | { kind: "here"; versions: string[]; shipment: { n: number; title: string; date: string } | null; people: string | null }
  | { kind: "ahead"; items: { n: number; title: string; value: string; url?: string }[] }
) & { /** The era or month a step belongs to, so a phone can fold it under that header. */ era?: string };

const LABEL: Record<Repo, (tag: string) => string> = {
  aios: (t) => t,
  "aios-app": (t) => `App ${t.replace(/^v/, "")}`,
  "aios-glass": (t) => `Glass ${t.replace(/^v/, "")}`,
};

function rel(r: Rel, where: string): RelView {
  const hit = BY_TAG.get(`${r.repo}:${r.tag}`);
  if (!hit) throw new Error(`roadmap story: ${where} cites ${r.repo} ${r.tag}, which is not in the release history (roadmap.public.json)`);
  if (hit.date !== r.date) throw new Error(`roadmap story: ${where} dates ${r.repo} ${r.tag} ${r.date}; GitHub says ${hit.date}`);
  return { label: LABEL[r.repo](r.tag), date: hit.date, url: hit.url };
}

// The same money words build.py refuses in the public build, checked again on what this section renders.
const MONEY = [/\b(rounds?|raise[sd]?|raising|investors?|valuations?|cap[ -]tables?)\b/i, /\bSAFEs?\b/];
function guard(text: string, where: string) {
  if (/\bAI-\d+\b/.test(text)) throw new Error(`roadmap story: a private key in ${where}`);
  for (const rx of MONEY) if (rx.test(text)) throw new Error(`roadmap story: a money word in ${where}: ${text}`);
}

function card(c: Card): CardView {
  guard([c.title, c.line, c.body, c.tryIt ?? ""].join(" "), `card ${c.id}`);
  const rels = c.rel.map((r) => rel(r, `card ${c.id}`));
  return { id: c.id, title: c.title, line: c.line, body: c.body, tryIt: c.tryIt, scene: c.scene, rels, date: rels.map((r) => r.date).sort()[0] };
}


function shipmentUrl(s: Shipment): string | undefined {
  const ms = s.milestones ?? {};
  return (ms["aios"] ?? Object.values(ms)[0])?.url;
}

function shipmentVersions(s: Shipment): string[] {
  // A shipment's own releases as the roadmap writes them; the site's entry is not a version.
  const r = s.releases ?? {};
  return ["aios", "app", "glass"].map((k) => r[k]).filter((v): v is string => Boolean(v));
}

/** Where we are: each product line's newest shipped release, from the history (not one
 *  shipment's map: a shipment may release the framework alone). */
function newest(): string[] {
  return (["aios", "aios-app", "aios-glass"] as Repo[]).flatMap((repo) => {
    const last = RELEASES.filter((r) => r.repo === repo && !r.prerelease).sort((x, y) => x.date.localeCompare(y.date)).at(-1);
    return last ? [LABEL[repo](last.tag)] : [];
  });
}

export function buildRoad(): { steps: Step[]; top: typeof STORY_TOP } {
  const steps: Step[] = [];
  const dated = (date: string): Dated => ({ date, dateLabel: "" });

  for (const era of ERAS) {
    guard([era.title, era.sub, era.also ?? ""].join(" "), era.id);
    steps.push({ kind: "era", id: era.id, months: era.months, title: era.title, sub: era.sub, also: era.also, count: era.cards.length });
    // Within an era the road runs by date: each card at its first release.
    const cards = era.cards.map(card).sort((x, y) => x.date.localeCompare(y.date));
    for (const c of cards) steps.push({ kind: "card", card: c, era: era.id, ...dated(c.date) });
  }

  const shipped = SHIPMENTS.filter((s) => s.status === "shipped" && s.shipped_on);
  const ahead = SHIPMENTS.filter((s) => s.status !== "shipped");

  // The shipped stretch grows by several a month, so each month heads its own.
  const monthOf = (s: Shipment) => s.shipped_on!.slice(0, 7);
  steps.push({ kind: "era", ...SHIPMENTS_ERA, count: shipped.length, byMonth: true });
  shipped.sort((x, y) => x.shipped_on!.localeCompare(y.shipped_on!) || x.n - y.n);
  let current = "";
  for (const s of shipped) {
    if (monthOf(s) !== current) {
      current = monthOf(s);
      steps.push({ kind: "month", id: `month-${current}`, label: month(current), count: shipped.filter((x) => monthOf(x) === current).length });
    }
    guard(`${s.title} ${s.value ?? ""}`, `Shipment ${s.n}`);
    const sc = SHIPMENT_CARDS[s.n];
    steps.push({
      kind: "shipment", n: s.n, title: s.title, value: s.value ?? "", versions: shipmentVersions(s), url: shipmentUrl(s),
      ...(sc ? { card: card(sc) } : {}), era: `month-${current}`, ...dated(s.shipped_on!),
    });
  }

  const last = shipped.at(-1);
  steps.push({
    kind: "here", versions: newest(),
    shipment: last ? { n: last.n, title: last.title, date: last.shipped_on! } : null,
    people: CONTRIBUTORS > 0 ? PEOPLE(CONTRIBUTORS) : null,
  });
  for (const s of ahead) guard(`${s.title} ${s.value ?? ""}`, `Shipment ${s.n}`);
  steps.push({ kind: "ahead", items: ahead.map((s) => ({ n: s.n, title: s.title, value: s.value ?? "", url: shipmentUrl(s) })) });

  // The dated marks go on the road at their date: after the last dated step on or before it.
  for (const m of MARKS) {
    guard(m.text, m.id);
    let at = -1;
    steps.forEach((st, i) => { if ("date" in st && st.date <= m.date) at = i; });
    const host = steps[at]?.era ?? (steps[at]?.kind === "era" ? (steps[at] as { id: string }).id : undefined);
    steps.splice(at + 1, 0, { kind: "mark", id: m.id, text: m.text, era: host, ...dated(m.date) });
  }

  // Dates read "17 Nov", with the year on the first dated step and wherever the year changes.
  let year = "";
  for (const st of steps) {
    if (!("date" in st)) continue;
    const y = st.date.slice(0, 4);
    st.dateLabel = day(st.date, y !== year);
    year = y;
  }

  return { steps, top: STORY_TOP };
}
