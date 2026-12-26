#!/usr/bin/env python3
"""Harita ağaçları ve dağları: ışığı hesaplanan boyalı görseller. Çıktı: agac_dag.webp + kareler (js/agac_dag.js)."""
import numpy as np,cv2,json,base64,sys
from scipy.interpolate import LinearNDInterpolator
from scipy.ndimage import gaussian_filter as G
PX=112
hexc=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],float)
def gurultu(r,h,w,f,ok=4):
    o=np.zeros((h,w));a=1;t=0
    for k in range(ok):
        n=max(2,int(f*2**k));g=r.random((n+3,int(n*w/h)+3)).astype(np.float32);o+=a*cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC);t+=a;a*=.5
    return o/t
def rampa(t,duraklar):
    t=np.clip(t,0,1)[...,None];x=[d[0] for d in duraklar];c=np.array([hexc(d[1]) for d in duraklar]);return np.stack([np.interp(t[...,0],x,c[:,k]) for k in range(3)],-1)
KAYA=[(0,'#3b332c'),(.2,'#5c5043'),(.42,'#8a7b64'),(.64,'#b3a487'),(.84,'#d6c9a8'),(1,'#efe5c8')]
KIZIL=[(0,'#5c3820'),(.25,'#8c5a34'),(.5,'#b98350'),(.72,'#d29c62'),(.9,'#ebc48a'),(1,'#f6dcaa')]
OT=[(0,'#27331a'),(.3,'#46592a'),(.55,'#6d8238'),(.8,'#93a54d'),(1,'#b4c069')]
KUM=[(0,'#7a5430'),(.3,'#a87a45'),(.6,'#d2a566'),(.85,'#eccb8d'),(1,'#f8e3b2')]
def arazi(tohum,w,h,zirve,ramp,kar=None,ot=.35,yuv=0,taban=.9,damar=1.,SS=3):
    """w,h: birim · zirve: [(x,y,yükseklik,yarıçap)] birim; orta-alt nokta (0,0)"""
    r=np.random.default_rng(tohum);S=PX*SS;W=int(w*PX)*SS;H=int(h*PX)*SS;gy=int(1.7*S);y0=-.85*S    # yer: arkaya 1.05 birim, öne .45
    X,Y=np.meshgrid((np.arange(W)-W/2)/S,(np.arange(gy)+y0)/S)
    n1=gurultu(r,gy,W,5,3)-.5;n2=gurultu(r,gy,W,11,4)-.5;Xw=X+n1*.16;Yw=Y+n2*.13
    def govde(X,Y,duz=False):
        h0=np.zeros_like(X)
        for i,(px,py,ph,pr) in enumerate(zirve):
            dx=X-px;dy=(Y-py)*(1.25 if yuv else 1.75);d=np.hypot(dx,dy)/pr;a=np.arctan2(dy,dx);u=np.clip(1-d,0,1)
            if yuv:hh=ph*((u*u*(3-2*u))**.9 if yuv==1 else np.clip(u*2.1,0,1)**.55)
            else:
                k=4+i%3;s=np.abs(np.sin(a*k/2+i*1.7+np.sin(d*5+i)*.35));hh=ph*(u**1.18)*(1-.44*damar*(1-s)*np.clip(d*2.6,0,1)*(1-d*.35))
            h0=np.maximum(h0,hh)
        return h0
    hs=govde(Xw,Yw)
    if yuv==1:hgt=hs+n2*.05*np.clip(hs*4,0,1)
    else:   # kaya yüzleri: seyrek noktalar arasında düz yüzey
        m=620 if not yuv else 900;p=np.stack([r.uniform(X.min()-.1,X.max()+.1,m),r.uniform(Y.min()-.1,Y.max()+.1,m)],1);pz=govde(p[:,0],p[:,1])*(1+r.uniform(-.10,.10,m))
        f=LinearNDInterpolator(p,pz,fill_value=0)(X+n2*.02,Y+n1*.02);hgt=(.8*f+.2*hs if not yuv else f)+(gurultu(r,gy,W,34,3)-.5)*(.05 if yuv else .022)*np.clip(hs*5,0,1)
    hgt=np.maximum(hgt,0);hb=G(hgt,SS*.7)
    dy,dx=np.gradient(hb*S);nz=1/np.sqrt(1+dx*dx+dy*dy);nx=-dx*nz;ny=-dy*nz
    L=np.array([-.60,.34,.52]) if yuv else np.array([-.80,.16,.40]);L/=np.linalg.norm(L);li=np.clip(nx*L[0]+ny*L[1]+nz*L[2],0,1)
    ao=np.clip((G(hgt,S*.05)-hgt)*9,0,1)*.55+np.clip((G(hgt,S*.14)-hgt)*3,0,1)*.35
    kg=gurultu(r,gy,W,26,4)-.5;t=(li*1.0+.07 if yuv else li*1.12+.03)-ao*.6+kg*(.2 if yuv else .15)
    t+=.10*np.sin((hgt*26+n1*9))*np.clip(1-nz,0,1)*(0 if yuv else 1.2)      # kaya katmanları
    t=t-(.16 if yuv==2 else 0);c=rampa(t,ramp);mx=hgt.max()
    if ot:
        o=np.clip((ot-hgt/mx+n2*.9)*4,0,1)*np.clip((nz-.30)*3.2,0,1);c=c*(1-o[...,None])+rampa(li*.92-ao*.5+kg*.45,OT if ramp is not KIZIL else KUM)*o[...,None]
    if kar is not None:
        s=np.clip((hgt/mx-kar+n2*.55+(nz-.42)*.55)*11,0,1);kc=rampa(li*1.15-ao*.35+kg*.05,[(0,'#8d9fb4'),(.3,'#b9c7d4'),(.55,'#e8edee'),(1,'#fffdf6')]);c=c*(1-s[...,None])+kc*s[...,None]
    # eğik bakış
    sy=(Y*S*.52-hgt*S*.98+(taban*H)).astype(int);IY=np.full((H,W),-1,int);en=np.full(W,H);cx=np.arange(W)
    for j in range(gy-1,-1,-1):
        v=sy[j];m=(v<en)&(v>=0);IY[v[m],cx[m]]=j;en=np.where(v<en,v,en)
    dol=IY.copy()
    for i in range(1,H):b=dol[i]<0;dol[i][b]=dol[i-1][b]
    ic=dol>=0;J=np.where(ic,dol,0);CX=np.broadcast_to(cx,(H,W));im=c[J,CX];hh=hgt[J,CX]*ic
    # görünürlük: dağın kendisi; dibinde otla erir
    al=np.clip((hh-.012+(n2[J,CX])*.05)*22,0,1)*ic
    # mürekkep: arkada kalan sırtlar ve dış kenar
    q=np.where(ic,J,-S).astype(np.float32);ayr=np.maximum(np.abs(q-np.roll(q,1,0)),np.abs(q-np.roll(q,1,1)));mur=(ayr>S*(.10 if not yuv else .2)).astype(np.float32)
    N=np.stack([nx,ny,nz],-1)[J,CX];N=np.stack([G(N[...,k],SS*.55) for k in range(3)],-1);kir=np.sqrt(sum((np.roll(N,1,a)-np.roll(N,-1,a))**2 for a in(0,1)).sum(-1))
    kir=np.clip((kir-{0:.26,1:9,2:.30}[yuv])*1.7,0,1)*np.clip(hh*7,0,1)*.7
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(SS+2,SS+2));mur=G(cv2.dilate(mur,k),SS*.35)
    M=np.clip(mur*.95+kir,0,1)[...,None]*np.clip(hh*9,0,1)[...,None];im=im*(1-M)+hexc('#2a1f18')*M
    return kucult(im,al,SS,golge=(w*.40,.13,.05))
