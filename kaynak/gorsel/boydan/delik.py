import cv2,numpy as np,glob,os,json
S=json.load(open('gemini_sayfa.json'));Q={k:i+1 for i,s in enumerate(S) for k in s};R=[]
for f in sorted(glob.glob('krs/*.webp')):
    r=cv2.imread(f,-1);h,w=r.shape[:2];a=r[...,3];n,l,s,_=cv2.connectedComponentsWithStats((a<200).astype(np.uint8),connectivity=4);T=0
    for i in range(1,n):
        x,y,ww,hh,A=s[i]
        if A<12 or x==0 or y==0 or x+ww==w or y+hh==h:continue
        T+=1;R.append((os.path.basename(f)[:-5],int(A),round((x+ww/2)/w,2),round((y+hh/2)/h,2)))
print(len(R))
for x in R:print(*x,end=' | ')
