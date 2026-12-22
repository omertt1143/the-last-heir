# giysileri atlasa yaz: sofC.py <harf> <e|k> <CX> <atlas başı>
import cv2,numpy as np,pickle,json,sys,os
h,g,CX,an=sys.argv[1],sys.argv[2],float(sys.argv[3]),int(sys.argv[4]);D=pickle.load(open(f'S_{h}.pkl','rb'));E=json.load(open(f'egri_{h}.json'));U=3;R=1.12
O={}
def kes(o,ad):
    ys,xs=np.where(o[...,3]>10);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;c=o[y0:y1,x0:x1].astype(np.float32);c[...,:3]*=c[...,3:]/255
    w,hh=round((x1-x0)*R/U),round((y1-y0)*R/U);c=cv2.resize(c,(w,hh),interpolation=cv2.INTER_AREA);c[...,:3]=np.where(c[...,3:]>1,c[...,:3]*255/np.maximum(c[...,3:],1),0);O[ad]=(np.clip(c,0,255).astype(np.uint8),[round(x0/U-60,2),round(y0/U,2),round((x1-x0)/U,2)])
EL={}
for n,o in D.items():
    if n not in E:continue
    ad='xc_'+g+n[1:];kes(o,ad);H,W=o.shape[:2]
    P=np.float32(E[n]);xx=np.arange(W)/U-60-CX;cy=np.interp(xx,P[:,0],P[:,1])[None]*U;yy=np.arange(H)[:,None].astype(np.float32)
    on=np.clip((yy-cy)/2.2+.5,0,1)*np.clip((78-np.abs(xx))/6,0,1)[None]*np.clip((314*U-yy)/(8*U),0,1)
    f=o.astype(np.float32);a1=f[...,3]/255*on;gl=np.clip(1-(cy-yy)/(9*U),0,1)**1.6*.42*(yy<cy)*((xx>P[0,0])&(xx<P[-1,0]))[None]
    A=a1+gl*(1-a1);c=np.where(A[...,None]>.003,f[...,:3]*(a1/np.maximum(A,.003))[...,None],0);kes(np.clip(np.dstack([c,A*255]),0,255).astype(np.uint8),ad+'_o')
    # kol ağzı: solda ve sağda bedenden ayrı duran en dış parça
    ce=E.get('_el',{}).get(n);EL[ad]=ce
M={};N=2048;i=an;L=[n for n in O if not n.endswith('_o')];K=[n for n in O if n.endswith('_o')]
GB=6 if g=='k' else 8
for b in range(0,len(L),GB):
    A=np.zeros((N+800,N,4),np.uint8);x=y=sh=0
    grp=sorted(L[b:b+GB],key=lambda n:-O[n][0].shape[0]);grp+= [n+'_o' for n in grp if n+'_o' in O]
    for n in grp:
        p,e=O[n];hh,w=p.shape[:2]
        if x+w>N:x=0;y+=sh+2;sh=0
        A[y:y+hh,x:x+w]=p;M[n]=[f'kiy{i}',x,y,w,hh]+e+(e if g=='k' else []);x+=w+2;sh=max(sh,hh)
    for d in('docs','www'):cv2.imwrite(f'/home/claude/the-last-heir/{d}/kart/yz/kiy{i}.webp',A[:y+sh],[cv2.IMWRITE_WEBP_QUALITY,86])
    print(i,y+sh,os.path.getsize(f'/home/claude/the-last-heir/docs/kart/yz/kiy{i}.webp')//1024);i+=1
json.dump([M,EL],open(f'M_{h}.json','w'),separators=(',',':'))
