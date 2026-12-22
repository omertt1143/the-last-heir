import cv2,numpy as np
A=cv2.imread('/tmp/up/yuz1_once.webp',-1);X,Y,W,H=306,0,290,552;b=A[Y:Y+H,X:X+W].astype(np.float32);yy,xx=np.mgrid[0:H,0:W]*2.5
v=np.zeros((H,W),np.float32)
for x0,x1,y0,y1 in((160,560,205,440),(100,200,560,690),(530,620,560,680),(330,390,440,560)):v[(xx>x0)&(xx<x1)&(yy>y0)&(yy<y1)]=1
S=30;n=cv2.GaussianBlur(v,(0,0),S);F=np.dstack([cv2.GaussianBlur(b[...,i]*v,(0,0),S)/np.maximum(n,1e-5) for i in range(3)])
ramp=lambda t:np.clip(t,0,1)
# şakaklar: koyu-gri kenarlar; saç ve göz dışarıda kalır
lum=b[...,:3].mean(2);sol=ramp((185-xx)/60)*ramp((xx-70)/8);sag=ramp((xx-530)/60)*ramp((652-xx)/8);m=np.maximum(sol,sag)*ramp((yy-262)/14)*ramp((580-yy)/70)
goz=np.maximum(np.exp(-(((xx-215)/72)**4+((yy-512)/30)**4)),np.exp(-(((xx-500)/72)**4+((yy-512)/30)**4)));m*=1-goz
sac=((lum<118)&(b[...,2]-b[...,0]>25)&((xx<92)|(xx>632))).astype(np.float32);m*=1-cv2.GaussianBlur(sac,(0,0),1)
m2=ramp((yy-440)/20)*ramp((505-yy)/15)*np.maximum(ramp((150-xx)/20)*(xx>74),ramp((xx-590)/20)*(xx<650))*(1-sac);m=np.maximum(m,m2)
m=cv2.GaussianBlur(m,(0,0),1.5)[...,None]
# doku için ince ayrıntı korunur
det=b[...,:3]-cv2.GaussianBlur(b[...,:3],(0,0),6);b[...,:3]=b[...,:3]*(1-m)+(F+det*.3)*m
B=A.copy();B[Y:Y+H,X:X+W]=np.clip(b,0,255).astype(np.uint8)
for d in('docs','www'):cv2.imwrite(f'/home/claude/the-last-heir/{d}/kart/yz/yuz1.webp',B,[cv2.IMWRITE_WEBP_QUALITY,92])
cv2.imwrite('/tmp/v.png',cv2.resize(B[Y:Y+H,X:X+W,:3],None,fx=2,fy=2)[:760])
