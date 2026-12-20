import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { DIGESTS } from "@/data/release-digests";
import COUNT from "@/data/count-contract.json";
import "../legal.css";

/* site#24. Written from the code and from the count's contract, COUNT-PRIVACY.md (The-AIOS/forum,
 * merged at e74e8dc; pinned by sha256 in src/data/count-contract.json and checked by
 * scripts/check-count-contract.py). Once Shipment 06 ships, link the contract at its aios-app main path
 * (src/test/fixtures/COUNT-PRIVACY.md, public through aios-app#369; check its sha256 matches this pin) from the count section. Every row of "What it sends" names a call the code makes; recheck each one at
 * the Shipment 06 tags before this page merges, and change this page in the same release as any
 * call it describes. */

const TITLE = "Free core, in writing";
const DESCRIPTION =
  "What is free and stays free, where the source of every release is, every network call the AIOS makes and when, and how to check the file you downloaded.";

export const metadata: Metadata = {
  title: `${TITLE} — The AIOS`,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.the-aios.com/free-core" },
  openGraph: { title: `${TITLE} — The AIOS`, description: DESCRIPTION, url: "https://www.the-aios.com/free-core" },
};

/* The ping's fields, in the contract's order (count-contract.json). A field without a line here fails the build. */
const FIELD_LINES: Record<string, { what: string; example: string }> = {
  week_id: {
    what: "A code made on your machine from a random secret and the week. The same all week, so you count once; different every week, and nobody without the secret can link two weeks.",
    example: "3f9a…c07e",
  },
  surface: { what: "App or Glass", example: "app" },
  surface_version: { what: "That surface's version", example: "0.21.0" },
  framework_release: { what: "Your framework's release", example: "0.8.26" },
  week: { what: "The ISO week, in UTC", example: "2026-W52" },
};
for (const f of COUNT.fields) {
  if (!FIELD_LINES[f]) throw new Error(`free-core: the contract's field ${f} has no line on the page`);
}
for (const f of Object.keys(FIELD_LINES)) {
  if (!COUNT.fields.includes(f)) throw new Error(`free-core: the page describes ${f}, which the contract does not send`);
}

type Row = { what: string; to: string; carries: React.ReactNode; when: string; off: React.ReactNode };

const APP: Row[] = [
  {
    what: "Update check",
    to: "GitHub (The-AIOS/aios-app releases)",
    carries: "A request for the newest release's update file. It names no account and carries nothing from your vault.",
    when: "At start; when its window comes back to the front or the computer wakes, at most every 15 minutes; every 6 hours while open; and from the menu.",
    off: "No switch today. On Mac and Windows it downloads the update and installs it when you quit. On Linux it only offers the download.",
  },
  {
    what: "Framework check",
    to: "The framework's repository on GitHub (the address in your vault's update tracker)",
    carries: (
      <>
        <code>git ls-remote</code>: a read of the repository&rsquo;s public branch and tag names.
      </>
    ),
    when: "While its window is visible: when it opens, then every 5 minutes, never more than once a minute.",
    off: "It only reads. Whether an update then installs follows the Automatic updates line in your USER.md.",
  },
  {
    what: "GitHub token check",
    to: "GitHub (api.github.com)",
    carries: "The access token you paste, so GitHub can say whether it works and when it expires.",
    when: "Once, when you connect a token during setup.",
    off: "Only happens if you connect a token.",
  },
  {
    what: "Installs you start",
    to: "claude.ai (Claude Code's installer), and the plugin catalogs Claude Code reads",
    carries: "Whatever that installer or Claude Code's plugin command sends.",
    when: "Only when you click install. It runs in a terminal you can see.",
    off: "Only when you click.",
  },
  {
    what: "Install count",
    to: COUNT.host,
    carries: (
      <>
        One weekly ping: a week id, which surface, its version, the framework release and the week.{" "}
        <a href="#count">Everything it sends and keeps</a>.
      </>
    ),
    when: "Once a week while counting is on.",
    off: <strong>Off until you turn it on. It asks once, and Settings has the switch.</strong>,
  },
];

const GLASS: Row[] = [
  {
    what: "Framework check",
    to: "The framework's repository on GitHub",
    carries: (
      <>
        <code>git ls-remote</code>, as in the App.
      </>
    ),
    when: "When its home panel opens or refreshes.",
    off: "It only reads.",
  },
  {
    what: "Install count",
    to: COUNT.host,
    carries: <a href="#count">The same weekly ping</a>,
    when: "Once a week while counting is on in Glass.",
    off: <strong>Its own question and switch, separate from the App. Stays off while your editor&rsquo;s telemetry is off.</strong>,
  },
  {
    what: "Its own updates",
    to: "Your editor's extension marketplace",
    carries: "Whatever your editor sends when it updates extensions.",
    when: "By your editor's settings.",
    off: "In your editor's settings.",
  },
];

