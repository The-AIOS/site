/* The landing (/): the ant hill, chosen 8 Dec from the three concepts (#46 #47 #48).
 *
 * The story is the live landing's, told as a cross-section of a colony, top to bottom:
 *   the surface    what it is, and the download           (live: hero + define)
 *   the gallery    ten things it does for you, sideways     (live: Your AIOS; from the ledger concept)
 *   why now        doer to orchestrator                     (live: 02 Why)
 *   the trails     context                                  (live: 03 How · context)
 *   the chambers   agents at work                           (live: 03 How · the three words)
 *   deepest room   INTENT, the rules in one file            (live: 03 How · trust, 05 Security)
 *   the way out    what leaves carries a receipt            (live: the proof pair)
 *   the night      the rituals; it learns                   (live: 03 How · rhythm)
 *   the surface    proof, the download, and the way on      (live: people, 06 Setup, 08 Manual, back cover)
 * The long page it replaces lives on, unchanged, at /tour; /es and /pt keep serving it translated.
 *
 * Copy: src/data/hill.ts, each line tagged with where it was signed. Fixed points: coral, the
 * wordmark (the site header carries it), the ants. Nothing moves for its own sake; reduced motion is honoured everywhere. */

import "./hill.css";
import type { CSSProperties } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { GitHubLink } from "@/components/GitHubLink";
import { SubstackLink } from "@/components/SubstackLink";
import { Logo } from "@/components/Logo";
import { DISCORD_INVITE } from "@/components/DiscordInvite";
import { CONTENT } from "@/content";
import { COPY, SHOTS, SURFACE_PHONE_CROP } from "@/data/hill";
import { Hill } from "./Hill";
import { Gallery } from "./Gallery";
import { GetApp, PhoneBar } from "./GetApp";

const REPO = "https://github.com/The-AIOS/aios";
const ORG = "https://github.com/The-AIOS";

/* Before paint: mark that scripts run (screens may fade in) and whether this is a phone (the
   download becomes "Copy the link"), so neither flashes after hydration. */
const EARLY = `(function(){var d=document.documentElement;d.classList.add('hill-js');var u=navigator.userAgent||'',p=navigator.platform||'';if(/iPhone|iPad|iPod|Android/i.test(u)||(/Mac/i.test(p)&&navigator.maxTouchPoints>1)||(matchMedia('(pointer:coarse)').matches&&innerWidth<820))d.classList.add('hill-phone')})()`;

/* The landing used to hold every section; links in the wild still point at /#security, /#how and
   the rest. A fragment this page doesn't have is sent on to the same fragment on /tour. */
const FORWARD = `(function(){var h=location.hash;if(h.length>1){try{if(!document.getElementById(decodeURIComponent(h.slice(1))))location.replace('/tour'+h)}catch(e){}}})()`;

type Head = readonly [string, string, string];
function HL({ h }: { h: Head }) {
  return <>{h[0]}<span className="h-accent">{h[1]}</span>{h[2]}</>;
}

