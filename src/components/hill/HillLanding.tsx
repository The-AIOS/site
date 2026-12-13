/* The landing (/, /es, /pt): the ant hill's design with production's own narrative and words
 * (the maintainer, 12 Dec 2026, Shipment 05). Twelve beats of the long page, each with one real
 * App screen, in the long page's order; the slot each line fills is marketing's mapping
 * (site-directions-2026-12/06-s05-mapping.md § 2). Every line is a content.ts line, byte for byte,
 * in the page's language; nothing here is written. Everything a beat has no slot for lives on, whole,
 * on the long page at /tour (/es/tour, /pt/tour).
 *
 * Fixed points: coral, the wordmark (the site header carries it), the hill drawing. Nothing moves
 * for its own sake; reduced motion is honoured. */

import "./hill.css";
import type { CSSProperties, ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Logo } from "@/components/Logo";
import { GitHubLink } from "@/components/GitHubLink";
import { RoleField } from "@/components/RoleField";
import { SubstackLink } from "@/components/SubstackLink";
import { ManualDownload, ManualOnline } from "@/components/ManualEmbed";
import { COPY as SECURITY, BRIEF, SECURITY_LABEL } from "@/components/security/SecuritySection";
import { CONTENT } from "@/content";
import { DI_PATHS } from "@/data/di-copy";
import { STANDARDS_PATHS } from "@/data/standards-copy";
import type { RoleId } from "@/data/roles";
import { DOWNLOAD_PATHS, TOUR_PATHS, type Locale } from "@/messages";
import { ROWS, SETUP_SHOT, SHOTS, SURFACE_APP_CROP, SURFACE_PHONE_CROP, type Crop, type Frame, type Play, type Shot } from "@/data/hill";
import { Hill } from "./Hill";
import { Gallery } from "./Gallery";
import { PlayWin } from "./PlayWin";
import { GetApp, PhoneBar, WindowsHint } from "./GetApp";
import { HillFooter } from "./HillFooter";
import { EARLY } from "./early";

const REPO = "https://github.com/The-AIOS/aios";
const PROOF_PAIR = "https://www.the-aios.org/proof-pair/";
/** The three quotes the hill showed (the fourth, third and sixth); the other three stay on /tour. */
const QUOTES = [3, 2, 5];

type H = [string, string, string];
/** A headline as the long page sets it: the middle part in the accent. */
function HL({ h }: { h: H }) {
  return <>{h[0]}<span className="h-accent">{h[1]}</span>{h[2]}</>;
}

/** The two sentences of the hero's lede after its bold lead. */
function split(s: string): [string, string] {
  const t = s.trim(), i = t.search(/\.\s+(?=\S)/);
  return i < 0 ? [t, ""] : [t.slice(0, i + 1), t.slice(i + 1).trim()];
}

/* The long page used to be at / and its links in the wild point at /#security, /#how and the rest.
   A fragment this page doesn't have is sent on to the same fragment on the long page. */
const forward = (tour: string) => `(function(){var h=location.hash;if(h.length>1){try{if(!document.getElementById(decodeURIComponent(h.slice(1))))location.replace('${tour}'+h)}catch(e){}}})()`;

const cropVars = (c: Crop) => ({ "--cx": c.cx, "--cy": c.cy, "--cw": c.cw, "--ch": c.ch, "--ar": (c.cw * 2560) / (c.ch * 1600) }) as CSSProperties;

/** A window into the hill: a real App screen, cropped to its pane (closer on a phone). */
function Win({ shot }: { shot: Shot | Frame }) {
  const ph = "phone" in shot ? shot.phone : undefined;
  return (
    <figure className="h-win">
      <picture>
        {ph && <source media="(max-width: 999px)" srcSet={ph.src} width={ph.w} height={ph.h} />}
        <img src={shot.src} width={shot.w} height={shot.h} alt={shot.alt} loading="lazy" decoding="async" />
      </picture>
    </figure>
  );
}

