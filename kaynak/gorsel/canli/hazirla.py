"""Portre hazırlayıcı: por/*.jpg -> por/canli/*.webp (maske+derinlik) + olcu.json
   n3.json: yüz noktaları, har/*.npz: ham derinlik ve kişi maskesi"""
import json,cv2,numpy as np,os,sys
N=json.load(open('n3.json'));OUT='motor/canli/';os.makedirs(OUT,exist_ok=True)
ESYA={'z_at','z_e_kilic','z_e_kup','z_e_kus','z_e_sandik','z_mektup','z_tas'}
KADIN=set('05 17 53 99'.split());KX=('x_K','x_L','x_M','x_Y2','x_Y3','x_dog','x_kir','x_mos','x_leh','x_alm','x_bat','x_bab','x_sar','x_hal','x_asi','x_asb','x_asc','x_mey','x_koy','x_har','x_seh','x_sul','x_tac','x_val','x_N13','x_O30','x_Q20','z_oteki','z_perdeci','z_prenses','z_siyah','z_sutnine','z_yazmaci','z_yd_hekim','z_yd_izci','z_yl_izsurme')
kadin=lambda k:k[:2] in KADIN or k.startswith(KX) or 'kadin' in k or 'kiz' in k.split('_')
cocuk=lambda k:'cocuk' in k or k.startswith(('bebek','x_Y'))
AGIZSIZ={'x_M11','z_kopek'};GOZSUZ={'z_yd_saatci':1}   # peçe, köpek; mercekli göz
ELLE=json.load(open('elle.json')) if os.path.exists('elle.json') else {}
cerceve=lambda k:not k.startswith(('x_','z_','rol_'))
def olc(k):
    P=np.array(N[k])[:,:2].astype(float);iL,iR=P[468],P[473];an=float(np.arctan2(*(P[263]-P[33])[::-1]));e=(iL+iR)/2
    ag=P[[13,14,78,308]].mean(0);r=max(np.hypot(*(iR-iL))/147.5,np.hypot(*(ag-e))/158)
    c,s=np.cos(-an),np.sin(-an);Q=(P-e)@np.array([[c,s],[-s,c]])/r+[478.5,509]
    def goz(ic,dis,ust,alt,ir):
        a,b=Q[ic],Q[dis];m=(a+b)/2;hw=abs(a[0]-b[0])/2*1.2;sl=(b[1]-a[1])/(b[0]-a[0])*hw*.8
        yu=Q[ust,1].min();yd=Q[alt,1].max()
        if k.startswith('bebek'):yd+=5
        elif 'cocuk' in k:yd+=2.5
        ky=m[1]-1.2
        return [m[0],hw,Q[ir,0],Q[ir,1],ky,sl,max(3,ky-yu-1.8),max(3,yd-ky+3)]
    L=goz(133,33,[160,159,158],[144,145,153],468);R=goz(362,263,[385,386,387],[380,374,373],473)
    kas=[Q[[107,55]].mean(0),Q[[105,52]].mean(0),Q[[336,285]].mean(0),Q[[334,282]].mean(0)]
    x0,x1=Q[78],Q[308];y0=Q[[13,14],1].mean();yk=(x0[1]+x1[1])/2;hw=(x1[0]-x0[0])/2*1.17
    A=[(x0[0]+x1[0])/2*.5+Q[13,0]*.5,hw,yk,y0,(x1[1]-x0[1])/2,Q[2,1],max(Q[152,1],y0+70)]
    return dict(e=e.tolist(),r=r,an=an,goz=L+R,kas=[float(v) for q in kas for v in q],ag=A,P=P)
