"""Bütün yeni yüzleri motorla çizer: ağız kapalı / açık / göz kapalı."""
import sys,json,re
sys.path.insert(0,'/home/claude/the-last-heir/kaynak/test')
from ortak70 import basla
import numpy as np,cv2
L=sorted(json.load(open('/home/claude/w/ev/veri_ev.json')))
with basla('/tmp/yz2',414,794) as t:
    pg=t.pg
    pg.evaluate("""()=>{document.body.innerHTML='<div id=k style="position:fixed;left:0;top:0;width:584px;height:776px;background:#777"></div>';
    const dr=new Promise(o=>{const i=new Image();i.onload=()=>o(i);i.src='por/boy/derin_ev.webp?y'});const R=u=>new Promise((o,h)=>{const i=new Image();i.onload=()=>o(i);i.onerror=h;i.src=u});
    window.P=CanliPortre.ac(document.getElementById('k'),{elle:true,alt:[2.4,2.5],oran:2,bul:async k=>{const im=await R('por/boy/'+k+'.webp'),d=await dr,w=im.width,h=im.height,n=CANLI_PORTRE_VERI[k][9],c=document.createElement('canvas');c.width=w;c.height=h+140;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const D=x.getImageData(0,0,w,h),a=D.data;for(let i=0;i<a.length;i+=4){a[i]=a[i+1]=a[i+2]=a[i+3];a[i+3]=255}x.putImageData(D,0,0);x.drawImage(d,n%20*60,Math.floor(n/20)*70,60,70,0,h,120,140);return [im,c]}});window.F=(k)=>{const v=CANLI_PORTRE_VERI[k];P.olcek(2*960*v[2]/1552/.746,v[1]/1552);return v}}""")
    T=[]
    for k in L:
        r=[]
        for a,y,g in((0,0,0),(.9,0,1)):
            u=pg.evaluate("async([k,a,y,g])=>{await P.goster(k);F(k);P._poz('sakin',a,y,g);const c=document.createElement('canvas');c.width=130;c.height=160;const x=c.getContext('2d');x.fillStyle='#777';x.fillRect(0,0,130,160);const m=P.tuval.width/584;const W2=130*m,cy=CANLI_PORTRE_VERI[k][1]/2*m;x.drawImage(P.tuval,292*m-W2/2,cy-W2*.42,W2,W2*160/130,0,0,130,160);return c.toDataURL('image/jpeg',.9)}",[k,a,y,g])
            import base64;r.append(cv2.imdecode(np.frombuffer(base64.b64decode(u.split(',')[1]),'u1'),1))
        i=np.hstack(r);cv2.putText(i,k[:22],(2,156),0,.35,(255,255,255),1);T.append(i)
n=14
for q in range(0,len(T),196):
    y=T[q:q+196];y+=[y[0]*0]*(-len(y)%n);cv2.imwrite(f'/tmp/yz2/h{q//196}.png',np.vstack([np.hstack(y[z:z+n]) for z in range(0,len(y),n)]))
