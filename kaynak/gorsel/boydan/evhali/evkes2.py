# ev hâli levhalarından tek tek figür: cikev2/<ad>_ev<1|2>.webp (584x776, saydam)
import cv2,numpy as np,json,sys
from pymatting import estimate_alpha_cf,estimate_foreground_ml
G=json.load(open('gruplar2.json'));K3=np.ones((3,3),np.uint8);DOL='x_hal00_ev2 x_seh13_ev1 x_koy00_ev2 x_mos13_ev2 x_asi12_ev1 x_kir00_ev1 x_mey00_ev2 x_mey01_ev1'.split();ES={'x_asi12_ev1':4,'x_kir00_ev1':6,'x_mey00_ev2':5,'x_mey01_ev1':5};TEK=[]   # zemin renginde kumaş: iç boşluk aranmaz
def zemin(im):
    h,w=im.shape[:2];s=cv2.resize(im,(w//4,h//4),interpolation=3).astype(np.float32);H,W=s.shape[:2];y,x=np.mgrid[0:H,0:W].astype(np.float32);X=np.stack([np.ones_like(x),x/W,y/H,(x/W)**2,(y/H)**2,x*y/W/H],-1)
    m=np.zeros((H,W),bool);m[:8]=1;m[:H//5,:12]=1;m[:H//5,-12:]=1;ar=np.median(s[m],0);m=np.abs(s-ar).max(-1)<24
    for t in(16,10,8):C=np.linalg.lstsq(X[m],s[m],rcond=None)[0];z=X@C;m=np.abs(s-z).max(-1)<t
    return cv2.resize(z,(w,h),interpolation=1)
def kes(n):
    im=cv2.imread(f'ev/{n}.png');g=G[int(n[1:])];ek='_ev1' if n[0]=='a' else '_ev2';h,w=im.shape[:2]
    yb=h//2
    # iki sıra arası: en az dolu satır
    D=np.abs(im.astype(np.float32)-zemin(im)).max(-1);sat=(cv2.GaussianBlur(D,(0,0),1.5)>14)
    r=sat[h//2-60:h//2+60].sum(1);yb=h//2-60+int(np.where(r==r.min())[0].mean());M=np.zeros((h,w),bool);M[:]=sat
    for j,k in enumerate(g):
        if TEK and k not in TEK:continue
        sr,su=j//4,j%4;y0,y1=(0,yb) if sr==0 else (yb,h)
        def sinir(i):
            if i in(0,4):return (w*i)//4
            x=w*i//4;v=sat[y0:y1,x-110:x+110].sum(0)+np.abs(np.arange(220)-110)*.05;return x-110+int(v.argmin())
        x0,x1=sinir(su),sinir(su+1);c=im[y0:y1,x0:x1];z=zemin(c);d=cv2.GaussianBlur(np.abs(c.astype(np.float32)-z).max(-1),(0,0),1.2)
        m=cv2.morphologyEx((d>ES.get(k+ek,12)).astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5) if k+ek not in ES else (11,11),np.uint8))
        if k+ek in ES:
            m0=cv2.morphologyEx(cv2.morphologyEx((d>12).astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8)),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));q_,l_,s_,_=cv2.connectedComponentsWithStats(m0);t_=s_[1+s_[1:,4].argmax()];yc=int(t_[1]+.262*t_[3]);m[:yc]=m0[:yc];m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))|m0
        q,lb,st,_=cv2.connectedComponentsWithStats(m)
        if q<2:print('BOŞ',n,k);continue
        i=1+st[1:,4].argmax();m=(lb==i).astype(np.uint8)
        if k+ek in DOL and k!='x_koy00':
            r0=np.where(m.any(1))[0][-1]
            for yy_ in range(r0-14,r0+1):
                w_=np.where(m[yy_])[0]
                if len(w_):m[yy_,w_[0]:w_[-1]+1]=1
        q,lb,s2,_=cv2.connectedComponentsWithStats(1-m)
        for a in range(1,q):                       # kumaştaki küçük açık benekler dolar; kol arasındaki gerçek boşluk (zemin rengi) kalır
            b=lb==a
            if (k+ek in DOL and s2[a,4]<(30000 if k!='x_koy00' else 5000)) or s2[a,4]<60 or (np.median(d[b])>7.5 and s2[a,4]<4000):m[b]=1
        yy=np.where(m.any(1))[0];alt=yy[-1]
        dl=m[:,:].sum(1).astype(float)/np.maximum([np.ptp(np.where(r_)[0])+1 if r_.any() else 1 for r_ in m],1);gn=np.array([np.ptp(np.where(r_)[0])+1 if r_.any() else 0 for r_ in m]);ref=np.median(gn[max(0,alt-90):alt-50])
        while alt>yy[0]+.8*(yy[-1]-yy[0]) and (gn[alt]<.93*ref or dl[alt]<.80):alt-=1                                              # yırtık biten etek ucu düz kesilir
        # alt alt kenar: son birkaç satır atılır
        t=np.full(m.shape,.5);t[cv2.erode(m,K3,iterations=3)>0]=1;t[cv2.dilate(m,K3,iterations=2)==0]=0
        ic=cv2.distanceTransform(m,cv2.DIST_L2,5);dh=np.abs(c.astype(np.float32)-z).max(-1);bant=(ic<22)&(m>0)
        ym=cv2.GaussianBlur(cv2.dilate(dh,np.ones((13,13),np.uint8)),(0,0),3);oran=dh/np.maximum(ym,1);cf=c.astype(np.float32);fark=cf-z;kr=np.ptp(cf,axis=2);acik=((fark.max(-1)>5)&(kr>=9))|(fark.max(-1)>42)
        tepe=yy[0];sac=(np.arange(m.shape[0])[:,None]<tepe+.62*(alt-tepe));notr=(kr<16)&~acik                                           # zemin gibi yansız ve ondan parlak değil
        suph=bant&(oran<.42)&(ym>95)&notr&(kr<10)&sac&(cf.mean(-1)>182);t[suph]=.5;t[suph&(oran<.14)]=0;yak=cv2.dilate(suph.astype(np.uint8),np.ones((7,7),np.uint8))>0;t[yak&(t==1)&(oran<.8)&~((kr>38)|acik)]=.5
        gr=c.mean(-1).astype(np.float32);sd=np.sqrt(np.maximum(cv2.blur(gr*gr,(5,5))-cv2.blur(gr,(5,5))**2,0));fz=fark.mean(-1);asagi=np.arange(m.shape[0])[:,None]>tepe+.27*(alt-tepe)
        duz=(sd<4.5)&(cv2.blur(kr,(3,3))<11)&(fz>-14)&(fz<44)&asagi                                                             # figürün dibindeki parlak, düz, renksiz zemin
        ick=ic>9;ack=asagi&ick&(np.arange(m.shape[0])[:,None]>tepe+.5*(alt-tepe));ak=(np.median(cf.mean(-1)[ack])>158) if ack.sum()>800 else False   # açık renk kumaşta yalnız zeminin tam rengi silinir
        if ak:duz=duz&(ic<7)
        if k+ek in DOL:duz=duz&False;dh2=None
        zg=((((cv2.GaussianBlur(dh,(0,0),.9)<9)|duz))&(m>0)).astype(np.uint8);zg=cv2.morphologyEx(zg,cv2.MORPH_OPEN,K3);q3,l3,s3,_=cv2.connectedComponentsWithStats((zg&((ic<34)|(not ak))).astype(np.uint8))       # kol ile gövde arasında kalan zemin
        for a_ in range(1,q3 if k+ek not in DOL else 1):
            if s3[a_,4]>45:
                p_=l3==a_;t[cv2.dilate(p_.astype(np.uint8),K3,iterations=3)>0]=np.minimum(t[cv2.dilate(p_.astype(np.uint8),K3,iterations=3)>0],.5);t[p_]=0
        dis=cv2.distanceTransform((t>0).astype(np.uint8),cv2.DIST_L2,5);ince=(dis<13)&(kr<13)&(cf.mean(-1)>172)&(fz<48)&asagi&(ym>95);t[ince&(t==1)]=.5
        a=estimate_alpha_cf(c[...,::-1]/255.,t);sin=np.clip(oran*1.45-.1,0,1);par=np.clip(np.abs(np.minimum(fark,0)).max(-1)/np.maximum(ym,1)*1.45-.1,0,1);a=np.where(yak&notr&(ym>95),np.minimum(a,sin),a);a=np.where(ince,np.minimum(a,par),a);a=np.clip((a-.1)/.84,0,1);a[alt-5:]=0;n5,l5,s5,_=cv2.connectedComponentsWithStats((a>.25).astype(np.uint8));a=a*cv2.dilate((l5==1+s5[1:,4].argmax()).astype(np.uint8),K3,iterations=2);fg=estimate_foreground_ml(c/255.,a)*255;kn=a[...,None].clip(.12,1);bil=((c-z*(1-kn))/kn).clip(0,255);fg=np.where((a[...,None]<.97),.5*fg+.5*np.minimum(bil,fg+25),fg)
        xx=np.where((a>.5).any(0))[0];ust=np.where((a>.5).any(1))[0][0];hh=alt-5-ust;s=min(766/hh,576/(xx[-1]-xx[0]+1),1.32);ks=(a[ust:ust+int(.18*hh)]*np.arange(a.shape[1])).sum()/a[ust:ust+int(.18*hh)].sum()
        ox=292-ks*s;ox=min(max(ox,4-xx[0]*s),580-xx[-1]*s);A=np.float32([[s,0,ox],[0,s,777-(alt-5)*s]])
        pm=cv2.warpAffine(np.dstack([fg*a[...,None],a*255]).astype(np.float32),A,(584,776),flags=cv2.INTER_CUBIC if s>1 else cv2.INTER_AREA);al=pm[...,3].clip(0,255);r=np.dstack([(pm[...,:3]/np.maximum(al,1)[...,None]*255).clip(0,255),al]).astype(np.uint8);r[al<3]=0
        ad=k+ek
        import os
        if n not in('a00','b00') and k in G[0]:ad+='y'                    # ikinci kez üretilen (yedek)
        cv2.imwrite(f'cikev2/{ad}.webp',r,[cv2.IMWRITE_WEBP_QUALITY,84]);print(ad,round(s,2),'zemin',np.round(z.mean((0,1))).astype(int).tolist(),flush=True)
if __name__=='__main__':
    for n in sys.argv[1:]:
        if ':' in n:n,x=n.split(':');TEK[:]=[x]
        else:TEK[:]=[]
        kes(n)
