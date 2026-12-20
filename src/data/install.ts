/* /install — the install guide, the site's one front door for installing (site#27, #25).
 *
 * Listed and indexed. Its short top section is the old pre-workshop sheet, which links
 * forward to /climb; the climb still does not link back.
 *
 * Written from the App's own source (onboarding steps, button labels, the setup scripts)
 * and the framework's SETUP.md and opening interview, and stamped with CHECKED. The build
 * fails when RELEASED names a newer App than CHECKED. Reading these facts from the App's
 * published setup contract (aios-app#217, aios#402), with an issue opened on drift, comes
 * in Shipment 07.
 *
 * The install line is NOT written here: InstallPage imports SETUP_LINE from HomePage so the
 * two can never drift. Download links come from src/downloads.ts via DownloadPanel.
 *
 * Parity: one type, three objects; a missing key in any locale fails the build. */

import type { Metadata } from "next";
import type { Locale } from "@/messages";
import { RELEASED } from "@/downloads";

type Need = { t: string; b: string };
/* One step of a door: a title, what happens, and the notes a reader may need on the way. */
type Step = { t: string; b: string; notes?: string[] };
type Trouble = { when: string; fix: string };

/* The App and framework this guide was checked against, button by button (site#27). The build fails
 * when RELEASED names a newer App than this: the page must be re-checked, then this moves. */
export const CHECKED = { app: "0.21.0", framework: "v0.8.27" } as const;

export type InstallCopy = {
  meta: { title: string; description: string };
  eyebrow: string;
  h1: [string, string, string];
  lede: string;
  /* "{app}" and "{framework}" are filled from CHECKED. */
  checked: string;
  workshop: { title: string; body: string; cta: string };
  needsTitle: string;
  needs: [Need, Need, Need];
  pathsTitle: string;
  app: { name: string; steps: [Step, Step, Step, Step] };
  cli: { name: string; steps: [string, string, string, string] };
  done: { title: string; body: string; how: string; after: string };
  trouble: { title: string; lead: string; rows: Trouble[] };
  next: { lead: string; cta: string };
  labels: { copy: string; copied: string };
  back: string;
};

