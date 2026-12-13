/* The landing in es: production's page made clearer (Shipment 05).
 * The long page is at /es/tour. */
import type { Metadata } from "next";
import { Landing } from "@/components/landing/Landing";
import { CONTENT } from "@/content";

const { title: TITLE, description: DESCRIPTION } = CONTENT.es.meta;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.the-aios.com/es",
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
    url: "https://www.the-aios.com/es",
    locale: "es",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The AIOS — the AI Operating System" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.jpg"] },
};

export default function Page() {
  return <Landing locale="es" />;
}
