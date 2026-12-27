/* The roadmap story's model, built at build time from two inputs:
 *   - roadmap-story.ts: the words of each language (eras, cards, marks, buttons);
 *   - roadmap.public.json: four keys of the roadmap's public build (public/roadmap.json from
 *     build.py): when it was made, the shipments, the release history since v0.1.0 and the
 *     contributor count. scripts/roadmap-data.py copies them; the items stay out.
 *
 * A shipment about to ship can have its card already, with its releases' dates "open". A preview
 * shows it as shipped, with "…" for each date; the build of the live site refuses it.
 *
 * Nothing here is computed from today's date. A shipment moves from "ahead" to the shipped
 * stretch when the data says it shipped, and its story card (if any) appears with it.
 * The build fails, rather than show a wrong page, if a card cites a release that is not in
 * the history or gives it a different date, if a shipment's translation is out of date, or if a money word or a private key reaches
 * anything the page renders. */

import type { Locale } from "@/messages";
import data from "./roadmap.public.json";
import { ON_STAGE, SCENE_OF, SCENE_WORDS, type SceneId } from "./roadmap-scenes";
import { STORIES, type Card, type Rel, type Repo, type Scene, type Story } from "./roadmap-story";

type Release = { repo: string; tag: string; date: string; url: string; name: string; prerelease?: boolean };
type Shipment = { n: number; title: string; value?: string; status?: string; shipped_on?: string; releases?: Record<string, string> };