def maske(k):
    z=np.load(f'har/{k}.npz');d=z['d'].astype(np.float32)/65535;s=z['s'].astype(np.float32)/255;h,w=d.shape
    t=cv2.threshold((d*255).astype(np.uint8),0,255,cv2.THRESH_OTSU)[0]/255
    # eşik yüzü ve boynu asla dışarıda bırakmasın
    Pq=(np.array(N[k])[:,:2]/2).astype(int);yuz=[d[min(max(Pq[i][1],0),h-1),min(max(Pq[i][0],0),w-1)] for i in(10,50,280,152,234,454,199)];cy=min(h-1,int(Pq[152][1]*1.0+18));yuz.append(d[cy,min(w-1,Pq[152][0])])
    yz=np.sort(yuz);ark=np.percentile(d[:h//3],12)
    if not cerceve(k) or 'o' in ELLE.get(k,{}):t=min(t,ark+(yz[1]-ark)*ELLE.get(k,{}).get('o',.62))
    if k in ELLE and 't' in ELLE[k]:t=ELLE[k]['t']
    m=((d>t)&((s>.03)|(cerceve(k)))|((s>.55)&(d>t*.7))).astype(np.uint8)
    if cerceve(k):
        # çerçeve şeridini, koltuk arkalığını ve duvardaki eşyayı ayıkla: göz hizasından aşağıda kişi maskesinin satır aralığı geçerli
        if not ELLE.get(k,{}).get('ust'):m[:13]=0
        else:m[:13,:90]=0;m[:13,-90:]=0
        q=cv2.dilate((s>.35).astype(np.uint8),np.ones((5,7),np.uint8));goz_=int(N[k][468][1]/2)+12;fx=int(N[k][1][0]/2)
        for y in range(goz_,h):
            a=np.nonzero(q[y])[0];b_=np.nonzero(m[y])[0]
            if len(a) and len(b_) and a[0]<fx<a[-1] and (a[-1]-a[0])>.6*(b_[-1]-b_[0]):m[y,:a[0]]=0;m[y,a[-1]+1:]=0
        if ELLE.get(k,{}).get('kemer'):   # arkadaki kemer/askılık: baş hizasında genişliği başla sınırla
            ch=int(N[k][152][1]/2);yg=abs(N[k][454][0]-N[k][234][0])/4;gn=yg*ELLE[k]['kemer']
            for y in range(goz_-25,ch+30):
                g=int(gn+max(0,y-ch)*1.2);m[y,:max(0,fx-g)]=0;m[y,fx+g:]=0
        m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
    n,l,st,_=cv2.connectedComponentsWithStats(m);m=(l==1+st[1:,4].argmax()).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));f=1-m;n,l,st,_=cv2.connectedComponentsWithStats(f)
    for i in range(1,n):
        if st[i,4]<350:m[l==i]=1
    # omuzdan aşağı gövde daralmaz: koyu zeminde yutulan kolu geri getir
    if cerceve(k) and not ELLE.get(k,{}).get('serbest'):
        cy=int(min(h-60,N[k][152][1]/2+45));L=R=None;b=17
        for y in range(cy,h):
            x=np.nonzero(m[y])[0]
            if not len(x):continue
            L=x[0] if L is None else min(L,x[0]);R=x[-1] if R is None else max(R,x[-1]);m[y,L:R+1]=1
    return d,m
