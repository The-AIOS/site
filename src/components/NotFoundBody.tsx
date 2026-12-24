/* The 404 body, shared by the two places that can render it: the app-wide
 * `global-not-found` (unmatched URLs — the one that produces out/404.html) and
 * the (en) group's segment-level `not-found`. Kept in one file so the page can
 * never drift between them. */

/* Plain <a>, not next/link: "/" is a different root layout from the 404 shell,
 * so this is a full load anyway, and a prefetched cross-root <Link> target is
 * what crashed Chrome's renderer — see LocaleSwitcher. */
import { CookieSettings } from "@/components/CookieSettings";

export function NotFoundBody() {
  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", maxWidth: "32rem", padding: "2rem" }}>
        <p className="eyebrow" style={{ marginBottom: "1.5rem" }}>
          <span className="accent">404</span> · Not found
        </p>
        <h1 className="display-lg" style={{ marginBottom: "1.5rem" }}>
          This page hasn&apos;t been written yet.
        </h1>
        <p className="lede" style={{ marginBottom: "2.5rem" }}>
          The page you were looking for doesn&apos;t exist on the-aios.com.
        </p>
        <a href="/" className="btn-primary">
          Back to home →
        </a>
        <p style={{ margin: "2.5rem 0 0" }}>
          <CookieSettings locale="en" />
        </p>
      </div>
    </main>
  );
}
