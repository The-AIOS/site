/* The landing (/): the ant hill. English only for now; /es and /pt keep the full tour until the
 * narrative settles, then this moves into content.ts with its translations.
 *
 * Every sentence here was either signed by marketing on the concept pages (#47, #48) or is the
 * live landing's own copy (src/content.ts, now served at /tour). Lines that are neither are
 * marked NEW below so a review can find them. Change copy only with marketing's words.
 *
 * Screens are real AIOS App captures (generic data, 2x), pre-cropped to the pane each moment is
 * about. ROWS frames are 4:3; on wide screens the card shows the top 16:10 of the same file. */

export type Frame = { src: string; w: number; h: number; alt: string };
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

export const PHONE = { copy: "Copy the link", line: "Open this on your computer.", url: "https://the-aios.com" } as const;

export const SHOTS = {
  surface: { src: "/hill/hill-surface.webp", w: 2560, h: 1600, alt: "The AIOS App open on its home screen, showing today's plan." },
  trails: { src: "/hill/hill-trails.webp", w: 1960, h: 1200, alt: "The App's file explorer open on the context folder: the files that hold what it knows about the business." },
  lawyer: { src: "/hill/hill-chamber-lawyer.webp", w: 1490, h: 706, alt: "The lawyer's chamber: the landlord's lease draft for the new shop open in the App's viewer." },
  accountant: { src: "/hill/hill-chamber-accountant.webp", w: 1490, h: 594, alt: "The accountant's chamber: its chat in the App, finishing the November close." },
  writer: { src: "/hill/hill-chamber-writer.webp", w: 1490, h: 616, alt: "The writer's chamber: the opening announcement draft open in the App's viewer, not sent." },
  rules: { src: "/hill/hill-rules.webp", w: 1480, h: 824, alt: "The trust file open in the App's viewer, with its three lines: what it does alone, what it drafts, what it asks first." },
  wayout: { src: "/hill/hill-wayout.webp", w: 1480, h: 740, alt: "A drafted email open as a file in the App's viewer, not sent, waiting for you." },
  night: { src: "/hill/hill-night.webp", w: 1480, h: 680, alt: "The close-the-day ritual writing what it noticed into the observed-context file." },
} satisfies Record<string, Frame>;

/** The hero screen is shown whole on wide screens and cropped to the plan on a phone (fractions of the frame). */
export const SURFACE_PHONE_CROP = { cx: 0.2313, cy: 0.15, cw: 0.5813, ch: 0.725 } as const;

export const ROWS: Row[] = [
  {
    n: "01",
    before: "A bookkeeping subscription and a Sunday.",
    line: "Bank exports in, the accountant’s folder out. It remembers your categories.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row01-2.webp", w: 1485, h: 1114, alt: "The accountant’s folder for the month, closed and sorted by category." },
    steps: [{ src: "/hill/rows/row01-1.webp", w: 1280, h: 960, alt: "The month’s bank exports dropped into the App, ready to sort." }],
  },
  {
    n: "02",
    before: "You, and twelve tabs.",
    line: "Describe the project. Approve the crew. They get to work.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row02-3.webp", w: 1485, h: 1114, alt: "Four agent tabs open, the proposal writer replying with its draft and what it needs." },
    steps: [{ src: "/hill/rows/row02-1.webp", w: 1434, h: 1075, alt: "One sentence describing the project, and the crew of agents proposed for it." }, { src: "/hill/rows/row02-2.webp", w: 1306, h: 979, alt: "The App's Agents can handle picker, listing the crew's three tasks to dispatch." }],
  },
  {
    n: "03",
    before: "The work waits for the morning.",
    line: "A second machine runs your team all night. The plan already knows what moved.",
    chips: [{ t: "Today, on your own machine" }, { t: "Hosted, with Pro", later: true }],
    rest: { src: "/hill/rows/row03-2.webp", w: 1433, h: 1075, alt: "The morning plan, written with what moved overnight." },
    steps: [{ src: "/hill/rows/row03-1.webp", w: 1433, h: 1075, alt: "The night’s log of what the team did while you slept." }],
  },
  {
    n: "04",
    before: "A site builder, monthly.",
    line: "A site in your own files. An agent edits and publishes it when you tell it.",
    chips: [{ t: "Today, from the App" }, { t: "From your phone, with Pro", later: true }],
    rest: { src: "/hill/rows/row04-2.webp", w: 1485, h: 1114, alt: "The published page with the change live." },
    steps: [{ src: "/hill/rows/row04-1.webp", w: 1408, h: 760, alt: "The message to the agent asking for a change to the site." }],
  },
  {
    n: "05",
    before: "A language app, monthly.",
    line: "One agent per language, lessons in your files, the voices already on your machine.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row05-2.webp", w: 1383, h: 1037, alt: "Today’s lesson, built on yesterday’s." },
    steps: [{ src: "/hill/rows/row05-1.webp", w: 1383, h: 1037, alt: "Yesterday’s language lesson, open in the App." }],
  },
  {
    n: "06",
    before: "Thirty bookmarks and a summary app.",
    line: "An agent reads the chapter live, builds your atlas of it, and tomorrow’s plan carries the next one.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row06-2.webp", w: 1434, h: 1075, alt: "The atlas the agent built of that chapter." },
    steps: [{ src: "/hill/rows/row06-1.webp", w: 1434, h: 1075, alt: "A book chapter open in the App." }],
  },
  {
    n: "07",
    before: "Sixty essays, one weekend.",
    line: "An agent reads the rubric and the essay, writes comments that coach, and you calibrate the grade.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row07-2.webp", w: 1434, h: 1075, alt: "Coaching comments on an essay, with the grade left blank for the teacher." },
    steps: [{ src: "/hill/rows/row07-1.webp", w: 1434, h: 1075, alt: "The grading rubric open in the App." }],
  },
  {
    n: "08",
    before: "A tutoring platform, per seat.",
    line: "A tutor agent holds each plan, progress compounds, and nothing leaves the house without you.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row08-2.webp", w: 1434, h: 1075, alt: "The second child’s learning plan, in the same files." },
    steps: [{ src: "/hill/rows/row08-1.webp", w: 1434, h: 1075, alt: "The first child’s learning plan, in the family’s files." }],
  },
  {
    n: "09",
    before: "A scheduling tool and a ghostwriter.",
    line: "Drafted from your week, checked against your own writing, posted through your accounts with your keys.",
    chips: [{ t: "Today, to draft and post" }, { t: "While you sleep, with Pro", later: true }],
    rest: { src: "/hill/rows/row09-2.webp", w: 1383, h: 1037, alt: "The post drafted from that week, ready to go out." },
    steps: [{ src: "/hill/rows/row09-1.webp", w: 1280, h: 960, alt: "The week’s receipts: what was done, gathered in one file." }],
  },
  {
    n: "10",
    before: "“Is it safe?”",
    line: "Nothing connects until you decide. Keys never live in your vault. It drafts. You send.",
    chips: [{ t: "Today" }],
    rest: { src: "/hill/rows/row10-2.webp", w: 1485, h: 1114, alt: "A drafted email open in the App, unsent, waiting for you to send it." },
    steps: [{ src: "/hill/rows/row10-1.webp", w: 1485, h: 1114, alt: "The rules file that says what the agents may do alone, draft, or ask about." }],
  },
];

