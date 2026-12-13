/* /download (/es/download, /pt/download): where every Get the app goes (the maintainer, 8 Dec:
 * "yes to the download page in site"). A page of ours instead of GitHub's file list: the button for
 * this machine, the App's four buttons, what holds before you connect anything, the other ways to run
 * it, and on a phone a way to send the page to yourself. Nothing is sent by us. Since Shipment 05
 * every line is production's (content.ts and the App's own button names), so the page exists in
 * EN, ES and PT; the slot each fills is marketing's mapping § 3. /install stays as it is. */

import "./hill.css";
import { SiteHeader } from "@/components/SiteHeader";
import { OtherWays } from "@/components/SetupDoors";
import { V as APP_STEPS } from "@/data/app-steps";
import { WhyGit, CommunityLine } from "@/components/LandingBlocks";
import { GitHubLink } from "@/components/GitHubLink";
import { COPY as SECURITY, BRIEF } from "@/components/security/SecuritySection";
import { SETUP_LINE } from "@/components/HomePage";
import { CONTENT } from "@/content";
import { DOWNLOAD_PATHS, type Locale } from "@/messages";
import { SETUP_SHOT } from "@/data/hill";
import { DownloadButton } from "./GetApp";
import { HillFooter } from "./HillFooter";
import { EARLY } from "./early";

const REPO = "https://github.com/The-AIOS/aios";

function HL({ h }: { h: [string, string, string] }) {
  return <>{h[0]}<span className="h-accent">{h[1]}</span>{h[2]}</>;
}

export function DownloadPage({ locale }: { locale: Locale }) {
  const c = CONTENT[locale], sec = SECURITY[locale];
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: EARLY }} />
      <SiteHeader locale={locale} paths={DOWNLOAD_PATHS} />
      <main className="hill d-page">
        <div className="d-in">
          <section className="d-top" aria-labelledby="d-h">
            <div className="d-words">
              <p className="h-lbl">{c.setup.eyebrow}</p>
              <h1 id="d-h"><HL h={c.setup.h} /></h1>
              <p className="h-sub">{c.setup.intro}</p>
              <DownloadButton locale={locale} />
            </div>
            <figure className="h-win now d-shot">
              <img src={SETUP_SHOT.src} width={SETUP_SHOT.w} height={SETUP_SHOT.h} alt={SETUP_SHOT.alt} fetchPriority="high" decoding="async" />
            </figure>
          </section>

          <section className="d-steps" aria-labelledby="d-steps-h">
            <h2 id="d-steps-h">{c.setup.front.q}</h2>
            <ol>
              {APP_STEPS[locale].steps.map((s, i) => (
                <li key={s}><span className="d-n" aria-hidden="true">{i + 1}</span><strong>{s}</strong></li>
              ))}
            </ol>
            <ul className="d-cards">
              {c.getStarted.steps.map((s) => (
                <li key={s.t}><span className="d-e">{s.e}</span><strong>{s.t}</strong><span>{s.b}</span></li>
              ))}
            </ul>
            <p className="d-after">{c.setup.learnable}</p>
          </section>

          <section className="d-safe" aria-labelledby="d-safe-h">
            <p className="h-lbl">{c.safe.eyebrow}</p>
            <h2 id="d-safe-h"><HL h={c.safe.h} /></h2>
            <p className="d-lede">{c.safe.lede}</p>
            <ul>
              {c.safe.facts.map((x) => <li key={x.t}>{x.t}</li>)}
              <li>{c.safe.honest.pre.trim()}</li>
            </ul>
            <WhyGit c={c.whyGit} />
            <p className="h-links">
              {sec.editions.map((e) => (
                <a key={e.lang} href={BRIEF[e.lang].html} hrefLang={e.lang}>{e.lang === "es" ? "Guía de seguridad" : "Security brief"} · {e.label}</a>
              ))}
              <GitHubLink href={`${REPO}/blob/main/SECURITY.md`} surface="download-security">{c.safe.honest.link}</GitHubLink>
            </p>
          </section>

          <section className="d-others" aria-label={c.setup.otherLabel}>
            <OtherWays setup={c.setup} getStarted={c.getStarted} line={SETUP_LINE} />
            <CommunityLine c={c.community} />
          </section>
        </div>
      </main>
      <HillFooter locale={locale} />
    </>
  );
}