const FRAMEWORK: Row[] = [
  {
    what: "Freshness check",
    to: "The framework's repository, and each company repository you mounted",
    carries: (
      <>
        <code>git ls-remote</code>: a read of branch and tag names.
      </>
    ),
    when: "When your daily plan runs (/aios:today).",
    off: "It only reads.",
  },
  {
    what: "Framework update",
    to: "The framework's repository on GitHub",
    carries: (
      <>
        <code>git fetch</code>: downloads the new framework files.
      </>
    ),
    when: "When an update runs (/aios:update).",
    off: "Automatic updates: no, in USER.md. Anything to install outside the folder asks you first.",
  },
  {
    what: "Your vault's backup",
    to: "The private repository you chose",
    carries: "Your vault's changes, as git commits.",
    when: "When a session commits and pushes.",
    off: "It goes only where your vault's git remote points.",
  },
  {
    what: "Connectors",
    to: "Each provider you connect (Google, Slack, GitHub and the rest)",
    carries: "What a session asks that provider for, as you.",
    when: "When a session uses that connector.",
    off: "Connect fewer. Each one is off until you set it up.",
  },
  {
    what: "Connector packages",
    to: "npm or PyPI",
    carries: "A download of the connector's package, at the version SECURITY.md lists.",
    when: "When a connector that runs through npx or uvx starts.",
    off: "Only for the connectors you set up.",
  },
  {
    what: "Another model, optional",
    to: "OpenRouter or Google's Gemini API",
    carries: "Only the text a session passes to that script.",
    when: "Only when a session calls it.",
    off: <strong>Off until you create its key file.</strong>,
  },
  {
    what: "Media you hand it",
    to: "The address you give",
    carries: "A download of that file, to transcribe it.",
    when: "Only when you ask.",
    off: "Only when you ask.",
  },
];

