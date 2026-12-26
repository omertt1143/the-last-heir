# topla.py cikti.jpg sayfa... : eski portre küçük, yeni figür büyük
import sys,json,cv2,numpy as np
S=json.load(open('gemini_sayfa.json'));L=[]
for q in sys.argv[2:]:
    for k in S[int(q)-1]:
        r=cv2.imread(f'krs/{k}.webp',-1);a=r[...,3:]/255.;v=(r[...,:3]*a+np.array([190,70,190])*(1-a)).astype(np.uint8);W=300;v=cv2.resize(v,(W,int(W*v.shape[0]/v.shape[1])),interpolation=3)
        v=cv2.copyMakeBorder(v,max(0,400-v.shape[0]),0,0,0,0,value=(190,70,190))[-400:].copy();e=cv2.resize(cv2.imread(f'por/{k}.jpg'),(78,91),interpolation=3);v[:91,:78]=e;cv2.putText(v,k[:20],(82,14),0,.42,(255,255,255),1,16);L.append(v)
while len(L)%9:L.append(L[0]*0)
cv2.imwrite(sys.argv[1],np.vstack([np.hstack(L[i:i+9]) for i in range(0,len(L),9)]),[1,90])
