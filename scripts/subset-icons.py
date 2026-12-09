"""
Rebuilds public/fonts/fa-solid-subset.woff2 from the Font Awesome solid font.

Usage:  python scripts/subset-icons.py
Requires: pip install fonttools brotli

It scans the codebase for `fa-*` class names, maps each one to its codepoint
using node_modules/@fortawesome/fontawesome-free/css/all.min.css, and writes a
woff2 containing only those glyphs. Re-run it whenever you add a new solid icon
class in the code.
"""

import glob
import os
import re

from fontTools import subset

import utils.transport
import utils.session
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSS = os.path.join(ROOT, "node_modules/@fortawesome/fontawesome-free/css/all.min.css")
SRC_FONT = os.path.join(ROOT, "node_modules/@fortawesome/fontawesome-free/webfonts/fa-solid-900.woff2")
OUT_FONT = os.path.join(ROOT, "public/fonts/fa-solid-subset.woff2")

BACKSLASH = chr(92)

with open(CSS, encoding="utf-8") as fh:
    css = fh.read()

# Map "fa-<name>" -> codepoint from rules like `.fa-phone{--fa:"\f095"}`
codepoints = {}
for rule in css.split("}"):
    if '{--fa:"' not in rule:
        continue
    selector, rest = rule.split('{--fa:"', 1)
    hex_value = rest.split('"', 1)[0].strip().lstrip(BACKSLASH)
    try:
        code = int(hex_value, 16)
    except ValueError:
        continue
    for name in re.findall(r"\.fa-([a-z0-9-]+)", selector):
        codepoints["fa-" + name] = code

patterns = [
    "app/**/*.js", "app/**/*.jsx",
    "components/**/*.js", "components/**/*.jsx",
    "container/**/*.js", "container/**/*.jsx",
    "partials/**/*.js", "partials/**/*.jsx",
    "public/data/**/*.json", "data/**/*.json",
]
used = set()
for pattern in patterns:
    for path in glob.glob(os.path.join(ROOT, pattern), recursive=True):
        with open(path, encoding="utf-8", errors="ignore") as fh:
            used.update(re.findall(r"fa-[a-z0-9-]+", fh.read()))

unicodes = sorted({codepoints[c] for c in used if c in codepoints})
os.makedirs(os.path.dirname(OUT_FONT), exist_ok=True)
subset.main([
    SRC_FONT,
    "--unicodes=" + ",".join("U+%04X" % code for code in unicodes),
    "--flavor=woff2",
    "--no-hinting",
    "--layout-features=",
    "--output-file=" + OUT_FONT,
])
print("Wrote %s (%d icons, %d bytes)" % (OUT_FONT, len(unicodes), os.path.getsize(OUT_FONT)))
