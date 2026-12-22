import cv2,numpy as np,sys,pickle
from scipy import ndimage as nd
h=sys.argv[1];SX,SY,Y0,Y1=float(sys.argv[2]),0,float(sys.argv[3]),float(sys.argv[4]) # yatay ölçek, yaka üstü, taban
CX=float(sys.argv[5]);D={};CT=float(sys.argv[6]) if len(sys.argv)>6 else 75
BEYAZ=('M21','M23','M31','F10','F20','F21','F23','F31','F32','F22')
ZOR2=dict(F20=[[(-178,580),(-183,610),(-180,645),(-172,660),(-140,664),(-134,640),(-133,600),(-140,578)]],
F32=[[(-176,585),(-182,620),(-178,655),(-172,676),(-134,676),(-126,640),(-125,600),(-132,580)],[(-66,256),(-52,246),(-44,236),(-40,231),(0,232),(0,270),(-12,298),(-40,294),(-55,283),(-64,268)]],
F22=[[(-70,258),(-60,250),(-48,239),(-44,232),(-38,229),(-30,221),(30,221),(38,229),(48,239),(48,300),(-70,300)]],
F30=[[(-70,259),(-62,252),(-50,243),(-45,236),(-36,227),(-30,222),(0,222),(-10,330),(-55,330),(-75,300)]],
F10=[[(-75,268),(-95,281),(-110,295),(-124,318),(-134,350),(-138,380),(-100,380),(-75,300)]])
DAR=dict(F31=.65,F21=.69);SX0=SX
ZOR=dict(M31=[(-55,275),(-59,262),(-60,248),(-57,237),(-50,229),(-40,224),(-25,219),(-5,216),(15,216),(30,219),(45,224),(56,231),(63,243),(65,256),(62,270),(55,280),(0,300),(-45,285)],
M21=[(-50,250),(-49,244),(-44,232),(-40,228),(-30,225),(0,224),(30,225),(43,229),(48,238),(51,250),(54,258),(0,275),(-53,264)],
M22=[(-60,258),(-55,248),(-49,238),(-44,229),(-35,224),(40,224),(48,229),(54,240),(59,251),(0,275)],
M23=[(-49,234),(-44,222),(-30,214),(0,212),(30,213),(44,220),(51,234),(0,262)])
U=3 # px / birim
for r in range(4):
    for c in range(4):
        SX=DAR.get(f'{h}{r}{c}',SX0);a=cv2.imread(f'k_{h}{r}{c}.png');H=a.shape[0];f=a.astype(np.float32)
        q=H//1219+1
        bd=np.concatenate([f[:40].reshape(-1,3),f[:,:40].reshape(-1,3),f[:,-40:].reshape(-1,3)]);bg=np.median(bd,0)
        g=cv2.GaussianBlur(f,(0,0),1.2);d=np.abs(g-bg).max(2);chan=(g-bg);notr=np.abs(chan-chan.mean(2,keepdims=True)).max(2)
        w=((d<13)|((chan.mean(2)>0)&(chan.mean(2)<42)&(notr<7)&False)).astype(np.uint8)
        l,n=nd.label(w);z=np.bincount(l.ravel());z[0]=0;ok=np.zeros(n+1,bool);main=np.unique(np.concatenate([l[0],l[:,0],l[:,-1],l[-1]]));ok[main]=1;ok[0]=0
        for i in np.where(z>1500)[0]:
            if not ok[i]:
                s=d[l==i]
                if s.mean()<5:ok[i]=1
        m=ok[l]
        # yükseltmenin beyaz halesi: zemine değen, zeminden açık ve renksiz ince şerit
        for it in range(10):
            e=cv2.dilate(m.astype(np.uint8),np.ones((3,3)))>0
            yeni=e&~m&(chan.mean(2)>-14)&(notr<9)
            if it>4:yeni&=(np.arange(H)[:,None]*1219/H>700)
            if not yeni.any():break
            m=m|yeni
        yy,xx=np.mgrid[0:H,0:H]*1219/H;ax=np.abs(xx-609.5);par=(chan.mean(2)>-12)&(notr<10)
        bol=((ax>70)&(ax<215)&(yy>210)&(yy<(560 if f'{h}{r}{c}' in BEYAZ else 660)))|((ax<60)&(yy>640)&(yy<900))
        s2=cv2.dilate(((d<13)&bol).astype(np.uint8),np.ones((25,25)))>0;m=m|(par&bol&s2)
        ys,xs=np.where(cv2.morphologyEx((d>40).astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5)))>0);sl=np.percentile(ys,99.98);ft=xs[ys>sl-H*.03];c0=(ft.min()+ft.max())/2;k=H/1219;sy=(Y1-Y0)/(1183-CT)
        zor=np.zeros((H,H),np.uint8)
        for PP in ([ZOR[f'{h}{r}{c}']] if f'{h}{r}{c}' in ZOR else [])+ZOR2.get(f'{h}{r}{c}',[]):cv2.fillPoly(zor,[np.int32([[x*k/SX+c0,sl-(Y1-y)*k/sy] for x,y in PP])],1)
        m=m&(zor==0);fg=(~m).astype(np.uint8);fg=cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((5,5)));l,n=nd.label(fg);z=np.bincount(l.ravel());z[0]=0;fg=(z[l]>6000).astype(np.uint8)
        solid=cv2.erode(fg,np.ones((9,9)));dd,lb=cv2.distanceTransformWithLabels(1-solid,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);yx=np.argwhere(solid>0);lut=np.zeros((lb.max()+1,2),int);lut[lb[solid>0]]=yx;p=lut[lb];rgb=a[p[...,0],p[...,1]];ic=cv2.erode(fg,np.ones((7,7)))[...,None];rgb=np.where(ic>0,a,rgb)
        A=cv2.GaussianBlur(cv2.erode(fg,np.ones((3,3))).astype(np.float32),(0,0),1.6)
        ys,xs=np.where(fg>0);sole=np.percentile(ys,99.98);ft=xs[ys>sole-H*.03];cx=(ft.min()+ft.max())/2
        k=H/1219;sy=(Y1-Y0)/(1183-CT) # birim/hücre
        M_=np.float32([[SX/k*U,0,(CX+60)*U-cx*SX/k*U],[0,sy/k*U,Y1*U-sole*sy/k*U]])
        pr=rgb.astype(np.float32)*A[...,None];o=cv2.warpAffine(np.dstack([pr,A*255]),M_,(620*U,1260*U),flags=cv2.INTER_AREA);al=o[...,3:]/255
        o[...,:3]=np.where(al>.01,o[...,:3]/np.maximum(al,.01),0);D[f'{h}{r}{c}']=np.clip(o,0,255).astype(np.uint8)
