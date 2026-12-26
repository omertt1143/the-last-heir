from dort import *
P0=[(0,0),(480,0)]
def sakalbas(k,im,a,erken=0):
    """baş, saç, başlık, sakal: boyun ve kumaş hariç, kenarı yumuşak"""
    p=cv2.imread(f'par/{k}.png',0);h=np.isin(p,[1,2,3,4,5,6,7,8,9,10,11,12,13,17,18]);n,lb,st,_=cv2.connectedComponentsWithStats(h.astype(np.uint8));h=lb==1+st[1:,4].argmax()
    N_=np.array(N[k])[:,:2]/2;cy=int(N_[152][1]);cy=int(min(cy,(N_[468][1]+N_[473][1])/2+72)) if erken else cy;
    ust=np.zeros_like(h);ust[:int(N_[2][1])]=1
    kum=np.isin(p,[14,15,16]);t=np.full(h.shape,.5);t[cv2.erode(h.astype(np.uint8),np.ones((3,3)),iterations=4)>0]=1;t[cv2.dilate(h.astype(np.uint8),np.ones((3,3)),iterations=5)==0]=0
    y0=max(0,cy-60);s=estimate_alpha_cf(im[y0:,:,::-1]/255.,t[y0:]);m=np.zeros(h.shape,np.float32);m[y0:]=np.clip((s-.08)/.85,0,1)
    r=np.arange(h.shape[0])[:,None];g=ss(cy-22,cy-50,r.astype(np.float32));return np.maximum(m,g)*a if False else np.where(r<cy-50,a,np.maximum(m,g*a)*np.maximum(a,.0))
HUE=lambda L:np.degrees(np.arctan2(L[...,2],L[...,1]))%360
def sade(L,v,U,hd,kusak=None,or_=1.):
    w=v.astype(np.float32);C=hd
    L2=boya(L,w,C,or_,kr=.4)
    if kusak is not None:
        q=pol(U(kusak[0]),1.2)*w;L2=L2*(1-q[...,None])+boya(L,q,kusak[1],or_,kr=.4)*q[...,None]
    return L2
KUSAK={'xc_e00':[(-117,524),(-60,541),(20,537),(116,528),(118,584),(40,584),(-52,590),(-50,900),(-90,900),(-117,590)],
 'xc_e02':[(-108,547),(-60,553),(0,554),(60,548),(112,543),(112,585),(-40,590),(-36,900),(-84,900),(-90,592),(-108,590)],'xc_e32':[(-108,563),(0,559),(110,552),(110,585),(-40,592),(-36,900),(-84,900),(-90,592),(-108,592)]}
