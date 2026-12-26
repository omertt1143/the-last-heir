# krs (karşıdan) ve eski kod paketi → oyuna girecek tek ölçü: 584x776, yüz aynı boyda
import cv2,numpy as np,os,json,sys
import gemcev as Q
E='/home/claude/cikti/boydan_portreler';O='oyunluk';os.makedirs(O,exist_ok=True);n=0
yeni=sorted(f[:-5] for f in os.listdir('krs'));eski=[f[:-5] for f in sorted(os.listdir(E)) if f[:-5] not in yeni]
def sar(r):   # 584x776 tuval, altı hizalı
    h,w=r.shape[:2];o=np.zeros((776,584,4),np.uint8);r=r[-776:] if h>776 else r;h=r.shape[0];x=(584-w)//2
    if x<0:r=r[:,-x:-x+584];x=0
    o[776-h:,x:x+r.shape[1]]=r;return o
for k in yeni:cv2.imwrite(f'{O}/{k}.webp',sar(cv2.imread(f'krs/{k}.webp',-1)),[1,1,cv2.IMWRITE_WEBP_QUALITY,82])
atla=[]
for k in eski:
    r=cv2.imread(f'{E}/{k}.webp',-1);a=r[...,3:]/255.
    P=Q.Z.nokta((r[...,:3]*a+150*(1-a)).astype(np.uint8))
    if P is None:atla.append(k);continue
    P=np.array(P)[:,:2]/2;b=np.hypot(*(P[10]-P[152]));s=112/b
    p=r.astype(np.float32);p[...,:3]*=a;r2=cv2.resize(p,None,fx=s,fy=s,interpolation=3);al=np.maximum(r2[...,3:]/255,.004);r2[...,:3]/=al;r2=r2.clip(0,255).astype(np.uint8);cx=int(P[152][0]*s);cy=int(P[152][1]*s)
    ys=np.where((r2[...,3]>60).any(1))[0];ust=ys[0];alt=min(r2.shape[0],ust+760);r2=r2[ust:alt];h=r2.shape[0]
    o=np.zeros((776,584,4),np.uint8);x=292-cx;X0=max(0,x);X1=min(584,x+r2.shape[1]);o[776-h:,X0:X1]=r2[:,X0-x:X1-x];cv2.imwrite(f'{O}/{k}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,82]);n+=1
    if n<6:print(k,round(b),s,h)
print(len(yeni),n,atla)
def lev(K,d):
    L=[]
    for k in K:
        r=cv2.imread(f'{O}/{k}.webp',-1);r=cv2.resize(r,(187,248),interpolation=3);a=r[...,3:]/255.;v=(r[...,:3]*a+np.array([92,74,60])*(1-a)).astype(np.uint8);cv2.putText(v,k[:24],(2,10),0,.34,(255,255,255),1,16);L.append(v)
    while len(L)%14:L.append(L[0]*0)
    cv2.imwrite(d,np.vstack([np.hstack(L[i:i+14]) for i in range(0,len(L),14)]),[1,90])
E2=[k for k in eski if k not in atla];lev(E2[:98],'t1.jpg');lev(E2[98:],'t2.jpg')
