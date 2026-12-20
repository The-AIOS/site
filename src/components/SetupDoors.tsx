"use client";

/* One front door, then the other ways in (#25).
 *
 *   The front door: the AIOS App, full width, with the App's own four setup steps (labels from
 *   the App's onboarding, aios-app renderer i18n `onboarding.step.*`) and the three downloads.
 *   Other ways to run it: one row under a single label, two quieter cards with no picture.
 *   Glass, for people whose day is in an editor, and the one line, for people who already use
 *   Claude Code. Glass needs the AIOS set up first, so its card says the one line installs it.
 *
 * Each card names the version it gets you, from RELEASED (downloads.ts): one constant, bumped
 * on release day. The accent stays on the front door's edge and its one primary button. */

import { useState } from "react";
import type { Locale } from "@/messages";
import type { Content } from "@/content";
import { ARTIFACTS, RELEASED } from "@/downloads";
import { INSTALL_PATHS } from "@/data/install";

const GUIDE: Record<Locale, string> = {
  en: "The install guide, step by step →",
  es: "La guía de instalación, paso a paso →",
  pt: "O guia de instalação, passo a passo →",
};
import type { DownloadCopy } from "./DownloadCTA";
import { GitHubLink } from "./GitHubLink";

const REPO = "https://github.com/The-AIOS/aios";
const GLASS_OPEN_VSX = "https://open-vsx.org/extension/the-aios/aios-glass";

const V: Record<Locale, { steps: string[]; stepOf: string }> = {
  en: { steps: ["Install what I need", "Log in to Claude", "Log in to GitHub", "Set up my AIOS"], stepOf: "Step 4 of 4" },
  es: { steps: ["Instalar lo que necesito", "Inicia sesión en Claude", "Inicia sesión en GitHub", "Configurar mi AIOS"], stepOf: "Paso 4 de 4" },
  pt: { steps: ["Instalar o que preciso", "Entrar no Claude", "Entrar no GitHub", "Configurar meu AIOS"], stepOf: "Passo 4 de 4" },
};

function Check() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2.5 6.2l2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Dots() {
  return <span className="dw-dots" aria-hidden="true"><i /><i /><i /></span>;
}

function AppPicture({ v }: { v: (typeof V)[Locale] }) {
  return (
    <div className="dw dw-app" aria-hidden="true">
      <div className="dw-bar"><Dots /><span className="dw-title">The AIOS</span></div>
      <div className="dw-body">
        <ol className="dw-steps">
          {v.steps.map((s, i) => (
            <li key={s} className={i < 3 ? "done" : "active"}>
              <span className="dw-step-mark">{i < 3 ? <Check /> : i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <div className="dw-progress"><span /></div>
        <p className="dw-dim dw-small">{v.stepOf}</p>
      </div>
    </div>
  );
}

function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* No confirmation means it genuinely did not copy. */
    }
  }
  return (
    <button type="button" className="btn-secondary door-btn" onClick={copy} aria-live="polite">
      {copied ? done : label}
    </button>
  );
}

export function SetupDoors({
  locale, setup, getStarted, line, downloads,
}: {
  locale: Locale;
  setup: Content["setup"];
  getStarted: Content["getStarted"];
  line: string;
  downloads: DownloadCopy;
}) {
  const v = V[locale];
  const { front, others } = setup;
  return (
    <>
      <div className="door door-recommended front-door">
        <div className="door-stage"><AppPicture v={v} /></div>
        <div className="front-door-main">
          <div className="door-text">
            <span className="tag-pill door-pill">{front.pill}</span>
            <h3 className="path-q">{front.q}</h3>
            <p className="door-version">AIOS App {RELEASED.app}</p>
            <p className="door-b">{front.b}</p>
            {/* The install guide, the one front door for installing (site#27). ES/PT labels: aios-marketing signs. */}
            <p className="door-guide"><a href={INSTALL_PATHS[locale]}>{GUIDE[locale]}</a></p>
          </div>
          <div className="door-actions">
            <a href={ARTIFACTS.mac.href} className="btn-primary door-btn">{downloads.mac}</a>
            <a href={ARTIFACTS.windows.href} className="btn-secondary door-btn">{downloads.windows}</a>
            <a href={ARTIFACTS.linux.href} className="btn-secondary door-btn">{downloads.linux}</a>
          </div>
        </div>
      </div>

      <div id="other-ways" className="other-ways">
        <div className="path-fork">
          <span aria-hidden="true" />
          <h3 className="path-fork-label">{setup.otherLabel}</h3>
          <span aria-hidden="true" />
        </div>
        <div className="doors">
          <div className="door door-quiet">
            <div className="door-text">
              <h4 className="path-q">{others.editor.q}</h4>
              <p className="door-version">AIOS Glass {RELEASED.glass}</p>
              <p className="door-b">{others.editor.b}</p>
            </div>
            <div className="door-actions">
              <a href={GLASS_OPEN_VSX} className="btn-secondary door-btn" target="_blank" rel="noopener noreferrer">{others.editor.link}</a>
            </div>
          </div>
          <div className="door door-quiet">
            <div className="door-text">
              <h4 className="path-q">{others.terminal.q}</h4>
              <p className="door-version">Framework {RELEASED.framework}</p>
              <p className="door-b">{others.terminal.b}</p>
            </div>
            <div className="door-actions">
              <code className="door-line">› {line}</code>
              <CopyButton text={line} label={others.terminal.copy} done={others.terminal.copied} />
            </div>
            <div className="door-links">
              <GitHubLink href={`${REPO}/blob/main/SETUP.md`} surface="other-ways-setup" className="repo-link-inline">{getStarted.setupBtn}</GitHubLink>
              <GitHubLink href={`${REPO}/blob/main/SETUP.md#prerequisites`} surface="other-ways-prereq" className="repo-link-inline">{getStarted.prereqBtn}</GitHubLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
