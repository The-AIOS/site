import type { Metadata } from "next";
import RoadmapWalk from "@/components/roadmap/RoadmapWalk";
import { buildRoad } from "@/data/roadmap";
import { PAGE } from "@/data/roadmap-story";

const URL = "https://www.the-aios.com/roadmap";

export const metadata: Metadata = {
  title: PAGE.browserTitle,
  description: PAGE.description,
  alternates: { canonical: URL },
  openGraph: { title: PAGE.browserTitle, description: PAGE.description, url: URL },
};

/* Built once per build from the story and the public roadmap data (src/data/roadmap.ts). */
const ROAD = buildRoad();

export default function Roadmap() {
  return <RoadmapWalk panels={ROAD.panels} stages={ROAD.stages} />;
}
