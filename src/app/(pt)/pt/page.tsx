/* The landing in pt: the ant hill's design with production's own narrative (Shipment 05).
 * The long page is at /pt/tour. */
import type { Metadata } from "next";
import { HillLanding } from "@/components/hill/HillLanding";
import { CONTENT } from "@/content";

const { title: TITLE, description: DESCRIPTION } = CONTENT.pt.meta;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.the-aios.com/pt",
    languages: {
      en: "https://www.the-aios.com/",
      es: "https://www.the-aios.com/es",
      "pt-BR": "https://www.the-aios.com/pt",
      "x-default": "https://www.the-aios.com/",
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "https://www.the-aios.com/pt",
    locale: "pt_BR",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The AIOS — the AI Operating System" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.jpg"] },
};

export default function Page() {
  return <HillLanding locale="pt" />;
}
