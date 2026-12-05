"""Build the touch icons and the Open Graph image into site/. Re-running overwrites them.

uv run --no-project --with pillow --with fonttools --with brotli python assets-src/make_social.py
Needs rsvg-convert (librsvg) for the isotype.
"""
import subprocess
import tempfile
from pathlib import Path

from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).parent.parent
SITE, SRC = ROOT / "site", ROOT / "assets-src"
NAVY, PAPER, COPPER_LIGHT, MIST = "#13213A", "#F6F5F1", "#D9A27E", "#C6CBD6"
TMP = Path(tempfile.mkdtemp())


def iso(size: int) -> Image.Image:
    out = TMP / f"iso-{size}.png"
    subprocess.run(["rsvg-convert", "-w", str(size), "-h", str(size), "-o", str(out), str(SRC / "brand/isotype-reverse.svg")], check=True)
    return Image.open(out).convert("RGBA")


def font(woff2: str, size: int, **axes: float) -> ImageFont.FreeTypeFont:
    ttf = TMP / (Path(woff2).stem + ".ttf")
    if not ttf.exists():
        f = TTFont(SITE / "fonts" / woff2)
        f.flavor = None
        f.save(ttf)
    order = [a.axisTag for a in TTFont(ttf)["fvar"].axes]
    face = ImageFont.truetype(str(ttf), size)
    face.set_variation_by_axes([axes.get(tag, {"wght": 400, "opsz": size}.get(tag, 0)) for tag in order])
    return face


def tracked(draw, xy, text, face, fill, tracking):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=face, fill=fill)
        x += draw.textlength(ch, font=face) + tracking


def wrap(draw, text, face, width):
    lines, line = [], ""
    for word in text.split():
        trial = f"{line} {word}".strip()
        if draw.textlength(trial, font=face) <= width:
            line = trial
        else:
            lines.append(line)
            line = word
    return lines + [line]


def touch_icon(size: int) -> Image.Image:
    im = Image.new("RGBA", (size, size), NAVY)
    mark = iso(round(size * 0.56))
    im.alpha_composite(mark, ((size - mark.width) // 2, round(size * 0.19)))
    return im.convert("RGB")


def og() -> Image.Image:
    W, H, PANEL = 1200, 630, 560
    im = Image.new("RGB", (W, H), NAVY)
    road = Image.open(SRC / "img/hero-road.png").convert("RGB")
    road = road.resize((round(road.width * H / road.height), H), Image.LANCZOS)
    left = (road.width - (W - PANEL)) // 2
    im.paste(road.crop((left, 0, left + W - PANEL, H)), (PANEL, 0))
    d = ImageDraw.Draw(im)
    im.paste(iso(56), (64, 64), iso(56))
    tracked(d, (136, 76), "EMOBER ANGELS", font("source-serif-4-latin.woff2", 26, wght=600), PAPER, 2.4)
    head = font("source-serif-4-latin.woff2", 50, wght=500)
    y = 190
    for line in wrap(d, "Early checks for founders building what Latin America runs on.", head, PANEL - 128):
        d.text((64, y), line, font=head, fill=PAPER)
        y += 60
    d.rectangle((64, y + 30, 120, y + 32), fill="#B0613A")
    sub = font("schibsted-grotesk-latin.woff2", 22)
    assert 64 + d.textlength("Pre-seed and seed · $25K–$100K checks", font=sub) < PANEL - 40  # stays on the navy panel
    d.text((64, y + 54), "Pre-seed and seed · $25K–$100K checks", font=sub, fill=MIST)
    return im


if __name__ == "__main__":
    for name, im in (("apple-touch-icon.png", touch_icon(180)), ("icon-512.png", touch_icon(512)), ("og.jpg", og())):
        im.save(SITE / name, optimize=True, **({"quality": 86} if name.endswith(".jpg") else {}))
        assert Image.open(SITE / name).size == im.size
        print(name, im.size, (SITE / name).stat().st_size // 1024, "KB")
