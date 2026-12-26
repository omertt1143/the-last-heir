from diz import *
import os;os.makedirs('cik',exist_ok=True)
rs=np.random.RandomState(5)
def tel(k=1):  # kürk kenarı için dikey tel gürültüsü
    n=rs.randn(H,W).astype(np.float32);n=G(n,(0,0),sigmaX=.9,sigmaY=6);return n/n.std()
YAN={}
def yer(k,e,ks=1.,kx=0,ky=0):
    P=np.array(N[k])[:,:2]/2;fw=np.hypot(*(P[454]-P[234]));eye=(P[468]+P[473])/2;s=fw/(113 if e=='e' else 106)*ks
    if YAN.get(k):
        ex=YAN[k];s=(P[152][1]-eye[1])/.83/(113 if e=='e' else 106)*ks;return s,DX+ex-s*(246.3 if e=='e' else 239),DY+P[152][1]+ky-s*239
    return s,DX+eye[0]+kx-s*(246.3 if e=='e' else 239),DY+eye[1]+ky-s*145
P_=lambda *p:[(x+DX,y+DY) for x,y in p]
def e13(k,yaka=False,**y):
    s,ox,oy=yer(k,'e',**y);c,a=giysi('xc_e13',s,ox,oy,yaka);U=lambda p:[(ox+s*(246.3+x),oy+s*v) for x,v in p]
    ku=pol(U([(-50,222),(-75,232),(-110,255),(-156,282),(-156,302),(-141,330),(-129,380),(-118,430),(-105,480),(-98,520),(-98,900),(-51,900),(-51,300),(-44,262)]),1.6)
    ku=np.maximum(ku,pol(U([(50,222),(75,230),(115,252),(156,282),(156,302),(145,325),(134,370),(118,430),(107,480),(103,520),(103,900),(61,900),(58,300),(50,262)]),1.6))
    for q in([(-202,450),(-230,468),(-228,492),(-206,506),(-170,519),(-138,533),(-138,488),(-165,479),(-184,468)],[(206,450),(232,468),(230,492),(214,506),(172,519),(143,533),(143,490),(165,479),(188,468)],
             [(-206,654),(-139,660),(-138,694),(-150,722),(-208,724),(-230,690),(-226,664)],[(208,654),(152,661),(149,692),(166,718),(212,724),(232,690),(228,664)]):ku=np.maximum(ku,pol(U(q),2))
    L=lab(c)
    kem=np.maximum(pol(U([(-56,547),(60,547),(60,583),(-56,583)]),1),ss(28.5,27,np.hypot((xx-ox)/s-246.3-3,(yy-oy)/s-567)))*(1-ku)
    or_=pol(U([(-54,225),(62,225),(62,900),(-54,900)]),1.2)*(1-ku)
    kol=np.maximum(pol(U([(-230,500),(-170,515),(-140,528),(-139,664),(-230,664)]),1.5),pol(U([(232,500),(172,515),(145,528),(152,664),(232,664)]),1.5))*(1-ku)
    dk=np.clip(1-ku-or_-kol,0,1);v=(a>.6);ku,or_,kol,dk,kem=[q*v for q in(ku,or_,kol,dk,kem)];return c,a,L,ku,or_,kol,dk,kem,U,s
