/* The App's four setup buttons, as the App names them (aios-app renderer i18n
 * `onboarding.step.*`), and its step counter. A plain module, so server pages (/download) and the
 * client setup doors (SetupDoors) read the same list. */
import type { Locale } from "@/messages";

/** The App's four setup buttons, as the App names them, and its step counter. */
export const V: Record<Locale, { steps: string[]; stepOf: string }> = {
  en: { steps: ["Install what I need", "Log in to Claude", "Log in to GitHub", "Set up my AIOS"], stepOf: "Step 4 of 4" },
  es: { steps: ["Instalar lo que necesito", "Inicia sesión en Claude", "Inicia sesión en GitHub", "Configurar mi AIOS"], stepOf: "Paso 4 de 4" },
  pt: { steps: ["Instalar o que preciso", "Entrar no Claude", "Entrar no GitHub", "Configurar meu AIOS"], stepOf: "Passo 4 de 4" },
};
