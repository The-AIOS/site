/* The live scenes of /roadmap: which card has one, which one plays on each stretch, and their words.
 *
 * A scene shows what the product really does, drawn in code (src/components/roadmap/Live.tsx), with
 * made-up names no real business has. Session, command and agent names are the product's own and are
 * the same in every language. */

import type { Locale } from "@/messages";

export type SceneId = "team" | "prospect" | "boards" | "hookg" | "cockpit" | "morning";
/** The scene each card opens. */
export const SCENE_OF: Record<string, SceneId> = { "e4-prospect": "prospect", "e5-team": "team", "e5-boards": "boards", "e5-hookg": "hookg", "e5-cockpit": "cockpit", "s03-morning": "morning" };
/** The card whose scene plays on the stretch itself. */
export const ON_STAGE: Record<string, string> = { "era-4": "e4-prospect", "era-5": "e5-team" };

export type SceneWords = {
  replay: string; skip: string; note: string;
  team: {
    ask: string; charter: string; lead: { role: string; owns: string }; market: { role: string; owns: string }; costs: { role: string; owns: string };
    launch: string; yes: string; working: string;
  };
  prospect: { lenses: string; four: [string, string, string, string]; found: string; offer: string; why: string; pick: string; who: string; leads: [string, string, string]; end: string };
  boards: { ask: string; done: string; yes: string; card: string; rows: [string, string, string]; at: [string, string]; later: string; card2: string; rows2: [string, string] };
  hookg: { ask: string; label: string; worn: string; off: string; draft: string; end: string };
  cockpit: { bar: string; to: string; ask: string; answer: string; next: string };
  morning: { ask: string; reads: [string, string, string, string]; ship: string; slack: string; end: string };
};

