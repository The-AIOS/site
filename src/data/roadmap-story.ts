/* The road at /roadmap: the words for where we come from.
 *
 * Source: aios-marketing's English final (vault 03 - export/the-aios/landing-roadmap/final-en.md,
 * 16 Dec 2026), keyed as it is: one id per era, card and mark. Every card names the release(s)
 * that shipped it as { repo, tag, date }; src/data/roadmap.ts checks each against the release
 * history in roadmap.public.json and fails the build on a missing tag or a different date.
 * Where we are and where we're going are not here: they come from the data, so the section
 * stays true after each shipment without editing this file.
 *
 * English only for now; ES and PT follow the maintainer's signature, keyed by the same ids. */

export type Repo = "aios" | "aios-app" | "aios-glass";
export type Rel = { repo: Repo; tag: string; date: string };
/** A scene: a short sequence of the App's real screens (generic data, staged under the
 *  security recipe). A card without one opens to text only. */
export type Frame = { src: string; w: number; h: number; alt: string };
export type Scene = { frames: Frame[] };

export type Card = {
  id: string;
  title: string;
  line: string;
  body: string;
  tryIt?: string;
  rel: Rel[];
  scene?: Scene;
};

export type Era = { id: string; months: string; title: string; sub: string; also?: string; cards: Card[] };

const F = (name: string, w: number, h: number, alt: string, dir = "landing"): Frame => ({ src: `/${dir}/${name}.webp`, w, h, alt });
const a = (tag: string, date: string): Rel => ({ repo: "aios", tag, date });
const app = (tag: string, date: string): Rel => ({ repo: "aios-app", tag, date });
const glass = (tag: string, date: string): Rel => ({ repo: "aios-glass", tag, date });

// BEGIN GENERATED from final-en.md and home-section-04-and-page.md by scripts/roadmap-story-gen.py; edit the copy there, not here.
export const PAGE = {
  browserTitle: "Roadmap · The AIOS",
  description: "What the AIOS has shipped since 21 May 2026, where it stands today, and what ships next, in order.",
  eyebrow: "The road",
  h: "From the first release to what ships next.",
  opening: "The AIOS has shipped in the open since 21 May 2026.",
  intro: "Walk the road: what each stretch brought that you can use today, where it stands now, and what ships next, in order.",
  footnote: "Built by one founder to run his own work, in daily use since March 2026. Open source since 21 May 2026.",
};