def kanuni():
    k='01_kanuni_sultan_suleyman';im,F,a=matla(k);c,ga,L,ku,or_,kol,dk,kem,U,s=e13(k)
    kf=np.median(orn(im,[(70,430,150,520),(330,430,410,520)]),0);kz=np.median(orn(im,[(60,480,85,540)]),0)
    # kakım: koyu kürkün tel dokusu kalır, tonu portredeki beyaz kürke taşınır
    l=L[...,0];d=l-G(l,(0,0),9);ge=G(l,(0,0),9);ge=(ge-np.median(ge[ku>.5]))*.35
    yl=np.stack([np.clip(kf[0]+14+ge+d*1.9,8,93),kf[1]*.5+0*l,kf[2]*.6+0*l],-1)
    b=np.zeros((H,W),np.float32);pts=[]
    for _ in range(4000):
        x,y=rs.uniform(0,W),rs.uniform(520,H)
        if ku[int(y),int(x)]<.9 or any((x-p)**2+((y-q)*.75)**2<27**2 for p,q in pts):continue
        pts.append((x,y));an=rs.uniform(-25,25);u=rs.uniform(7,12);q=np.zeros((H,W),np.float32);cv2.ellipse(q,(int(x*8),int(y*8)),(int(rs.uniform(2.6,4.4)*8),int(u*8)),an,0,360,1,-1,cv2.LINE_AA,3);b=np.maximum(b,q)
    n=tel();b=G(b,(0,0),1.6);b=np.clip(b*(1+.45*n),0,1);b=G(b,(0,0),sigmaX=.7,sigmaY=2)
    yl[...,0]=yl[...,0]*(1-b*.62);yl[...,1]+=b*4;yl[...,2]+=b*7
    L2=L*(1-ku[...,None])+yl*ku[...,None]
    ork=np.median(orn(im,[(180,450,300,500)]),0);kk=np.median(orn(im,[(66,470,82,540)]),0);print('orta',ork,'kol',kk)
    def sirma(L2,w,hd,g):   # zemin kızıl, kabartının ışık alan sırtı sırma
        l=L[...,0];y=l-G(l,(0,0),6);p=(ss(0,11,y)*w*g)[...,None];L2=boya(L2,w,hd,.95,kr=.15)
        return L2*(1-p)+np.stack([L2[...,0]+9,0*l+12,0*l+36],-1)*p
    L2=sirma(L2,or_*(1-kem),(25,29,19),.6);L2=sirma(L2,kol,(22,30,19),.5)
    # dış kumaş: kızıl zemin koyulaşır, sırma kalır
    kir=dk*ss(24,34,L[...,1]);L2[...,0]-=kir*11;L2[...,1]+=kir*1;L2[...,2]-=kir*4;L2[...,0]-=(dk-kir)*6
    # kemer altın
    L2[...,1]+=kem*5;L2[...,2]+=kem*24
    c=netle(bgr(L2),1,.25)
    al_=[(0,0),(480,0),(480,385),(428,400),(429,440),(416,470),(396,530),(312,530),(304,519),(290,536),(268,547),(256,556),(240,559),(224,556),(212,549),(190,537),(172,519),(168,530),(92,530),(42,440),(0,410)]
    m=pol(P_(*al_),1.2);n=tel();f=np.zeros((H,W),np.float32);X=xx-DX;Y=yy-DY
    fz=ss(538,506,Y+n*7)*((X<170)|(X>307));m=np.where((X<170)|(X>307),np.minimum(m,fz),m)
    return k,*bir(c,ga,F,a,m,.5,7,6)
def giray():
    k='22_devlet_giray';im,F,a=matla(k);c,ga,L,ku,or_,kol,dk,kem,U,s=e13(k)
    kf=np.median(orn(im,[(60,430,150,490),(330,430,420,490)]),0);ce=np.median(orn(im,[(190,470,225,540),(250,470,300,540)]),0)
    L2=boya(L,ku,(kf[0]-1,kf[1],kf[2]),1.05,kr=.2)
    L2=boya(L2,or_*(1-kem),(ce[0]-8,ce[1],ce[2]-1),1.0,kr=.2);L2=boya(L2,kol,(27,ce[1],-3),.8,kr=.2)
    ky=np.median(orn(im,[(20,515,70,540),(400,515,450,540)]),0);L2=boya(L2,dk,(27,0,-4),.7,kr=.2)
    c=netle(bgr(L2),1,.25)
    al_=[(0,0),(480,0),(480,470),(455,500),(420,506),(372,512),(362,526),(350,534),(334,535),(320,527),(314,521),(240,522),(168,521),(160,530),(147,535),(132,531),(122,518),(80,512),(30,504),(0,470)]
    m=pol(P_(*al_),1.1);n=tel();X=xx-DX;Y=yy-DY;kur=(X<118)|(X>368)
    yk=np.clip(Y-440,0,99)/50;ken=ss(512,474,Y+n*5+G(n,(0,0),3)*30)*ss(4,20,X+n*4-yk**2*22)*ss(478,460,X-n*4+yk**2*22);m=np.where(kur,ken,m)
    return k,*bir(c,ga,F,a,m,.3,9,6)
