#!/usr/bin/env python3
"""Harita kaleleri: hisar, derbent, konak × 5 yöre. Küçük 3B modeller kurulur, taş/kiremit/ahşap dokusu, gölge ve mürekkep hattıyla resme basılır."""
import numpy as np,cv2,sys,json,base64
from scipy.ndimage import gaussian_filter as G
from boya import PX,hexc,rampa,kucult,golgele,gurultu,Tuval,tac,YES
SIN,COS=.56,.828;IS=np.array([-.62,.42,.66]);IS/=np.linalg.norm(IS)
TAS,CATI,AHSAP,YER,KAPI,KUBBE,SAZ,SIVA,KULE,UST=range(10)
YORE={ # taş, kiremit, ahşap, avlu, kubbe/külah, sıva
 'i':('#c0ae8c','#b4532f','#7d5835','#cdb283','#5f8f97','#eadcbb'),'k':('#aaa494','#a5432c','#75502f','#b9a57c','#a5432c','#e6d9ba'),'v':('#c6956c','#c0683c','#7d5835','#cdb283','#c0683c','#ecd9b0'),
 'o':('#94693f','#6b7f4c','#8a6139','#a9946a','#5f7f5b','#a67b4c'),'c':('#dcb47a','#c98f55','#8a6238','#e3c58f','#ead0a0','#e6c795')}