/** A window into the hill: a real App screen, cropped to its pane. */
function Win({ shot, eager, className = "" }: { shot: (typeof SHOTS)[keyof typeof SHOTS]; eager?: boolean; className?: string }) {
  return (
    <figure className={`h-win ${className}`}>
      <img src={shot.src} width={shot.w} height={shot.h} alt={shot.alt} {...(eager ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} decoding="async" />
    </figure>
  );
}

export function HillLanding() {
  const c = CONTENT.en;
  const crop = { "--cx": SURFACE_PHONE_CROP.cx, "--cy": SURFACE_PHONE_CROP.cy, "--cw": SURFACE_PHONE_CROP.cw, "--ch": SURFACE_PHONE_CROP.ch, "--ar": (SURFACE_PHONE_CROP.cw * 2560) / (SURFACE_PHONE_CROP.ch * 1600) } as CSSProperties;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: EARLY }} />
      <SiteHeader locale="en" />

      <div id="hill-page" className="hill">
        <Hill />
        <main>
          {/* ============ the surface ============ */}
          <section className="h-layer h-surface" data-layer="surface" aria-labelledby="h-surface">
            <div className="h-in">
              <div className="h-hero">
                <div className="h-txt">
                  <p className="h-lbl">{COPY.surface.lbl}</p>
                  <h1 id="h-surface" className="h-fit"><HL h={COPY.surface.h} /></h1>
                  <p className="h-sub">{COPY.surface.sub}</p>
                  <p className="h-sub2">{COPY.surface.sub2}</p>
                </div>
                <div className="h-chamber" data-chamber="surface">
                  <figure className="h-win crop-m now" style={crop}>
                    <img src={SHOTS.surface.src} width={SHOTS.surface.w} height={SHOTS.surface.h} alt={SHOTS.surface.alt} fetchPriority="high" decoding="async" />
                  </figure>
                </div>
                <GetApp label={COPY.surface.getApp} />
              </div>
            </div>
          </section>

          {/* ============ the gallery: ten things, sideways ============ */}
          <Gallery />

          {/* ============ why now ============ */}
          <section className="h-layer h-tl h-why" data-layer="why" aria-labelledby="h-why">
            <div className="h-in">
              <div className="h-txt">
                <p className="h-lbl">{COPY.why.lbl}</p>
                <h2 id="h-why" className="h-fit"><HL h={COPY.why.h} /></h2>
                <p className="h-sub">{COPY.why.sub}</p>
                <p className="h-sub2">{COPY.why.sub2}</p>
                <p className="h-links">
                  {COPY.why.links.map((l) => <a key={l.href} href={l.href}>{l.t} <span aria-hidden="true">→</span></a>)}
                </p>
              </div>
            </div>
          </section>

          {/* ============ the trails: context ============ */}
          <section className="h-layer h-tr h-trails" data-layer="trails" aria-labelledby="h-trails">
            <div className="h-in">
              <div className="h-txt">
                <p className="h-lbl">{COPY.trails.lbl}</p>
                <h2 id="h-trails" className="h-fit">{COPY.trails.h}</h2>
                <p className="h-sub">{COPY.trails.sub}</p>
              </div>
              <div className="h-chamber solo" data-chamber="trails"><Win shot={SHOTS.trails} /></div>
            </div>
          </section>

          {/* ============ the chambers: agents ============ */}
          <section className="h-layer h-tl h-chambers" data-layer="chambers" aria-labelledby="h-chambers">
            <div className="h-in">
              <div className="h-txt">
                <p className="h-lbl">{COPY.chambers.lbl}</p>
                <h2 id="h-chambers" className="h-fit">{COPY.chambers.h}</h2>
                <p className="h-sub">{COPY.chambers.sub}</p>
                <p className="h-sub2">{COPY.chambers.sub2}</p>
              </div>
              <div className="h-stack">
                <div className="h-chamber" data-chamber="c1"><Win shot={SHOTS.lawyer} /></div>
                <div className="h-chamber" data-chamber="c2"><Win shot={SHOTS.accountant} /></div>
                <div className="h-chamber" data-chamber="c3"><Win shot={SHOTS.writer} /></div>
              </div>
            </div>
          </section>

          {/* ============ the deepest room: INTENT ============ */}
          <section className="h-layer h-tr h-rules" data-layer="rules" aria-labelledby="h-rules">
            <div className="h-in">
              <div className="h-txt">
                <p className="h-lbl">{COPY.rules.lbl}</p>
                <h2 id="h-rules" className="h-fit">{COPY.rules.h}</h2>
                <p className="h-sub">{COPY.rules.sub}</p>
                <p className="h-sub2 h-small">{COPY.rules.sub2}</p>
                <p className="h-links"><a href={COPY.rules.link.href}>{COPY.rules.link.t}</a></p>
              </div>
              <div className="h-chamber solo" data-chamber="rules"><Win shot={SHOTS.rules} /></div>
            </div>
          </section>

          {/* ============ the way out: the receipt ============ */}
          <section className="h-layer h-tl h-wayout" data-layer="wayout" aria-labelledby="h-wayout">
            <div className="h-in">
              <div className="h-txt">
                <p className="h-lbl">{COPY.wayout.lbl}</p>
                <h2 id="h-wayout" className="h-fit">{COPY.wayout.h}</h2>
                <p className="h-sub">{COPY.wayout.sub}</p>
                <p className="h-sub2 h-small">{COPY.wayout.sub2}</p>
                <p className="h-links"><a href={COPY.wayout.link.href} target="_blank" rel="noopener noreferrer">{COPY.wayout.link.t}</a></p>
              </div>
              <div className="h-chamber solo" data-chamber="wayout">
                <Win shot={SHOTS.wayout} />
                <span className="h-chip">{COPY.wayout.chip}</span>
              </div>
            </div>
          </section>

          {/* ============ the night: the rituals ============ */}
          <section className="h-layer h-tr h-night" data-layer="night" aria-labelledby="h-night">
            <div className="h-in">
              <div className="h-txt">
                <p className="h-lbl">{COPY.night.lbl}</p>
                <h2 id="h-night" className="h-fit">{COPY.night.h}</h2>
                <p className="h-sub">{COPY.night.sub}</p>
                <p className="h-sub2 h-mono">{COPY.night.sub2}</p>
              </div>
              <div className="h-chamber solo" data-chamber="night"><Win shot={SHOTS.night} /></div>
            </div>
          </section>

          {/* ============ the surface again ============ */}
          <section className="h-layer h-again" data-layer="again" aria-labelledby="h-again">
            <div className="h-in">
              <p className="h-lbl">{COPY.again.lbl}</p>
              <h2 id="h-again" className="h-fit">{COPY.again.h}</h2>
              <ul className="h-quotes">
                {COPY.again.quotes.map((q) => <li key={q}>“{q}”</li>)}
              </ul>
              <GetApp label={COPY.surface.getApp} />
              <p className="h-links h-more">
                {COPY.again.more.map((l) => <a key={l.href} href={l.href}>{l.t} <span aria-hidden="true">→</span></a>)}
              </p>
              <p className="h-back"><HL h={COPY.again.back} /></p>
            </div>
          </section>
        </main>
      </div>

      {/* The live landing's footer, with its in-page links pointed at /tour. */}
      <footer className="footer h-foot">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2.5rem", marginBottom: "3rem" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem", fontFamily: "var(--font-display)", fontSize: "1.125rem", letterSpacing: "-0.01em", fontWeight: 600, color: "var(--color-ink)" }}>
                <Logo size={20} />
                The AIOS
              </div>
              <p className="caption" style={{ margin: 0, textTransform: "none", letterSpacing: 0, lineHeight: 1.7 }}>
                {c.footer.tagline}
                <br />
                {c.footer.license}
              </p>
            </div>
            <div className="h-fcol">
              <span className="byline">{c.footer.repo}</span>
              <GitHubLink href={ORG} surface="footer-org" className="footer-link">GitHub · The-AIOS</GitHubLink>
              <GitHubLink href={`${REPO}/blob/main/SETUP.md`} surface="footer-setup" className="footer-link">SETUP.md</GitHubLink>
              <GitHubLink href={`${REPO}/blob/main/FORTRESS.md`} surface="fortress-section" className="footer-link">FORTRESS.md</GitHubLink>
              <a href="/tour#security" className="footer-link">Security</a>
            </div>
            <div className="h-fcol">
              <span className="byline">{c.footer.narrative}</span>
              <a href="/tour#manual" className="footer-link">{c.footer.manualLink}</a>
              <a href="/disruption-index" className="footer-link">The Disruption Index</a>
              <a href="/standards" className="footer-link">{c.why.stdFooter}</a>
              <SubstackLink href="https://chuycepeda.substack.com/p/the-ai-operating-system" surface="footer-amplifier" className="footer-link">{c.footer.amplifier}</SubstackLink>
              <SubstackLink href="https://chuycepeda.substack.com/p/the-agentic-culture-team-management" surface="footer-agentic-culture" className="footer-link">{c.footer.agenticCulture}</SubstackLink>
            </div>
            <div className="h-fcol">
              <span className="byline">{c.footer.community}</span>
              <a href={DISCORD_INVITE} className="footer-link" target="_blank" rel="noreferrer">{c.footer.discord}</a>
            </div>
            <div className="h-fcol">
              <span className="byline">{c.footer.forAi}</span>
              <a href="/llms.txt" className="footer-link">/llms.txt</a>
            </div>
          </div>
          <hr className="hairline" style={{ marginBottom: "1.5rem" }} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "space-between", alignItems: "center" }}>
            <span className="caption" style={{ textTransform: "none", letterSpacing: 0 }}>{c.footer.copyright}</span>
            <GitHubLink href={ORG} surface="footer-copyright" className="footer-link">github.com/The-AIOS</GitHubLink>
          </div>
        </div>
      </footer>

      <PhoneBar label={COPY.surface.getApp} />
      <script dangerouslySetInnerHTML={{ __html: FORWARD }} />
    </>
  );
}
