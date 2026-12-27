from kf import *
import json
from pymatting import estimate_alpha_cf,estimate_foreground_ml
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
lab=lambda b:cv2.cvtColor((b/255.).astype(np.float32),cv2.COLOR_BGR2LAB)
bgr=lambda L:cv2.cvtColor(L.astype(np.float32),cv2.COLOR_LAB2BGR).clip(0,1)*255
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)).astype(np.float32)
H,W=776,584;YY,XX=np.mgrid[:H,:W].astype(np.float32)
CIL=[1,2,3,4,5,6,7,10,11,12]
def pol(p,yum=1.,h=H,w=W):
    m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.int32(np.array(p)*16)],255,cv2.LINE_AA,4);return G(m/255.,yum) if yum else m/255.
def bas(k,o):
    """karşıya çevrilmiş portre: renk, saydamlık, bölge (512)"""
    f=f'ara/{k}_{o.get("olc",2.7)}_{o.get("oran",1.)}_{o.get("vy",-.12)}.npz'
    if os.path.exists(f):z=np.load(f);return z['c'],z['a'],z['q'],z['P'],z['y']
    im=cv2.imread(R+k+'.jpg');P=nokta(im);c0,c,y=cevir(im,P,o.get('olc',2.7),o.get('oran',1.),o.get('vy',-.12));P=nokta(c);q=bolge2(c,P)
    a=np.maximum(arka(c),0);e=q[...,1:].sum(-1);kes=(a>.5)|(e>.7);kes=cv2.morphologyEx(kes.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
    n,lb,st,_=cv2.connectedComponentsWithStats(kes);kes=(lb==1+st[1:,4].argmax()).astype(np.uint8)
    t=np.full(a.shape,.5);t[cv2.erode(kes,np.ones((3,3)),iterations=5)>0]=1;t[cv2.dilate(kes,np.ones((3,3)),iterations=7)==0]=0
    al=estimate_alpha_cf(c[...,::-1]/255.,t);al=np.clip((al-.06)/.88,0,1);fg=estimate_foreground_ml(c/255.,al)*255
    np.savez(f,c=fg.astype(np.float32),a=al.astype(np.float32),q=q.astype(np.float16),P=P,y=np.array(y));return bas(k,o)
def govde(d):
    f=f'ara/g_{d}.npz'
    if os.path.exists(f):z=np.load(f);return z['c'],z['a'],z['q'],z['P']
    r=cv2.imread(R+f'boy/{d}.webp',-1);a=r[...,3]/255.;c=r[...,:3].astype(np.float32);v=(c*a[...,None]+128*(1-a[...,None])).astype(np.uint8)
    b=cv2.resize(v[:460],None,fx=2,fy=2,interpolation=2);P=nokta(b)/2;q=bolge(v,P,2.6);np.savez(f,c=c,a=a.astype(np.float32),q=q.astype(np.float16),P=P);return govde(d)
def ten_(L,q,P):
    m=(q[...,1]>.8)&(np.arange(L.shape[0])[:,None]>P[1][1]-20)&(np.arange(L.shape[0])[:,None]<P[2][1]+10);return np.median(L[m],0)
def anahtar(L,o):
    """hue aralığı (derece), en az doygunluk, L aralığı → yumuşak maske"""
    C=np.hypot(G(L[...,1],.8),G(L[...,2],.8));h=np.degrees(np.arctan2(G(L[...,2],.8),G(L[...,1],.8)))%360
    if 'bk' in o:                                                     # mavi/mor kumaş: b* düşük olan her şey (sırma ve kürk sarıdır, dışarıda kalır)
        m=ss(o['bk'][1],o['bk'][0],G(L[...,2],.7))
        if 'pd' in o:m*=1-pol(o['pd'],1.5)
        if 'l1' in o:m*=ss(o['l1']+6,o['l1']-6,G(L[...,0],.7))
        return m
    m=np.zeros((H,W),np.float32)
    for (h0,h1) in o['h']:
        d=np.abs((h-(h0+h1)/2+180)%360-180);m=np.maximum(m,ss((h1-h0)/2+8,(h1-h0)/2-4,d))
    m*=ss(o.get('c',4)-2,o.get('c',4)+2,C)
    if 'cm' in o:m*=ss(o['cm']+3,o['cm']-3,C)
    l=G(L[...,0],.8);m*=ss(o.get('l1',101)+4,o.get('l1',101)-4,l)
    if 'l0' in o:m*=ss(o['l0']-4,o['l0']+4,l)
    if 'p' in o:m*=pol(o['p'],o.get('py',1.5))
    if 'pd' in o:m*=1-pol(o['pd'],1.5)
    return m
def el(c,L,a,tn,P,o):
    """eller: gövdenin altında, donör yüzünün tenine yakın bölgeler"""
    y0=o.get('ely',int(P[152][1])+290);d=np.abs(L[...,1]-tn[1])/9+np.abs(L[...,2]-tn[2])/11;m=(d<1.9)&(L[...,0]>22)&(YY>y0)&(a>.5)&(np.abs(XX-292)>o.get('elx',95))&(np.abs(XX-292)<o.get('elu',400))
    m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8));n,lb,st,_=cv2.connectedComponentsWithStats(m);s=np.zeros((H,W),np.uint8)
    for z in(0,1):
        k=[i for i in range(1,n) if (st[i,0]+st[i,2]/2>292)==bool(z)]
        if k:s|=(lb==max(k,key=lambda i:st[i,4])).astype(np.uint8)
    s=cv2.morphologyEx(s,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));return G(cv2.dilate(s,np.ones((3,3),np.uint8)),1.)
