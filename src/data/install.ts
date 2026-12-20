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
    { t: "A paid Claude plan", b: "Required. Claude is the intelligence behind every plan, agent and session here, and a paid Claude plan is the one thing the App cannot bring along for you." },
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
        b: "Download the App and open it. One click installs the free, standard tools AI needs to do things on your computer (Git, Node.js, Python and uv, GitHub's command-line tool, Obsidian for your notes, and Claude Code) and skips what you already have. Safe to run again.",
        notes: [
          "On Windows you may see two more buttons. “Allow my PowerShell profile to run” lets the setup scripts run for your user. “Add Claude to my PATH” makes Claude Code findable from any window.",
          "On Linux this step does not install for you yet. It prints the commands for you to run yourself: one for your package manager (apt, dnf or pacman), then uv, Claude Code and Obsidian. Run them, then press “Re-check”.",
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
          "It offers to run this one conversation on a stronger model. Take it: this conversation writes the context every later session reads, and your default model stays as it is.",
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
        when: "Windows: SmartScreen says “Windows protected your PC”",
        fix: "Each new version starts with no download history. Choose More info → Run anyway, once More info names the publisher given under What you need. On a managed machine, policy may block it outright; ask whoever runs the machine.",
      },
      {
        when: "Windows: the download errors, or setup sits on a download",
        fix: "Security software (McAfee, AVG/Avast and others) can hold a new file without saying so. Check the file's publisher as under What you need, allow it from the antivirus's quarantine or history, and run setup again; prefer that to pausing your protection. Setup gives each download a time limit and names the file it was waiting for.",
      },
      {
        when: "Windows: “A policy set by your organization does not allow PowerShell scripts”",
        fix: "A work-managed computer can forbid scripts, and the App cannot change that. Ask your administrator to allow RemoteSigned, or install the tools from their own download pages, then press “Re-check”.",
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
        fix: "On Windows press “Add Claude to my PATH”, then quit and reopen the App: Windows needs that before it can see newly installed tools. Anywhere, open a new terminal window and press “Re-check”.",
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

const es: InstallCopy = {
  meta: {
    title: "Instala el AIOS",
    description: "Instala la AIOS App en Mac, Windows o Linux: qué necesitas, los cuatro pasos de la configuración en palabras llanas, cómo sabes que funcionó y qué hacer cuando algo se atraviesa.",
  },
  eyebrow: "Instalar",
  h1: ["Instala el AIOS ", "en cuatro pasos", "."],
  lede:
    "Unos quince minutos, casi todos de conversación. Necesitas un plan de pago de Claude y una computadora; la App instala lo demás y pregunta antes de cambiar algo.",
  checked: "Verificado con la AIOS App {app} y el framework {framework}.",
  workshop: {
    title: "¿Vienes a un taller?",
    body: "Instálalo la noche anterior. Ahorra la primera hora del Día 1. Estás listo cuando una sesión con nombre te saluda como sí misma (el último paso de esta página).",
    cta: "Después, la escalada →",
  },
  needsTitle: "Qué necesitas",
  needs: [
    { t: "Un plan de pago de Claude", b: "Obligatorio. Claude es la inteligencia detrás de cada plan, agente y sesión aquí, y un plan de pago de Claude es lo único que la App no puede traer por ti." },
    {
      t: "Una computadora",
      b: "Mac (un solo instalador para Apple silicon e Intel), firmado y notarizado. Windows (x64), firmado. Linux (x64), como AppImage o .deb. El instalador de Windows está firmado por Pulsar Labs: si Windows avisa la primera vez, Más información debe nombrar a Pulsar Labs como editor; si dice Editor desconocido, no lo ejecutes.",
    },
    { t: "Una cuenta de GitHub, si quieres respaldo", b: "Opcional. Guarda cada versión de tu vault en un lugar privado que es tuyo. Puedes saltarlo y conectarlo cuando quieras." },
  ],
  pathsTitle: "Elige tu puerta",
  app: {
    name: "La AIOS App",
    steps: [
      {
        t: "Instalar lo que necesito",
        b: "Descarga la App y ábrela. Un clic instala las herramientas gratuitas y estándar que la IA necesita para hacer cosas en tu computadora (Git, Node.js, Python y uv, la herramienta de línea de comandos de GitHub, Obsidian para tus notas y Claude Code) y se salta lo que ya tengas. Puedes volver a ejecutarlo sin problema.",
        notes: [
          "En Windows puedes ver dos botones más. “Permitir que mi perfil de PowerShell se ejecute” deja que los scripts de configuración corran para tu usuario. “Agregar Claude a mi PATH” hace que Claude Code se encuentre desde cualquier ventana.",
          "En Linux este paso todavía no instala por ti. Imprime los comandos para que los ejecutes tú: uno para tu gestor de paquetes (apt, dnf o pacman) y luego uv, Claude Code y Obsidian. Ejecútalos y presiona “Volver a verificar”.",
        ],
      },
      {
        t: "Inicia sesión en Claude",
        b: "Entra con tu plan de pago de Claude. Cada sesión a partir de aquí corre en tu propia cuenta.",
      },
      {
        t: "Inicia sesión en GitHub",
        b: "Opcional. Tus agentes van a escribir mucho y rápido, así que un respaldo privado que recuerda cada versión vale la pena desde el primer día.",
        notes: [
          "“Omitir por ahora” funciona. Para respaldar después, dile a cualquier sesión “conecta mi vault a GitHub”.",
          "“Usar un token en su lugar…” toma un token de acceso personal de GitHub, guardado en el almacén de credenciales de tu sistema.",
          "“¿Problemas? Deja que Claude te ayude” abre una sesión que te guía y pregunta antes de cada comando.",
        ],
      },
      {
        t: "Configurar mi AIOS",
        b: "Una conversación guiada configura tu vault y aprende quién eres. Contestas en palabras llanas; pregunta antes de cambiar algo.",
        notes: [
          "Primero elige “Empezar desde cero” (tu primer AIOS) o “Clonar mi bóveda AIOS existente…” (otra computadora tuya, o el vault de un compañero de equipo).",
          "Te ofrece correr esta única conversación con un modelo más capaz. Acéptalo: esta conversación escribe el contexto que leerá cada sesión posterior, y tu modelo predeterminado no cambia.",
          "Si te pide escribir /add-dir seguido de la ruta de una carpeta, escríbelo, y luego escribe done para que continúe. Claude no ve el /add-dir en sí.",
          "Elige el inicio de 5 minutos: quién eres, cómo trabajas, un contrato de confianza ligero y luego tu primer plan diario. El recorrido completo está a una frase de distancia cuando lo quieras.",
          "Termina con “Welcome to The AIOS. 🌊” y tu primer plan para hoy. Los conectores (calendario, correo, Slack y el resto) vienen después, uno a la vez.",
        ],
      },
    ],
  },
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
    how: "En la App, haz clic en “Crear una sesión”, pega este nombre y presiona Enter (o abre una terminal nueva y pega: spawn lawyer):",
    after: "Si lawyer te responde como tu abogado, listo. Sirve cualquier nombre que dirías en voz alta — conserva esa identidad cada vez que la abres. ¿Perdido en algún punto? Dile a una sesión “I’m lost”.",
  },
  trouble: {
    title: "Si algo se atraviesa",
    lead: "Empieza por el botón de la App, “¿Tienes problemas? Haz clic aquí”. Revisa qué estorba en esta computadora, arregla lo que puede en una terminal que puedes ver, y “Copiar un reporte para enviar” te da algo que pegarle a quien te esté ayudando.",
    rows: [
      {
        when: "Windows: SmartScreen dice “Windows protegió su PC”",
        fix: "Cada versión nueva empieza sin historial de descargas. Elige Más información → Ejecutar de todas formas, siempre que Más información nombre al editor indicado en Qué necesitas. En una computadora administrada, una política puede bloquearlo del todo; pregúntale a quien la administra.",
      },
      {
        when: "Windows: la descarga falla, o la configuración se queda esperando una descarga",
        fix: "Un software de seguridad (McAfee, AVG/Avast y otros) puede retener un archivo nuevo sin avisar. Revisa el editor del archivo como en Qué necesitas, permítelo desde la cuarentena o el historial del antivirus y vuelve a ejecutar la configuración; mejor eso que pausar tu protección. La configuración da a cada descarga un tiempo límite y nombra el archivo que esperaba.",
      },
      {
        when: "Windows: “Una política de tu organización no permite scripts de PowerShell”",
        fix: "Una computadora administrada por tu trabajo puede prohibir los scripts, y la App no puede cambiar eso. Pide a tu administrador que permita RemoteSigned, o instala las herramientas desde sus propias páginas de descarga y presiona “Volver a verificar”.",
      },
      {
        when: "La configuración dice que no ejecutó un archivo por su firma",
        fix: "La App solo ejecuta sus propios scripts de configuración firmados. Reinstala la App desde la descarga de esta página e inténtalo de nuevo.",
      },
      {
        when: "Linux: el paso 1 imprimió comandos en lugar de instalar",
        fix: "Es lo esperado. Ejecuta las líneas impresas en una terminal, luego vuelve a abrir la App y presiona “Volver a verificar”.",
      },
      {
        when: "Claude está instalado pero la App no lo encuentra",
        fix: "En Windows presiona “Agregar Claude a mi PATH” y luego cierra y vuelve a abrir la App: Windows lo necesita para ver las herramientas recién instaladas. En cualquier sistema, abre una ventana nueva de terminal y presiona “Volver a verificar”.",
      },
      {
        when: "El inicio de sesión en GitHub no termina",
        fix: "Presiona “Omitir por ahora” y sigue; nada más depende de eso. Después, “¿Problemas? Deja que Claude te ayude” o “Usar un token en su lugar…”.",
      },
    ],
  },
  next: { lead: "¿Instalado, y saludado por tu nombre? Entonces sigue la escalada.", cta: "Empieza la escalada →" },
  labels: { copy: "Copiar", copied: "Copiado" },
  back: "the-aios.com",
};

