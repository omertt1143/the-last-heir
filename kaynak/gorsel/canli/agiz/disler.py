"""Resimde dişi görünenler: diş bölgesinin alt kenarı kesik çizgisi olur, motor ayrıca diş çizmez (bayrak 128)"""
import json,cv2,numpy as np,ciz,iz,sys
O=ciz.veri('/home/claude/the-last-heir/js');O.update(ciz.veri('/home/claude/the-last-heir/js',True));R={};T=[]
for k,v in O.items():
    p=iz.kirp(k,v);lab=cv2.cvtColor((p/255).astype('f4'),cv2.COLOR_BGR2LAB);L,A,B=[cv2.GaussianBlur(lab[...,i],(0,0),1.5) for i in range(3)]
    Z=iz.Z;c=slice(int((iz.HX-38)*Z),int((iz.HX+38)*Z));y=slice(int((iz.HY-24)*Z),int((iz.HY+24)*Z))
    ten=np.median(A[:,c]);lt=np.median(L[:,c]);m=((A<ten-3.5)&(L>lt*.9))[y,c].astype('u1');m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),'u1'))
    n,l,s,ce=cv2.connectedComponentsWithStats(m);best=None
    for i in range(1,n):
        X,Y,W,H,AL=s[i]
        if W>26*Z and 3*Z<=H<26*Z and Y>1 and Y+H<m.shape[0]-1:
            # üstünde ve altında dudak kırmızısı
            yy=y.start+Y;ab=A[max(0,yy-7*Z):yy,c][:,X:X+W].mean()-ten;al=A[yy+H:yy+H+7*Z,c][:,X:X+W].mean()-ten
            if ab>1 and al>1 and (best is None or AL>best[0]):best=(AL,i,ab,al)
    if not best:continue
    M=l==best[1];xs=[x for x in range(M.shape[1]) if M[:,x].any()];yb=np.array([np.nonzero(M[:,x])[0].max() for x in xs])/Z-24;x=np.array(xs)/Z-38;ag=v[6];w=min(ag[1],64);U=x/w
    q=np.linalg.lstsq(np.c_[1-U*U,U*U,U],yb+2.8,rcond=None)[0]
    for _ in range(3):
        e=yb+2.8-np.c_[1-U*U,U*U,U]@q;wt=1/(1+(e/2)**2);q=np.linalg.lstsq(np.c_[1-U*U,U*U,U]*wt[:,None],(yb+2.8)*wt,rcond=None)[0]
    yk=float(np.clip(q[1],q[0]-26,q[0]+4));R[k]=[round(float(q[0]),1),round(yk,1),round(float(np.clip(q[2],-6,6)),1)]
    i=p.astype(np.uint8).copy()
    for t in np.arange(-w,w,1):
        u=t/w;cv2.circle(i,(int((t+100)*Z),int((yk+(q[0]-yk)*(1-u*u)+R[k][2]*u+46)*Z)),0,(255,255,0),-1)
    cv2.putText(i,k,(4,178),0,.5,(255,255,255),1);T.append(i)
R.update({'x_M10_ev1':[8,-10,0],'x_M10_ev2':[14,-8,0],'x_M10_ev3':[8,-10,0],'x_M10_ev4':[13,-8,0],'x_alm11_ev1':[12,-6,0],'x_alm11_ev3':[8,-8,0],'x_sul04_ev3':[9,-8,0],'x_bat09_ev3':[12,-8,0],'x_kir15_ev1':[8.5,-10,0]})   # soluk dişler elle
json.dump(R,open('dis.json','w'));print(len(R),[k for k in R if '_ev' not in k])
T+=[T[0]*0]*(-len(T)%10);I=np.vstack([np.hstack(T[z:z+10]) for z in range(0,len(T),10)]);I=cv2.resize(I,None,fx=.42,fy=.42,interpolation=cv2.INTER_AREA);cv2.imwrite('dis.jpg',I);print(I.shape)
