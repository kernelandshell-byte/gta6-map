import json,re,random,base64
exec(open('cands.py').read())
D=json.load(open('details.json'));PR=json.load(open('proc.json'))
CM={c[0]:c for c in C}
# manual focus fixes
PR["Assassin's Creed Valhalla"]['f']=[50,30]
DEVO={"Nioh 3":"Team Ninja","Metal Gear Solid V: The Phantom Pain":"Kojima Productions","NieR:Automata":"PlatinumGames","Lies of P":"Round8 Studio","Peak":"Aggro Crab & Landfall","Mewgenics":"Edmund McMillen & Tyler Glaiel","Age of Empires II: Definitive Edition":"Ensemble Studios","Red Dead Redemption 2":"Rockstar Games","PUBG: Battlegrounds":"PUBG Studios","Shadow of the Tomb Raider":"Eidos-Montréal","Yakuza 0":"RGG Studio","Halo: The Master Chief Collection":"343 Industries","Death Stranding 2: On the Beach":"Kojima Productions","Undertale":"Toby Fox","Celeste":"Maddy Makes Games","Dead by Daylight":"Behaviour Interactive","Cuphead":"Studio MDHR","Grand Theft Auto V":"Rockstar North","Total War: Warhammer III":"Creative Assembly","Euro Truck Simulator 2":"SCS Software","Stellar Blade":"Shift Up"}
PORT=re.compile(r'Nixxes|Jetpack|Iron Galaxy|Feral|Aspyr|Virtual Programming|Splash Damage|Red Storm|Ubisoft Belgrade|Crystal Dynamics',re.I)
FIX={'FromSoftware, Inc.':'FromSoftware','CAPCOM Co., Ltd.':'Capcom','CD PROJEKT RED':'CD Projekt Red','KONAMI':'Konami','Bandai Namco Studios Inc.':'Bandai Namco','ATLUS':'Atlus','MINTROCKET':'Mintrocket','Naughty Dog LLC':'Naughty Dog','KOJIMA PRODUCTIONS':'Kojima Productions','IO Interactive A/S':'IO Interactive','CREATIVE ASSEMBLY':'Creative Assembly','Rare Ltd':'Rare','Moon Studios GmbH':'Moon Studios','Endnight Games Ltd':'Endnight Games','Wube Software LTD.':'Wube Software','Iron Gate AB':'Iron Gate','GRASSHOPPER MANUFACTURE INC.':'Grasshopper Manufacture','Squanch Games, Inc.':'Squanch Games','Respawn':'Respawn Entertainment','Team PEAK':'Aggro Crab & Landfall','NEOWIZ':'Round8 Studio','semiwork':'semiwork','tobyfox':'Toby Fox','poncle':'poncle'}
def dev(g):
    if g in DEVO:return DEVO[g]
    ds=[x for x in D[g]['dev'] if not PORT.search(x)] or D[g]['dev']
    d=ds[0];return FIX.get(d,re.sub(r',? (Inc\.|LLC|Ltd\.?|LTD\.|GmbH|AB|A/S|Corporation|Co\., Ltd\.)$','',d))
def year(g):
    y=CM[g][2]
    if y:return y
    if g=='Death Stranding 2: On the Beach':return 2025
    return int(re.search(r'(\d{4})',D[g]['date']).group(1))
