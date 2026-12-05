import json,os,subprocess,re
import cv2,numpy as np
from concurrent.futures import ThreadPoolExecutor
D=json.load(open('details.json'))
def txt(fp):
    im=cv2.imread(fp,0);im=cv2.resize(im,(960,540))
    cv2.imwrite('/tmp/t_'+os.path.basename(os.path.dirname(fp))+'.png',im)
    r=subprocess.run(['tesseract','/tmp/t_'+os.path.basename(os.path.dirname(fp))+'.png','-','--psm','11','tsv'],capture_output=True,text=True).stdout
    n=0
    for l in r.splitlines()[1:]:
        p=l.split('\t')
        if len(p)<12:continue
        try:c=float(p[10])
        except:continue
        w=p[11].strip()
        if c>75 and len(re.sub(r'[^A-Za-z0-9]','',w))>=3:n+=1
    return n
def run(name):
    d=D.get(name)
    if not d:return
    od=f'cand/{d["appid"]}'
    if not os.path.exists(od+'/meta.json'):return
    M=json.load(open(od+'/meta.json'))
    for m in M:
        if 'tx' in m:continue
        m['tx']=txt(od+'/'+m['f'])
        mean,lap,sat=m['mean'],m['lap'],m['sat']
        s=min(lap,800)/800*3+min(sat,120)/120
        if mean<35:s-=3
        if mean>215:s-=2
        s-=m['tx']*1.2
        m['score']=s
    json.dump(M,open(od+'/meta.json','w'))
with ThreadPoolExecutor(8) as ex:list(ex.map(run,list(D)))
print('done')