IC={'xc_e02':[(-50,225),(52,225),(47,265),(40,300),(20,350),(1,398),(-20,360),(-40,300),(-48,265)]}
BIL='xc_k01 xc_k21 xc_k13 xc_k23'.split()
ACIK={
'xc_w1':[(-42,234),(-40,255),(-16,276),(8,352),(32,278),(58,255),(62,234)],
'xc_w2':[(-54,234),(-50,255),(-25,270),(-6,276),(8,328),(22,276),(42,270),(68,255),(70,234)],
'xc_w3':[(-40,234),(-38,248),(-22,262),(-4,270),(6,296),(12,292),(18,268),(36,262),(52,248),(54,234)],
'xc_w4':[(-38,234),(-36,246),(-20,256),(0,262),(4,286),(16,286),(20,260),(38,254),(54,244),(56,234)],
'xc_w5':[(-58,234),(-52,260),(-30,282),(8,292),(46,282),(68,260),(74,234)],
'xc_w6':[(-66,236),(-58,268),(-30,290),(8,296),(46,290),(74,268),(82,236)],
'xc_w7':[(-34,240),(-30,256),(-8,278),(4,304),(14,304),(22,280),(44,256),(50,240)],
'xc_w8':[(-58,234),(-50,262),(-28,282),(8,288),(44,282),(66,262),(74,234)],
'xc_w9':[(-38,234),(-36,250),(-22,262),(-4,268),(8,305),(20,268),(38,262),(54,248),(56,234)],
'xc_w10':[(-42,236),(-40,250),(-26,264),(-6,274),(6,310),(10,310),(24,272),(42,262),(56,250),(58,236)],
'xc_w11':[(-62,234),(-58,256),(-36,282),(-12,292),(-6,318),(8,334),(22,318),(28,292),(52,282),(76,256),(80,234)],
'xc_w12':[(-38,234),(-34,258),(-20,282),(8,360),(36,282),(50,258),(54,234)],
'xar_gogus':[(-36,232),(-32,252),(-18,263),(0,267),(18,263),(32,252),(36,232)],
'xar_lamel':[(-34,234),(-30,262),(-12,272),(-2,286),(4,286),(14,272),(30,262),(36,234)],
'xar_zincir':[(-62,236),(-52,262),(-20,285),(-6,305),(4,305),(20,285),(52,262),(60,236)],
'xc_m1':[(-46,232),(-42,250),(-28,282),(-18,302),(-8,335),(0,354),(10,330),(16,300),(28,278),(42,250),(46,232)],
'xc_m2':[(-56,232),(-52,255),(-25,278),(-20,300),(-8,312),(0,318),(12,310),(18,300),(22,278),(50,255),(56,232)],
'xc_m3':[(-48,232),(-46,250),(-34,264),(-14,272),(-2,294),(2,294),(10,272),(32,262),(48,248),(50,232)],
'xc_m4':[(-46,238),(-46,262),(-34,274),(-14,282),(-4,306),(4,306),(10,282),(32,276),(44,262),(46,238)],
'xc_m5':[(-44,232),(-42,254),(-30,278),(-18,304),(-6,330),(0,346),(4,322),(14,300),(28,276),(42,256),(46,232)],
'xc_m6':[(-50,236),(-46,262),(-34,288),(-20,310),(-6,345),(2,366),(8,345),(20,308),(34,286),(46,262),(50,236)],
'xc_m7':[(-48,232),(-46,256),(-32,280),(-18,304),(-4,340),(2,340),(14,304),(34,280),(46,256),(50,232)],
'xc_m8':[(-50,232),(-46,252),(-34,264),(-16,272),(-4,298),(2,300),(14,272),(34,264),(46,250),(48,232)],
'xc_m9':[(-44,232),(-44,250),(-28,264),(-12,272),(-6,290),(4,290),(10,272),(28,264),(44,248),(46,232)],
'xc_m10':[(-48,234),(-46,252),(-34,266),(-16,274),(-4,306),(4,306),(16,274),(34,264),(50,250),(52,234)],
'xc_m11':[(-60,234),(-58,258),(-42,280),(-22,296),(-14,325),(0,335),(16,325),(24,296),(42,284),(58,262),(60,234)],
'xc_m12':[(-44,238),(-42,256),(-26,276),(-6,288),(0,312),(6,312),(10,284),(28,274),(46,256),(48,238)]}
def uret(k,g,poly=None,**o):
    im,F,a=matla(k,e0=o.get('e0',1),ekle=o.get('ekle',()),siki=o.get('siki',0));h=im.shape[0];kd={'m':'e','r':'e','w':'k'}.get(g[3],g[3]);hk=g[3] in 'mrw';hg=hk or (g[3]=='k' and g not in BIL[1:])
    if o.get('temiz'):
        q=cv2.morphologyEx((a>.4).astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(o['temiz'],)*2));n_,lb,st_,_=cv2.connectedComponentsWithStats(q);q=(lb==1+st_[1:,4].argmax()).astype(np.uint8);q=G(cv2.dilate(q,np.ones((5,5),np.uint8)).astype(np.float32),(0,0),1)
        a=np.where((np.arange(h)[:,None]>o.get('temy',0)),a*q,a)
    for p in o.get('sil',[]):
        z=np.zeros(a.shape,np.uint8);cv2.fillPoly(z,[np.int32(p)],255,cv2.LINE_AA);a=a*(1-G(z,(0,0),.8).astype(np.float32)/255)
    if 'ornek' in o:
        v_=np.median(orn(im,o['ornek']),0);o['renk']=tuple(v_)
    if g=='xc_e13':
        c,ga,L,ku,or_,kol,dk,kem,U,s=e13(k,yaka=poly is None,ks=o.get('ks',1),ky=o.get('ky',0));f=o['kurk'];l=L[...,0]
        if o.get('kakim'):
            d=l-G(l,(0,0),9);ge=G(l,(0,0),9);ge=(ge-np.median(ge[ku>.5]))*.4
            yl=np.stack([np.clip(f[0]+ge+d*1.7,6,93),f[1]+0*l,f[2]+0*l],-1);n=tel()
            q=np.clip(G(rs.randn(H,W).astype(np.float32),(0,0),sigmaX=7,sigmaY=13)*38-.35,0,1);q=G(q*(1+.4*n),(0,0),sigmaX=.8,sigmaY=2.5)*o['kakim'];yl[...,0]*=1-q*.55
            L2=L*(1-ku[...,None])+yl*ku[...,None]
        else:L2=boya(L,ku,f,1.05,kr=.3)
        L2=boya(L2,or_*(1-kem),o['orta'],o.get('oo',.9),kr=.2);L2=boya(L2,kol,o.get('kol',o['orta']),.85,kr=.2);L2=boya(L2,dk,o['dis'],o.get('do',.75),kr=.35)
        if o.get('sirma'):
            y=l-G(l,(0,0),6);p=(ss(0,11,y)*(or_*(1-kem)+kol)*o['sirma'])[...,None];L2=L2*(1-p)+np.stack([L2[...,0]+9,0*l+10,0*l+34],-1)*p
        L2[...,1]+=kem*4;L2[...,2]+=kem*22;ku_=1
    else:
        s,ox,oy=yer(k,kd,o.get('ks',1),0,o.get('ky',0));ax=246.3 if kd=='e' else 239;U=lambda p:[(ox+s*(ax+x),oy+s*q) for x,q in p]
        c,ga=giysi(g,s,ox,oy,not hk);L=lab(c);v=ga>.6;H_=HUE(L);C=np.hypot(L[...,1],L[...,2]);l=L[...,0];u=(xx-ox)/s-ax;q=(yy-oy)/s
        if hg:
            L2=L.copy();t_=o.get('ton',(0,0,0));L2[...,0]=np.clip((L[...,0]-30)*o.get('kont',1.)+30+t_[0]*np.clip(L[...,0]/30,0,1),1,96);L2[...,1]=L[...,1]*o.get('dy',1.)+t_[1]*np.clip(L[...,0]/25,0,1);L2[...,2]=L[...,2]*o.get('dy',1.)+t_[2]*np.clip(L[...,0]/25,0,1)
            bk=G(ss(58,72,G(L[...,0],(0,0),1.))*ss(36,26,G(C,(0,0),1.)),(0,0),.8);bk=(bk)[...,None]*(1 if o.get('ton') else 0);L2=L2*(1-bk)+L*bk
        elif g in('xc_e00','xc_e02','xc_e10','xc_e20','xc_e30','xc_e32'):L2=sade(L,v,U,o['renk'],(KUSAK[g],o['kusak']) if 'kusak' in o else None,o.get('oran',1.))
        elif g=='xc_e22':
            yk_=pol(U([(-66,215),(-62,268),(-34,312),(-4,330),(4,330),(36,312),(64,268),(66,215)]),.8)*ss(42,56,l)*ss(30,20,C);gv=pol(U([(-60,226),(-100,250),(-153,304),(-150,322),(-122,372),(-110,425),(-108,500),(-122,560),(-128,900),(128,900),(122,560),(110,500),(112,425),(124,372),(152,322),(155,304),(102,250),(60,226)]),1.2)
            kt=gv*v*(1-yk_);L2=boya(L,kt,o['renk'],1.,kr=.4)
        elif g=='xc_e21':
            bey=pol(U([(-60,215),(60,215),(58,262),(36,304),(6,280),(-6,280),(-30,304),(-58,262)]),.8)*ss(16,9,C);ic=pol(U([(-60,268),(62,268),(70,420),(68,600),(66,660),(-66,660),(-66,420)]),1.2)*(1-bey)
            kl=np.maximum(pol(U([(-200,560),(-160,480),(-138,560),(-140,900),(-215,900)]),2),pol(U([(200,560),(163,480),(140,560),(140,900),(215,900)]),2))*(1-bey)
            sr=ss(28,40,H_)*ic*ss(20,30,l);icc=np.maximum(ic,kl);L2=boya(L,(1-icc-bey).clip(0,1)*v,o['renk'],o.get('oran',.9),kr=.4);L2=boya(L2,icc*v*(1-sr),o['ic'],.8,kr=.3);L2=boya(L2,sr*v,o.get('serit',(42,6,20)),.9)
            if 'beyaz' in o:L2=boya(L2,bey*v,o['beyaz'],.6)
        elif g in('xc_e01','xc_e33'):
            ks=pol(U([(-117,521),(-60,526),(10,530),(60,536),(118,536),(118,574),(94,900),(46,900),(40,582),(-117,584)] if g=='xc_e01' else [(-50,520),(60,512),(62,560),(58,900),(16,900),(12,560),(-50,566)]),1.2)*v
            sr=ss(44,54,G(H_,(0,0),.6))*ss(22,34,l)*(1-ks);w=(v-sr-ks).clip(0,1);L2=boya(L,w,o['renk'],o.get('oran',.95),kr=.3)
            if g=='xc_e33' and 'ic' in o:oi=np.maximum.reduce([pol(U([(-44,220),(44,220),(50,340),(60,420),(66,520),(62,900),(-62,900),(-62,520),(-56,420),(-48,340)]),1.2)]+[pol(U([(z*148,385),(z*160,420),(z*190,520),(z*205,900),(z*140,900),(z*138,430)]),1.5) for z in(-1,1)])*w;L2=boya(L2*(1-oi[...,None])+L*oi[...,None],oi,o['ic'],.95,kr=.3)
            L2=boya(L2,sr,o['altin'],.8,kr=.3) if 'altin' in o else L2;L2[...,1]-=sr*np.clip(L2[...,1]-5,0,99)*.75;L2[...,2]+=sr*3;L2=boya(L2,ks,o.get('kusak',(34,18,16)),.9,kr=.3)
        elif g=='xc_e23':
            sr=ss(9,18,C)*ss(12,24,l);bey=ss(9,5,C)*ss(45,60,l);w=v*(1-np.maximum(sr,bey*0));n=L.copy();n_l=l;bs=np.clip(G(bey,(0,0),1.1)*1.5,0,1);ast=pol(U([(-58,205),(58,205),(58,262),(12,312),(-12,312),(-58,262)]),1)*ss(26,46,G(l,(0,0),1.3))*ss(16,9,G(C,(0,0),1.3));l=l*(1-bs)+10*bs;n[...,0]=l*o.get('kat',1)+o['renk'][0];n[...,1]=o['renk'][1];n[...,2]=o['renk'][2];n[...,1:]*=np.clip((l[...,None]+6)/14,.45,1.25);w=w*(1-ast);L2=L*(1-w[...,None])+n*w[...,None];la_=np.stack([np.minimum(G(n_l,(0,0),1.3),86),0*l+1,0*l+7],-1);L2=L2*(1-ast[...,None])+la_*ast[...,None]
        elif g=='xc_e31':
            sr=ss(36,48,H_)*ss(18,28,l);bey=ss(16,10,C)*ss(45,60,l);w=v*(1-np.maximum(sr,bey));L2=boya(L,w,o['renk'],o.get('oran',1.1),kr=.3)
        elif g=='xc_e03':
            b=G(L[...,2],(0,0),.8);kz=pol(U([(-46,512),(58,502),(58,900),(12,900),(12,582),(-46,562)]),1)*ss(-2,5,G(L[...,1],(0,0),1.2))*ss(2,8,G(L[...,2],(0,0),1.2))
            st=np.maximum(pol(U([(-68,222),(-50,250),(-54,300),(-55,900),(-80,900),(-80,300)]),1),pol(U([(52,222),(72,250),(84,300),(86,900),(62,900),(60,300)]),1))
            wk=ss(13,-3,b)*v*(1-kz)*(1-st);wg=(v-wk-kz).clip(0,1);L2=boya(L,wk,o['renk'],.8,kr=.3) if o.get('renk') else L.copy()
            r=wg*(1-st)*(np.abs(u)<140)*o.get('sol',.5);br=np.stack([l*.62+3,0*l+o['renk'][1]*.4,0*l+20],-1) if o.get('renk') else L;L2=L2*(1-r[...,None])+br*r[...,None]
            if 'stola' in o:L2=boya(L2,st*v,o['stola'],1.1,kr=.3);p=(ss(1,9,l-G(l,(0,0),5))*st*v*o.get('ss',0))[...,None];L2=L2*(1-p)+np.stack([L2[...,0]+10,0*l+8,0*l+34],-1)*p
        elif g=='xc_k21':
            bey=ss(22,14,C)*ss(40,52,l)*(q<368);sr=ss(48,58,H_)*ss(24,34,l)*(1-bey)*(q>480);w=v*(1-np.maximum(sr,bey));L2=boya(L,w,o['renk'],.95,kr=.3);L3=L2.copy();L3[...]=np.float32([o['renk'][0],o['renk'][1],o['renk'][2]]);L3[...,0]+=(G(l,(0,0),3)-np.median(l[bey>.5]))*.25;yb_=pol(U([(-78,225),(80,225),(78,362),(-76,362)]),1.5)*v;L2=L2*(1-yb_[...,None])+L3*yb_[...,None]
        elif g=='xc_k13':
            ku=np.zeros((H,W),np.float32)
            for z in(-1,1):
                ku=np.maximum(ku,pol(U([(z*36,222),(z*60,228),(z*95,255),(z*120,285),(z*118,320),(z*100,370),(z*88,430),(z*72,480),(z*52,522),(z*28,522),(z*30,480),(z*36,400),(z*40,300)]),2.5))
                ku=np.maximum(ku,pol(U([(z*122,445),(z*160,438),(z*188,445),(z*198,480),(z*194,520),(z*182,500),(z*160,482),(z*146,520),(z*140,600),(z*118,600),(z*122,500)]),2.5))
            ku=ku*v;kem=pol(U([(-100,526),(100,526),(100,572),(-100,572)]),1)*ss(16,24,C)*ss(40,50,H_)*v;ort=pol(U([(-38,250),(38,250),(32,530),(-32,530)]),1.5)*(1-ku)*v
            f=o['kurk'];d=l-G(l,(0,0),9);ge=G(l,(0,0),9);ge=(ge-np.median(ge[ku>.5]))*.4;yl=np.stack([np.clip(f[0]+ge+d*1.7,6,93),f[1]+0*l,f[2]+0*l],-1)
            if o.get('kakim'):n=tel();qk=np.clip(G(rs.randn(H,W).astype(np.float32),(0,0),sigmaX=5,sigmaY=9)*28-.45,0,1);qk=G(qk*(1+.4*n),(0,0),sigmaX=.8,sigmaY=2.2)*o['kakim'];yl[...,0]*=1-qk*.6
            sr=ss(46,56,G(H_,(0,0),.6))*ss(28,40,l)*(1-ku)*(1-kem);L2=L*(1-ku[...,None])+yl*ku[...,None];w=(v-ku-kem-sr*.85-ort).clip(0,1);L2=boya(L2,w,o['renk'],.9,kr=.3);L2=boya(L2,ort*(1-sr*.8),o.get('ic',o['renk']),.9,kr=.3)
        elif g=='xc_k23':
            bey=ss(.25,.6,G(ss(26,14,G(C,(0,0),1.5))*ss(40,56,G(l,(0,0),1.5)),(0,0),2.5));sr=ss(48,62,H_)*ss(14,24,l);w=v*(1-np.maximum(sr,bey));L2=boya(L,w,o['renk'],.8,kr=.2);L2=boya(L2,bey*v*(q<352),(9,0,-2),.25)
    c=netle(bgr(L2),1,.3);n=tel();X=xx-DX;Y=yy-DY
    if 'uzun' in o:
        cc=np.arange(a.shape[1])[None];rr=np.arange(h)[:,None];uz=(np.abs(cc-240)>o.get('uzx',80))*ss(o['uzun']+8,o['uzun']-8,rr.astype(np.float32))*a
    else:uz=0
    B=np.maximum(sakalbas(k,im,a,o.get('erken',0)),uz);
    if o.get('firfir'):   # beyaz fırfır/yaka portreden kalsın
        Pf=np.array(N[k])[:,:2]/2;yL=lab(im.astype(np.float32));yy_,xx_=np.mgrid[:h,:im.shape[1]];fw_=np.hypot(*(Pf[454]-Pf[234]));pf=cv2.imread(f'par/{k}.png',0)
        fm=(G(yL[...,0],(0,0),1.5)>o.get('fl',40))&(G(np.hypot(yL[...,1],yL[...,2]),(0,0),1.5)<24)&(yy_>Pf[152][1]-fw_*.55)&(yy_<Pf[152][1]+fw_*o.get('fy',.42))&(np.abs(xx_-Pf[152][0])<fw_*o.get('fx',.75))&(a>.5)
        fm=cv2.morphologyEx(cv2.morphologyEx(fm.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((11,11),np.uint8)),cv2.MORPH_OPEN,np.ones((5,5),np.uint8));n_,lb,st_,_=cv2.connectedComponentsWithStats(fm);fm=np.isin(lb,[j for j in range(1,n_) if st_[j,4]>250]).astype(np.float32)
        B=np.maximum(B,G(fm,(0,0),1.1)*a)
    ga0=ga
    if g in('xc_m6','xc_m7','xc_m11','xc_w5'):   # kısa kolun içinden çıkan kol, yüzün ten renginde
        pr=cv2.imread(f'par/{k}.png',0);yl_=lab(im.astype(np.float32));P_n=np.array(N[k])[:,:2]/2;yy_,xx_=np.mgrid[:h,:im.shape[1]]
        tm=(pr==1)&(yy_>P_n[1][1]-25)&(yy_<P_n[1][1]+12)&(np.abs(xx_-P_n[1][0])<70);ten=np.median(yl_[tm],0) if tm.sum()>50 else np.array([50,15,18])
        for z in(-1,1):
            d_={'xc_m11':28,'xc_w5':20}.get(g,24);m_=8 if g=='xc_w5' else 0;kb_=koy('v_beden_k' if kd=='k' else 'v_beden_e',s,ox+s*(z*d_+m_),oy,W,H);ka=kb_[...,3]/255*((u-m_-z*d_)*z>(100 if kd=='k' else 112))*(q>(440 if kd=='k' else 478));kr_=np.where(ka[...,None]>.02,kb_[...,:3]/np.maximum(kb_[...,3:]/255,.02),0)
            Lk=boya(lab(kr_.astype(np.float32)),(ka>.3)*1.,(ten[0]*.92,ten[1],ten[2]),1.1,kr=.3);kr_=bgr(Lk)*(1-.4*(ss(522,488,q) if kd=='k' else ss(560,512,q)))[...,None]
            ka=ka*(1-ga);c=(c*ga[...,None]+kr_*ka[...,None])/np.maximum(ga+ka,.004)[...,None];ga=ga+ka
        ga0=ga
    zr=o.get('zirh')
    if zr:
        zc=koy(zr,s,ox,oy,W,H);za=zc[...,3]/255;zc=np.where(za[...,None]>.02,zc[...,:3]/np.maximum(za,.02)[...,None],0);zc=netle(zc)*o.get('zk',.9)
        gl=G(za,(0,0),6);c=c*(1-.4*gl*(1-za))[...,None];oa_=za+ga*(1-za);c=(zc*za[...,None]+c*(ga*(1-za))[...,None])/np.maximum(oa_,.004)[...,None];ga=oa_;ga0=ga
    ta0=tuval(a);f0=tuval(F);par=tuval((np.isin(cv2.imread(f'par/{k}.png',0),[14,1,17])).astype(np.float32))
    if g=='xc_e13' and poly is None:s,ox,oy=yer(k,'e',o.get('ks',1),0,o.get('ky',0));u=(xx-ox)/s-246.3;q=(yy-oy)/s
    if g!='xc_e13' or poly is None:
        # yaka açıklığı: astar elbisenin kendi kumaşıdır, üstünde portrenin boynu ve iç gömleği görünür
        if hk or zr:
            yp=ACIK[zr or g];yb=pol(U([(yp[0][0],ust_ if 0 else 125)]+yp+[(yp[-1][0],125)]),.9)*np.where(q<232,G(par,(0,0),1.2)>.02,1)
        elif g in IC:yb=pol(U(IC[g]),.8)
        else:
            ob=koy(g+'_o',s,ox,oy,W,H)[...,3]/255;ust_=125 if o.get('erken') else 200;yb=pol(U([(-60,ust_),(60,ust_),(60,262),(14,302),(-10,302),(-60,262)]),.8)*(1-ob)*(q<304)
        if g in IC:
            ic_=np.median(orn(im,[(215,500,265,530)]),0);A=boya(lab(c),yb*ga*(q>300),(ic_[0]*.9,ic_[1],ic_[2]),.5);c=bgr(A)
        c=c*(1-(yb*(.12 if g in('xc_k22','xc_k30') else .45 if g not in IC else .3))[...,None])
        par=np.maximum(par,0) if not o.get('erken') else G(cv2.morphologyEx(par,cv2.MORPH_OPEN,np.ones((5,5),np.uint8)),(0,0),1.2);yb=yb if not o.get('erken') else yb*np.where(q<200,par>.02,1);par=np.maximum(par,(q>246)*(np.abs(u)<40)) if g in('xc_k22','xc_k30') else par;ta=ta0*yb*np.maximum(par,ss(.3,.7,ga))*ss(h-9,h-36,Y);c=c*(1-ta[...,None])+f0*ta[...,None];ga=np.maximum(ga,ta)
    if poly is not None:
        m=pol(P_(*(P0+[(480,o.get('yan',380))]+poly+[(0,o.get('yan',380))])),o.get('yum',1.));kb=o.get('kurkb')
        if kb:
            x0,x1,y0=kb;kur=(X<x0)|(X>x1);yk=np.clip(Y-440,0,99)/50
            ken=ss(y0+4,y0-32,Y+n*6+G(n,(0,0),3)*30)*ss(4,20,X+n*4-yk**2*22)*ss(478,460,X-n*4+yk**2*22);m=np.where(kur,ken,m)
            if 'dis_' in o:m=m*pol(P_(*o['dis_']),2.5)
        m=np.clip(np.maximum(m,tuval(B)/np.maximum(ta0,.02)*(ta0>.02)),0,1)
        if o.get('sinir'):m=pol(P_(*(P0+[(480,o.get('yan',380))]+poly+[(0,o.get('yan',380))])),o.get('yum',1.))
        if 'sustur' in o:ga=ustsil(ga,a,o['sustur'])
        c2,oa=bir(c,ga,F,a,m,o.get('golge',.4),6,5)
    else:c2,oa=bir(c,ga,F,B,np.ones((H,W),np.float32),o.get('golge',.45),6,5)
    return k,c2,oa