def ornek(im,*b):return np.median(orn(im,b),0)
def ustsil(ga,a,y=405):   # yakanın üstünde elbisenin kendi yakası görünmesin
    A=G(tuval(a),(0,0),1);return np.where(yy<DY+y,ga*A,ga)
def mustafa(tam=False):
    k='02_sehzade_mustafa';im,F,a=matla(k);s,ox,oy=yer(k,'e');c,ga=giysi('xc_e03',s,ox,oy,True);L=lab(c);v=ga>.6
    ye=ornek(im,(70,470,110,530),(170,460,220,530),(250,460,300,530),(370,460,410,530));al=ornek(im,(122,440,162,530),(310,440,350,530));print(ye,al)
    b=G(L[...,2],(0,0),.8);wk=ss(13,-3,b)*v;U=(yy-oy)/s
    ks=ss(46,38,np.degrees(np.arctan2(L[...,2],L[...,1]))%360)*0
    ku=pol([(ox+s*(246.3+x),oy+s*q) for x,q in[(-48,508),(58,498),(58,900),(10,900),(10,580),(-48,566)]],1)*ss(3,12,L[...,1])
    kz=pol([(ox+s*(246.3+x),oy+s*q) for x,q in[(-46,512),(58,502),(58,900),(12,900),(12,582),(-46,562)]],1)*ss(-2,5,G(L[...,1],(0,0),1.2))*ss(2,8,G(L[...,2],(0,0),1.2))
    ku=np.maximum(ku,kz);wk=wk*(1-ku)
    wg=(1-wk)*(1-ku)*v
    L2=boya(L,wk,(27,-14,14),.8,kr=.3)
    m=np.median(L[...,0][wg>.5]);g=np.stack([(L[...,0]-m)*1.05+46,0*b+5,0*b+34],-1);g[...,1:]*=np.clip(g[...,:1]/46,.3,1.2)
    L2=L2*(1-wg[...,None])+g*wg[...,None]
    c=netle(bgr(L2),1,.3)
    st=np.maximum(pol([(ox+s*(246.3+x),oy+s*q) for x,q in[(-62,222),(-40,222),(-42,900),(-82,900),(-78,300)]],1),pol([(ox+s*(246.3+x),oy+s*q) for x,q in[(42,222),(64,222),(80,300),(84,900),(52,900)]],1));r=wg*(1-st)*.55*(1-pol([(0,0)]*3))
    br=np.stack([L[...,0]*.62+3,0*b-6,0*b+21],-1);kap=ss(.0,1,1-st)*ss(442,430,U);r=r*(np.abs((xx-ox)/s-246.3)<140);L2=L2*(1-r[...,None])+br*r[...,None];c=netle(bgr(L2),1,.3)
    if tam:
        m=dikis(F,c,470,540)
    else:m=pol(P_((0,0),(480,0),(480,380),(303,380),(303,417),(287,436),(262,447),(244,453),(235,453),(217,446),(190,436),(172,419),(171,380),(0,380)),.9)
    return k,*bir(c,ustsil(ga,a,395),F,a,m,.5,4,3)
def dikis(F,c,y0,y1,yum=3.5):
    """en az fark eden yoldan eğri dikiş"""
    A=lab(tuval(F)[DY+y0:DY+y1]);B=lab(c[DY+y0:DY+y1]);D=G(np.abs(A-B).sum(-1),(0,0),2.2)+3
    h,w=D.shape;C=D.copy();T=np.zeros((h,w),int)
    for x in range(1,w):
        q=np.stack([np.roll(C[:,x-1],d)+abs(d)*4+(np.arange(h)-d<0)*1e6+(np.arange(h)-d>=h)*1e6 for d in(-2,-1,0,1,2)]);j=q.argmin(0);C[:,x]+=q[j,np.arange(h)];T[:,x]=np.arange(h)-(j-2)
    y=np.zeros(w);y[-1]=C[:,-1].argmin()
    for x in range(w-1,0,-1):y[x-1]=T[int(y[x]),x]
    y=cv2.GaussianBlur(y.astype(np.float32)[None],(0,0),1.5)[0]+DY+y0;return ss(yum,-yum,yy-y[None])
