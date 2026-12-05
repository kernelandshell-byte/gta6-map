import json,random,base64
exec(open('build.py').read().split('# order')[0])  # reuse D,PR,CM,year,dev,series,T,TI etc
cov=json.load(open('cov.json'))
P1=json.load(open('out/puzzles.json'));K=b'nlm-dg'
def dec(s):b=base64.b64decode(s);return json.loads(bytes(c^K[i%len(K)] for i,c in enumerate(b)).decode())
def enc(o):
    b=json.dumps(o,separators=(',',':'),ensure_ascii=False).encode();return base64.b64encode(bytes(c^K[i%len(K)] for i,c in enumerate(b))).decode()
T1=P1['t'];frame=[T1[dec(p)['a']][0] for p in P1['p']]
N=len(frame)
rnd=random.Random(77120512)
first=["Red Dead Redemption 2","Hollow Knight","Marvel's Spider-Man 2","Among Us","Baldur's Gate 3","Cuphead","Palworld"]
pool=[g for g in PR if g not in first];rnd.shuffle(pool)
order=[]
def ok(g,d,seq):
    for k in range(max(0,d-10),min(N,d+11)):
        if frame[k]==g:return False
    s=series(g)
    if s and (s==series(frame[d]) or s in [series(x) for x in seq[-10:]]):return False
    return True
for d in range(N):
    if d<len(first) and ok(first[d],d,order):order.append(first[d]);continue
    cand=[g for g in pool if g not in order]
    pick=next((g for g in cand if ok(g,d,order)),None) or next(g for g in cand)
    order.append(pick)
order=[g for g in order]
assert len(set(order))==N,len(set(order))
cp=[enc({'i':cov[g],'a':TI[g],'y':year(g),'g':CM[g][3],'d':dev(g)}) for g in order]
json.dump({'s':'2026-12-05','t':T,'p':cp},open('out/covers.json','w'),separators=(',',':'),ensure_ascii=False)
# release order
EXC={'Risk of Rain 2','Vampire Survivors','Valheim','Palworld','Satisfactory','Sons of the Forest','Factorio','RimWorld','Subnautica','Deep Rock Galactic','Dead Cells','Slay the Spire','Hades','Hades II','Rust','Phasmophobia','Lethal Company','R.E.P.O.','Mass Effect Legendary Edition','Halo: The Master Chief Collection','Age of Empires II: Definitive Edition','The Last of Us Part I','Resident Evil 4','Yakuza 0','Persona 5 Royal','Hitman: World of Assassination'}
ROP=[g for g in PR if g not in EXC]
ro=[];use={g:0 for g in ROP}
for d in range(N):
    bad=set(frame[max(0,d-7):d+8])|set(order[max(0,d-7):d+8])
    for tries in range(2000):
        c=[g for g in ROP if g not in bad];rnd.shuffle(c);c.sort(key=lambda g:use[g]+rnd.random()*1.5)
        sel=[];ys=set()
        for g in c:
            if year(g) in ys:continue
            sel.append(g);ys.add(year(g))
            if len(sel)==5:break
        if max(ys)-min(ys)>=5:break
    for g in sel:use[g]+=1
    sel.sort(key=year)
    perm=list(range(5))
    while True:
        rnd.shuffle(perm)
        if sum(1 for i,p in enumerate(perm) if p==i)<=1:break
    ro.append(enc({'g':[[g,year(g),cov[g]] for g in sel],'o':perm}))
json.dump({'s':'2026-12-05','p':ro},open('out/ro.json','w'),separators=(',',':'),ensure_ascii=False)
for d in range(5):print(d+1,'frame:',frame[d],'| cover:',order[d],'| ro:',[ (x[0],x[1]) for x in dec(ro[d])['g']])
print(min(use.values()),max(use.values()))