const en: InstallCopy = {
  meta: {
    title: "Install the AIOS",
    description: "Install the AIOS App on Mac, Windows or Linux: what you need, the four setup steps in plain words, how you know it worked, and what to do when something gets in the way.",
  },
  eyebrow: "Install",
  h1: ["Install the AIOS ", "in four steps", "."],
  lede:
    "About fifteen minutes, most of it a conversation. You need a paid Claude plan and a computer; the App installs the rest and asks before it changes anything.",
  checked: "Checked against AIOS App {app} and framework {framework}.",
  workshop: {
    title: "Coming to a workshop?",
    body: "Install it the evening before. It saves the first hour of Day 1. You are ready when a named session greets you as itself (the last step on this page).",
    cta: "After that, the climb →",
  },
  needsTitle: "What you need",
  needs: [
    { t: "A paid Claude plan: Pro or Max", b: "Required. Claude is the intelligence behind every plan, agent and session here, and Claude Code needs a paid plan." },
    {
      t: "A computer",
      b: "Mac (one installer for Apple silicon and Intel), signed and notarized. Windows (x64), signed. Linux (x64), as an AppImage or a .deb. The Windows installer is signed by Pulsar Labs: if Windows warns the first time, More info should name Pulsar Labs as the publisher; if it says Unknown publisher, do not run it.",
    },
    { t: "A GitHub account, if you want a backup", b: "Optional. It keeps every version of your vault in a private place you own. You can skip it and connect it any time later." },
  ],
  pathsTitle: "Pick your door",
  app: {
    name: "The AIOS App",
    steps: [
      {
        t: "Install what I need",
        b: "Download the App and open it. One click installs the free, standard tools AI needs to do things on your computer (Git, Node.js, Python, GitHub's command-line tool, Obsidian for your notes, and Claude Code) and skips what you already have. Safe to run again.",
        notes: [
          "On Windows you may see two more buttons. “Allow my PowerShell profile to run” lets the setup scripts run for your user. “Add Claude to my PATH” makes Claude Code findable from any window.",
          "On Linux this step does not install for you yet. It prints one line for your package manager (apt, dnf or pacman) to run yourself; then press Re-check.",
        ],
      },
      {
        t: "Log in to Claude",
        b: "Sign in with your paid Claude plan. Every session after this runs on your own account.",
      },
      {
        t: "Log in to GitHub",
        b: "Optional. Your agents will write a lot, quickly, so a private backup that remembers every version is worth having from day one.",
        notes: [
          "“Skip for now” works. To back up later, tell any session “connect my vault to GitHub”.",
          "“Use a token instead…” takes a GitHub personal access token, kept in your system's credential store.",
          "“Having problems? Let Claude help” opens a session that walks you through it and asks before every command.",
        ],
      },
      {
        t: "Set up my AIOS",
        b: "A guided conversation sets up your vault and learns who you are. You answer in plain words; it asks before it changes anything.",
        notes: [
          "First choose “Start fresh” (your first AIOS) or “Clone my existing AIOS vault…” (another computer of yours, or a teammate's vault).",
          "It offers to run this one conversation on a stronger model. Take it: this conversation writes the context every later session reads.",
          "If it asks you to type /add-dir followed by a folder path, type that, then type done so it carries on. Claude does not see the /add-dir itself.",
          "Pick the 5-minute start: who you are, how you work, a light trust contract, then your first daily plan. The full tour is one sentence away whenever you want it.",
          "It ends with “Welcome to The AIOS. 🌊” and your first plan for today. Connectors (calendar, mail, Slack and the rest) come after, one at a time.",
        ],
      },
    ],
  },
  cli: {
    name: "Already have Claude Code?",
    steps: [
      "Open any terminal and start a Claude Code session.",
      "Paste this line. It clones the framework, installs everything you need including the AIOS Glass extension, and asks your consent at every step.",
      "Say yes as it goes. Claude reads SETUP.md and walks every choice — each step asks your consent. About 5 minutes.",
      "Have the opening conversation: who you are, how you work, and a trust contract — then your first daily plan. About 5 minutes.",
    ],
  },
  done: {
    title: "You’re in when…",
    body: "A named session greets you as itself.",
    how: "In the App, click “Spawn a session”, paste this name and press Enter (or open a new terminal and paste: spawn lawyer):",
    after: "If lawyer answers as your lawyer, you’re done. Any name you would say out loud works — it keeps that identity every time you open it. Lost at any point? Tell a session “I’m lost”.",
  },
  trouble: {
    title: "If something gets in the way",
    lead: "Start with the App's own button, “Having issues? Click here”. It checks what is in the way on this computer, fixes what it can in a terminal you can watch, and “Copy a report to send” gives you something to paste to whoever is helping you.",
    rows: [
      {
        when: "Windows: your antivirus blocks the setup script",
        fix: "Some antivirus tools flag the setup script by its behaviour. Allow the file in your antivirus, then press Re-check. Or install Git and Claude Code yourself, then press Re-check.",
      },
      {
        when: "Windows: “A policy set by your organization does not allow PowerShell scripts”",
        fix: "A work-managed computer can forbid scripts. Ask your administrator, or use a computer you manage yourself.",
      },
      {
        when: "Setup says it did not run a file because of its signature",
        fix: "The App runs only its own signed setup scripts. Reinstall the App from this page's download and try again.",
      },
      {
        when: "Linux: step 1 printed a command instead of installing",
        fix: "That is expected. Run the printed line in a terminal, then reopen the App and press Re-check.",
      },
      {
        when: "Claude is installed but the App cannot find it",
        fix: "On Windows press “Add Claude to my PATH”. Anywhere, open a new terminal window and press Re-check.",
      },
      {
        when: "GitHub sign-in will not finish",
        fix: "Press “Skip for now” and carry on; nothing else depends on it. Later, “Having problems? Let Claude help” or “Use a token instead…”.",
      },
    ],
  },
  next: { lead: "Installed, and greeted by name? Then the climb is next.", cta: "Start the climb →" },
  labels: { copy: "Copy", copied: "Copied" },
  back: "the-aios.com",
};

/* Marks every string of a copy object "[EN] ", for a locale whose translation is still owed. */
function placeholders<T>(x: T): T {
  if (typeof x === "string") return ("[EN] " + x) as T;
  if (Array.isArray(x)) return x.map(placeholders) as T;
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, placeholders(v)])) as T;
  return x;
}

/* es: the sections new in site#27 are English, marked "[EN] ", until aios-marketing writes them.
 * A production build refuses any marked string (see the check below). */
