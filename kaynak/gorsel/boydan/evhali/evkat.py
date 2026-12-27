# 3. kıyafet: hanımın başı aynı huyda başka hanımın gövdesinde (kumaşı başka renkte) · 4. kıyafet: kendi 2. kıyafeti başka renkte
from kf import *;import json,random
from yap import G as GB,lab,bgr,ss
G=json.load(open('gruplar2.json'));K3=np.ones((3,3),np.uint8);H,W=776,584;YY,XX=np.mgrid[:H,:W].astype(np.float32)
CES={k for g in G for j,k in enumerate(g) if j in(0,2,5,7)};HEP=sorted({k for g in G for k in g})
def oku(a):r=cv2.imread(f'cikev2/{a}.webp',-1);return r[...,:3].astype(np.float32),r[...,3]/255.
def cozum(a):
    """yüz noktası, bölgeler, ten rengi, ten maskesi"""
    f=f'ara6/{a}.npz'
    if os.path.exists(f):z=np.load(f);return {k:z[k] for k in z}
    c,al=oku(a);v=(c*al[...,None]+190*(1-al[...,None])).astype(np.uint8);b=cv2.resize(v[:330],None,fx=2.5,fy=2.5,interpolation=2);P=nokta(b)
    if P is None:raise ValueError('yüz yok')
    P=P/2.5;q=bolge(v,P,2.5,.12).astype(np.float32);L=lab(c);cy=P[152][1];fh=cy-P[10][1]
    yz=(q[...,1]>.8);tn=np.median(L[yz],0);d=np.abs(GB(L[...,1],.8)-tn[1])/8+np.abs(GB(L[...,2],.8)-tn[2])/9
    ten=((d<np.where(YY<cy+1.1*fh,1.5,1.25))&(L[...,0]>.42*tn[0])&(al>.5)&(q[...,13]<.5)&(q[...,14]<.5)).astype(np.uint8);ten=cv2.morphologyEx(ten,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));n,lb,st,_=cv2.connectedComponentsWithStats(ten)
    kum=np.zeros_like(ten)
    for i in range(1,n):
        if st[i,4]<260:continue
        m=lb==i;
        if np.median(np.hypot(L[m][:,1]-tn[1],L[m][:,2]-tn[2]))<(7.5 if st[i,1]<cy+.9*fh else 5.2):kum|=m.astype(np.uint8)
    kum=cv2.morphologyEx(kum,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
    n,lb,st,_=cv2.connectedComponentsWithStats(((kum==0)&(al>.5)).astype(np.uint8))   # parlak nokta ve gölge tenin içindedir
    for i in range(1,n):
        if st[i,4]<520:kum[lb==i]=1
    sac=np.clip(q[...,13],0,1)
    # omuza inen saç: bölge ağının görmediği yer renkle tamamlanır
    hm=(q[...,13]>.8)&(al>.9)
    if hm.sum()>300:
        hc=np.median(L[hm],0);dh=np.abs(GB(L[...,0],1)-hc[0])/16+np.hypot(L[...,1]-hc[1],L[...,2]-hc[2])/9;kb=(al>.9)&(kum==0)&(YY>cy+1.4*fh);kc=np.median(L[kb],0);yakin=np.hypot(*(kc-hc)[1:])<13 and abs(kc[0]-hc[0])<28;s2=((dh<(.0 if yakin else np.where((q[...,18]>.6)&(np.hypot(*(kc-hc)[1:])<20),.75,1.3)))&(al>.3)&(YY<cy+2.2*fh)&(kum==0)).astype(np.uint8);s2=cv2.morphologyEx(s2,cv2.MORPH_OPEN,K3);s2[hm]=1;n,lb,st,_=cv2.connectedComponentsWithStats(s2);ok=np.unique(lb[hm]);ok=ok[ok>0]
        yk=np.isin(lb,ok)&(cv2.distanceTransform(1-hm.astype(np.uint8),cv2.DIST_L2,5)<1.3*fh);alan=yk.sum()
        guv=(q[...,18]>.7)&~hm;sac2=np.maximum(sac,GB((yk&~guv).astype(np.float32),.8))
    else:sac2=sac
    asg=float(((sac2>.5)&(YY>cy+.30*fh)).sum()/fh**2)                    # gövdeye inen saç miktarı
    w0=[np.ptp(np.where(al[int(min(H-1,cy+t*fh))]>.5)[0]) for t in(.55,.7,.85)];omuz=float(np.median(w0)/fh)
    fw=float(np.ptp(P[:468,0]));cx=float(P[152][0]);gb=(al>.5)&(sac2<.35)&(YY>cy-.05*fh);omy=[];sab=[]
    for t in(-.8,-.66,-.55,.55,.66,.8):
        x=int(np.clip(cx+t*fw,0,W-1));y=np.where(gb[:,x])[0];omy.append((y[0]-cy)/fh if len(y) else 2.);y=np.where(sac2[:,x]>.5)[0];sab.append((y[-1]-cy)/fh if len(y) else 9.)
    kk=(al>.9)&(kum==0)&(sac2<.2)&(YY>cy+.9*fh);kr=np.median(L[kk],0) if kk.sum()>500 else np.float32([50,0,0])
    yaw=float((P[1][0]-(P[234][0]+P[454][0])/2)/max(P[454][0]-P[234][0],1))
    z=dict(P=P,q=q.astype(np.float16),tn=tn,ten=kum,sac=sac2.astype(np.float16),asg=np.array(asg),yaw=np.array(yaw),fh=np.array(fh),omuz=np.array(omuz),omy=np.array(omy),sab=np.array(sab),hc=(np.median(L[hm],0) if hm.sum()>300 else np.float32([15,3,4])),kr=kr);np.savez(f,**z);return z
def kumas(a,z):
    c,al=oku(a);q=z['q'].astype(np.float32);bas=q[...,1:14].sum(-1)+q[...,14]*0;P=z['P'];cy=P[152][1]
    L=lab(c);tn=z['tn'];d=np.abs(L[...,1]-tn[1])/8+np.abs(L[...,2]-tn[2])/9;yak=cv2.dilate(z['ten'],np.ones((15,15),np.uint8))>0;kr=z['kr'];uz=np.hypot(L[...,1]-kr[1],L[...,2]-kr[2])>9
    tn_=np.maximum(z['ten'],(yak&uz&(d<3.6)&(L[...,1]>2)&(YY>cy+1.2*float(z['fh']))).astype(np.uint8));tn_=cv2.morphologyEx(tn_,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))   # tırnak ve parmak arası
    gen=cv2.dilate((z['ten']*(YY>cy+1.5*float(z['fh']))).astype(np.uint8),np.ones((37,37),np.uint8))>0;hk=np.degrees(np.arctan2(kr[2],kr[1]));hp=np.degrees(np.arctan2(L[...,2],L[...,1]));ay=(np.abs((hp-hk+180)%360-180)>38)|(np.hypot(kr[1],kr[2])<9)
    uc_=(gen&uz&ay&(hp>8)&(hp<80)&(np.hypot(L[...,1],L[...,2])>9)&(L[...,0]>30)).astype(np.uint8);ge=(uz&(hp>14)&(hp<64)&(np.hypot(L[...,1],L[...,2])>12)&(d<4.2)&(L[...,0]>34)&(YY>cy+1.6*float(z['fh']))&((np.hypot(kr[1],kr[2])<10)|(np.abs((hk-40+180)%360-180)>34))).astype(np.uint8);ge=cv2.morphologyEx(ge,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));n_,l_,s_,_=cv2.connectedComponentsWithStats(ge)
    for i_ in range(1,n_):
        if 200<s_[i_,4]<9000:tn_[l_==i_]=1
    pr=(cv2.dilate((z['ten']*(YY>cy+.35*float(z['fh']))*(YY<cy+2.6*float(z['fh']))).astype(np.uint8),np.ones((21,21),np.uint8))>0)&uz&ay&(L[...,1]>1)&(L[...,2]>2)&(L[...,0]>45)
    tn_=np.maximum(tn_,cv2.morphologyEx(pr.astype(np.uint8),cv2.MORPH_OPEN,K3))
    tn_=np.maximum(tn_,cv2.morphologyEx(uc_,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)))
    m=(1-GB(cv2.dilate(tn_,K3),1.))*(1-np.clip(z['sac'].astype(np.float32)*1.3,0,1))*np.where(YY<cy+6,0,1)*(1-np.clip(q[...,17]+q[...,9]+q[...,16],0,1));return np.clip(m,0,1)
