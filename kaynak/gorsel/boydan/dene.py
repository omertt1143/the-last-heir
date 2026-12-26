import dort
from uret import *
T={
'x_efe05':dict(ex=222,g='xc_e13',kurk=(36,5,13),orta=(20,-5,4),kol=(20,-5,4),dis=(27,-12,8),sirma=.5,yan=235,sinir=1,poly=[(292,240),(290,270),(272,300),(262,340),(253,384),(238,350),(222,322),(196,292),(166,262),(156,235)]),
'x_baj09':dict(ex=212,g='xc_e13',kurk=(20,7,11),orta=(12,0,-3),kol=(13,0,-4),dis=(13,0,-4),yan=170,poly=[(300,190),(313,222),(312,262),(290,292),(255,313),(215,312),(170,292),(125,258),(103,215),(104,182),(125,165)]),
'x_sul07':dict(ks=1.15,ex=212,g='xc_k13',kurk=(68,2,12),sinir=1,kakim=1.,renk=(27,-10,16),ic=(33,24,22),yan=215,poly=[(300,215),(312,250),(334,292),(358,335),(362,352),(342,348),(312,322),(284,296),(266,280),(256,290),(240,312),(214,334),(196,350),(184,352),(172,336),(166,312),(164,285),(160,268),(142,280),(120,298),(103,305),(108,270),(118,215)]),
'x_leh06':dict(ks=1.06,ex=212,g='xc_k23',renk=(27,0,-27),yan=338,poly=[(318,338),(326,345),(312,400),(300,440),(110,440),(104,400),(96,345),(104,338)]),
}
def yap(T,yaz_=True):
    R=[]
    for k,o in T.items():
        o={**dict(ks=1.27,e0=0,siki=2 if 'efe' in k else 1,erken=1),**o};dort.YAN[k]=o.pop('ex');g=o.pop('g');s,ox,oy=dort.yer(k,g[3],o.get('ks',1),0,o.get('ky',0));k,c,a=uret(k,g,o.pop('poly',None),**o)
        alt=int(min(H,oy+s*592));sol=int(max(0,DX+dort.YAN[k]-s*232));sag=int(min(W,DX+dort.YAN[k]+s*232));c=c[:alt,sol:sag];a=a[:alt,sol:sag]
        if yaz_:yaz(k,c,a)
        r=(c*a[...,None]+np.float32([142,152,150])*(1-a[...,None])).clip(0,255).astype(np.uint8);f=700/r.shape[0];R.append(cv2.resize(r,None,fx=f,fy=f))
    return R
def levha(T,R,dos,n=5):
    f_=min(1,520/max(r.shape[1] for r in R));R=[cv2.copyMakeBorder(cv2.resize(r,None,fx=f_,fy=f_,interpolation=3),700-round(r.shape[0]*f_),0,0,0,cv2.BORDER_CONSTANT,value=(142,152,150)) for r in R]
    R=[cv2.copyMakeBorder(r,0,0,max(0,(520-r.shape[1])//2),max(0,520-r.shape[1]-(520-r.shape[1])//2),cv2.BORDER_CONSTANT,value=(142,152,150))[:,:max(520,0)] for r in R]
    for r,k in zip(R,T):cv2.putText(r,k,(4,18),0,.55,(0,0,0),1,cv2.LINE_AA)
    for j in range(0,len(R),2*n):
        q=R[j:j+2*n]
        while len(q)<2*n:q.append(np.full_like(R[0],150))
        cv2.imwrite(f'{dos}{j//(2*n)+1}.jpg',np.vstack([np.hstack(q[:n]),np.hstack(q[n:])]),[1,92])
if __name__=='__main__':
    R=yap(T);A=[cv2.resize(cv2.imread(f'por/{k}.jpg'),(300,350)) for k in T]
    cv2.imwrite('y.jpg',np.hstack([np.hstack([cv2.copyMakeBorder(a,0,350,0,0,0),r]) for a,r in zip(A,R)]),[1,93])
