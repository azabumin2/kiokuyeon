"""Header partner logo: J&K MUSUBI heart mark + wordmark, as on the business card.

Usage: python site-src/prepare_jkmusubi.py <heart image> <wordmark image>
Both sources have a white background; it becomes transparent so the logo sits on the ivory header.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / 'site' / 'img' / 'logo-jkmusubi.webp'


def cut_white(path: str) -> Image.Image:
    rgb = np.asarray(Image.open(path).convert('RGB')).astype(float)
    a = 1 - rgb.min(axis=2) / 255
    a[a < .035] = 0  # JPEG noise
    safe = np.where(a > 0, a, 1)[..., None]
    col = np.clip((rgb - 255 * (1 - safe)) / safe, 0, 255)
    im = Image.fromarray(np.dstack([col, a * 255]).round().astype('uint8'), 'RGBA')
    return im.crop(im.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox())


heart, word = cut_white(sys.argv[1]), cut_white(sys.argv[2])
h = round(word.height * 1.55)
heart = heart.resize((round(heart.width * h / heart.height), h), Image.LANCZOS)
gap = 10
out = Image.new('RGBA', (heart.width + gap + word.width, h), (255, 255, 255, 0))
out.paste(heart, (0, 0))
out.paste(word, (heart.width + gap, (h - word.height) // 2))
out.save(OUT, quality=95, method=6)
print(OUT.name, out.size, OUT.stat().st_size)