def tenboya(L,m,s,t,g=1.):
    dl=(t[0]-s[0])*g;X=L.copy();X[...,0]=np.clip(L[...,0]*(1+dl/max(s[0],1)),0,100);ks=np.hypot(t[1],t[2])/max(np.hypot(s[1],s[2]),1)
    X[...,1]=L[...,1]*np.clip(t[1]/max(s[1],3),.5,1.6);X[...,2]=L[...,2]*np.clip(t[2]/max(s[2],3),.5,1.6);return L*(1-m[...,None])+X*m[...,None]
def renkboya(L,m,t,kt=.5):
    """m bölgesinin ortasını t rengine taşır; ışık gölge kalır"""
    w=m>.5
    if w.sum()<50:return L
    s=np.median(L[w],0);X=L.copy();X[...,0]=np.clip(L[...,0]*(max(t[0],4)/max(s[0],4)),0,97);X[...,0]=np.where(X[...,0]>t[0]*1.7+4,t[0]*1.7+4+(X[...,0]-t[0]*1.7-4)*.5,X[...,0]);r=np.clip((L[...,0]+6)/(s[0]+6),.35,1.5)**kt
    X[...,1]=t[1]*r;X[...,2]=t[2]*r;return L*(1-m[...,None])+X*m[...,None]
