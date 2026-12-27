import cv2,numpy as np,sys,os
S=[];n=5
for k in sys.argv[2:]:
    r=cv2.imread(f'cik/{k}.webp',-1);a=r[...,3:]/255.;v=(r[...,:3]*a+np.array([66,74,82])*(1-a)).astype(np.uint8)[:,42:542];p=cv2.resize(cv2.imread(f'/home/claude/the-last-heir/docs/por/{k}.jpg'),(100,117),interpolation=3);v[:117,:100]=p;cv2.putText(v,k,(4,768),0,.6,(255,255,255),1,16);S.append(cv2.resize(v,(400,621),interpolation=3))
while len(S)%n:S.append(np.zeros_like(S[0])+np.uint8([66,74,82]))
cv2.imwrite(sys.argv[1],np.vstack([np.hstack(S[i:i+n]) for i in range(0,len(S),n)]),[1,90])
