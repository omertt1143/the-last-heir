import cv2,numpy as np,sys
def g(k):
    r=cv2.imread(f'krs/{k}.webp',-1);a=r[...,3:]/255.;v=(r[...,:3]*a+np.array([200,60,200])*(1-a)).astype(np.uint8);h,w=v.shape[:2]
    return cv2.resize(v,(600,int(600*h/w)))[-780:]
L=[g(k) for k in sys.argv[2:]];H=max(x.shape[0] for x in L);L=[cv2.copyMakeBorder(x,H-x.shape[0],0,0,0,0) for x in L]
while len(L)%4:L.append(L[0]*0)
cv2.imwrite(sys.argv[1],np.vstack([np.hstack(L[i:i+4]) for i in range(0,len(L),4)]))
