#!/usr/bin/env python3
"""
Make light preview images for the project cards.

Your original images stay exactly as they are and are what visitors see in the
full-size viewer. This script only adds small WebP copies, saved as
assets/thumbs/<same-file-name>.webp, which the cards load first so the page
stays fast.

Run it after adding or replacing a design:   python tools/build-thumbs.py
Needs Pillow once:                           pip install pillow
"""
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is missing. Install it with:  pip install pillow")

ROOT = Path(__file__).resolve().parent.parent
SOURCES = ["poster", "merch", "websites"]      # folders inside assets/ that hold project images
OUT = ROOT / "assets" / "thumbs"
EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp"}
MAX_SIZE = (900, 1100)                          # width, height in pixels
QUALITY = 84


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    made = skipped = 0
    for folder in SOURCES:
        for src in sorted((ROOT / "assets" / folder).glob("*")):
            if src.suffix.lower() not in EXTENSIONS:
                continue
            dst = OUT / (src.stem + ".webp")
            if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
                skipped += 1
                continue
            with Image.open(src) as im:
                im = ImageOps.exif_transpose(im)
                im.thumbnail(MAX_SIZE, Image.LANCZOS)
                if im.mode not in ("RGB", "RGBA"):
                    im = im.convert("RGB")
                im.save(dst, "WEBP", quality=QUALITY, method=6)
            made += 1
            print(f"  {src.name}  ->  {dst.name}  ({dst.stat().st_size // 1024} KB)")
    print(f"\nDone: {made} created, {skipped} already up to date.")


if __name__ == "__main__":
    main()
