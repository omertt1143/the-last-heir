"""Arena ve arka sokak sayfalarından tam ekran (720x1280) dik arka planlar: kart/yer/dik_<mekân>_<krallık>.jpg
Kullanım: python3 kaynak/gorsel/dik.py <mekân> <sayfa>   (4 kat büyütme: /tmp/up/up4.py, Real-ESRGAN)"""
import sys,cv2,pathlib,numpy as np;sys.path.insert(0,'/tmp/up');from up4 import up
from yer import cizgi,SIRA
kok=pathlib.Path(__file__).resolve().parents[2];ad,f=sys.argv[1:3];im=cv2.imread(f);g=im.astype(np.float32)
y=np.where(g.std(1).mean(1)>4)[0];x=np.where(g.std(0).mean(1)>4)[0];im=im[y[0]:y[-1]+1,x[0]:x[-1]+1];g=im.astype(np.float32)
KAY=dict(sokak=dict(osm=.5,saf=.5,ven=.42,alm=.42,mos=.42,kir=.5,ita=.48,fra=.45,leh=.62)).get(ad,{});i=0;T=[]
for a,b in cizgi(g.std(1).mean(1),3):
    for c,d in cizgi(g.std(0).mean(1),3):
        h=im[a+6:b-6,c+6:d-6];H,W=h.shape[:2];w=int(H*9/16);x0=int((W-w)*KAY.get(SIRA[i],.5));o=cv2.resize(up(h[:,x0:x0+w]),(720,1280),interpolation=cv2.INTER_AREA)
        for q in('docs','www'):cv2.imwrite(str(kok/q/'kart/yer'/f'dik_{ad}_{SIRA[i]}.jpg'),o,[cv2.IMWRITE_JPEG_QUALITY,80,cv2.IMWRITE_JPEG_PROGRESSIVE,1])
        T.append(cv2.resize(o,(200,356)));i+=1
cv2.imwrite(f'/tmp/dik_{ad}.jpg',np.hstack(T))
