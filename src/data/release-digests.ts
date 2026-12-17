/* The SHA-256 of every file the site offers for download, for the release RELEASED names.
 * Written by scripts/release-digests.py from the digests GitHub shows on each release page.
 * The check below fails `next build` when RELEASED moves and the file was not regenerated, so the
 * page can never show one release's checksums beside another release's version. */
import data from "./release-digests.json";
import { RELEASED } from "@/downloads";

export type Digest = { file: string; sha256: string; href: string };
export type ReleaseDigests = { version: string; release: string; files: Digest[] };

export const DIGESTS = data as { app: ReleaseDigests; glass: ReleaseDigests };

for (const [key, want] of [["app", RELEASED.app], ["glass", RELEASED.glass]] as const) {
  const got = DIGESTS[key].version;
  if (got !== want.replace(/^v/, "")) {
    throw new Error(`release-digests.json has ${key} ${got}, RELEASED says ${want}: run python3 scripts/release-digests.py`);
  }
  for (const f of DIGESTS[key].files) {
    if (!/^[0-9a-f]{64}$/.test(f.sha256)) throw new Error(`release-digests.json: bad sha256 for ${f.file}`);
  }
}
