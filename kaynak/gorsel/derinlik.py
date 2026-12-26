#!/usr/bin/env python3
"""Mekân resimlerinin derinlik, hareket ve ışık haritalarını üretir (oyun_98_derinlik.js kullanır).
Kullanım: python3 kaynak/gorsel/derinlik.py <model-small.onnx> [elle.js]     (pip: onnxruntime opencv-python-headless pillow)
Model: github.com/isl-org/MiDaS/releases v2_1 model-small.onnx (MIT). Yeni mekân resmi eklenince yeniden çalıştırılır.
Çıktı: docs|www/kart/derinlik/{d,h,i}N.webp (128 px kareler: d derinlik, h kıpırdayan yer, i ateş) ve js/oyun_98_harita.js (ad → [kare, kaçış x, kaçış y, gökyüzü payı, aydınlık, ateşler])"""
import sys,os,json,glob,base64,io,re
import numpy as np,cv2,onnxruntime as ort
from PIL import Image
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));G=K+'/docs/kart/';N=128
S=ort.InferenceSession(sys.argv[1]);IN=S.get_inputs()[0].name;ELLE={}
if len(sys.argv)>2:
    t=open(sys.argv[2]).read();E=json.loads(t[t.index('{'):t.rindex('}')+1]);AD={'orman':'arka/orman','arena':'arka/arena','kamp':'arka/s_kamp_gece','kis':'arka/s_kervan_kis','demirci':'arka/s_demirhane','tersane':'arka/tersane','zafer':'mekan/sonuc_zafer','yenilgi':'mekan/sonuc_yenilgi','sehir':'sehir/osm'}
    for k,f in AD.items():ELLE[f]=np.asarray(Image.open(io.BytesIO(base64.b64decode(E[k+'_d'].split(',')[1]))).convert('RGB').resize((N,N),Image.LANCZOS)).astype('f4')/255
def kos(x):
    y=cv2.resize(x,(256,256),interpolation=cv2.INTER_AREA);y=((y-[.485,.456,.406])/[.229,.224,.225]).astype('f4').transpose(2,0,1)[None];return S.run(None,{IN:y})[0][0]
L=sorted(glob.glob(G+'arka/*.jpg')+glob.glob(G+'mekan/*.jpg')+glob.glob(G+'yer/*.jpg')+glob.glob(G+'sehir/*.jpg')+glob.glob(G+'savas/arazi_*.jpg')+glob.glob(G+'sahne_*.jpg')+glob.glob(G+'giris_arka.jpg')+glob.glob(G+'cephe/cp_arka_*.jpg'))
L=[f for f in L if '/sey_' not in f];T={};D=[];H=[];I=[]
for n,p in enumerate(L):
    ad=os.path.relpath(p,G)[:-4];a=cv2.cvtColor(cv2.imread(p),cv2.COLOR_BGR2RGB).astype('f4')/255
    d=(kos(a)+kos(a[:,::-1])[:,::-1])/2;lo,hi=np.percentile(d,[1,99.5]);d=np.clip((d-lo)/(hi-lo),0,1);d=cv2.resize(d.astype('f4'),(N,N),interpolation=cv2.INTER_AREA)
    q=cv2.resize(a,(256,256),interpolation=cv2.INTER_AREA);hs=cv2.cvtColor(q,cv2.COLOR_RGB2HSV);h,s,v=hs[...,0],hs[...,1],hs[...,2];D2=cv2.resize(d,(256,256))
    # ateş: çevresinden belirgin parlak, sıcak renkli, küçük lekeler
    par=v-cv2.GaussianBlur(v,(0,0),13);sicak=((h>12)&(h<56)&(s>.42)&(v>.86)&(par>.2)).astype('u1');k,lab,st,mer=cv2.connectedComponentsWithStats(cv2.dilate(sicak,np.ones((3,3))),8);at=[];im=np.zeros((256,256),'f4')
    for i in range(1,k):
        x,y,w,hh,al=st[i]
        if 8<=al<=2600 and w<80 and hh<80 and v[lab==i].max()>.93:im[lab==i]=1;at.append((al,mer[i][0]/256,mer[i][1]/256))
    at=sorted(at,reverse=True)[:5];im=np.clip(cv2.GaussianBlur(cv2.dilate(im,np.ones((3,3))),(0,0),2.2)*1.25,0,1)
    # su: yalnız liman ve kıyı resimlerinde, ufkun altındaki mavi-yeşil düz yer
    su=np.zeros((256,256),'f4')
    if re.search(r'liman|sehir/ven|nehir|kopru|magara|bataklik|dik_.*ven|(pazar|kapi|sokak)_ven',ad):
        su=((h>58)&(h<235)&(s>.05)&(s<.6)&(v>.1)&(D2>.03)).astype('f4');yy=np.arange(256)[:,None];su*=(yy>118);su=cv2.morphologyEx(su,cv2.MORPH_OPEN,np.ones((7,7)));su=cv2.GaussianBlur(su,(0,0),2)
    gok=((D2<.05)&(np.arange(256)[:,None]<150));gp=float(gok.mean());ay=float(v.mean())
    if gp>.1 and ay>.52 and 'gece' not in ad:at=[];im[:]=0   # gündüz açık havada parlak yer ateş değildir
    e=ELLE.get(ad)
    if e is not None:d=e[...,0];hm=e[...,1];il=e[...,2]
    else:hm=cv2.resize(su,(N,N),interpolation=cv2.INTER_AREA);il=cv2.resize(im,(N,N),interpolation=cv2.INTER_AREA)
    w=np.clip(.22-d,0,1)+1e-4;w[int(N*.75):]=0;gy,gx=np.mgrid[0:N,0:N]/N;kx,ky=float((w*gx).sum()/w.sum()),float((w*gy).sum()/w.sum())
    if gp>.12:ky=float(np.clip((d<.1).mean(1).nonzero()[0].max()/N if (d<.1).any() else ky,.2,.6));kx=.5+(kx-.5)*.3
    T[ad]=[n,round(kx,2),round(ky,2),round(gp,2),round(ay,2),[[round(x,2),round(y,2),round(min(1,(z/700)**.5),2)] for z,x,y in at]];D.append(d);H.append(hm);I.append(il)
C=16;B=C*C
for k in ('docs','www'):os.makedirs(f'{K}/{k}/kart/derinlik',exist_ok=True)
for harf,X,kal in (('d',D,82),('h',H,60),('i',I,60)):
    for b in range(0,len(X),B):
        y=X[b:b+B];r=-(-len(y)//C);A=np.zeros((r*N,C*N),'f4')
        for i,q in enumerate(y):A[i//C*N:i//C*N+N,i%C*N:i%C*N+N]=q
        for k in ('docs','www'):Image.fromarray((np.clip(A,0,1)*255).round().astype('u1')).save(f'{K}/{k}/kart/derinlik/{harf}{b//B}.webp',quality=kal,method=6)
open(K+'/js/oyun_98_harita.js','w',encoding='utf-8').write('/* kaynak/gorsel/derinlik.py üretir, elle değiştirme. ad: [kare, kaçış noktası x, y, gökyüzü payı, aydınlık, ateşler [x, y, boy]] */\nwindow.DRN98='+json.dumps(T,separators=(',',':'))+';\n')
print(len(L),'resim',sum(os.path.getsize(f) for f in glob.glob(K+'/docs/kart/derinlik/*'))//1024,'KB')
