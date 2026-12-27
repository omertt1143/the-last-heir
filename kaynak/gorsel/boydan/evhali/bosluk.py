# kafa değiştirilen figürlerde çene ile saç arasında kalan küçük delikler kapanır
import cv2,numpy as np,glob,re,sys
t4={'x_'+x for x in re.findall(r'^x_(\w+) _ev4 ',open('m0.log').read()+open('m1.log').read(),re.M)}
F=sorted(glob.glob('cikev2/*_ev3.webp'))+[f'cikev2/{k}_ev4.webp' for k in sorted(t4)];n_=0
for f in F:
    r=cv2.imread(f,-1);a=r[...,3];h=(a<200).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats((a<150).astype(np.uint8));ds=set(np.unique(np.r_[l[0],l[:,0],l[:,-1],l[-1]]));m=np.zeros_like(a)
    for i in range(1,n):
        x,y,w,hh,A=s[i]
        if i in ds or A<4 or A>1300 or y<90 or y+hh>345 or x<170 or x+w>420:continue
        m[l==i]=1
    if not m.any():continue
    m=(cv2.dilate(m,np.ones((5,5),np.uint8))&(a<250)).astype(np.uint8)*255;c=cv2.inpaint(r[...,:3],m,5,cv2.INPAINT_TELEA);r[...,:3]=np.where(m[...,None]>0,(c*.82).astype(np.uint8),r[...,:3]);r[m>0,3]=255;cv2.imwrite(f,r,[cv2.IMWRITE_WEBP_QUALITY,82]);n_+=1
print(n_,len(F))
