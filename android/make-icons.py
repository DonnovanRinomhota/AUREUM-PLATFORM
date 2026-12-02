"""Generate both Android apps' icons from the approved globe-and-orbit logo.
Run: python3 android/make-icons.py (requires Pillow).
"""
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
MASTER = Image.open(HERE.parent / 'icons' / 'icon-512.png').convert('RGBA')
BG = (15, 42, 33, 255)

def full(size):
    return MASTER.resize((size, size), Image.Resampling.LANCZOS)

def foreground(size):
    image = Image.new('RGBA', (size, size), BG)
    artwork_size = round(size * .72)
    artwork = full(artwork_size)
    offset = (size - artwork_size) // 2
    image.paste(artwork, (offset, offset))
    return image

def circular(image):
    size = image.width
    mask = Image.new('L', image.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
    output = Image.new('RGBA', image.size)
    output.paste(image, (0, 0), mask)
    return output

for app in ('backoffice', 'pos'):
    res = HERE / app / 'android' / 'app' / 'src' / 'main' / 'res'
    for dpi, size in (('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)):
        folder = res / ('mipmap-' + dpi)
        full(size).save(folder / 'ic_launcher.png')
        circular(full(size)).save(folder / 'ic_launcher_round.png')
        foreground(round(size * 108 / 48)).save(folder / 'ic_launcher_foreground.png')
    for path in res.glob('drawable*/splash.png'):
        with Image.open(path) as old:
            width, height = old.size
        image = Image.new('RGBA', (width, height), BG)
        size = round(min(width, height) * .34)
        image.paste(full(size), ((width - size) // 2, (height - size) // 2))
        image.convert('RGB').save(path)
    store = HERE / app / 'play-store'
    store.mkdir(exist_ok=True)
    full(512).convert('RGB').save(store / 'icon-512.png')
print('Approved globe-and-orbit icons written for both apps')