class Model:
    def __init__(s,y,t):s.T=[];s.y=y;s.r=np.random.default_rng(t)
    def u(s,a,b,c,m):s.T.append((np.array([a,b,c],float),m))
    def d(s,a,b,c,e,m):s.u(a,b,c,m);s.u(a,c,e,m)
    def prizma(s,P,z0,z1,m,ust=None):
        n=len(P)
        for i in range(n):
            a,b=P[i],P[(i+1)%n];s.d((*a,z0),(*b,z0),(*b,z1),(*a,z1),m)
        c=np.mean(P,0)
        for i in range(n):s.u((*c,z1),(*P[i],z1),(*P[(i+1)%n],z1),UST if ust is None else ust)
    def koni(s,x,y,r,z0,z1,m,n=18):
        for i in range(n):
            a,b=i*6.2832/n,(i+1)*6.2832/n;s.u((x+np.cos(a)*r,y+np.sin(a)*r,z0),(x+np.cos(b)*r,y+np.sin(b)*r,z0),(x,y,z1),m)
    def kubbe(s,x,y,r,z,m,bas=1.,n=16):
        for j in range(6):
            t0,t1=j*np.pi/12,(j+1)*np.pi/12
            for i in range(n):
                a,b=i*6.2832/n,(i+1)*6.2832/n;p=lambda t,a:(x+np.cos(a)*r*np.cos(t),y+np.sin(a)*r*np.cos(t),z+r*bas*np.sin(t));s.d(p(t0,a),p(t0,b),p(t1,b),p(t1,a),m)
    def sogan(s,x,y,r,z,m):
        pr=[(.7,0),(1.15,.35),(1.2,.75),(.8,1.25),(.3,1.75),(.05,2.4)]
        for (r0,z0),(r1,z1) in zip(pr,pr[1:]):
            for i in range(14):
                a,b=i*6.2832/14,(i+1)*6.2832/14;p=lambda q,a,h:(x+np.cos(a)*r*q,y+np.sin(a)*r*q,z+r*h);s.d(p(r0,a,z0),p(r0,b,z0),p(r1,b,z1),p(r1,a,z1),m)
    def daire(s,x,y,r,n=18):return [(x+np.cos(i*6.2832/n)*r,y+np.sin(i*6.2832/n)*r) for i in range(n)]
    def dik(s,x,y,w,h,a=0):
        c,q=np.cos(a),np.sin(a);return [(x+u*c-v*q,y+u*q+v*c) for u,v in((-w/2,-h/2),(w/2,-h/2),(w/2,h/2),(-w/2,h/2))]
    def mazgal(s,x,y,a,z,m,b=.034):s.prizma(s.dik(x,y,b,.026,a),z,z+.05,m,m)
    def kule(s,x,y,r,h,cat=True,m=TAS,z=0,yuk=2.1):
        s.prizma(s.daire(x,y,r),z,z+h,m);s.prizma(s.daire(x,y,r*1.16),z+h,z+h+.055,m)
        if s.y=='c':cat=False
        n=int(r*62)
        for i in range(n):
            a=i*6.2832/n;s.mazgal(x+np.cos(a)*r*1.08,y+np.sin(a)*r*1.08,a+1.5708,z+h+.055,m)
        if cat:s.koni(x,y,r*1.05 if s.y in 'i' else r*1.2,z+h+(.055 if s.y=='i' else .09),z+h+.09+r*yuk,KUBBE if s.y=='i' else CATI)
        for a in(.9,1.7,2.5):s.pencere(x+np.cos(a)*r,y+np.sin(a)*r,a,z+h*.62,.022,.07)
    def pencere(s,x,y,a,z,w,h):
        c,q=np.cos(a),np.sin(a);x+=c*.006;y+=q*.006;t=(-q,c);s.d((x-t[0]*w/2,y-t[1]*w/2,z),(x+t[0]*w/2,y+t[1]*w/2,z),(x+t[0]*w/2,y+t[1]*w/2,z+h),(x-t[0]*w/2,y-t[1]*w/2,z+h),KAPI)
    def kemer(s,x,y,a,w,h):
        c,q=np.cos(a),np.sin(a);x+=c*.008;y+=q*.008;t=np.array([-q,c]);P=[(-w/2,0),(w/2,0)]+[(np.cos(k)*w/2,h-w/2+np.sin(k)*w/2) for k in np.linspace(0,np.pi,9)]
        for i in range(1,len(P)-1):s.u(*[(x+t[0]*p[0],y+t[1]*p[0],p[1]) for p in(P[0],P[i],P[i+1])],KAPI)
    def sur(s,a,b,h,k=.07,m=TAS,kap=False):
        a,b=np.array(a),np.array(b);d=b-a;L=np.hypot(*d);d=d/L;an=np.arctan2(d[1],d[0]);c=(a+b)/2
        if s.y=='o':
            n=int(L/.045)
            for i in range(n+1):
                p=a+d*L*i/n;hh=h*s.r.uniform(.94,1.06);s.prizma(s.daire(*p,.024,7),0,hh,AHSAP);s.koni(*p,.024,hh,hh+.05,AHSAP,7)
            return
        s.prizma(s.dik(*c,L,k,an),0,h,m);n=int(L/.075);nr=np.array([-d[1],d[0]]);
        for i in range(n):
            p=a+d*L*(i+.5)/n
            for y in(1,-1):s.mazgal(*(p+nr*k*.38*y),an,h,m)
    def ev(s,x,y,w,d,h,a=0,cat=None,ch=None,m=SIVA,kirma=True,pen=2):
        P=s.dik(x,y,w,d,a);s.prizma(P,0,h,m);cat=CATI if cat is None else cat
        if s.y=='c' and cat==CATI:
            for i in range(4):
                p,q=np.array(P[i]),np.array(P[(i+1)%4]);c=(p+q)/2;e=q-p;s.prizma(s.dik(*c,np.hypot(*e)+.02,.02,np.arctan2(e[1],e[0])),h,h+.03,m)
        else:
            ch=ch or d*.52;Q=s.dik(x,y,w+.05,d+.05,a);c,q=np.cos(a),np.sin(a);o=(w-d*.75)/2 if kirma else w/2+.02;r0=(x-c*o,y-q*o,h+ch);r1=(x+c*o,y+q*o,h+ch);z=h-.012
            A,B,C,D=[(*p,z) for p in Q];s.d(A,B,r1,r0,cat);s.u(B,C,r1,cat if kirma else m);s.d(C,D,r0,r1,cat);s.u(D,A,r0,cat if kirma else m)
        for i in range(4):
            p,q=np.array(P[i]),np.array(P[(i+1)%4]);e=q-p;an=np.arctan2(-e[0],e[1])
            if np.sin(an)<.1:continue
            L=np.hypot(*e);n=max(1,int(L/.13))
            for k in range(n):
                v=p+e*(k+.5)/n;s.pencere(*v,an,h*.55,.028,.05)
            if L>.2 and pen:s.kemer(*(p+e*(.5+.5/n if n%2==0 else .5)),an,.055,.10)