export const ERAS: Era[] = [
  {
    id: "era-1",
    months: "May to June 2026",
    title: "One person's system, published.",
    sub: "The framework, open source: your context in plain files, the daily rituals, agents and skills, and a first face in the editor.",
    cards: [
      {
        id: "e1-vault",
        title: "A vault that remembers",
        line: "Your context in plain files you own, read by every session. A morning plan and a close of day that write back what they learned.",
        body: "Most people use AI with no context, so every session starts from zero. The AIOS keeps two kinds of knowledge about you in plain files: what you tell it, and what it learns working with you. Each session builds on the last. The first release shipped 24 commands, 28 agents in six bundles and 10 connectors.",
        tryIt: "/aios:today",
        rel: [a("v0.1.0", "2026-05-21")],
      },
      {
        id: "e1-update",
        title: "Updates that apply themselves",
        line: "One command brings the framework's changes. Your notes, your context and your own agents stay as they are.",
        body: "The framework updates itself from one command. It applies what changed and never touches what you wrote. If you had changed one of the framework's own files, it saves your version before replacing it, rather than asking you to merge. Every release since has reached its operators this way.",
        tryIt: "/aios:update",
        rel: [a("v0.2.0", "2026-05-25")],
      },
      {
        id: "e1-glass",
        title: "Your AIOS gets a face",
        line: "AIOS Glass, a panel in the editor: run the rituals, launch the agents your daily note suggests, see the sessions running.",
        body: "Glass is a layer over the framework you run from the terminal; it reimplements nothing. One panel runs the daily rituals, spawns the agents your daily note lists under \"Agents can handle\", and shows your named sessions live. Five days later came Ask AIOS: type what you need, and it matches your ask to the right context and tools and puts them to work.",
        rel: [glass("v0.1.1", "2026-05-31"), glass("v0.1.6", "2026-06-05")],
      },
    ],
  },
  {
    id: "era-2",
    months: "July to August",
    title: "An App, and more than one session.",
    sub: "Sessions that message each other. A company's context, mounted. Then the App: setup in four steps without a terminal, on a Mac, then Linux and Windows.",
    also: "Also in v0.4.0: a race-safe close of a session, one sanctioned commit path, and keyed roadmaps whose status flips the moment work ships.",
    cards: [
      {
        id: "e2-app",
        title: "The App: four steps, no terminal",
        line: "Install what you need, sign in to Claude, sign in to GitHub, set up your AIOS. A stranger reached a working, personalised AIOS unassisted.",
        body: "The first public App, on a Mac: download, open, drag it to Applications. Four steps, and the last one is a Claude session that builds your vault, wires your tools and interviews you about who you are and what you run. The next day it delivered its first update to itself. Linux followed on 12 August, Windows on 13 August, and the Windows download went on the site on 17 August.",
        rel: [app("v0.6.0", "2026-07-26"), app("v0.7.1", "2026-07-27"), app("v0.8.2", "2026-08-12"), app("v0.8.3", "2026-08-13"), app("v0.8.7", "2026-08-17")],
        scene: { frames: [F("download-setup", 1484, 1420, "The AIOS App's setup: four steps, each checked as it finishes. Install what I need is done; Log in to Claude is next.", "hill")] },
      },
      {
        id: "e2-bus",
        title: "Sessions that message each other",
        line: "A session spawns a named worker, sends it a prompt, closes it, through a small inbox that Glass, and then the App, serve.",
        body: "An orchestrating session writes one small request, and the surface opens a named worker, types a prompt into a live one, or closes it. Workers are sessions of their own, visible in the running list, with their transcript kept. A worker takes a model by the weight of its work.",
        rel: [a("v0.4.0", "2026-07-25"), glass("v0.4.3", "2026-07-23")],
      },
      {
        id: "e2-company",
        title: "A company, mounted",
        line: "Mount a company's context beside your own, and open a shared space with a collaborator.",
        body: "A company's context lives in its own repository and mounts into your vault with one command, its agents and templates namespaced so they never collide with yours. A collaboration space does the same for a project you share with someone outside.",
        rel: [a("v0.4.0", "2026-07-25")],
      },
    ],
  },
  {
    id: "era-3",
    months: "August to September",
    title: "It measures itself.",
    sub: "Every fix ships with the test that catches it; judgement calls get ladders; every session proves it read your context.",
    also: "Also: a session says what it will do in one line, then does it, and still stops before anything irreversible or yours to decide (v0.8.3, 23 Sep); a security audit for your own code (v0.8.4, 24 Sep); Opus 5.5 became the default engine (v0.8.0, 22 Sep).",
    cards: [
      {
        id: "e3-proof",
        title: "Every fix ships with its proof",
        line: "The release where the framework learned to catch itself.",
        body: "Almost every entry in this release was the same bug in a different costume: a check that could not see the thing it existed to catch. Each was found by measuring rather than assuming, and each fix ships with a test that fails on the old code, because a guard that passes on the bug it guards is worse than none. The same release took the account-rotation autopilot to Linux and the commit checks to Windows.",
        rel: [a("v0.5.0", "2026-08-12")],
      },
      {
        id: "e3-ladders",
        title: "Four ladders",
        line: "Which writing tells to keep, which Claude model to spend, how contained your machine is, what to build first.",
        body: "Four judgement calls that used to be made by feel got a rung you can locate yourself on. A voice gate that reports machine-written constructions in anything shipping in your name, against your own baseline, and never rewrites. Four model tiers, the top and bottom about 22 times apart in cost. Six containment rungs, from the default install to a two-machine build, with the cheap ones doing most of the work. And the build order for a product: admin tooling and seed data before the product itself.",
        rel: [a("v0.6.0", "2026-09-04")],
      },
      {
        id: "e3-floor",
        title: "Sessions that prove they read your context",
        line: "Measured: workers had loaded anywhere from none of your context files to all of them, and nothing said so.",
        body: "Across 26 workers on a live vault, some had read nothing and still produced work under the operator's name; it read fluent, correct, and not theirs. Now every session begins with a floor: your index, every heading of your declared and observed context, the newest entries of every observed file in full, and your trust contract. Above the floor there are no tiers, only fit: the session opens what the work points at.",
        rel: [a("v0.7.1", "2026-09-13")],
        scene: { frames: [F("c6-about-you", 2264, 956, "The App's ABOUT YOU card, declared 5 and observed 9, with INTENT.md and USER.md under them; beside it the observed file preferences.md, updated today, open at two entries dated 2026-12-12.")] },
      },
      {
        id: "e3-app",
        title: "The App learns from a stranger's install",
        line: "A connectors card with each one's real state; setup as four plain steps, every action a guided session; two terminals side by side.",
        body: "Watching someone install the AIOS on a clean Mac and finish without opening a terminal surfaced most of this. A Connectors card lists every connector with its real state: connected, drifted, needs a key, needs installing. Every setup action is a prompted Claude session, so nothing drops you at a shell prompt. Ten days later, two terminals side by side, and a What's New tab that opens itself after an update, because release notes that live only on a web page are notes an auto-updating app never shows you.",
        rel: [app("v0.9.0", "2026-08-29"), app("v0.9.3", "2026-09-08")],
      },
    ],
  },
  {
    id: "era-4",
    months: "October",
    title: "It starts knowing you.",
    sub: "Every session opens with what you decided and what it learned. Setup does the technical steps. Sessions say what they are doing.",
    also: "Also: talk to a session through your microphone (App 0.10.1, 1 Oct); set up without being handed settings to paste (v0.8.8, 4 Oct); a short 3D video from a one-line ask (v0.8.9, 11 Oct); name a session as you ask, and a Health card that offers to fix a job that went quiet (App 0.12.0, 16 Oct); one vault on two machines that reconcile themselves (v0.8.8).",
    cards: [
      {
        id: "e4-context",
        title: "Every session starts with your context",
        line: "The floor arrives at the start of every session, newest learnings first, so you stop re-explaining your business every morning.",
        body: "On a heavily used vault the floor runs long, and a session used to see its first part and lose the end, which held the newest things your closes had learned. Now the floor writes itself to a file the session reads whole, with the newest learnings right after your trust contract, and it is delivered at the start of every session rather than left to the session to fetch. Your morning plan stops reopening work you finished elsewhere.",
        tryIt: "/aios:today",
        rel: [a("v0.8.6", "2026-09-29"), a("v0.8.7", "2026-10-02"), a("v0.8.9", "2026-10-11")],
        scene: { frames: [F("c2-plan", 1312, 1184, "Today's plan, written by the plan session: what is due, what is overdue, the two calls that matter, and the cash line the accountant updated.")] },
      },
      {
        id: "e4-status",
        title: "Sessions say what they are doing",
        line: "Working, waiting on you (and for what), or done, straight from Claude. Copy the last answer cleanly into a message or a mail.",
        body: "Every session in the App shows whether it is working, waiting on you and for exactly what, or done, and which skills and agents its latest turn used. Right-click a tab and copy its last answer as plain paragraphs, accents intact, ready to paste. The App opens in your Mac's light or dark appearance, and a message to a busy session waits for it, in order.",
        rel: [app("v0.11.0", "2026-10-12")],
        scene: { frames: [F("c1-home", 1408, 1722, "The AIOS App: today's plan open in the editor, and below it three sessions running as tabs, accountant, lawyer and writer, the accountant reporting the new cash figure.")] },
      },
      {
        id: "e4-prospect",
        title: "What could you sell that you haven't named?",
        line: "/aios:prospect reads your own notes for offerings you never put a name on; a lead agent then finds and scores who to offer them to. It never sends anything.",
        body: "Four independent lenses read your vault without seeing each other, a critic asks what they missed, and you get a short ranked menu with the evidence for each. Then a lead agent starts from an ideal-customer card it proposes for your yes, uses only the sources you have connected, never pitches a conversation already open in your pipeline, and scores each lead with cited evidence. Unknown stays unknown, and nothing is sent.",
        tryIt: "/aios:prospect",
        rel: [a("v0.8.12", "2026-10-16")],
      },
    ],
  },
  {
    id: "era-5",
    months: "November",
    title: "It becomes a team.",
    sub: "The App becomes the cockpit; agents speak up as you type; one sentence launches a team; what leaves your machine, in writing.",
    also: "Also: with rotation on, it moves between your own Claude accounts near a usage cap, and never lands on a login screen (v0.8.14, 1 Nov); a weekly growth session that remembers last week's commitment (v0.8.13, 28 Oct); French and Greek (App 0.17.0, 22 Nov; App 0.13.0, 28 Oct); a home for operators on Discord (v0.8.13).",
    cards: [
      {
        id: "e5-team",
        title: "Teams from one sentence",
        line: "Describe a project; it proposes the roles, a model for each, a charter and exactly one chief of staff. Nothing starts until you say yes.",
        body: "Say what the project is in one sentence. The team composer writes a team plan into the project note: a short charter every member reads first, then one row per member with its agent, its model tier, whether it stays or does one job, what it owns, who it reports to and its first task. A check confirms the agents exist and there is exactly one chief of staff. Only after your yes does it open one session per member, together in one tab group of the App.",
        tryIt: "Put together a team for: [your project, in one sentence]",
        rel: [a("v0.8.19", "2026-11-17"), app("v0.16.0", "2026-11-17")],
        scene: { frames: [F("c5a-sentence", 1240, 454, "The App's Ask AIOS box with the sentence typed: I want to open a small bakery. It goes to a new session named bakery-launch."), F("c5b-proposal", 1660, 550, "The session's proposal: three sessions, bakery-consultant, bakery-finance and bakery-market, with what each one owns. Nothing has started."), F("c5b-approve", 1670, 530, "The owner replies Approve, and the session starts its first action."), F("c5c-bakery-consultant", 880, 1550, "The bakery-consultant session's first result: four weeks to a go or no-go on a lease, one line per week.")] },
      },
      {
        id: "e5-hookg",
        title: "Agents speak up as you type",
        line: "When your request clearly fits one of your specialists, that agent suggests itself in one line, mid-session.",
        body: "Ask about invoices, a contract or a deck in the middle of any session, and the agent that fits is suggested in one line, which the App shows as a card. It matches your request against your agents' names, aliases and keywords, stays quiet for small talk, slash commands, ties and the hat you already wear, and since December it matches by meaning, a mounted company's agents included, those worn only on your yes. A session named for its job, such as accountant-acme, wears that expertise from the start and says so in one line.",
        tryIt: "/aios:agent accountant",
        rel: [a("v0.8.19", "2026-11-17"), a("v0.8.18", "2026-11-14"), a("v0.8.24", "2026-12-12")],
      },
      {
        id: "e5-cockpit",
        title: "The App becomes the cockpit",
        line: "A chat view over any session, for everyone the terminal kept out. Cards on the sidebar that any session can build. Session status in the menu bar, and a quick bar to ask from any app.",
        body: "An optional chat view sits over any Claude session: your messages as coral bubbles, Claude's reply plain, the suggested prompt one key away. Any session can build a board, a card on the App's sidebar with live state, written as a static page the App shows in a locked-down viewer. Session status sits in the menu bar, a quick bar asks the AIOS from any app, and setup finishes on its own, listing each change before it makes it.",
        tryIt: "Put what is waiting on me on my sidebar.",
        rel: [app("v0.14.0", "2026-11-01"), app("v0.15.0", "2026-11-06"), app("v0.13.0", "2026-10-28"), a("v0.8.16", "2026-11-06")],
        scene: { frames: [F("c3-lead-generator", 880, 1300, "The lead-generator session leaving four names to call this week, with the reason for each.")] },
      },
      {
        id: "e5-security",
        title: "What leaves your machine, in writing",
        line: "The security docs say plainly what stays on your computer and what goes out; a guided uninstall removes the AIOS one confirmed step at a time.",
        body: "SECURITY.md says what leaves your machine, and since December opens with a trust model: the one boundary that is enforced, the heuristics named as heuristics, and what counts as a reportable vulnerability. If you ever want out, a guided uninstall removes the AIOS one confirmed, verifiable step at a time. And a session commits only its own work, never another session's unfinished files.",
        rel: [a("v0.8.20", "2026-11-22"), a("v0.8.22", "2026-12-02")],
      },
    ],
  },
];

