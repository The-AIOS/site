#!/usr/bin/env python3
"""Write src/data/release-digests.json: the SHA-256 of every file the site offers for download.

Reads the versions from RELEASED in src/downloads.ts and asks GitHub for the digest it shows next to
each asset of that release. Run it whenever RELEASED changes:

    python3 scripts/release-digests.py

The site build refuses a digests file whose versions differ from RELEASED (src/data/release-digests.ts),
so a bump without a rerun fails the build instead of showing the last release's checksums.
"""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
released = (ROOT / "src/downloads.ts").read_text()
m = re.search(r'RELEASED\s*=\s*\{([^}]*)\}', released)
if not m:
    sys.exit("RELEASED not found in src/downloads.ts")
ver = dict(re.findall(r'(\w+):\s*"([^"]+)"', m.group(1)))

# The files the site links to (ARTIFACTS in src/downloads.ts), and Glass's package.
WANT = {
    "app": ("aios-app", "v" + ver["app"], ["AIOS-universal.dmg", "AIOS-x64.exe", "AIOS-x86_64.AppImage", "AIOS-amd64.deb"]),
    "glass": ("aios-glass", "v" + ver["glass"], ["aios-glass.vsix"]),
}

out = {}
for key, (repo, tag, names) in WANT.items():
    r = subprocess.run(["gh", "api", f"repos/The-AIOS/{repo}/releases/tags/{tag}"], capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"{repo} {tag}: {r.stderr.strip()}")
    assets = {a["name"]: a for a in json.loads(r.stdout)["assets"]}
    files = []
    for n in names:
        a = assets.get(n)
        d = (a or {}).get("digest") or ""
        if not d.startswith("sha256:"):
            sys.exit(f"{repo} {tag}: no sha256 digest for {n}")
        files.append({"file": n, "sha256": d.split(":", 1)[1], "href": a["browser_download_url"]})
    out[key] = {"version": tag.lstrip("v"), "release": f"https://github.com/The-AIOS/{repo}/releases/tag/{tag}", "files": files}

p = ROOT / "src/data/release-digests.json"
p.write_text(json.dumps(out, indent=2) + "\n")
print(f"wrote {p.relative_to(ROOT)}: App {out['app']['version']}, Glass {out['glass']['version']}")
