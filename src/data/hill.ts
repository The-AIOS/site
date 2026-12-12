/* The landing (/): the ant hill. English only for now; /es and /pt keep the full tour until the
 * narrative settles, then this moves into content.ts with its translations.
 *
 * Every sentence here is marketing's, from the signed concepts (#47, #48) and the production brief.
 * Change copy only with marketing's words.
 *
 * Screens are real AIOS App captures (generic data, 2x), pre-cropped to the pane each moment is
 * about. ROWS frames are 4:3, cut close enough that the App's type renders at 13px or more in a
 * 480px row (row 04's page keeps its width: its type is display-sized). */

export type Frame = { src: string; w: number; h: number; alt: string };
/** A hill screen; `phone` is the same capture cut closer, so the App's type stays readable at 390px. */
export type Shot = Frame & { phone?: { src: string; w: number; h: number } };
export type Row = {
  n: string;
  /** The Before: what you rent or do by hand today. */
  before: string;
  /** The After, in one line. */
  line: string;
  /** `later` marks what ships with Pro rather than today. */
  chips: { t: string; later?: true }[];
  /** The result frame: what the card rests on. */
  rest: Frame;
  /** Earlier frames, played once over the result when the card reaches the middle. */
  steps: Frame[];
};

/** The download block's five lines. The fourth is security's correction (12:54, 8 Dec). */
export const FINE = [
  "Free.",
  "Four buttons, ten minutes.",
  "Runs on your own Claude account, on your machine.",
  "It asks before anything leaves your vault or goes out under your name.",
  "No AIOS server, no subscription.",
] as const;

export const SHOTS = {
  surface: { src: "/hill/hill-surface.webp", w: 2560, h: 1600, alt: "The AIOS App open on its home screen, showing today's plan." },
  trails: { src: "/hill/hill-trails.webp", w: 1960, h: 1200, alt: "The App's file explorer open on the context folder: the files that hold what it knows about the business.", phone: { src: "/hill/phone/hill-trails.webp", w: 480, h: 690 } },
  lawyer: { src: "/hill/hill-chamber-lawyer.webp", w: 1490, h: 706, alt: "The lawyer's chamber: the landlord's lease draft for the new shop open in the App's viewer.", phone: { src: "/hill/phone/hill-chamber-lawyer.webp", w: 700, h: 530 } },
  accountant: { src: "/hill/hill-chamber-accountant.webp", w: 1490, h: 594, alt: "The accountant's chamber: its chat in the App, finishing the November close.", phone: { src: "/hill/phone/hill-chamber-accountant.webp", w: 700, h: 530 } },
  writer: { src: "/hill/hill-chamber-writer.webp", w: 1490, h: 616, alt: "The writer's chamber: the opening announcement draft open in the App's viewer, not sent.", phone: { src: "/hill/phone/hill-chamber-writer.webp", w: 700, h: 540 } },
  rules: { src: "/hill/hill-rules.webp", w: 1480, h: 824, alt: "The trust file open in the App's viewer, with its three lines: what it does alone, what it drafts, what it asks first.", phone: { src: "/hill/phone/hill-rules.webp", w: 700, h: 530 } },
  wayout: { src: "/hill/hill-wayout.webp", w: 1480, h: 740, alt: "A drafted email open as a file in the App's viewer, not sent, waiting for you.", phone: { src: "/hill/phone/hill-wayout.webp", w: 700, h: 660 } },
  night: { src: "/hill/hill-night.webp", w: 1480, h: 680, alt: "The close-the-day ritual writing what it noticed into the observed-context file.", phone: { src: "/hill/phone/hill-night.webp", w: 700, h: 700 } },
} satisfies Record<string, Shot>;

/** The hero screen is shown whole on wide screens and cropped to the plan on a phone (fractions of the frame). */
export const SURFACE_PHONE_CROP = { cx: 0.2313, cy: 0.15, cw: 0.5813, ch: 0.725 } as const;

