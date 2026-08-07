import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'apps' / 'opera-sidebar' / 'src' / 'assets' / 'hats'
ANIMS = {
    'idle': (108, 18),
    'walk': (108, 18),
    'walk_fast': (108, 18),
    'with_ball': (108, 18),
    'swipe': (111, 18),
    'run': (112, 6),
    'lie': (128, 36),
}

def rect(d, xy, fill, outline=None):
    d.rectangle(tuple(int(v) for v in xy), fill=fill, outline=outline)

def crown(d, cx, head_top):
    y = max(1, head_top - 17)
    x = cx - 21
    rect(d, (x+2,y+7,x+39,y+19), '#f4b51e', '#6e3600')
    points=[(x+2,y+7),(x+6,y),(x+14,y+8),(x+21,y-2),(x+28,y+8),(x+36,y),(x+39,y+7)]
    d.polygon(points, fill='#ffd84f', outline='#6e3600')
    for ox,c in [(8,'#ff3b78'),(20,'#2de2e6'),(32,'#8b5cf6')]: rect(d,(x+ox,y+10,x+ox+4,y+14),c)
    rect(d,(x+3,y+17,x+38,y+20),'#d77b00')

def party(d, cx, head_top):
    y=max(0,head_top-27); x=cx-15
    d.polygon([(x+2,y+24),(x+15,y),(x+29,y+24)], fill='#ff318f', outline='#5b1744')
    for px,py,c in [(12,7,'#ffe66b'),(18,13,'#2de2e6'),(9,17,'#8b5cf6')]: rect(d,(x+px,y+py,x+px+3,y+py+3),c)
    rect(d,(x,y+23,x+31,y+27),'#2de2e6','#0c5960')
    rect(d,(x+12,y-3,x+18,y+2),'#ffe66b')

def wizard(d, cx, head_top):
    y=max(0,head_top-29); x=cx-24
    d.polygon([(x+18,y),(x+42,y+29),(x+6,y+29)], fill='#5632a8', outline='#1c1249')
    rect(d,(x+2,y+26,x+47,y+32),'#7e55d9','#1c1249')
    for px,py in [(21,8),(27,16),(16,21),(33,24)]:
        rect(d,(x+px,y+py,x+px+3,y+py+3),'#ffe66b')
    rect(d,(x+8,y+27,x+42,y+29),'#2de2e6')

def cap(d, cx, head_top):
    y=max(2,head_top-12); x=cx-24
    rect(d,(x+7,y,x+35,y+13),'#d21b65','#4d0b2b')
    rect(d,(x+1,y+10,x+28,y+16),'#ff3b8f','#4d0b2b')
    rect(d,(x+26,y+3,x+38,y+10),'#2de2e6')
    rect(d,(x+9,y+2,x+13,y+10),'#fff')

def headphones(d, cx, head_top):
    y=max(2,head_top-4); x=cx-25
    # arch
    d.arc((x+4,y-6,x+46,y+27),180,360,fill='#2de2e6',width=5)
    rect(d,(x+1,y+11,x+10,y+30),'#8b5cf6','#201142')
    rect(d,(x+40,y+11,x+49,y+30),'#8b5cf6','#201142')
    rect(d,(x+3,y+15,x+8,y+25),'#ff1b8d')
    rect(d,(x+42,y+15,x+47,y+25),'#ff1b8d')

DRAWERS={'party':party,'crown':crown,'wizard':wizard,'cap':cap,'headphones':headphones}
OUT.mkdir(parents=True,exist_ok=True)
generate_legacy = '--legacy' in sys.argv
if generate_legacy:
    for key,drawer in DRAWERS.items():
        folder=OUT/key; folder.mkdir(parents=True,exist_ok=True)
        for anim,(cx,top) in ANIMS.items():
            im=Image.new('RGBA',(174,115),(0,0,0,0)); d=ImageDraw.Draw(im)
            drawer(d,cx,top)
            im.save(folder/f'dog_{anim}.png')

# ARMY Edition: four original concert-beacon generations in crisp pixel art.
# They evoke collectible light sticks without reproducing official silhouettes.
SPECIES_ANCHORS = {
    'dog': {
        'canvas': (174, 115),
        'animations': ANIMS,
    },
    'crab': {
        'canvas': (150, 90),
        'animations': {
            'idle': (75, 14),
            'walk': (75, 14),
            'walk_fast': (75, 17),
            'with_ball': (75, 14),
            'swipe': (75, 14),
            'run': (75, 17),
            'lie': (75, 14),
        },
    },
}

def pixel_glow(d, cx, cy, radius, color=(187, 116, 255, 50)):
    points = [
        (cx - 5, cy - radius), (cx + 5, cy - radius),
        (cx + radius, cy - 5), (cx + radius, cy + 5),
        (cx + 5, cy + radius), (cx - 5, cy + radius),
        (cx - radius, cy + 5), (cx - radius, cy - 5),
    ]
    d.polygon(points, fill=color)

def pixel_orb(d, cx, cy, radius, fill, outline='#35204f'):
    points = [
        (cx - 4, cy - radius), (cx + 4, cy - radius),
        (cx + radius, cy - 4), (cx + radius, cy + 4),
        (cx + 4, cy + radius), (cx - 4, cy + radius),
        (cx - radius, cy + 4), (cx - radius, cy - 4),
    ]
    d.polygon(points, fill=fill, outline=outline)

