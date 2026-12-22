import cv2,numpy as np,json,os
from scipy import ndimage as nd
CX=247;R=1.9 # px/birim
# ad: (ölçek, (x,y) dayanak → y birim, ön kenar eğrisi, arka katman var mı, ek)
H={
'00':(.53,332,101,[(150,337),(200,331),(256,332),(310,331),(365,338)],1),
'01':(.50,352,93,[(80,420),(115,418),(135,402),(160,383),(200,367),(245,348),(290,357),(325,372),(355,392),(375,405),(400,405),(440,400)],0),
'02':(.50,360,99,[(80,400),(115,386),(140,373),(180,364),(250,361),(330,363),(370,373),(395,382),(430,382)],0),
'03':(.47,352,99,[(80,380),(100,382),(122,376),(150,363),(200,356),(260,353),(320,355),(370,363),(393,376),(420,383)],0),
'10':(.52,400,95,[(95,438),(150,439),(170,426),(210,409),(255,398),(300,406),(340,421),(370,438),(420,438)],0),
'11':(.47,402,105,[(70,425),(130,419),(170,409),(220,403),(260,402),(310,405),(350,413),(380,421),(440,425)],0),
'12':(.45,386,105,[(60,418),(110,412),(145,399),(180,391),(240,385),(310,388),(355,397),(380,406),(450,415)],0),
'13':(.45,388,105,[(70,405),(120,402),(170,394),(220,388),(280,387),(330,391),(370,399),(440,405)],0),
'21':(.52,382,114,None,0),'22':(.50,387,114,None,0),
'23':(.55,205,92,[(150,217),(180,210),(256,204),(330,210),(362,217)],1),
'30':(.62,153,88,None,1),'31':(.60,178,92,None,1),'32':(.56,300,99,[(118,305),(145,303),(200,300),(256,306),(310,300),(365,303),(395,305)],1)}
def poly(sh,P):
    m=np.zeros(sh,np.float32);cv2.fillPoly(m,[np.int32(np.float32(P)*4*8)],1.,cv2.LINE_AA,3);return m
ZOR={'10':[[(103,325),(95,345),(95,380),(105,410),(130,438),(200,440),(200,300),(150,262),(120,290)],[(250,270),(345,247),(380,264),(403,300),(413,340),(300,400)]],
'01':[[(260,200),(347,188),(380,200),(403,226),(423,260),(433,300),(300,330)]],
'03':[[(74,262),(81,232),(96,203),(125,182),(200,180),(380,182),(408,197),(428,232),(436,270),(430,320),(418,365),(395,380),(120,380),(101,374),(86,345),(74,300)]],
'31':[[(142,87),(122,132),(114,200),(102,260),(82,340),(58,413),(72,438),(135,470),(145,440),(160,290),(160,100)]],
'23':[[(152,60),(137,90),(130,140),(120,220),(102,300),(82,390),(74,428),(110,453),(149,473),(152,430),(145,220),(150,100)]]}
def yum(P):
    from scipy.interpolate import splprep,splev
    P=np.float32(P);t,_=splprep(P.T,s=12);return list(zip(*splev(np.linspace(0,1,90),t)))