/** The shipments stretch: milestones from the data under these fixed words. */
export const SHIPMENTS_ERA = {
  id: "era-shipments",
  months: "Since 30 November",
  title: "It ships in shipments.",
  sub: "One shipment is one release across every repository it touches. The shipped ones, then where we are, then what is next, in order.",
};

/** Story cards hung on a shipment by number; a card shows once its shipment has shipped. */
export const SHIPMENT_CARDS: Record<number, Card> = {
  2: {
    id: "s02-change",
    title: "You see a change before it runs",
    line: "An update shows each changed automation with its difference and asks you once; connectors run on fixed versions; the morning plan says when your vault has no backup.",
    body: "An update shows you each changed hook, status line and git hook with its diff, and asks once before any of it runs; with nobody present they wait, and the morning plan says so. Connectors are pinned to named versions, and an update moves a floating registration to the pin on your yes. The morning plan also says when your vault has no backup, a public one, or one your pushes stopped reaching.",
    tryIt: "/aios:update",
    rel: [a("v0.8.22", "2026-12-02")],
  },
  3: {
    id: "s03-morning",
    title: "Your morning plan reads Slack",
    line: "/aios:today builds the day from your calendar, your mail, your notes and your Slack unreads. Updating the App brings the matching framework along.",
    body: "The morning plan reads your Slack unreads from the last seven days beside your calendar and mail, and names a failure as one instead of reporting no unreads. Remote Control, which lets you steer a session from your phone, re-attaches by itself after a server drop, once per drop, and never after your own disconnect. And updating the App now brings the matching framework along, so one update keeps everything current.",
    tryIt: "/aios:today",
    rel: [a("v0.8.23", "2026-12-07"), app("v0.18.2", "2026-12-07")],
  },
  4: {
    id: "s04-model",
    title: "\"Build me a financial model\"",
    line: "An agent builds the model with you from how your business works, then corrects it each month from your actuals.",
    body: "The financial modeler interviews you in plain language: customers, how each group arrives, what it pays, how long it stays, the team, the money. It writes a short business spec and builds the workbook from it: five years by month, the three statements, unit economics per channel, a dashboard, a test drive of which levers move cash. A Google Sheet when Google Workspace is connected, else an Excel file. Each month it sets the actuals beside the forecast, fixes the assumptions that were wrong, never the outputs, and shows how the forecast moved. The same shipment made the update ask before replacing what your scheduled jobs run.",
    tryIt: "Build me a financial model for my business.",
    rel: [a("v0.8.24", "2026-12-12")],
  },
  5: {
    id: "s05-sends",
    title: "Nothing you send is lost",
    line: "Three messages to a busy session arrive, in order, when it is free. A session can show you a file in the App. The App and Glass decide the same things from one shared core.",
    body: "Messages to a session that is working wait for its next pause and arrive together, each part saying who sent it and how long it waited. A session can open a file from your framework folder in the App or Glass, read-only. If the App window's page stops, it comes back by itself and your terminals keep running. And the App and Glass now decide what the spawn inbox does with the same code, so a request is never carried out twice.",
    rel: [a("v0.8.25", "2026-12-16"), app("v0.20.0", "2026-12-16"), glass("v0.6.0", "2026-12-16")],
  },
  6: {
    id: "s06-apart",
    title: "Don't trust it? Open it apart.",
    line: "A file or a project from someone you don't know opens in a protected session, while your others keep working. And when a session stops on its usage limit, the App moves on to your next Claude account.",
    body: "In a protected session, commands have no internet, can't open the files where your connectors keep their keys, and can't change your AIOS. Your connectors are off there. Commands can still read your other files, and the session can't tell you that something is safe. Tested on a Mac, not yet on Linux, and not available on Windows. /aios:defenses shows how protected your AIOS is, and what more protection would change. When a session stops on Claude Code's usage limit and your rotation is on, the App switches to your next available account and tells each stopped session to continue, once. In the App and in Glass, a Remote Control reconnect that worked is no longer reported as failed.",
    tryIt: "/aios:defenses",
    rel: [a("v0.8.27", "2026-12-23"), app("v0.21.0", "2026-12-23"), glass("v0.7.0", "2026-12-23")],
  },
};

