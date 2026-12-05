import json,subprocess,os,re,sys,io,random
import numpy as np,cv2
from concurrent.futures import ThreadPoolExecutor
D=json.load(open('details.json'))
BAD=re.compile(r'accolade|live action|cgi|cinematic|comparison|animated|movie|influencer|announce|teaser|reveal|tv spot|pre-?order|cast|features|developer|dev message|deep dive|overview|story',re.I)
GOOD=re.compile(r'gameplay|launch|release|1\.0|trailer|showcase',re.I)
def get(u,out=None,text=False):
    a=['curl','-s','-m','60','-A','Mozilla/5.0',u]
    if out:a+=['-o',out];subprocess.run(a);return
    return subprocess.run(a,capture_output=True,text=text).stdout
def pick_movies(mv):
    sc=[]
    for i,m in enumerate(mv):
        s=0
        if BAD.search(m['name']):s-=3
        if re.search(r'gameplay',m['name'],re.I):s+=3
        elif GOOD.search(m['name']):s+=1
        sc.append((s,-i,m))
    sc.sort(key=lambda x:(x[0],x[1]),reverse=True)
    return [x[2] for x in sc[:2]]
def renditions(hls):
    base=hls.split('?')[0].rsplit('/',1)[0];t=get(hls,text=True)
    r={}
    for m in re.finditer(r'RESOLUTION=(\d+)x(\d+)[^\n]*\n([^\n]+)',t):r[int(m.group(2))]=base+'/'+m.group(3).strip()
    return base,r
def segs(pl):
    t=get(pl,text=True);init=re.search(r'URI="([^"]+)"',t).group(1);ch=[l for l in t.splitlines() if l.endswith('.m4s')]
    return init,ch
def score(img):
    g=cv2.cvtColor(img,cv2.COLOR_BGR2GRAY);m=g.mean();lap=cv2.Laplacian(g,cv2.CV_64F).var()
    hsv=cv2.cvtColor(img,cv2.COLOR_BGR2HSV);sat=hsv[...,1].mean()
    return m,lap,sat
def run(name):
    d=D.get(name)
    if not d or not d['movies']:return name,0
    od=f'cand/{d["appid"]}';os.makedirs(od,exist_ok=True)
    if os.path.exists(od+'/meta.json'):return name,-1
    meta=[]
    for mi,mv in enumerate(pick_movies(d['movies'])):
        try:
            base,r=renditions(mv['hls'])
            q=r.get(720) or r.get(min(r,key=lambda h:abs(h-720)))
            init,ch=segs(q);qb=q.rsplit('/',1)[0]
            n=len(ch)
            if n<4:continue
            idx=sorted(set(int(n*f) for f in [.12,.24,.36,.48,.6,.72,.84]))
            get(qb+'/'+init,f'/tmp/dg_{d["appid"]}_init.m4s')
            for k in idx:
                sp=f'/tmp/dg_{d["appid"]}_{k}.m4s';get(qb+'/'+ch[k],sp)
                mp=f'/tmp/dg_{d["appid"]}_{k}.mp4'
                open(mp,'wb').write(open(f'/tmp/dg_{d["appid"]}_init.m4s','rb').read()+open(sp,'rb').read())
                for off in (0.6,1.9):
                    fp=f'{od}/m{mi}_c{k}_{int(off*10)}.jpg'
                    subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',str(off),'-i',mp,'-frames:v','1','-q:v','3',fp])
                    if os.path.exists(fp):
                        im=cv2.imread(fp)
                        if im is None:continue
                        mm,lap,sat=score(im)
                        meta.append({'f':os.path.basename(fp),'mi':mi,'chunk':ch[k],'pl':q,'r':r,'off':off,'mean':mm,'lap':lap,'sat':sat,'movie':mv['name']})
                os.remove(sp);os.remove(mp)
        except Exception as e:
            print(name,'ERR',e,file=sys.stderr)
    json.dump(meta,open(od+'/meta.json','w'))
    return name,len(meta)
names=[n for n in D if D[n]]
with ThreadPoolExecutor(8) as ex:
    for n,c in ex.map(run,names):print(n,c,flush=True)
