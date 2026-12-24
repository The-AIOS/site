"""Copy what the home page's road needs from the roadmap's public build into src/data/roadmap.public.json.
Usage: python3 scripts/roadmap-data.py <roadmap folder>/public/roadmap.json"""
import json, sys
d = json.load(open(sys.argv[1]))
out = {k: d[k] for k in ("generated", "shipments", "releases", "contributors")}
# Only what the page reads: a due date is internal until its shipment ships.
KEEP = ("n", "title", "value", "status", "shipped_on", "releases")
out["shipments"] = [{k: s[k] for k in KEEP if k in s} | {"milestones": {r: {"url": m["url"]} for r, m in s["milestones"].items()}} for s in d["shipments"]]
open("src/data/roadmap.public.json", "w").write(json.dumps(out, ensure_ascii=False, indent=1) + "\n")
print(len(out["shipments"]), "shipments,", len(out["releases"]), "releases,", out["contributors"], "contributors")
