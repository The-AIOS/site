/* The landing (/, /es, /pt), Shipment 05: production's own page made clearer, seven screens
 * (marketing's visitor walk, site-directions-2026-12/07-s05-visitor-walk.md). Every line is a
 * content.ts line in the page's language; which lines, and how many, is the walk's choice. Each
 * screen says one thing, and its picture is a real App frame made for that line (src/data/hill.ts).
 * Motion only on screen 3. The long page lives on, whole, at /tour (/es/tour, /pt/tour). */

import "../hill/hill.css";
import "./landing.css";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Logo } from "@/components/Logo";
import { ManualDownload, ManualOnline } from "@/components/ManualEmbed";
import { COPY as SECURITY, BRIEF } from "@/components/security/SecuritySection";
import { CONTENT } from "@/content";
import { DOWNLOAD_PATHS, TOUR_PATHS, type Locale } from "@/messages";
import { FRAMES, ROLE_FRAMES, SETUP_SHOT, type Frame } from "@/data/hill";
import { PhoneBar, WindowsHint } from "../hill/GetApp";
import { HillFooter } from "../hill/HillFooter";
import { EARLY } from "../hill/early";
import { GitHubLink } from "@/components/GitHubLink";
import type { Moment } from "./DayRail";
import { RoleSwitch } from "./RoleSwitch";
import { TeamPlay } from "./TeamPlay";

type H = [string, string, string];
function HL({ h }: { h: H }) {
  return <>{h[0]}<span className="ld-accent">{h[1]}</span>{h[2]}</>;
}

/** A paragraph's first sentence, and the rest. */
function first(s: string): [string, string] {
  const t = s.trim(), i = t.search(/[.!?]\s+(?=\S)/);
  return i < 0 ? [t, ""] : [t.slice(0, i + 1), t.slice(i + 1).trim()];
}

/* The long page used to be at / and links in the wild point at /#security, /#how and the rest.
   A fragment this page doesn't have is sent on to the same fragment on the long page. */
const forward = (tour: string) => `(function(){var h=location.hash;if(h.length>1){try{if(!document.getElementById(decodeURIComponent(h.slice(1))))location.replace('${tour}'+h)}catch(e){}}})()`;

/** A real App screen in its window frame. */
function Win({ f, eager, className }: { f: Frame; eager?: boolean; className?: string }) {
  const load = eager ? { fetchPriority: "high" as const } : { loading: "lazy" as const };
  /* a phone source that shows less than the desktop frame carries its own alt: two pictures, one per
     width, each lazy so a hidden one is never fetched */
  if (f.phone?.alt) return (
    <figure className={`ld-win${className ? " " + className : ""}`}>
      <img className="ld-wideimg" src={f.src} width={f.w} height={f.h} alt={f.alt} decoding="async" loading="lazy" {...(eager ? { fetchPriority: "high" as const } : {})} />
      <img className="ld-phoneimg" src={f.phone.src} width={f.phone.w} height={f.phone.h} alt={f.phone.alt} decoding="async" loading="lazy" {...(eager ? { fetchPriority: "high" as const } : {})} />
    </figure>
  );
  return (
    <figure className={`ld-win${className ? " " + className : ""}`}>
      <picture>
        {f.phone && <source media="(max-width: 820px)" srcSet={f.phone.src} width={f.phone.w} height={f.phone.h} />}
        <img src={f.src} width={f.w} height={f.h} alt={f.alt} decoding="async" {...load} />
      </picture>
    </figure>
  );
}

function Screen({ id, className, label, children }: { id: string; className?: string; label: string; children: ReactNode }) {
  return (
    <section id={id} className={`ld-s${className ? " " + className : ""}`} aria-label={label}>
      <div className="ld-in">{children}</div>
    </section>
  );
}

type DayFrames = { morning: Frame; day: Frame | readonly Frame[]; evening: Frame };

