/* The road at /roadmap, /es/roadmap and /pt/roadmap: its words, one JSON file per language.
 *
 * Written from aios-marketing's copy by scripts/roadmap-story-gen.py; edit the copy, not the JSON.
 * Every card names the releases that shipped it, and src/data/roadmap.ts checks each against the
 * release history in roadmap.public.json: a missing tag or another date stops the build. The one
 * exception is the first stretch, before the first release: its cards carry a day (`on`) instead.
 * Where we are and where we're going come from the data, so the page stays true after a shipment. */

import type { Locale } from "@/messages";
import type { SceneWords } from "./roadmap-scenes";
import en from "./roadmap-story/en.json";
import es from "./roadmap-story/es.json";
import pt from "./roadmap-story/pt.json";

export type Repo = "aios" | "aios-app" | "aios-glass";
/** `date` is "open" for a release that is not out yet: previews show it, the live build refuses it. */
export type Rel = { repo: Repo; tag: string; date: string };
/** A scene: a short sequence of the App's real screens, with made-up data. A card without one opens to text. */
export type Frame = { src: string; w: number; h: number; alt: string };
export type Scene = { frames: Frame[] };
export type Card = {
  id: string; title: string; line: string; body: string; tryIt?: string; scene?: Scene;
  rel?: Rel[];
  /** Instead of `rel`, in the stretch before the first release only: an ISO day, or "today". */
  on?: string;
};
export type Era = { id: string; months: string; title: string; sub: string; also?: string; cards: Card[] };
/** The words around the cards. They go to the browser, so they are plain strings: {n}, {N} and {milestone} are filled in there. */
export type Words = {
  page: { browserTitle: string; description: string; eyebrow: string; h: string; opening: string; intro: string; footnote: string };
  here: { eyebrow: string; h: string; sub: string };
  ahead: { eyebrow: string; h: string; line: string; link: string; href: string };
  /** The coloured words of each title, by screen. */
  accent: Record<string, string>;
  ui: Record<"start" | "today" | "earlier" | "later" | "count" | "open" | "close" | "tryIt" | "copy" | "copied" | "play" | "releaseNotes"
    | "goTo" | "track" | "shipment" | "shipped" | "privacy" | "terms" | "madeUp", string> & { /** cards, shipments, card, shipment */ fold: string[] };
};
/** What the page needs in the browser: the words, and those of the live scenes. */
export type PageWords = Words & { scenes: SceneWords };
export type Story = Words & {
  eras: Era[];
  shipmentsEra: { months: string; title: string; sub: string };
  shipmentCards: Record<string, Card>;
  marks: { id: string; date: string; text: string }[];
  people: string;
  months: { long: string[]; short: string[]; title: string };
  /** The shipments' titles and values in this language, each beside the English it was translated from. */
  shipments?: Record<string, { en: { title: string; value: string }; title: string; value: string }>;
};

export const STORIES = { en, es, pt } as unknown as Record<Locale, Story>;
