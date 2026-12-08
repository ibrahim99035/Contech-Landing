#!/usr/bin/env python3
"""Rebuild the local brand assets from the ConTech admin dashboard repo.

Usage:
    python3 scripts/prepare-brand-assets.py
"""

from __future__ import annotations

import io
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
BRAND = PUBLIC / "brand"

SOURCES = {
    "color": "https://raw.githubusercontent.com/ibrahim99035/Contech-Admin-Dashboaard/main/public/Icons/CT-titled.png",
    "white": "https://raw.githubusercontent.com/ibrahim99035/Contech-Admin-Dashboaard/main/public/Icons/CT%20png%20w-04.png",
    "mark": "https://raw.githubusercontent.com/ibrahim99035/Contech-Admin-Dashboaard/main/public/Icons/x-icon.png",
    "pattern": "https://raw.githubusercontent.com/ibrahim99035/Contech-Admin-Dashboaard/main/public/Icons/CT%20png%20pattern-10.png",
}

BRAND.mkdir(parents=True, exist_ok=True)


def load(name: str) -> Image.Image:
    with urllib.request.urlopen(SOURCES[name], timeout=60) as response:
        return Image.open(io.BytesIO(response.read())).convert("RGBA")


def crop_alpha(image: Image.Image) -> Image.Image:
    bbox = image.getchannel("A").getbbox()
    return image.crop(bbox) if bbox else image


def resize_width(image: Image.Image, width: int) -> Image.Image:
    height = round(image.height * (width / image.width))
    return image.resize((width, height), Image.LANCZOS)


def save_logo(image: Image.Image, name: str) -> None:
    image.save(BRAND / f"{name}.png", optimize=True)
    image.save(BRAND / f"{name}.webp", "WEBP", quality=88, method=6)


def main() -> None:
    color = resize_width(crop_alpha(load("color")), 1800)
    white = resize_width(crop_alpha(load("white")), 1800)
    mark = crop_alpha(load("mark"))
    pattern = crop_alpha(load("pattern"))

    for name, image in (("contech-logo-color", color), ("contech-logo-white", white)):
        save_logo(resize_width(image, 800), f"{name}-800")

    mark_side, padding = 512, 58
    mark.thumbnail((mark_side - padding * 2, mark_side - padding * 2), Image.LANCZOS)
    mark_square = Image.new("RGBA", (mark_side, mark_side), (0, 0, 0, 0))
    mark_square.alpha_composite(mark, ((mark_side - mark.width) // 2, (mark_side - mark.height) // 2))

    for size, name in ((32, "favicon-32.png"), (180, "apple-touch-icon.png"), (512, "favicon.png")):
        mark_square.resize((size, size), Image.LANCZOS).save(PUBLIC / name, optimize=True)

    pattern.thumbnail((1600, 1600), Image.LANCZOS)
    pattern.save(BRAND / "contech-pattern.webp", "WEBP", quality=80, method=6)

    og = Image.new("RGBA", (1200, 630), (28, 63, 124, 255))
    overlay = Image.new("RGBA", og.size, (0, 0, 0, 0))
    draw_overlay = ImageDraw.Draw(overlay)
    draw_overlay.ellipse((-120, 360, 520, 1000), fill=(10, 135, 195, 90))
    draw_overlay.ellipse((820, -180, 1400, 400), fill=(255, 204, 44, 45))
    og.alpha_composite(overlay)

    white_logo = white.copy()
    white_logo.thumbnail((760, 220), Image.LANCZOS)
    og.alpha_composite(white_logo, ((1200 - white_logo.width) // 2, 110))

    regular = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 27)
    bold = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 58)
    draw = ImageDraw.Draw(og)
    for text, font, y, fill in (
        ("Your home, in one app.", bold, 390, (255, 255, 255, 255)),
        ("Smart home automation for apartments, villas, and properties.", regular, 476, (219, 234, 254, 255)),
    ):
        bbox = draw.textbbox((0, 0), text, font=font)
        draw.text(((1200 - (bbox[2] - bbox[0])) // 2, y), text, font=font, fill=fill)
    og.convert("RGB").save(PUBLIC / "og-image.png", optimize=True)


if __name__ == "__main__":
    main()