O={};V=[]
for n,(s,ay,Y,E,arka) in H.items():
    a=cv2.imread(f'k_S{n}.png');N=a.shape[0];f=a.astype(np.float32);bg=np.median(np.concatenate([f[:60].reshape(-1,3),f[:,:40].reshape(-1,3)]),0)
    g=cv2.GaussianBlur(f,(0,0),1.5);d=np.abs(g-bg).max(2);w=(d<9).astype(np.uint8);l,k=nd.label(w);z=np.bincount(l.ravel());z[0]=0;ok=np.zeros(k+1,bool);ok[np.unique(np.concatenate([l[0],l[:,0],l[:,-1],l[-1]]))]=1;ok[0]=0
    m=ok[l]
    if n in('11','12','13','22','30','32','10','02','21'):
        q=f-bg;br=q.mean(2);nt=np.abs(q-br[...,None]).max(2);ust=np.arange(N)[:,None]/4.<(232 if n=='10' else 170 if n=='02' else 999)
        for _ in range(16):
            e=cv2.dilate(m.astype(np.uint8),np.ones((3,3)))>0;yn=e&~m&(br>-34)&(nt<16)&ust
            if not yn.any():break
            m=m|yn
    for P in ZOR.get(n,[]):m=m&(poly(a.shape[:2],P)<.5)
    fg=(~m).astype(np.uint8);fg=cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((5,5)));l,k=nd.label(fg);z=np.bincount(l.ravel());z[0]=0;fg=(l==z.argmax()).astype(np.uint8);fg=nd.binary_fill_holes(fg).astype(np.uint8) if n!='33' else fg
    er=11 if n in('11','12') else 5;fg=cv2.erode(fg,np.ones((er,er)));solid=cv2.erode(fg,np.ones((9,9)));dd,lb=cv2.distanceTransformWithLabels(1-solid,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);yx=np.argwhere(solid>0);lut=np.zeros((lb.max()+1,2),int);lut[lb[solid>0]]=yx;p=lut[lb];rgb=np.where(cv2.erode(fg,np.ones((5,5)))[...,None]>0,a,a[p[...,0],p[...,1]])
    A=cv2.GaussianBlur(fg.astype(np.float32),(0,0),1.6);yy,xx=np.mgrid[0:N,0:N]/4.
    if n in('23','31'):
        sl=(xx<(146 if n=='23' else 146));q=512*4-1;rf=np.roll(rgb[:,::-1],1 if n=='23' else 5,1);af=np.roll(A[:,::-1],1 if n=='23' else 5,1);sl&=(yy>60);rgb=np.where(sl[...,None],rf,rgb);A=np.where(sl,af,A)
    if E:P=np.float32(E);on=np.clip((np.interp(xx,P[:,0],P[:,1])-yy)*1.6+.5,0,1)
    else:on=np.ones((N,N),np.float32)
    if n=='23':on=np.maximum(on,np.clip(np.maximum(np.interp(yy,[215,420,470],[142,150,152])-xx,xx-np.interp(yy,[215,400,470],[362,352,360]))*1.5,0,1))
    if n=='30':on=poly(a.shape[:2],[(160,313),(130,272),(110,215),(112,160),(142,98),(198,52),(256,44),(322,57),(373,98),(399,150),(402,215),(388,270),(358,313)])*(1-poly(a.shape[:2],yum([(176,320),(173,280),(174,245),(182,207),(200,178),(226,161),(258,154),(290,161),(316,178),(334,207),(342,245),(343,280),(340,320)])))
    if n=='31':on=1-poly(a.shape[:2],[(145,500)]+yum([(150,330),(162,290),(168,250),(178,220),(196,197),(225,182),(256,177),(290,181),(316,195),(333,220),(343,250),(349,290),(362,340)])+[(374,500)])
    if n=='32':on=np.maximum.reduce([on,((abs(xx-257)<11)&(yy<400)).astype(np.float32),((xx-256)**2+(yy-411)**2<22**2).astype(np.float32),poly(a.shape[:2],[(117,298),(140,308),(146,345),(141,380),(151,410),(160,472),(146,476),(128,440),(118,380)]),poly(a.shape[:2],[(395,298),(371,308),(366,345),(371,380),(361,410),(352,472),(366,476),(384,440),(394,380)])])
    ax=256 if n not in('30',) else 258
    def cik(al,ad,golge=0):
        A2=al*A
        if golge:
            q=int(6/s*4);sh=cv2.GaussianBlur(np.roll(A2,q,0),(0,0),q*.55)*.5*(1-A2)*(np.abs(xx-ax)<56/s)*np.clip((56/s-np.abs(xx-ax))/12,0,1);T=A2+sh*(1-A2);c=rgb*(A2/np.maximum(T,.004))[...,None];A3=T
        else:c=rgb.astype(np.float32);A3=A2
        ys,xs=np.where(A3>.03);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;t=np.dstack([c*A3[...,None],A3*255])[y0:y1,x0:x1].astype(np.float32);sc=s*R/4;ds=.78 if n=='10' else 1
        t=cv2.resize(t,(round((x1-x0)*sc),round((y1-y0)*sc*ds)),interpolation=cv2.INTER_AREA);t[...,:3]=np.where(t[...,3:]>1,t[...,:3]*255/np.maximum(t[...,3:],1),0)
        O[ad]=(np.clip(t,0,255).astype(np.uint8),[round(CX+(x0/4-ax)*s,2),round(Y+(y0/4-ay)*s*ds,2),round((x1-x0)/4*s,2)])
    cik(on,'sh'+n,1)
    if arka:cik(np.ones((N,N),np.float32),'sh'+n+'_a')
L=sorted(O,key=lambda n:-O[n][0].shape[0]);W=2048;A=np.zeros((4000,W,4),np.uint8);x=y=sh=0;M={}
for n in L:
    p,e=O[n];h,w=p.shape[:2]
    if x+w>W:x=0;y+=sh+2;sh=0
    A[y:y+h,x:x+w]=p;M[n]=['bas3',x,y,w,h]+e;x+=w+2;sh=max(sh,h)
for d in('docs','www'):cv2.imwrite(f'/home/claude/the-last-heir/{d}/kart/yz/bas3.webp',A[:y+sh],[cv2.IMWRITE_WEBP_QUALITY,88])
print(y+sh,os.path.getsize('/home/claude/the-last-heir/docs/kart/yz/bas3.webp')//1024);json.dump([M,{}],open('M_S.json','w'))
al=A[:y+sh,:,3:]/255.;cv2.imwrite('/tmp/sh.png',(A[:y+sh,:,:3]*al+np.array([200,60,200])*(1-al)).astype(np.uint8))
