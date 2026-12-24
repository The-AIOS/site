"""Write src/data/roadmap-story/{en,es,pt}.json from marketing's copy, one file per language.
Usage: python3 scripts/roadmap-story-gen.py <landing-roadmap folder> src/data/roadmap-story
Reads final-en.md with home-section-04-and-page.md, and final-es.md and final-pt.md, which hold everything.
A card of a shipment that is about to ship waits in s0N-card.md, with "(open)" for the dates its releases do not
have yet; it is read only while the final files have no card for that shipment. The live build refuses an open date.
Edit the words there, never in the JSON. It stops on anything missing in a language."""
import glob, json, os, re, sys

src, out = sys.argv[1:3]
read = lambda n: open(os.path.join(src, n), encoding="utf-8").read()

# The App's staged pictures: folder, size, and the English text (es and pt carry theirs in § 7).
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
 "e5-hookg-ask": ("landing", 1240, 824, None), "e5-hookg-card": ("landing", 1240, 996, None), "s03-morning": ("landing", 1220, 1520, None),
 "s04-model-known": ("landing", 1240, 1340, None), "s04-model-ask": ("landing", 1240, 540, None),
 "s05-sends-1": ("landing", 1240, 988, None), "s05-sends-2": ("landing", 1240, 1284, None),
}
SCENES = {
 "e2-app": ["download-setup"], "e3-floor": ["c6-about-you"], "e4-context": ["c2-plan"], "e4-status": ["c1-home"],
 "e5-team": ["c5a-sentence", "c5b-proposal", "c5b-approve", "c5c-bakery-consultant"], "e5-cockpit": ["c3-lead-generator"],
 "e5-hookg": ["e5-hookg-ask", "e5-hookg-card"], "s03-morning": ["s03-morning"], "s04-model": ["s04-model-known", "s04-model-ask"], "s05-sends": ["s05-sends-1", "s05-sends-2"],
}
EN = {
 "privacy": "Privacy", "terms": "Terms", "monthYear": "{month} {year}",
 "long": "January February March April May June July August September October November December".split(),
 "short": "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(),
 "accent": {"start": "what ships next", "era-0": "is born", "era-1": "published", "era-2": "more than one session", "era-3": "measures itself",
            "era-4": "knowing you", "era-5": "a team", "shipments": "shipments", "here": "a team you can trust", "ahead": "in order"},
}
UI = "start today earlier later count open close tryIt copy copied play releaseNotes goTo track shipment shipped privacy terms madeUp".split()

def fields(block):
    return {m.group(1): m.group(2).strip() for m in re.finditer(r"^- `([a-z]+)`[^:`]*: (.+)$", block, re.M)}

def table(block):
    rows = [[c.strip() for c in l.strip().strip("|").split("|")] for l in block.splitlines() if l.startswith("|")]
    return [r for r in rows if not set("".join(r)) <= set("-: ")]

def section(text, a, b=None):
    i = text.index(a)
    return text[i:text.index(b, i)] if b else text[i:]

