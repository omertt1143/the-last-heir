from giy import *
from kes import kes
from pymatting import estimate_alpha_cf,estimate_foreground_ml
import sys
N=json.load(open('/home/claude/paket/hazirlayici/n3.json'))
import os as _q
if _q.path.exists('/home/claude/is/n_ek.json'):N.update(json.load(open('/home/claude/is/n_ek.json')))
import os as _o
if _o.environ.get('BUYUK'):W,H,DX,DY=1000,1250,260,20
else:W,H,DX,DY=720,900,120,20
G=cv2.GaussianBlur
def lab(b):return cv2.cvtColor((np.clip(b,0,255)/255).astype(np.float32),cv2.COLOR_BGR2LAB)
def bgr(l):return np.clip(cv2.cvtColor(l.astype(np.float32),cv2.COLOR_LAB2BGR),0,1)*255
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
yy,xx=np.mgrid[:H,:W].astype(np.float32)
def pol(p,yum=1.5):
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.round(np.float32(p)*16).astype(np.int32)],255,cv2.LINE_AA,4);return G(m,(0,0),yum).astype(np.float32)/255
def matla(k,tul=None,e0=1,ekle=(),siki=0):
    im,i,e,b=kes(k);h,w=im.shape[:2];e=e*e0;
    # çerçeve çizgisini sil
    c=np.zeros((h,w),np.uint8);c[545:551]=1;im=cv2.inpaint(im,c,3,cv2.INPAINT_TELEA)
    bh=b;b=b&((i>.2)|((e>.5)))
    if siki:
        i=i.copy()
        for p in ekle:
            qe=np.zeros((h,w),np.uint8);cv2.fillPoly(qe,[np.int32(p)],255,cv2.LINE_AA);i=np.maximum(i,cv2.GaussianBlur(qe,(0,0),1).astype(np.float32)/255)
        if siki==2:   # solan kırmızı fes
            La=lab(im.astype(np.float32));k_=((La[...,1]>17)&(La[...,0]>9)).astype(np.uint8);k_[int(h*.24):]=0
            k_=cv2.morphologyEx(cv2.morphologyEx(k_,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)),cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));n_,lk,sk,_=cv2.connectedComponentsWithStats(k_)
            if n_>1:
                j=1+sk[1:,4].argmax()
                if sk[j,4]>120:i=np.maximum(i,cv2.GaussianBlur(((lk==j)*255).astype(np.uint8),(0,0),1).astype(np.float32)/255)
        ek_=cv2.erode(cv2.dilate((i>.5).astype(np.uint8),np.ones((3,3),np.uint8),iterations=3),np.ones((1,1),np.uint8));b=b&(i>.6)
    f=np.maximum(i,b*1.);u=i.copy();u[:300]=np.maximum(i,e)[:300]
    sf=cv2.erode(((u>.93)|b).astype(np.uint8),np.ones((3,3),np.uint8),iterations=3);sb=cv2.dilate(((u>.06)|b).astype(np.uint8),np.ones((3,3),np.uint8),iterations=5)
    for p in ekle:
        qe=np.zeros((h,w),np.uint8);cv2.fillPoly(qe,[np.int32(p)],1);sf=np.maximum(sf,cv2.erode(qe,np.ones((3,3),np.uint8),iterations=2));sb=np.maximum(sb,cv2.dilate(qe,np.ones((3,3),np.uint8),iterations=4))
    t=np.full((h,w),.5);t[sf>0]=1;t[sb==0]=0
    if tul is not None:t[tul>0]=.5
    I=im[...,::-1]/255.;a=estimate_alpha_cf(I,t);F=estimate_foreground_ml(I,a)[...,::-1]*255
    a=np.clip((a-.12)/.83,0,1)
    ku=cv2.GaussianBlur(a.astype(np.float32),(0,0),.9);a=np.where(a>.97,np.maximum(ss(.2,.85,ku),0),ss(.22,.9,ku))
    q=(a>.3).astype(np.uint8);_,lb,st,_=cv2.connectedComponentsWithStats(q);a=a*(cv2.dilate((lb==1+st[1:,4].argmax()).astype(np.uint8),np.ones((5,5),np.uint8)))
    if siki:a=a*ss(.04,.55,cv2.GaussianBlur(i.astype(np.float32),(0,0),1.1))
    # yüz ve iç bölge pikseli pikseline asıl resim
    F=np.where((a>.985)[...,None],im,F);return im,F.astype(np.float32),a.astype(np.float32)
def tuval(x):
    o=np.zeros((H,W)+x.shape[2:],np.float32);o[DY:DY+x.shape[0],DX:DX+x.shape[1]]=x;return o
def netle(c,g=1.1,m=.55):return np.clip(c+(c-G(c,(0,0),g))*m,0,255)
def giysi(ad,s,ox,oy,yaka=False):
    c=koy(ad,s,ox,oy,W,H)
    if yaka:c=ust(c,koy(ad+'_o',s,ox,oy,W,H))
    a=c[...,3]/255;rgb=np.where(a[...,None]>.02,c[...,:3]/np.maximum(a,.02)[...,None],0);return netle(rgb),a
def orn(im,boxes):   # portreden renk örneği: L ort, L sapma, a, b
    v=np.concatenate([lab(im.astype(np.float32))[y0:y1,x0:x1].reshape(-1,3) for x0,y0,x1,y1 in boxes]);return v
def boya(L,w,hedef,oran=1.,Lm=None,kr=.6,Lt=None):
    """w ağırlıklı bölgeyi hedef (L,a,b)'ye taşır; ışık-gölge ve doku kalır"""
    t=w>.5
    if not t.any():return L
    m=np.median(L[t],0);C=np.hypot(L[...,1],L[...,2]);k=np.clip(C/max(np.median(C[t]),1),.4,1.6)**kr;l=L[...,0]
    n=np.stack([hedef[0]+(l-m[0])*oran,hedef[1]*k,hedef[2]*k],-1)
    d=np.clip(n[...,0]/max(hedef[0],1),0,1.15);n[...,1]*=np.minimum(1,d**.6);n[...,2]*=np.minimum(1,d**.6)
    n[...,0]=np.clip(n[...,0],2,97);return L*(1-w[...,None])+n*w[...,None]
def bir(alt,alta,F,a,maske,golge=.45,gk=9,gy=7):
    """portre parçasını giysinin üstüne koy, altına yumuşak değme gölgesi bırak"""
    f=tuval(F);aa=tuval(a)*maske
    sh=G(np.roll(aa,gy,0),(0,0),gk)*(1-aa)*golge;alt=alt*(1-sh[...,None])
    oa=aa+alta*(1-aa);c=(f*aa[...,None]+alt*(alta*(1-aa))[...,None])/np.maximum(oa,.004)[...,None];return c,oa
def yaz(k,c,a,ek=''):
    # altta yumuşak bitiş yok: kumaş tuvalin sonuna kadar iner
    o=np.dstack([np.clip(c,0,255),a*255]).round().astype(np.uint8);cv2.imwrite(f'cik/{k}{ek}.png',o)
    cv2.imwrite(f'cik/{k}{ek}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,92]);return o