def doku(im,W,m,n,p,r,renk):
    """yüzeye dünya konumuna göre taş, kiremit, tahta"""
    t=np.stack([-n[...,1],n[...,0]],-1);tl=np.hypot(t[...,0],t[...,1])+1e-6;u=(p[...,0]*t[...,0]+p[...,1]*t[...,1])/tl;z=p[...,2];f=np.zeros(m.shape)
    def tugla(sh,sw,k):
        s=np.floor(z/sh);uu=u/sw+(s%2)*.5;q=np.floor(uu);h=np.sin(q*127.1+s*311.7)*43758.5;h-=np.floor(h);cz=((z/sh%1<.16)|((uu%1)<.10));return (h-.5)*k-cz*.17
    f=np.where((m==TAS)|(m==KULE),tugla(.042,.075,.26),f);f=np.where(m==CATI,tugla(.026,.03,.22),f);f=np.where(m==KUBBE,(((np.arctan2(n[...,1],n[...,0])*5)%1)<.13)*-.12,f)
    f=np.where(m==AHSAP,((u/.028)%1<.18)*-.2+np.sin(np.floor(u/.028)*91.7)*.09,f);f=np.where(m==SAZ,np.sin(u*260+z*90)*.12,f);return f
def bas(M,w,h,taban,yaricap,SS=3,agac=True,tohum=1,yassi=1.):
    S=PX*SS;W=int(w*PX)*SS;H=int(h*PX)*SS;ox=W/2;oy=H*taban;V=np.array([t[0] for t in M.T]);mt=np.array([t[1] for t in M.T]);N=np.cross(V[:,1]-V[:,0],V[:,2]-V[:,0]);N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
    kam=np.array([0,COS,SIN]);N=np.where((N@kam)[:,None]<0,-N,N)
    r=np.random.default_rng(tohum)
    def tara(P,D,W,H,ek=None):
        zb=np.full((H,W),-1e9);ib=np.full((H,W),-1,int);bb=np.zeros((H,W,2))
        for i in range(len(P)):
            a,b,c=P[i];x0=max(0,int(min(a[0],b[0],c[0])));x1=min(W-1,int(max(a[0],b[0],c[0]))+1);y0=max(0,int(min(a[1],b[1],c[1])));y1=min(H-1,int(max(a[1],b[1],c[1]))+1);q=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
            if x1<x0 or y1<y0 or abs(q)<1e-9:continue
            X,Y=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5);u=((X-a[0])*(c[1]-a[1])-(c[0]-a[0])*(Y-a[1]))/q;v=((b[0]-a[0])*(Y-a[1])-(X-a[0])*(b[1]-a[1]))/q;z=D[i,0]+u*(D[i,1]-D[i,0])+v*(D[i,2]-D[i,0])
            d=(slice(y0,y1+1),slice(x0,x1+1));g=(u>=-1e-6)&(v>=-1e-6)&(u+v<=1+1e-6)&(z>zb[d]);zb[d]=np.where(g,z,zb[d]);ib[d]=np.where(g,i,ib[d]);bb[d]=np.where(g[...,None],np.stack([u,v],-1),bb[d])
        return zb,ib,bb
    P=np.stack([V[...,0]*S+ox,(V[...,1]*SIN-V[...,2]*COS)*S+oy],-1);D=V[...,1]*COS+V[...,2]*SIN;zb,ib,bb=tara(P,D,W,H)
    X,Y=np.meshgrid((np.arange(W)+.5-ox)/S,(np.arange(H)+.5-oy)/S/SIN);yer=np.stack([X,Y,np.zeros_like(X)],-1);var=ib>=0;I=np.where(var,ib,0)
    p=V[I,0]+bb[...,:1]*(V[I,1]-V[I,0])+bb[...,1:]*(V[I,2]-V[I,0]);p=np.where(var[...,None],p,yer);n=np.where(var[...,None],N[I],np.array([0,0,1.]));m=np.where(var,mt[I],YER)
    # gölge haritası
    e1=np.cross(IS,[0,0,1.]);e1/=np.linalg.norm(e1);e2=np.cross(IS,e1);Z=700;o=3.2;gp=np.stack([(V@e1/o+.5)*Z,(V@e2/o+.5)*Z],-1);gz,_,_=tara(gp,V@IS,Z,Z);gx=np.clip(((p@e1)/o+.5)*Z,0,Z-1).astype(int);gy=np.clip(((p@e2)/o+.5)*Z,0,Z-1).astype(int);golge=(gz[gy,gx]>(p@IS)+.022).astype(float);golge=G(golge,SS*.5)
    li=np.clip(n@IS,0,1);dp=np.where(var,zb,Y*COS);ao=np.clip((G(dp,S*.05)-dp)*2.6,0,1)*.42+np.clip(.10-p[...,2],0,.10)*1.6*(m!=YER)
    kg=gurultu(r,H,W,16,4)-.5;y=YORE[M.y];ren={TAS:y[0],CATI:y[1],AHSAP:y[2],YER:y[3],KAPI:'#2e2015',KUBBE:y[4],SAZ:'#d9b550',SIVA:y[5],KULE:y[0],UST:y[0]};c=np.zeros((H,W,3));f=doku(None,W,m,n,p,r,ren)
    t=.40+li*.72*(1-golge*.62)-golge*.10-ao+f+kg*.16
    for k,v in ren.items():
        b=hexc(v);rm=[(0,'#%02x%02x%02x'%tuple(int(q) for q in b*np.array([.20,.17,.20]))),(.38,'#%02x%02x%02x'%tuple(int(q) for q in b*np.array([.55,.50,.52]))),(.8,'#%02x%02x%02x'%tuple(int(q) for q in b)),(1.15,'#%02x%02x%02x'%tuple(int(min(255,q*1.16+16)) for q in b))];q=m==k;c[q]=rampa(np.where(k==YER,t*.95,t)/1.15,[(a/1.15,h_) for a,h_ in rm])[q]
    # avlu zemini: kenarı otla erir
    d=np.hypot(X/yaricap,Y/(yaricap*yassi));al=np.where(var,1.,np.clip((1.12+kg*.5-d)*7,0,1));ot=np.clip((d+kg*1.3-.80)*4,0,1)*(m==YER);c=c*(1-ot[...,None])+rampa(t*.62,[(0,'#27331a'),(.3,'#46592a'),(.55,'#6d8238'),(1,'#a9b75a')] if M.y!='c' else [(0,'#7a5430'),(.4,'#c0935a'),(1,'#f0d7a0')])*ot[...,None]
    al=np.maximum(al,golge*.45*np.clip((1.7-d)*2,0,1))
    dis=(~var)&(d>1.12+kg*.5);c=np.where((dis&(golge>.05))[...,None],hexc('#1c2412'),c)
    # mürekkep
    q=np.where(var,zb,Y*COS);ed=np.zeros((H,W))
    for ax in(0,1):
        ed=np.maximum(ed,(np.abs(q-np.roll(q,1,ax))>.045)*1.);nn=(n*np.roll(n,1,ax)).sum(-1);ed=np.maximum(ed,((nn<.80)|(m!=np.roll(m,1,ax)))*.72*(var|np.roll(var,1,ax)))
    ed=G(cv2.dilate(ed.astype(np.float32),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(SS,SS))),SS*.3);c=c*(1-ed[...,None]*.9)+hexc('#2a1d12')*ed[...,None]*.9
    im=kucult(np.clip(c,0,255),np.clip(np.maximum(al,ed*var),0,1),SS)
    return im
