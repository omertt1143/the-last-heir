#!/usr/bin/env python3
"""Ömer'in harita çizimlerini (saydam PNG) kart/harita/*.webp yapar: şehirler, yürüyen atlı, tekerleği dönen kervan. Kullanım: harita_kes.py <resim klasörü>"""
import cv2,numpy as np,sys
U=sys.argv[1]+'/'
def oku(f):
    i=cv2.imread(U+f,-1).astype(np.float32);i[...,:3]*=i[...,3:]/255;return i
def yaz(ad,im):
    a=np.maximum(im[...,3:],1e-3)/255;o=im.copy();o[...,:3]=np.clip(o[...,:3]/a,0,255);o=np.clip(o,0,255).astype(np.uint8)
    for k in('docs','www'):cv2.imwrite(f'{k}/kart/harita/{ad}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,86])
    print(ad,o.shape);return o
def ust(alt,u):return u+alt*(1-u[...,3:]/255)
def kucult(i,w):return cv2.resize(i,(w,round(i.shape[0]*w/i.shape[1])),interpolation=cv2.INTER_AREA)
S={}
for ad,f in(('sehir_v','eabae9d8-image.png'),('sehir_o','783d0e73-image.png'),('sehir_i','bab28137-image.png'),('sehir_k','32e44047-image.png')):
    i=oku(f);d=np.zeros_like(i)
    # sancak direği: sol arka kulenin tepesinde
    cv2.line(d,(482,716),(482,425),(14,26,42,255),15,cv2.LINE_AA);cv2.line(d,(482,712),(482,429),(50,82,118,255),7,cv2.LINE_AA);cv2.circle(d,(482,420),11,(40,150,220,255),-1,cv2.LINE_AA)
    S[ad]=yaz(ad,kucult(ust(i,d)[95:1975,45:2003],600))
i=oku('683cb028-image.png');S['sehir_kk']=yaz('sehir_kk',kucult(i[80:1452,485:2210],520))
def kukla(im,bacak,n,teker=(),yayla=6):
    """bacak: [çokgen, mil, açı, evre]; parça gövdenin altında döner, gövde kesim çizgisinden aşağıda silinir"""
    H,W=im.shape[:2];gov=im.copy();P=[]
    for pol,mil,ac,ev in bacak:
        m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.array(pol)],255);p=im*(m[...,None]/255.);P.append((p,mil,ac,ev))
        s=np.zeros((H,W),np.uint8);cv2.fillPoly(s,[np.array(pol)],255);s[:mil[1]+18]=0;gov*=1-s[...,None]/255.
    K=[]
    for f in range(n):
        t=np.zeros_like(im);w=f/n*2*np.pi
        for p,mil,ac,ev in P:
            a=np.sin(w+ev)*ac;M=cv2.getRotationMatrix2D(mil,a,1);M[1,2]-=max(0,np.cos(w+ev))*26;t=ust(t,cv2.warpAffine(p,M,(W,H),flags=cv2.INTER_LINEAR))
        g=gov.copy()
        for (cx,cy),(rx,ry),aci in teker:
            yy,xx=np.mgrid[cy-ry:cy+ry+1,cx-rx:cx+rx+1].astype(np.float32);u=(xx-cx)/rx;v=(yy-cy)/ry;r=np.hypot(u,v);a=-aci*f/n*np.pi/180;c,s=np.cos(a),np.sin(a)
            d=cv2.remap(im,(cx+(u*c-v*s)*rx).astype(np.float32),(cy+(u*s+v*c)*ry).astype(np.float32),cv2.INTER_LINEAR);k=np.clip((1-r)*14,0,1)[...,None];b=g[cy-ry:cy+ry+1,cx-rx:cx+rx+1];b[:]=b*(1-k)+d*k
        t=ust(t,g);K.append(cv2.warpAffine(t,np.float32([[1,0,0],[0,1,-abs(np.sin(w))*yayla]]),(W,H)))
    return K
def serit(ad,K,kes,w):
    x0,y0,x1,y1=kes;S[ad]=yaz(ad,np.hstack([kucult(k[y0:y1,x0:x1],w) for k in K]))
B=[([(640,1360),(800,1320),(780,1400),(760,1500),(900,1700),(900,1880),(760,1880),(600,1540),(610,1480)],(705,1390),11,np.pi*.5),
   ([(1195,1370),(1300,1430),(1260,1550),(1280,1900),(1080,1900),(1140,1480)],(1240,1430),13,np.pi*1.5),
   ([(320,1420),(540,1420),(480,1560),(500,1900),(300,1900)],(410,1500),12,np.pi*1.1),
   ([(1420,1430),(1545,1430),(1590,1900),(1430,1900),(1455,1560),(1420,1500)],(1475,1495),14,np.pi*.1)]
def golge(k,m,r):
    d=np.zeros_like(k);cv2.ellipse(d,m,r,0,0,360,(0,0,0,80),-1,cv2.LINE_AA);return ust(d,k)
def direk(k):
    d=np.zeros_like(k);cv2.line(d,(640,900),(640,72),(14,26,42,255),24,cv2.LINE_AA);cv2.line(d,(640,900),(640,80),(50,82,118,255),11,cv2.LINE_AA);return ust(d,k)
for ad,f in(('atli','c53be6c6-image.png'),('atli_k','4220c78d-image.png')):
    at=oku(f);serit(ad,[golge(direk(k),(960,1850),(600,42)) for k in [at]+kukla(at,B,8,yayla=14)],(160,60,1876,1896),200)
kr=oku('ea67ba27-image.png')
B=[([(1350,1360),(1420,1340),(1455,1490),(1355,1490),(1325,1330)],(1385,1365),11,np.pi*.5),([(1655,1360),(1750,1330),(1765,1400),(1720,1540),(1630,1540),(1690,1440)],(1715,1365),12,np.pi*1.5),
   ([(1190,1360),(1255,1360),(1240,1420),(1275,1510),(1175,1510),(1195,1420)],(1222,1380),11,np.pi*1.1),([(1530,1320),(1625,1320),(1590,1420),(1625,1580),(1525,1580),(1540,1440)],(1580,1350),11,np.pi*.1),
   ([(530,1525),(600,1525),(595,1650),(495,1650),(495,1565)],(565,1530),13,0),([(660,1525),(722,1525),(722,1585),(785,1610),(785,1650),(670,1650)],(697,1535),13,np.pi)]
serit('kervan',[golge(golge(k,(700,1440),(560,60)),(1480,1510),(330,45)) for k in [kr]+kukla(kr,B,8,(((348,1163),(98,138),30),((838,1297),(70,106),30)),5)],(140,410,1912,1650),230)
def goster(L,out,sut):
    h=max(i.shape[0] for i in L);w=max(i.shape[1] for i in L);n=-(-len(L)//sut);H=np.zeros((h*n,w*sut,3),np.uint8);H[:]=(90,140,150)
    for k,i in enumerate(L):
        y,x=k//sut*h,k%sut*w;a=i[...,3:]/255.;H[y:y+i.shape[0],x:x+i.shape[1]]=i[...,:3]*a+H[y:y+i.shape[0],x:x+i.shape[1]]*(1-a)
    cv2.imwrite(out,H)
goster([S[k] for k in('sehir_v','sehir_i','sehir_o','sehir_k','sehir_kk')],'/tmp/w/s1.jpg',3);goster([S['atli'],S['atli_k'],S['kervan']],'/tmp/w/s2.jpg',1)
