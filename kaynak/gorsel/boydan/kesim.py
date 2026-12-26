# hazır 3x3 sayfa → kafa karşıya (gerekirse) → arka planı saydam tek tek webp
import sys,json,os;A=sys.argv[1:];sys.argv=sys.argv[:1]
import gemcev as Q,cv2,numpy as np,onnxruntime as ort
from pymatting import estimate_alpha_cf,estimate_foreground_ml
s=ort.InferenceSession('m/isnet.onnx');n=s.get_inputs()[0].name;os.makedirs('krs',exist_ok=True)
DP={'x_N12':[[(.225,.47),(.29,.435),(.36,.44),(.36,.62),(.2,.62),(.17,.55)]]}
DOLU=[]
def saydam(im):
    h,w=im.shape[:2];x=cv2.cvtColor(cv2.resize(im,(1024,1024)),4).astype(np.float32)/255-.5;y=s.run(None,{n:x.transpose(2,0,1)[None]})[0][0,0];i=cv2.resize((y-y.min())/(y.max()-y.min()),(w,h))
    b=np.median(np.concatenate([im[:40].reshape(-1,3),im[:200,:20].reshape(-1,3),im[:200,-20:].reshape(-1,3)]),0);d=np.abs(im.astype(np.float32)-b).max(2);d=cv2.GaussianBlur(d,(0,0),1)
    f=((i>.6)|((d>34)&(i>.15))|(d>62)).astype(np.uint8)
    # kol arasında kalan düz gri zemin
    D=im.astype(np.float32)-b;L_=D.mean(2);C=np.abs(D-L_[...,None]).max(2);g=cv2.cvtColor(im,6).astype(np.float32);sd=np.sqrt(np.maximum(cv2.blur(g*g,(5,5))-cv2.blur(g,(5,5))**2,0))
    z=((C<9)&(L_>-42)&(L_<26)&(sd<5.5)).astype(np.uint8);z[:int(h*.42)]=0;kk,ll,ss,_=cv2.connectedComponentsWithStats(z,connectivity=4)
    ok=[]
    for q in range(1,kk):
        if ss[q,4]<=45: continue
        x0,y0,ww,hh=ss[q,:4];Y=slice(max(0,y0-7),y0+hh+7);X=slice(max(0,x0-7),x0+ww+7);mm=(ll[Y,X]==q).astype(np.uint8);hk=(cv2.dilate(mm,np.ones((13,13),np.uint8))-cv2.dilate(mm,np.ones((5,5),np.uint8)))>0;P=im[Y,X].astype(np.float32)
        if hk.sum() and np.median(np.abs(P[hk]-np.median(P[mm>0],0)).max(1))>30: ok.append(q)
    ok=[q for q in ok if not .36<(ss[q,0]+ss[q,2]/2)/w<.64]
    z=np.isin(ll,ok).astype(np.uint8);z=cv2.dilate(z,np.ones((5,5),np.uint8))&((C<14)&(L_>-60)&(L_<34)).astype(np.uint8);cv2.imwrite('z.png',z*255)
    f=cv2.morphologyEx(f,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));f[z>0]=0;k,l,st,_=cv2.connectedComponentsWithStats(f);f=(l==1+st[1:,4].argmax()).astype(np.uint8)
    kk,ll,ss,_=cv2.connectedComponentsWithStats(1-f,connectivity=4)
    for q in range(1,kk):
        x0,y0,ww,hh,A_=ss[q]
        if x0==0 or y0==0 or x0+ww==w or y0+hh==h: continue
        Y=slice(max(0,y0-7),y0+hh+7);X=slice(max(0,x0-7),x0+ww+7);mm=(ll[Y,X]==q).astype(np.uint8);hk=(cv2.dilate(mm,np.ones((13,13),np.uint8))-cv2.dilate(mm,np.ones((5,5),np.uint8)))>0;P=im[Y,X].astype(np.float32);ic=np.median(P[mm>0],0)
        if A_<12 or .36<(x0+ww/2)/w<.64 or np.abs(ic-b).max()>40 or np.median(np.abs(P[hk]-ic).max(1))<30: f[ll==q]=1;z[ll==q]=0
    for p in DOLU: cv2.fillPoly(f,[(np.float32(p)*(w,h)).astype(np.int32)],1);cv2.fillPoly(z,[(np.float32(p)*(w,h)).astype(np.int32)],0)
    t=np.full((h,w),.5);t[cv2.erode(f,np.ones((3,3),np.uint8),iterations=3)>0]=1;t[cv2.dilate(f,np.ones((3,3),np.uint8),iterations=4)==0]=0;t[cv2.erode(z,np.ones((3,3),np.uint8))>0]=0;t[-6:]=np.where(f[-6:]>0,1,0)
    I=im[...,::-1]/255.;a=estimate_alpha_cf(I,t);F=estimate_foreground_ml(I,a)[...,::-1]*255;a=np.clip((a-.08)/.87,0,1);F=np.where(a[...,None]>.99,im,F);return np.dstack([F.clip(0,255),a*255]).round().astype(np.uint8)
S=json.load(open('gemini_sayfa.json'));L=[];ad=[]
for q in A:
    q,_,sec=q.partition(':');sec=sec.split(',') if sec else None;q=int(q);im=cv2.imread(f'uretim/n{q:02d}.jpg');h,w=im.shape[:2]
    for j,k in enumerate(S[q-1]):
        if sec and k not in sec: continue
        y,x=j//3,j%3;c=im[y*h//3:(y+1)*h//3,x*w//3:(x+1)*w//3].copy();g=Q.Z.yon(Q.Z.nokta(c));m=''
        if abs(g)>.13:c,_,g2=Q.yerinde(c,oran=1.1 if abs(g)>.3 else 1.);m=f'-> {g2:.2f}'
        # alttaki kesim çizgisi ve boş satır
        b=np.median(c[:40].reshape(-1,3),0);d=np.abs(c.astype(int)-b).max(2)>30;al=c.shape[0]
        while al>c.shape[0]-40 and d[al-1,60:-60].mean()<.35:al-=1
        DOLU[:]=DP.get(k,[]);r=saydam(c[:al-3]);cv2.imwrite(f'krs/{k}.webp',r,[cv2.IMWRITE_WEBP_QUALITY,93]);print(k,round(g,2),m,al,'kenar',(r[:,0,3]>30).sum(),(r[:,-1,3]>30).sum());a=r[...,3:]/255.;v=(r[...,:3]*a+np.array([120,92,70])*(1-a)).astype(np.uint8);v=cv2.resize(v,(440,int(440*v.shape[0]/v.shape[1])));v=cv2.copyMakeBorder(v,max(0,590-v.shape[0]),0,0,0,0,value=(70,92,120)[::-1])[-590:].copy();cv2.putText(v,k[:26],(6,18),0,.55,(255,255,255),1,16);L.append(v)
while len(L)%6:L.append(L[0]*0)
cv2.imwrite('son_levha.jpg',np.vstack([np.hstack(L[i:i+6]) for i in range(0,len(L),6)]),[1,88])