def kucult(im,al,SS,golge=None,g=None):
    H,W=al.shape;p=np.dstack([im*al[...,None],al*255]).astype(np.float32);p=cv2.resize(p,(W//SS,H//SS),interpolation=cv2.INTER_AREA);a=p[...,3:]/255;c=p[...,:3]/np.maximum(a,1e-4)
    return np.dstack([np.clip(c,0,255),np.clip(a*255,0,255)])
# ---------- ağaçlar: cv2 ile 4 kat büyük çizilir ----------
class Tuval:
    def __init__(s,w,h,taban,SS=4):s.SS=SS;s.S=PX*SS;s.W=int(np.ceil(w*PX))*SS;s.H=int(np.ceil(h*PX))*SS;s.c=np.zeros((s.H,s.W,3),np.float32);s.a=np.zeros((s.H,s.W),np.float32);s.ox=s.W/2;s.oy=s.H*taban
    def P(s,p):return np.round((np.asarray(p,float)*s.S+[s.ox,s.oy])*16).astype(np.int32)
    def _bas(s,m,ren,al=1):
        x0,y0,x1,y1=m[1];k=m[0]*al;d=(slice(y0,y1),slice(x0,x1));s.c[d]=s.c[d]*(1-k[...,None])+np.asarray(ren,np.float32)*k[...,None];s.a[d]=np.maximum(s.a[d],k) if al==1 else s.a[d]+k*(1-s.a[d])
    def _kut(s,q,pay):
        x0,y0=q.min(0)//16-pay;x1,y1=q.max(0)//16+pay;return max(0,x0),max(0,y0),min(s.W,x1),min(s.H,y1)
    def cok(s,p,ren,al=1):
        q=s.P(p);k=s._kut(q,3)
        if k[2]<=k[0] or k[3]<=k[1]:return
        m=np.zeros((k[3]-k[1],k[2]-k[0]),np.uint8);cv2.fillPoly(m,[q-np.array([k[0],k[1]])*16],255,cv2.LINE_AA,4);s._bas((m/255.,k),ren,al)
    def ciz(s,p,ren,kal,al=1,kapali=False):
        q=s.P(p);kl=max(1,int(round(kal*s.SS)));k=s._kut(q,kl+3)
        if k[2]<=k[0] or k[3]<=k[1]:return
        m=np.zeros((k[3]-k[1],k[2]-k[0]),np.uint8);cv2.polylines(m,[q-np.array([k[0],k[1]])*16],kapali,255,kl,cv2.LINE_AA,4);s._bas((m/255.,k),ren,al)
    def bitir(s,kontur=1.5,ren='#1f1a10'):
        """bütün biçimin çevresine mürekkep"""
        k=int(kontur*s.SS)*2+1;d=cv2.GaussianBlur(cv2.dilate(s.a,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k))),(0,0),s.SS*.3);a=np.maximum(d,s.a);c=s.c*s.a[...,None]+hexc(ren)*(1-s.a[...,None]);
        return kucult(c,np.clip(a,0,1),s.SS)
