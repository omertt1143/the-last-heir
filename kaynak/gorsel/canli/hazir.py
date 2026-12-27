"""Boydan figür -> canlı portre: resme hiç dokunmaz, yalnız yüz ölçüsü ve küçük derinlik çıkarır."""
import json,cv2,numpy as np,os,hazirla
B=sorted(f[:-5] for f in os.listdir('/tmp/yeni/www/por/boy'));N=json.load(open('cp/nok.json' if os.path.exists('cp/nok.json') else 'kf/nok.json'));O=json.load(open('kf/olcu.json'))
G=lambda a,s:cv2.GaussianBlur(a,(0,0),s);D='/tmp/yeni/www/por/boy/';AG=json.load(open('cp/agiz.json')) if os.environ.get('AG') else None;V={};Z={};W,H=584,776;TW,TH=60,70
def kafa(k):   # başın derinliği, resmin yerine
    o=O[k];e=cv2.imread(f'kf/por/{k}.webp',0).astype(np.float32);v=cv2.resize(cv2.erode((e[:560]>230).astype(np.uint8),np.ones((13,13))).astype(np.float32),(120,140),interpolation=cv2.INTER_AREA);v=(v>.99).astype(np.float32);d=e[560:,:120]
    q=np.array(N[k])[:,:2];ex,ey=(q[468]+q[473])/2;s=o['s'];M=np.float32([[4/s,0,ex-o['g'][0]/s],[0,4/s,ey-o['g'][1]/s]]);return cv2.warpAffine(d,M,(W,H)),cv2.warpAffine(v,M,(W,H))
for k in B:
    if k not in N:continue
    q=np.array(N[k]);hazirla.N[k]=(q*2).tolist();o=hazirla.olc(k);a=cv2.imread(D+k+'.webp',-1);assert a.shape[:2]==(H,W),k
    if AG and k in AG:   # ağız çizgisi: resimdeki gerçek dudak arası
        d_=AG[k][0];d_*=.62 if abs(d_)>=15 else .35 if abs(d_)>=10 else 0;o['ag'][3]+=d_;o['ag'][2]+=d_
    R=lambda v:[round(float(x),1) for x in v];r=o['r'];ex,ey=o['e']
    V[k]=[*R(o['e']),round(r,3),round(o['an'],3),R(o['goz']),R(o['kas']),R(o['ag']),[1552,40,1128,40,1128,2,0,0,1552,1552,0,0],(1 if hazirla.kadin(k) else 0)+(2 if hazirla.cocuk(k) else 0)+(4 if k in hazirla.AGIZSIZ else 0)+(8 if k in hazirla.GOZSUZ else 0)]
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);cx,cy=ex/2,ey/2;u=r/2   # u: 1 ölçü birimi kaç resim pikseli
    # ortak kafa kubbesi (derinliği olmayanlar için de)
    dm=np.sqrt(np.clip(1-((xx-cx)/(150*u))**2-((yy-cy-20*u)/(230*u))**2,0,1));bur=np.exp(-((xx-cx)/(26*u))**2-((yy-cy-75*u)/(48*u))**2);n=150+62*dm+16*bur
    if k in O and os.path.exists(f'kf/por/{k}.webp'):
        d,v=kafa(k);s1=max(3,9*u);w=G(v,s1);f=G(d*v,s1)/np.maximum(w,1e-3);w=np.clip((G(v,6*u)-.5)*2,0,1);n=n*(1-w)+np.where(v>.5,d,f)*w
    ch=cy+(o['ag'][6]-509)*u;t=np.clip((yy-ch+10*u)/(95*u),0,1);t=t*t*(3-2*t);n=np.maximum(n,110);n=n*(1-t)+165*t;Z[k]=cv2.resize(G(n.astype(np.float32),3),(TW,TH),interpolation=cv2.INTER_AREA)
L=list(V);nx=20;ny=-(-len(L)//nx);A=np.zeros((ny*TH,nx*TW),np.uint8)
for i,k in enumerate(L):A[i//nx*TH:i//nx*TH+TH,i%nx*TW:i%nx*TW+TW]=Z[k].clip(0,255);V[k].append(i)
cv2.imwrite('cp/derin.webp',np.dstack([A]*3),[cv2.IMWRITE_WEBP_QUALITY,88]);json.dump(V,open('cp/veri.json','w'),separators=(',',':'));print(len(L),A.shape,os.path.getsize('cp/derin.webp'),os.path.getsize('cp/veri.json'))
