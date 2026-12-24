"""Generate the data block of src/data/roadmap-story.ts from marketing's final-en.md.
Usage: python3 scripts/roadmap-story-gen.py <final-en.md> <home-section-04-and-page.md> src/data/roadmap-story.ts  (rewrites the GENERATED block in place)"""
import re, sys, json
md, page_md, ts = sys.argv[1:4]
text = open(md).read()
page = open(page_md).read()
J = lambda s: json.dumps(s, ensure_ascii=False)

# Scenes: the App frames already staged for each card id (alt texts from the staging), and the cards that open to text only.
FR = {
 "download-setup": ("hill", 1484, 1420, "The AIOS App's setup: four steps, each checked as it finishes. Install what I need is done; Log in to Claude is next."),
 "c6-about-you": ("landing", 2264, 956, "The App's ABOUT YOU card, declared 5 and observed 9, with INTENT.md and USER.md under them; beside it the observed file preferences.md, updated today, open at two entries dated 2026-12-12."),
 "c2-plan": ("landing", 1312, 1184, "Today's plan, written by the plan session: what is due, what is overdue, the two calls that matter, and the cash line the accountant updated."),
 "c1-home": ("landing", 1408, 1722, "The AIOS App: today's plan open in the editor, and below it three sessions running as tabs, accountant, lawyer and writer, the accountant reporting the new cash figure."),
 "c5a-sentence": ("landing", 1240, 454, "The App's Ask AIOS box with the sentence typed: I want to open a small bakery. It goes to a new session named bakery-launch."),
 "c5b-proposal": ("landing", 1660, 550, "The session's proposal: three sessions, bakery-consultant, bakery-finance and bakery-market, with what each one owns. Nothing has started."),
 "c5b-approve": ("landing", 1670, 530, "The owner replies Approve, and the session starts its first action."),
 "c5c-bakery-consultant": ("landing", 880, 1550, "The bakery-consultant session's first result: four weeks to a go or no-go on a lease, one line per week."),
 "c3-lead-generator": ("landing", 880, 1300, "The lead-generator session leaving four names to call this week, with the reason for each."),
}
SCENES = {
 "e2-app": ["download-setup"], "e3-floor": ["c6-about-you"], "e4-context": ["c2-plan"], "e4-status": ["c1-home"],
 "e5-team": ["c5a-sentence", "c5b-proposal", "c5b-approve", "c5c-bakery-consultant"], "e5-cockpit": ["c3-lead-generator"],
}
# The copy asks for a scene here and none is staged yet: the card opens to text only. When its
# frames are staged and signed, move the id to SCENES.
TEXT_ONLY = {"e5-hookg", "s03-morning", "s04-model", "s05-sends"}
REPO = {"aios": "a", "aios-app": "app", "aios-glass": "glass"}

def fields(block):
    return {m.group(1): m.group(2).strip() for m in re.finditer(r"^- `([a-z]+)`[^:`]*: (.+)$", block, re.M)}

def blocks(pattern):
    out = []
    for m in re.finditer(pattern, text, re.M):
        start = m.end(); nxt = re.search(r"^(\*\*[a-z0-9-]+\*\*|### |## )", text[start:], re.M)
        out.append((m, text[start:start + (nxt.start() if nxt else len(text))]))
    return out

def rels(s):
    r = re.findall(r"(aios(?:-app|-glass)?) (v[\d.]+) \((\d{4}-\d\d-\d\d)\)", s)
    if not r: sys.exit(f"no releases in: {s}")
    return "[" + ", ".join(f'{REPO[repo]}("{tag}", "{d}")' for repo, tag, d in r) + "]"

def scene(cid, f):
    want = f.get("scene", "no").startswith("yes")
    sc = SCENES.get(cid)
    if cid in TEXT_ONLY and want and not sc: return ""
    if want != bool(sc): sys.exit(f"{cid}: scene {f.get('scene')} but mapping {sc!r}")
    if not sc: return ""
    fr = ", ".join(f'F({J(n)}, {FR[n][1]}, {FR[n][2]}, {J(FR[n][3])}{", " + J(FR[n][0]) if FR[n][0] != "landing" else ""})' for n in sc)
    return f"\n        scene: {{ frames: [{fr}] }},"

