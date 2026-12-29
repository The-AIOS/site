/* The build's last step: every page in ./out has what a shared link shows, a title and a description
 * of its own and a picture that exists. A page without them stops the build, so it can't go live. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUT = "out", SITE = "https://www.the-aios.com";
/* The private deck: its link is sent by hand, and its preview says nothing on purpose. */
const PRIVATE = new Set(["pitch"]);
const NOT_PAGES = /^(404|_)/;

const pages = readdirSync(OUT, { recursive: true, encoding: "utf-8" }).filter((f) => f.endsWith(".html") && !NOT_PAGES.test(f)).map((f) => f.slice(0, -5)).sort();
const wrong = [];
for (const page of pages) {
  if (PRIVATE.has(page)) continue;
  const html = readFileSync(join(OUT, `${page}.html`), "utf-8").replace(/<script[\s\S]*?<\/script>/g, "");
  const tag = (name) => html.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]+)"`))?.[1];
  const miss = ["og:title", "og:description", "og:url", "og:image", "twitter:card", "twitter:title", "twitter:description", "twitter:image"].filter((n) => !tag(n));
  if (miss.length) { wrong.push(`/${page}: no ${miss.join(", ")}`); continue; }
  for (const n of ["title", "description"]) if (tag(`og:${n}`) !== tag(`twitter:${n}`)) wrong.push(`/${page}: twitter:${n} is not its og:${n}`);
  for (const n of ["og:image", "twitter:image"]) {
    const src = tag(n);
    if (!src.startsWith(`${SITE}/`) || !existsSync(join(OUT, src.slice(SITE.length)))) wrong.push(`/${page}: ${n} is not a file of the site: ${src}`);
  }
  if (!tag("og:url").startsWith(SITE)) wrong.push(`/${page}: og:url is ${tag("og:url")}`);
}
if (!pages.length) wrong.push("no pages in ./out");
if (wrong.length) { console.error(`share-check: what a shared link shows is missing or wrong\n  ${wrong.join("\n  ")}`); process.exit(1); }
console.log(`share-check: ${pages.length - PRIVATE.size} pages have their title, description and picture`);
