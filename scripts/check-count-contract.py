#!/usr/bin/env python3
"""The /free-core page restates the install count's contract; this test pins it to that contract.

The contract is COUNT-PRIVACY.md in The-AIOS/forum, a private repository, so it is never copied into
this public one. The test reads it with your GitHub access at the pinned commit, and fails when:
  - its sha256 differs from the pin in src/data/count-contract.json (the contract changed: re-read it,
    change the page, then move the pin);
  - the ping's fields, in order, differ from the contract's section 1 table;
  - the endpoint or the User-Agent differs;
  - any fact the page relies on (`facts`) is no longer in the contract, word for word.

    python3 scripts/check-count-contract.py          # needs `gh` signed in with read access to the repo
"""
import base64, hashlib, json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
pin = json.loads((ROOT / "src/data/count-contract.json").read_text())

r = subprocess.run(["gh", "api", f"repos/{pin['repo']}/contents/{pin['path']}?ref={pin['commit']}"],
                   capture_output=True, text=True)
if r.returncode:
    sys.exit(f"cannot read {pin['repo']}:{pin['path']} at {pin['commit']}: {r.stderr.strip()}")
raw = base64.b64decode(json.loads(r.stdout)["content"])
text = raw.decode()

fails = []
got = hashlib.sha256(raw).hexdigest()
if got != pin["sha256"]:
    fails.append(f"sha256 {got} != pinned {pin['sha256']}")

start = text.find(f"### `POST {pin['endpoint']}`")
end = text.find("\n## 2.", start)
if start < 0 or end < 0:
    fails.append(f"no ping section for {pin['endpoint']}")
else:
    fields = re.findall(r"^\| `([a-z_]+)` \|", text[start:end], re.M)
    if fields != pin["fields"]:
        fails.append(f"fields {fields} != pinned {pin['fields']}")

if f"`{pin['userAgent']}`" not in text:
    fails.append(f"User-Agent {pin['userAgent']} not in the contract")
for f in pin["facts"]:
    if f not in text:
        fails.append(f"fact not in the contract: {f!r}")

page = (ROOT / "src/app/(en)/free-core/page.tsx").read_text()
if 'from "@/data/count-contract.json"' not in page:
    fails.append("the page does not read src/data/count-contract.json")

if fails:
    print("FAIL", *fails, sep="\n  ")
    sys.exit(1)
print(f"ok: {pin['path']} at {pin['commit']} matches the pin ({len(pin['facts'])} facts, {len(pin['fields'])} fields)")
