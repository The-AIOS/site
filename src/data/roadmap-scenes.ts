/* The live scenes of /roadmap: which card has one, which one plays on each stretch, and their words.
 *
 * A scene shows what the product really does, drawn in code (src/components/roadmap/Live.tsx), with
 * made-up names no real business has. Session, command and agent names are the product's own and are
 * the same in every language. */

import type { Locale } from "@/messages";

export type SceneId = "team" | "prospect" | "boards" | "hookg" | "cockpit" | "morning" | TalkId | "sends" | "apart";
/** Scenes told as a list of beats: who, and what. */
export type TalkId = "framework" | "vault" | "setup" | "floor" | "status" | "model";
export type Beat = [who: "you" | "aios" | "reads" | "state" | "row" | "time" | "result", text: string];
/** The scene each card opens. */
export const SCENE_OF: Record<string, SceneId> = { "e4-prospect": "prospect", "e5-team": "team", "e5-boards": "boards", "e5-hookg": "hookg", "e5-cockpit": "cockpit", "s03-morning": "morning", "e0-framework": "framework", "e1-vault": "vault", "e2-app": "setup", "e3-floor": "floor", "e4-status": "status", "s04-model": "model", "s05-sends": "sends", "s06-apart": "apart" };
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
  talk: Record<TalkId, Beat[]>;
  sends: { busy: string; ask1: string; ask2: string; wait: string; from: string; msg1: string; msg2: string; answer: string; file: string };
  apart: { open: string; hello: string; ask: string; file: string; found: string; nothing: string; others: string };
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
    talk: {
      framework: [
        ["you", "I'm meeting our flour supplier tomorrow. What should I keep in mind?"],
        ["reads", "CLAUDE.md"],
        ["reads", "declared/about_business.md"],
        ["reads", "observed/patterns.md"],
        ["aios", "You told me the contract ends in March. And I've noticed that you say yes too fast when you haven't set a limit first. What's your limit this time?"],
      ],
      vault: [
        ["time", "Evening"],
        ["you", "/aios:close-day"],
        ["aios", "Day closed. The new menu is done. The café's quote is still open, so it goes to tomorrow."],
        ["result", "Noted: you like quotes on one page."],
        ["time", "The next morning"],
        ["you", "/aios:today"],
        ["aios", "Today you ship one thing: the café's quote. Keep it to one page, the way you like them."],
      ],
      setup: [
        ["state", "Install what I need"],
        ["state", "Log in to Claude"],
        ["state", "Log in to GitHub"],
        ["state", "Set up my AIOS"],
        ["aios", "In one paragraph: who are you, what do you do, what are you building?"],
        ["you", "I run a neighborhood bakery with six people. Next year I want to open a second one."],
        ["aios", "Thank you. I've written that down in your first context file, and every session will read it."],
        ["result", "declared/about_me.md"],
      ],
      floor: [
        ["time", "A new session starts"],
        ["reads", "INTENT.md"],
        ["reads", "observed/preferences.md"],
        ["you", "Reply to the complaint about the cake that arrived late."],
        ["reads", "declared/personal_voice.md"],
        ["aios", "Here's a draft: short and warm, the way you write. I haven't sent it. Your trust contract says you read emails to customers first."],
      ],
      status: [
        ["row", "website · working"],
        ["row", "accountant · needs input"],
        ["row", "suppliers · ready"],
        ["aios", "One payment has no invoice. Should I write to the supplier?"],
        ["you", "Yes, keep it short."],
        ["state", "working"],
        ["aios", "Hello, we're missing the invoice for last week's delivery. Could you send it to us? Thank you."],
        ["state", "ready"],
        ["state", "Copy last answer"],
        ["result", "Last answer copied as plain text"],
      ],
      model: [
        ["you", "Build me a financial model for my bakery."],
        ["aios", "I've read your notes, so I'll ask only what's missing. How long do your bread subscribers stay?"],
        ["you", "Half of them are gone after six months."],
        ["aios", "That's about 11% leaving each month. I'll mark it as your estimate, until your first real month replaces it."],
        ["time", "A few questions later"],
        ["aios", "Your model is ready: five years, month by month. Cash is lowest in month nine. What moves it most is how long subscribers stay."],
        ["result", "Financial model · Google Sheet"],
      ],
    },
    sends: {
      busy: "suppliers · working",
      ask1: "Tell suppliers the flour comes on Thursday.",
      ask2: "And that the café wants 40 croissants on Friday.",
      wait: "2 messages wait until it is free",
      from: "from lead",
      msg1: "The flour comes on Thursday.",
      msg2: "The café wants 40 croissants on Friday.",
      answer: "Got both. Here is the week's plan with them in.",
      file: "Read only: suppliers opened this.",
    },
    apart: {
      open: "Open a protected session",
      hello: "This is a protected session. Commands here have no internet, and I have no connectors. Commands can still read your other files. What do you want to open?",
      ask: "This folder. Someone I don't know sent it to me.",
      file: "website-template",
      found: "It's a template for a website. I read a copy and ran nothing from it.",
      nothing: "I found nothing that looks wrong. That doesn't prove it's safe.",
      others: "Your other sessions kept working.",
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
    talk: {
      framework: [
        ["you", "Mañana me reúno con nuestro proveedor de harina. ¿Qué debo tener presente?"],
        ["reads", "CLAUDE.md"],
        ["reads", "declared/about_business.md"],
        ["reads", "observed/patterns.md"],
        ["aios", "Me contaste que el contrato termina en marzo. Y he notado que dices que sí muy rápido cuando no te pusiste un límite antes. ¿Cuál es tu límite esta vez?"],
      ],
      vault: [
        ["time", "Por la noche"],
        ["you", "/aios:close-day"],
        ["aios", "Día cerrado. El menú nuevo quedó listo. La cotización de la cafetería sigue pendiente, así que pasa a mañana."],
        ["result", "Anotado: te gustan las cotizaciones de una página."],
        ["time", "A la mañana siguiente"],
        ["you", "/aios:today"],
        ["aios", "Hoy sacas una cosa: la cotización de la cafetería. En una página, como te gustan."],
      ],
      setup: [
        ["state", "Instalar lo que necesito"],
        ["state", "Inicia sesión en Claude"],
        ["state", "Inicia sesión en GitHub"],
        ["state", "Configurar mi AIOS"],
        ["aios", "En un párrafo: ¿quién eres, qué haces y qué estás construyendo?"],
        ["you", "Tengo una panadería de barrio con seis personas. El próximo año quiero abrir otra."],
        ["aios", "Gracias. Lo anoté en tu primer archivo de contexto, y cada sesión lo va a leer."],
        ["result", "declared/about_me.md"],
      ],
      floor: [
        ["time", "Empieza una sesión nueva"],
        ["reads", "INTENT.md"],
        ["reads", "observed/preferences.md"],
        ["you", "Contesta la queja por el pastel que llegó tarde."],
        ["reads", "declared/personal_voice.md"],
        ["aios", "Aquí tienes un borrador: breve y cálido, como escribes tú. No lo envié. Tu contrato de confianza dice que tú lees primero los correos a clientes."],
      ],
      status: [
        ["row", "website · trabajando"],
        ["row", "accountant · necesita tu respuesta"],
        ["row", "suppliers · listo"],
        ["aios", "Un pago no tiene factura. ¿Le escribo al proveedor?"],
        ["you", "Sí, que sea breve."],
        ["state", "trabajando"],
        ["aios", "Hola, nos falta la factura de la entrega de la semana pasada. ¿Nos la pueden enviar? Gracias."],
        ["state", "listo"],
        ["state", "Copiar la última respuesta"],
        ["result", "Última respuesta copiada como texto simple"],
      ],
      model: [
        ["you", "Hazme un modelo financiero para mi panadería."],
        ["aios", "Ya leí tus notas, así que solo pregunto lo que falta. ¿Cuánto tiempo se quedan tus suscriptores de pan?"],
        ["you", "La mitad ya no está a los seis meses."],
        ["aios", "Eso es cerca del 11% que se va cada mes. Lo marco como estimación tuya, hasta que tu primer mes real la reemplace."],
        ["time", "Unas preguntas después"],
        ["aios", "Tu modelo está listo: cinco años, mes a mes. El mes nueve es el de menos caja. Lo que más la mueve es cuánto se quedan los suscriptores."],
        ["result", "Modelo financiero · Hoja de Google"],
      ],
    },
    sends: {
      busy: "suppliers · trabajando",
      ask1: "Dile a suppliers que la harina llega el jueves.",
      ask2: "Y que la cafetería quiere 40 croissants el viernes.",
      wait: "2 mensajes esperan a que se libere",
      from: "de lead",
      msg1: "La harina llega el jueves.",
      msg2: "La cafetería quiere 40 croissants el viernes.",
      answer: "Recibí los dos. Aquí está el plan de la semana, ya con ellos.",
      file: "Sólo lectura: lo abrió suppliers.",
    },
    apart: {
      open: "Abrir una sesión protegida",
      hello: "Esta es una sesión protegida. Aquí los comandos no tienen internet y yo no tengo conectores. Los comandos sí pueden leer tus otros archivos. ¿Qué quieres abrir?",
      ask: "Esta carpeta. Me la mandó alguien que no conozco.",
      file: "website-template",
      found: "Es una plantilla para un sitio web. Leí una copia y no ejecuté nada de ella.",
      nothing: "No encontré nada que se vea mal. Eso no prueba que sea segura.",
      others: "Tus otras sesiones siguieron trabajando.",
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
    talk: {
      framework: [
        ["you", "Amanhã tenho reunião com o nosso fornecedor de farinha. O que devo ter em mente?"],
        ["reads", "CLAUDE.md"],
        ["reads", "declared/about_business.md"],
        ["reads", "observed/patterns.md"],
        ["aios", "Você me contou que o contrato termina em março. E notei que você diz sim rápido demais quando não definiu um limite antes. Qual é o seu limite desta vez?"],
      ],
      vault: [
        ["time", "À noite"],
        ["you", "/aios:close-day"],
        ["aios", "Dia fechado. O cardápio novo ficou pronto. O orçamento da cafeteria continua pendente, então passa para amanhã."],
        ["result", "Anotado: você gosta de orçamentos de uma página."],
        ["time", "Na manhã seguinte"],
        ["you", "/aios:today"],
        ["aios", "Hoje você entrega uma coisa: o orçamento da cafeteria. Em uma página, do jeito que você gosta."],
      ],
      setup: [
        ["state", "Instalar o que eu preciso"],
        ["state", "Entrar no Claude"],
        ["state", "Entrar no GitHub"],
        ["state", "Configurar meu AIOS"],
        ["aios", "Em um parágrafo: quem é você, o que faz e o que está construindo?"],
        ["you", "Tenho uma padaria de bairro com seis pessoas. No ano que vem quero abrir outra."],
        ["aios", "Certo. Anotei isso no seu primeiro arquivo de contexto, e cada sessão vai lê-lo."],
        ["result", "declared/about_me.md"],
      ],
      floor: [
        ["time", "Uma nova sessão começa"],
        ["reads", "INTENT.md"],
        ["reads", "observed/preferences.md"],
        ["you", "Responda à reclamação do bolo que chegou atrasado."],
        ["reads", "declared/personal_voice.md"],
        ["aios", "Aqui está um rascunho: curto e caloroso, do jeito que você escreve. Não enviei. O seu contrato de confiança diz que você lê primeiro os e-mails para clientes."],
      ],
      status: [
        ["row", "website · trabalhando"],
        ["row", "accountant · precisa de resposta"],
        ["row", "suppliers · pronto"],
        ["aios", "Um pagamento está sem fatura. Escrevo ao fornecedor?"],
        ["you", "Sim, seja breve."],
        ["state", "trabalhando"],
        ["aios", "Olá, falta a fatura da entrega da semana passada. Podem enviá-la para nós? Obrigado."],
        ["state", "pronto"],
        ["state", "Copiar a última resposta"],
        ["result", "Última resposta copiada como texto simples"],
      ],
      model: [
        ["you", "Faça um modelo financeiro para a minha padaria."],
        ["aios", "Já li as suas notas, então só pergunto o que falta. Quanto tempo ficam os seus assinantes de pão?"],
        ["you", "Metade já saiu depois de seis meses."],
        ["aios", "Isso dá cerca de 11% saindo por mês. Marco como estimativa sua, até o seu primeiro mês real substituí-la."],
        ["time", "Algumas perguntas depois"],
        ["aios", "O seu modelo está pronto: cinco anos, mês a mês. O mês nove é o de menos caixa. O que mais mexe nele é quanto tempo os assinantes ficam."],
        ["result", "Modelo financeiro · Planilha do Google"],
      ],
    },
    sends: {
      busy: "suppliers · trabalhando",
      ask1: "Diga à suppliers que a farinha chega na quinta.",
      ask2: "E que a cafeteria quer 40 croissants na sexta.",
      wait: "2 mensagens esperam até ela ficar livre",
      from: "de lead",
      msg1: "A farinha chega na quinta.",
      msg2: "A cafeteria quer 40 croissants na sexta.",
      answer: "Recebi as duas. Aqui está o plano da semana, já com elas.",
      file: "Somente leitura: suppliers abriu isto.",
    },
    apart: {
      open: "Abrir uma sessão protegida",
      hello: "Esta é uma sessão protegida. Aqui os comandos não têm internet e eu não tenho conectores. Os comandos ainda podem ler os seus outros arquivos. O que você quer abrir?",
      ask: "Esta pasta. Quem me mandou foi alguém que não conheço.",
      file: "website-template",
      found: "É um modelo de site. Li uma cópia e não executei nada dela.",
      nothing: "Não encontrei nada que pareça errado. Isso não prova que seja segura.",
      others: "As suas outras sessões continuaram trabalhando.",
    },
  },
};