def renk(c,m,ac,koyu=1.,ton=None):
    """kumaşın rengini çevirir: ışık ve desen kalır; altın işleme (açık sarı) yerinde durur"""
    L=lab(c);C=np.hypot(L[...,1],L[...,2]);w=m>.6;h=np.degrees(np.arctan2(L[...,2],L[...,1]));mc=np.median(C[w]);mh=np.degrees(np.arctan2(np.median(L[w][:,2]),np.median(L[w][:,1])))
    X=L.copy()
    if mc<14:                                                              # renksiz kumaş (krem, gri, siyah): tona boyanır
        t=np.radians(ton if ton is not None else ac);k=(9+.10*np.clip(L[...,0],0,90));X[...,1]=k*np.cos(t);X[...,2]=k*np.sin(t);X[...,0]=L[...,0]*(.70 if np.median(L[w][:,0])>60 else 1.15);X[...,1:]*=np.interp(np.degrees(t)%360,[0,60,100,160,200,280,320,360],[1.15,1.1,.9,.75,.7,.85,1.,1.15])
        m2=m
    else:
        d=np.abs((h-mh+180)%360-180);m2=m*ss(75,48,d)*ss(3,8,C) if mc>22 else m;t=np.radians(ac);ca,sa=np.cos(t),np.sin(t);X[...,1]=L[...,1]*ca-L[...,2]*sa;X[...,2]=L[...,1]*sa+L[...,2]*ca
        # her tonda aynı doygunluk parlak durmaz: yeşil ve camgöbeği kısılır
        nh=(mh+ac)%360;k=np.interp(nh,[0,60,90,140,200,260,300,360],[1,.95,.95,.72,.66,.85,.9,1]);ml=np.median(L[w][:,0]);X[...,1:]*=k*(1.18 if ml<24 else 1.);X[...,0]=L[...,0]*(koyu*(1.30 if ml<20 else 1.16 if ml<30 else .74 if ml>66 else .88 if ml>54 else 1.))
    return bgr(L*(1-m2[...,None])+X*m2[...,None])