def yap(k,o,dbg=None):
    c,al,q,P,y=bas(k,o);gc,ga,gq,gP=govde(o['g']);gL=lab(gc);cL=lab(c)
    gc,ga,gq,gP=[x.copy() for x in (gc,ga,gq,gP)];s=float(np.exp(np.mean([np.log(np.hypot(*(gP[i]-gP[j])[:2])/np.hypot(*(P[i]-P[j])[:2])) for i,j in((10,152),(234,454),(33,263),(168,152))])))*o.get('olcek',1.)   # baş, gövdenin kendi başı kadar
    ust_=np.where((al[:int(P[1][1])]>.5).sum(1)>6)[0];ust_=ust_[0] if len(ust_) else 0;asg=int(max(0,8-(gP[152][1]-s*(P[152][1]-ust_))));o=dict(o)
    if asg:                                                            # yüksek başlık: figür aşağı kayar
        gc=np.roll(gc,asg,0);ga=np.roll(ga,asg,0);gq=np.roll(gq,asg,0);gc[:asg]=0;ga[:asg]=0;gq[:asg]=0;gq[:asg,:,0]=1;gP[:,1]+=asg;gL=lab(gc);kd=lambda p:[(x,y+asg) for x,y in p]
        for n_ in('gsil','gtut','bsil','acik'):
            if n_ in o:o[n_]=[kd(p) for p in o[n_]]
        for n_ in('zemin','lek'):
            if n_ in o:o[n_]=[(kd(p),r) for p,r in o[n_]]
    hed=gP[152][:2]+np.array(o.get('kay',(0,0)));A=np.float32([[s,0,hed[0]-s*P[152][0]],[0,s,hed[1]-s*P[152][1]]])
    wp=lambda x,b=0:cv2.warpAffine(G(x,.38/s) if s<.8 else x,A,(W,H),flags=cv2.INTER_CUBIC,borderValue=b)
    q=q.astype(np.float32);yb=q[...,17]+q[...,18]                       # boyun, kumaş
    yb=q[...,17];ku=q[...,18];ks=np.clip(1-yb-ku,0,1)
    r5=np.arange(512)[:,None];ks=np.where(r5<P[1][1],1,ks) if not o.get('omuz') else ks
    TUL=None;cy0=int(P[152][1]);fh_=P[152][1]-P[10][1];by=slice(max(0,int(cy0-.35*fh_)),cy0);yan_=np.abs(np.arange(512)[None]-P[152][0])>.42*np.ptp(P[:,0])
    tm_=(q[...,14]+q[...,0]>.5)&(al>.45)&yan_
    if k[:2]=='x_' and o.get('mod')!='yuz' and (not o.get('mod') or o.get('tultut')) and o.get('tul',1) and tm_[by].sum()>900:
        vc=np.median(cL[by][tm_[by]],0);dd=np.abs(cL-vc);ben=(dd[...,0]<26)&(dd[...,1]<9)&(dd[...,2]<14);sm=((tm_|(ben&(al>.4)&yan_))&(r5>cy0-6)).astype(np.uint8);sm=cv2.morphologyEx(sm,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8));sm=cv2.morphologyEx(sm,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
        TUL=G(sm,1.2)*al*ss(cy0+.62*fh_,cy0+.25*fh_,r5.astype(np.float32))
    ks=ss(.3,.7,G(ks,.8));cy=o.get('sacy',P[152][1]+.05*(P[152][1]-P[10][1]));ks=ks*ss(cy+6,cy-6,r5.astype(np.float32))
    if o.get('sac',1) and q[...,13].max()>.5:                          # çene altına inen saç: uçları tel tel incelerek biter
        im0=cv2.imread(R+k+'.jpg');P0=nokta(im0)[:468,:2];b_=np.ptp(P0,axis=0).max()*o.get('olc',2.7);c_=(P0.min(0)+P0.max(0))/2;son=256+512/b_*(im0.shape[0]-(c_[1]+o.get('vy',-.12)*b_));fb=P[152][1]-P[10][1]
        son=min(son-3,P[152][1]+o.get('sacb',1.05)*fb,511);rs=np.random.RandomState(7);g_=cv2.GaussianBlur(rs.rand(1,512).astype(np.float32),(0,0),2.2)[0];g_=(g_-g_.min())/np.ptp(g_);uc=son-g_*fb*.32
        sm=(q[...,13]>.45).astype(np.float32);sm=sm*ss(0,-1,(r5-uc[None])/14)*np.where(r5>P[152][1]-.12*fb,ss(.24,.33,np.abs(np.arange(512)[None]-P[152][0])/np.ptp(P[:468,0])+(.5*(r5>P[152][1]+.04*fb) if o.get('onsac') else 0)),1);ks=np.maximum(ks,sm*(r5>cy-10))
    for p in o.get('ek',[]):ks=np.maximum(ks,pol(p,o.get('ekyum',1.2),512,512))
    for p in o.get('sil',[]):ks=ks*(1-pol(p,o.get('silyum',1.2),512,512))
    dol=cv2.dilate((q[...,1:].sum(-1)>.5).astype(np.uint8),cv2.getStructuringElement(2,(17,17)));
    if o.get('mod')=='yuz':ks=ss(.45,.75,G(cv2.erode((q[...,1:8].sum(-1)+q[...,10:13].sum(-1)).astype(np.float32),np.ones((3,3))),1.2))*(r5<P[152][1]+8)*ss(P[10][1]+(o.get('ust',.16)-.11)*(P[152][1]-P[10][1]),P[10][1]+o.get('ust',.16)*(P[152][1]-P[10][1]),r5.astype(np.float32))
    if o.get('kadin') and not o.get('mod'):                           # çene altı: yalnız yüzün kendi çizgisi, iki yanda saç
        ov_=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];oval=pol([(P[i][0],P[i][1]+1.5) for i in ov_],.9,512,512);fw_=np.ptp(P[:468,0]);dx_=np.abs(np.arange(512)[None]-P[152][0])/fw_+(.5*((q[...,13]>.55)&(r5>P[152][1]-o.get('sacust',-.04)*(P[152][1]-P[10][1]))) if o.get('onsac') else 0)
        orta=np.where(r5<P[152][1]+.06*(P[152][1]-P[10][1]),ss(.40,.34,dx_),ss(.29,.23,dx_))*ss(P[152][1]-.30*(P[152][1]-P[10][1]),P[152][1]-.22*(P[152][1]-P[10][1]),r5.astype(np.float32));ks=ks*(1-orta)+np.maximum(oval,0)*orta
    ba=ks*al*np.where(np.arange(512)[:,None]<P[152][1],G(dol,1.5),1);n,lb,st,_=cv2.connectedComponentsWithStats((ba>.3).astype(np.uint8));ba=ba*1.
    if not k.startswith('x_') and 'kadin' not in k and o.get('mod')!='yuz':          # çene yanındaki ince artıklar
        op=cv2.morphologyEx((ba>.4).astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(13,13)));ba=ba*np.where(r5>P[1][1]-10,G(cv2.dilate(op,np.ones((5,5),np.uint8)),1.),1)
    ba=ba*G(cv2.dilate((lb==1+st[1:,4].argmax()).astype(np.uint8),np.ones((3,3),np.uint8)),.6) if not o.get('parca') else ba
    pm=wp(c*ba[...,None]);BA=np.clip(wp(ba),0,1);BA0=BA
    for p in o.get('bsil',[]):BA=BA*(1-pol(p,.8))
    pm=pm*(BA/np.maximum(BA0,.004))[...,None];BC=np.where(BA[...,None]>.01,pm/np.maximum(BA,.01)[...,None],0).clip(0,255)
    if o.get('yuzten'):bl_=lab(BC);bl_=bl_+(ten_(gL,gq.astype(np.float32),gP)-ten_(cL,q,P))*o['yuzten'];BC=bgr(bl_)
    # portrenin boynu: donör kumaşının arkasında
    bn=ss(.3,.6,G(cv2.dilate(((yb+q[...,1:13].sum(-1))>.5).astype(np.uint8),np.ones((5,5),np.uint8)),1.))*(1-ss(.4,.7,G(ku,1.)))*al;BN=np.clip(wp(bn),0,1);BNc=np.where(BN[...,None]>.02,wp(c*bn[...,None])/np.maximum(BN,.02)[...,None],0).clip(0,255)
    # donör
    t=ten_(cL,q,P);g=ten_(gL,gq.astype(np.float32),gP);gq=gq.astype(np.float32);gb=1-gq[...,0]-gq[...,17]-gq[...,18];gb=ss(.3,.55,G(np.clip(gb,0,1),.7))
    if o.get('mod')=='tut' or o.get('mod')=='yuz':                     # donörün tülü/örtüsü kalsın, yalnız yüzü çıksın
        gb=ss(.4,.6,G(gq[...,1:13].sum(-1),.7)) if o['mod']=='tut' else np.zeros((H,W),np.float32)
    else:gb=np.maximum(gb,(YY<gP[1][1])*1.)
    zz=(YY<gP[152][1]+25)&(gq[...,0]>.4)&(not o.get('mod'));gb=np.maximum(gb,G(zz,.7))
    for p in o.get('gsil',[]):gb=np.maximum(gb,pol(p,1.))
    for p in o.get('gtut',[]):gb=gb*(1-pol(p,1.5))
    gb=cv2.dilate(gb,np.ones((o.get('gd',3),)*2));gt=ss(.35,.65,G(gq[...,17],.8))
    dt=np.abs(gL[...,1]-g[1])/8+np.abs(gL[...,2]-g[2])/9;v=((dt<1.7)&(gL[...,0]>25)&(YY>gP[152][1]-5)&(YY<gP[152][1]+(185 if k[:2]=='x_' else 110))&(np.abs(XX-gP[152][0])<(o.get('gx',135) if k[:2]=='x_' else 70)))|(gt>.5)
    if k[:2]=='x_':
        ga_,gb_,gl_=G(gL[...,1],1.2),G(gL[...,2],1.2),gL[...,0];v=v|((ga_>.42*g[1])&(ga_<1.7*g[1]+3)&(np.abs(gb_-g[2])<11)&(gl_>38)&(YY>gP[152][1]-5)&(YY<gP[152][1]+150)&(np.abs(XX-gP[152][0])<o.get('gx',105)))
    if o.get('genis'):v=v|((ga_>.22*g[1])&(ga_<1.8*g[1]+3)&(gb_>.4*g[2])&(gb_<1.55*g[2])&(gl_>38)&(YY>gP[152][1]-5)&(YY<gP[152][1]+o.get('gy',112))&(np.abs(XX-gP[152][0])<100))
    v=cv2.morphologyEx(v.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8));v=cv2.morphologyEx(v,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(9,9))) if k[:2]=='x_' else v;n,lb,st,_=cv2.connectedComponentsWithStats(v);i_=[i for i in range(1,n) if (gt[lb==i]>.5).sum()>30]
    if i_ and not o.get('dargt'):gt=np.maximum(gt,G(cv2.morphologyEx(np.isin(lb,i_).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(9,9))),2.4 if k[:2]=='x_' else 1.6))
    gt=gt*(1-gb)
    for lp,le in o.get('lek',[]):                                     # gövdede kalan ince parça (inci, küpe) temizliği
        m=(pol(lp,0)>.5)&((G(gL[...,0],.6)>le)|(gL[...,0]>le));m=cv2.dilate(m.astype(np.uint8),np.ones((5,5),np.uint8));gc=cv2.inpaint(gc.clip(0,255).astype(np.uint8),m,4,cv2.INPAINT_TELEA).astype(np.float32);gL=lab(gc)
    if o.get('mod')=='yuz':gt=np.maximum(gt,ss(.35,.65,G(gq[...,1:13].sum(-1),.8)))
    gE=el(gc,gL,ga,g,gP,o);L=gL
    if o.get('ciplak'):                                                # göğsü, kolları açık gövde: bütün ten tek seferde boyanır
        d_=np.abs(G(gL[...,1],1)-g[1])/11+np.abs(G(gL[...,2],1)-g[2])/13;m=((d_<1.9)&(gL[...,0]>20)&(YY>gP[152][1]-5)&(ga>.5)).astype(np.uint8);m=cv2.morphologyEx(cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8)),cv2.MORPH_CLOSE,np.ones((11,11),np.uint8))
        n,lb,st,_=cv2.connectedComponentsWithStats(m);m=np.isin(lb,[i for i in range(1,n) if st[i,4]>900]).astype(np.float32);gE=np.maximum(np.maximum(G(m,2.),gE),gt);gt=gt*0
    if o.get('mod')=='tut':
        hm=(q[...,13]>.8)&(al>.9);dh=ss(.4,.7,gq[...,13])*(YY<gP[152][1]+190)
        if hm.sum()>200:L=renkboya(L,dh,np.median(cL[hm],0),.5)
    for b in o.get('boya',[]):
        m=anahtar(gL,b)*(1-gE)*(1-gt)*(1-gb)
        if dbg is not None:dbg.append(m)
        L=renkboya(L,m,b['r'] if 'r' in b else np.median(cL[int(b['o'][1]):int(b['o'][3]),int(b['o'][0]):int(b['o'][2])].reshape(-1,3),0),b.get('kt',.5))
    gk=np.maximum(gt,0);kotu=False;L=tenboya(L,gE,g,t,o.get('teng',.9))
    nm=(yb>.8)&(al>.9)&(r5<P[152][1]+.35*(P[152][1]-P[10][1]))
    if nm.sum()>150 and (gt>.6).sum()>80:tn=np.median(cL[nm],0);tn=.75*tn+.25*t;tn[0]=min(tn[0],t[0]);kotu=np.hypot(*(np.median(cL[nm],0)-t)[1:])>9;tn=t*np.float32([.9,1,1]) if kotu else tn;gn=np.median(gL[(gt>.6)],0);L=tenboya(L*np.float32([1,1,1])+gt[...,None]*np.stack([L[...,0]*(o.get('boyL',1)-1),0*gt,0*gt],-1),gt,g,t,1.) if o.get('kadin') else tenboya(L,gt,gn,tn,.9);L[...,0]=L[...,0] if o.get('kadin') else np.where(L[...,0]>max(t[0],tn[0])+4,L[...,0]*(1-gt)+gt*(max(t[0],tn[0])+4+(L[...,0]-max(t[0],tn[0])-4)*.35),L[...,0])
    C=bgr(L)
    if o.get('golge',.35):go=cv2.warpAffine(G(BA,5),np.float32([[1,0,0],[0,1,7]]),(W,H));C=C*(1-o.get('golge',.35)*go*(YY>hed[1]-45)*(1-.6*gt))[...,None]
    if dbg is not None:dbg.append(gE)
    for p in o.get('acik',[]):                                        # kol ve parmak arasında kalan açık renk zemin artığı
        m=(pol(p,0)>.5)&(gL[...,0]>45)&(np.hypot(gL[...,1],gL[...,2])<17);ga=ga*(1-np.clip(G(cv2.dilate(m.astype(np.uint8),np.ones((3,3),np.uint8)),.6)*1.3,0,1))
    KA=ga*(1-gb)                                                      # donör, başsız
    # donör boynunun başla örtülü kalmayan boşluğu: boyun rengiyle doldur (yalnız çene altı)
    bos=pol(o['bos'],1.) if 'bos' in o else np.zeros((H,W),np.float32)
    if o.get('dar'):
        f=o['dar'];T=np.float32([[f,0,hed[0]*(1-f)],[0,f,(hed[1]-2)*(1-f)]]);p_=cv2.warpAffine(np.dstack([C*KA[...,None],KA,gt]).astype(np.float32),T,(W,H),flags=cv2.INTER_AREA);KA=p_[...,3];C=p_[...,:3]/np.maximum(KA,.004)[...,None];gt=p_[...,4]
    # sıra: portre boynu (arkada) → donör; donör boynu üstünde portre boynu çeneden aşağı sönerek
    son=ss(hed[1]+o.get('bs',46),hed[1]+o.get('bs',46)-26,YY);bw=(0 if (o.get('bnyok') or kotu) and not o.get('bnvar') else 1)*BN*son*(1-KA if o.get('kadin') else np.maximum(cv2.dilate(gt,np.ones((3,3))),1-KA))*(np.abs(XX-hed[0])<62)
    oC=C.copy();oA=KA.copy();nA=bw+oA*(1-bw);oC=(BNc*bw[...,None]+oC*(oA*(1-bw))[...,None])/np.maximum(nA,.004)[...,None];oA=nA
    # donörün açık yakasından görünen portre giysisi (donörün arkasında)
    if 'alt' in o:
        am=pol(o['alt'],1.,512,512)*al;AM=np.clip(wp(am),0,1);AMc=np.where(AM[...,None]>.02,wp(c*am[...,None])/np.maximum(AM,.02)[...,None],0).clip(0,255)
        nA=oA+AM*(1-oA);oC=(oC*oA[...,None]+AMc*(AM*(1-oA))[...,None])/np.maximum(nA,.004)[...,None];oA=nA
    for p,r in o.get('zemin',[]):                                     # en arkada düz koyu dolgu (başlık içi, saç arkası)
        z=pol(p,1.);nA=oA+z*(1-oA);oC=(oC*oA[...,None]+bgr(np.full((1,1,3),r,np.float32))*(z*(1-oA))[...,None])/np.maximum(nA,.004)[...,None];oA=nA
    if o.get('kadin') and not o.get('mod'):                           # çene ile gövdenin boynu arasındaki açıklık: gölgeli ten
        fw_=np.ptp(P[:468,0])*s;z=ss(.27,.23,np.abs(XX-hed[0])/fw_)*ss(hed[1]-26,hed[1]-20,YY)*ss(hed[1]+34,hed[1]+22,YY);nA=oA+z*(1-oA);f_=bgr((t*np.float32([.74,1,1]))[None,None].astype(np.float32));oC=(oC*oA[...,None]+f_*(z*(1-oA))[...,None])/np.maximum(nA,.004)[...,None];oA=nA
    if not o.get('mod') and o.get('ense',1):                           # saç/yaka ile boyun arasındaki boşluk: saçın koyusu
        tm=np.maximum(oA,BA)>.5;w_=o.get('ensx',66);x0,x1=int(hed[0]-w_),int(hed[0]+w_);z=np.zeros((H,W),np.float32)
        for y_ in range(int(hed[1]-46),int(min(H,hed[1]+75))):
            r_=np.where(tm[y_,x0:x1])[0]
            if len(r_)>1:z[y_,x0+r_[0]:x0+r_[-1]+1]=1
        z=z*(1-tm);z=cv2.morphologyEx(z.astype(np.float32),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(9,15)));z=G(cv2.dilate(z,np.ones((3,3),np.uint8)),1.2)*(1-np.maximum(oA,BA));z=np.clip(z*1.7,0,1)*ss(hed[1]-46,hed[1]-22,YY);hm=(q[...,13]>.8)&(al>.9);kc=np.median(cL[hm],0)*np.float32([.55,.8,.8]) if hm.sum()>400 else np.float32((11,4,7));kc[0]=min(kc[0],22)
        nA=oA+z*(1-oA);oC=(oC*oA[...,None]+bgr(np.full((1,1,3),kc,np.float32))*(z*(1-oA))[...,None])/np.maximum(nA,.004)[...,None];oA=nA
    if o.get('kadin') and o.get('mod')!='yuz' and not o.get('onsac'):  # omza inen saç gövdenin arkasında biter
        hs=ss(hed[1]+4,hed[1]+20,YY);tA=BA*(hs>.01);BA=BA*(1-hs);nA=oA+tA*(1-oA);oC=(oC*oA[...,None]+BC*(tA*(1-oA))[...,None])/np.maximum(nA,.004)[...,None];oA=nA
    if TUL is not None:                                                # portrenin tülü omuzun arkasına iner
        m_=TUL;tA=np.clip(wp(m_),0,1);tC=np.where(tA[...,None]>.02,wp(c*m_[...,None])/np.maximum(tA,.02)[...,None],0).clip(0,255);nA=oA+tA*(1-oA);oC=(oC*oA[...,None]+tC*(tA*(1-oA))[...,None])/np.maximum(nA,.004)[...,None];oA=nA
    if o.get('arka_'): # saç/tül gövdenin arkasında kalsın
        z=pol(o['arka_'],1.);on=BA*(1-z);ar=BA*z;nA=oA+ar*(1-oA);oC=(oC*oA[...,None]+BC*(ar*(1-oA))[...,None])/np.maximum(nA,.004)[...,None];oA=nA
    else:on=BA
    nA=on+oA*(1-on);oC=(BC*on[...,None]+oC*(oA*(1-on))[...,None])/np.maximum(nA,.004)[...,None]
    if o.get('dar'):                                                  # çocuk: gövde küçülür, figür alta hizalanır
        pass
    n,lb,st,_=cv2.connectedComponentsWithStats((nA>.15).astype(np.uint8));nA=nA*cv2.dilate((lb==1+st[1:,4].argmax()).astype(np.uint8),np.ones((3,3),np.uint8))
    if o.get('dar'):
        d_=int(H-(hed[1]-2+(H-hed[1]+2)*o['dar']));nA=np.roll(nA,d_,0);oC=np.roll(oC,d_,0);nA[:d_]=0
    if o.get('endam') is not None:oC,nA=endam(oC,nA,hed,np.ptp(P[:468,0])*s,(P[152][1]-P[10][1])*s,dict(o['endam'],ten=t))
    if o.get('parla') is not None:oC=parla(oC,nA,(P[:,:2]-P[152][:2])*s+hed,o['parla'])
    r=np.dstack([oC,nA*255]).clip(0,255).astype(np.uint8);return r
