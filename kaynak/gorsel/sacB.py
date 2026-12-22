# kadın saçları: [ölçek, saç çizgisi y'si (hücre 512), yüz çizgisi silinecek yarı genişlik]
import cv2,numpy as np,json,os
from scipy import ndimage as nd
f5=512/483
H={'00':(.70,105,0),'01':(.70,108,0),'02':(.60,155,1),'03':(.70,113,0),'10':(.62,180,1),'11':(.62,170,1),'12':(.71,142,0),'13':(.72,127,0),'20':(.60,152,1),'21':(.62,147,1),'22':(.72,108,0),'23':(.72,109,0),'30':(.72,106,0),'31':(.72,116,0),'32':(.62,138,0),'33':(.72,106,0)}
CX=239;R=2.0;O={}
for n,(s0,hy,uc) in H.items():
    a=cv2.imread(f'k_H{n}.png');N=a.shape[0];f=a.astype(np.float32);s=s0/f5;hy=hy*f5;bg=np.median(f[:60].reshape(-1,3),0)
    # saydamlık: kahverengi saç zeminden koyuluğuyla ayrılır
    L=f@np.float32([.114,.587,.299]);Lb=bg@np.float32([.114,.587,.299]);sat=f[...,2]-f[...,0]
    A=np.clip(np.maximum((Lb-L-16)/42,(sat-14)/26),0,1);yy,xx=np.mgrid[0:N,0:N]/4.;dx=np.abs(xx-256)
    kalin=cv2.dilate(cv2.morphologyEx((A>.5).astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17))),np.ones((7,7)));l,k=nd.label(kalin);z=np.bincount(l.ravel());z[0]=0;kalin=(z[l]>3000)
    sil=(~kalin)&(dx<(88 if not uc else 100)*f5)&(yy>hy+45)
    if uc:sil&=(yy<hy+175)
    A=np.where(sil,0,A);l,k=nd.label(A>.3);z=np.bincount(l.ravel());z[0]=0;A=np.where((l>0)&(z[l]<700),0,A)
    solid=(cv2.erode((A>.95).astype(np.uint8),np.ones((3,3)))>0).astype(np.uint8);dd,lb=cv2.distanceTransformWithLabels(1-solid,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);yx=np.argwhere(solid>0);lut=np.zeros((lb.max()+1,2),int);lut[lb[solid>0]]=yx;p=lut[lb];g=L[p[...,0],p[...,1]]
    w=L[A>.95];md=np.median(w);lo,hi=np.percentile(w,5),np.percentile(w,97);g=np.where(g<md,.47-.37*(md-g)/max(md-lo,12),.47+.27*(g-md)/max(hi-md,12));g=np.clip(g,.05,.8)*255
    ys,xs=np.where(A>.05);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;t=np.dstack([g*A,A*255])[y0:y1,x0:x1].astype(np.float32);sc=s*R/4;t=cv2.resize(t,(round((x1-x0)*sc),round((y1-y0)*sc)),interpolation=cv2.INTER_AREA);v=np.where(t[...,1]>1,t[...,0]*255/np.maximum(t[...,1],1),0)
    e=[round(CX+(x0/4-256)*s,2),round(84+(y0/4-hy)*s,2),round((x1-x0)/4*s,2)];O['h_k'+n]=(np.clip(np.dstack([v,v,v,t[...,1]]),0,255).astype(np.uint8),e+e)
    if n not in('02','10','11','20'):
        # yüzle saç arasında arka plan görünmesin: başın arkasına koyu saç dolgusu
        top,al=70,(228 if n in('03','22','30') else 214 if n in('21','32') else 262);P=np.zeros((int((al-top)*2),240),np.float32)
        for q in range(P.shape[0]):
            yc=int(((top+q/2-84)/s+hy)*4)
            if 0<=yc<N:
                h_=np.where(A[yc]>.6)[0]
                if len(h_)>20:
                    a0,a1=h_.min(),h_.max();u=lambda v:(v/4-256)*s*2+120;P[q,max(0,int(u(a0))+14):max(0,int(u(a1))-14)]=1
        P=cv2.GaussianBlur(P,(0,0),4);P[:4]=0;kk=np.zeros_like(P);cv2.rectangle(kk,(6,0),(234,P.shape[0]-70),1,-1);cv2.ellipse(kk,(120,P.shape[0]-70),(114,60),0,0,360,1,-1);P*=cv2.GaussianBlur(kk,(0,0),3)
        gg=np.full(P.shape,34.);O['h_k'+n+'_a']=(np.dstack([gg,gg,gg,P*255]).astype(np.uint8),[CX-60.,float(top),120.]*2)
L=sorted(O,key=lambda n:-O[n][0].shape[0]);W=2048;A=np.zeros((5000,W,4),np.uint8);x=y=sh=0;M={}
for n in L:
    p,e=O[n];h,w=p.shape[:2]
    if x+w>W:x=0;y+=sh+2;sh=0
    A[y:y+h,x:x+w]=p;M[n]=['sac3',x,y,w,h]+e;x+=w+2;sh=max(sh,h)
for d in('docs','www'):cv2.imwrite(f'/home/claude/the-last-heir/{d}/kart/yz/sac3.webp',A[:y+sh],[cv2.IMWRITE_WEBP_QUALITY,86])
print(y+sh,os.path.getsize('/home/claude/the-last-heir/docs/kart/yz/sac3.webp')//1024);json.dump([M,{}],open('M_H.json','w'))