def tak(k,ka,g,ac=None):
    """k'nin başı (ka resminden) g resminin gövdesine"""
    A,B=cozum(ka),cozum(g);c1,a1=oku(ka);c2,a2=oku(g);PA,PB=A['P'],B['P'].copy();qa,qb=A['q'].astype(np.float32),B['q'].astype(np.float32)
    if ac is not None:c2=renk(c2,kumas(g,B),ac)
    s=float(np.exp(np.mean([np.log(np.hypot(*(PB[i]-PB[j])[:2])/np.hypot(*(PA[i]-PA[j])[:2])) for i,j in((10,152),(33,152),(263,152),(10,2))])));s=np.clip(s,.86,1.16)
    ca=(PA[234][:2]+PA[454][:2])/2;cb=(PB[234][:2]+PB[454][:2])/2;hx=.5*(PB[152][0]-s*(PA[152][0]-ca[0])-cb[0]+cb[0])+.5*cb[0]
    ust_=np.where((a1>.5).any(1))[0][0];kay=int(np.ceil(max(0,8-(s*ust_+PB[152][1]-s*PA[152][1]+1))))
    if kay:                                                                # baş yukarı taşmasın: gövde biraz iner
        KY=np.float32([[1,0,0],[0,1,kay]]);ind=lambda x:cv2.warpAffine(x.astype(np.float32),KY,(W,H),flags=cv2.INTER_NEAREST);c2=ind(c2);a2=ind(a2);qb=np.dstack([ind(qb[...,i]) for i in range(qb.shape[2])]);B=dict(B,ten=ind(B['ten']).astype(np.uint8),sac=ind(B['sac']));PB[:,1]+=kay
    ox=PB[152][0]-s*PA[152][0];oy=PB[152][1]-s*PA[152][1]+1;M=np.float32([[s,0,ox],[0,s,oy]]);wp=lambda x,i=cv2.INTER_CUBIC:cv2.warpAffine(x.astype(np.float32),M,(W,H),flags=i)
    fh=float(B['fh']);cy=PB[152][1]
    # gövde: baş ve saç silinir, boyun ve göğüs A'nın teninde
    L=lab(c2);t=GB(np.maximum(B['ten'],(qb[...,17]>.5)).astype(np.float32),1.2);s2,t2=B['tn'],A['tn'];X=L.copy();X[...,0]=np.clip(L[...,0]*(1+(t2[0]-s2[0])/s2[0]*np.clip(L[...,0]/s2[0],.5,1.05)),0,97);X[...,1]=L[...,1]+(t2[1]-s2[1])*np.clip(L[...,0]/s2[0],.4,1.);X[...,2]=L[...,2]+(t2[2]-s2[2])*np.clip(L[...,0]/s2[0],.4,1.);c2=bgr(L*(1-t[...,None])+X*t[...,None])
    bs=np.clip(qb[...,1:14].sum(-1)-qb[...,9]*0,0,1);sil=np.maximum(bs,B['sac'].astype(np.float32)*(YY<cy+.55*fh));sil=np.maximum(sil,(qb[...,14]>.4)*(YY<cy+.9*fh));sil=cv2.dilate((sil>.3).astype(np.uint8),np.ones((5,5),np.uint8))
    boyun=(np.abs(XX-PB[152][0])<.36*np.ptp(PB[:468,0]))&(YY>cy-.30*fh)&(YY<cy+.55*fh)
    # gövdede kalan saç izi (omuz, göğüs): çevresindeki dokuyla kapanır
    v=c2.clip(0,255).astype(np.uint8);ust=(YY<cy+.02*fh);iz=((sil>0)&~ust&(a2>.5)).astype(np.uint8);
    if iz.sum():c2=np.where(iz[...,None]>0,cv2.inpaint(v,cv2.dilate(iz,K3),5,cv2.INPAINT_TELEA),c2).astype(np.float32)
    gv=a2*(1-GB(((sil>0)&ust).astype(np.float32),.8))*((YY>cy-.12*fh)|((np.abs(XX-PB[152][0])<.42*np.ptp(PB[:468,0]))&(YY>cy-.5*fh)));   # başın üstünde örtü artığı kalmasın
    # omuz çizgisinin üstünde kalan (saçın boşlukta durduğu) yer gövde değildir
    bos=((sil>0)&~ust);sut=np.zeros((H,W),bool);nos=((a2>.6)&(sil==0));ilk=np.where(nos.any(0),nos.argmax(0),H);sut=YY<ilk[None];gv=gv*(1-GB((bos&sut&(np.abs(XX-PB[152][0])>.34*np.ptp(PB[:468,0]))).astype(np.float32),.8))
    # çenenin altı: boyun rengi
    tb=bgr((np.float32(t2)*[.80,1,1])[None,None].astype(np.float32));z=np.where((YY>cy-.32*fh)&(YY<cy+.09*fh),ss(.27,.23,np.abs(XX-PB[152][0])/np.ptp(PB[:468,0])),0)*(1-gv);oa=gv+z;oc=(c2*gv[...,None]+tb*z[...,None])/np.maximum(oa,.004)[...,None]
    # hanımın kendi boynu: gövdenin teninin üstünde, kumaşının altında; aşağı doğru söner
    fA=float(A['fh']);yA=PA[152][1];bn=(np.maximum(qa[...,17],(A['ten']>0)*(np.abs(XX-PA[152][0])<.55*np.ptp(PA[:468,0]))*1.)>.5).astype(np.float32)*a1*(YY>yA-.12*fA);bn=GB(bn,.8)*ss(yA+.46*fA,yA+.14*fA,YY)
    bw=np.clip(wp(bn),0,1);bc=np.where(bw[...,None]>.01,wp(c1*bn[...,None])/np.maximum(bw,.01)[...,None],0).clip(0,255);kum_=gv*(1-np.clip(t*1.15,0,1))*(YY>cy+.02*fh);bw=bw*(1-kum_)
    n_=bw+oa*(1-bw);oc=(bc*bw[...,None]+oc*(oa*(1-bw))[...,None])/np.maximum(n_,.004)[...,None];oa=n_
    # A'nın saçının omuz arkasında kalanı ve başı
    ba=np.clip(qa[...,1:14].sum(-1)+qa[...,14]+qa[...,9]*0,0,1);ba=np.maximum(ba,A['sac'].astype(np.float32));ba=np.where(YY>PA[152][1]+2,np.maximum(A['sac'].astype(np.float32),qa[...,9]),ba);ba=ss(.25,.7,GB(ba,.7))*a1
    ba=np.maximum(ba,ss(.4,.8,GB(((qa[...,1:13].sum(-1)>.5)).astype(np.float32),.8))*a1);ba=np.where(YY<PA[10][1]-2,a1,ba);son=PA[152][1]+1.5*float(A['fh']);ba=ba*ss(son,son-.45*float(A['fh']),YY)
    gvA=cv2.warpAffine(gv.astype(np.float32),M,(W,H),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP);ga=GB(cv2.dilate((gvA>.4).astype(np.uint8),np.ones((9,9),np.uint8)),4);yA=PA[152][1];fA=float(A['fh'])
    g_=cv2.GaussianBlur(np.random.RandomState(5).rand(1,W).astype(np.float32),(0,0),2.6)[0];tel=.16*fA*((g_-g_.mean())/g_.std()).clip(-1.5,1.5)[None]*.6+GB(np.random.RandomState(6).rand(H,W),1.3)*.5;alt_=np.where((A['sac']>.4).any(0),H-1-(A['sac'][::-1]>.4).argmax(0),0);uc=GB(np.repeat(alt_[None].astype(np.float32),3,0),3)[0]
    sn=ss(-.05*fA,.42*fA,uc[None]+tel-YY);ba=np.where((YY>yA+.12*fA),ba*(ga+(1-ga)*np.clip(sn,0,1)),ba)                       # gövdeye değmeyen saç ucu tel tel biter
    n,lb,st,_=cv2.connectedComponentsWithStats((ba>.3).astype(np.uint8))
    if n>2:
        ii=[1+int(np.argmax(st[1:,4]))];ba=ba*cv2.dilate(np.isin(lb,ii).astype(np.uint8),K3)
    al=np.clip(wp(ba),0,1);cc=np.where(al[...,None]>.01,wp(c1*ba[...,None])/np.maximum(al,.01)[...,None],0).clip(0,255)
    go=cv2.warpAffine(GB(al,5),np.float32([[1,0,1],[0,1,8]]),(W,H));oc=oc*(1-.30*go*(YY>cy-10))[...,None]
    na=al+oa*(1-al);r=(cc*al[...,None]+oc*(oa*(1-al))[...,None])/np.maximum(na,.004)[...,None];return r,na
