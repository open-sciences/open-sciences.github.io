"""Run after adding okay or removing a post or test:  python build.py"""
import json, re
from pathlib import Path

base = Path(__file__).parent
posts, tests = [], []
for f in sorted((base / "posts").glob("*.md")):
    text = f.read_text(encoding="utf-8-sig")
    meta = {}
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if m:
        meta = dict(l.split(": ", 1) for l in m[1].splitlines() if ": " in l)
        text = text[m.end():]
    h = re.search(r"^# (.+)", text, re.M)
    posts.append({"id": f.stem, "title": h[1].strip() if h else f.stem, "category": meta.get("category", "Biology"),
                  "date": meta.get("date", ""), "excerpt": meta.get("excerpt", ""), "markdown": text})
for subject in ("biology", "chemistry"):
    for f in sorted((base / "mock-tests" / subject).glob("*.html")):
        text = f.read_text(encoding="utf-8-sig")
        def find(pattern, default):
            m = re.search(pattern, text, re.S | re.I)
            return m[1].strip() if m else default
        tests.append({"id": f.stem, "subject": subject, "title": find(r"<title>(.*?)</title>", f.stem),
                      "questionsCount": find(r'name="questions" content="(.*?)"', "Mock test"),
                      "duration": find(r'name="duration" content="(.*?)"', "Self-paced"),
                      "path": f"mock-tests/{subject}/{f.name}"})
(base / "js" / "data.js").write_text("const SITE = " + json.dumps({"posts": posts, "tests": tests}) + ";", encoding="utf-8")
print(f"Done: {len(posts)} posts, {len(tests)} tests")
