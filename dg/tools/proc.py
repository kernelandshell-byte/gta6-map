import json,hashlib,os
import cv2,numpy as np
from PIL import Image
sel=json.load(open('sel.json'));D=json.load(open('details.json'))
sel.pop('Team Fortress 2',None)
res={}
for g in sel:
    a=D[g]['appid'];im=cv2.imread(f'final/{a}.png');h,w=im.shape[:2]
    gy=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);rows=gy.mean(1);cols=gy.mean(0)
    t=0
    while t<h//4 and rows[t]<10:t+=1
    b=h
    while b>h*3//4 and rows[b-1]<10:b-=1
    l=0
    while l<w//4 and cols[l]<10:l+=1
    r=w
    while r>w*3//4 and cols[r-1]<10:r-=1
    im=im[t:b,l:r];h,w=im.shape[:2]
    if w/h>16/9: nw=int(h*16/9);x=(w-nw)//2;im=im[:,x:x+nw]
    else: nh=int(w*9/16);y=(h-nh)//2;im=im[y:y+nh]
    h,w=im.shape[:2]
    if w>1600: im=cv2.resize(im,(1600,900),interpolation=cv2.INTER_AREA);h,w=900,1600
    zmax=round(min(5.0,max(2.5,w/320)),2)
    # focus window
    ww,wh=w/zmax,h/zmax
    gy=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);ed=cv2.Canny(gy,60,160).astype(np.float32)/255
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV);sat=hsv[...,1].astype(np.float32)/255;val=hsv[...,2].astype(np.float32)/255
    best=None
    for fy in np.linspace(0.05,0.95,13):
        for fx in np.linspace(0.05,0.95,17):
            x0=fx*(w-ww);y0=fy*(h-wh);xs,ys=int(x0),int(y0);xe,ye=int(x0+ww),int(y0+wh)
            e=ed[ys:ye,xs:xe].mean();s=sat[ys:ye,xs:xe].mean();v=val[ys:ye,xs:xe].mean();vs=val[ys:ye,xs:xe].std()
            sc=min(e,0.18)/0.18*1.4+s*0.6+vs*1.5-(0.6 if v<0.12 else 0)-(0.4 if v>0.92 else 0)-abs(fx-0.5)*0.25-abs(fy-0.5)*0.25
            if best is None or sc>best[0]:best=(sc,fx,fy)
    hid=hashlib.sha1(f'nlmdg-{a}-x9'.encode()).hexdigest()[:12]
    Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGR2RGB)).save(f'out/i/{hid}.webp',quality=80,method=6)
    res[g]={'i':hid,'f':[round(best[1]*100,1),round(best[2]*100,1)],'z':zmax,'w':w}
json.dump(res,open('proc.json','w'),indent=0)
# review sheet of stage-1 crops
names=list(res);TW,TH=200,112;cols=10
S=Image.new('RGB',(cols*TW,((len(names)+cols-1)//cols)*TH))
for k,g in enumerate(names):
    p=res[g];im=Image.open(f'out/i/{p["i"]}.webp');w,h=im.size;z=p['z'];fx,fy=p['f'][0]/100,p['f'][1]/100
    cw,chh=w/z,h/z;x0=fx*(w-cw);y0=fy*(h-chh)
    S.paste(im.crop((int(x0),int(y0),int(x0+cw),int(y0+chh))).resize((TW,TH)),((k%cols)*TW,(k//cols)*TH))
S.save('sheets/crops.jpg',quality=82)
print(len(res),sum(os.path.getsize('out/i/'+f) for f in os.listdir('out/i'))//1024,'KB')