def yaz(ad,c,a):
    ys=np.where((a>.5).any(1))[0];xs=np.where((a>.5).any(0))[0]
    if ys[0]<4:
        s=(H-6)/(H-ys[0]+2);M=np.float32([[s,0,292*(1-s)],[0,s,H*(1-s)]]);p=cv2.warpAffine(np.dstack([c*a[...,None],a]).astype(np.float32),M,(W,H),flags=cv2.INTER_AREA);a=p[...,3];c=p[...,:3]/np.maximum(a,.004)[...,None]
    r=np.dstack([c,a*255]).clip(0,255).astype(np.uint8);r[a<.012]=0;cv2.imwrite(f'cikev2/{ad}.webp',r,[cv2.IMWRITE_WEBP_QUALITY,80])

OZ={}
def oz(a):
    if a not in OZ:
        z=cozum(a);P=z['P'];cy,fh,fw,cx=P[152][1],float(z['fh']),np.ptp(P[:468,0]),P[152][0];d=(z['q'][...,17]>.5)|(z['ten']>0);G_=[]
        for t in(.10,.15,.20):
            r=d[int(min(H-1,cy+t*fh))];x0=x1=int(np.clip(cx,2,W-3))
            while x0>2 and(r[x0-1] or r[x0-3]):x0-=1
            while x1<W-4 and(r[x1+1] or r[x1+3]):x1+=1
            G_.append((x1-x0)/fw)
        OZ[a]={k:z[k] for k in('asg','yaw','omuz','tn','kr','omy','sab','hc')};OZ[a]['boy']=float(np.min(G_));sq=(z['sac']>.35)&(YY>cy+.16*fh);OZ[a]['sap']=int(((z['q'][...,14]>.5)&(YY>cy-.3*fh)).sum());OZ[a]['yan']=float(sq.sum()/fh**2);OZ[a]['mer']=float((cx-(P[234][0]+P[454][0])/2)/fw)
    return OZ[a]