def story(lang):
    text = read(f"final-{lang}.md")
    page = read("home-section-04-and-page.md") if lang == "en" else text
    die = lambda why: sys.exit(f"final-{lang}.md: {why}")
    need = lambda d, k, what: d[k] if d.get(k) else die(f"no `{k}` in {what}")

    def blocks(pattern):
        for m in re.finditer(pattern, text, re.M):
            nxt = re.search(r"^(\*\*[a-z0-9-]+\*\*|### |## )", text[m.end():], re.M)
            yield m, text[m.end():m.end() + (nxt.start() if nxt else len(text))]
    def opening(label):
        m = re.search(rf"^- {re.escape(label)}: `(.+?)`", page, re.M)
        return m.group(1) if m else die(f"no '{label}'")

    cards = {m.group(1): fields(b) for m, b in blocks(r"^\*\*([a-z0-9-]+)\*\*.*$")}
    on_shipment = {m.group(2): m.group(1) for m in re.finditer(r"^\*\*(s0\d-[a-z]+)\*\* \(\D*(\d+)\)", text, re.M)}
    for path in sorted(glob.glob(os.path.join(src, "s0?-card.md"))):
        part = re.search(rf"^### {lang}\n(.*?)(?=^##)", read(os.path.basename(path)), re.M | re.S) or die(f"{os.path.basename(path)} has no {lang}")
        m = re.search(r"^\*\*(s0\d-[a-z]+)\*\* \(\D*(\d+)\)", part.group(1), re.M)
        if m.group(2) not in on_shipment: cards[m.group(1)] = fields(part.group(1)); on_shipment[m.group(2)] = m.group(1)

    # Buttons, dates, coloured words and picture texts: the English ones are here and in § 0, the others in §§ 6 and 7.
    if lang == "en":
        line = re.search(r"^UI strings, .*$", text, re.M).group(0).split(": ", 1)[1]
        ui = {m.group(1): m.group(2).strip() for m in re.finditer(r"`(\w+)` ([^`(·]+)", line)} | {k: EN[k] for k in ("privacy", "terms")}
        fold = line[line.index("`fold`"):line.index("(the button under")]
        long, short, month_year, accent = EN["long"], EN["short"], EN["monthYear"], EN["accent"]
        # The seven newest texts are marketing's to edit in one place.
        alts = {k: v[3] for k, v in FR.items() if v[3]} | {r[1].strip("`"): r[2] for r in table(read("picture-texts-2026-12-24.md"))[1:]}
    else:
        s6, s7 = section(text, "## 6.", "## 7."), section(text, "## 7.", "## 8.")
        two = {r[0].strip("`"): r[1] for r in table(s6) if len(r) == 2}
        ui, fold = two, need(two, "fold", "§ 6")
        names = lambda label: [w.strip() for w in re.search(rf"{label}: ([^.]+)\.", s6).group(1).split(",")]
        long, short = names("The names"), names("The short names")
        sample = re.search(r"Month as a title: `(.+?)`", s6).group(1)
        month_year = sample.replace(long[11], "{month}").replace("2026", "{year}")
        accent = {r[0].strip("`"): r[2] for r in table(s6)[1:] if len(r) == 3 and r[0] != "Screen"}
        alts = {r[0].strip("`"): r[1] for r in table(s7)[1:]}
    if len(long) != 12 or len(short) != 12: die("twelve months, long and short")
    strings = {k: need(ui, k, "the buttons") for k in UI}
    strings["fold"] = re.findall(r"\{n\} ([^\W\d_]+)", fold)
    if len(strings["fold"]) != 4: die(f"`fold` needs cards, shipments, card, shipment: {strings['fold']}")

    def rels(s):
        r = re.findall(r"(aios-app|aios-glass|aios) (v[\d.]+) \((\d{4}-\d{2}-\d{2}|open)\)", s)
        return [{"repo": a, "tag": b, "date": c} for a, b, c in r] if r else die(f"no release in {s!r}")
    def frame(n):
        folder, w, h, _ = FR[n]
        return {"src": f"/{folder}/{n}.webp", "w": w, "h": h, "alt": alts.get(n) or die(f"no text for the picture {n}")}
    def card(cid):
        f = cards[cid]; c = {"id": cid, "title": f["title"], "line": f["line"], "body": f["body"]}
        if "try" in f: c["tryIt"] = f["try"]
        # A card before the first release has a day instead of releases; roadmap.ts allows it in era-0 only.
        if "releases" in f: c["rel"] = rels(f["releases"])
        elif re.fullmatch(r"\d{4}-\d{2}-\d{2}|today", f.get("date", "")): c["on"] = f["date"]
        else: die(f"{cid} has neither releases nor a date")
        want = f.get("scene", "no").split()[0].rstrip(",;.") == "yes"
        if want != (cid in SCENES): die(f"{cid}: scene is {f.get('scene')!r}, but the pictures say otherwise")
        if want: c["scene"] = {"frames": [frame(n) for n in SCENES[cid]]}
        return c

    sec1 = fields(section(text, "## 1.", "## 2."))
    first = opening("Opening line")
    if not sec1["intro"].startswith(first): die("the intro no longer opens with the opening line")
    eras = []
    for m, b in blocks(r"^### (era-\d)\s*$"):
        f = fields(b); n = m.group(1)[-1]
        eras.append({"id": m.group(1), **{k: f[k] for k in ("months", "title", "sub", "also") if k in f}, "cards": [card(c) for c in cards if c.startswith(f"e{n}-")]})
    es = fields(next(blocks(r"^### era-shipments.*$"))[1])
    s3, s4 = fields(section(text, "## 3.", "## 4.")), fields(section(text, "## 4.", "## 5."))
    s = {
        "_": f"Generated from final-{lang}.md by scripts/roadmap-story-gen.py. Edit the words there, not here.",
        "page": {"browserTitle": opening("Browser title"), "description": opening("Description for search engines"), "eyebrow": sec1["eyebrow"], "h": opening("Title"),
                 "opening": first, "intro": sec1["intro"][len(first):].strip(), "footnote": sec1["footnote"]},
        "eras": eras,
        "shipmentsEra": {k: es[k] for k in ("months", "title", "sub")},
        "shipmentCards": {n: card(cid) for n, cid in on_shipment.items()},
        "here": {k: s3[k] for k in ("eyebrow", "h", "sub")},
        "ahead": {**{k: s4[k] for k in ("eyebrow", "h", "line")}, "link": s4["link"].split(" →")[0], "href": re.search(r"`(https://[^`]+)`", s4["link"]).group(1)},
        "marks": [{"id": i, "date": cards[i]["date"].split(",")[0].strip(), "text": cards[i]["text"]} for i in ("mark-muse", "mark-duet")],
        "people": cards["people"]["text"], "accent": accent, "ui": strings, "months": {"long": long, "short": short, "title": month_year},
    }
    if lang != "en":
        s["shipments"] = {r[0]: {"en": {"title": r[1], "value": r[3]}, "title": r[2], "value": r[4]} for r in table(section(text, "## 8."))[1:]}
    return s

all_ = {l: story(l) for l in ("en", "es", "pt")}
# The three pages must tell the same road: same cards, releases, dates, commands and pictures.
# A "Try it" in plain words is translated; a /command or a line with an address is not.
same = lambda t: t if t is None or t.startswith("/") or "https://" in t else "(a sentence)"
shape = lambda s: json.dumps([[(c["id"], c.get("rel"), c.get("on"), same(c.get("tryIt")), [f["src"] for f in c.get("scene", {}).get("frames", [])]) for c in cs]
                              for cs in [e["cards"] for e in s["eras"]] + [list(s["shipmentCards"].values())]] + [list(s["shipmentCards"]), [(m["id"], m["date"]) for m in s["marks"]], sorted(s["accent"])])
for l in ("es", "pt"):
    if shape(all_[l]) != shape(all_["en"]): sys.exit(f"final-{l}.md tells a different road from final-en.md (cards, releases, dates, commands or pictures)")
os.makedirs(out, exist_ok=True)
for l, s in all_.items():
    open(os.path.join(out, f"{l}.json"), "w", encoding="utf-8").write(json.dumps(s, ensure_ascii=False, indent=1) + "\n")
    print(l, sum(len(e["cards"]) for e in s["eras"]), "cards and", len(s["shipmentCards"]), "on shipments")