def yaprak_kume(r,x,y,R,ez=.86,n=None):
    """kenarı yaprak yaprak kabaran küme"""
    n=n or r.integers(7,10);a0=r.random()*6.28;p=[]
    for i in range(n):
        a=a0+i*6.283/n;for_=np.linspace(-.5,.5,7)
        for u in for_:
            b=a+u*6.283/n;rr=R*(.86+.20*np.cos(u*np.pi)**.8);p.append((x+np.cos(b)*rr,y+np.sin(b)*rr*ez))
    return np.array(p)
def tac(T,r,kumeler,ramp,mer,yar,bmp=1.):
    """kumeler: (x,y,R) arkadan öne. Renk, kümenin tacın neresinde olduğuna göre ışık alır."""
    mu=hexc('#1e2612')
    for x,y,R in kumeler:
        u=(x-mer[0])/yar[0];v=(y-mer[1])/yar[1];t=.50-u*.17-v*.33+r.uniform(-.05,.05);p=yaprak_kume(r,x,y,R)
        T.ciz(p,mu,1.0,.9,True);T.cok(p,rampa(np.array(t-.10),ramp))
        T.cok(yaprak_kume(r,x-R*.13,y-R*.17,R*.76),rampa(np.array(t+.05),ramp));T.cok(yaprak_kume(r,x-R*.24,y-R*.32,R*.47),rampa(np.array(t+.20),ramp))
        for _ in range(int(26*bmp)):   # yaprak vuruşları
            a=r.random()*6.283;d=np.sqrt(r.random())*.88;qx=x+np.cos(a)*R*d;qy=y+np.sin(a)*R*.86*d;w=(-(qx-x)*.5-(qy-y))/R;b=R*r.uniform(.10,.19);e=np.linspace(3.5,5.9,5)
            T.ciz(np.stack([qx+np.cos(e)*b,qy+np.sin(e)*b*.8],1),rampa(np.array(t+w*.30+(.17 if w>-.1 else -.22)),ramp),.8,.75)
