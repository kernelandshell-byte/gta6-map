import json,urllib.request,ssl,os,re,html,time
ctx=ssl.create_default_context(cafile=os.path.expanduser('~/.ccr/ca-bundle.crt'))
def get(u):
    for t in range(4):
        try:return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 NLM-index'}),timeout=60,context=ctx))
        except Exception as e:err=e;time.sleep(2)
    raise err
def txt(h):return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',h or ''))).strip()
items=[];url='https://www.neonlightsmedia.com/blog?format=json'
while url:
    d=get(url)
    for i in d['items']:
        items.append({'t':html.unescape(i.get('title','')),'u':i['fullUrl'],'d':int(i.get('publishOn') or i.get('addedOn') or 0)//1000,'c':(i.get('categories') or [''])[0],'g':i.get('tags') or [],'x':txt(i.get('excerpt'))[:160],'i':(i.get('assetUrl') or '')})
    p=d.get('pagination') or {}
    url=('https://www.neonlightsmedia.com/blog?format=json&offset=%s'%p['nextPageOffset']) if p.get('nextPage') else None
    print(len(items),end=' ',flush=True)
json.dump(items,open('raw.json','w'))
print('\ntotal',len(items))

# --- compaction into index.json (same as used for the live file) ---
import gzip
PAGES=[('NLM Play: daily video game puzzles','/play','Daily games',['daily game','puzzle','streak','wordle'],'Three daily games about games: Guess the Game, Pixel Cover and Release Order.'),('Guess the Game: daily trailer frame puzzle','/daily-game','Daily games',['guess the game','daily game','gamedle','puzzle'],'Name the game from one zoomed-in frame of its trailer. Six guesses.'),('Pixel Cover: guess the game from its pixelated cover','/pixel-cover','Daily games',['pixel','cover','daily game','puzzle'],'A cover crushed down to a handful of pixels. Six guesses.'),('Release Order: sort five games by release year','/release-order','Daily games',['release order','timeline','daily game','puzzle'],'Five games, oldest to newest, three tries.'),('Tier List Maker','/tier-list-maker','Tools',['tier list','ranking','maker','top 10'],'Rank games, characters, heroes and maps, then save it as an image.'),('GTA 6 Interactive Map','/gta-6-map','Tools',['GTA VI','map','Leonida','Vice City'],'Explore Leonida with every confirmed location from the trailers.'),('Video Game Release Calendar','/release-calendar','Tools',['release dates','calendar','upcoming games'],'Every upcoming game release date we track, sorted by month.'),('GTA 6 hub','/gta-6','Hub',['GTA VI','Rockstar','Grand Theft Auto'],'Everything on GTA 6: guides, news and the map.'),('ARC Raiders hub','/arc-raiders','Hub',['ARC Raiders','Embark'],'ARC Raiders guides and news.'),('Crimson Desert hub','/crimson-desert','Hub',['Crimson Desert','Pearl Abyss'],'Crimson Desert guides and news.'),('Windrose hub','/windrose','Hub',['Windrose'],'Windrose guides and news.'),('Palworld hub','/palworld','Hub',['Palworld','Pocketpair'],'Palworld guides and news.'),('007 First Light hub','/007-first-light','Hub',['007 First Light','James Bond','IO Interactive'],'007 First Light guides and news.')]
IP='https://images.squarespace-cdn.com/content/v1/5f5a3ad1b3aa75691878d2a5/'
idx=[[t,u,0,c,g,x,''] for t,u,c,g,x in PAGES]
for r in items:
    img=r['i'][len(IP):] if r['i'].startswith(IP) else ''
    idx.append([r['t'],r['u'][6:] if r['u'].startswith('/blog/') else r['u'],r['d'],r['c'],r['g'],r['x'][:110],img])
out={'v':int(time.time()),'n':len(idx),'f':['t','u','d','c','g','x','i'],'p':idx,'ip':IP,'up':'/blog/'}
s=json.dumps(out,separators=(',',':'),ensure_ascii=True);open('index.json','w').write(s);print('index.json',len(s),len(gzip.compress(s.encode())))
