/* /pt/download: where every Get the app goes, in pt. */
import type { Metadata } from "next";
import { DownloadPage } from "@/components/hill/DownloadPage";
import { CONTENT } from "@/content";

const c = CONTENT.pt;
const TITLE = `${c.setup.h.join("")} · The AIOS`;
const DESCRIPTION = c.setup.intro;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.the-aios.com/pt/download",
    languages: {
      en: "https://www.the-aios.com/download",
      es: "https://www.the-aios.com/es/download",
      "pt-BR": "https://www.the-aios.com/pt/download",
      "x-default": "https://www.the-aios.com/download",
    },
  },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", url: "https://www.the-aios.com/pt/download", locale: "pt_BR", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The AIOS — the AI Operating System" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DownloadPage locale="pt" />;
}