def cali_ekle(im,w,h,taban,L,tohum,col):
    """surların dibine çalı"""
    if col:return im
    T=Tuval(w,h,taban);r=np.random.default_rng(tohum)
    for x,y,R in L:tac(T,r,[(x-R*.7,y*SIN-R*.5,R*.62),(x+R*.7,y*SIN-R*.45,R*.6),(x,y*SIN-R*.85,R*.68)],YES[r.integers(0,5)],(x,y*SIN-R*.7),(R*1.3,R),.5)
    b=T.bitir(1.);b=b[:im.shape[0],:im.shape[1]];a=b[...,3:]/255;ia=im[...,3:]/255;o=a+ia*(1-a);return np.dstack([(b[...,:3]*a+im[...,:3]*ia*(1-a))/np.maximum(o,1e-4),o*255])
def hisar(y):
    M=Model(y,5);n=6;R=.86;P=[(np.cos(a)*R,np.sin(a)*R*.94) for a in np.radians([62,118,180,242,298,360])];h=.27
    for i in range(6):
        if i==0:continue
        M.sur(P[i],P[(i+1)%6],h)
    a,b=np.array(P[0]),np.array(P[1])
    # kapı burcu
    M.sur(P[0],(.15,a[1]),h);M.sur((-.15,a[1]),P[1],h);M.prizma(M.dik(0,a[1],.30,.16),0,.38,AHSAP if y=='o' else TAS);M.kemer(0,a[1]+.08,1.5708,.13,.22)
    if y=='o':M.ev(0,a[1],.36,.2,.38,0,CATI,.16,AHSAP,True,0)
    else:
        for x in(-.12,-.04,.04,.12):M.mazgal(x,a[1]+.066,0,.38,TAS);M.mazgal(x,a[1]-.066,0,.38,TAS)
    for i,p in enumerate(P):
        if y=='o':M.ev(*p,.2,.2,.44,.2,CATI,.24,AHSAP,True,0)
        else:M.kule(*p,.115 if i else .115,.42+(.08 if i in(3,4) else 0),cat=True)
    # iç kale
    if y=='o':M.ev(.05,-.18,.34,.30,.62,0,CATI,.34,AHSAP,True);M.ev(-.42,-.12,.17,.17,.36,0,CATI,.02,SIVA,True,0);M.sogan(-.42,-.12,.08,.40,KUBBE)
    else:
        M.prizma(M.dik(.06,-.22,.36,.32),0,.70,TAS);[M.mazgal(.06+q*.075-.15,-.22+s*.145,0,.70,TAS) for q in range(5) for s in(1,-1)];[M.mazgal(.06+s*.165,-.22+q*.075-.11,1.5708,.70,TAS) for q in range(4) for s in(1,-1)]
        for x in(-.05,.06,.17):M.pencere(x,-.06,1.5708,.42,.03,.09)
        if y in'kv':M.ev(.06,-.22,.27,.23,.72,0,CATI,.24,TAS,True,0)
        if y=='i':M.prizma(M.dik(-.44,-.02,.24,.24),0,.17,SIVA);M.kubbe(-.44,-.02,.115,.17,KUBBE);M.prizma(M.daire(-.60,.10,.026,10),0,.50,SIVA);M.koni(-.60,.10,.034,.50,.64,KUBBE,10);M.kemer(-.44,.10,1.5708,.06,.11)
        if y=='c':M.prizma(M.dik(-.44,-.02,.24,.24),0,.17,SIVA);M.kubbe(-.44,-.02,.11,.17,KUBBE)
        if y in'kv':M.ev(-.44,-.05,.30,.19,.18,.25)
    M.ev(.46,.10,.30,.19,.17,-.3);M.ev(-.24,.36,.27,.17,.15,.12);M.ev(.24,.42,.20,.15,.14,-.1)
    return cali_ekle(bas(M,2.35,1.95,.62,1.02,yassi=.92),2.35,1.95,.62,[(-.98,.38,.10),(.98,.42,.11),(.62,.98,.09),(-.60,.99,.08)],9,y=='c'),2.35,1.95,.62,(1.05,.42,.10)
