"""Makes the light WebP photos the site uses.

  python3 tools/photos.py                 card photos for any product photo that has none yet
  python3 tools/photos.py new-photo.jpg   also converts new-photo.jpg (in assets/products) to WebP

Product page photo:  assets/products/NAME.webp       (up to 1400 px)
Shop card photo:     assets/products/card/NAME.webp  (up to 480 px)
Then write "NAME.webp" as the image in js/products.js. Needs Python with Pillow 11.3 or newer.
"""
import io
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image, ImageCms, ImageOps

PRODUCTS = Path(__file__).resolve().parent.parent / "assets" / "products"
CARDS = PRODUCTS / "card"
FULL_PX, CARD_PX = 1400, 480


def load(path):
    im = ImageOps.exif_transpose(Image.open(path))
    icc = im.info.get("icc_profile")
    im = im.convert("RGBA" if "A" in im.getbands() or "transparency" in im.info else "RGB")
    if icc:
        srgb = ImageCms.createProfile("sRGB")
        im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), srgb, outputMode=im.mode)
    im.info.clear()
    return im


def save(im, path, px, quality):
    im = im.copy()
    im.thumbnail((px, px), Image.LANCZOS)
    im.save(path, "WEBP", quality=quality, method=6)


def card(path):
    save(load(path), CARDS / (path.stem + ".webp"), CARD_PX, 82)


def full(path):
    save(load(path), path.with_suffix(".webp"), FULL_PX, 88)
    card(path)


if __name__ == "__main__":
    CARDS.mkdir(exist_ok=True)
    named = [PRODUCTS / name for name in sys.argv[1:]]
    with ProcessPoolExecutor() as pool:
        list(pool.map(full, named))
        # One file per name; when a name has several formats, the WebP one wins
        files = {p.stem: p for p in sorted(PRODUCTS.iterdir()) if p.is_file()}
        list(pool.map(card, [p for name, p in files.items() if not (CARDS / (name + ".webp")).exists()]))
