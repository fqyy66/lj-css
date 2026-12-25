#!/usr/bin/env python3
"""Subset CJK fonts for the showcase (Noto Serif SC / Noto Sans SC).
Requires: pip install fonttools brotli
Collects every character used in site/ + docs/ so the showcase stays fully self-hosted.
Downloaded variable TTFs and the intermediate char list are cached under .cache/fonts
(git-ignored); the generated WOFF2 subsets are written to site/assets/fonts/.
"""
import glob, os, sys, subprocess, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, ".cache", "fonts")
SRC = os.path.join(CACHE, "fonts-src")
OUT = os.path.join(ROOT, "site", "assets", "fonts")
os.makedirs(OUT, exist_ok=True)
SOURCES = {
    "NotoSerifSC.ttf": "https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifsc/NotoSerifSC%5Bwght%5D.ttf",
    "NotoSansSC.ttf": "https://raw.githubusercontent.com/google/fonts/main/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf",
}
def ensure_source(name):
    p = os.path.join(SRC, name)
    if os.path.exists(p) and os.path.getsize(p) > 1_000_000:
        return p
    os.makedirs(SRC, exist_ok=True)
    print("downloading " + name + " (variable TTF, ~20 MB)…")
    urllib.request.urlretrieve(SOURCES[name], p)
    return p
chars = set(chr(c) for c in range(32, 127))
base = "，。、；：？！“”‘’（）《》〈〉「」『』【】·—…○●◎◇◆□■△▲※→←↑↓×÷±°′″№℃￥％＆＠＃＊＋－／＝～｜＼＾＿｀｛｝"
chars.update(base)
files = []
for pattern in ["site/**/*.html", "site/**/*.js", "docs/**/*.md"]:
    files += glob.glob(os.path.join(ROOT, pattern), recursive=True)
for f in files:
    if os.path.isfile(f):
        try:
            chars.update(open(f, encoding="utf-8").read())
        except Exception:
            pass
chars = sorted(c for c in chars if c not in "\n\r\t")
text = "".join(chars)
os.makedirs(CACHE, exist_ok=True)
text_file = os.path.join(CACHE, "chars.txt")
open(text_file, "w", encoding="utf-8").write(text)
print(f"chars: {len(chars)} from {len(files)} files")
jobs = [
    ("NotoSerifSC.ttf", "noto-serif-sc-subset.woff2"),
    ("NotoSansSC.ttf", "noto-sans-sc-subset.woff2"),
]
for src, dst in jobs:
    try:
        srcp = ensure_source(src)
    except Exception as e:
        print("download failed for", src, "→", e); continue
    dstp = os.path.join(OUT, dst)
    cmd = [sys.executable, "-m", "fontTools.subset", srcp,
           "--text-file=" + text_file,
           "--flavor=woff2", "--output-file=" + dstp,
           "--layout-features=kern,liga,clig,calt,locl,ccmp,mark,mkmk",
           "--no-hinting", "--desubroutinize", "--drop-tables+=DSIG",
           "--name-IDs=*"]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print("FAILED", src, r.stderr[-800:]); continue
    print(f"{dst}: {os.path.getsize(dstp)/1024:.1f} KB")
