/* The landing (/): the ant hill, chosen 8 Dec from the three concepts (#46 #47 #48).
 *
 * The live landing's story (which is the Integrated Brief's order) told as a cross-section of a
 * colony, one layer per move, as marketing's production brief maps it:
 *   the surface        the promise and what it is: one chat is one ant; the download
 *   the trails         how it works, reduced to its one idea: context
 *   the chambers       your co-workers, at work side by side
 *   the ten things     your day: ten things you rent today, sideways (the ledger, #48)
 *   the deepest room   is it safe, first half: the rules in one file
 *   the way out        is it safe, second half: what leaves carries a receipt
 *   the night          compounding: it learns
 *   the surface again  proof, the download, and the whole machine on /tour
 * Everything the long page explains lives on, unchanged, at /tour; /es and /pt keep serving it.
 *
 * Copy: src/data/hill.ts, verbatim from marketing. Fixed points: coral, the wordmark (the site
 * header carries it), the ants. Nothing moves for its own sake; reduced motion is honoured. */

import "./hill.css";
import type { CSSProperties } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Logo } from "@/components/Logo";
import { COPY, SHOTS, SURFACE_PHONE_CROP, type Shot } from "@/data/hill";
import { Hill } from "./Hill";
import { Gallery } from "./Gallery";
import { GetApp, PhoneBar } from "./GetApp";
import { HillFooter } from "./HillFooter";
import { EARLY } from "./early";

/* The landing used to hold every section; links in the wild still point at /#security, /#how and
   the rest. A fragment this page doesn't have is sent on to the same fragment on /tour. */
const FORWARD = `(function(){var h=location.hash;if(h.length>1){try{if(!document.getElementById(decodeURIComponent(h.slice(1))))location.replace('/tour'+h)}catch(e){}}})()`;

/** A window into the hill: a real App screen, cropped to its pane (closer on a phone). */
function Win({ shot }: { shot: Shot }) {
  return (
    <figure className="h-win">
      <picture>
        {shot.phone && <source media="(max-width: 999px)" srcSet={shot.phone.src} width={shot.phone.w} height={shot.phone.h} />}
        <img src={shot.src} width={shot.w} height={shot.h} alt={shot.alt} loading="lazy" decoding="async" />
      </picture>
    </figure>
  );
}

/** One layer: a label, a headline, a line, and the screens set into the earth. */
function Layer({ id, side, c, children }: { id: string; side: "tl" | "tr"; c: { lbl: string; h: string; sub: string }; children: React.ReactNode }) {
  return (
    <section className={`h-layer h-${side} h-${id}`} data-layer={id} aria-labelledby={`h-${id}`}>
      <div className="h-in">
        <div className="h-txt">
          <p className="h-lbl">{c.lbl}</p>
          <h2 id={`h-${id}`} className="h-fit">{c.h}</h2>
          <p className="h-sub">{c.sub}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

export function HillLanding() {
  const crop = { "--cx": SURFACE_PHONE_CROP.cx, "--cy": SURFACE_PHONE_CROP.cy, "--cw": SURFACE_PHONE_CROP.cw, "--ch": SURFACE_PHONE_CROP.ch, "--ar": (SURFACE_PHONE_CROP.cw * 2560) / (SURFACE_PHONE_CROP.ch * 1600) } as CSSProperties;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: EARLY }} />
      <SiteHeader locale="en" appHref="/download" />

      <div id="hill-page" className="hill">
        <Hill />
        <main>
          {/* ============ 1 · the surface ============ */}
          <section className="h-layer h-surface" data-layer="surface" aria-labelledby="h-surface">
            <div className="h-in">
              <div className="h-hero">
                <div className="h-txt">
                  <p className="h-lbl">The surface</p>
                  <h1 id="h-surface" className="h-fit">{COPY.surface.h}</h1>
                  <p className="h-sub">{COPY.surface.sub}</p>
                  <p className="h-sub2">{COPY.surface.sub2}</p>
                </div>
                <div className="h-chamber" data-chamber="surface">
                  <figure className="h-win crop-m now" style={crop}>
                    <img src={SHOTS.surface.src} width={SHOTS.surface.w} height={SHOTS.surface.h} alt={SHOTS.surface.alt} fetchPriority="high" decoding="async" />
                  </figure>
                </div>
                <GetApp>
                  <p className="h-dev">{COPY.surface.dev.pre}<a href={COPY.surface.dev.href}>{COPY.surface.dev.link}</a>{COPY.surface.dev.post}</p>
                </GetApp>
              </div>
            </div>
          </section>

          {/* ============ 2 · the trails ============ */}
          <Layer id="trails" side="tr" c={COPY.trails}>
            <div className="h-chamber solo" data-chamber="trails"><Win shot={SHOTS.trails} /></div>
          </Layer>

          {/* ============ 3 · the chambers ============ */}
          <Layer id="chambers" side="tl" c={COPY.chambers}>
            <div className="h-stack">
              <div className="h-chamber" data-chamber="c1"><Win shot={SHOTS.lawyer} /></div>
              <div className="h-chamber" data-chamber="c2"><Win shot={SHOTS.accountant} /></div>
              <div className="h-chamber" data-chamber="c3"><Win shot={SHOTS.writer} /></div>
            </div>
          </Layer>

          {/* ============ 4 · the ten things, sideways ============ */}
          <Gallery />

          {/* ============ 5 · the deepest room ============ */}
          <Layer id="rules" side="tr" c={COPY.rules}>
            <div className="h-chamber solo" data-chamber="rules"><Win shot={SHOTS.rules} /></div>
          </Layer>

          {/* ============ 6 · the way out ============ */}
          <Layer id="wayout" side="tl" c={COPY.wayout}>
            <div className="h-chamber solo" data-chamber="wayout">
              <Win shot={SHOTS.wayout} />
              <span className="h-chip">{COPY.wayout.chip}</span>
            </div>
          </Layer>

          {/* ============ 7 · the night ============ */}
          <Layer id="night" side="tr" c={COPY.night}>
            <div className="h-chamber solo" data-chamber="night"><Win shot={SHOTS.night} /></div>
          </Layer>

          {/* ============ 8 · the surface again ============ */}
          <section className="h-layer h-again" data-layer="again" aria-labelledby="h-again">
            <div className="h-in">
              <p className="h-lbl">{COPY.again.lbl}</p>
              <h2 id="h-again" className="h-fit">{COPY.again.h}</h2>
              <ul className="h-quotes">
                {COPY.again.quotes.map((q) => <li key={q}>“{q}”</li>)}
              </ul>
              <GetApp />
              <p className="h-links h-more"><a href={COPY.again.tour.href}>{COPY.again.tour.t}</a></p>
              <div className="h-close"><Logo size={44} /></div>
            </div>
          </section>
        </main>
        <PhoneBar />
      </div>

      <HillFooter />
      <script dangerouslySetInnerHTML={{ __html: FORWARD }} />
    </>
  );
}
