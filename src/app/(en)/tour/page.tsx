/* /tour — the long landing, unchanged: every section the site had at / until the ant hill took the
 * front door (8 Dec 2026). /es and /pt still serve this same page, translated. Links in the wild to
 * /#security and the like reach it through the landing's fragment forward (HillLanding). */
import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { CONTENT } from "@/content";

const { title: TITLE, description: DESCRIPTION } = CONTENT.en.meta;

export const metadata: Metadata = {
  title: `The full tour · ${TITLE}`,
  description: DESCRIPTION,
  alternates: { canonical: "https://the-aios.com/tour" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "https://the-aios.com/tour",
    locale: "en_US",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The AIOS — the AI Operating System" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.jpg"] },
};

export default function Page() {
  return <HomePage locale="en" />;
}