SER=[(r'^Grand Theft Auto','gta'),(r'^Red Dead','rdr'),(r'^The Witcher','witcher'),(r'Elder Scrolls','tes'),(r'^Elden Ring','er'),(r"^Dark Souls|^Demon's Souls",'ds'),(r"^Baldur's Gate",'bg'),(r'^Hollow Knight','hk'),(r'^Hades','hades'),(r'^Fallout','fallout'),(r'^BioShock','bioshock'),(r'^Dishonored','dishonored'),(r'^DOOM|^Doom','doom'),(r'^Monster Hunter','mh'),(r'^Resident Evil','re'),(r'^Devil May Cry','dmc'),(r'^Street Fighter','sf'),(r'^Tekken','tekken'),(r'^God of War','gow'),(r'Spider-Man','spidey'),(r'^Horizon','horizon'),(r'^Ghost of','ghost'),(r'^Death Stranding','dstr'),(r'^The Last of Us','tlou'),(r'^Uncharted','uncharted'),(r'^Counter-Strike','cs'),(r'^Titanfall|^Apex Legends','titanfall'),(r'^Subnautica','subnautica'),(r'Civilization','civ'),(r'^Age of ','aoe'),(r'^Halo','halo'),(r'^Forza','forza'),(r'^Kingdom Come','kcd'),(r'^Half-Life|^Black Mesa','hl'),(r'^Batman: Arkham','arkham'),(r"^Assassin's Creed",'ac'),(r'^Far Cry','farcry'),(r'Tomb Raider','tr'),(r'^Metal Gear','mgs'),(r'^Final Fantasy','ff'),(r'^Persona','persona'),(r'^Yakuza|^Like a Dragon|^Judgment','yakuza'),(r"^Borderlands|^Tiny Tina",'borderlands'),(r'^Battlefield','bf'),(r'^Slay the Spire','sts'),(r'^Nioh','nioh'),(r'^Control','control'),(r'^Ori ','ori'),(r'^Portal','portal'),(r'^Left 4 Dead','l4d'),(r'^NieR','nier'),(r'^XCOM','xcom'),(r'^Total War','tw'),(r'^Cities','cities'),(r'^Mass Effect','me'),(r"^Dragon's Dogma",'dd'),(r'^Little Nightmares','ln'),(r'Truck Simulator','scs'),(r'^Risk of Rain','ror'),(r'^Deep Rock','drg'),(r'^Starfield','starfield'),(r'^Indiana Jones','indy'),(r'^Outer Wilds','ow'),(r'^Hogwarts','hogwarts'),(r'^The Forest$|^Sons of the Forest','forest'),(r'^Code Vein','cv'),(r'^High on Life','hol'),(r'^Black Myth','bm'),(r'^Lies of P','lop'),(r'^Dead Cells','dc'),(r'^Dragon Age','da'),(r'^Wolfenstein','wolf'),(r'^Quake','quake'),(r'^Mortal Kombat','mk'),(r'^Gears','gears'),(r'^Call of Duty','cod'),(r'^Pokemon','pkm'),(r'^The Legend of Zelda','zelda'),(r'^Super Mario|^Mario','mario'),(r'^Star Wars','sw'),(r'^Dying Light','dl'),(r'^Dead Space','dsp'),(r'^Silent Hill','sh'),(r'^Outlast','outlast'),(r'^Destiny','destiny'),(r'^Diablo','diablo'),(r'^Darkest Dungeon','dd2x'),(r'^Ghostrunner','gr'),(r'^Frostpunk','fp'),(r'^Grounded','grounded'),(r'^Ark:','ark'),(r'^Dragon Quest','dq'),(r'^Kingdom Hearts','kh'),(r'^Octopath','octo'),(r'^Middle-earth','me2'),(r'^Watch Dogs','wd'),(r'^Tom Clancy|^Ghost Recon|^Rainbow Six','tc'),(r'^Hitman|^HITMAN','hitman'),(r'^Max Payne','mp'),(r'^Prey','prey'),(r'^Alan Wake','aw'),(r'^Stellar Blade','sb'),(r'^Sonic','sonic'),(r'^Crash','crash'),(r'^Rayman','rayman'),(r'^Splatoon','spl'),(r'^Metroid','metroid'),(r'^Xenoblade','xeno'),(r'^Fire Emblem','fe'),(r'^Kirby','kirby'),(r'^EA Sports FC','fc'),(r'^Gran Turismo','gt'),(r'^Need for Speed','nfs'),(r'^Pathfinder','pf'),(r'^Pillars','poe'),(r'^Divinity','div'),(r'^The Outer Worlds','tow'),(r'^Wo Long','wl'),(r'^Dark Pictures','dp'),(r'^Overwatch','owt'),(r'^Valorant','val'),(r'^League of Legends','lol'),(r'^Dota','dota'),(r'^Warcraft|^World of Warcraft','wc'),(r'^StarCraft','scft'),(r'^Command & Conquer','cnc'),(r'^Stellaris|^Crusader Kings|^Europa Universalis|^Hearts of Iron','pdx'),(r'^Two Point','tp'),(r'^Planet ','planet'),(r'^Anno','anno'),(r'^Ratchet','rc'),(r'^Astro','astro'),(r'^Infamous','inf'),(r'^Days Gone','dg'),(r'^Helldivers','hd'),(r'^Among Us','au'),(r'^Rocket League','rl'),(r'^Vampire Survivors','vs'),(r'^Balatro','bal'),(r'^Dave the Diver','dtd'),(r'^Palworld','pal'),(r'^It Takes Two|^Split Fiction|^A Way Out','haz'),(r'^Terraria','terraria'),(r'^Stardew','stardew'),(r'^Cuphead','cup'),(r'^Disco Elysium','de'),(r'^Celeste','celeste'),(r'^Valheim','valheim'),(r'^Rust','rust'),(r'^Firewatch','fw'),(r'^Sekiro','sekiro'),(r'^Cyberpunk','cp')]
def series(n):
    for rx,k in SER:
        if re.search(rx,n,re.I):return k
    return None