def derbent(y):
    M=Model(y,6);R=.40;P=[(-R,-R*.8),(R,-R*.8),(R,R*.9),(-R,R*.9)]
    for i in(0,1,3):M.sur(P[i],P[(i+1)%4],.22,.06)
    M.sur((R,R*.9),(.13,R*.9),.22,.06);M.sur((-.13,R*.9),(-R,R*.9),.22,.06);M.prizma(M.dik(0,R*.9,.27,.13),0,.31,AHSAP if y=='o' else TAS);M.kemer(0,R*.9+.065,1.5708,.12,.21)
    if y=='o':
        M.ev(-.05,-.10,.30,.30,.86,0,CATI,.40,AHSAP,True,0);M.ev(-.05,-.10,.38,.38,.60,0,CATI,.05,AHSAP,True,0);[M.pencere(x,.05,1.5708,.66,.03,.08) for x in(-.12,.02)]
    else:M.kule(-.06,-.10,.19,.86,True,yuk=1.7);[M.kule(*p,.08,.33,True) for p in P]
    M.ev(.24,.10,.19,.16,.15,-.2);M.koni(-.27,.20,.07,0,.12,SAZ,12)
    return cali_ekle(bas(M,1.5,1.75,.74,.62,yassi=.95),1.5,1.75,.74,[(-.62,.30,.09),(.60,.36,.10),(.56,-.30,.08)],8,y=='c'),1.5,1.75,.74,(.66,.27,.09)