function Calls({ rows }: { rows: Row[] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Call</th>
            <th>Goes to</th>
            <th>What it carries</th>
            <th>When</th>
            <th>Turning it off</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.what}>
              <td>
                <strong>{r.what}</strong>
              </td>
              <td>{r.to}</td>
              <td>{r.carries}</td>
              <td>{r.when}</td>
              <td>{r.off}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function FreeCore() {
  const { app, glass } = DIGESTS;
  return (
    <LegalPage
      title={TITLE}
      standfirst="Three promises, each checked against the code: what is free and stays free, where the source of every release lives, and exactly what the software sends over the network. And how to check that the file you downloaded is the one we released."
      updated="Shipment 06 (draft)"
    >
      <div className="callout">
        <p>
          <strong>The rule.</strong> <em>If it runs locally, it is Core and free; if AIOS has to run, host, sync
          or administer it, it is a service.</em>
        </p>
      </div>

      <h2 id="rule">What is Core</h2>
      <p>
        The framework, the AIOS App and AIOS Glass all run on your own computer. They are Core: free, open
        source under the GPL-2.0, and they stay that way.
      </p>
      <p>
        Two things run on a server of ours: the Forum, if you use it, and the{" "}
        <a href="#count">install count</a>. Nothing in Core depends on either.
      </p>

      <h2 id="source">Source for every release</h2>
      <p>
        Every shipped release has its source public on GitHub, under a tag that names the release:{" "}
        <a href="https://github.com/The-AIOS/aios/tags">the framework</a>,{" "}
        <a href="https://github.com/The-AIOS/aios-app/tags">the App</a> and{" "}
        <a href="https://github.com/The-AIOS/aios-glass/tags">Glass</a>. The App&rsquo;s installers are built
        from that tag by the repository&rsquo;s public release workflow on GitHub Actions, so anyone can read the
        build that made them.
      </p>

      <h2 id="sends">What it sends, exactly</h2>
      <p>
        This is every network call the AIOS&rsquo;s own code makes, and when it makes it. If a call is not on
        this list, the AIOS does not make it. When a release adds or changes one, this page changes in the
        same release. If you find one we missed, report it privately, as you would a security issue, through{" "}
        <a href="https://github.com/The-AIOS/.github/blob/main/SECURITY.md">SECURITY.md</a>.
      </p>
      <p>
        Two things sit outside this list because they are not the AIOS&rsquo;s to make.{" "}
        <strong>Claude Code itself</strong> sends what a session reads to Anthropic, as model input, under your
        Claude account&rsquo;s terms. <strong>A link you click</strong> (the manual, the security page, the
        community) opens in your browser, which visits it as it would any other page.
      </p>

      <h3>The AIOS App</h3>
      <Calls rows={APP} />

      <h3>AIOS Glass</h3>
      <Calls rows={GLASS} />

      <h3>The framework, in your sessions</h3>
      <Calls rows={FRAMEWORK} />

      <h2 id="count">The install count</h2>
      <p>
        <strong>Counting is off until you turn it on.</strong> At first-run setup, or once after the update that
        brings counting, the App and Glass each ask &ldquo;Count this install?&rdquo;, with two equal choices, &ldquo;Count this install&rdquo; and
        &ldquo;Don&rsquo;t count&rdquo;, and each has its own switch in Settings. The AIOS works the same either
        way. Nothing is made or sent before you choose to count; then that surface sends one ping a week.
        &ldquo;Don&rsquo;t count&rdquo; keeps it off, and you are not asked again. While{" "}
        <code>DO_NOT_TRACK</code> is set, and in Glass while your editor&rsquo;s telemetry is off, the surface
        does not ask and sends nothing, even after a yes; the pings resume when the setting is lifted. There is no account, no sign-in and no token. Nothing from your vault is
        sent: no note, path, name, email or model usage.
      </p>

      <h3>What one ping carries</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Field</th>
              <th>What it is</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            {COUNT.fields.map((f) => (
              <tr key={f}>
                <td><code>{f}</code></td>
                <td>{FIELD_LINES[f].what}</td>
                <td><code>{FIELD_LINES[f].example}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        The request carries no cookie and no login, and its user agent is fixed: <code>{COUNT.userAgent}</code>, with
        no platform or machine detail. The secret is 32 random bytes made on your machine when you turn counting on. It is never sent, and turning counting off deletes it, so nothing can link a later install to this
        one. Turning counting off sends nothing: the pings simply stop.
      </p>

      <h3>What the server keeps</h3>
      <ul>
        <li>
          <strong>Never your IP address.</strong> The server sees it, as any server sees the address of a
          request, and does not write it down: no access log, no address in error lines, and the counting
          service itself never receives it.
        </li>
        <li>
          <strong>For the open week only:</strong> a code made from your week id with a key that exists only in
          memory for that week, plus the surface and the versions. The week id itself is never stored.
        </li>
        <li>
          <strong>When the week closes</strong>, the key is destroyed and the week&rsquo;s rows become totals and
          are deleted. What stays is counts: installs active that week, by surface, by version, by framework
          release.
        </li>
        <li>
          <strong>What cannot be counted, by design:</strong> new installs, returning installs, or who stopped.
          Nothing links one week to the next.
        </li>
      </ul>
      <p>
        The totals can be seen only over a private connection to the server, never from the internet. The
        count is anonymous, so anyone could inflate or suppress it: we read it as an indicator, never as a
        verified figure.
      </p>

      <h2 id="check">Check your download</h2>
      <p>
        Each file below is listed with its SHA-256 checksum, the same one GitHub shows on the release page.
        Compute the checksum of the file you downloaded and compare:
      </p>
      <div className="flow">
{`  Mac      shasum -a 256 AIOS-universal.dmg
  Windows  Get-FileHash AIOS-x64.exe -Algorithm SHA256
  Linux    sha256sum AIOS-x86_64.AppImage`}
      </div>

      <h3>AIOS App {app.version}</h3>
      <Digests files={app.files} />
      <p>
        <a href={app.release}>The release page</a> lists every file of this release with its checksum.
      </p>

      <h3>AIOS Glass {glass.version}</h3>
      <Digests files={glass.files} />
      <p>
        <a href={glass.release}>The release page</a>. Installed from your editor&rsquo;s marketplace, Glass is
        checked by your editor.
      </p>

      <h3>Signatures</h3>
      <ul>
        <li>
          <strong>Mac:</strong> signed and notarized by Apple. <code>spctl -a -vv /Applications/AIOS.app</code>{" "}
          should answer <code>accepted</code> with <code>source=Notarized Developer ID</code>.
        </li>
        <li>
          <strong>Windows:</strong> signed with Authenticode. The file&rsquo;s Properties show the publisher under
          Digital Signatures, and <code>Get-AuthenticodeSignature AIOS-x64.exe</code> should answer{" "}
          <code>Valid</code>. The App checks the same signature again before it installs an update.
        </li>
        <li>
          <strong>Linux:</strong> the AppImage and the .deb are not signed. Check the checksum.
        </li>
      </ul>
    </LegalPage>
  );
}

function Digests({ files }: { files: { file: string; sha256: string; href: string }[] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>File</th>
            <th>SHA-256</th>
          </tr>
        </thead>
        <tbody>
          {files.map((f) => (
            <tr key={f.file}>
              <td>
                <a href={f.href}>
                  <code>{f.file}</code>
                </a>
              </td>
              <td>
                <code className="hash">{f.sha256}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