/** One beat: a label, a headline, a line, chips and a link, and its screens set into the earth. */
function Layer({ id, side, lbl, num, h, sub, chips, dev, screen, more }: {
  id: string; side: "tl" | "tr"; lbl: string; num?: string; h: ReactNode; sub?: ReactNode;
  chips?: ReactNode[]; dev?: ReactNode; screen?: ReactNode; more?: ReactNode;
}) {
  return (
    <section className={`h-layer h-${side} h-${id}${screen ? " h-split" : ""}`} data-layer={id} aria-labelledby={`h-${id}`}>
      <div className="h-in">
        <div className="h-txt">
          <p className="h-lbl">{num && <span className="h-num">{num}</span>}{lbl}</p>
          <h2 id={`h-${id}`} className="h-fit">{h}</h2>
          {sub && <p className="h-sub">{sub}</p>}
          {more}
          {chips && chips.length > 0 && <ul className="h-chips">{chips.map((c, i) => <li key={i}>{c}</li>)}</ul>}
          {dev && <p className="h-dev">{dev}</p>}
        </div>
        {screen}
      </div>
    </section>
  );
}

const solo = (key: string, shot: Shot | Frame) => <div className="h-chamber solo" data-chamber={key}><Win shot={shot} /></div>;
const playing = (key: string, play: Play) => <div className="h-chamber solo" data-chamber={key}><PlayWin play={play} /></div>;
const stack = (key: string, shots: (Shot | Frame)[]) => (
  <div className="h-stack">
    {shots.map((s, i) => <div key={s.src + i} className="h-chamber" data-chamber={`${key}${i + 1}`}><Win shot={s} /></div>)}
  </div>
);

