import cv2,sys
# kullanım: kes.py <harf> <dosya>
h,f=sys.argv[1:3];im=cv2.imread(f);S=im.shape[0]/4;print(im.shape);T=[]
for r in range(4):
    for c in range(4):
        m=int(S*.016);y0,x0=int(r*S)+m,int(c*S)+m;n=int(S)-2*m;a=im[y0:y0+n,x0:x0+n];w=int(n*480/560)
        q=cv2.cvtColor(a,cv2.COLOR_BGR2YCrCb);k=(q[...,1]>138)&(q[...,1]<172)&(q[...,2]<125)&(q[...,0]>85);k[int(n*.62):]=0;k[:int(n*.25)]=0
        import numpy as np;xs=np.where(k)[1];cx=int(np.median(xs)) if len(xs)>n*2 else n//2;x=max(0,min(n-w,cx-w//2))
        o=cv2.resize(a[:,x:x+w],(480,560),interpolation=cv2.INTER_AREA if n>560 else cv2.INTER_LANCZOS4)
        for d in('docs','www'):cv2.imwrite(f'/home/claude/the-last-heir/{d}/por/x_{h}{r}{c}.jpg',o,[cv2.IMWRITE_JPEG_QUALITY,84,cv2.IMWRITE_JPEG_PROGRESSIVE,1])
        T.append(cv2.resize(o,(150,175)))
cv2.imwrite('/tmp/kes.png',np.vstack([np.hstack(T[:8]),np.hstack(T[8:])]))
