"""Hero cutout for thumbnails: rembg (isnet-general-use) on a sharp still, then a solid alpha, only the largest
shape (no stray fragments), an optional crop box and a soft fade at the bottom so a cut-off body never ends in a
hard edge. Also writes a blurred, darkened copy of the same still as a background plate.

  python scripts/photocraft/hero.py STILL OUT_DIR NAME [--crop x0,y0,x1,y1] [--fade 0.35] [--bright 1.15]

Writes OUT_DIR/hero-NAME.png (cutout) and OUT_DIR/plate-NAME.png (1280x720 blurred plate).
"""
import argparse, io
import numpy as np
from PIL import Image, ImageChops, ImageEnhance, ImageFilter
from rembg import new_session, remove
from scipy import ndimage

ap = argparse.ArgumentParser()
ap.add_argument('still'); ap.add_argument('out'); ap.add_argument('name')
ap.add_argument('--crop', default=None, help='x0,y0,x1,y1 in still pixels, applied to the cutout')
ap.add_argument('--fade', type=float, default=0.35, help='fraction of the cutout height faded out at the bottom (0 = none)')
ap.add_argument('--bright', type=float, default=1.1)
ap.add_argument('--keep', type=int, default=1, help='how many of the largest shapes to keep (2 for two people)')
a = ap.parse_args()

src = Image.open(a.still).convert('RGB')
cut = remove(src, session=new_session('isnet-general-use')).convert('RGBA')
arr = np.array(cut)
alpha = arr[..., 3].astype(float)
alpha = np.where(alpha < 25, 0, np.minimum(255, alpha * 4))
mask = alpha > 60
lab, n = ndimage.label(mask)
if n:
    sizes = ndimage.sum(mask, lab, range(1, n + 1))
    keep = np.isin(lab, 1 + np.argsort(sizes)[-a.keep:])
    keep = ndimage.binary_dilation(keep, iterations=3)
    alpha = np.where(keep, alpha, 0)
arr[..., 3] = alpha.astype(np.uint8)
hero = Image.fromarray(arr)
hero.putalpha(hero.split()[-1].filter(ImageFilter.GaussianBlur(1.2)))
rgb = ImageEnhance.Contrast(ImageEnhance.Brightness(hero.convert('RGB')).enhance(a.bright)).enhance(1.08)
hero = Image.merge('RGBA', (*rgb.split(), hero.split()[-1]))
if a.crop:
    hero = hero.crop(tuple(int(v) for v in a.crop.split(',')))
else:
    hero = hero.crop(hero.split()[-1].point(lambda v: 255 if v > 100 else 0).getbbox())
if a.fade > 0:
    w, h = hero.size
    fade = Image.new('L', (w, h), 255)
    start = int(h * (1 - a.fade))
    for y in range(start, h):
        fade.paste(int(255 * (1 - (y - start) / (h - start)) ** 1.6), (0, y, w, y + 1))
    hero.putalpha(ImageChops.multiply(hero.split()[-1], fade))
hero.save(f'{a.out}/hero-{a.name}.png')
plate = src.resize((1280, int(1280 * src.height / src.width)), Image.LANCZOS)
plate = plate.crop((0, 0, 1280, 720)) if plate.height >= 720 else plate.resize((1280, 720))
plate = ImageEnhance.Brightness(plate.filter(ImageFilter.GaussianBlur(14))).enhance(0.55)
plate.save(f'{a.out}/plate-{a.name}.png')
print(f'hero-{a.name}.png {hero.size}; plate-{a.name}.png')