pickle.dump(D,open(f'S_{h}.pkl','wb'))
Q=[]
for n,o in D.items():
    al=o[...,3:]/255.;Q.append(cv2.resize((o[...,:3]*al+np.array([200,60,200])*(1-al)).astype(np.uint8),(310,630),interpolation=cv2.INTER_AREA));cv2.putText(Q[-1],n,(4,16),0,.5,(0,255,255))
cv2.imwrite('/tmp/s1.png',np.vstack([np.hstack(Q[:8]),np.hstack(Q[8:])]))
T=[]
for n,o in D.items():
    x0,y0=(int(CX)+60-70)*U,205*U;t=o[y0:y0+135*U,x0:x0+140*U];al=t[...,3:]/255.;t=(t[...,:3]*al+np.array([200,60,200])*(1-al)).astype(np.uint8);t=cv2.resize(t,(560,540),interpolation=cv2.INTER_CUBIC)
    for i in range(0,140,10):cv2.line(t,(i*4,0),(i*4,539),(255,255,0) if i%50 else (0,0,255),1);cv2.putText(t,str(i-70),(i*4+1,535),0,.35,(255,255,255))
    for i in range(0,135,10):cv2.line(t,(0,i*4),(559,i*4),(0,255,255),1);cv2.putText(t,str(205+i),(1,i*4+11),0,.35,(255,255,255))
    cv2.putText(t,n,(480,20),0,.7,(0,0,255),2);T.append(t)
for j in(0,1):cv2.imwrite(f'/tmp/s{2+j}.png',np.vstack([np.hstack(T[8*j:8*j+4]),np.hstack(T[8*j+4:8*j+8])]))