export const HERE = {
  eyebrow: "Where we are",
  h: "Here today: a team you can trust.",
  sub: "For macOS, Windows and Linux. On macOS and Windows the App updates itself; on Linux it offers the download.",
};

export const AHEAD = {
  eyebrow: "Where we're going",
  h: "Order is the promise.",
  line: "These ship next, in this order. Each one is a milestone on GitHub you can open.",
  link: "The whole roadmap, every item linked",
  href: "https://github.com/orgs/The-AIOS/projects/1",
};

export const MARKS = [
  {
    id: "mark-muse",
    date: "2026-11-06",
    text: "An outside read by Muse, Meta's personal agent, after reading the framework and the App. One of its sentences became the line we use to say how a team you build differs from an assistant you hire.",
  },
  {
    id: "mark-duet",
    date: "2026-12-10",
    text: "An outside review by Claude Duet: 26 documents, from positioning to the shipments ahead. One finding gave every surface the same opening line.",
  },
];
// END GENERATED

export const PEOPLE = (n: number) => `And ${n} contributors on GitHub.`;

export const UI = {
  start: "Start in May 2026",
  earlier: "Earlier",
  later: "Later",
  count: (n: number, total: number) => `${n} of ${total}`,
  open: "Open",
  close: "Close",
  tryIt: "Try it",
  copy: "Copy",
  copied: "Copied",
  play: "Play",
  releaseNotes: "Release notes",
  goTo: (milestone: string) => `Go to ${milestone}`,
  track: "Milestones",
  shipment: "Shipment",
  shipped: "shipped",
  // On a phone each era folds under its header; the button names what it opens.
  fold: (n: number, shipments?: boolean) => `${n} ${shipments ? (n === 1 ? "shipment" : "shipments") : n === 1 ? "card" : "cards"}`,
};