def beacon_handle(d, cx, y, accent='#bd85f5'):
    d.line((cx - 3, y, cx + 8, y + 16), fill='#171421', width=8)
    d.line((cx - 3, y, cx + 8, y + 16), fill='#40364f', width=5)
    d.line((cx - 1, y + 2, cx + 6, y + 13), fill='#655776', width=2)
    rect(d, (cx + 4, y + 13, cx + 12, y + 18), accent, '#261832')

def violet_beacon_v1(d, cx, head_top):
    y = max(0, head_top - 22)
    orb_x, orb_y = cx - 5, y + 9
    pixel_glow(d, orb_x, orb_y, 12)
    pixel_orb(d, orb_x, orb_y, 9, '#9d62d9')
    pixel_orb(d, orb_x, orb_y, 6, '#c594f0', '#6c3f96')
    rect(d, (orb_x - 4, orb_y - 5, orb_x, orb_y - 1), '#fff4ff')
    beacon_handle(d, cx - 2, y + 17)

def prism_beacon_v2(d, cx, head_top):
    y = max(0, head_top - 23)
    orb_x, orb_y = cx - 5, y + 10
    pixel_glow(d, orb_x, orb_y, 13, (202, 154, 255, 54))
    pixel_orb(d, orb_x, orb_y, 10, '#aa78e0')
    pixel_orb(d, orb_x, orb_y, 7, '#694492', '#e0c5ff')
    d.polygon([(orb_x,orb_y-6),(orb_x+5,orb_y),(orb_x,orb_y+6),(orb_x-5,orb_y)], fill='#d9b9ff', outline='#fff3ff')
    rect(d, (orb_x - 3, orb_y - 4, orb_x, orb_y - 1), '#ffffff')
    beacon_handle(d, cx - 2, y + 18, '#d39cff')

def dual_orbit_v3(d, cx, head_top):
    y = max(0, head_top - 24)
    orb_x, orb_y = cx - 5, y + 11
    pixel_glow(d, orb_x, orb_y, 14, (142, 212, 255, 48))
    pixel_orb(d, orb_x, orb_y, 11, '#5f3d88')
    d.line((orb_x-10,orb_y-6,orb_x+10,orb_y+6), fill='#d7bdff', width=2)
    rect(d, (orb_x - 7, orb_y - 4, orb_x - 1, orb_y + 2), '#70e7ff', '#264f79')
    rect(d, (orb_x + 2, orb_y + 1, orb_x + 8, orb_y + 7), '#ff8fd0', '#7b2e63')
    rect(d, (orb_x + 3, orb_y - 7, orb_x + 7, orb_y - 4), '#f8edff')
    beacon_handle(d, cx - 2, y + 19, '#79dfff')
    rect(d, (cx + 5, y + 30, cx + 8, y + 33), '#ff8fd0')

def aurora_orbit_v4(d, cx, head_top):
    y = max(0, head_top - 25)
    orb_x, orb_y = cx - 5, y + 11
    pixel_glow(d, orb_x, orb_y, 15, (211, 169, 255, 54))
    d.polygon([(orb_x,orb_y-11),(orb_x+9,orb_y-2),(orb_x+6,orb_y+9),(orb_x-5,orb_y+10),(orb_x-10,orb_y)], fill='#a66ce0', outline='#392250')
    d.polygon([(orb_x,orb_y-7),(orb_x+5,orb_y-1),(orb_x+2,orb_y+6),(orb_x-4,orb_y+4)], fill='#e7d0ff', outline='#fff7ff')
    d.line((orb_x-14,orb_y+5,orb_x+13,orb_y-5), fill='#e9d2ff', width=3)
    rect(d, (orb_x - 14, orb_y + 3, orb_x - 10, orb_y + 7), '#fff4ff')
    rect(d, (orb_x + 10, orb_y - 7, orb_x + 14, orb_y - 3), '#c68cff')
    beacon_handle(d, cx - 2, y + 19, '#d8a5ff')

ARMY_DRAWERS = {
    'violet-beacon-v1': violet_beacon_v1,
    'prism-beacon-v2': prism_beacon_v2,
    'dual-orbit-v3': dual_orbit_v3,
    'aurora-orbit-v4': aurora_orbit_v4,
}

for key, drawer in ARMY_DRAWERS.items():
    folder = OUT / key
    folder.mkdir(parents=True, exist_ok=True)
    for species, config in SPECIES_ANCHORS.items():
        for anim, (cx, top) in config['animations'].items():
            im = Image.new('RGBA', config['canvas'], (0, 0, 0, 0))
            drawer(ImageDraw.Draw(im), cx, top)
            im.save(folder / f'{species}_{anim}.png')

legacy_total = len(DRAWERS) * len(ANIMS) if generate_legacy else 0
army_total = len(ARMY_DRAWERS) * sum(len(config['animations']) for config in SPECIES_ANCHORS.values())
print(f'Generated {legacy_total + army_total} hat overlays at {OUT}')