def kume_diz(r,cx,cy,rx,ry,R,n):
    """tacı dolduran kümeler: önce kenar, sonra orta (öndeki en son)"""
    L=[];a00=r.random()*6.28
    for k,(o,m) in enumerate([(1.,n),(.62,int(n*.62)),(.25,max(2,int(n*.28)))]):
        a0=r.random()*6.28
        for i in range(m):
            a=a0+i*6.283/m+r.uniform(-.12,.12);b=r.uniform(.72,1.34);e=1+.13*np.sin(a*3+a00)+r.uniform(-.06,.08);L.append((k,cx+np.cos(a)*(rx-R*.8)*o*e,cy+np.sin(a)*(ry-R*.75)*o*e,R*b*(1+.06*k)))
    L.sort(key=lambda q:(q[0],q[2]));return [q[1:] for q in L]
def govde(T,r,w,h,ren=('#3a2818','#6e4e30','#94704a'),egri=0,dal=0):
    P=[(-w*1.7,.012),(-w*.9,-h*.18),(-w*.72+egri*.5,-h*.6),(-w*.6+egri,-h),(w*.6+egri,-h),(w*.72+egri*.5,-h*.6),(w*.95,-h*.18),(w*1.8,.012),(w*.4,-.004)];T.ciz(P,hexc('#1f150c'),2.2,1,True);T.cok(P,hexc(ren[1]))
    T.cok([(w*.1,0),(w*.15+egri,-h),(w*.6+egri,-h),(w*.72+egri*.5,-h*.6),(w*.95,-h*.18),(w*1.8,.012)],hexc(ren[0]),.75)
    for _ in range(7):
        x=r.uniform(-.7,.1)*w;y=-r.uniform(.1,.85)*h;T.ciz([(x,y),(x+w*.1,y-h*.16)],hexc(ren[2] if r.random()<.6 else ren[0]),1,.8)
YES=[[(0,'#1f2f14'),(.28,'#3a5320'),(.52,'#5f7d2f'),(.76,'#8da745'),(1,'#b9cb6c')],[(0,'#1a2f17'),(.28,'#305026'),(.52,'#517636'),(.76,'#7e9e4c'),(1,'#afc672')],[(0,'#2b3315'),(.28,'#4d5b22'),(.52,'#79873a'),(.76,'#a5b04d'),(1,'#cdd077')],
     [(0,'#1b2c15'),(.28,'#33491d'),(.52,'#547029'),(.76,'#7f983c'),(1,'#a8bb5c')],[(0,'#182f20'),(.28,'#2b4f33'),(.52,'#47744a'),(.76,'#739a60'),(1,'#a3c084')]]
