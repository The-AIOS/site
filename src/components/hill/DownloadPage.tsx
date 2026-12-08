/* /download: where every Get the app on the landing goes (the maintainer, 8 Dec 15:59: "yes to
 * the download page in site"). A page of ours instead of GitHub's file list: the button for this
 * machine, the four buttons the App will show, safety in three lines, and on a phone a way to send
 * the page to yourself. Nothing is sent by us. Copy verbatim from marketing's production brief § 8.
 * /install (the one line for Claude Code) stays as it is; no link to it changes. */

import "./hill.css";
import { SiteHeader } from "@/components/SiteHeader";
import { DOWNLOAD } from "@/data/hill";
import { DownloadButton } from "./GetApp";
import { HillFooter } from "./HillFooter";
import { EARLY } from "./early";

export function DownloadPage() {
  const d = DOWNLOAD;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: EARLY }} />
      <SiteHeader locale="en" appHref="/download" />
      <main className="hill d-page">
        <div className="d-in">
          <section className="d-top" aria-labelledby="d-h">
            <div className="d-words">
              <p className="h-lbl">{d.lbl}</p>
              <h1 id="d-h">{d.h}</h1>
              <p className="h-sub">{d.sub}</p>
              <DownloadButton />
            </div>
            <figure className="h-win now d-shot">
              <img src={d.shot.src} width={d.shot.w} height={d.shot.h} alt={d.shot.alt} fetchPriority="high" decoding="async" />
            </figure>
          </section>

          <section className="d-steps" aria-labelledby="d-steps-h">
            <h2 id="d-steps-h">{d.steps.h}</h2>
            <ol>
              {d.steps.items.map((s, i) => (
                <li key={s.t}><span className="d-n" aria-hidden="true">{i + 1}</span><strong>{s.t}</strong> <span>{s.b}</span></li>
              ))}
            </ol>
            <p className="d-after">{d.steps.after}</p>
          </section>

          <section className="d-safe" aria-labelledby="d-safe-h">
            <h2 id="d-safe-h">{d.safe.h}</h2>
            <ul>
              {d.safe.lines.map((l) => <li key={l}>{l}</li>)}
            </ul>
            <p className="h-links"><a href={d.safe.link.href}>{d.safe.link.t}</a></p>
          </section>
        </div>
      </main>
      <HillFooter />
    </>
  );
}
