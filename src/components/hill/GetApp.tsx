"use client";

/* The download, in two places.
 *
 * On the landing every Get the app is a plain link to /download, with the five lines under it.
 * The machine is worked out on /download (DownloadButton): the installer for this OS from
 * src/downloads.ts, the site's one download module, so #43's universal Mac file arrives here with no
 * change. Phones have nothing to install: the button opens the phone's own share sheet with the
 * page's address so the visitor can send it to themselves, or copies it where there is no share
 * sheet. Nothing is sent by us. Whether this is a phone is decided before paint by the inline script
 * (html.hill-phone), so the label never flashes. */

import { useEffect, useState } from "react";
import { ARTIFACTS, detectPlatform, type Platform } from "@/downloads";
import { SoonModal } from "@/components/DownloadCTA";
import { CONTENT } from "@/content";
import { COPY, DOWNLOAD, FINE } from "@/data/hill";

const DL = CONTENT.en.downloads;
/* /download's own words for the Windows note (marketing, 8 Dec); content.ts's stay with /tour. */
const WIN = { ...DL, unsignedHint: DOWNLOAD.windows.hint, soonTitle: DOWNLOAD.windows.title, soonBody: DOWNLOAD.windows.body, soonClose: DOWNLOAD.windows.close };

export function Fine() {
  return (
    <ul className="h-fine">
      {FINE.map((l) => <li key={l}>{l}</li>)}
    </ul>
  );
}

/** The landing's button and its five lines. */
export function GetApp({ children }: { children?: React.ReactNode }) {
  return (
    <div className="h-cta" data-cta>
      <a className="h-btn" href="/download">{COPY.getApp}</a>
      <Fine />
      {children}
    </div>
  );
}

/** Phone only: a thin bar with Get the app from the first screen. It steps aside while the closing
 *  download block is on screen. */
export function PhoneBar() {
  const [away, setAway] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => setAway(e.isIntersecting)), { threshold: 0.6 });
    document.querySelectorAll(".h-again [data-cta] .h-btn").forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);
  return (
    <div className={`h-bar${away ? " away" : ""}`}>
      <a className="h-btn" href="/download">{COPY.getApp}</a>
    </div>
  );
}

const DOOR: Record<Exclude<Platform, "unknown">, { label: string; file: string; href: string }> = {
  mac: { label: DOWNLOAD.btn.mac, file: ARTIFACTS.mac.file, href: ARTIFACTS.mac.href },
  windows: { label: DOWNLOAD.btn.windows, file: ARTIFACTS.windows.file, href: ARTIFACTS.windows.href },
  linux: { label: DOWNLOAD.btn.linux, file: ARTIFACTS.linux.file, href: ARTIFACTS.linux.href },
};

/** /download's button: this machine's installer, one click, no auto-start. */
export function DownloadButton() {
  const [p, setP] = useState<Platform | null>(null);
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  /* null until hydrated: both sets render and CSS (html.hill-phone) shows one; after that only one is in the page. */
  const [phone, setPhone] = useState<boolean | null>(null);
  useEffect(() => {
    setPhone(document.documentElement.classList.contains("hill-phone"));
    setP(detectPlatform({ userAgent: navigator.userAgent, platform: navigator.platform, maxTouchPoints: navigator.maxTouchPoints }));
  }, []);
  const desk = phone !== true, mob = phone !== false;
  /* Before hydration, and on a machine we cannot tell, the Mac door: the most common one. */
  const door = DOOR[p && p !== "unknown" ? p : "mac"];

  const share = async () => {
    const url = `${location.origin}/download`;
    const nav = navigator as Navigator & { share?: (d: { url: string; title?: string }) => Promise<void> };
    if (nav.share) {
      try { await nav.share({ url, title: DOWNLOAD.h }); return; } catch { /* dismissed: nothing to do */ return; }
    }
    const done = () => { setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(done, done); else done();
  };

  return (
    <div className="d-get">
      {/* The desktop button is server-rendered, so it works without scripts. */}
      {desk && <a className="h-btn d-desk" href={door.href}>{door.label}</a>}
      {desk && <p className="d-file d-desk">{door.file}</p>}
      {mob && (
        <button type="button" className="h-btn d-phone" onClick={share}>
          {copied && <span aria-hidden="true">✓ </span>}
          {/* html.hill-share is set before paint where the phone has a share sheet */}
          <span className="d-send">{DOWNLOAD.phone.send}</span>
          <span className="d-copy">{DOWNLOAD.phone.copy}</span>
        </button>
      )}
      {mob && <span className="h-sr" aria-live="polite">{copied ? DOWNLOAD.phone.copied : ""}</span>}
      {mob && <p className="d-phone d-phone-line">{DOWNLOAD.phone.line}</p>}
      {desk && (
        <p className="d-other d-desk">
          {DOWNLOAD.other}{" "}
          <a href={ARTIFACTS.mac.href}>Mac</a> · <a href={ARTIFACTS.windows.href}>Windows</a> · <a href={ARTIFACTS.linux.href}>Linux</a>
        </p>
      )}
      {desk && p === "windows" && (
        <p className="d-other d-desk">
          <button type="button" className="h-note" onClick={() => setOpen(true)}>{WIN.unsignedHint}</button>
        </p>
      )}
      {open && <SoonModal copy={WIN} onClose={() => setOpen(false)} />}
    </div>
  );
}