def mese(s,i):
    r=np.random.default_rng(s);T=Tuval(1.12,1.2,.92);govde(T,r,.05,.36,egri=r.uniform(-.02,.02));e=[(.43,.36),(.40,.38),(.46,.33),(.38,.36),(.42,.37)][i];cy=-.56;tac(T,r,kume_diz(r,0,cy,e[0],e[1],.135,12),YES[i],(0,cy),e);return T.bitir()
def cali(s,i):
    r=np.random.default_rng(s);T=Tuval(.55,.42,.85);tac(T,r,[(-.12,-.11,.085),(.13,-.10,.088),(0,-.2,.095),(-.07,-.16,.09),(.08,-.15,.09),(0,-.09,.10)],YES[(i*2+1)%5],(0,-.13),(.2,.16),.6);return T.bitir()
def hus(s,i):
    r=np.random.default_rng(s);T=Tuval(.8,1.3,.93);govde(T,r,.03,.62,('#a9a08e','#e8e1cf','#fffaf0'))
    for k in range(6):T.ciz([(-.022,-.06-k*.085),(r.uniform(-.004,.012),-.066-k*.085)],hexc('#2a211a'),1.5)
    R=[[(0,'#3a441a'),(.28,'#5e6f28'),(.52,'#8a9a3b'),(.76,'#b5c055'),(1,'#dade86')],[(0,'#4b431a'),(.28,'#7c6c25'),(.52,'#ab9a38'),(.76,'#d2c057'),(1,'#efe394')],YES[2]][i];L=[]
    for k in range(5):
        y=-.42-k*.155;b=.235-abs(k-1.3)*.045
        for q in(-1,1,0):L.append((q*b*.72+r.uniform(-.02,.02),y+(0 if q else -.04),b*.50))
    tac(T,r,L,R,(0,-.74),(.3,.44),.7);return T.bitir()
def kavak(s,i):
    r=np.random.default_rng(s);T=Tuval(.6,1.45,.94);govde(T,r,.032,.25);L=[]
    for k in range(9):
        y=-.24-k*.122;b=.175*np.sin((k+1.7)/10.6*np.pi)**.7
        for q in(-1,1,0):L.append((q*b*.6,y-(.04 if not q else 0),b*.62))
    tac(T,r,L,YES[[0,3,2][i]],(0,-.75),(.2,.62),.6);return T.bitir()
def servi(s,i):
    r=np.random.default_rng(s);T=Tuval(.46,1.35,.94);govde(T,r,.026,.14);R=[(0,'#101f14'),(.3,'#22371f'),(.55,'#3b5530'),(.8,'#627c42'),(1,'#8fa45e')]
    y=np.linspace(-.10,-1.19,24);b=.135*np.sin(np.clip((y+1.22)/1.16,0,1)*np.pi*.62)**.8;P=np.concatenate([np.stack([-b,y],1),np.stack([b,y],1)[::-1]]);T.cok(P,rampa(np.array(.25),R))
    for k in range(330):
        yy=-.10-1.08*(1-r.random()**1.2);bb=.135*np.sin(np.clip((yy+1.22)/1.16,0,1)*np.pi*.62)**.8;u=r.uniform(-1,1);t=.42-u*.30+r.uniform(-.12,.12);x=u*bb*.95;h=r.uniform(.05,.10);T.cok([(x-.011,yy),(x-u*.012,yy-h),(x+.011,yy)],rampa(np.array(t),R),.95)
    return T.bitir()
