#!/usr/bin/env python3
"""Run once, when emerge is on the App Store:

    python3 tools/launch.py https://apps.apple.com/app/id1234567890

Gives the App Store buttons the link, turns off the waiting list for iPhone and
changes the sentences in the blog that say emerge isn't out yet. Everything is
checked before the first file is written.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WAIT = re.compile(r"(emerge|It) isn't (?:on the App Store|released) yet\. The launch is planned for 2027"
                  r"(?:, first on iPhone and later on Android\. Until then, the steps above will help you keep going)?\.")
LEFT = re.compile(r"planned for 2027|(?:emerge|It) isn't (?:on the App Store|released) yet")
# The Download button in the menu keeps its link to /download
BUTTON = '<a class="store" data-store href="/download">'
EMPTY = "const STORE = '';"


def main():
    if len(sys.argv) != 2 or not re.fullmatch(r"https://apps\.apple\.com/[\w./%-]*id\d+", sys.argv[1]):
        sys.exit(__doc__)
    link = sys.argv[1]
    new, texts, buttons = {}, 0, 0
    for page in sorted(ROOT.rglob("*.html")):
        old = page.read_text(encoding="utf-8")
        text, n = WAIT.subn(lambda m: ("emerge is" if m[1] == "emerge" else "It's")
                            + f' on the <a href="{link}">App Store</a>.', old)
        if LEFT.search(text):
            sys.exit(f"Nothing changed. Check the text about the launch in {page.relative_to(ROOT)}")
        texts, buttons = texts + n, buttons + text.count(BUTTON)
        text = text.replace(BUTTON, BUTTON.replace("/download", link))
        if text != old:
            new[page] = text
    core = ROOT / "site/core.js"
    script = core.read_text(encoding="utf-8")
    if script.count(EMPTY) != 1 or not texts or not buttons:
        sys.exit("Nothing changed. Has this already been run?")
    new[core] = script.replace(EMPTY, f"const STORE = '{link}';")
    for path, text in new.items():
        path.write_text(text, encoding="utf-8")
    print(f"{texts} texts and {buttons} buttons changed in {len(new)} files.")


if __name__ == "__main__":
    main()
