"use client";

/* The download, in two places.
 *
 * On the landing every Get the app is a plain link to /download (in the page's language).
 * The machine is worked out on /download (DownloadButton): the installer for this OS from
 * src/downloads.ts, the site's one download module. Phones have nothing to install: the button opens
 * the phone's own share sheet with the page's address so the visitor can send it to themselves, or
 * copies it where there is no share sheet. Nothing is sent by us. Whether this is a phone is decided
 * before paint by the inline script (html.hill-phone), so the label never flashes. Every string is
 * production's (content.ts), except the phone path's four controls (PHONE_UI). */

import { useEffect, useState } from "react";
import { ARTIFACTS, detectPlatform, type Platform } from "@/downloads";
import { SoonModal } from "@/components/DownloadCTA";
import { CONTENT } from "@/content";
import { DOWNLOAD_PATHS, type Locale } from "@/messages";
import { PHONE_UI } from "@/data/hill";

/** The landing's button, with whatever belongs under it. */
export function GetApp({ locale, label, children }: { locale: Locale; label?: string; children?: React.ReactNode }) {
  return (
    <div className="h-cta" data-cta>
      <a className="h-btn" href={DOWNLOAD_PATHS[locale]}>{label ?? CONTENT[locale].getApp}</a>
      {children}
    </div>
  );
}

/** Phone only: a thin bar with Get the app from the first screen. It steps aside while the closing
 *  download block is on screen. */
export function PhoneBar({ locale }: { locale: Locale }) {
  const [away, setAway] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    /* away while the hero's two doors or the setup screen's Get the app show above the bar, so the page's own
       buttons and the bar's are never on screen together (walk § 6.4, rules 6 and 8) */
    const shown = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? shown.add(e.target) : shown.delete(e.target)));
      setAway(shown.size > 0);
    }, { threshold: 0, rootMargin: "0px 0px -72px 0px" });
    document.querySelectorAll(".ld-hero [data-cta] a, .ld-setup [data-cta] .h-btn").forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);
  return (
    <div className={`h-bar${away ? " away" : ""}`}>
      <a className="h-btn" href={DOWNLOAD_PATHS[locale]}>{CONTENT[locale].getApp}</a>
    </div>
  );
}

function usePlatform() {
  const [p, setP] = useState<Platform | null>(null);
  useEffect(() => {
    setP(detectPlatform({ userAgent: navigator.userAgent, platform: navigator.platform, maxTouchPoints: navigator.maxTouchPoints }));
  }, []);
  return p;
}

/** For a Windows visitor only: production's note and its modal, as on main. */
export function WindowsHint({ locale }: { locale: Locale }) {
  const p = usePlatform();
  const [open, setOpen] = useState(false);
  if (p !== "windows") return null;
  const dl = CONTENT[locale].downloads;
  return (
    <>
      <p className="d-other">
        <button type="button" className="h-note" onClick={() => setOpen(true)}>{dl.windowsHint}</button>
      </p>
      {open && <SoonModal copy={dl} onClose={() => setOpen(false)} />}
    </>
  );
}

const MACHINES = ["mac", "windows", "linux"] as const;

/** /download's button: this machine's installer, one click, no auto-start. */
export function DownloadButton({ locale }: { locale: Locale }) {
  const dl = CONTENT[locale].downloads;
  const ui = PHONE_UI[locale];
  const p = usePlatform();
  const [copied, setCopied] = useState(false);
  /* null until hydrated: both sets render and CSS (html.hill-phone) shows one; after that only one is in the page. */
  const [phone, setPhone] = useState<boolean | null>(null);
  useEffect(() => { setPhone(document.documentElement.classList.contains("hill-phone")); }, []);
  const desk = phone !== true, mob = phone !== false;
  /* Before hydration, and on a machine we cannot tell, the Mac door: the most common one. */
  const mine = p && p !== "unknown" ? p : "mac";
  const others = MACHINES.filter((m) => m !== mine);

  const share = async () => {
    const url = `${location.origin}${DOWNLOAD_PATHS[locale]}`;
    const nav = navigator as Navigator & { share?: (d: { url: string; title?: string }) => Promise<void> };
    if (nav.share) {
      try { await nav.share({ url }); return; } catch { /* dismissed: nothing to do */ return; }
    }
    const done = () => { setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(done, done); else done();
  };

  return (
    <div className="d-get">
      {/* The desktop button is server-rendered, so it works without scripts. */}
      {desk && <a className="h-btn d-desk" href={ARTIFACTS[mine].href}>{dl.action} {dl[mine]}</a>}
      {desk && <p className="d-file d-desk">{ARTIFACTS[mine].file}</p>}
      {mob && (
        <button type="button" className="h-btn d-phone" onClick={share}>
          {copied && <span aria-hidden="true">✓ </span>}
          {/* html.hill-share is set before paint where the phone has a share sheet */}
          <span className="d-send">{ui.send}</span>
          <span className="d-copy">{ui.copy}</span>
        </button>
      )}
      {mob && <span className="h-sr" aria-live="polite">{copied ? ui.copied : ""}</span>}
      {mob && <p className="d-phone d-phone-line">{ui.line}</p>}
      {desk && (
        <p className="d-other d-desk">
          {others.map((m, i) => <span key={m}>{i > 0 && " · "}<a href={ARTIFACTS[m].href}>{dl[m]}</a></span>)}
        </p>
      )}
      {desk && <WindowsHint locale={locale} />}
    </div>
  );
}