def zeytin(s,i):
    r=np.random.default_rng(s);T=Tuval(.95,.86,.9);
    for a in(-.10,.09):T.ciz([(0,0),(a*.25,-.14),(a*1.5,-.34)],hexc('#1f150c'),11);T.ciz([(0,0),(a*.25,-.14),(a*1.5,-.34)],hexc('#7c6247'),7);T.ciz([(-.012,0),(a*.25-.012,-.14),(a*1.5-.01,-.34)],hexc('#a58a66'),2)
    R=[[(0,'#323a26'),(.28,'#566043'),(.52,'#7f8a62'),(.76,'#a9b288'),(1,'#d2d8b4')],[(0,'#2d3826'),(.28,'#4f6046'),(.52,'#768a66'),(.76,'#a0b28e'),(1,'#ccd9ba')],[(0,'#383a22'),(.28,'#60633d'),(.52,'#8c8f5c'),(.76,'#b5b783'),(1,'#dcdcb2')]][i]
    tac(T,r,kume_diz(r,0,-.47,.40,.235,.095,14),R,(0,-.47),(.4,.24),.8);return T.bitir()
def cam(s,i):
    r=np.random.default_rng(s);T=Tuval(.86,1.36,.93);govde(T,r,.036,.2);R=[[(0,'#0f2018'),(.28,'#1d3a29'),(.52,'#335a39'),(.76,'#58804d'),(1,'#8bab6d')],[(0,'#0f2214'),(.28,'#1e3d25'),(.52,'#355e38'),(.76,'#5c854f'),(1,'#8fb070')],[(0,'#16200f'),(.28,'#293c1c'),(.52,'#465d2b'),(.76,'#6e8440'),(1,'#a0ad66')],[(0,'#10231a'),(.28,'#20402c'),(.52,'#3a6340'),(.76,'#648b56'),(1,'#98b67a')],[(0,'#13200f'),(.28,'#243a1d'),(.52,'#3f5b2f'),(.76,'#698347'),(1,'#9caf6d')]][i]
    kat=9;tb=[.345,.32,.36,.30,.34][i];tepe=-1.215
    for k in range(kat):
        f=k/(kat-1);y=-.17-f*.90;b=tb*(1-f)**.92+.045;n=int(15-f*8);sr=sorted(range(n),key=lambda q:-abs(q-(n-1)/2))
        T.cok([(-b*.72,y-.01),(b*.72,y-.01),(.0,y-.24)],rampa(np.array(.08),R))
        for q in sr:
            u=(q/(n-1)*2-1) if n>1 else 0;u+=r.uniform(-.05,.05);x=u*b;yy=y+.055*(1-u*u)+r.uniform(-.012,.012);kx=u*b*.12;ky=y-.19+.03*f;g=(.050-.018*f)*r.uniform(.9,1.2);t=.44-u*.24+r.uniform(-.06,.06)
            mx=(x+kx)/2;my=(yy+ky)/2-.012;P=[(kx,ky),(mx-g,my+.012),(x-g*.95,yy-.035),(x-g*.45,yy-.012),(x+u*.012,yy+.016),(x+g*.5,yy-.014),(x+g*.95,yy-.037),(mx+g,my+.01)]
            T.ciz(P,hexc('#0b1610'),1.0,.85,True);T.cok(P,rampa(np.array(t-.08),R));T.cok([(kx,ky),(mx-g,my+.012),(x-g*.85,yy-.036),(x-g*.1,yy-.03),(mx,my)],rampa(np.array(t+.13),R),.9)
            for z in range(3):
                e=r.uniform(.35,.9);T.ciz([(kx+(x-kx)*e-g*.25,ky+(yy-ky)*e-.02),(kx+(x-kx)*e-g*.55,ky+(yy-ky)*e+.004)],rampa(np.array(t+.34),R),.9,.8)
    T.cok([(-.035,-1.07),(0,tepe),(.035,-1.07)],rampa(np.array(.42),R));T.cok([(-.035,-1.07),(0,tepe),(-.004,-1.07)],rampa(np.array(.66),R));return T.bitir()