const pt: InstallCopy = {
  meta: {
    title: "Instale o AIOS",
    description: "Instale o AIOS App no Mac, Windows ou Linux: o que você precisa, os quatro passos da configuração em palavras simples, como saber que funcionou e o que fazer quando algo atrapalha.",
  },
  eyebrow: "Instalar",
  h1: ["Instale o AIOS ", "em quatro passos", "."],
  lede:
    "Uns quinze minutos, quase todos de conversa. Você precisa de um plano pago do Claude e de um computador; o App instala o resto e pergunta antes de mudar qualquer coisa.",
  checked: "Verificado com o AIOS App {app} e o framework {framework}.",
  workshop: {
    title: "Vai a um workshop?",
    body: "Instale na noite anterior. Isso poupa a primeira hora do Dia 1. Você está pronto quando uma sessão com nome cumprimenta você como ela mesma (o último passo desta página).",
    cta: "Depois, a escalada →",
  },
  needsTitle: "O que você precisa",
  needs: [
    { t: "Um plano pago do Claude", b: "Obrigatório. O Claude é a inteligência por trás de cada plano, agente e sessão aqui, e um plano pago do Claude é a única coisa que o App não pode trazer por você." },
    {
      t: "Um computador",
      b: "Mac (um único instalador para Apple silicon e Intel), assinado e notarizado. Windows (x64), assinado. Linux (x64), como AppImage ou .deb. O instalador do Windows é assinado pela Pulsar Labs: se o Windows avisar na primeira vez, Mais informações deve nomear a Pulsar Labs como editor; se disser Editor desconhecido, não execute.",
    },
    { t: "Uma conta do GitHub, se você quiser backup", b: "Opcional. Ela guarda cada versão do seu vault num lugar privado que é seu. Você pode pular e conectar a qualquer momento depois." },
  ],
  pathsTitle: "Escolha a sua porta",
  app: {
    name: "O AIOS App",
    steps: [
      {
        t: "Instalar o que eu preciso",
        b: "Baixe o App e abra. Um clique instala as ferramentas gratuitas e padrão que a IA precisa para fazer coisas no seu computador (Git, Node.js, Python e uv, a ferramenta de linha de comando do GitHub, Obsidian para as suas notas e Claude Code) e pula o que você já tem. Pode rodar de novo sem problema.",
        notes: [
          "No Windows você pode ver dois botões a mais. “Permitir que meu perfil do PowerShell seja executado” deixa os scripts de configuração rodarem para o seu usuário. “Adicionar o Claude ao meu PATH” faz o Claude Code ser encontrado de qualquer janela.",
          "No Linux este passo ainda não instala por você. Ele imprime os comandos para você rodar: um para o seu gerenciador de pacotes (apt, dnf ou pacman) e depois uv, Claude Code e Obsidian. Rode-os e clique em “Verificar novamente”.",
        ],
      },
      {
        t: "Entrar no Claude",
        b: "Entre com o seu plano pago do Claude. Toda sessão a partir daqui roda na sua própria conta.",
      },
      {
        t: "Entrar no GitHub",
        b: "Opcional. Seus agentes vão escrever muito, rápido, então um backup privado que lembra cada versão vale a pena desde o primeiro dia.",
        notes: [
          "“Pular por enquanto” funciona. Para fazer backup depois, diga a qualquer sessão “conecte meu vault ao GitHub”.",
          "“Usar um token em vez disso…” recebe um token de acesso pessoal do GitHub, guardado no armazenamento de credenciais do seu sistema.",
          "“Com problemas? Deixe o Claude ajudar” abre uma sessão que guia você e pergunta antes de cada comando.",
        ],
      },
      {
        t: "Configurar meu AIOS",
        b: "Uma conversa guiada configura o seu vault e aprende quem você é. Você responde em palavras simples; ela pergunta antes de mudar qualquer coisa.",
        notes: [
          "Primeiro escolha “Começar do zero” (o seu primeiro AIOS) ou “Clonar meu cofre AIOS existente…” (outro computador seu, ou o vault de um colega de equipe).",
          "Ela oferece rodar só esta conversa com um modelo mais capaz. Aceite: esta conversa escreve o contexto que toda sessão posterior vai ler, e o seu modelo padrão continua como está.",
          "Se ela pedir para você digitar /add-dir seguido do caminho de uma pasta, digite isso e depois digite done para ela continuar. O Claude não vê o /add-dir em si.",
          "Escolha o início de 5 minutos: quem você é, como trabalha, um contrato de confiança leve e depois o seu primeiro plano diário. O tour completo está a uma frase de distância quando você quiser.",
          "Ela termina com “Welcome to The AIOS. 🌊” e o seu primeiro plano para hoje. Os conectores (agenda, e-mail, Slack e o resto) vêm depois, um de cada vez.",
        ],
      },
    ],
  },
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
    how: "No App, clique em “Criar uma sessão”, cole este nome e aperte Enter (ou abra um terminal novo e cole: spawn lawyer):",
    after: "Se o lawyer responder como o seu advogado, pronto. Qualquer nome que você diria em voz alta funciona — ela mantém essa identidade toda vez que você a abre. Perdido em algum ponto? Diga a uma sessão “I’m lost”.",
  },
  trouble: {
    title: "Se algo atrapalhar",
    lead: "Comece pelo botão do próprio App, “Está com problemas? Clique aqui”. Ele verifica o que está atrapalhando neste computador, corrige o que consegue num terminal que você pode acompanhar, e “Copiar um relatório para enviar” dá a você algo para colar para quem estiver ajudando.",
    rows: [
      {
        when: "Windows: o SmartScreen diz “O Windows protegeu o computador”",
        fix: "Cada versão nova começa sem histórico de downloads. Escolha Mais informações → Executar assim mesmo, desde que Mais informações nomeie o editor indicado em O que você precisa. Num computador gerenciado, uma política pode bloquear de vez; pergunte a quem administra a máquina.",
      },
      {
        when: "Windows: o download dá erro, ou a configuração fica esperando um download",
        fix: "Um software de segurança (McAfee, AVG/Avast e outros) pode segurar um arquivo novo sem avisar. Confira o editor do arquivo como em O que você precisa, libere-o na quarentena ou no histórico do antivírus e rode a configuração de novo; melhor isso do que pausar a sua proteção. A configuração dá a cada download um tempo limite e nomeia o arquivo que estava esperando.",
      },
      {
        when: "Windows: “Uma política da sua organização não permite scripts do PowerShell”",
        fix: "Um computador gerenciado pelo trabalho pode proibir scripts, e o App não pode mudar isso. Peça ao seu administrador para permitir RemoteSigned, ou instale as ferramentas pelas páginas de download de cada uma e clique em “Verificar novamente”.",
      },
      {
        when: "A configuração diz que não executou um arquivo por causa da assinatura",
        fix: "O App só executa os seus próprios scripts de configuração assinados. Reinstale o App a partir do download desta página e tente de novo.",
      },
      {
        when: "Linux: o passo 1 imprimiu comandos em vez de instalar",
        fix: "É o esperado. Rode as linhas impressas num terminal, depois reabra o App e clique em “Verificar novamente”.",
      },
      {
        when: "O Claude está instalado, mas o App não o encontra",
        fix: "No Windows clique em “Adicionar o Claude ao meu PATH” e depois feche e reabra o App: o Windows precisa disso para ver as ferramentas recém-instaladas. Em qualquer sistema, abra uma janela nova de terminal e clique em “Verificar novamente”.",
      },
      {
        when: "O login no GitHub não termina",
        fix: "Clique em “Pular por enquanto” e siga; nada mais depende disso. Depois, “Com problemas? Deixe o Claude ajudar” ou “Usar um token em vez disso…”.",
      },
    ],
  },
  next: { lead: "Instalado, e cumprimentado pelo nome? Então a escalada é o próximo passo.", cta: "Comece a escalada →" },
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