def mihrimah():
    k='05_mihrimah_sultan';im,F,a=matla(k);s,ox,oy=yer(k,'k');c,ga=giysi('xc_k01',s,ox,oy);L=lab(c);v=ga>.6
    mo=ornek(im,(45,500,85,540),(395,490,430,530));al=orn(im,[(170,470,220,540),(260,470,310,540)]);print(mo)
    H_=np.degrees(np.arctan2(G(L[...,2],(0,0),.7),G(L[...,1],(0,0),.7)));gw=ss(36,50,H_)*ss(26,40,L[...,0]);U=lambda p:[(ox+s*(239+x),oy+s*q) for x,q in p]
    ks=np.maximum(pol(U([(-104,488),(-50,492),(38,508),(98,498),(104,560),(110,900),(24,900),(36,566),(-40,568),(-104,562)]),1),0)*ss(33,45,H_)*v
    u=(xx-ox)/s-239;q=(yy-oy)/s
    kolu=ss(100,112,np.abs(u))*ss(500,470,q)            # portrede kol düz mor: çiçekler ton üstüne ton
    wk=np.clip(1-gw-ks,0,1)*v;L2=boya(L,wk,(mo[0]+1,mo[1],mo[2]),.95,kr=.25)
    r=gw*kolu*(1-ks);d=np.stack([mo[0]+5+(L[...,0]-55)*.25,0*u+mo[1],0*u+mo[2]],-1);L2=L2*(1-r[...,None])+d*r[...,None]
    c=netle(bgr(L2),1,.3);
    alt=[(88,470),(93,496),(108,518),(135,535),(180,547),(240,552),(300,547),(345,535),(372,518),(387,496),(392,470)]
    from numpy import interp
    t=np.linspace(0,1,len(alt));tt=np.linspace(0,1,200);A=np.float32(alt);e=np.stack([interp(tt,t,A[:,0]),interp(tt,t,A[:,1])],1);e=cv2.GaussianBlur(np.pad(e,((20,20),(0,0)),'edge'),(1,0),0,sigmaX=.01,sigmaY=7) if False else np.stack([np.convolve(np.pad(e[:,q],12,'edge'),np.ones(25)/25,'valid') for q in(0,1)],1)
    m=pol(P_((0,0),(480,0),(480,395),(414,424),(388,432),*[tuple(p) for p in e[::-1]],(92,432),(66,424),(0,395)),.8)
    ga=ustsil(ga,a,424);c,oa=bir(c,ga,F,a,m,.55,5,5)
    ser=np.zeros((H,W),np.uint8);q=np.round((e+np.float32([DX,DY]))*16).astype(np.int32);cv2.polylines(ser,[q],False,255,5,cv2.LINE_AA,4);ser=G(ser,(0,0),.7).astype(np.float32)/255
    ic=np.zeros((H,W),np.uint8);cv2.polylines(ic,[q-np.int32([0,14])],False,255,1,cv2.LINE_AA,4);ic=G(ic,(0,0),.6).astype(np.float32)/255
    bn=.85+.25*np.sin((xx+yy*.8)*1.3);g=np.stack([70*bn,125*bn,172*bn],-1)+ic[...,None]*55
    c=c*(1-ser[...,None])+np.clip(g,0,255)*ser[...,None];return k,c,oa
if __name__=='__main__':
    R=[]
    for f in(kanuni,giray,mustafa,mihrimah):
        k,c,a=f();yaz(k,c,a,'');R.append(c*a[...,None]+np.float32([125,130,120])*(1-a[...,None]))
    cv2.imwrite('d1.jpg',np.hstack(R[:2]).astype(np.uint8),[1,93]);cv2.imwrite('d2.jpg',np.hstack(R[2:]).astype(np.uint8),[1,93])