def palm(s,i):
    r=np.random.default_rng(s);T=Tuval(.95,1.2,.93);e=(i-1)*.08+.03;t=np.linspace(0,1,12);gv=np.stack([e*t**1.8,-.78*t],1);T.ciz(gv,hexc('#24170c'),9.5);T.ciz(gv,hexc('#8b6a40'),6.4);T.ciz(gv-[.013,0],hexc('#b9955f'),2)
    for k in range(13):
        q=k/13;T.ciz([(e*q**1.8-.026,-.78*q-.01),(e*q**1.8+.026,-.78*q-.026)],hexc('#4b3318'),1,.8)
    c0=np.array([e,-.79]);R=[(0,'#1c2c12'),(.3,'#3a5421'),(.55,'#64802f'),(.8,'#93aa48'),(1,'#c2cd78')];D=[(a,1) for a in np.linspace(-3.45,.31,8)]+[(a,0) for a in np.linspace(-3.0,-.15,7)]
    for a,arka in D:
        a+=r.uniform(-.08,.08);L=.40*r.uniform(.88,1.05);u=np.linspace(0,1,16);x=np.cos(a)*L*u;y=np.sin(a)*L*.62*u+.30*u**2.1*abs(np.cos(a))**.4*(1. if arka else .8);or_=np.stack([x,y],1)+c0;d=np.gradient(or_,axis=0);d/=np.linalg.norm(d,axis=1)[:,None];t0=.40-np.cos(a)*.14+(0 if arka else .12)
        for k in range(1,16):
            for yan in(-1,1):
                nrm=np.array([-d[k][1],d[k][0]])*yan;b=.078*np.sin((k+1)/17*np.pi)**.6;uc=or_[k]+nrm*b*.7+d[k]*b*.75+[0,b*.35];T.cok([or_[k]-d[k]*.010,uc,or_[k]+d[k]*.012],rampa(np.array(t0+(-.16 if nrm[1]>0 else .13)+r.uniform(-.05,.05)),R))
        T.ciz(or_,hexc('#33431a') if arka else hexc('#b3bf6c'),1.1)
    for k in range(5):
        x=e+(k-2)*.02;T.cok(yaprak_kume(r,x,-.755+.012*(k%2),.018,1,6),hexc(['#8a4b1f','#a8622c'][k%2]))
    return T.bitir(1.2)
def kaya(s,i,kz=0):
    z=[[(-.08,0,.24,.21),(.17,.06,.13,.13)],[(.07,-.02,.26,.20),(-.18,.06,.14,.12)],[(-.18,.03,.16,.15),(.03,-.03,.25,.17),(.21,.07,.12,.11)]][i];return arazi(s,.78,.52,z,KIZIL if kz else KAYA,None,.0,2,.80,.6,4)
def golgele(k,taban,a,b,x,al):
    """yere düşen gölge: ışık sol üstten, gölge sağa"""
    H,W=k.shape[:2];Y,X=np.mgrid[0:H,0:W];d=np.hypot((X-W/2-x*PX)/(a*PX),(Y-H*taban)/(b*PX));g=np.clip(1-d,0,1)**.75*al;ka=k[...,3]/255;o=ka+g*(1-ka);c=(k[...,:3]*ka[...,None]+hexc('#141a0c')*(g*(1-ka))[...,None])/np.maximum(o,1e-4)[...,None];return np.dstack([c,o*255])