def konak(y):
    M=Model(y,7);A,B=.80,.52;P=[(-A,-B),(A,-B),(A,B),(-A,B)];h=.13;dv=TAS
    for i in(0,1,3):M.sur(P[i],P[(i+1)%4],h,.05,dv)
    M.sur((A,B),(-.08,B),h,.05);M.sur((-.38,B),(-A,B),h,.05)
    for x in(-.38,-.08):M.prizma(M.dik(x,B,.08,.08),0,.22,AHSAP if y=='o' else TAS);M.koni(x,B,.07,.22,.30,CATI,4)
    ah=AHSAP if y=='o' else SIVA
    M.ev(-.30,-.20,.52,.34,.24,0,CATI,.03,TAS if y!='o' else AHSAP);M.T=M.T;P2=M.dik(-.30,-.20,.60,.42);M.prizma(P2,.24,.44,ah);k=len(M.T)
    M2=Model(y,3);M2.ev(-.30,-.20,.60,.42,.44,0,CATI,.24,ah,True,0);M.T+=M2.T;[M.pencere(-.30+x,.01,1.5708,.31,.035,.075) for x in(-.22,-.11,0,.11,.22)]
    M.ev(.46,-.14,.24,.62,.17,0,CATI if y in'iv' else SAZ if y!='o' else AHSAP,.15,AHSAP if y!='c' else SIVA,False,0);[M.kemer(.34,q,3.14,.08,.12) for q in(-.3,-.1,.1)];[M.kemer(.46+q,.17,1.5708,.09,.13) for q in(0,)]
    if y=='o':M.ev(-.70,-.42,.14,.14,.52,0,CATI,.2,AHSAP,True,0)
    else:M.kule(-.72,-.44,.085,.46)
    M.koni(.20,.30,.09,0,.16,SAZ,12);M.koni(.36,.36,.075,0,.13,SAZ,12)
    for x in np.linspace(.08,.66,7):M.prizma(M.dik(x,.18 if x>.3 else .16,.016,.016),0,.08,AHSAP)
    return cali_ekle(bas(M,2.15,1.5,.64,.95,yassi=.72),2.15,1.5,.64,[(-.92,.30,.10),(.94,.22,.11),(.86,-.42,.10)],7,y=='c'),2.15,1.5,.64,(.95,.33,.08)
