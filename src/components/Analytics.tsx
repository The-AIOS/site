/* Analytics — privacy-respecting GA4 + Vercel Web Analytics.
 *
 * GA4 is configured with:
 *   - anonymize_ip: true
 *   - allow_google_signals: false      (no cross-device / demographics from Google ads)
 *   - allow_ad_personalization_signals: false
 *
 * In the EU, Iceland, Liechtenstein, Norway and the UK, and when the country isn't
 * known, GA4 loads only after the visitor accepts (CookieBox). Elsewhere it loads
 * as soon as /region.json says so. An answer, once given, decides everywhere.
 * The Measurement ID is public, not a secret.
 *
 * Vercel Web Analytics is first-party and sets no cookie, so it always loads.
 *
 * Configure the Measurement ID via NEXT_PUBLIC_GA_MEASUREMENT_ID env var
 * (set in Vercel project settings for production). Falls back to the literal
 * for the-aios.com so the build works without env config.
 */

"use client";

import Script from "next/script";
import { Suspense, useCallback, useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import type { Locale } from "@/messages";
import { CookieBox } from "./CookieBox";
import {
  CHOICE_KEY, GA_ID, OPEN_EVENT, deleteAnalyticsCookies, mayLoadWithoutAsking, readChoice, saveChoice, type Choice,
} from "./cookieChoice";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Track an SPA route change as a GA4 page_view.
 *  Next.js App Router doesn't fire pageview on client-side navigation by default. */
function PageTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return;
    const query = searchParams?.toString();
    const url = pathname + (query ? `?${query}` : "");
    window.gtag("config", GA_ID, { page_path: url });
  }, [pathname, searchParams]);

  return null;
}

/** Google's own switch: while true, a loaded gtag.js sends nothing and sets no cookie. */
function pauseGoogle(paused: boolean) {
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = paused;
}

export function Analytics({ locale }: { locale: Locale }) {
  const [google, setGoogle] = useState(false);
  const [box, setBox] = useState<"closed" | "first-visit" | "from-footer">("closed");

  const apply = useCallback((choice: Choice) => {
    pauseGoogle(choice === "no");
    if (choice === "yes") setGoogle(true);
    else deleteAnalyticsCookies();
    setBox("closed");
  }, []);

  useEffect(() => {
    const open = () => setBox("from-footer");
    window.addEventListener(OPEN_EVENT, open);
    /* An answer in one tab holds in the others: the browser tells them here. */
    const follow = (e: StorageEvent) => {
      const answered = e.key === CHOICE_KEY && readChoice();
      if (answered) apply(answered);
    };
    window.addEventListener("storage", follow);
    let left = false;
    const choice = readChoice();
    if (choice === "yes") setGoogle(true);
    if (!choice) {
      mayLoadWithoutAsking().then((ok) => {
        /* The visitor may have answered from the footer while we waited. */
        if (left || readChoice()) return;
        if (ok) {
          setGoogle(true);
          return;
        }
        /* No answer counts as no, also for the cookies of an earlier visit. */
        deleteAnalyticsCookies();
        setBox((now) => (now === "closed" ? "first-visit" : now));
      });
    }
    return () => {
      left = true;
      window.removeEventListener(OPEN_EVENT, open);
      window.removeEventListener("storage", follow);
    };
  }, [apply]);

  const close = useCallback(() => setBox("closed"), []);

  function answer(choice: Choice) {
    saveChoice(choice);
    apply(choice);
  }

  return (
    <>
      <div aria-live="polite">
        {box !== "closed" && (
          <CookieBox locale={locale} focus={box === "from-footer"} onChoice={answer} onClose={close} />
        )}
      </div>

      {google && <GoogleAnalytics />}

      {/* Vercel Web Analytics — first-party, privacy-preserving, complementary to GA4. */}
      <VercelAnalytics />
    </>
  );
}

function GoogleAnalytics() {
  return (
    <>
      {/* GA4 — gtag.js loaded after first interactive paint so it never blocks LCP. */}
      <Script
        id="ga-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}', {
            anonymize_ip: true,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
          });
        `}
      </Script>

      {/* SPA route-change tracker (Suspense required for useSearchParams under static export). */}
      <Suspense fallback={null}>
        <PageTracker />
      </Suspense>
    </>
  );
}

/** Fire a GA4 custom event. Safe to call before gtag loads (no-op).
 *  Use this for outbound CTAs, conversions, and any "intent" actions worth measuring. */
export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params ?? {});
}

/** Infer current locale from URL pathname (`/`, `/es/...`, `/pt/...`).
 *  Useful for stamping GA events with the locale dimension without prop-drilling. */
export function inferLocaleFromPath(): "en" | "es" | "pt" {
  if (typeof window === "undefined") return "en";
  const path = window.location.pathname;
  if (path.startsWith("/es")) return "es";
  if (path.startsWith("/pt")) return "pt";
  return "en";
}
