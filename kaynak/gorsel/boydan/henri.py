import gemcev as Q,cv2,numpy as np
a=cv2.imread('krs/88_iii_henri.webp',-1).astype(np.float32);b=cv2.imread('krs_eski/88_iii_henri.webp',-1).astype(np.float32)
f=lambda r:np.array(Q.Z.nokta((r[...,:3]*(r[...,3:]/255)+150*(1-r[...,3:]/255)).astype(np.uint8)))[:,:2]
A,B=f(a),f(b)
A=A/2;B=B/2
M,_=cv2.estimateAffinePartial2D(np.float32(B[[33,263,10,151,9,8,168,234,454,127,356]]),np.float32(A[[33,263,10,151,9,8,168,234,454,127,356]]));h,w=a.shape[:2]
b[...,:3]*=b[...,3:]/255;bw=cv2.warpAffine(b,M,(w,h));ap=a.copy();ap[...,:3]*=a[...,3:]/255
br=A[[105,334],1].mean();yy,xx=np.mgrid[:h,:w].astype(np.float32);x0,x1=A[234][0],A[454][0]
lim=np.where((xx>x0-14)&(xx<x1+14),br-14,br+34);m=np.clip((lim-yy)/10+.5,0,1);m=cv2.GaussianBlur(m,(0,0),3)[...,None]
o=ap*(1-m)+bw*m;al=np.maximum(o[...,3:]/255,.004);o[...,:3]/=al;o=o.clip(0,255).astype(np.uint8);cv2.imwrite('krs/88_iii_henri.webp',o,[cv2.IMWRITE_WEBP_QUALITY,93]);print(br,x0,x1,M)
