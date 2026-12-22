"""Rebuild search/index.json for the NLM site search.

Reads every blog post from Squarespace's public JSON feed and writes a compact index.
Run by .github/workflows/search-index.yml every day, or by hand: python3 search/build_index.py
"""
import json, urllib.request, ssl, os, re, html, time, gzip

SITE = 'https://www.neonlightsmedia.com'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'index.json')
IP = 'https://images.squarespace-cdn.com/content/v1/5f5a3ad1b3aa75691878d2a5/'

PAGES = [
    ('NLM Play: daily video game puzzles', '/play', 'Daily games', ['daily game', 'puzzle', 'streak', 'wordle'], 'Four daily games about games: Where in Leonida, Guess the Game, Pixel Cover and Release Order.'),
    ('Where in Leonida: daily GTA 6 map game', '/where-in-leonida', 'Daily games', ['where in leonida', 'GTA 6', 'GTA VI', 'map game', 'geoguessr', 'daily game'], 'Find five spots on the GTA 6 map from an unlabelled close-up.'),
    ('Guess the Game: daily trailer frame puzzle', '/daily-game', 'Daily games', ['guess the game', 'daily game', 'gamedle', 'puzzle'], 'Name the game from one zoomed-in frame of its trailer. Six guesses.'),
    ('Pixel Cover: guess the game from its pixelated cover', '/pixel-cover', 'Daily games', ['pixel', 'cover', 'daily game', 'puzzle'], 'A cover crushed down to a handful of pixels. Six guesses.'),
    ('Release Order: sort five games by release year', '/release-order', 'Daily games', ['release order', 'timeline', 'daily game', 'puzzle'], 'Put five games in order, newest on top. Three tries.'),
    ('Tier List Maker', '/tier-list-maker', 'Tools', ['tier list', 'ranking', 'maker', 'top 10'], 'Rank games, characters, heroes and maps, then save it as an image.'),
    ('GTA 6 Interactive Map', '/gta-6-map', 'Tools', ['GTA VI', 'map', 'Leonida', 'Vice City'], 'Collectibles, safes, shops and landmarks across Leonida, with ticks, notes and routes.'),
    ('Video Game Release Calendar', '/release-calendar', 'Tools', ['release dates', 'calendar', 'upcoming games'], 'Every upcoming game release date we track, sorted by month.'),
    ('GTA 6 hub', '/gta-6', 'Hub', ['GTA VI', 'Rockstar', 'Grand Theft Auto'], 'Everything on GTA 6: guides, news and the map.'),
    ('ARC Raiders hub', '/arc-raiders', 'Hub', ['ARC Raiders', 'Embark'], 'ARC Raiders guides and news.'),
    ('Crimson Desert hub', '/crimson-desert', 'Hub', ['Crimson Desert', 'Pearl Abyss'], 'Crimson Desert guides and news.'),
    ('Windrose hub', '/windrose', 'Hub', ['Windrose'], 'Windrose guides and news.'),
    ('Palworld hub', '/palworld', 'Hub', ['Palworld', 'Pocketpair'], 'Palworld guides and news.'),
    ('007 First Light hub', '/007-first-light', 'Hub', ['007 First Light', 'James Bond', 'IO Interactive'], '007 First Light guides and news.'),
    ('Fortnite hub', '/fortnite', 'Hub', ['Fortnite', 'Epic Games'], 'Fortnite guides and news.'),
    ('Resident Evil hub', '/resident-evil', 'Hub', ['Resident Evil', 'Resident Evil Requiem', 'Capcom'], 'Resident Evil guides and news.'),
    ('Slay the Spire 2 hub', '/slay-the-spire-2', 'Hub', ['Slay the Spire 2', 'Mega Crit'], 'Slay the Spire 2 guides and news.'),
    ('Tomodachi Life hub', '/tomodachi-life', 'Hub', ['Tomodachi Life', 'Nintendo'], 'Tomodachi Life guides.'),
    ('Pokemon hub', '/pokemon', 'Hub', ['Pokemon', 'Pokopia', 'Pokemon Champions'], 'Pokemon guides and news.'),
    ('All review scores', '/review-scores', 'Reviews', ['reviews', 'scores', 'review scores'], 'Every NLM review in one table, sorted by score or date.'),
]

def ctx():
    ca = os.path.expanduser('~/.ccr/ca-bundle.crt')
    return ssl.create_default_context(cafile=ca) if os.path.exists(ca) else ssl.create_default_context()

def get(url, c):
    err = None
    for attempt in range(5):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (NLM search index builder)'})
            return json.load(urllib.request.urlopen(req, timeout=60, context=c))
        except Exception as e:
            err = e
            time.sleep(3 * (attempt + 1))
    raise err

def text(h):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h or ''))).strip()

def main():
    c = ctx()
    items, url = [], SITE + '/blog?format=json'
    while url:
        d = get(url, c)
        for i in d.get('items', []):
            items.append({
                't': html.unescape(i.get('title', '')),
                'u': i['fullUrl'],
                'd': int(i.get('publishOn') or i.get('addedOn') or 0) // 1000,
                'c': (i.get('categories') or [''])[0],
                'g': i.get('tags') or [],
                'x': text(i.get('excerpt'))[:110],
                'i': i.get('assetUrl') or '',
            })
        p = d.get('pagination') or {}
        url = SITE + '/blog?format=json&offset=%s' % p['nextPageOffset'] if p.get('nextPage') else None
    if len(items) < 100:
        raise SystemExit('Only %d posts found, not overwriting the index' % len(items))
    idx = [[t, u, 0, cat, g, x, ''] for t, u, cat, g, x in PAGES]
    for r in items:
        img = r['i'][len(IP):] if r['i'].startswith(IP) else ''
        u = r['u'][6:] if r['u'].startswith('/blog/') else r['u']
        idx.append([r['t'], u, r['d'], r['c'], r['g'], r['x'], img])
    out = {'v': max(r['d'] for r in items), 'n': len(idx), 'f': ['t', 'u', 'd', 'c', 'g', 'x', 'i'], 'p': idx, 'ip': IP, 'up': '/blog/'}
    s = json.dumps(out, separators=(',', ':'), ensure_ascii=True)
    with open(OUT, 'w') as f:
        f.write(s)
    print('posts', len(items), 'bytes', len(s), 'gzip', len(gzip.compress(s.encode())))

if __name__ == '__main__':
    main()
