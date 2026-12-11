#!/usr/bin/env python3
"""Convert images to WebP, 1200 px wide (height keeps the aspect ratio),
lowering quality until each file fits under --max-kb (default 150 KB).

Usage: python3 scripts/to-webp.py SRC_DIR_OR_FILES... [-o img]
Needs Pillow:  pip install pillow
"""
import argparse, io, pathlib
from PIL import Image

EXTS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp", ".tif", ".tiff"}

def convert(src, out_dir, width, quality, max_kb):
    im = Image.open(src)
    im = im.convert("RGBA") if im.mode in ("P", "LA", "RGBA") or "transparency" in im.info else im.convert("RGB")
    h = round(im.height * width / im.width)
    im = im.resize((width, h), Image.LANCZOS)
    q = quality
    while True:
        buf = io.BytesIO()
        im.save(buf, "WEBP", quality=q, method=6)
        if buf.tell() <= max_kb * 1024 or q <= 40:
            break
        q -= 4
    dst = out_dir / (src.stem + ".webp")
    dst.write_bytes(buf.getvalue())
    print(f"{src.name} -> {dst}  {width}x{h}  ratio={h / width:.3f}  q={q}  {buf.tell() // 1024} KB")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("sources", nargs="+")
    ap.add_argument("-o", "--out", default="img")
    ap.add_argument("-w", "--width", type=int, default=1200)
    ap.add_argument("-q", "--quality", type=int, default=84)
    ap.add_argument("--max-kb", type=int, default=150)
    a = ap.parse_args()
    out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
    for s in a.sources:
        p = pathlib.Path(s)
        files = sorted(f for f in p.iterdir() if f.suffix.lower() in EXTS) if p.is_dir() else [p]
        for f in files:
            convert(f, out, a.width, a.quality, a.max_kb)

if __name__ == "__main__":
    main()
