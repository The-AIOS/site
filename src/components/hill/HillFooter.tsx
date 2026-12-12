/* The site's footer as the long page has it, with its in-page links pointed at /tour, for the
 * pages that are not the long page: the landing and /download. */
import { GitHubLink } from "@/components/GitHubLink";
import { SubstackLink } from "@/components/SubstackLink";
import { Logo } from "@/components/Logo";
import { DISCORD_INVITE } from "@/components/DiscordInvite";
import { CONTENT } from "@/content";

const REPO = "https://github.com/The-AIOS/aios";
const ORG = "https://github.com/The-AIOS";

export function HillFooter() {
  const c = CONTENT.en;
  return (
            <footer className="footer h-foot">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2.5rem", marginBottom: "3rem" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem", fontFamily: "var(--font-display)", fontSize: "1.125rem", letterSpacing: "-0.01em", fontWeight: 600, color: "var(--color-ink)" }}>
                <Logo size={20} />
                The AIOS
              </div>
              <p className="caption" style={{ margin: 0, textTransform: "none", letterSpacing: 0, lineHeight: 1.7 }}>
                {c.footer.tagline}
                <br />
                {c.footer.license}
              </p>
            </div>
            <div className="h-fcol">
              <span className="byline">{c.footer.repo}</span>
              <GitHubLink href={ORG} surface="footer-org" className="footer-link">GitHub · The-AIOS</GitHubLink>
              <GitHubLink href={`${REPO}/blob/main/SETUP.md`} surface="footer-setup" className="footer-link">SETUP.md</GitHubLink>
              <GitHubLink href={`${REPO}/blob/main/FORTRESS.md`} surface="fortress-section" className="footer-link">FORTRESS.md</GitHubLink>
              <a href="/tour#security" className="footer-link">Security</a>
            </div>
            <div className="h-fcol">
              <span className="byline">{c.footer.narrative}</span>
              <a href="/tour#manual" className="footer-link">{c.footer.manualLink}</a>
              <a href="/disruption-index" className="footer-link">The Disruption Index</a>
              <a href="/standards" className="footer-link">{c.why.stdFooter}</a>
              <SubstackLink href="https://chuycepeda.substack.com/p/the-ai-operating-system" surface="footer-amplifier" className="footer-link">{c.footer.amplifier}</SubstackLink>
              <SubstackLink href="https://chuycepeda.substack.com/p/the-agentic-culture-team-management" surface="footer-agentic-culture" className="footer-link">{c.footer.agenticCulture}</SubstackLink>
            </div>
            <div className="h-fcol">
              <span className="byline">{c.footer.community}</span>
              <a href={DISCORD_INVITE} className="footer-link" target="_blank" rel="noreferrer">{c.footer.discord}</a>
            </div>
            <div className="h-fcol">
              <span className="byline">{c.footer.forAi}</span>
              <a href="/llms.txt" className="footer-link">/llms.txt</a>
            </div>
          </div>
          <hr className="hairline" style={{ marginBottom: "1.5rem" }} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "space-between", alignItems: "center" }}>
            <span className="caption" style={{ textTransform: "none", letterSpacing: 0 }}>{c.footer.copyright}</span>
            <GitHubLink href={ORG} surface="footer-copyright" className="footer-link">github.com/The-AIOS</GitHubLink>
          </div>
        </div>
      </footer>
  );
}
