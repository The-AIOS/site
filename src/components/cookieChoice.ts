/* The visitor's answer about analytics cookies, kept on their device only.
 * The words are legal's, approved as written: change them there first. */

import type { Locale } from "@/messages";

export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-8EBR2LPQDZ";

export const COOKIE_COPY: Record<Locale, { text: string; yes: string; no: string; settings: string }> = {
  en: {
    text: "If you accept, Google Analytics sets cookies on this site and shows us which pages are read. You can change this at the foot of the page.",
    yes: "Accept",
    no: "No thanks",
    settings: "Cookie settings",
  },
  es: {
    text: "Si aceptas, Google Analytics pone cookies en este sitio y nos muestra qué páginas se leen. Puedes cambiarlo al pie de la página.",
    yes: "Aceptar",
    no: "No, gracias",
    settings: "Configurar cookies",
  },
  pt: {
    text: "Se você aceitar, o Google Analytics coloca cookies neste site e nos mostra quais páginas são lidas. Você pode mudar isso no rodapé da página.",
    yes: "Aceitar",
    no: "Recusar",
    settings: "Configurar cookies",
  },
};

export const OPEN_EVENT = "cookie-settings";

export const CHOICE_KEY = "analytics-cookies";
const MONTHS_KEPT = 6;

export type Choice = "yes" | "no";

export function readChoice(): Choice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(CHOICE_KEY) ?? "null");
    if (saved?.choice !== "yes" && saved?.choice !== "no") return null;
    const until = new Date(saved.at);
    until.setMonth(until.getMonth() + MONTHS_KEPT);
    if (until.getTime() > Date.now()) return saved.choice;
    localStorage.removeItem(CHOICE_KEY);
  } catch {}
  return null;
}

export function saveChoice(choice: Choice) {
  try {
    localStorage.setItem(CHOICE_KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {}
}

/** True only when the host says the visitor is outside the countries where we ask.
 *  vercel.json picks the answer from the request's country. Any other result, an
 *  error included, means we ask. */
export async function mayLoadWithoutAsking(): Promise<boolean> {
  try {
    const res = await fetch("/region.json", { cache: "no-store" });
    return res.ok && (await res.json()).ask === false;
  } catch {
    return false;
  }
}

/** Google sets its cookies on the widest domain it can, so try each parent. */
export function deleteAnalyticsCookies() {
  const labels = location.hostname.split(".");
  const domains = ["", ...labels.map((_, i) => `; domain=${labels.slice(i).join(".")}`)];
  for (const name of ["_ga", `_ga_${GA_ID.replace(/^G-/, "")}`]) {
    for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}
