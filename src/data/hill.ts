/* The landing's pictures and /download's: real AIOS App screens, generic data, 2x.
 *
 * The landing's words are production's own (src/content.ts, EN/ES/PT); each screen and its picture
 * follow marketing's visitor walk (site-directions-2026-12/07-s05-visitor-walk.md). Every frame
 * below was made for the one line it sits beside, in a scratch home with fictional data (a bakery
 * owner's day; a pastry cook's first team), and cropped so the App's type reads at 13px or more where
 * the page places it. Nothing here is copy: the alt texts describe the picture. */

import type { Locale } from "@/messages";

/** `phone`: the same moment for a phone, shown at ≤820px so the App's type still reads at 13px or more
 *  there: the same session or file re-opened in the App at its own zoom 1.6 in a 328 CSS column, or a
 *  640 px crop of the desktop frame where the line's nouns fit. Its own `alt` when it shows less. */
export type Frame = { src: string; w: number; h: number; alt: string; phone?: { src: string; w: number; h: number; alt?: string } };

const L = (name: string, w: number, h: number, alt: string, phone?: [string, number, number, string?]): Frame =>
  ({ src: `/landing/${name}.webp`, w, h, alt, ...(phone ? { phone: { src: `/landing/phone/${phone[0]}.webp`, w: phone[1], h: phone[2], alt: phone[3] } } : {}) });

export const FRAMES = {
  /* 1 · the promise: the App's home, the day's plan above and the team running below */
  home: L("c1-home", 1680, 1700, "The AIOS App: today's plan open in the editor, and below it three sessions running as tabs, accountant, lawyer and writer, the accountant reporting the new cash figure.", ["p-home", 838, 520, "The App's RUNNING card: three sessions, accountant, lawyer and writer, each ready now."]),
  /* 2 · a day with your team */
  morning: L("c2-plan", 1760, 1350, "Today's plan, written by the plan session: what is due, what is overdue, the two calls that matter, and the cash line the accountant updated.", ["p-morning", 1049, 1513]),
  day: [
    L("c3-technical-cofounder", 880, 634, "The technical-cofounder session reporting what shipped: the pre-order page, linked from the home page and copied to the live site.", ["p-technical-cofounder", 1048, 1228]),
    L("c3-lawyer", 880, 1470, "The lawyer session reading the new flour supply contract and listing the clauses to push back on.", ["p-lawyer", 1048, 1343]),
    L("c3-lead-generator", 880, 1300, "The lead-generator session leaving four names to call this week, with the reason for each.", ["p-lead-generator", 1048, 1251]),
  ],
  evening: L("c4-evening", 1400, 1230, "The pipeline note updated today, and below it the invoice-tracker session: two follow-ups drafted, marked draft and not sent.", ["p-evening", 1048, 1184, "The pipeline note, updated today, and below it the invoice-tracker session: two drafts saved, marked draft and not sent. Nothing was sent."]),
  tonight: { src: "/hill/phone/hill-night.webp", w: 700, h: 700, alt: "The close-the-day ritual writing what it noticed into the observed-context file." },
  /* 3 · one sentence, a whole team */
  sentence: L("c5a-sentence", 1240, 454, "The App's Ask AIOS box with the sentence typed: I want to open a small bakery. It goes to a new session named bakery-launch.", ["p-sentence", 640, 350]),
  proposal: L("c5b-proposal", 1660, 550, "The session's proposal: three sessions, bakery-consultant, bakery-finance and bakery-market, with what each one owns. Nothing has started.", ["p-proposal", 578, 466]),
  approve: L("c5b-approve", 1670, 530, "The owner replies Approve, and the session starts its first action."),
  team: [
    L("c5c-bakery-consultant", 880, 1550, "The bakery-consultant session's first result: four weeks to a go or no-go on a lease, one line per week.", ["p-bakery-consultant", 1048, 755]),
    L("c5c-bakery-finance", 880, 1260, "The bakery-finance session's first result: for each of the three units, the cost to open, the break-even per day, and how long the savings last.", ["p-bakery-finance", 1048, 1229]),
    L("c5c-bakery-market", 880, 1570, "The bakery-market session's first result: the three units ranked for a morning counter bakery, and the one count to make before choosing.", ["p-bakery-market", 1048, 1055]),
  ],
  /* 4 · it learns you, and it is yours: the App's ABOUT YOU card beside an observed file open at today's entries */
  aboutYou: L("c6-about-you", 2264, 956, "The App's ABOUT YOU card, declared 5 and observed 9, with INTENT.md and USER.md under them; beside it the observed file preferences.md, updated today, open at two entries dated 2026-12-12.", ["p-c6", 1049, 1456]),
  /* 6 · what's inside: the QUICK card's counts, and the agent picker open on the roster */
  quick: L("c7-quick", 528, 580, "The App's QUICK card: frequent tasks 8, launch an agent 40, load a skill 60, run a command 26, ingest content, spawn a session."),
  picker: L("c7-picker", 1252, 926, "The App's Launch an agent picker, open on the roster by name: code-reviewer, technical-cofounder, accountant, compliance-checker, invoice-tracker, lawyer and more, each with its bundle.", ["p-c7-picker", 640, 900]),
  /* 5 · you decide */
  rules: { src: "/hill/hill-rules.webp", w: 1480, h: 824, alt: "The trust file open in the App's viewer, with its three lines: what it does alone, what it drafts, what it asks first.", phone: { src: "/landing/phone/p-rules.webp", w: 1049, h: 1184, alt: "INTENT.md open in the App's viewer at its autonomy levels: autonomous, draft, ask, one line each." } },
} as const;