def goster(r,z=(150,150,150)):a=r[...,3:]/255.;return (r[...,:3]*a+np.array(z)*(1-a)).astype(np.uint8)

def endam(C,A,hed,fw,fh,e):
    """duruş: omuz daralır, bel incelir, göğüs dolgunlaşır, boyun biraz uzar (yalnız yetişkin)"""
    ch=hed[1];rows=range(int(ch+.9*fh),int(min(H-5,ch+2.8*fh)),6);m=[np.where(A[y]>.5)[0] for y in rows];cx=float(np.median([(x[0]+x[-1])/2 for x in m if len(x)]));cx=.6*cx+.4*hed[0]
    ys=[int(ch+k*fh) for k in(.75,.9,1.05)];gen=np.median([np.ptp(np.where(A[min(y,H-1)]>.5)[0]) for y in ys])/fw
    om=float(np.clip(e.get('om',2.55)/gen,e.get('enaz',.86),1.));by=e.get('boyun',7)
    y=np.arange(H,dtype=np.float32);ya=ch+.05*fh;yb=ch+.40*fh;sy=np.where(y<ya,y,np.where(y<yb+by,ya+(y-ya)*(yb-ya)/(yb+by-ya),y-by))
    t=(sy-ch)/fh;S=1+(om-1)*ss(.14,.56,t)*(1-.45*ss(1.9,3.2,t))                                  # bütün gövde
    g=np.exp(-((t-2.08)/.50)**2)*e.get('bel',.155);tw=.86*fw
    g=g-e.get('gen',.045)*np.exp(-((t-1.13)/.30)**2)*(e.get('gogus',.17)>0);X=XX-cx;u=np.abs(X/S[:,None]);h=1-ss(tw,tw+.62*fw,u);SX=X/S[:,None]/(1-g[:,None]*h);SY=np.repeat(sy[:,None],W,1)
    B=e.get('gogus',.17);gy=ch+1.13*fh;kx=cx+e.get('gx',0)
    d1=(SX+cx-kx)/(.80*fw);d2=(SY-gy)/(.52*fh);r2=d1**2+d2**2;w=np.where(r2<1,(1-r2)**2,0).astype(np.float32);SX=SX-(SX+cx-kx)*B*w;SY=SY-(SY-gy)*B*.8*w
    p=cv2.remap(np.dstack([C*A[...,None],A]).astype(np.float32),(SX+cx).astype(np.float32),SY.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT);a=p[...,3].clip(0,1);c=(p[...,:3]/np.maximum(a,.004)[...,None]).clip(0,255)
    if B:                                                                                          # hafif ışık ve göğüs altı gölgesi
        yy_=YY-by-gy;gl=np.zeros((H,W),np.float32)
        for z in(-1,1):
            q1=(XX-kx-z*.33*fw)/(.34*fw);gl+=.10*np.exp(-q1**2*1.3-((yy_+.02*fh)/(.17*fh))**2)-.20*np.exp(-q1**2*1.1-((yy_-.36*fh)/(.10*fh))**2)
        c=(c*(1+e.get('isik',1.)*gl)[...,None]).clip(0,255)
    if e.get('dek') and e.get('ten') is not None:                                                  # açık yakada hafif orta gölge; yalnız ten üstünde
        L=lab(c);tn=e['ten'];d_=np.abs(G(L[...,1],1)-tn[1])/9+np.abs(G(L[...,2],1)-tn[2])/10;m=((d_<1.6)&(L[...,0]>.62*tn[0])&(a>.9)).astype(np.uint8);m=G(cv2.erode(m,np.ones((3,3),np.uint8)),1.8)
        tt=(YY-by-ch)/fh;yk=ss(.62,.95,tt)*ss(1.35,1.2,tt);b_=m*(tt>.72)*(tt<1.2)*(np.abs(XX-kx)<.6*fw);kx2=float((XX*b_).sum()/max(b_.sum(),1)) if b_.sum()>300 else kx
        xx=(XX-kx2)/fw;gol=.19*np.exp(-(xx/.05)**2)+.08*np.exp(-(xx/.13)**2)-.05*np.exp(-((np.abs(xx)-.25)/.12)**2);gl_=(e['dek']*gol*yk*m)[...,None];c=(c*(1-gl_*np.float32([1.25,1.05,.72]))).clip(0,255)
    return c,a

