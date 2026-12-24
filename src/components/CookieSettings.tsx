"use client";

import type { Locale } from "@/messages";
import { COOKIE_COPY, OPEN_EVENT } from "./cookieChoice";

/** The footer control that opens the cookie box again. Every page that loads Google Analytics needs one. */
export function CookieSettings({ locale }: { locale: Locale }) {
  return (
    <button type="button" className="footer-link cookie-settings" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {COOKIE_COPY[locale].settings}
    </button>
  );
}
