#!/usr/bin/env python3
"""Deniz haritası çizimini (harita.webp, 240×108 birim) ikiye ayırır: gemi/kara.webp (kıyı mürekkebi silinmiş, dışa taşırılmış kara) ve gemi/su.webp (içe taşırılmış deniz).
Kıyı çizgisini de keskin çizilsin diye deniz/js/kiyi.js olarak yazar. Kullanım: python3 kaynak/gorsel/deniz_kiyi.py <harita.webp>"""
import sys,re,base64,pathlib,numpy as np,cv2
K=pathlib.Path(__file__).resolve().parents[2];im=cv2.imread(sys.argv[1]);H,W=im.shape[:2];k=W/240
V=(K/'deniz/js/harita_veri.js').read_text();su=np.unpackbits(np.frombuffer(base64.b64decode(re.search(r"SU64 = '([^']+)'",V)[1]),np.uint8))[:480*216].reshape(216,480)
b,g,r=[c.astype(np.int16) for c in cv2.split(cv2.GaussianBlur(im,(3,3),0))]
mavi=((b-r>8)&(b>52)).astype(np.uint8);mavi=cv2.morphologyEx(mavi,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
koyu=cv2.morphologyEx(((b-r>5)&(b>30)).astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)));mavi|=koyu
SU=cv2.resize(su,(W,H),interpolation=cv2.INTER_NEAREST)
karaR=(b-r<8)&(r>72)
GECIT=[([(159.6,125.2),(160.9,122.9),(161.3,121.2),(162,119)],.75),([(141.5,130.5),(145,128.6),(147,126.6),(149.5,125.4),(152,125.2)],.75)]
# ırmak ve göller dışarıda kalsın: yalnız kuralın deniz dediği yere değen büyük parçalar
n,lab,st,_=cv2.connectedComponentsWithStats(mavi,connectivity=4);iyi=np.zeros(n,np.uint8)
yakin=cv2.dilate(SU,np.ones((71,71),np.uint8))
for i in range(1,n):
    m=lab==i
    if st[i,4]>60 and SU[m].mean()>.5: iyi[i]=1
deniz=iyi[lab]&yakin
# dar geçitler açık dursun: [birim noktaları, genişlik]
for P,w in GECIT: cv2.polylines(deniz,[np.array([[x*k,(y-82)*k] for x,y in P]).round().astype(np.int32)],False,1,max(1,int(w*k)),cv2.LINE_8)
n,lab,st,_=cv2.connectedComponentsWithStats(1-deniz,connectivity=4)
for i in range(1,n):
    m=lab==i  # koyu derin su ve dalga çizgisi kara değildir: içinde kara rengi olmayan parça denize katılır
    if st[i,4]<45 or (karaR[m]).mean()<.14: deniz[m]=1
f=cv2.GaussianBlur(cv2.resize(deniz.astype(np.float32),(W*2,H*2),interpolation=cv2.INTER_LINEAR),(0,0),2.6);kara2=(f<.5).astype(np.uint8)
kara2=cv2.copyMakeBorder(kara2,0,0,0,0,cv2.BORDER_CONSTANT)
C,_=cv2.findContours(kara2,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);L=[]
for c in C:
    if cv2.contourArea(c)<60: continue
    p=cv2.approxPolyDP(c,1.1,True)[:,0,:].astype(float)
    if len(p)>3: L.append([int(round(v)) for v in (p/(2*k)*100).ravel()])
print(len(L),'parça',sum(map(len,L))//2,'nokta')
(K/'deniz/js/kiyi.js').write_text('/* Kıyı çizgisi: kara parçaları [x,y,…], birimin yüzde biri. kaynak/gorsel/deniz_kiyi.py üretir, elle değiştirme */\nexport const KIYI = '+str(L).replace(' ','')+';\n')
# kural ızgarası (yarım birim): çizilen kıyıyla aynı olsun, ada üstünden gemi geçmesin
m=np.zeros((H,W),np.float32);cv2.fillPoly(m,[(np.array(p).reshape(-1,2)/100*k).round().astype(np.int32) for p in L],1);yeni=(cv2.resize(m,(480,216),interpolation=cv2.INTER_AREA)<.42).astype(np.uint8)
Y=__import__('json').loads(re.search(r'YERI = (.*?);',V)[1]);n,lab=cv2.connectedComponents(yeni,connectivity=8)
sayi=np.bincount(lab[yeni>0]);ana=sayi.argmax();print('su parçaları',sorted(sayi[sayi>30])[::-1])
for a,(x,y,p,q) in Y.items():
    i,j=int(p*2),int((q-82)*2);gy,gx=np.nonzero(lab==ana);t=np.hypot(gx-i,gy-j).argmin();Y[a][2:]=[gx[t]/2+.25,82+gy[t]/2+.25];print(a,'demir yeri',round(float(np.hypot(Y[a][2]-p,Y[a][3]-q)),2),'kaydı, şehre',round(float(np.hypot(Y[a][2]-x,Y[a][3]-y)),2))
yeni=(lab==ana).astype(np.uint8);V=re.sub(r"SU64 = '[^']+'","SU64 = '"+base64.b64encode(np.packbits(yeni.ravel()).tobytes()).decode()+"'",V);V=re.sub(r'YERI = .*?;',lambda _:'YERI = '+__import__('json').dumps(Y)+';',V);(K/'deniz/js/harita_veri.js').write_text(V);cv2.imwrite('/tmp/izgara.png',cv2.resize(yeni*255,(1440,648),interpolation=cv2.INTER_NEAREST))
def yay(img,saglam):
    d,l=cv2.distanceTransformWithLabels(1-saglam,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    y,x=np.nonzero(saglam);t=np.zeros((l.max()+1,3),np.uint8);t[l[y,x]]=img[y,x];o=t[l];s=cv2.GaussianBlur(o,(0,0),5);a=np.clip(d/6,0,1)[...,None]
    return (o*(1-a)+s*a).astype(np.uint8)
kara=(f[::2,::2]<.5).astype(np.uint8);murekkep=cv2.dilate((im.max(2)<62).astype(np.uint8),np.ones((3,3),np.uint8))
kiyi=cv2.dilate(deniz,np.ones((13,13),np.uint8))
kenar=cv2.dilate(deniz,np.ones((41,41),np.uint8))&cv2.dilate(((b>r-4)|(im.max(2)<48)).astype(np.uint8),np.ones((5,5),np.uint8));ks=cv2.erode(kara,np.ones((7,7),np.uint8))&(1-(kiyi&murekkep))&(1-kenar);ss=cv2.erode(1-kara,np.ones((9,9),np.uint8))&(1-cv2.dilate(((b-r<20)&(r>50)).astype(np.uint8),np.ones((7,7),np.uint8)))
p_=im.mean(2);leke=cv2.dilate((np.abs(p_-cv2.GaussianBlur(p_,(0,0),14))>11).astype(np.uint8),np.ones((9,9),np.uint8))&(1-kara);ss=ss.astype(np.uint8)&(1-leke)  # suda kalan ada lekeleri
for d in('docs','www'):
    cv2.imwrite(str(K/d/'deniz/gemi/kara.webp'),yay(im,ks),[cv2.IMWRITE_WEBP_QUALITY,80])
    cv2.imwrite(str(K/d/'deniz/gemi/su.webp'),cv2.resize(yay(im,ss.astype(np.uint8)),(W//2,H//2),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,80])