def benzer(a,b):return np.hypot(*(a-b)[1:])+.35*abs(a[0]-b[0])
def sec(k,say,yas=()):
    """aynı huyda, saçı gövdeye inmeyen, omzu en az onunki kadar geniş, başı aynı yöne bakan gövde"""
    A=[oz(k+e) for e in('_ev1','_ev2')];E=[]
    for g in HEP:
        if g==k or g in yas or (g in CES)!=(k in CES):continue
        for e in('_ev1','_ev2'):
            z=oz(g+e)
            if z['asg']>.012 or z['yan']>.01 or z['sap']>40:continue
            for i,a in enumerate(A):
                if np.asarray(a['kr'])[1]==90:continue
                db=z['boy']-a['boy'];p=30*max(0,a['omuz']-z['omuz'])+70*max(0,-db-.02)+25*max(0,db-.10)+30*abs(a['mer']-z['mer'])+22*float(np.maximum(0,z['omy']-a['sab']+.04).clip(0,1).sum())+26*abs(float(a['yaw']-z['yaw']))+.35*benzer(a['tn'],z['tn'])+max(0,22-min(benzer(z['kr'],x['kr']) for x in A))*.4+6.5*say.get(g+e,0)+4*float(a['asg'])+(60 if a['sap']>40 else 0);E.append((p,g+e,k+('_ev1','_ev2')[i]))
    return min(E)
