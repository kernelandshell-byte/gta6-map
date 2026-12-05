import json,subprocess,os,re,hashlib
import cv2,numpy as np
from concurrent.futures import ThreadPoolExecutor
D=json.load(open('details.json'));sel=json.load(open('sel.json'))
def get(u,out=None,text=False):
    a=['curl','-s','-m','90','-A','Mozilla/5.0',u]
    if out:a+=['-o',out];subprocess.run(a);return
    return subprocess.run(a,capture_output=True,text=text).stdout
def run(g):
    d=D[g];od=f'cand/{d["appid"]}';M={m['f']:m for m in json.load(open(od+'/meta.json'))};m=M[sel[g]]
    out=f'final/{d["appid"]}.png'
    if os.path.exists(out):return g,'cached'
    r=m['r'];hi=max(int(k) for k in r);pl=r[str(hi)];base=pl.rsplit('/',1)[0]
    t=get(pl,text=True);init=re.search(r'URI="([^"]+)"',t).group(1);ch=[l for l in t.splitlines() if l.endswith('.m4s')]
    num=re.search(r'-(\d+)\.m4s$',m['chunk']).group(1);c=[x for x in ch if x.endswith('-'+num+'.m4s')][0]
    tmp=f'/tmp/fin_{d["appid"]}';get(base+'/'+init,tmp+'_i');get(base+'/'+c,tmp+'_c')
    open(tmp+'.mp4','wb').write(open(tmp+'_i','rb').read()+open(tmp+'_c','rb').read())
    subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',str(m['off']),'-i',tmp+'.mp4','-frames:v','1',out])
    for x in ('_i','_c','.mp4'):os.remove(tmp+x)
    return g,(hi,os.path.exists(out))
with ThreadPoolExecutor(8) as ex:
    for x in ex.map(run,list(sel)):print(x,flush=True)
