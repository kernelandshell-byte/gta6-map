#!/usr/bin/env python3
"""Builds dg/wil.json for Where in Leonida from landmarks.json and markers.json.

Run from the repo root: python3 dg/tools/wil_build.py
Days are only ever appended: spots already in wil.json keep their day, so past games never change.
Spots whose map crop is mostly sea or empty ground are skipped, because nobody could place those.
"""
import base64, json, math, os, random, re, sys
from PIL import Image, ImageFilter
import numpy as np

START = '2026-12-22'
DAYS = 120
W, H = 20, 12.5          # what the player sees first, in map units
KEEP = ['waink_curiosities', 'waink_sculptures', 'golf', 'minigolf', 'raceways', 'marinas', 'trains', 'ferries', 'hospitals',
        'police', 'gyms', 'mod_shop', 'ranges', 'meditations', 'clubs', 'criminals', 'operations', 'safehouses', 'big_banks',
        'clothes_souvenir', 'stunt_jumps', 'base_jumps', 'drones', 'ammunation', 'pay_spray', 'jewelry', 'pawn', 'gas', 'bars',
        'thrift', 'tattoo', 'electronics', 'fast_food', 'garages', 'car_wash', 'hair', 'liquor']

def enc(o):
    b = json.dumps(o, ensure_ascii=False, separators=(',', ':')).encode(); k = b'nlm-dg'
    return base64.b64encode(bytes(c ^ k[i % 6] for i, c in enumerate(b))).decode()

def dec(s):
    b = base64.b64decode(s); k = b'nlm-dg'
    return json.loads(bytes(c ^ k[i % 6] for i, c in enumerate(b)).decode())

def crop(cx, cy, w, h, z):
    s = 2 ** z; pw, ph = int(w * s), int(h * s); im = Image.new('RGB', (pw, ph), '#2e91b1')
    x0, y0 = (cx - w / 2) * s, (cy - h / 2) * s
    for tx in range(int(x0 // 512), int((x0 + pw) // 512) + 1):
        for ty in range(int(y0 // 512), int((y0 + ph) // 512) + 1):
            p = f'tiles/{z}/{tx}/{ty}.webp'
            if os.path.exists(p): im.paste(Image.open(p).convert('RGB'), (int(tx * 512 - x0), int(ty * 512 - y0)))
    return im

def info(x, y):
    im = crop(x, y, W, H, 4); a = np.asarray(im).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    water = ((b > r + 60) & (b > 130)).mean()
    e = np.asarray(im.convert('L').filter(ImageFilter.FIND_EDGES))[2:-2, 2:-2]
    return water, (e > 28).mean()

def main():
    lm = json.load(open('landmarks.json'))['markers']; mk = json.load(open('markers.json')); labels = json.load(open('labels.json'))
    cats = [c['id'] for c in mk['cats']]
    pool = [(m['pos'][0], m['pos'][1], m['name'], 1, m['id']) for m in lm]
    r10 = lambda v: math.floor(v * 10 + .5)      # same rounding as gta-map.js, so the links open the right marker
    for m in mk['markers']:
        c = cats[m[0]]
        if c not in KEEP: continue
        n = re.sub(r'^(Knife Flight: )', '', m[3]); n = re.sub(r' (Stunt|Base) Jump$', '', n)
        if len(n) > 46: continue
        pool.append((m[1], m[2], n, 1 if c in ('waink_curiosities', 'waink_sculptures', 'golf', 'raceways') else 0, f'{c}-{r10(m[1])}-{r10(m[2])}'))
    out = []; seen = set()
    for x, y, n, l, mid in pool:
        if n in seen: continue
        water, edge = info(x, y)
        if water > .8 or edge < .035: continue
        seen.add(n)
        near = min(labels, key=lambda t: math.hypot(t['pos'][0] - x, t['pos'][1] - y))
        a = near['t'] if math.hypot(near['pos'][0] - x, near['pos'][1] - y) < 30 and near['t'].lower() not in n.lower() and ' - ' not in n else ''
        out.append((round(x, 1), round(y, 1), n, a, l, edge, mid))
    old = json.load(open('dg/wil.json')) if os.path.exists('dg/wil.json') else {'s': START, 'p': []}
    days = [dec(p) for p in old['p']]; used = [(r[0], r[1]) for d in days for r in d]
    rnd = random.Random(20261222 + len(days)); rnd.shuffle(out)
    far = lambda q, L, d: all(math.hypot(q[0] - u[0], q[1] - u[1]) >= d for u in L)
    left = [q for q in out if far(q, used, .5)]
    print('usable spots', len(out), 'left', len(left))
    while len(days) < DAYS:
        day = []; recent = used[-60:]
        for n in range(5):
            c = [q for q in left if far(q, day, 45) and far(q, recent, 6)]
            # keep the city from swallowing the whole day: two spots at most
            if sum(1 for q in day if q[0] > 440 and 430 < q[1] < 600) >= 2: c = [q for q in c if not (q[0] > 440 and 430 < q[1] < 600)] or c
            if not c: break
            if not n: c = [q for q in c if q[4]] or c      # every day opens on a known sight while they last
            q = c[0]; day.append(q); left.remove(q)
        if len(day) < 5: print('ran out at day', len(days) + 1); break
        day.sort(key=lambda q: (-q[4], -q[5]))      # landmarks and busy spots first, bare ones last
        days.append([[q[0], q[1], q[2], q[3], q[6]] for q in day]); used += [(q[0], q[1]) for q in day]
    practice = [[q[0], q[1], q[2], q[3], q[6]] for q in left][:400]
    json.dump({'s': old['s'], 'p': [enc(d) for d in days], 'x': enc(practice)}, open('dg/wil.json', 'w'), separators=(',', ':'))
    print('days', len(days), 'practice', len(practice), 'bytes', os.path.getsize('dg/wil.json'))

if __name__ == '__main__': main()
