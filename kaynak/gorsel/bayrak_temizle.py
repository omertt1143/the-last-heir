# Açılış videosundaki ay yıldızlı bayrakları kare kare düz kırmızıya çevirir (30 Aralık). Kullanım: kareleri /tmp/bay/kare/%04d.png diye çıkar (61.333. sn anahtar karesinden 19.633 sn), sonra
# python3 bayrak_temizle.py "[[200,302,700,110],[200,462,746],[200,15,826,60],[110,56,746],[140,171,765],[185,387,744],[170,312,745],[225,556,760],[245,597,760],[214,513,755],[187,400,745],[228,570,760],[208,490,752]]" yaz  ; ardından ffmpeg ile birleştir (iki geçiş, 640k).
import cv2,numpy as np,glob,os,sys,json
K='/tmp/bay/kare';O='/tmp/bay/temiz';os.makedirs(O,exist_ok=True)
F=sorted(glob.glob(K+'/*.png'));N=len(F)
C={}
def oku(i):
    if i not in C:C[i]=cv2.imread(F[i-1])
    return C[i]
def redm(A):
    hsv=cv2.cvtColor(A,cv2.COLOR_BGR2HSV).astype(int);h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
    return (((h<10)|(h>170))&(s>120)&(v>80)).astype(np.uint8)
def bul(im,cx,cy,a0,R=26,MW=45):
    H,W=im.shape[:2];x0,y0=int(max(0,cx-R-40)),int(max(0,cy-R-30));x1,y1=int(min(W,cx+R+40)),int(min(H,cy+R+30))
    m=redm(im[y0:y1,x0:x1]);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
    n,lab,st,cen=cv2.connectedComponentsWithStats(m,8);best=None
    for i in range(1,n):
        a=st[i,4]
        if a<6 or st[i,2]>MW or st[i,3]>MW*.8:continue
        gx,gy=cen[i][0]+x0,cen[i][1]+y0;d=((gx-cx)**2+(gy-cy)**2)**.5
        if d>R:continue
        if a0 and (a>a0*1.6+20 or a<a0*0.5-6):continue
        sc=d-0.02*a
        if best is None or sc<best[0]:best=(sc,gx,gy,a,(st[i,0]+x0,st[i,1]+y0,st[i,2],st[i,3]))
    return best
def takip(f0,cx,cy,yon,son,MW=45):
    out={};a0=None;vx=vy=0
    f=f0
    while (f<=son if yon>0 else f>=son):
        b=bul(oku(f),cx+vx,cy+vy,a0,MW=MW)
        if not b:break
        _,gx,gy,a,bb=b;vx,vy=(gx-cx)*.5+vx*.5 if f!=f0 else 0,(gy-cy)*.5+vy*.5 if f!=f0 else 0
        cx,cy,a0=gx,gy,a;out[f]=[int(x) for x in bb]
        f+=yon
    return out
def temizle(im,b):
    x,y,w,h=b;p=3;x0,y0=max(0,x-p),max(0,y-p);x1,y1=min(im.shape[1],x+w+p),min(im.shape[0],y+h+p)
    A=im[y0:y1,x0:x1];red=redm(A)
    hsv=cv2.cvtColor(A,cv2.COLOR_BGR2HSV).astype(int);v=hsv[...,2];s=hsv[...,1]
    if red.sum()<6:return 0
    ys,xs=np.where(red>0);hull=cv2.convexHull(np.stack([xs,ys],1).astype(np.int32));hm=np.zeros(red.shape,np.uint8);cv2.fillConvexPoly(hm,hull,1)
    em=((hm>0)&(red==0)&(v>110)&(s<150)).astype(np.uint8)
    em=cv2.dilate(em,np.ones((3,3),np.uint8))&hm
    if em.sum()==0:return 0
    A[:]=cv2.inpaint(A,em*255,3,cv2.INPAINT_TELEA);return int(em.sum())
if __name__=='__main__':
    SEED=json.loads(sys.argv[1]);bas,son=88,256;IZ={}
    for s in SEED:
        f0,cx,cy=s[:3];mw=s[3] if len(s)>3 else 45
        tr={**takip(f0,cx,cy,-1,bas,mw),**takip(f0,cx,cy,1,son,mw)}
        print('iz',s,min(tr) if tr else None,max(tr) if tr else None,len(tr))
        for f,bb in tr.items():IZ.setdefault(str(f),[]).append(bb)
    json.dump(IZ,open('/tmp/bay/iz.json','w'))
    if len(sys.argv)>2:
        for i in range(1,N+1):
            im=oku(i).copy()
            for b in IZ.get(str(i),[]):temizle(im,b)
            cv2.imwrite(O+'/%04d.png'%i,im)