def yapi(y,tur,i=0):
    """köy yapıları: haritada küçük, savaş alanında büyük basılır"""
    M=Model(y,20+i);wd,hd,tb=1.5,1.45,.72;yr=.56
    if tur=='ev':
        a=[.30,-.32,.18][i];w,d,h=[(.70,.46,.27),(.60,.46,.40),(.82,.44,.25)][i];M.ev(0,0,w,d,h,a,CATI,.26 if y!='o' else .34,AHSAP if y=='o' else SIVA,i!=1)
        if y!='c':M.prizma(M.dik(-.12,-.06,.07,.07,a),0,h+.30,TAS if y!='o' else TAS)
        if i==2:M.ev(.40,.20,.26,.24,.17,a,AHSAP if y!='c' else CATI,.10,AHSAP if y!='c' else SIVA,False,0)
        if i==0:M.koni(-.46,.24,.07,0,.12,SAZ,10)
    elif tur=='cami':
        M.prizma(M.dik(0,-.05,.62,.56),0,.30,TAS);M.prizma(M.daire(0,-.05,.25,16),.30,.38,TAS);M.kubbe(0,-.05,.25,.38,KUBBE,1.05);M.koni(0,-.05,.012,.62,.76,SAZ,6)
        for x in(-.20,0,.20):M.kubbe(x,.30,.10,.20,KUBBE,.9);M.kemer(x,.385,1.5708,.12,.17)
        M.prizma(M.dik(0,.30,.60,.17),0,.20,SIVA);M.prizma(M.daire(.42,.14,.045,12),0,.86,SIVA);M.prizma(M.daire(.42,.14,.072,12),.60,.65,SIVA);M.koni(.42,.14,.058,.86,1.08,KUBBE,12);hd,tb=1.75,.78
    elif tur=='mescit':
        M.prizma(M.dik(0,0,.66,.52),0,.28,SIVA);[M.kemer(x,.26,1.5708,.12,.19) for x in(-.2,0,.2)];M.kubbe(-.08,-.03,.20,.28,KUBBE,1.05);M.prizma(M.dik(.38,-.10,.15,.15),0,.74,SIVA);M.prizma(M.dik(.38,-.10,.19,.19),.60,.64,SIVA);M.kubbe(.38,-.10,.07,.74,KUBBE,1.1);hd,tb=1.6,.76
    elif tur=='kilise':
        M.ev(.12,-.02,.66,.40,.34,.22,CATI,.30,SIVA,False);M.prizma(M.dik(-.32,.06,.24,.24,.22),0,.72,TAS);M.kemer(-.29,.18,1.79,.09,.17);[M.pencere(-.32+np.cos(q)*.12,.06+np.sin(q)*.12,q,.52,.05,.11) for q in(1.79,.22)]
        P=M.dik(-.32,.06,.27,.27,.22);[M.u((*P[k],.72),(*P[(k+1)%4],.72),(-.32,.06,1.18),CATI) for k in range(4)];hd,tb=1.75,.80
    elif tur=='kiliseo':
        M.prizma(M.dik(0,0,.60,.50,.2),0,.40,SIVA);M.kemer(-.05,.245,1.77,.12,.20)
        for x,yy,z,r in((-.20,-.14,.42,.075),(.20,-.08,.42,.075),(-.22,.12,.42,.075),(.18,.18,.42,.075),(0,.02,.62,.12)):M.prizma(M.daire(x,yy,r*.75,12),.36,z+.06,SIVA);M.sogan(x,yy,r,z+.06,KUBBE if r<.1 else SAZ)
        hd,tb=1.75,.78
    elif tur=='degirmen':
        n=14
        for k in range(n):
            a,b=k*6.2832/n,(k+1)*6.2832/n;M.d((np.cos(a)*.24,np.sin(a)*.24,0),(np.cos(b)*.24,np.sin(b)*.24,0),(np.cos(b)*.16,np.sin(b)*.16,.62),(np.cos(a)*.16,np.sin(a)*.16,.62),SIVA)
        M.koni(0,0,.20,.62,.86,AHSAP);M.kemer(0,.225,1.5708,.12,.2)
        for k in range(4):
            a=.45+k*1.5708;c,q=np.cos(a),np.sin(a);f=lambda u,v:(u*c-v*q,.24,.68+u*q+v*c);M.d(f(0,-.012),f(.52,-.012),f(.52,.012),f(0,.012),KAPI);M.d(f(.13,.015),f(.51,.015),f(.51,.135),f(.13,.135),SIVA)
        hd,tb=1.75,.76;yr=.40
    return bas(M,wd,hd,tb,yr,tohum=i+3),wd,hd,tb,(.60,.24,.08)
