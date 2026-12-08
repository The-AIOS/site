"use client";

/* The landing's download: one button that knows the machine.
 *
 * Desktop: the installer for this OS from src/downloads.ts (a Mac file when the OS can't be told,
 * with Windows and Linux offered beside it). Windows gets the unsigned-build note, as everywhere.
 * Phone: there is nothing to install, so the button copies the site's address and says to open it
 * on a computer. Whether this is a phone is decided before paint by the inline script in
 * HillLanding (html.hill-phone), so the label never flashes from one to the other. */

import { useEffect, useState } from "react";
import { ARTIFACTS, detectPlatform, type Platform } from "@/downloads";
import { SoonModal } from "@/components/DownloadCTA";
import { CONTENT } from "@/content";
import { FINE, PHONE } from "@/data/hill";

const DL = CONTENT.en.downloads;

const isPhone = () => document.documentElement.classList.contains("hill-phone");

function copyLink(e: React.MouseEvent<HTMLAnchorElement>, setCopied: (v: boolean) => void) {
  if (!isPhone()) return;
  e.preventDefault();
  const done = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(PHONE.url).then(done, done);
  else done();
}

function usePlatform(): Platform | null {
  const [p, setP] = useState<Platform | null>(null);
  useEffect(() => {
    setP(detectPlatform({ userAgent: navigator.userAgent, platform: navigator.platform, maxTouchPoints: navigator.maxTouchPoints }));
  }, []);
  return p;
}

/** The button alone: the hero, the closing block and the phone bar all use it. */
export function GetAppButton({ label, className = "" }: { label: string; className?: string }) {
  const p = usePlatform();
  const [copied, setCopied] = useState(false);
  const href = p === "windows" ? ARTIFACTS.windows.href : p === "linux" ? ARTIFACTS.linux.href : ARTIFACTS.mac.href;
  return (
    <a className={`h-btn${copied ? " copied" : ""} ${className}`} data-get href={href} onClick={(e) => copyLink(e, setCopied)}>
      <span className="h-ok" aria-hidden="true">✓</span>
      <span className="h-t-desk">{label}</span>
      <span className="h-t-phone">{PHONE.copy}</span>
      <span className="h-sr" aria-live="polite">{copied ? "Link copied" : ""}</span>
    </a>
  );
}

/** The full block: button, the phone line, the other platforms or the Windows note, the five lines. */
export function GetApp({ label }: { label: string }) {
  const p = usePlatform();
  const [open, setOpen] = useState(false);
  return (
    <div className="h-cta" data-cta>
      <GetAppButton label={label} />
      <p className="h-phone-line">{PHONE.line}</p>
      {p === "unknown" && (
        <p className="h-alt">
          <a href={ARTIFACTS.windows.href}>Windows</a> · <a href={ARTIFACTS.linux.href}>Linux</a>
        </p>
      )}
      {p === "windows" && (
        <p className="h-alt">
          <button type="button" className="h-note" onClick={() => setOpen(true)}>{DL.unsignedHint}</button>
        </p>
      )}
      {open && <SoonModal copy={DL} onClose={() => setOpen(false)} />}
      <ul className="h-fine">
        {FINE.map((l) => <li key={l}>{l}</li>)}
      </ul>
    </div>
  );
}

/** Phone only: a thin bar with the button from the first screen; it steps aside while a full
 *  download block is on screen. */
export function PhoneBar({ label }: { label: string }) {
  const [away, setAway] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setAway(seen.size > 0);
    }, { threshold: 0.6 });
    document.querySelectorAll(".h-again [data-cta] .h-btn").forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);
  return (
    <div className={`h-bar${away ? " away" : ""}`} aria-label="Download">
      <p>{PHONE.line}</p>
      <GetAppButton label={label} />
    </div>
  );
}