export const ROWS: Row[] = [
  {
    n: "01",
    before: "A bookkeeping subscription and a Sunday.",
    line: "Bank exports in, the accountant’s folder out. It remembers your categories.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row01-2.webp", w: 1000, h: 750, alt: "The accountant’s folder for the month, closed and sorted by category." },
    steps: [{ src: "/hill/rows/row01-1.webp", w: 1000, h: 750, alt: "The month’s bank exports dropped into the App, ready to sort." }],
  },
  {
    n: "02",
    before: "You, and twelve tabs.",
    line: "Describe the project. Approve the crew. They get to work.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row02-3.webp", w: 1000, h: 750, alt: "Four agent tabs open, the proposal writer replying with its draft and what it needs." },
    steps: [{ src: "/hill/rows/row02-1.webp", w: 1000, h: 750, alt: "One sentence describing the project, and the crew of agents proposed for it." }, { src: "/hill/rows/row02-2.webp", w: 1000, h: 750, alt: "The App's Agents can handle picker, listing the crew's three tasks to dispatch." }],
  },
  {
    n: "03",
    before: "The work waits for the morning.",
    line: "A second machine runs your team all night. The plan already knows what moved.",
    chips: [{ t: "Today, on your own machine" }, { t: "Hosted, with Pro", later: true }],
    rest: { src: "/hill/rows/row03-2.webp", w: 1000, h: 750, alt: "The morning plan, written with what moved overnight." },
    steps: [{ src: "/hill/rows/row03-1.webp", w: 1000, h: 750, alt: "The night’s log of what the team did while you slept." }],
  },
  {
    n: "04",
    before: "A site builder, monthly.",
    line: "A site in your own files. An agent edits and publishes it when you tell it.",
    chips: [{ t: "Today, from the App" }, { t: "From your phone, with Pro", later: true }],
    rest: { src: "/hill/rows/row04-2.webp", w: 1485, h: 1114, alt: "The published page with the change live." },
    steps: [{ src: "/hill/rows/row04-1.webp", w: 1000, h: 750, alt: "The message to the agent asking for a change to the site." }],
  },
  {
    n: "05",
    before: "A language app, monthly.",
    line: "One agent per language, lessons in your files, the voices already on your machine.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row05-2.webp", w: 1000, h: 750, alt: "Today’s lesson, built on yesterday’s." },
    steps: [{ src: "/hill/rows/row05-1.webp", w: 1000, h: 750, alt: "Yesterday’s language lesson, open in the App." }],
  },
  {
    n: "06",
    before: "Thirty bookmarks and a summary app.",
    line: "An agent reads the chapter live, builds your atlas of it, and tomorrow’s plan carries the next one.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row06-2.webp", w: 1000, h: 750, alt: "The atlas the agent built of that chapter." },
    steps: [{ src: "/hill/rows/row06-1.webp", w: 1000, h: 750, alt: "A book chapter open in the App." }],
  },
  {
    n: "07",
    before: "Sixty essays, one weekend.",
    line: "An agent reads the rubric and the essay, writes comments that coach, and you calibrate the grade.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row07-2.webp", w: 1000, h: 750, alt: "Coaching comments on an essay, with the grade left blank for the teacher." },
    steps: [{ src: "/hill/rows/row07-1.webp", w: 1000, h: 750, alt: "The grading rubric open in the App." }],
  },
  {
    n: "08",
    before: "A tutoring platform, per seat.",
    line: "A tutor agent holds each plan, progress compounds, and nothing leaves the house without you.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row08-2.webp", w: 1000, h: 750, alt: "The second child’s learning plan, in the same files." },
    steps: [{ src: "/hill/rows/row08-1.webp", w: 1000, h: 750, alt: "The first child’s learning plan, in the family’s files." }],
  },
  {
    n: "09",
    before: "A scheduling tool and a ghostwriter.",
    line: "Drafted from your week, checked against your own writing, posted through your accounts with your keys.",
    chips: [{ t: "Today, to draft and post" }, { t: "While you sleep, with Pro", later: true }],
    rest: { src: "/hill/rows/row09-2.webp", w: 1000, h: 750, alt: "The post drafted from that week, ready to go out." },
    steps: [{ src: "/hill/rows/row09-1.webp", w: 1000, h: 750, alt: "The week’s receipts: what was done, gathered in one file." }],
  },
  {
    n: "10",
    before: "“Is it safe?”",
    line: "Nothing connects until you decide. Keys never live in your vault. It drafts. You send.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row10-2.webp", w: 1000, h: 750, alt: "A drafted email open in the App, unsent, waiting for you to send it." },
    steps: [{ src: "/hill/rows/row10-1.webp", w: 1000, h: 750, alt: "The rules file that says what the agents may do alone, draft, or ask about." }],
  },
];