const RAW = data as unknown as { generated: string; releases?: Release[]; shipments?: Shipment[]; contributors?: number };
const LABEL: Record<Repo, (tag: string) => string> = {
  aios: (t) => t,
  "aios-app": (t) => `App ${t.replace(/^v/, "")}`,
  "aios-glass": (t) => `Glass ${t.replace(/^v/, "")}`,
};
/** Sorts after every real day of the month the data was made in; `day` writes it "…". */
const OPEN_DAY = `${RAW.generated.slice(0, 7)}-99`;
const OPEN_CARDS = Object.entries(STORIES.en.shipmentCards).filter(([, c]) => c.rel?.some((r) => r.date === "open"));
// On a server only a build that says it is a preview may show an open date.
if (OPEN_CARDS.length && (process.env.CI || process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "preview")
  throw new Error(`roadmap story: ${OPEN_CARDS.map(([, c]) => c.id).join(", ")} cites a release with no date yet: the live page waits for it`);
const OPEN_RELS = OPEN_CARDS.flatMap(([, c]) => c.rel ?? []).filter((r) => r.date === "open");
const RELEASES: Release[] = [...(RAW.releases ?? []), ...OPEN_RELS.map((r) => ({ repo: r.repo, tag: r.tag, date: OPEN_DAY, url: `https://github.com/The-AIOS/${r.repo}/releases/tag/${r.tag}`, name: r.tag }))];
const SHIPMENTS = (RAW.shipments ?? []).map((s): Shipment => {
  const open = OPEN_CARDS.find(([n]) => Number(n) === s.n)?.[1];
  return open ? { ...s, status: "shipped", shipped_on: OPEN_DAY, releases: Object.fromEntries((open.rel ?? []).map((r) => [r.repo.replace("aios-", ""), LABEL[r.repo](r.tag)])) } : s;
}).sort((x, y) => x.n - y.n);
const CONTRIBUTORS = RAW.contributors ?? 0;
const BY_TAG = new Map(RELEASES.map((r) => [`${r.repo}:${r.tag}`, r]));

export type RelView = { label: string; date: string; day: string; url: string };
export type CardView = { id: string; title: string; line: string; body: string; tryIt?: string; scene?: Scene; live?: SceneId; rels: RelView[]; date: string };
/** A dated thing on a screen, in date order: a story card, or a mark from outside the AIOS. */
export type Entry = { date: string; dateLabel: string } & ({ kind: "card"; card: CardView } | { kind: "mark"; id: string; text: string }
  | { kind: "shipment"; n: number; title: string; value: string; versions: string[]; url: string; card?: CardView });
/** One screen of the walk. `stage` is the stop it belongs to on the line across the top. */
export type Panel = { id: string; stage: number } & (
  | { kind: "cover" }
  | { kind: "era"; title: string; sub: string; also?: string; entries: Entry[]; /** the card whose scene plays on the screen itself */ stageCard?: CardView }
  | { kind: "month"; label: string; title?: string; sub?: string; count: number; entries: Entry[] }
  | { kind: "here"; versions: string[]; shipment: string | null; people: string | null }
  | { kind: "ahead"; items: { n: number; title: string; value: string; url: string }[] }
);
export type Stage = { label: string; href: string };

/** "17 Nov", or "28 Feb 2026" with the year. From an ISO day; no reader time zone involved. */
function day(t: Story, iso: string, year = false): string {
  if (iso === OPEN_DAY) return "…";
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${t.months.short[m - 1]}${year ? ` ${y}` : ""}`;
}

function rel(r: Rel, where: string, t: Story): RelView {
  const hit = BY_TAG.get(`${r.repo}:${r.tag}`);
  if (!hit) throw new Error(`roadmap story: ${where} cites ${r.repo} ${r.tag}, which is not in the release history (roadmap.public.json)`);
  if (hit.date !== (r.date === "open" ? OPEN_DAY : r.date)) throw new Error(`roadmap story: ${where} dates ${r.repo} ${r.tag} ${r.date}; GitHub says ${hit.date}`);
  return { label: LABEL[r.repo](r.tag), date: hit.date, day: day(t, hit.date), url: hit.url };
}

// The same money words build.py refuses in the public build, checked again on what this section renders.
const MONEY = [
  /\b(rounds?|raise[sd]?|raising|investors?|valuations?|cap[ -]tables?)\b/i, /\bSAFEs?\b/,
  /\b(rondas?|rodadas?|inversionistas?|inversor(es)?|investidore?s?|valuaci[oó]n|valuaç(ão|ões)|captaç(ão|ões))\b/i,
];
function guard(text: string, where: string) {
  if (/\bAI-\d+\b/.test(text)) throw new Error(`roadmap story: a private key in ${where}`);
  for (const rx of MONEY) if (rx.test(text)) throw new Error(`roadmap story: a money word in ${where}: ${text}`);
}

/** The one stretch whose cards come before any release, so they carry a day instead of one. */
const BEFORE_RELEASES = "era-0";
const FIRST_RELEASE = RELEASES.map((r) => r.date).sort()[0];

function card(c: Card, t: Story, era?: string): CardView {
  guard([c.title, c.line, c.body, c.tryIt ?? "", ...(c.scene?.frames ?? []).map((f) => f.alt)].join(" "), `card ${c.id}`);
  const rels = (c.rel ?? []).map((r) => rel(r, `card ${c.id}`, t));
  if (era === BEFORE_RELEASES) {
    if (rels.length || !c.on) throw new Error(`roadmap story: card ${c.id} is before the first release: it needs a day and cites none`);
    if (c.on !== "today" && c.on >= FIRST_RELEASE) throw new Error(`roadmap story: card ${c.id} is dated ${c.on}, not before the first release (${FIRST_RELEASE})`);
  } else if (!rels.length || c.on) throw new Error(`roadmap story: card ${c.id} must cite a release`);
  return { id: c.id, title: c.title, line: c.line, body: c.body, tryIt: c.tryIt, scene: SCENE_OF[c.id] ? undefined : c.scene, live: SCENE_OF[c.id], rels, date: c.on ?? rels.map((r) => r.date).sort()[0] };
}

/** The public board with only this shipment's items, from every repository. A milestone's own page shows one repository. */
function shipmentUrl(n: number): string {
  const s = SHIPMENTS.find((x) => x.n === n)!;
  return `https://github.com/orgs/The-AIOS/projects/1?filterQuery=${encodeURIComponent(`milestone:"Shipment ${String(n).padStart(2, "0")} · ${s.title}"`)}`;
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

export function buildRoad(locale: Locale): { panels: Panel[]; stages: Stage[] } {
  const t = STORIES[locale];
  guard([...Object.values(t.page), ...Object.values(t.here), ...Object.values(t.ahead), t.shipmentsEra.title, t.shipmentsEra.sub].join(" "), "the page's own words");
  guard(JSON.stringify(SCENE_WORDS[locale]), "the live scenes");
  const month = (iso: string) => t.months.title.replace("{month}", t.months.long[Number(iso.slice(5, 7)) - 1]).replace("{year}", iso.slice(0, 4));
  // The shipments' words are the data's. A translation stands only while the English it was made from does.
  const shipments = SHIPMENTS.map((s) => {
    const title = s.title, value = s.value ?? "", tr = t.shipments?.[s.n];
    if (!t.shipments) return { ...s, title, value };
    if (!tr || tr.en.title !== title || tr.en.value !== value) throw new Error(`roadmap story: Shipment ${s.n} has no up-to-date words in "${locale}": the data now says "${title}: ${value}"`);
    return { ...s, title: tr.title, value: tr.value };
  });
  const panels: Panel[] = [{ kind: "cover", id: "start", stage: -1 }];
  const stages: Stage[] = [];

  const marks = t.marks.map((m) => {
    guard(m.text, m.id);
    return { kind: "mark" as const, id: m.id, text: m.text, date: m.date, dateLabel: "" };
  });
  // "today" sorts after every date.
  const byDate = (x: Entry, y: Entry) => x.date.localeCompare(y.date);
  /** The marks go on the screen of the month they happened in. */
  const take = (has: (month: string) => boolean) => marks.filter((m) => has(m.date.slice(0, 7)));

  const shipped = shipments.filter((s) => s.status === "shipped" && s.shipped_on)
    .sort((x, y) => x.shipped_on!.localeCompare(y.shipped_on!) || x.n - y.n);
  const ahead = shipments.filter((s) => s.status !== "shipped");
  const monthOf = (s: Shipment) => s.shipped_on!.slice(0, 7);

  for (const era of t.eras) {
    guard([era.title, era.sub, era.also ?? ""].join(" "), era.id);
    const cards: Entry[] = era.cards.map((c) => card(c, t, era.id)).map((c) => ({ kind: "card", card: c, date: c.date, dateLabel: "" }));
    const months = new Set(cards.map((c) => c.date.slice(0, 7)));
    const stageCard = cards.flatMap((e) => (e.kind === "card" && e.card.id === ON_STAGE[era.id] ? [e.card] : []))[0];
    if (ON_STAGE[era.id] && !stageCard?.live) throw new Error(`roadmap story: ${era.id} has no card with a live scene called ${ON_STAGE[era.id]}`);
    stages.push({ label: era.months, href: `#${era.id}` });
    panels.push({
      kind: "era", id: era.id, stage: stages.length - 1, title: era.title, sub: era.sub, also: era.also, stageCard,
      entries: [...cards, ...take((m) => months.has(m))].sort(byDate),
    });
  }

  // The shipped stretch grows by several a month: one screen per month, the first with the stretch's title.
  const months = [...new Set(shipped.map(monthOf))];
  stages.push({ label: t.shipmentsEra.months, href: `#month-${months[0]}` });
  months.forEach((mo, i) => {
    const own = shipped.filter((s) => monthOf(s) === mo);
    const entries: Entry[] = own.map((s) => {
      guard(`${s.title} ${s.value ?? ""}`, `Shipment ${s.n}`);
      const sc = t.shipmentCards[s.n];
      return {
        kind: "shipment", n: s.n, title: s.title, value: s.value ?? "", versions: shipmentVersions(s), url: shipmentUrl(s.n),
        ...(sc ? { card: card(sc, t) } : {}), date: s.shipped_on!, dateLabel: "",
      };
    });
    const placed = panels.some((p) => p.kind === "era" && p.entries.some((e) => e.kind === "mark" && e.date.slice(0, 7) === mo));
    panels.push({
      kind: "month", id: `month-${mo}`, stage: stages.length - 1, label: month(mo), count: own.length,
      ...(i === 0 ? { title: t.shipmentsEra.title, sub: t.shipmentsEra.sub } : {}),
      entries: [...entries, ...(placed ? [] : take((m) => m === mo))].sort(byDate),
    });
  });

  const last = shipped.at(-1);
  stages.push({ label: t.here.eyebrow, href: "#here" });
  panels.push({
    kind: "here", id: "here", stage: stages.length - 1, versions: newest(),
    shipment: last ? `${t.ui.shipment} ${String(last.n).padStart(2, "0")} · ${last.title} · ${t.ui.shipped} ${day(t, last.shipped_on!, true)}` : null,
    people: CONTRIBUTORS > 0 ? t.people.replace("{n}", String(CONTRIBUTORS)) : null,
  });
  for (const s of ahead) guard(`${s.title} ${s.value ?? ""}`, `Shipment ${s.n}`);
  stages.push({ label: t.ahead.eyebrow, href: "#ahead" });
  panels.push({
    kind: "ahead", id: "ahead", stage: stages.length - 1,
    items: ahead.map((s) => ({ n: s.n, title: s.title, value: s.value ?? "", url: shipmentUrl(s.n) })),
  });

  // Dates read "17 Nov", with the year on the first one and wherever the year changes.
  const entries = panels.flatMap((p) => ("entries" in p ? p.entries : []));
  let year = "";
  for (const e of entries) {
    if (e.date === "today") { e.dateLabel = t.ui.today; continue; }
    const y = e.date.slice(0, 4);
    e.dateLabel = day(t, e.date, y !== year);
    year = y;
  }
  const lost = marks.filter((m) => !entries.some((e) => e.kind === "mark" && e.id === m.id));
  if (lost.length) throw new Error(`roadmap story: no screen for ${lost.map((m) => m.id).join(", ")}`);
  return { panels, stages };
}