def parla(C,A,Q,e):
    """ışık: sıcak anahtar ışık, kenar ışığı, canlı kumaş; gözler ve dudaklar belirgin"""
    L=lab(C);l=L[...,0];w=A>.5;ge=G(l*A,9)/np.maximum(G(A,9),.05);l2=l+(l-ge)*e.get('net',.28)
    x=np.clip(l2/100,0,1);x=x+e.get('kon',.16)*(x*(1-x)*(2*x-.62))*2.2;l2=np.clip(x*100,0,99)
    fw=np.ptp(Q[:468,0]);cx,cy=Q[1];k=np.exp(-(((XX-cx+.25*fw)/(1.25*fw))**2+((YY-cy-.55*fw)/(1.75*fw))**2));l2=l2*(1+e.get('isik',.13)*k*np.clip(1.25-l2/100,.3,1))
    L[...,0]=l2;st=1+e.get('renk',.14)*np.clip(np.hypot(L[...,1],L[...,2])/18,0,1);L[...,1]*=st;L[...,2]*=st;L[...,2]+=1.6*k
    # kenar ışığı
    d=cv2.distanceTransform((A>.6).astype(np.uint8),cv2.DIST_L2,5);nx=cv2.Sobel(G(A,3),cv2.CV_32F,1,0,ksize=5);nx/=max(np.abs(nx).max(),1e-3);r=np.exp(-(d/4.5)**2)*(d>.5)*np.clip(np.abs(nx)*2.2,0,1)*np.where(nx>0,1.,.6);r=G(r,1.)*e.get('kenar',1.)
    L[...,0]=np.minimum(L[...,0]+r*17,97);L[...,2]+=r*6
    yz_=e.get('yuz',1)
    if yz_:
        i=lambda ix,y=1.2:pol(Q[ix],y)
        dud=i([61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146]);L[...,1]+=dud*5.5*yz_;L[...,0]-=dud*1.5*yz_
        for ix in([33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7],[263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249]):
            g_=i(ix,.8);m=(G(L[...,0],3));L[...,0]=L[...,0]+g_*yz_*((L[...,0]-m)*.35+np.clip(L[...,0]-35,0,30)*.10)
            u=np.array([Q[j] for j in(ix[0:9])]);kir=np.zeros((H,W),np.uint8);cv2.polylines(kir,[np.int32((u+[0,-.6])*16)],False,255,1,cv2.LINE_AA,4);L[...,0]-=G(kir/255.,.7)*9*yz_
    if e.get('ask'):
        for ix,z in((50,-1),(280,1)):L[...,1]+=4.2*np.exp(-(((XX-Q[ix][0])/(.16*fw))**2+((YY-Q[ix][1]-.02*fw)/(.12*fw))**2))
        if len(Q)>473:
            for ix in(468,473):x_,y_=Q[ix]+np.array([-.016,-.018])*fw;L[...,0]=np.minimum(L[...,0]+46*np.exp(-((XX-x_)**2+(YY-y_)**2)/(.011*fw+.35)**2),98)
        # alt dudak ışıltısı
        x_,y_=(Q[14]+Q[17])/2;L[...,0]+=9*np.exp(-(((XX-x_)/(.055*fw))**2+((YY-y_)/(.016*fw))**2))
        # mücevher ve sırma pırıltısı
        ch_=np.hypot(L[...,1],L[...,2]);yr=ss(4,13,L[...,0]-G(L[...,0],4))*ss(52,68,L[...,0])*(YY>Q[152][1]+.12*fw);L[...,0]=np.minimum(L[...,0]+yr*11,98)
        # yumuşak ışıma
        b_=G(np.clip(L[...,0]-58,0,40)*A,9);L[...,0]=np.minimum(L[...,0]+b_*.17,98);L[...,2]+=b_*.05
    return bgr(L)
