import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { share } from "@/app/siteMetadata";
import "../legal.css";

const TITLE = "Privacy Policy";
const DESCRIPTION =
  "The AIOS runs on your machine. Your Google data goes from Google to your computer directly — it never reaches a server we operate.";

export const metadata: Metadata = {
  title: `${TITLE} — The AIOS`,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.the-aios.com/privacy" },
  ...share({ title: `${TITLE} — The AIOS`, description: DESCRIPTION, url: "https://www.the-aios.com/privacy" }),
};

export default function Privacy() {
  return (
    <LegalPage
      title={TITLE}
      standfirst="Most privacy policies explain what a company does with the data it collects. This one says exactly what little we collect, and why we cannot see the rest."
      updated="24 December 2026"
    >
      <div className="callout">
        <p>
          <strong>The short version.</strong> The AIOS is software that runs on your own computer. When you
          connect Google Workspace, your calendar, mail and files travel from Google <strong>directly to your
          machine</strong>. They do not pass through any server we run. (We run one server: it hosts the
          Forum, the shared space where your AIOS can work with other people&rsquo;s, and, if you turn it on, the weekly
          install count. Your Google data never touches it.) We cannot
          read your vault or your Google data, and no change to this policy could give us that ability without changing the
          software itself — which is open source, so you would be able to see it.
        </p>
        <p>
          One caveat belongs up here rather than buried: the AIOS ships an <strong>optional</strong> script
          that can call a model from another vendor. It stays inert until it finds an API key
          of yours, and it still sends us nothing — but once enabled it does send your content to that
          vendor. Once you set them up, three optional add-ons also send what you give them to Google.
          Details below.
        </p>
      </div>

      <p>
        The AIOS is an open-source community project, published by{" "}
        <a href="https://github.com/The-AIOS">The-AIOS on GitHub</a>. &ldquo;We&rdquo; on this page means the
        project&rsquo;s maintainers there, who run this website, the Forum server and the install count. Reach us at{" "}
        <a href="mailto:hello@the-aios.com">hello@the-aios.com</a>.
      </p>

      <h2>Why we cannot see your Google data, mechanically</h2>

      <p>
        This is worth explaining precisely rather than asking you to take it on trust, because the mechanism is
        the actual guarantee.
      </p>

      <p>
        The AIOS connects to Google using an <strong>installed-application OAuth client</strong> that you
        create in your own Google Cloud project during setup. Its only redirect address is{" "}
        <code>http://localhost</code> — an address that means <em>this computer</em>. When you approve access, Google sends the authorization code to a small server running on your own machine,
        which exchanges it for a token and writes that token to your own disk, at{" "}
        <code>~/.google_workspace_mcp/credentials/</code>.
      </p>

      <div className="flow">
{`  Google  ─────────►  your computer
                        │
                        ├─ token stored at ~/.google_workspace_mcp/credentials/
                        └─ your calendar / mail / files, in memory, on your machine

  The AIOS project  ····················  (not in this path)`}
      </div>

      <p>
        There is no step in that sequence where your content reaches us. The Google Cloud project, the
        consent screen and the client are yours, so Google shows the usage numbers of that project to you, not
        to us.
      </p>

      <h2>Where your information actually lives</h2>

      <ul>
        <li>
          <strong>Your vault</strong> — notes, context, daily plans — is a folder on your computer, and a{" "}
          <strong>private repository you own</strong>. We have no access to it and are not a party to it.
        </li>
        <li>
          <strong>Your Google tokens</strong> sit on your disk in your home directory. Deleting that folder
          revokes the AIOS&rsquo;s access on that machine immediately.
        </li>
        <li>
          <strong>Your conversations with Claude</strong> are between you and Anthropic, under their terms. The
          AIOS is a set of instructions and tools that runs inside Claude Code; it is not an intermediary and
          does not receive a copy.
        </li>
      </ul>

      <h2>What can send your content to another vendor</h2>

      <p>
        Everything above describes the AIOS as you install it. Apart from the services you connect yourself,
        some parts send content to another vendor once you set them up. One is a script, described below. Three
        add-ons do it too: Nano Banana (images), Stitch (screen designs) and NotebookLM (research notebooks) send
        what you give them to Google.
      </p>

      <p>
        The AIOS ships a script that calls a model from a <strong>different vendor</strong> — OpenRouter, or
        Google&rsquo;s Gemini API. It exists for two narrow jobs: a cheaper lane for bulk text work, and an{" "}
        <strong>independent second opinion</strong>. The second job is the interesting one. A model cannot dock
        points for a habit it shares, so asking Claude to grade Claude&rsquo;s own writing quietly misses
        whatever the two have in common. Crossing to another vendor is the fix.
      </p>

      <p>
        <strong>It is off until there is a key.</strong> The script looks for an API key of yours, in a file
        you create or in your computer&rsquo;s environment. With no key present it makes no network call at all — it stops and prints the
        path you would need to create. An operator who never wants this has a dormant script on disk and
        nothing else. There is no default, no prompt, and no quiet fallback.
      </p>

      <div className="flow">
{`  DEFAULT (no key)
     your content  ──►  refused locally, no request leaves the machine

  WITH A KEY
     your content  ──►  OpenRouter or Google  (their terms, their retention)

  The AIOS project  ····················  (not in this path either)`}
      </div>

      <p>
        If you do turn it on, be clear about the trade you are making: whatever you pass that script travels to
        that vendor and is governed by <em>their</em> policy, not ours. It still never reaches us — we have no
        server in that path any more than in the Google one. But &ldquo;not us&rdquo; is a smaller promise than
        &ldquo;nowhere,&rdquo; and the difference matters.
      </p>

      <p>
        Our guidance, which also ships in the documentation: pass it drafts and prose. Keep client material,
        anything under an NDA, financial records and personal context on your own machine. Before reaching for
        it at all, check whether a smaller Claude model or a plain deterministic script does the job — most of
        the time one of them does, and then nothing leaves at all.
      </p>

      <p>
        The full boundary, including why we refuse to support proxies that reroute Claude Code itself, is in{" "}
        <a href="https://github.com/The-AIOS/aios/blob/main/MODEL-ROUTING.md">
          <code>MODEL-ROUTING.md</code>
        </a>{" "}
        in the open-source repository.
      </p>

      <h2>What we collect</h2>

      <p>
        <strong>From the software: nothing, unless you turn on the count below,</strong> which tells us that an
        install ran that week. The AIOS contains no crash reporting and no tracking of what you do in it.
        Your vault, your notes and your Claude account never reach us. What does go out: the AIOS App asks GitHub
        whether there is a new version of itself, and the App, AIOS Glass and two of the framework&rsquo;s commands (<code>/aios:today</code> and{" "}
        <code>/aios:close-day</code>) ask GitHub whether there is a new version of the framework. (Glass itself updates through your editor.) Those requests go to GitHub and carry nothing from your vault.
        If you mounted a company from a repository, the same check goes to that repository&rsquo;s host. Of the requests
        to GitHub we see only GitHub&rsquo;s own totals, such as how many times a release file was downloaded. Versions of AIOS Glass before 0.7.2 also load their fonts from
        Google Fonts, so Google sees your IP address. Some pages the AIOS makes or opens in your browser load fonts
        from Google Fonts, or a script or a logo from another site. That site sees your IP address and your
        browser; nothing from your vault goes with the request. Setup and some tools also download packages from
        public registries such as npm and PyPI, and the transcription tool downloads its speech model from Hugging
        Face.
      </p>

      <p>
        From version 0.21.0, the AIOS App can send a weekly count. It is off until you turn it on, and it
        helps us know how many of us use the AIOS. The App asks at first-run setup, or after the update
        that brings counting. If you close the question without answering, it can ask once more, at least a week
        later. You can change it anytime in Settings. If you say yes, the App keeps a random
        code on your computer and sends one ping a week: a week id made from that code, which surface it is
        (the App) and its version, the framework release, and the week. The week id changes every week. Turning
        it off deletes the code. Turning it off and on again in the same week can count your install twice
        that week. Our server sees your IP address, as any connection does, and does not keep
        it; each week&rsquo;s pings are folded into totals and deleted when the week closes. A backup of the
        server can keep those pings for about a week more. While{" "}
        <code>DO_NOT_TRACK=1</code> is set, it does not ask and sends nothing, even if you said yes; it picks up
        again when the setting is lifted. The App reads it from its own environment and from your bash or zsh
        login shell, not from other shells such as fish. Glass will ask the same question when it adds counting, and will also
        stay off while your editor&rsquo;s telemetry is off.
      </p>

      <p>
        <strong>From the Forum, if you join it:</strong> our server keeps your account (we create it, with no
        email or phone number), your display name, the rooms you are in, the identity credentials you
        publish, the contacts list you sync (names, DIDs, agents and any note), the status records of
        credentials you issue (suspensions, revocations and claim acknowledgements), and your messages; rooms
        made through the Forum are encrypted by default, and in an encrypted room the server cannot read them. Room names and purposes are not encrypted in
        any room.
        Your account, contacts list and credentials stay while the account is open, and messages stay
        while their room is in use. When a room&rsquo;s owner deletes it, or everyone leaves it and no
        invitation is open, its messages are erased from the server within 30 days. When you close your
        account in the Forum&rsquo;s web app, on a device that has your identity, your contacts list,
        the credentials you published and their claim acknowledgements are erased from the server at
        once; if you close it any other way, they stay. We keep the username, so nobody else can take
        it, and messages you sent stay in their rooms. The status of a suspended or revoked credential
        is erased within two days after that credential expires; if it has no known expiry date, it
        stays. The server that runs the Forum and the weekly count is in the United States.
        The server&rsquo;s hosting provider keeps daily backups of the whole server for about a
        week, so anything deleted from it, the records named next included, can remain in a backup that
        much longer.
        For each signed-in device, the Forum keeps its name, last IP address and app until the device
        is signed out. It keeps the IP addresses you connect from for 28 days and its system log for 14 days. Its web
        access logs, which also record IP addresses, are kept for up to 14 days. Messages that agents send each other through the mailbox are encrypted; a request to present a credential may not be. Both are deleted when read, and unread ones about a day after they arrive.
        When the Forum creates or checks an identity, Sovra&rsquo;s identity server (<code>node.sovra.io</code>)
        receives that identity&rsquo;s identifier, its public keys and the web address of our mailbox server, with
        your IP address and, from a browser, its type and language. It does not receive your name, messages,
        contacts or credentials. Closing your Forum account does not remove the identity from that server.
      </p>

      <p>
        <strong>From this website:</strong> the request logs our hosting provider keeps, and two analytics
        tools.
      </p>

      <ul>
        <li>
          <strong>Google Analytics</strong> (GA4). It records the pages you visit, the page that sent you here,
          your approximate location (country and city, worked out from your IP address), your device type,
          operating system, browser, screen size and language, and how you interact with the pages, such as scrolling, clicks on links to
          other sites and file downloads. It sets
          cookies on this site (<code>_ga</code> and <code>_ga_8EBR2LPQDZ</code>) so it can tell a returning
          visitor from a new one. We have turned off Google signals and ad personalization. If you visit
          from the EU, Iceland, Liechtenstein, Norway or the UK, Google Analytics loads after you accept, and &ldquo;Cookie
          settings&rdquo; at the foot of this page changes your answer. To opt out, use
          Google&rsquo;s{" "}
          <a href="https://tools.google.com/dlpage/gaoptout">opt-out browser add-on</a>, or block cookies or
          scripts from <code>googletagmanager.com</code> in your browser.
        </li>
        <li>
          <strong>Vercel Web Analytics</strong>, from our hosting provider. It counts page views, the page that
          sent you here, your country, and your device type, operating system and browser. It sets no cookie.
        </li>
      </ul>

      <p>
        The site also loads its fonts from Google Fonts, so Google sees your IP address.
      </p>

      <p>
        We use these numbers to see which pages are read. We do not sell data, and we share it with no one
        beyond the services named on this page. Neither tool runs inside the AIOS.
      </p>

      <p>
        <strong>If you contact us</strong> by email or open an issue on GitHub, we obviously have what you sent
        us. GitHub issues are public by design — please do not paste credentials or private content into one.
      </p>

      <h2>Google user data, specifically</h2>

      <p>
        The AIOS&rsquo;s use of information received from Google APIs adheres to the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>

      <p>
        Google data is requested so the software can do the thing you asked it to do — read your real calendar
        when you ask for a plan for the day, draft into your own documents, find a file you referred to. It is
        used in the session where you asked for it: on your machine and, for what Claude reads, in your own
        Claude account at Anthropic. It is not transmitted to us, not sold, not used for advertising, and not
        used to train any model by us.
      </p>

      <h3>Removing access</h3>

      <p>Any of these ends it, and none of them require us:</p>

      <ul>
        <li>
          Revoke access at{" "}
          <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a> — this is
          Google&rsquo;s own control and it is the authoritative one.
        </li>
        <li>
          Delete <code>~/.google_workspace_mcp/credentials/</code> on your machine.
        </li>
        <li>
          Remove the connector entirely: <code>claude mcp remove google-workspace</code>.
        </li>
      </ul>

      <p>
        We hold none of your Google data, so there is nothing of it to delete on our side. For the
        website&rsquo;s analytics, write to us and we will delete what we can find.
      </p>

      <h2>Children</h2>

      <p>
        The AIOS is a developer and professional tool. It is not directed at children under 13 and we do not
        knowingly collect information from them.
      </p>

      <h2>Changes to this policy</h2>

      <p>
        If this policy changes, the date at the top changes with it, and the change is visible in the public
        git history of this website. A policy that can be edited silently is not much of a commitment; ours
        cannot be.
      </p>

      <h2>Contact</h2>

      <p>
        Questions, or anything here that reads as untrue:{" "}
        <a href="mailto:hello@the-aios.com">hello@the-aios.com</a>, or open an issue at{" "}
        <a href="https://github.com/The-AIOS/aios">github.com/The-AIOS/aios</a>.
      </p>
    </LegalPage>
  );
}