const es: InstallCopy = {
  ...placeholders(en),
  cli: {
    name: "¿Ya tienes Claude Code?",
    steps: [
      "Abre cualquier terminal e inicia una sesión de Claude Code.",
      "Pega esta línea. Clona el framework, instala todo lo que necesitas incluyendo la extensión AIOS Glass, y pide tu consentimiento en cada paso.",
      "Acepta conforme avanza. Claude lee SETUP.md y guía cada decisión — cada paso pide tu consentimiento. Unos 5 minutos.",
      "Ten la conversación inicial: quién eres, cómo trabajas y un contrato de confianza — y luego tu primer plan diario. Unos 5 minutos.",
    ],
  },
  done: {
    title: "Ya estás dentro cuando…",
    body: "Una sesión con nombre te saluda como sí misma.",
    how: "En la App, haz clic en “Spawn a session”, pega este nombre y presiona Enter (o abre una terminal nueva y pega: spawn lawyer):",
    after: "Si lawyer te responde como tu abogado, listo. Sirve cualquier nombre que dirías en voz alta — conserva esa identidad cada vez que la abres.",
  },
  labels: { copy: "Copiar", copied: "Copiado" },
  back: "the-aios.com",
};

/* pt: the sections new in site#27 are English, marked "[EN] ", until aios-marketing writes them.
 * A production build refuses any marked string (see the check below). */
const pt: InstallCopy = {
  ...placeholders(en),
  cli: {
    name: "Já tem o Claude Code?",
    steps: [
      "Abra qualquer terminal e inicie uma sessão do Claude Code.",
      "Cole esta linha. Ele clona o framework, instala tudo o que você precisa incluindo a extensão AIOS Glass, e pede seu consentimento em cada passo.",
      "Aceite conforme avança. O Claude lê o SETUP.md e guia cada decisão — cada passo pede seu consentimento. Uns 5 minutos.",
      "Faça a conversa inicial: quem você é, como trabalha e um contrato de confiança — e depois o seu primeiro plano diário. Uns 5 minutos.",
    ],
  },
  done: {
    title: "Você está dentro quando…",
    body: "Uma sessão com nome cumprimenta você como ela mesma.",
    how: "No App, clique em “Spawn a session”, cole este nome e aperte Enter (ou abra um terminal novo e cole: spawn lawyer):",
    after: "Se o lawyer responder como o seu advogado, pronto. Qualquer nome que você diria em voz alta funciona — ela mantém essa identidade toda vez que você a abre.",
  },
  labels: { copy: "Copiar", copied: "Copiado" },
  back: "the-aios.com",
};

export const INSTALL: Record<Locale, InstallCopy> = { en, es, pt };

/* A newer App than the one this guide was checked against: re-check every step, then move CHECKED. */
function newer(a: string, b: string): boolean {
  const pa = a.replace(/^v/, "").split(".").map(Number), pb = b.replace(/^v/, "").split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) > (pb[i] ?? 0);
  return false;
}
if (newer(RELEASED.app, CHECKED.app)) {
  throw new Error(`/install was checked against App ${CHECKED.app}, but RELEASED names ${RELEASED.app}: re-check the guide, then move CHECKED in src/data/install.ts`);
}

/* An owed translation never reaches production: a marked "[EN] " string fails that build. */
if (process.env.VERCEL_ENV === "production") {
  const marked = (x: unknown): boolean =>
    typeof x === "string" ? x.startsWith("[EN] ") : Array.isArray(x) ? x.some(marked) : !!x && typeof x === "object" && Object.values(x).some(marked);
  for (const l of ["es", "pt"] as const) if (marked(INSTALL[l])) throw new Error(`/install: the ${l} guide still has English placeholders`);
}

export const INSTALL_PATHS: Record<Locale, string> = { en: "/install", es: "/es/install", pt: "/pt/install" };

/* Indexed: this is the install guide (site#27). hreflang between the three /install pages. */
export function installMetadata(locale: Locale): Metadata {
  const { title, description } = INSTALL[locale].meta;
  const url = `https://www.the-aios.com${INSTALL_PATHS[locale]}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: "https://www.the-aios.com/install",
        es: "https://www.the-aios.com/es/install",
        "pt-BR": "https://www.the-aios.com/pt/install",
      },
    },
    openGraph: { title, description, url, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The AIOS" }] },
  };
}
