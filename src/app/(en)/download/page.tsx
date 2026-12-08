import type { Metadata } from "next";
import { DownloadPage } from "@/components/hill/DownloadPage";
import { DOWNLOAD, SHARE } from "@/data/hill";

const TITLE = `The AIOS · ${DOWNLOAD.h}`;

export const metadata: Metadata = {
  title: TITLE,
  description: SHARE,
  alternates: { canonical: "https://the-aios.com/download" },
  openGraph: { title: TITLE, description: SHARE, type: "website", url: "https://the-aios.com/download", locale: "en_US", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The AIOS" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: SHARE, images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DownloadPage />;
}