export function HillLanding({ locale }: { locale: Locale }) {
  const c = CONTENT[locale], sec = SECURITY[locale];
  const tour = TOUR_PATHS[locale], dl = DOWNLOAD_PATHS[locale];
  const [lead1, lead2] = split(c.hero.leadRest);
  const roleLabels = Object.fromEntries(c.roles.items.map((r) => [r.id, r.label])) as Record<RoleId, string>;
  const t3 = (h: [string, string, string]) => h.join("");

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: EARLY }} />
      <SiteHeader locale={locale} />

      <div id="hill-page" className="hill">
        <Hill />
        <main>
          {/* ============ the hero ============ */}
          <section className="h-layer h-surface" data-layer="surface" aria-labelledby="h-surface">
            <div className="h-in">
              <div className="h-hero">
                <div className="h-txt">
                  <p className="h-lbl">{c.hero.eyebrowPre} <span className="h-accent">{c.hero.eyebrowAccent}</span> {c.hero.eyebrowPost}</p>
                  <h1 id="h-surface" className="h-fit"><HL h={c.hero.h} /></h1>
                  <p className="h-sub"><strong>{c.hero.leadBold}</strong> {lead1}</p>
                  {lead2 && <p className="h-sub2">{lead2}</p>}
                  <p className="h-sub2 h-mono h-tagline">{c.hero.tagline}</p>
                </div>
                <div className="h-chamber" data-chamber="surface">
                  <figure className="h-win crop-m now" style={cropVars(SURFACE_PHONE_CROP)}>
                    <img src={SHOTS.surface.src} width={SHOTS.surface.w} height={SHOTS.surface.h} alt={SHOTS.surface.alt} fetchPriority="high" decoding="async" />
                  </figure>
                </div>
                <GetApp locale={locale} label={c.hero.ctaPrimary}>
                  <div className="h-cta2">
                    <GitHubLink href={REPO} surface="hero-primary" className="h-btn2">{c.hero.ctaGithub}</GitHubLink>
                    <RoleField copy={c.hero.field} labels={roleLabels} />
                  </div>
                  <p className="h-dev">{c.hero.otherWays.pre}<a href={`${dl}#other-ways`}>{c.hero.otherWays.link}</a></p>
                </GetApp>
              </div>
            </div>
          </section>

          {/* ============ define: AIOS ============ */}
          <Layer id="define" side="tl" lbl={c.define.eyebrow} h={c.define.lines[0].k} sub={c.define.lines[0].t}
            more={<p className="h-sub2 h-small"><strong>{c.define.lines[1].k}</strong> {c.define.lines[1].t}</p>}
            screen={solo("define", SHOTS.trails)} />

          {/* ============ 00 · your AIOS, sideways ============ */}
          <Gallery locale={locale} />

          {/* ============ proof from people ============ */}
          <section className="h-layer h-tl h-people" data-layer="people" aria-labelledby="h-people">
            <div className="h-in">
              <div className="h-txt">
                <p className="h-lbl">{c.people.eyebrow}</p>
                {c.people.numbers.slice(0, 1).map((n) => (
                  <h2 key={n.label} id="h-people" className="h-fit"><a className="h-numlink" href={n.href} target="_blank" rel="noreferrer">{n.n}</a> {n.label}</h2>
                ))}
                <ul className="h-quotes">
                  {QUOTES.map((i) => <li key={i}>“{c.people.quotes[i]}”</li>)}
                </ul>
                <p className="h-dev">{c.community.pre}<a href={c.community.href} target="_blank" rel="noreferrer">{c.community.link}</a></p>
              </div>
            </div>
          </section>

          {/* ============ 01 · what it is ============ */}
          <Layer id="what" side="tr" num="01" lbl={c.what.eyebrow} h={<HL h={c.what.h} />} sub={<HL h={c.what.pull} />}
            chips={c.what.principles.map((p) => p.t)}
            screen={stack("what", [SHOTS.lawyer, SHOTS.accountant, SHOTS.writer])} />

          {/* ============ 02 · why now ============ */}
          <Layer id="why" side="tl" num="02" lbl={c.why.eyebrow} h={<HL h={c.why.h} />} sub={c.why.lead}
            chips={c.journey.cards.map((j) => j.e)}
            dev={<>
              <span className="h-devk">{c.why.diLabel}</span>{" "}
              <a href={DI_PATHS[locale]}>{c.why.diTitle}</a> · <a href={STANDARDS_PATHS[locale]}>{t3(c.why.stdTitle)}</a> · <a href={PROOF_PAIR} target="_blank" rel="noreferrer">{t3(c.why.ppTitle)}</a>
            </>}
            screen={playing("why", ROWS[2])} />

          {/* ============ 03 · how it works ============ */}
          <Layer id="how" side="tr" num="03" lbl={c.how.eyebrow} h={<HL h={c.teams.h} />} sub={c.teams.sub}
            chips={(["session", "agent", "skill"] as const).map((k) => <><strong>{c.mentalModel[k].word}</strong> {c.mentalModel[k].tag}</>)}
            dev={<a href={`${tour}#how`}><HL h={c.how.h} /></a>}
            screen={playing("how", ROWS[1])} />

          {/* ============ context that compounds, and the rhythm ============ */}
          <Layer id="context" side="tl" lbl={c.how.subContext} h={c.arch.timelineEyebrow} sub={c.arch.timelineCaption}
            chips={c.rhythm.cards.map((r) => <><strong>{r.e}</strong> {r.t}</>)}
            dev={<GitHubLink href={`${REPO}/blob/main/CLAUDE.md`} surface="landing-context">{c.arch.claudeLink}</GitHubLink>}
            screen={solo("context", SHOTS.night)} />

          {/* ============ trust, control & containment ============ */}
          <Layer id="trust" side="tr" lbl={c.how.subTrust} h={<HL h={c.trust.trustPull} />} sub={<><strong>{c.trust.intentBold}</strong>{c.trust.intentRest}</>}
            chips={c.trust.facts.map((x) => x.t)}
            dev={<GitHubLink href={`${REPO}/blob/main/FORTRESS.md`} surface="landing-trust">{c.containment.link}</GitHubLink>}
            screen={solo("trust", SHOTS.rules)} />

          {/* ============ 04 · where it's going: the chips are the picture ============ */}
          <Layer id="roadmap" side="tl" num="04" lbl={c.roadmap.eyebrow} h={<HL h={c.roadmap.h} />} sub={c.roadmap.intro}
            chips={c.roadmap.items.map((it) => <>{it.ribbon && <span className="h-rib">{it.ribbon}</span>}{it.e}</>)} />

          {/* ============ 05 · security ============ */}
          <Layer id="security" side="tl" num="05" lbl={SECURITY_LABEL[locale]} h={sec.h1} sub={sec.sub}
            chips={sec.short.map(([head, tail]) => <><strong>{head}</strong> <span className="h-chipnote">{tail}</span></>)}
            dev={<>{sec.editions.map((e, i) => (
              <span key={e.lang}>{i > 0 && " · "}{e.lang === "es" ? "Guía de seguridad" : "Security brief"} · {e.label} · <a href={BRIEF[e.lang].html} hrefLang={e.lang}>{e.online}</a></span>
            ))}</>}
            screen={solo("security", SHOTS.wayout)} />

          {/* ============ 06 · set it up ============ */}
          <Layer id="setup" side="tr" num="06" lbl={c.setup.eyebrow} h={<HL h={c.setup.h} />} sub={c.setup.intro}
            more={<GetApp locale={locale}><p className="h-sub2 h-small">{c.setup.front.b}</p><WindowsHint locale={locale} /></GetApp>}
            dev={<a href={`${dl}#other-ways`}>{c.setup.otherLabel}</a>}
            screen={solo("setup", SETUP_SHOT)} />

          {/* ============ 07 · the interface ============ */}
          <Layer id="glass" side="tl" num="07" lbl={c.how.subGlass} h={<HL h={c.glass.h} />}
            sub={<><span className="h-accent">{c.glass.pullAccent}</span> {split(c.glass.pullRest)[0]}</>}
            chips={c.glass.cards.map((g) => g.e)}
            screen={
              <div className="h-chamber solo" data-chamber="glass">
                <figure className="h-win crop" style={cropVars(SURFACE_APP_CROP)}>
                  <img src={SHOTS.surface.src} width={SHOTS.surface.w} height={SHOTS.surface.h} alt={SHOTS.surface.alt} loading="lazy" decoding="async" />
                </figure>
              </div>
            } />

          {/* ============ the close: the back cover, the manual, the long read ============ */}
          <section className="h-layer h-again" data-layer="again" aria-labelledby="h-again">
            <div className="h-in">
              <h2 id="h-again" className="h-fit"><HL h={c.back.h} /></h2>
              <p className="h-sub">{c.back.lede}</p>
              <blockquote className="h-ground">
                &ldquo;The colony reads your traces; the seeds read your soil; the agents
                read your context — and what grows there, grows because you were there.&rdquo;
                <span className="h-attr">
                  — The Ground ·{" "}
                  <SubstackLink href="https://chuycepeda.com/manifesto" surface="backcover-manifesto" className="link-inline">chuycepeda.com/manifesto</SubstackLink>
                </span>
              </blockquote>
              <GetApp locale={locale} />
              <div className="h-manual">
                <p className="h-manual-h"><HL h={c.manual.h} /></p>
                <p className="h-manual-t">{c.manual.title} · {c.manual.edition}</p>
                <span className="h-manual-b">
                  <ManualOnline className="h-btn2">{c.manual.onlineBtn}</ManualOnline>
                  <ManualDownload className="h-btn2">{c.manual.pdfBtn}</ManualDownload>
                </span>
              </div>
              <p className="h-links h-more"><a href={tour}><HL h={c.how.h} /></a></p>
              <div className="h-close"><Logo size={44} /></div>
            </div>
          </section>
        </main>
        <PhoneBar locale={locale} />
      </div>

      <HillFooter locale={locale} />
      <script dangerouslySetInnerHTML={{ __html: forward(tour) }} />
    </>
  );
}