/** Screen 2's other roles (walk § 6.1): the lawyer's and the developer's day, real runs in two scratch
 *  workspaces (a commercial lawyer's matter; a small open-source CLI), the same staging as the rest. */
export const ROLE_FRAMES = {
  lawyer: {
    morning: L("l2-matter-prep", 1200, 1040, "The lawyer session preparing a call: where the matter stands, what the client is worried about, the points to raise, from the matter note, the precedents and the client's last three emails.", ["p-l2-matter-prep", 1048, 1283]),
    day: L("l3-review-memo", 1200, 1120, "Above, the client memo the session drafted, marked draft, not sent, for the lawyer's signature; below, the same session's review of the counterparty's draft, each deviation set against the clauses negotiated before.", ["p-l3-review-memo", 1048, 1421]),
    evening: L("l4-matter-log", 1200, 1098, "The matter log, updated today: the time spent, the decisions and the open points from today's call.", ["p-l4-matter-log", 1048, 1568]),
  },
  developer: {
    morning: L("d2-review", 1200, 1100, "The review the code-reviewer session wrote: read first the repo's CLAUDE.md and the last three reviews, then the findings, each with the rule it breaks.", ["p-d2-review", 1048, 1568]),
    day: [
      L("d3-bug-triager", 880, 628, "The bug-triager session: five new issues, one line each, with a severity, an owner and the duplicate marked.", ["p-d3-bug-triager", 1048, 1067]),
      L("d3-code-documenter", 880, 1280, "The code-documenter session: the README's usage now matches the code, the wrong flag name fixed and the two missing flags added with their defaults.", ["p-d3-code-documenter", 1048, 1212]),
      L("d3-test-runner", 880, 1060, "Asked to run the test suite, the session stops: it has no permission to run commands here, and says so instead of claiming a result.", ["p-d3-test-runner", 1048, 1311]),
    ],
    evening: L("d4-project-note", 1200, 1100, "The project note, rewritten today: what changed and why, the review's blockers with their rules, and the triage.", ["p-d4-project-note", 1048, 1568]),
  },
} as const;

/** /download's picture and the set-it-up screen's: the App's setup, four steps. */
export const SETUP_SHOT: Frame = { src: "/hill/download-setup.webp", w: 1484, h: 1420, alt: "The AIOS App's setup: four steps, each checked as it finishes. Install what I need is done; Log in to Claude is next.", phone: { src: "/landing/phone/p-setup.webp", w: 1048, h: 1191 } };

/** The phone path's four controls on /download: UI labels with no line on the long page (the
 *  maintainer's call; kept as in round 1). */
export const PHONE_UI: Record<Locale, { send: string; copy: string; line: string; copied: string }> = {
  en: { send: "Send me the link", copy: "Copy the link", line: "Open this on your computer.", copied: "Link copied" },
  es: { send: "Envíame el enlace", copy: "Copia el enlace", line: "Ábrelo en tu computadora.", copied: "Enlace copiado" },
  pt: { send: "Me envie o link", copy: "Copie o link", line: "Abra isto no seu computador.", copied: "Link copiado" },
};
