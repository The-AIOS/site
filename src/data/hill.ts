/* The landing's pictures. Since Shipment 05 the landing's words are production's own, from
 * src/content.ts in EN, ES and PT (the maintainer, 12 Dec: the new design with the current landing
 * narrative); the mapping of every slot to its key is marketing's 06-s05-mapping.md. Nothing here is
 * copy: these are the real AIOS App captures (generic data, 2x), pre-cropped to the pane each moment
 * is about, and their alt texts, which describe the picture. ROWS frames are 4:3, cut close enough
 * that the App's type renders at 13px or more in a 480px card (row 04's page keeps its width: its
 * type is display-sized). */

import type { RoleId } from "@/data/roles";
import type { Locale } from "@/messages";

export type Frame = { src: string; w: number; h: number; alt: string };
/** A hill screen; `phone` is the same capture cut closer, so the App's type stays readable at 390px. */
export type Shot = Frame & { phone?: { src: string; w: number; h: number } };
/** A capture pair: the frame a card rests on, and earlier frames it plays once over it. */
export type Play = { rest: Frame; steps: Frame[] };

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

/** Crops of SHOTS.surface, as fractions of the frame. The hero is shown whole on wide screens and
 *  cut to the plan on a phone; the interface layer always shows the sidebar and the running terminal. */
export type Crop = { cx: number; cy: number; cw: number; ch: number };
export const SURFACE_PHONE_CROP: Crop = { cx: 0.2313, cy: 0.15, cw: 0.5813, ch: 0.725 };
export const SURFACE_APP_CROP: Crop = { cx: 0, cy: 0.32, cw: 0.58, ch: 0.68 };

const f = (src: string, alt: string, w = 1000, h = 750): Frame => ({ src, w, h, alt });

/** The ledger's ten capture pairs (#48), in its order. */
export const ROWS: Play[] = [
  { rest: f("/hill/rows/row01-2.webp", "The accountant’s folder for the month, closed and sorted by category."), steps: [f("/hill/rows/row01-1.webp", "The month’s bank exports dropped into the App, ready to sort.")] },
  { rest: f("/hill/rows/row02-3.webp", "Four agent tabs open, the proposal writer replying with its draft and what it needs."), steps: [f("/hill/rows/row02-1.webp", "One sentence describing the project, and the crew of agents proposed for it."), f("/hill/rows/row02-2.webp", "The App's Agents can handle picker, listing the crew's three tasks to dispatch.")] },
  { rest: f("/hill/rows/row03-2.webp", "The morning plan, written with what moved overnight."), steps: [f("/hill/rows/row03-1.webp", "The night’s log of what the team did while you slept.")] },
  { rest: f("/hill/rows/row04-2.webp", "The published page with the change live.", 1485, 1114), steps: [f("/hill/rows/row04-1.webp", "The message to the agent asking for a change to the site.")] },
  { rest: f("/hill/rows/row05-2.webp", "Today’s lesson, built on yesterday’s."), steps: [f("/hill/rows/row05-1.webp", "Yesterday’s language lesson, open in the App.")] },
  { rest: f("/hill/rows/row06-2.webp", "The atlas the agent built of that chapter."), steps: [f("/hill/rows/row06-1.webp", "A book chapter open in the App.")] },
  { rest: f("/hill/rows/row07-2.webp", "Coaching comments on an essay, with the grade left blank for the teacher."), steps: [f("/hill/rows/row07-1.webp", "The grading rubric open in the App.")] },
  { rest: f("/hill/rows/row08-2.webp", "The second child’s learning plan, in the same files."), steps: [f("/hill/rows/row08-1.webp", "The first child’s learning plan, in the family’s files.")] },
  { rest: f("/hill/rows/row09-2.webp", "The post drafted from that week, ready to go out."), steps: [f("/hill/rows/row09-1.webp", "The week’s receipts: what was done, gathered in one file.")] },
  { rest: f("/hill/rows/row10-2.webp", "A drafted email open in the App, unsent, waiting for you to send it."), steps: [f("/hill/rows/row10-1.webp", "The rules file that says what the agents may do alone, draft, or ask about.")] },
];

const phoneOf = (s: Shot): Frame => ({ src: s.phone!.src, w: s.phone!.w, h: s.phone!.h, alt: s.alt });

/** The gallery's nine role cards (mapping § 4): the capture that shows that role's six months. */
export const CARD_FRAMES: Record<RoleId, Play> = {
  entrepreneur: ROWS[0],
  ceo: { rest: ROWS[2].rest, steps: [] },
  exec: { rest: ROWS[1].steps[1], steps: [] },
  lawyer: { rest: phoneOf(SHOTS.lawyer), steps: [] },
  creator: { rest: phoneOf(SHOTS.writer), steps: [] },
  developer: ROWS[3],
  academic: ROWS[6],
  student: ROWS[4],
  teams: { rest: ROWS[1].rest, steps: [] },
};

/** /download's picture and the set-it-up layer's: the App's setup, four steps. */
export const SETUP_SHOT: Frame = { src: "/hill/download-setup.webp", w: 1484, h: 1420, alt: "The AIOS App's setup: four steps, each checked as it finishes. Install what I need is done; Log in to Claude is next." };

/** The phone path's four controls on /download: UI labels with no line on the long page (mapping
 *  § 3 and § 7.6, the maintainer's call at the preview). */
export const PHONE_UI: Record<Locale, { send: string; copy: string; line: string; copied: string }> = {
  en: { send: "Send me the link", copy: "Copy the link", line: "Open this on your computer.", copied: "Link copied" },
  es: { send: "Envíame el enlace", copy: "Copia el enlace", line: "Ábrelo en tu computadora.", copied: "Enlace copiado" },
  pt: { send: "Me envie o link", copy: "Copie o link", line: "Abra isto no seu computador.", copied: "Link copiado" },
};