export function Landing({ locale }: { locale: Locale }) {
  const c = CONTENT[locale], sec = SECURITY[locale];
  const tour = TOUR_PATHS[locale], dl = DOWNLOAD_PATHS[locale];
  const ent = c.roles.items.find((r) => r.id === "entrepreneur")!;
  const [lead1] = first(c.hero.leadRest);
  const [platforms] = first(c.setup.front.b);
  const [, yours] = first(c.roles.aiosLede);
  const [whyLead] = first(c.why.lead);
  const join = (h: H) => h.join("");
  /* the four moments of one role's day: its own three lines and frames, Tonight shared */
  const dayOf = (d: string[][], f: DayFrames): Moment[] => {
    const wide = Array.isArray(f.day) ? (f.day as readonly Frame[]) : null;
    const txt = (k: number, i: number) => (<><p className="ld-moment">{d[k][0]}</p>{i === 0 && <><h3>{d[k][1]}</h3><p className="ld-body">{d[k][2]}</p></>}</>);
    return [
      { id: "morning", label: d[0][0], children: (<>{txt(0, 0)}<Win f={f.morning} /></>) },
      wide
        ? { id: "day", label: d[1][0], wide: true,
            children: (<><div className="ld-cardtxt">{txt(1, 0)}</div><div className="ld-three">{wide.map((w) => <Win key={w.src} f={w} />)}</div></>),
            parts: wide.map((w, k) => (<>{txt(1, k)}<Win f={w} /></>)) }
        : { id: "day", label: d[1][0], children: (<>{txt(1, 0)}<Win f={f.day as Frame} /></>) },
      { id: "evening", label: d[2][0], children: (<>{txt(2, 0)}<Win f={f.evening} /></>) },
      { id: "tonight", label: c.roles.learn.k, children: (<><p className="ld-moment">{c.roles.learn.k}</p><h3>{c.roles.learn.t}</h3><Win f={FRAMES.tonight} /></>) },
    ];
  };
  const role = (id: string) => c.roles.items.find((r) => r.id === id)!;
  const ROLES = [
    { ...role("entrepreneur"), frames: { morning: FRAMES.morning, day: FRAMES.day, evening: FRAMES.evening } },
    { ...role("lawyer"), frames: ROLE_FRAMES.lawyer },
    { ...role("developer"), frames: ROLE_FRAMES.developer },
  ];

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: EARLY }} />
      <SiteHeader locale={locale} />
      <main className="ld">
        {/* ============ 1 · the promise ============ */}
        <Screen id="top" className="ld-hero" label={join(c.hero.h)}>
          <div className="ld-split">
            <div className="ld-txt">
              <p className="ld-lbl">{c.hero.eyebrowPre} <span className="ld-accent">{c.hero.eyebrowAccent}</span> {c.hero.eyebrowPost}</p>
              <h1 className="ld-h1"><HL h={c.hero.h} /></h1>
              <p className="ld-sub"><strong>{c.hero.leadBold}</strong> {lead1}</p>
              {/* production's two doors: the App, and the open repo beside it (open source is part of why people trust it) */}
              <div className="ld-cta ld-doors" data-cta>
                <a className="h-btn" href={dl}>{c.hero.ctaPrimary}</a>
                <GitHubLink href="https://github.com/The-AIOS/aios" surface="hero-primary" className="h-btn2 ld-gh">{c.hero.ctaGithub}</GitHubLink>
              </div>
              <p className="ld-small">{c.hero.otherWays.pre}<a href={`${dl}#other-ways`}>{c.hero.otherWays.link}</a></p>
            </div>
            <Win f={FRAMES.home} eager className="ld-hero-win" />
          </div>
        </Screen>

        {/* ============ 2 · a day with your team ============ */}
        <section id="your-day" className="ld-s ld-day" aria-labelledby="ld-day-h">
          <div className="ld-in">
            <h2 id="ld-day-h" className="ld-h2">{ent.dayTitle}</h2>
            <p className="ld-sub">{c.roles.learn.line}</p>
          </div>
          <RoleSwitch
            switchLabel={c.roles.switchLabel}
            tabsLabel={c.roles.tabsLabel}
            railLabel={ent.dayTitle}
            more={<a href={`${tour}#your-aios`}>{c.hero.field.label}</a>}
            roles={ROLES.map((r) => ({ id: r.id, label: r.label, moments: dayOf(r.day, r.frames) }))}
          />
        </section>

        {/* ============ 3 · one sentence, a whole team ============ */}
        <Screen id="team" className="ld-teams" label={join(c.teams.h)}>
          <h2 className="ld-h2"><HL h={c.teams.h} /></h2>
          <p className="ld-sub">{c.teams.sub}</p>
          <TeamPlay states={[
            <Win key="a" f={FRAMES.sentence} className="ld-w-sentence" />,
            <div key="b" className="ld-pair"><Win f={FRAMES.proposal} /><Win f={FRAMES.approve} className="ld-wideonly" /></div>,
            <div key="c" className="ld-three">{FRAMES.team.map((f) => <Win key={f.src} f={f} />)}</div>,
          ]} />
        </Screen>

        {/* ============ 4 · it learns you, and it is yours ============ */}
        <Screen id="yours" className="ld-yours" label={join(c.arch.h)}>
          <div className="ld-split ld-split-txt">
            <div className="ld-txt">
              <p className="ld-lbl">{c.arch.timelineEyebrow}</p>
              <h2 className="ld-h2"><HL h={c.arch.h} /></h2>
              <ul className="ld-answers">
                {c.arch.layers.slice(0, 2).map((l) => <li key={l.e}><strong>{l.e}</strong> · {l.t}</li>)}
              </ul>
              <p className="ld-sub">{yours}</p>
            </div>
            <div className="ld-txt">
              <p className="ld-body"><strong>{c.whyGit.k}</strong> {c.whyGit.b}</p>
              <p className="ld-lbl ld-lbl2">{c.safe.eyebrow}</p>
              <ul className="ld-answers">
                {c.safe.facts.map((f) => <li key={f.t}><strong>{f.t}</strong></li>)}
              </ul>
            </div>
          </div>
          <Win f={FRAMES.aboutYou} className="ld-full" />
        </Screen>

        {/* ============ 5 · you decide ============ */}
        <Screen id="you-decide" className="ld-decide" label={sec.intentTitle}>
          <div className="ld-split">
            <div className="ld-txt">
              <h2 className="ld-h2">{sec.intentTitle}</h2>
              <p className="ld-sub">{sec.intent}</p>
              <ul className="ld-answers">
                {sec.short.map(([head, tail]) => <li key={head}><strong>{head}</strong> · {tail}</li>)}
              </ul>
              {sec.editions.map((e) => (
                <p key={e.lang} className="ld-small">{e.lang === "es" ? "Guía de seguridad" : "Security brief"} · {e.label} · <a href={BRIEF[e.lang].html} hrefLang={e.lang}>{e.online}</a></p>
              ))}
            </div>
            <Win f={FRAMES.rules} />
          </div>
        </Screen>

        {/* ============ 6 · what's inside ============ */}
        <Screen id="inside" className="ld-inside" label={join(c.why.pull as H)}>
          <h2 className="ld-h2"><HL h={c.why.pull as H} /></h2>
          <p className="ld-sub">{whyLead}</p>
          <ul className="ld-stats">
            {c.toolbox.stats.map((st) => <li key={st.label}><b>{st.n}</b> {st.label}</li>)}
          </ul>
          <figure className="ld-fig">
            <div className="ld-quick">
              <Win f={FRAMES.quick} className="ld-w-quick" />
              <Win f={FRAMES.picker} />
            </div>
            <figcaption className="ld-cap"><HL h={c.toolbox.h as H} /></figcaption>
          </figure>
          <p className="ld-links"><a href={tour}><HL h={c.how.h} /></a></p>
        </Screen>

        {/* ============ 7 · proof ============ */}
        <Screen id="proof" className="ld-proof" label={c.people.eyebrow}>
          <p className="ld-lbl">{c.people.eyebrow}</p>
          {c.people.numbers.slice(0, 1).map((n) => (
            <h2 key={n.label} className="ld-h2"><a className="ld-num" href={n.href} target="_blank" rel="noreferrer">{n.n}</a> {n.label}</h2>
          ))}
          {c.people.numbers.slice(1, 2).map((n) => (
            <p key={n.label} className="ld-stat2"><a className="ld-num" href={n.href} target="_blank" rel="noreferrer">{n.n}</a> {n.label}</p>
          ))}
          <ul className="ld-quotes">
            {[3, 2, 5].map((i) => <li key={i}>“{c.people.quotes[i]}”</li>)}
          </ul>
          <p className="ld-small">{c.community.pre}<a href={c.community.href} target="_blank" rel="noreferrer">{c.community.link}</a></p>
        </Screen>

        {/* ============ 8 · one way in: the app ============ */}
        <Screen id="setup" className="ld-setup" label={join(c.setup.h)}>
          <div className="ld-split">
            <div className="ld-txt">
              <p className="ld-lbl">{c.setup.eyebrow}</p>
              <h2 className="ld-h2"><HL h={c.setup.h} /></h2>
              <p className="ld-sub">{c.setup.intro}</p>
              <div className="ld-cta" data-cta>
                <a className="h-btn" href={dl}>{c.hero.ctaPrimary}</a>
                <p className="ld-small">{platforms}</p>
                <WindowsHint locale={locale} />
              </div>
            </div>
            <Win f={SETUP_SHOT} />
          </div>
        </Screen>

        {/* ============ 9 · the close ============ */}
        <Screen id="close" className="ld-close" label={join(c.back.h)}>
          <h2 className="ld-h2"><HL h={c.back.h} /></h2>
          <p className="ld-sub">{c.back.lede}</p>
          <p className="ld-links"><a href={tour}><HL h={c.how.h} /></a></p>
          <p className="ld-manual">
            <span>{c.manual.title}</span>
            <span className="ld-mbtns">
              <ManualOnline className="ld-btn2">{c.manual.onlineBtn}</ManualOnline>
              <ManualDownload className="ld-btn2">{c.manual.pdfBtn}</ManualDownload>
            </span>
          </p>
          <div className="ld-mark"><Logo size={44} /></div>
        </Screen>
      </main>
      <PhoneBar locale={locale} />
      <HillFooter locale={locale} />
      <script dangerouslySetInnerHTML={{ __html: forward(tour) }} />
    </>
  );
}