def card(cid, f, ind="      "):
    out = [f"{ind}{{", f"{ind}  id: {J(cid)},", f"{ind}  title: {J(f['title'])},", f"{ind}  line: {J(f['line'])},", f"{ind}  body: {J(f['body'])},"]
    if "try" in f: out.append(f"{ind}  tryIt: {J(f['try'])},")
    out.append(f"{ind}  rel: {rels(f['releases'])},")
    s = scene(cid, f)
    if s: out.append(s.replace("\n        ", "\n" + ind + "  ").lstrip("\n"))
    out.append(f"{ind}}},")
    return "\n".join(out)

sec1 = fields(text[text.index("## 1. The section"):text.index("## 2.")])
def opening(label):
    m = re.search(rf"^- {re.escape(label)}: `(.+?)`", page, re.M)
    return m.group(1) if m else sys.exit(f"no '{label}' in {page_md}")

first = opening("Opening line")
if not sec1["intro"].startswith(first.rstrip(".")): sys.exit("the intro no longer opens with the opening line")
walk = sec1["intro"].split(". ", 1)[1]
g = ["// BEGIN GENERATED from final-en.md and home-section-04-and-page.md by scripts/roadmap-story-gen.py; edit the copy there, not here.",
     "export const PAGE = {", f"  browserTitle: {J(opening('Browser title'))},", f"  description: {J(opening('Description for search engines'))},",
     f"  eyebrow: {J(sec1['eyebrow'])},", f"  h: {J(opening('Title'))},", f"  opening: {J(first)},", f"  intro: {J(walk)},", f"  footnote: {J(sec1['footnote'])},", "};", "",
     "export const ERAS: Era[] = ["]
eras = blocks(r"^### (era-\d)\s*$")
cards = {m.group(1): f for m, f in [(m, fields(b)) for m, b in blocks(r"^\*\*([a-z0-9-]+)\*\*.*$")]}
order = [m.group(1) for m in re.finditer(r"^\*\*([a-z0-9-]+)\*\*", text, re.M)]
for m, b in eras:
    eid = m.group(1); f = fields(b)
    g += ["  {", f"    id: {J(eid)},", f"    months: {J(f['months'])},", f"    title: {J(f['title'])},", f"    sub: {J(f['sub'])},"]
    if "also" in f: g.append(f"    also: {J(f['also'])},")
    g.append("    cards: [")
    for cid in [c for c in order if c.startswith(f"e{eid[-1]}-")]:
        g.append(card(cid, cards[cid]))
    g += ["    ],", "  },"]
g.append("];")
es = fields(blocks(r"^### era-shipments.*$")[0][1])
g += ["", "/** The shipments stretch: milestones from the data under these fixed words. */", "export const SHIPMENTS_ERA = {", '  id: "era-shipments",',
      f"  months: {J(es['months'])},", f"  title: {J(es['title'])},", f"  sub: {J(es['sub'])},", "};", "",
      "/** Story cards hung on a shipment by number; a card shows once its shipment has shipped. */", "export const SHIPMENT_CARDS: Record<number, Card> = {"]
for m in re.finditer(r"^\*\*(s0\d-[a-z]+)\*\* \(shipment (\d+)\)", text, re.M):
    g.append(f"  {m.group(2)}: " + card(m.group(1), cards[m.group(1)], "  ").lstrip())
g.append("};")
s3 = fields(text[text.index("## 3."):text.index("## 4.")]); s4 = fields(text[text.index("## 4."):text.index("## 5.")])
g += ["", "export const HERE = {", f"  eyebrow: {J(s3['eyebrow'])},", f"  h: {J(s3['h'])},", f"  sub: {J(s3['sub'])},", "};", "",
      "export const AHEAD = {", f"  eyebrow: {J(s4['eyebrow'])},", f"  h: {J(s4['h'])},", f"  line: {J(s4['line'])},",
      f"  link: {J(s4['link'].split(' →')[0])},", '  href: "https://github.com/orgs/The-AIOS/projects/1",', "};", "",
      "export const MARKS = ["]
for mid in ["mark-muse", "mark-duet"]:
    f = cards[mid]
    g += ["  {", f"    id: {J(mid)},", f"    date: {J(f['date'].split(',')[0].strip())},", f"    text: {J(f['text'])},", "  },"]
g += ["];", "// END GENERATED"]
src = open(ts).read()
a, b = src.index("// BEGIN GENERATED"), src.index("// END GENERATED") + len("// END GENERATED")
open(ts, "w").write(src[:a] + "\n".join(g) + src[b:])
print("ok", len(order), "ids")
