"""Share cards (og:image) for every piece: 1200x630, the verdict on Bone paper
with the photo on the left, in the lookbook card style.

Run locally after adding or changing a piece (needs Pillow and the brand kit
fonts on this Mac). Writes public/media/share/<section>-<slug>.jpg and skips
cards that already exist unless --all is given.

    python3 scripts/share-cards.py          # only missing cards
    python3 scripts/share-cards.py --all    # rebuild every card
"""
import json, os, re, sys
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KIT = "/Users/cgpro/Claude/Projects/WONGANI SIWANDE/WONGANI SIWANDE - Brand Kit"
F = f"{KIT}/07 Fonts/Primary - Jost"
BADGE = f"{KIT}/03 Logos (PNG transparent, by use case)/No Role Line/3 Badge - video corner-bug, stamp, watermark - black (use on light).png"
OUT = f"{ROOT}/public/media/share"
ALL = "--all" in sys.argv

BONE = (246, 243, 238); INK = (10, 10, 10); STONE = (138, 130, 118); CHAMP = (176, 141, 87)
W, H, PW = 1200, 630, 456
HELPERS = {'A': '/media/amaryllis/gallery/{}.jpg', 'D': '/media/denim/gallery/{}.jpg', 'G': '/media/glove/{}.jpg',
           'S': '/media/soiree/{}.jpg', 'T': '/media/tennis/{}.jpg'}
# Case studies have no image of their own; borrow one.
EXP_IMG = {
    'the-bachelor-at-amaryllis': '/media/amaryllis/gallery/04-robe.jpg',
    'the-amaryllis-editorial': '/media/amaryllis/gallery/01-taupe.jpg',
    'denim-in-bloom': '/media/denim/gallery/6491.jpg',
    'sambas-three-ways': '/media/amaryllis/poster-sambas.jpg',
    'the-glove-edit': '/media/glove/cover.jpg',
    'tikonze-apapa-ambassador': '/media/denim/bloom-portrait.jpg',
    'memona-pharmacy': '/media/memona/poster-pharmacist-documentary.jpg',
    'mlky-bar-three-rounds': '/media/home/mlky.jpg',
    'road-to-relief': '/media/home/doctor.jpg',
    'kaleki-this-december': '/media/kaleki/14.jpg',
}

badge = Image.open(BADGE).convert("RGBA"); badge = badge.crop(badge.getbbox())
lab = ImageFont.truetype(f"{F}/Jost-Light.ttf", 17)
tit = ImageFont.truetype(f"{F}/Jost-Medium.ttf", 22)
foot = ImageFont.truetype(f"{F}/Jost-Light.ttf", 14)


def tracked(d, xy, text, font, fill, tr):
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=font, fill=fill); x += d.textlength(ch, font=font) + tr


def wrap(d, text, font, width):
    out, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if d.textlength(t, font=font) <= width: cur = t
        else: out.append(cur); cur = w
    return out + ([cur] if cur else [])


def card(key, label, title, verdict, photo):
    path = f"{OUT}/{key}.jpg"
    if os.path.exists(path) and not ALL:
        return False
    im = Image.new("RGB", (W, H), BONE); d = ImageDraw.Draw(im)
    if photo and os.path.exists(ROOT + "/public" + photo):
        p = ImageOps.exif_transpose(Image.open(ROOT + "/public" + photo)).convert("RGB")
        if '/soiree/' in photo:
            sx = p.width / 1080; p = p.crop((int(191 * sx), int(44 * sx), int(888 * sx), int(1224 * sx)))
        pw, ph = p.size; t = PW / H
        if pw / ph > t:
            nw = int(ph * t); p = p.crop(((pw - nw) // 2, 0, (pw - nw) // 2 + nw, ph))
        else:
            nh = int(pw / t); y0 = int((ph - nh) * 0.25); p = p.crop((0, y0, pw, y0 + nh))
        im.paste(p.resize((PW, H), Image.LANCZOS), (0, 0)); x0 = PW + 64
    else:
        x0 = 96
    tw = W - x0 - 72
    tracked(d, (x0, 64), label.upper(), lab, STONE, 5)
    d.line((x0, 100, x0 + 56, 100), fill=CHAMP, width=1)
    for size in range(58, 28, -2):
        vf = ImageFont.truetype(f"{F}/Jost-Regular.ttf", size); lines = wrap(d, verdict, vf, tw)
        if len(lines) <= 4: break
    lead = int(size * 1.18); y = 130 + max(0, (H - 280 - lead * len(lines)) // 2)
    for ln in lines: d.text((x0, y), ln, font=vf, fill=INK); y += lead
    for ln in wrap(d, title, tit, tw)[:2]: d.text((x0, y + 18), ln, font=tit, fill=INK); y += 30
    bh = 34; b = badge.resize((int(badge.width * bh / badge.height), bh), Image.LANCZOS); im.paste(b, (x0, H - 64 - bh), b)
    site = "WONGANISIWANDE.COM"; tl = sum(d.textlength(c, font=foot) + 4 for c in site) - 4
    tracked(d, (W - 72 - tl, H - 64 - bh + 10), site, foot, STONE, 4)
    im.save(path, quality=86, optimize=True); return True


def items(path, fields):
    s = open(path, encoding="utf8").read(); out = []
    for chunk in re.split(r"\n  \{\n", s)[1:]:
        rec = {}
        for f in fields:
            m = re.search(r"\n    %s: (\"(?:[^\"\\]|\\.)*\"|'(?:[^'\\]|\\.)*'|[A-Z]\('[^']*'\))" % f, "\n" + chunk)
            if not m: continue
            v = m.group(1)
            hm = re.match(r"([A-Z])\('([^']*)'\)", v)
            rec[f] = HELPERS[hm.group(1)].format(hm.group(2)) if hm else (json.loads(v) if v[0] == '"' else v[1:-1].replace("\\'", "'"))
        if 'slug' in rec and 'verdict' in rec: out.append(rec)
    return out


made = 0
for t in items(f"{ROOT}/src/data/thoughts.ts", ["slug", "title", "category", "verdict", "cover"]):
    made += card(f"thoughts-{t['slug']}", f"{t['category']} · Wongani Siwande", t['title'], t['verdict'], t.get('cover'))
for w in items(f"{ROOT}/src/data/presence.ts", ["slug", "title", "category", "verdict", "hero"]):
    made += card(f"presence-{w['slug']}", f"{w['category']} · Wongani Siwande", w['title'], w['verdict'], w.get('hero'))
for a in items(f"{ROOT}/src/data/experiments.ts", ["slug", "title", "category", "verdict"]):
    made += card(f"experiments-{a['slug']}", f"{a['category']} · Wongani Siwande", a['title'], a['verdict'], EXP_IMG.get(a['slug']))
print("cards made:", made)
