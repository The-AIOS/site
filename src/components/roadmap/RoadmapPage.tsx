import type { Metadata } from "next";
import RoadmapWalk from "./RoadmapWalk";
import { buildRoad } from "@/data/roadmap";
import { SCENE_WORDS } from "@/data/roadmap-scenes";
import { STORIES } from "@/data/roadmap-story";
import { share } from "@/app/siteMetadata";
import type { Locale } from "@/messages";

/* /roadmap, /es/roadmap, /pt/roadmap: one page, three sets of words, built from the story and the
   public roadmap data (src/data/roadmap.ts). */

const ABS = "https://www.the-aios.com";
const PATHS: Record<Locale, string> = { en: "/roadmap", es: "/es/roadmap", pt: "/pt/roadmap" };

export function roadmapMetadata(locale: Locale): Metadata {
  const { browserTitle: title, description } = STORIES[locale].page;
  const url = ABS + PATHS[locale];
  return {
    title,
    description,
    alternates: { canonical: url, languages: { en: ABS + PATHS.en, es: ABS + PATHS.es, "pt-BR": ABS + PATHS.pt, "x-default": ABS + PATHS.en } },
    ...share({ title, description, url }),
  };
}

export function RoadmapPage({ locale }: { locale: Locale }) {
  const { page, here, ahead, accent, ui } = STORIES[locale];
  return <RoadmapWalk locale={locale} paths={PATHS} words={{ page, here, ahead, accent, ui, scenes: SCENE_WORDS[locale] }} {...buildRoad(locale)} />;
}
