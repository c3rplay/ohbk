#!/usr/bin/env python3
"""Generate the Open Graph / Twitter Card image for the private listen page."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "og.png"

W, H = 1200, 630
BG = (9, 9, 10)
TEXT = (243, 239, 230)
MUTED = (154, 148, 136)
ACCENT = (198, 163, 106)
LINE = (42, 40, 36)

SERIF = "/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf"
SERIF_BOLD = "/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/macos/Inter-Medium.ttf"
SANS_REG = "/usr/share/fonts/truetype/macos/Inter-Regular.ttf"


def main() -> None:
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    draw.rectangle((48, 48, W - 49, H - 49), outline=LINE, width=1)
    draw.line((96, 168, 220, 168), fill=ACCENT, width=2)

    label = ImageFont.truetype(SANS, 22)
    title = ImageFont.truetype(SERIF_BOLD, 118)
    subtitle = ImageFont.truetype(SANS_REG, 28)
    tracks = ImageFont.truetype(SANS, 24)

    draw.text((96, 112), "C3RPLAY", font=label, fill=ACCENT)
    draw.text((92, 210), "OHBK", font=title, fill=TEXT)
    draw.text((96, 360), "Écoute privée  ·  2 inédits", font=subtitle, fill=MUTED)
    draw.text((96, 500), "01   S.S.O          02   ZALÉA", font=tracks, fill=TEXT)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "PNG", optimize=True)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