def hazirla(k):
    o_=olc(k);d,m=maske(k);h,w=m.shape;b=17 if cerceve(k) else 4
    ic=np.zeros_like(m);ic[2:h-b,b:w-b]=1;S=h-(32 if cerceve(k) else 8)
    # derinlik: yüzey + kenara doğru yuvarlanma
    core=cv2.erode(m,np.ones((5,5),np.uint8));_,lab=cv2.distanceTransformWithLabels(1-core,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    yv,xv=np.nonzero(core);lt=np.zeros((lab.max()+1,2),int);lt[lab[yv,xv]]=np.c_[yv,xv];q=core==0;c=lt[lab[q]];dz=d.copy();dz[q]=d[c[:,0],c[:,1]]
    big=cv2.copyMakeBorder(m,0,200,200,200,cv2.BORDER_REPLICATE);dist=cv2.distanceTransform(big,cv2.DIST_L2,5)[:h,200:200+w];u=np.clip(dist/95,0,1)
    z=(cv2.bilateralFilter(dz.astype(np.float32),9,.06,5)-np.median(dz[m>0]))*.62+cv2.GaussianBlur(np.sqrt(1-(1-u)**2).astype(np.float32),(0,0),2.5)*.17-.17
    z=np.clip(cv2.GaussianBlur(z,(0,0),2),-.45,.25);Zk=cv2.resize(z,(120,140),interpolation=cv2.INTER_AREA)
    a=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.5)
    out=np.zeros((h+140,w),np.uint8);out[:h]=(a*255);out[h:,:120]=((Zk+.45)/.7*255).clip(0,255);out[h:,120:]=out[h:,119:120]
    cv2.imwrite(OUT+k+'.webp',out,[cv2.IMWRITE_WEBP_QUALITY,78])
    row=lambda y:(lambda x:[int(x[0]),int(x[-1])] if len(x) else [w//2-60,w//2+60])(np.nonzero(m[int(y)])[0])
    sL,sR=row(S);uL,uR=row(S-55);ust=int(np.nonzero(m.any(1))[0][0])
    tx=np.nonzero(m[17 if cerceve(k) and not ELLE.get(k,{}).get('ust') else 3])[0];tw=int(tx[-1]-tx[0]) if len(tx)>4 else 0;tc=int(tx[0]+tw/2) if tw else 0;kes=int(tw>125) if 'kes' not in ELLE.get(k,{}) else ELLE[k]['kes']
    # alt kenarda el/eşya varsa gövdeyi temiz taraftan uzat
    im=cv2.cvtColor(cv2.imread(f'por/{k}.jpg'),cv2.COLOR_BGR2YCrCb).astype(int);yz=np.array(N[k])[:,:2]/2;yn=[]
    for i in(50,280,205,425):
        a,b_=yz[i].astype(int);yn.append(im[max(0,b_-3):b_+4,max(0,a-3):a+4].reshape(-1,3).mean(0))
    yn=np.mean(yn,0);T=slice(S-58,S);cr=im[T];ten=(np.abs(cr[...,1]-yn[1])<9)&(np.abs(cr[...,2]-yn[2])<9)&(cr[...,0]>yn[0]*.45)&(m[T]>0)
    cx=(sL+sR)//2;tL,tR=ten[:,:cx].sum(),ten[:,cx:].sum();yan=0
    if cerceve(k) and max(tL,tR)>260 and min(tL,tR)<max(tL,tR)*.45:yan=32 if tL<tR else 64
    yan=ELLE.get(k,{}).get('yan',yan)
    def ilk(x):
        q=np.nonzero(m[int(h*.45):,x-1:x+2].min(1)==0)[0];return int(q[-1]+h*.45+1) if len(q) else int(h*.45)
    yL,yR=ilk(b+4),ilk(w-b-5)
    R=lambda v:[round(float(x),1) for x in v]
    p=[*R(o_['e']),round(o_['r'],3),round(o_['an'],3),R(o_['goz']),R(o_['kas']),R(o_['ag']),[S*2,sL*2,sR*2,uL*2,uR*2,b*2,ust*2,kes,yL*2,yR*2,tc*2,tw*2],(1 if kadin(k) else 0)+(2 if cocuk(k) else 0)+(4 if k in AGIZSIZ else 0)+(8 if k in GOZSUZ else 0)+yan]
    if k in ELLE and 'p' in ELLE[k]:
        for i,v in ELLE[k]['p'].items():p[int(i)]=v
    return p
if __name__=='__main__':
    L=[k for k in sorted(N) if k not in ESYA and os.path.exists(f'har/{k}.npz')]
    if len(sys.argv)>1:L=[k for k in L if k in sys.argv[1:]]
    T=json.load(open('olcu.json')) if len(sys.argv)>1 and os.path.exists('olcu.json') else {}
    for k in L:T[k]=hazirla(k)
    json.dump(T,open('olcu.json','w'),separators=(',',':'));print(len(L),'hazır',os.path.getsize('olcu.json'))
