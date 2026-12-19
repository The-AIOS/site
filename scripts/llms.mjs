#!/usr/bin/env node
/* llms.txt is generated, never hand-edited (site#26).
 *
 *   node scripts/llms.mjs counts   # read the framework at RELEASED.framework from GitHub, write src/data/framework-counts.json
 *   node scripts/llms.mjs write    # render scripts/llms.template.txt with those counts into public/llms.txt
 *   node scripts/llms.mjs check    # fail if public/llms.txt differs from the render, or the counts are not for RELEASED.framework
 *
 * `check` runs before every build (package.json "prebuild"), so a bumped RELEASED without fresh counts,
 * or a hand edit to public/llms.txt, fails the build. Counted the way the manual counts them:
 * commands = plugins/aios/commands/*.md but _index; agents = agents/aios/**.md but _index.md and README.md;
 * skills = skills/**\/SKILL.md outside skills/custom/; MCPs = folders under mcps/ ending in -mcp.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const COUNTS = path.join(ROOT, "src/data/framework-counts.json");
const TEMPLATE = path.join(ROOT, "scripts/llms.template.txt");
const OUT = path.join(ROOT, "public/llms.txt");

function released() {
  const s = fs.readFileSync(path.join(ROOT, "src/downloads.ts"), "utf8");
  const m = s.match(/RELEASED\s*=\s*\{[^}]*framework:\s*"([^"]+)"/);
  if (!m) throw new Error("RELEASED.framework not found in src/downloads.ts");
  return m[1];
}

function render(c) {
  const t = fs.readFileSync(TEMPLATE, "utf8");
  const out = t.replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (!(k in c)) throw new Error(`llms.template.txt uses {{${k}}}, which framework-counts.json lacks`);
    return String(c[k]);
  });
  return out;
}

async function counts() {
  const tag = released();
  const r = await fetch(`https://api.github.com/repos/The-AIOS/aios/git/trees/${tag}?recursive=1`, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "the-aios-site-llms" },
  });
  if (!r.ok) throw new Error(`GitHub answered ${r.status} for ${tag}`);
  const j = await r.json();
  if (j.truncated) throw new Error("the tree came back truncated; count from a checkout instead");
  const files = j.tree.filter((e) => e.type === "blob").map((e) => e.path);
  const dirs = j.tree.filter((e) => e.type === "tree").map((e) => e.path);
  const commands = files.filter((p) => /^plugins\/aios\/commands\/[^/]+\.md$/.test(p) && !p.endsWith("_index.md")).length;
  const agentFiles = files.filter((p) => /^agents\/aios\/.+\.md$/.test(p) && !/\/(_index|README)\.md$/.test(p));
  const bundles = new Set(agentFiles.map((p) => p.split("/")[2])).size;
  const skills = files.filter((p) => /^skills\/.+\/SKILL\.md$/.test(p) && !p.startsWith("skills/custom/")).length;
  const mcps = dirs.filter((p) => /^mcps\/[^/]+-mcp$/.test(p)).length;
  const c = { framework: tag, commands, agents: agentFiles.length, bundles, skills, mcps };
  fs.writeFileSync(COUNTS, JSON.stringify(c, null, 2) + "\n");
  console.log(`wrote src/data/framework-counts.json: ${JSON.stringify(c)}`);
}

function load() {
  return JSON.parse(fs.readFileSync(COUNTS, "utf8"));
}

const cmd = process.argv[2];
if (cmd === "counts") await counts();
else if (cmd === "write") { fs.writeFileSync(OUT, render(load())); console.log("wrote public/llms.txt"); }
else if (cmd === "check") {
  const c = load(), want = released();
  const fails = [];
  if (c.framework !== want) fails.push(`framework-counts.json is for ${c.framework}, RELEASED says ${want}: run node scripts/llms.mjs counts && node scripts/llms.mjs write`);
  if (fs.readFileSync(OUT, "utf8") !== render(c)) fails.push("public/llms.txt differs from scripts/llms.template.txt: edit the template, then run node scripts/llms.mjs write");
  if (fails.length) { console.error("llms.txt check failed:\n  " + fails.join("\n  ")); process.exit(1); }
  console.log(`llms.txt ok: counts for ${c.framework}`);
} else { console.error("usage: node scripts/llms.mjs counts|write|check"); process.exit(2); }
