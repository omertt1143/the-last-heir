"""Şehir tablolarından (docs/kart/sehir/<k>.jpg, 4 kat büyütülmüş /tmp/up/s_<k>.png) krallığa özgü mekân resimleri keser: kart/yer/<mekân>_<krallık>.jpg
Değerler 1200x514 tabloda (sol, üst, genişlik); oran 16:9."""
import cv2,numpy as np,pathlib
kok=pathlib.Path(__file__).resolve().parents[2];AD='han ibadet pazar saray kapi'.split()
K=dict(osm=[(0,285,400),(470,80,400),(745,270,420),(820,60,360),(330,205,310)],saf=[(0,262,445),(500,85,400),(710,235,400),(800,75,380),(330,220,300)],
ven=[(20,255,380),(400,25,533),(580,235,330),(780,190,330),(300,220,380)],alm=[(10,250,350),(400,15,530),(670,240,320),(820,30,360),(310,235,300)],
mos=[(0,285,380),(450,25,440),(500,320,340),(800,55,360),(310,75,540)],kir=[(0,265,420),(460,140,380),(750,280,400),(770,60,380),(280,200,300)],
ita=[(10,245,380),(430,25,420),(650,235,330),(770,78,430),(340,235,310)],fra=[(30,240,330),(400,55,400),(680,225,310),(780,72,420),(290,225,310)],
leh=[(10,275,360),(420,55,490),(700,250,330),(840,70,360),(340,270,330)])
T=[]
for k,L in K.items():
    a=cv2.imread(f'/tmp/up/s_{k}.png');R=[]
    for ad,(x,y,w) in zip(AD,L):
        h=round(w*9/16);assert x+w<=1200 and y+h<=514,(k,ad,y+h);c=cv2.resize(a[y*4:(y+h)*4,x*4:(x+w)*4],(1100,619),interpolation=cv2.INTER_AREA if w*4>1100 else cv2.INTER_CUBIC)
        for d in('docs','www'):cv2.imwrite(str(kok/d/'kart/yer'/f'{ad}_{k}.jpg'),c,[cv2.IMWRITE_JPEG_QUALITY,80,cv2.IMWRITE_JPEG_PROGRESSIVE,1])
        R.append(cv2.resize(c,(320,180),interpolation=cv2.INTER_AREA))
    T.append(np.hstack(R))
cv2.imwrite('/tmp/sehirden.jpg',np.vstack(T))