def acilar(kr,yok,rs=np.random):
    """kumaş için, öteki kıyafetlerden en uzak dönüş"""
    mh=np.degrees(np.arctan2(kr[2],kr[1]));mc=np.hypot(kr[1],kr[2]);en=None
    for ac in (50,70,90,110,130,150,180,-150,-130,-110,-90,-70,-50):
        t=np.radians(ac if mc<14 else mh+ac);c=max(mc,18);h=np.float32([kr[0],c*np.cos(t),c*np.sin(t)]);hd=np.degrees(t)%360;p=min(benzer(h,y) for y in yok)+14*rs.rand()-(9 if 85<hd<135 else 0)+(7 if hd<35 or hd>285 else 0)-(5 if 165<hd<262 else 0)
        if en is None or p>en[0]:en=(p,ac,h)
    return en[1],en[2]
def uret(k,say):
    e1,e2=cozum(k+'_ev1'),cozum(k+'_ev2');p,g,ka=sec(k,say);say[g]=say.get(g,0)+1;r,a=tak(k,ka,g);yaz('_g_'+k,r,a);z=cozum('_g_'+k);yok=[e1['kr'],e2['kr']]
    rs=np.random.RandomState(sum(map(ord,k))*7);ac,h=acilar(z['kr'],yok+[z['kr']],rs);c,al=oku('_g_'+k);mh=np.degrees(np.arctan2(z['kr'][2],z['kr'][1]))%360;mc=np.hypot(*z['kr'][1:])
    boya=not(15<mh<95 and mc>16 and True)
    if boya:c=renk(c,kumas('_g_'+k,z),ac);yok.append(h)
    else:yok.append(z['kr'])
    yaz(k+'_ev3',c,al);os.remove(f'cikev2/_g_{k}.webp');os.remove(f'ara6/_g_{k}.npz')
    # 4: rengi ten ve saça en uzak olan kendi kıyafeti
    def uy(z):
        mh=np.degrees(np.arctan2(z['kr'][2],z['kr'][1]))%360;mc=np.hypot(*z['kr'][1:]);return (40 if mc<14 else 0)+(abs((mh-55+180)%360-180) if mc>=14 else 0)
    e='_ev2' if uy(e2)>uy(e1)-15 else '_ev1';z=cozum(k+e);ac,h=acilar(z['kr'],yok,rs);c,al=oku(k+e);yaz(k+'_ev4',renk(c,kumas(k+e,z),ac),al);print(k,g,round(p,1),'boya' if boya else 'kendi rengi',e,ac,flush=True)