export const SCENE_WORDS: Record<Locale, SceneWords> = {
  en: {
    replay: "Replay", skip: "Skip", note: "An illustration with a made-up business, not a recording. Your AIOS answers in its own words.",
    team: {
      ask: "I want to open a second bakery next year. Put together a team for it.",
      charter: "Here is the team I'd start with. Its charter: open the second bakery without hurting the first.",
      lead: { role: "Chief of staff", owns: "owns the plan and reports to you" },
      market: { role: "Research", owns: "compares three neighborhoods" },
      costs: { role: "Finance", owns: "works out what opening will cost" },
      launch: "Launch this team? Say yes, or tell me what to change.",
      yes: "Yes.", working: "working",
    },
    prospect: {
      lenses: "Four readings of your notes. None sees the others.",
      four: ["What you own and don't sell", "What two things make together", "What people keep asking for", "What you once set aside"],
      found: "An offering with no name yet", offer: "Baking classes for company teams", why: "Asked for 3 times since August · found by 2 of the 4",
      pick: "That one. Who could I offer it to?", who: "scored on fit, need, reach and timing", leads: ["The design studio on your street", "The language school that buys breakfast", "The gym across the square"],
      end: "Nothing was sent. You decide who hears from you.",
    },
    boards: {
      ask: "Put what's waiting on me on my sidebar.",
      done: "It's on your sidebar. Shall I refresh it every hour?", yes: "Yes.",
      card: "Waiting on me", rows: ["Flour order: approve today", "The café: wants its quote", "Two job applications: to read"], at: ["updated 9:00", "updated 10:00"],
      later: "An hour later. You've approved the flour order.",
      card2: "This week's orders", rows2: ["Cakes: 12", "Boxes of bread: 22"],
    },
    hookg: {
      ask: "A client hasn't paid their invoice. Help me write a reminder.",
      label: "Suggested agent", worn: "Your AIOS put the invoice-tracker hat on and kept going.", off: "Take it off",
      draft: "Hi, a quick reminder that last month's invoice is still open. Could you tell me when to expect the payment? Thank you.",
      end: "It's a draft. You decide when it goes.",
    },
    cockpit: {
      bar: "Ask AIOS anything…",
      to: "New session",
      ask: "What did I decide about the oven?",
      answer: "To repair it, and look at a new one in spring. Your reason: the second bakery comes first.",
      next: "Remind me of it in March.",
    },
    morning: {
      ask: "Plan my day, and tell me what I missed on Slack.",
      reads: ["calendar", "mail", "notes", "Slack"],
      ship: "Today you ship one thing: the café's quote, before your 11:00 tasting.",
      slack: "Two things on Slack wait for you: who opens on Saturday, and the photos for the new menu.",
      end: "Saved as today's note",
    },
  },
  es: {
    replay: "Repetir", skip: "Saltar", note: "Una ilustración con un negocio inventado, no una grabación. Tu AIOS responde con sus propias palabras.",
    team: {
      ask: "Quiero abrir otra panadería el próximo año. Arma un equipo para eso.",
      charter: "Este es el equipo con el que yo empezaría. Su acuerdo: abrir la segunda panadería sin descuidar la primera.",
      lead: { role: "Coordinador", owns: "lleva el plan y te reporta a ti" },
      market: { role: "Investigación", owns: "compara tres barrios" },
      costs: { role: "Finanzas", owns: "calcula cuánto costará abrir" },
      launch: "¿Lanzo este equipo? Di que sí, o dime qué cambiar.",
      yes: "Sí.", working: "trabajando",
    },
    prospect: {
      lenses: "Cuatro lecturas de tus notas. Ninguna ve a las otras.",
      four: ["Lo que tienes y no vendes", "Lo que sale de juntar dos cosas", "Lo que la gente te sigue pidiendo", "Lo que un día dejaste de lado"],
      found: "Una oferta que aún no tiene nombre", offer: "Clases de panadería para equipos de empresas", why: "Pedida 3 veces desde agosto · la encontraron 2 de las 4",
      pick: "Esa. ¿A quién se la podría ofrecer?", who: "calificados por encaje, necesidad, cercanía y momento", leads: ["El estudio de diseño de tu calle", "La escuela de idiomas que compra desayunos", "El gimnasio del otro lado de la plaza"],
      end: "No se envió nada. Tú decides a quién le escribes.",
    },
    boards: {
      ask: "Pon en mi barra lateral lo que espera mi respuesta.",
      done: "La tarjeta ya está en tu barra lateral. ¿La actualizo cada hora?", yes: "Sí.",
      card: "Espera mi respuesta", rows: ["Pedido de harina: aprobar hoy", "La cafetería: quiere su cotización", "Dos solicitudes de empleo: por leer"], at: ["actualizada a las 9:00", "actualizada a las 10:00"],
      later: "Una hora después. Ya aprobaste el pedido de harina.",
      card2: "Pedidos de la semana", rows2: ["Pasteles: 12", "Cajas de pan: 22"],
    },
    hookg: {
      ask: "Un cliente no ha pagado su factura. Ayúdame a escribirle.",
      label: "Agente sugerido", worn: "Tu AIOS se puso el sombrero de invoice-tracker y siguió trabajando.", off: "Quitárselo",
      draft: "Hola, te recuerdo que la factura del mes pasado sigue pendiente. ¿Me dices para cuándo sería el pago? Gracias.",
      end: "Es un borrador. Tú decides cuándo sale.",
    },
    cockpit: {
      bar: "Pídele algo a AIOS…",
      to: "Sesión nueva",
      ask: "¿Qué decidí sobre el horno?",
      answer: "Repararlo, y ver uno nuevo en primavera. Tu razón: primero va la segunda panadería.",
      next: "Recuérdamelo en marzo.",
    },
    morning: {
      ask: "Planea mi día, y dime qué no he leído en Slack.",
      reads: ["calendario", "correo", "notas", "Slack"],
      ship: "Hoy sacas una cosa: la cotización de la cafetería, antes de tu degustación de las 11:00.",
      slack: "En Slack te esperan dos cosas: quién abre el sábado y las fotos del menú nuevo.",
      end: "Guardado como la nota de hoy",
    },
  },
  pt: {
    replay: "Repetir", skip: "Pular", note: "Uma ilustração com um negócio inventado, não uma gravação. O seu AIOS responde com as próprias palavras.",
    team: {
      ask: "Quero abrir outra padaria no ano que vem. Monte um time para isso.",
      charter: "Este é o time com que eu começaria. O acordo dele: abrir a segunda padaria sem descuidar da primeira.",
      lead: { role: "Coordenador", owns: "cuida do plano e responde a você" },
      market: { role: "Pesquisa", owns: "compara três bairros" },
      costs: { role: "Finanças", owns: "calcula quanto vai custar abrir" },
      launch: "Lanço este time? Diga sim, ou diga o que mudar.",
      yes: "Sim.", working: "trabalhando",
    },
    prospect: {
      lenses: "Quatro leituras das suas notas. Nenhuma vê as outras.",
      four: ["O que você tem e não vende", "O que sai de juntar duas coisas", "O que as pessoas vivem pedindo", "O que um dia você deixou de lado"],
      found: "Uma oferta que ainda não tem nome", offer: "Aulas de panificação para equipes de empresas", why: "Pedida 3 vezes desde agosto · encontrada por 2 das 4",
      pick: "Essa. Para quem eu poderia oferecer?", who: "pontuados por encaixe, necessidade, proximidade e momento", leads: ["O estúdio de design da sua rua", "A escola de idiomas que compra café da manhã", "A academia do outro lado da praça"],
      end: "Nada foi enviado. Você decide para quem escrever.",
    },
    boards: {
      ask: "Ponha na minha barra lateral o que espera a minha resposta.",
      done: "O cartão já está na sua barra lateral. Atualizo de hora em hora?", yes: "Sim.",
      card: "Espera a minha resposta", rows: ["Pedido de farinha: aprovar hoje", "A cafeteria: quer o orçamento", "Dois currículos: para ler"], at: ["atualizado às 9h", "atualizado às 10h"],
      later: "Uma hora depois. Você já aprovou o pedido de farinha.",
      card2: "Pedidos da semana", rows2: ["Bolos: 12", "Caixas de pão: 22"],
    },
    hookg: {
      ask: "Um cliente não pagou a fatura. Ajude-me a escrever para ele.",
      label: "Agente sugerido", worn: "Seu AIOS pôs o chapéu de invoice-tracker e seguiu trabalhando.", off: "Tirar",
      draft: "Olá! Passando para lembrar que a fatura do mês passado ainda está em aberto. Você consegue me dizer quando sai o pagamento? Agradeço desde já.",
      end: "É um rascunho. Você decide quando ele sai.",
    },
    cockpit: {
      bar: "Peça algo ao AIOS…",
      to: "Nova sessão",
      ask: "O que eu decidi sobre o forno?",
      answer: "Consertar, e ver um novo na primavera. O seu motivo: a segunda padaria vem primeiro.",
      next: "Lembre-me disso em março.",
    },
    morning: {
      ask: "Planeje o meu dia, e diga o que eu não li no Slack.",
      reads: ["calendário", "e-mail", "notas", "Slack"],
      ship: "Hoje você entrega uma coisa: o orçamento da cafeteria, antes da sua degustação das 11h.",
      slack: "No Slack, duas coisas esperam você: quem abre no sábado e as fotos do cardápio novo.",
      end: "Salvo como a nota de hoje",
    },
  },
};