if __name__=='__main__':
    from PIL import Image
    K={}
    for y,tr in(('i','k'),('o','a'),('k','b'),('c','c')):
        for i in range(3):
            im,w,h,t,g=yapi(y,'ev',i);q=.5;K['ev'+tr+str(i)]=(golgele(im,t,g[0],g[1],g[2],.38).clip(0,255).astype(np.uint8),w*q,h*q,t)
    for ad,y in(('cami','i'),('mescit','c'),('kilise','k'),('kiliseo','o'),('degirmen','i')):
        im,w,h,t,g=yapi(y,ad);q=.68;K[ad]=(golgele(im,t,g[0],g[1],g[2],.38).clip(0,255).astype(np.uint8),w*q,h*q,t)
    for ad,f in(('hisar',hisar),('derbent',derbent),('konak',konak)):
        for y in 'ikvoc':
            im,w,h,t,g=f(y);K[ad+'_'+y]=(golgele(im,t,g[0],g[1],g[2],.38).clip(0,255).astype(np.uint8),w,h,t);print(ad+y,end=' ',flush=True)
    EN=1500;x=y=2;sat=0;yer={}
    for ad,(im,w,h,t) in K.items():
        H,W=im.shape[:2]
        if x+W+2>EN:x=2;y+=sat+4;sat=0
        yer[ad]=[x,y,W,H,w,h,t];x+=W+4;sat=max(sat,H)
    A=np.zeros((y+sat+2,EN,4),np.uint8)
    for ad,(X,Y,W,H,*_) in yer.items():A[Y:Y+H,X:X+W]=K[ad][0]
    im=Image.fromarray(A);im.save('kaleler.webp',quality=88,method=6,alpha_quality=92);b=open('kaleler.webp','rb').read();print('\n',A.shape,len(b)//1024,'KB')
    open('../site/js/kaleler.js','w').write('/* Harita kaleleri: hisar, derbent, konak × i Osmanlı-Safevi, k Batı, v İtalya, o Rus, c çöl. Üreten: kaynak/gorsel/kale.py */\nwindow.KALELER={kare:'+json.dumps(yer,separators=(',',':'))+",\nresim:'data:image/webp;base64,"+base64.b64encode(b).decode()+"'};\n")
    z=Image.new('RGB',im.size,(104,132,62));z.paste(im,(0,0),im);z.save('/home/claude/pg/a.jpg',quality=92)
