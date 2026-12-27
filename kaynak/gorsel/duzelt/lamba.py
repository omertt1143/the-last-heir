"""Döneme uymayan iki lamba (27 Aralık): ev_fra'daki abajur mumlu şamdan, kumar odasındaki gaz lambası açık alevli yağ kandili oldu.
Bir kez çalıştırıldı; kumar odası Ömer'in büyük çiziminden üretilir: python3 lamba.py <kumar çizimi.jpg>"""
import sys,os
import numpy as np,cv2
from PIL import Image
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
rng=np.random.default_rng(4)
def poly(a,P,renk,kalin=0,al=1.):
    P=np.array(P,'f4');m=np.zeros(a.shape[:2],'f4');q=np.round(P*16).astype(int)
    if kalin:cv2.polylines(m,[q],True,1,kalin,cv2.LINE_AA,4)
    else:cv2.fillPoly(m,[q],1,cv2.LINE_AA,4)
    m=m[...,None]*al;a[:]=a*(1-m)+np.array(renk,'f4')*m
def egri(P,n=40):# kapalı Catmull-Rom
    P=np.array(P,'f4');o=[];N=len(P)
    for i in range(N):
        p0,p1,p2,p3=P[i-1],P[i],P[(i+1)%N],P[(i+2)%N]
        for t in np.linspace(0,1,n,endpoint=False):o.append(.5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t**3))
    return o
# ---- 1) Fransız evi: 5 kat büyütülmüş parçada
def fra():
    f=K+'/docs/kart/yer/ev_fra.jpg';A=np.asarray(Image.open(f).convert('RGB')).copy();x0,y0,x1,y1=500,180,700,440;s=5
    a=cv2.resize(A[y0:y1,x0:x1],None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC).astype('f4');o=a.copy()
    m=np.zeros(a.shape[:2],'f4');cv2.fillPoly(m,[np.array([(228,812),(400,812),(428,992),(200,992)])],1);cv2.rectangle(m,(285,985),(345,1022),1,-1);m=cv2.GaussianBlur(m,(0,0),5)[...,None]
    y=np.roll(o,(205,0),(0,1));a=a*(1-m)+y*m
    # mum
    poly(a,[(298,890),(328,890),(330,1030),(296,1030)],(226,208,168));poly(a,[(298,890),(306,890),(305,1030),(296,1030)],(246,232,200),al=.8);poly(a,[(320,890),(328,890),(330,1030),(319,1030)],(168,140,98),al=.8)
    poly(a,egri([(298,891),(313,885),(328,891),(313,897)]),(248,238,212));poly(a,[(311,866),(315,866),(316,891),(311,891)],(52,38,28))
    # tabla
    poly(a,egri([(280,1030),(313,1021),(346,1030),(338,1044),(313,1049),(288,1044)]),(150,132,108));poly(a,egri([(284,1030),(313,1024),(342,1030),(313,1036)]),(206,190,160))
    p=cv2.resize(a.clip(0,255).astype('u1'),(x1-x0,y1-y0),interpolation=cv2.INTER_AREA);w=np.zeros(p.shape[:2],'f4');w[158:212,36:92]=1;w=cv2.GaussianBlur(w,(0,0),2)[...,None]
    A[y0:y1,x0:x1]=(A[y0:y1,x0:x1]*(1-w)+p*w).round().astype('u1')
    for d in('docs','www'):Image.fromarray(A).save(d and f'{K}/{d}/kart/yer/ev_fra.jpg',quality=88,optimize=True,progressive=True)
    return A[y0:y1,x0:x1]
# ---- 2) kumar odası: 3 kat büyütülmüş parçada
def kumar(yol):
    A=np.asarray(Image.open(yol).convert('RGB')).copy();x0,y0,x1,y1=560,560,900,960;s=3
    a=cv2.resize(A[y0:y1,x0:x1],None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC).astype('f4');o=a.copy();eg=.13
    Y=[328,462,470,560,640,770,858];Lx=[486,486,462,458,428,408,430];Rx=[552,552,584,590,618,638,616]
    b=cv2.GaussianBlur(o,(0,0),2.5)
    for y in range(328,858):
        L,R=int(np.interp(y,Y,Lx)),int(np.interp(y,Y,Rx));xs=np.arange(L,R+1);t=((xs-L)/(R-L))[:,None]
        yl=np.clip(y+eg*(xs-L),0,a.shape[0]-1).astype(int);yr=np.clip(y-eg*(R-xs),0,a.shape[0]-1).astype(int);a[y,L:R+1]=b[yl,L]*(1-t)+b[yr,R]*t
    # fitil düğmesi silinir
    for y in range(848,934):
        t=np.linspace(0,1,44)[:,None];a[y,594:638]=np.where((np.arange(594,638)[:,None]>596+max(0,(y-905)*1.2)) ,b[y-0 if y<900 else 899,592+0]*0+b[min(y,896),650]*1.0,a[y,594:638]) if y<922 else a[y,594:638]
    a[328:858,400:645]+=cv2.GaussianBlur(rng.normal(0,9,(530,245)).astype('f4'),(0,0),1.6)[...,None]*1.3*(np.abs(a[328:858,400:645]-o[328:858,400:645]).max(-1)>1)[...,None]
    # alevin ışığı
    yy,xx=np.mgrid[:a.shape[0],:a.shape[1]];g=np.exp(-(((xx-523)/150.)**2+((yy-735)/165.)**2))[...,None];mm=np.zeros(a.shape[:2],'f4');cv2.ellipse(mm,(523,735),(170,190),0,0,360,1,-1);mm=cv2.GaussianBlur(mm,(0,0),30)[...,None]
    a=a+(np.array([255,214,120.])-a)*g*.62*mm
    # öndeki gaga ve gövde çizimden geri gelir
    m=np.zeros(a.shape[:2],'f4');cv2.fillPoly(m,[np.array([(470,850),(476,826),(486,824),(500,842),(512,812),(520,803),(533,808),(545,842),(556,824),(566,826),(576,850),(594,856),(594,884),(572,920),(470,920),(448,884),(448,856)])],1);m=cv2.GaussianBlur(m,(0,0),1.2)[...,None];a=a*(1-m)+o*m
    # açık alev
    D=egri([(522,618),(541,690),(553,752),(546,800),(523,818),(499,800),(492,752),(506,690)]);poly(a,D,(255,168,62));poly(a,D,(120,62,20),4,.75)
    poly(a,egri([(523,668),(537,730),(541,772),(523,808),(505,772),(511,730)]),(255,216,104));poly(a,egri([(523,722),(532,764),(523,802),(514,764)]),(255,250,216))
    p=cv2.resize(a.clip(0,255).astype('u1'),(x1-x0,y1-y0),interpolation=cv2.INTER_AREA);A[y0:y1,x0:x1]=p
    i=Image.fromarray(A).resize((900,1600),Image.LANCZOS)
    for d in('docs','www'):i.save(f'{K}/{d}/kart/arka/kumar_gece.jpg',quality=80,optimize=True,progressive=True)
    return p
a=fra();b=kumar(sys.argv[1]);h=1200
Image.fromarray(np.hstack([cv2.resize(a,(int(h*a.shape[1]/a.shape[0]),h),interpolation=cv2.INTER_CUBIC),cv2.resize(b,(int(h*b.shape[1]/b.shape[0]),h),interpolation=cv2.INTER_CUBIC)])).save('/tmp/lamba.png')
