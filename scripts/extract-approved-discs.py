import argparse
from pathlib import Path

from PIL import Image, ImageDraw


DISC_CROPS = {
    'violet-moon': (270, 278),
    'pink-dawn': (768, 278),
    'starlight': (1268, 278),
    'spring-leaf': (270, 770),
    'violet-city': (768, 770),
    'pearl-aurora': (1268, 770),
}


def main() -> None:
    parser = argparse.ArgumentParser(description='Extract the six approved pixel-art discs.')
    parser.add_argument('sheet', type=Path)
    parser.add_argument('--out', type=Path, required=True)
    args = parser.parse_args()

    sheet = Image.open(args.sheet).convert('RGBA')
    args.out.mkdir(parents=True, exist_ok=True)
    radius = 205

    for key, (center_x, center_y) in DISC_CROPS.items():
        disc = sheet.crop((
            center_x - radius,
            center_y - radius,
            center_x + radius,
            center_y + radius,
        ))
        mask = Image.new('L', disc.size, 0)
        ImageDraw.Draw(mask).ellipse((3, 3, disc.width - 4, disc.height - 4), fill=255)
        disc.putalpha(mask)
        disc.resize((128, 128), Image.Resampling.NEAREST).save(
            args.out / f'{key}.png',
            optimize=True,
        )

    print(f'Extracted {len(DISC_CROPS)} approved discs to {args.out}')


if __name__ == '__main__':
    main()