def hepsi():
    K={}
    def ek(ad,w,h,t,im,gol=None):
        if gol:im=golgele(im,t,*gol)
        K[ad]=(im.clip(0,255).astype(np.uint8),w,h,t);print(ad,end=' ',flush=True)
    for i in range(5):ek(f'mese{i}',1.12,1.2,.92,mese(10+i,i),(.46,.12,.08,.62))
    for i in range(5):ek(f'cam{i}',.86,1.36,.93,cam(20+i,i),(.36,.10,.07,.62))
    for i in range(3):
        ek(f'hus{i}',.8,1.3,.93,hus(30+i,i),(.28,.08,.05,.55));ek(f'kavak{i}',.6,1.45,.94,kavak(40+i,i),(.24,.07,.04,.55));ek(f'servi{i}',.46,1.35,.94,servi(50+i,i),(.18,.06,.04,.6))
        ek(f'zeytin{i}',.95,.86,.9,zeytin(60+i,i),(.38,.10,.06,.55));ek(f'palm{i}',.95,1.2,.93,palm(70+i,i),(.26,.07,.09,.5));ek(f'cali{i}',.55,.42,.85,cali(80+i,i),(.24,.07,.03,.55))
        ek(f'kaya{i}',.78,.52,.80,kaya(90+i,i),(.33,.09,.05,.5));ek(f'kayac{i}',.78,.52,.80,kaya(95+i,i,1),(.33,.09,.05,.42))
    Z=[[(0,-.05,1.42,.98)],[(-.22,-.12,1.36,.84),(.42,.08,.92,.62)],[(.16,-.16,1.42,.82),(-.44,.04,.98,.62),(.62,.14,.62,.42)],[(-.10,-.05,1.20,.92),(.50,-.10,1.02,.58)],[(-.42,-.12,1.12,.66),(.26,-.05,1.30,.78),(-.04,.20,.70,.46)]]
    for i,z in enumerate(Z):
        ek(f'dag{i}',2.3,1.9,.88,arazi(100+i,2.3,1.9,z,KAYA,None,.40,0,.88),(1.06,.2,.08,.42));ek(f'dagk{i}',2.3,1.9,.88,arazi(110+i,2.3,1.9,z,KAYA,.47,.32,0,.88),(1.06,.2,.08,.42));
    for i in range(3):ek(f'dagc{i}',2.3,1.9,.88,arazi(120+i,2.3,1.9,[(p[0],p[1],p[2]*.8,p[3]) for p in Z[i]],KIZIL,None,.16,0,.88),(1.06,.2,.08,.36))
    TZ=[[(-.25,-.05,.50,.62),(.38,.02,.36,.52)],[(.22,-.05,.54,.66),(-.42,.05,.32,.46)],[(0,0,.46,.82)]]
    for i,z in enumerate(TZ):
        ek(f'tepe{i}',2,1.05,.72,arazi(130+i,2,1.05,z,OT,None,0,1,.72),(.92,.16,.06,.34));ek(f'tepec{i}',2,1.05,.72,arazi(140+i,2,1.05,z,KUM,None,0,1,.72),(.92,.16,.06,.28))
    return K
if __name__=='__main__':
    K=hepsi();EN=2048;x=y=2;sat=0;yer={}
    for ad in sorted(K,key=lambda a:-K[a][0].shape[0]):
        im,w,h,t=K[ad];H,W=im.shape[:2]
        if x+W+2>EN:x=2;y+=sat+4;sat=0
        yer[ad]=[x,y,W,H,w,h,t];x+=W+4;sat=max(sat,H)
    BOY=y+sat+2;A=np.zeros((BOY,EN,4),np.uint8)
    for ad,(X,Y,W,H,*_) in yer.items():A[Y:Y+H,X:X+W]=K[ad][0]
    from PIL import Image
    im=Image.fromarray(A);im.save('agac_dag.webp',quality=88,method=6,alpha_quality=92);b=open('agac_dag.webp','rb').read();print('\n',A.shape,len(b)//1024,'KB')
    open('../site/js/agac_dag.js','w').write('/* Boyalı ağaç ve dağlar. Üreten: kaynak/gorsel/boya.py. Kare: [x,y,en,boy, birim en, birim boy, ayak yeri] */\nwindow.AGAC_DAG={kare:'+json.dumps(yer,separators=(',',':'))+",\nresim:'data:image/webp;base64,"+base64.b64encode(b).decode()+"'};\n")
    z=Image.new('RGB',im.size,(104,132,62));z.paste(im,(0,0),im);z.save('/home/claude/pg/a.jpg',quality=90)
