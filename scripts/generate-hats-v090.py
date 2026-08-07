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

legacy_total = len(DRAWERS) * len(ANIMS) if generate_legacy else 0
print(f'Generated {legacy_total} legacy hat overlays at {OUT}')
print('Handheld ARMY Edition accessories use approved transparent assets and are not regenerated here.')
