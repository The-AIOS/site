import type { Metadata } from "next";
import RoadmapWalk from "./RoadmapWalk";
import { buildRoad } from "@/data/roadmap";
import { SCENE_WORDS } from "@/data/roadmap-scenes";
import { STORIES } from "@/data/roadmap-story";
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
    // A page's own share details replace the site's, picture included, so they are written whole.
    openGraph: { title, description, url, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The AIOS" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  };
}

export function RoadmapPage({ locale }: { locale: Locale }) {
  const { page, here, ahead, accent, ui } = STORIES[locale];
  return <RoadmapWalk locale={locale} paths={PATHS} words={{ page, here, ahead, accent, ui, scenes: SCENE_WORDS[locale] }} {...buildRoad(locale)} />;
}
