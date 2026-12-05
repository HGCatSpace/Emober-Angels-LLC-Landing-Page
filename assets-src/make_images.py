"""Build the site's responsive images from assets-src/img. Re-running overwrites the same files.

uv run --no-project --with pillow python assets-src/make_images.py
"""
from pathlib import Path
from PIL import Image

SRC = Path(__file__).parent / "img"
OUT = Path(__file__).parent.parent / "site" / "img"

# source file -> widths to emit; never upscale past the source
JOBS = {
    "hero-road.png": (960, 1536),
    "about-lima-rider.png": (800, 1672),
}


def build(name: str, widths: tuple[int, ...]) -> list[Path]:
    im = Image.open(SRC / name).convert("RGB")
    stem, made = Path(name).stem, []
    for w in widths:
        w = min(w, im.width)
        frame = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        for fmt, opts in (("avif", {"quality": 55}), ("webp", {"quality": 78, "method": 6})):
            out = OUT / f"{stem}-{w}.{fmt}"
            frame.save(out, fmt.upper(), **opts)
            made.append(out)
    return made


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, widths in JOBS.items():
        for p in build(name, widths):
            assert Image.open(p).width in widths  # the file decodes at the width we asked for
            print(f"{p.relative_to(OUT.parent)}  {p.stat().st_size // 1024} KB")