/* ── the words, layer by layer ────────────────────────────────────────────────────────────────
   Source on each line: L = the live landing (content.ts EN, now /tour) · H = the ant-hill concept
   (#47, signed 13:22) · G = the ledger concept (#48, signed 13:27) · NEW = written for this page. */
type Head = [string, string, string]; // [before, accent, after]: one coral word at most
export const COPY = {
  surface: {
    lbl: "The AI Operating System · Open source",                                          // L hero.eyebrow
    h: ["Giving everyone a ", "team of agents.", ""] as Head,                                // L hero.h
    sub: "One chat is one ant. It forgets when the conversation ends. A colony remembers.",  // H
    sub2: "The AIOS is the colony: your team of agents, on your machine, in files you own.", // H
    getApp: "Get the app",                                                                  // L getApp
  },
  gallery: {
    lbl: "Your AIOS",                                                                       // L nav
    h: ["Ten things you rent today.", "Done by a team you own."],                           // G
    prev: "Previous", next: "Next",                                                         // NEW (button labels)
  },
  why: {
    lbl: "Why now",                                                                         // L why.eyebrow
    h: ["AI is getting better than us at ", "almost everything", "."] as Head,             // L why.h
    sub: "This is the moment to rise from doer to orchestrator — to stop racing the machines and start conducting them.", // L why.lead, first sentence
    sub2: "9 out of 10 people still prompt by hand. Stop prompting. Start orchestrating.",   // L hero.tagline
    links: [
      { t: "The Disruption Index", href: "/disruption-index" },                             // L why.diTitle
      { t: "The Agentic Standards", href: "/standards" },                                   // L why.stdFooter
    ],
  },
  trails: {
    lbl: "The trails",
    h: "The trails are what it knows about you.",
    sub: "Your files, your calendar, what you told it, what it noticed.",                   // H
  },
  chambers: {
    lbl: "The chambers",
    h: "Each chamber is a specialist at work.",
    sub: "The lawyer reads the contract. The accountant closes the month. The writer drafts in your voice.", // H
    sub2: "A session is where. An agent is who. A skill is how.",                          // L mentalModel.headline
  },
  rules: {
    lbl: "The deepest room",
    h: "The rules live in one file you can read.",
    sub: "What it does alone. What it drafts. What it always asks first.",                 // H
    sub2: "INTENT.md is where judgment lives — what runs autonomously, what needs you. It starts cautious and earns its way up, exactly like trust with a new hire.", // L trust.intent
    link: { t: "Is it safe? The short answer, and the brief →", href: "/tour#security" },   // L security jump
  },
  wayout: {
    lbl: "The way out",
    h: "What leaves the hill carries a receipt.",
    sub: "Who did it, under what authority. The Send stays yours.",                        // H
    chip: "receipts: next",                                                                 // H
    sub2: "Before an agent acts, a signed mandate says what it may do. After, a signed receipt says what it did. Passed on, a mandate can only narrow.", // L proofBeat
    link: { t: "the-aios.org/proof-pair ↗", href: "https://www.the-aios.org/proof-pair/" }, // L why.ppLink
  },
  night: {
    lbl: "The night",
    h: "At night the colony learns.",
    sub: "It writes down what it noticed about you. Tomorrow’s ant reads it.",             // H
    sub2: "/today in the morning, /close-day at night. Every session starts from the last.", // L roles.stack rituals
  },
  again: {
    lbl: "The surface again",                                                               // H
    h: "5,000+ downloads, zero marketing",                                                  // H (the one number)
    quotes: [                                                                               // H, all three also in L people.quotes
      "It took me two minutes, and I’d gone three years without managing it.",
      "In June, only drafts. From this month, I have a large amount of emails sent directly from the AIOS.",
      "It built something I didn’t ask for, and it’s amazing.",
    ],
    more: [
      { t: "Other ways to run it", href: "/tour#other-ways" },                              // L setup.otherLabel
      { t: "The Operating Manual", href: "/manual/en" },                                    // L manual.title
      { t: "The full tour", href: "/tour" },                                                // NEW
    ],
    back: ["Not zero people. ", "Compounded people.", ""] as Head,                          // L back.h
  },
} as const;