STOP={'the','of','and','a','an'}
def nm(s):
    s=' '+re.sub(r'[^a-z0-9]+',' ',s.lower().replace("'",'').replace('’','').replace('&',' and '))+' '
    for a,b in [(' i ',' 1 '),(' ii ',' 2 '),(' iii ',' 3 '),(' iv ',' 4 '),(' v ',' 5 '),(' vi ',' 6 '),(' vii ',' 7 '),(' viii ',' 8 '),(' ix ',' 9 '),(' x ',' 10 ')]:
        while a in s:s=s.replace(a,b)
    return s.split()
def initials(n):
    w=[x for x in nm(n.split(':')[0]) if x not in STOP]
    if len(w)<2:return None
    return ''.join(x if x.isdigit() else x[0] for x in w)
EXTRA={"Grand Theft Auto V":["gta","gta 5"],"Red Dead Redemption 2":["red dead 2"],"The Witcher 3: Wild Hunt":["witcher 3"],"The Elder Scrolls V: Skyrim":["skyrim","tes5"],"Monster Hunter: World":["mhw"],"Monster Hunter Wilds":["mh wilds"],"Resident Evil 4":["re4"],"Resident Evil Village":["re8","re village"],"Resident Evil Requiem":["re9"],"Devil May Cry 5":["dmc5"],"Street Fighter 6":["sf6"],"God of War":["gow"],"God of War Ragnarök":["ragnarok","gow ragnarok"],"Counter-Strike 2":["cs2","csgo","counter strike"],"Half-Life 2":["hl2"],"Final Fantasy VII Rebirth":["ff7 rebirth","ff7r"],"Final Fantasy XVI":["ff16"],"Persona 5 Royal":["p5r","persona 5"],"Metal Gear Solid V: The Phantom Pain":["mgsv","mgs5"],"Metal Gear Solid Delta: Snake Eater":["mgs3","snake eater"],"Kingdom Come: Deliverance II":["kcd2"],"Clair Obscur: Expedition 33":["expedition 33","e33"],"DOOM: The Dark Ages":["doom dark ages"],"Age of Empires II: Definitive Edition":["aoe2","age of empires 2"],"Sid Meier's Civilization VI":["civ 6","civilization 6"],"Sid Meier's Civilization VII":["civ 7","civilization 7"],"Forza Horizon 5":["fh5"],"Total War: Warhammer III":["warhammer 3"],"Halo: The Master Chief Collection":["halo","mcc"],"No Man's Sky":["nms"],"Deep Rock Galactic":["drg"],"Risk of Rain 2":["ror2"],"Euro Truck Simulator 2":["ets2"],"Marvel's Spider-Man":["spider-man","spiderman"],"Marvel's Spider-Man 2":["spider-man 2","spiderman 2"],"The Last of Us Part I":["tlou","last of us"],"The Last of Us Part II":["tlou2","last of us 2"],"Uncharted 4: A Thief's End":["uncharted","uc4"],"PUBG: Battlegrounds":["pubg","playerunknown"],"Mass Effect Legendary Edition":["mass effect","mele"],"Baldur's Gate 3":["bg3"],"Elden Ring Nightreign":["nightreign"],"Hollow Knight: Silksong":["silksong"],"NieR:Automata":["nier automata"],"Like a Dragon: Infinite Wealth":["yakuza 8","infinite wealth"],"Shadow of the Tomb Raider":["tomb raider"],"Hitman: World of Assassination":["hitman","hitman 3"],"Assassin's Creed Valhalla":["ac valhalla"],"Assassin's Creed Shadows":["ac shadows"],"Batman: Arkham Knight":["arkham knight"],"R.E.P.O.":["repo"],"Death Stranding":["death stranding directors cut"],"Death Stranding 2: On the Beach":["ds2","death stranding 2"],"Sekiro: Shadows Die Twice":["sekiro"],"Cities: Skylines":["cities skylines"],"Lethal Company":["lethal"],"Black Myth: Wukong":["wukong"],"Ori and the Will of the Wisps":["ori"],"Dark Souls III":["ds3","dark souls 3"],"The Elder Scrolls V: Skyrim ":[]}
ans=[g for g in PR]
dec=[x for x in open('decoys.txt').read().split('\n') if x.strip()]
an={' '.join(nm(g)) for g in ans}
dec=[x for x in dec if ' '.join(nm(x)) not in an]
titles=sorted(set(ans+dec),key=lambda s:s.lower())
T=[]
for t in titles:
    al=list(EXTRA.get(t,[]));i=initials(t)
    if i and i not in al and len(i)>=2:al.append(i)
    T.append([t,series(t)]+([al] if al else []))
