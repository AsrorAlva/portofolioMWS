#!/usr/bin/env python3
"""Generate about-me/, work/ and side-work/ index.html from the root index.html.

Edit only index.html, then run:  python3 tools/build-pages.py
Each subpage is the same document with a different body class (CSS shows one
section per page) and paths one level up.
"""
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
source = (root / "index.html").read_text(encoding="utf-8")

for page in ("about-me", "work", "side-work"):
    html = source.replace('<body class="page-home">', f'<body class="page-{page}">')
    # Prefix relative href/src values (not absolute URLs, anchors or empty values).
    html = re.sub(r'(href|src)="(?!https?:|mailto:|#|/|")([^"]*)"',
                  lambda m: f'{m.group(1)}="../{m.group(2) if m.group(2) != "./" else ""}"', html)
    out = root / page / "index.html"
    out.write_text(html, encoding="utf-8")
    print("wrote", out.relative_to(root))
