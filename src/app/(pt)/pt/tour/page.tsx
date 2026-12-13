/* /pt/tour: the long page, every section the landing had until the design took the front door
 * (Shipment 05), unchanged. Links in the wild to /pt#security and the like reach it through the
 * landing's fragment forward (HillLanding). */
import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { CONTENT } from "@/content";

const { title: TITLE, description: DESCRIPTION } = CONTENT.pt.meta;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.the-aios.com/pt/tour",
    languages: {
      en: "https://www.the-aios.com/tour",
      es: "https://www.the-aios.com/es/tour",
      "pt-BR": "https://www.the-aios.com/pt/tour",
      "x-default": "https://www.the-aios.com/tour",
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "https://www.the-aios.com/pt/tour",
    locale: "pt_BR",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The AIOS — the AI Operating System" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.jpg"] },
};

export default function Page() {
  return <HomePage locale="pt" />;
}