TI={t[0]:k for k,t in enumerate(T)}
# order
random.seed(20261205)
first=["The Witcher 3: Wild Hunt","Stardew Valley","Elden Ring","Portal 2","Cyberpunk 2077","Hades II","Grand Theft Auto V"]
rest=[g for g in ans if g not in first];random.shuffle(rest)
order=list(first)
while rest:
    for k,g in enumerate(rest):
        s=series(g);recent=[series(x) for x in order[-10:]]
        if not s or s not in recent:order.append(rest.pop(k));break
    else:order.append(rest.pop(0))
KEY=b'nlm-dg'
def enc(o):
    b=json.dumps(o,separators=(',',':'),ensure_ascii=False).encode();return base64.b64encode(bytes(c^KEY[i%len(KEY)] for i,c in enumerate(b))).decode()
P=[]
for g in order:
    p=PR[g];P.append(enc({'i':p['i'],'a':TI[g],'y':year(g),'g':CM[g][3],'d':dev(g),'f':p['f'],'z':p['z']}))
json.dump({'s':'2026-12-05','t':T,'p':P},open('out/puzzles.json','w'),separators=(',',':'),ensure_ascii=False)
json.dump([[k+1,g,year(g),CM[g][3],dev(g)] for k,g in enumerate(order)],open('schedule.json','w'),indent=0,ensure_ascii=False)
print(len(T),len(P));import os;print(os.path.getsize('out/puzzles.json'))
for k,g in enumerate(order[:12]):print(k+1,g,year(g),CM[g][3],dev(g))