/* ── the words, layer by layer ────────────────────────────────────────────────────────────────
   Verbatim from marketing's production brief, 04-production-ant-hill.md (§ 1, § 8). The copy bar
   there binds: zero dashes, no "X, not Y" lines, no terminal words, one number (5,000+). If a line
   will not fit, ask marketing for a shorter one; never rewrite it here. */
export const TITLE = "The AIOS · Giving everyone a team of agents.";
export const SHARE = "Giving everyone a team of agents.";

export const COPY = {
  getApp: "Get the app",
  surface: {
    h: "One chat is one ant.",
    sub: "It forgets when the conversation ends. A colony remembers.",
    sub2: "The AIOS is the colony: your team of agents, on your machine, in files you own.",
    dev: { pre: "Already work in an editor or Claude Code? ", link: "Other ways to run it", post: ".", href: "/tour#other-ways" },
  },
  trails: {
    lbl: "The trails",
    h: "The trails are what it knows about you.",
    sub: "Your files, your calendar, what you told it, what it noticed.",
  },
  chambers: {
    lbl: "The chambers",
    h: "Each chamber is a specialist at work.",
    sub: "The lawyer reads the contract. The accountant closes the month. The writer drafts in your voice.",
  },
  gallery: {
    lbl: "The ten things",
    h: ["Ten things you rent today.", "Done by a team you own."],
    sub: "The AIOS: your team of agents, on your machine, in files you own, no subscription.",
    prev: "Previous", next: "Next",
  },
  rules: {
    lbl: "The deepest room",
    h: "The rules live in one file you can read.",
    sub: "What it does alone. What it drafts. What it always asks first.",
  },
  wayout: {
    lbl: "The way out",
    h: "What leaves the hill carries a receipt.",
    sub: "Who did it, under what authority. The Send stays yours.",
    chip: "receipts: next",
  },
  night: {
    lbl: "The night",
    h: "At night the colony learns.",
    sub: "It writes down what it noticed about you. Tomorrow’s ant reads it.",
  },
  again: {
    lbl: "The surface again",
    h: "5,000+ downloads, zero marketing",
    quotes: [
      "It took me two minutes, and I’d gone three years without managing it.",
      "In June, only drafts. From this month, I have a large amount of emails sent directly from the AIOS.",
      "It built something I didn’t ask for, and it’s amazing.",
    ],
    tour: { t: "The whole machine, one read.", href: "/tour" },
  },
} as const;

/* /download (§ 8). */
export const DOWNLOAD = {
  lbl: "The app",
  h: "Your team runs on your computer.",
  sub: "Free, open source, on your own Claude account.",
  btn: { mac: "Download for Mac", windows: "Download for Windows", linux: "Download for Linux" },
  other: "Not this machine?",
  steps: {
    h: "Four buttons, ten minutes.",
    items: [
      { t: "Install what I need", b: "It installs what is missing and checks itself." },
      { t: "Log in to Claude", b: "Your own account does the thinking." },
      { t: "Log in to GitHub", b: "A private backup of every change, and your undo button." },
      { t: "Set up my AIOS", b: "It runs the setup with you and asks before it changes anything on your machine." },
    ],
    after: "Then your first daily plan, on your real day. Any step can call Claude for help.",
  },
  safe: {
    h: "Is it safe? Three lines.",
    lines: [
      "Runs on your own Claude account, on your machine. No AIOS server, no subscription.",
      "It asks before anything leaves your vault or goes out under your name.",
      "Nothing connects until you decide. Keys never live in your vault. It drafts. You send.",
    ],
    link: { t: "The security brief", href: "/security-brief/en" },
  },
  windows: {
    hint: "Windows may show a warning the first time. Here is why.",
    title: "Windows may warn you the first time. Check the publisher.",
    body: "The Windows app is signed by Pulsar Labs. While that signature earns its reputation, Windows may still show “Windows protected your PC” the first time. Click More info and read the Publisher line. If it says Pulsar Labs, run it. If it says Unknown publisher, do not run it. Download it again from this page.",
    close: "Got it",
  },
  phone: { send: "Send me the link", copy: "Copy the link", line: "Open this on your computer.", copied: "Link copied" },
  shot: { src: "/hill/download-setup.webp", w: 1484, h: 1420, alt: "The AIOS App's setup: four steps, each checked as it finishes. Install what I need is done; Log in to Claude is next." },
} as const;
