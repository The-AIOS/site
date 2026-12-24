/* The live scenes of /roadmap: which card has one, which one plays on each stretch, and their words.
 *
 * A scene shows what the product really does, drawn in code (src/components/roadmap/Live.tsx), with
 * made-up names no real business has. Session, command and agent names are the product's own and are
 * the same in every language. */

import type { Locale } from "@/messages";

export type SceneId = "team" | "prospect";
/** The scene each card opens. */
export const SCENE_OF: Record<string, SceneId> = { "e4-prospect": "prospect", "e5-team": "team" };
/** The card whose scene plays on the stretch itself. */
export const ON_STAGE: Record<string, string> = { "era-4": "e4-prospect", "era-5": "e5-team" };

export type SceneWords = {
  replay: string; skip: string; note: string;
  team: {
    ask: string; stage: string; chief: string; owns: { lead: string; finance: string; market: string; words: string };
    roles: { finance: string; market: string; words: string }; charter: string; yes: string; working: string; report: string;
  };
  prospect: { lenses: string; four: [string, string, string, string]; found: string; offer: string; why: string; who: string; leads: [string, string, string]; end: string };
};

export const SCENE_WORDS: Record<Locale, SceneWords> = {
  en: {
    replay: "Replay", skip: "Skip", note: "An illustration. The names and figures are made up.",
    team: {
      ask: "I want to open a small bakery. Put together a team.",
      stage: "stage: new · three jobs and one chief of staff",
      chief: "Chief of staff", roles: { finance: "Money", market: "Market", words: "Words" },
      owns: { lead: "the plan and the decisions", finance: "costs and break-even", market: "customers and location", words: "menu and launch posts" },
      charter: "The charter is in the project note. Nothing starts until you say yes.",
      yes: "Yes, launch it.", working: "working",
      report: "They report to the chief of staff, who reports to you.",
    },
    prospect: {
      lenses: "Four readings of your notes. None sees the others.",
      four: ["What you own and don't sell", "What two things make together", "What people keep asking for", "What you once set aside"],
      found: "An offering with no name yet", offer: "Baking classes for company teams", why: "Asked for 3 times since August · found by 2 of the 4",
      who: "who to offer it to", leads: ["The design studio on your street", "The language school that buys breakfast", "The gym across the square"],
      end: "Nothing was sent. You decide who hears from you.",
    },
  },
  es: {
    replay: "Repetir", skip: "Saltar", note: "Una ilustración. Los nombres y las cifras son inventados.",
    team: {
      ask: "Quiero abrir una panadería pequeña. Arma un equipo.",
      stage: "etapa: nueva · tres trabajos y un coordinador",
      chief: "Coordinador", roles: { finance: "Dinero", market: "Mercado", words: "Textos" },
      owns: { lead: "el plan y las decisiones", finance: "costos y punto de equilibrio", market: "clientes y ubicación", words: "menú y anuncios" },
      charter: "El acuerdo del equipo está en la nota del proyecto. Nada empieza hasta que digas que sí.",
      yes: "Sí, lánzalo.", working: "trabajando",
      report: "Le reportan al coordinador, y el coordinador a ti.",
    },
    prospect: {
      lenses: "Cuatro lecturas de tus notas. Ninguna ve a las otras.",
      four: ["Lo que tienes y no vendes", "Lo que dos cosas hacen juntas", "Lo que la gente te sigue pidiendo", "Lo que un día dejaste de lado"],
      found: "Una oferta que aún no tiene nombre", offer: "Clases de panadería para equipos de empresas", why: "Pedida 3 veces desde agosto · la hallaron 2 de las 4",
      who: "a quién ofrecérsela", leads: ["El estudio de diseño de tu calle", "La escuela de idiomas que compra desayunos", "El gimnasio del otro lado de la plaza"],
      end: "No se envió nada. Tú decides a quién le escribes.",
    },
  },
  pt: {
    replay: "Repetir", skip: "Pular", note: "Uma ilustração. Os nomes e os números são inventados.",
    team: {
      ask: "Quero abrir uma padaria pequena. Monte um time.",
      stage: "fase: novo · três trabalhos e um coordenador",
      chief: "Coordenador", roles: { finance: "Dinheiro", market: "Mercado", words: "Textos" },
      owns: { lead: "o plano e as decisões", finance: "custos e ponto de equilíbrio", market: "clientes e localização", words: "cardápio e anúncios" },
      charter: "O acordo do time está na nota do projeto. Nada começa até você dizer sim.",
      yes: "Sim, pode lançar.", working: "trabalhando",
      report: "Eles prestam contas ao coordenador, e o coordenador a você.",
    },
    prospect: {
      lenses: "Quatro leituras das suas notas. Nenhuma vê as outras.",
      four: ["O que você tem e não vende", "O que duas coisas fazem juntas", "O que as pessoas vivem pedindo", "O que um dia você deixou de lado"],
      found: "Uma oferta que ainda não tem nome", offer: "Aulas de pão para equipes de empresas", why: "Pedida 3 vezes desde agosto · 2 das 4 a encontraram",
      who: "a quem oferecer", leads: ["O estúdio de design da sua rua", "A escola de idiomas que compra café da manhã", "A academia do outro lado da praça"],
      end: "Nada foi enviado. Você decide para quem escrever.",
    },
  },
};