def sicak(kr):return 15<np.degrees(np.arctan2(kr[2],kr[1]))%360<95 and np.hypot(kr[1],kr[2])>16
def giy(k,e,say,yok,yas,rs):
    p,g,ka=sec(k,say,yas);say[g]=say.get(g,0)+1;kr=cozum(g)['kr'];ac=None;h=kr
    if not sicak(kr):ac,h=acilar(kr,yok+[kr],rs)
    r,a=tak(k,ka,g,ac);yaz(k+e,r,a);print(k,e,g,ka[-4:],round(float(p),1),ac,flush=True);return g[:-4],h
def yeni(k,es,say):
    A=[oz(k+e) for e in('_ev1','_ev2')];yok=[a['kr'] for a in A];yas=list(YAS.get(k,()));rs=np.random.RandomState(sum(map(ord,k))*7+3)
    for e in es:
        if e=='4':
            u=[(1000 if sicak(a['kr']) else 0)+400*float(a['asg']+a['yan']) for a in A];i=int(np.argmin(u))
            if u[i]<40 and k+'4' not in ZOR:
                a='_ev'+str(i+1);z=cozum(k+a);ac,h=acilar(z['kr'],yok,rs);c,al=oku(k+a);yaz(k+'_ev4',renk(c,kumas(k+a,z),ac),al);print(k,4,'kendi',a,ac,flush=True);yok.append(h);continue
        g,h=giy(k,'_ev'+e,say,yok,yas,rs);yok.append(h);yas.append(g)
YAS,ZOR={},set()
if __name__=='__main__':
    if sys.argv[1]=='coz':
        for a in [k+e for k in HEP for e in('_ev1','_ev2')][int(sys.argv[2])::2]:
            if os.path.exists(f'ara6/{a}.npz'):continue
            try:cozum(a)
            except Exception as x:print('HATA',a,repr(x)[:120],flush=True)
    elif sys.argv[1]=='duzelt':
        # yanlış kişi çizilmiş figür: gövdesi kalır, başı öteki çizimdeki doğru başla değişir
        for x in sys.argv[2:]:
            k,e=x.split(':');o={'_ev1':'_ev2','_ev2':'_ev1'}[e];OZ[k+e]=dict(oz(k+o),kr=np.float32([50,90,0]));p,g,ka=sec(k,{'x':0});r,a=tak(k,k+o,g);yaz(k+e+'d',r,a);print(x,g,round(p,1),'ok')
    elif sys.argv[1]=='yeni':
        J=json.load(open(sys.argv[2]));YAS.update(J.get('yas',{}));ZOR|=set(J.get('zor',[]));say=J.get('say',{})
        for k,es in J['is'].items():
            try:yeni(k,es,say)
            except Exception as x:print('HATA',k,repr(x)[:200],flush=True)
    else:
        say={}
        for k in (HEP[int(sys.argv[2])::2] if sys.argv[1]=='hepsi' else sys.argv[1:]):
            try:uret(k,say)
            except Exception as x:print('HATA',k,repr(x)[:200],flush=True)
