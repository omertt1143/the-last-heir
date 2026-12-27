import warnings;warnings.filterwarnings('ignore')
import sys,cv2,numpy as np;sys.path.insert(0,'ms')
from mobile_sam import sam_model_registry,SamPredictor
from PIL import Image,ImageOps
P=SamPredictor(sam_model_registry['vit_t'](checkpoint='ms/weights/mobile_sam.pt').eval())
a=np.asarray(ImageOps.exif_transpose(Image.open('/mnt/user-data/uploads/b4868c50-image.jpg')).convert('RGB'));H,W=a.shape[:2];print(a.shape);f=W/1659
P.set_image(a);ms,sc,_=P.predict(box=np.array([148,158,1510,2211])*f,point_coords=np.array([[830,1100],[830,400],[290,1700],[1370,1700],[420,1700],[1235,1650],[100,300]])*f,point_labels=np.array([1,1,1,1,0,0,0]),multimask_output=True);m=ms[int(sc.argmax())].astype('uint8')
k=max(3,int(9*f))|1;g=np.full((H,W),cv2.GC_PR_BGD,'uint8');g[cv2.erode(m,np.ones((k,k)))>0]=cv2.GC_FGD;g[(m>0)&(g!=1)]=cv2.GC_PR_FGD;g[cv2.dilate(m,np.ones((k*2+1,k*2+1)))==0]=cv2.GC_BGD
s=min(1,1100/W);b=cv2.resize(a,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);gs=cv2.resize(g,(b.shape[1],b.shape[0]),interpolation=cv2.INTER_NEAREST);cv2.grabCut(b[:,:,::-1].copy(),gs,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
q=((gs==1)|(gs==3)).astype('uint8');n,l,st,_=cv2.connectedComponentsWithStats(q);q=(l==1+st[1:,4].argmax()).astype('uint8');inv=1-q;n,l,st,_=cv2.connectedComponentsWithStats(inv)
for i in range(1,n):
    if st[i,4]<400:q[l==i]=1
al=np.clip((cv2.GaussianBlur(q.astype('f4'),(0,0),1.6)-.45)/.5,0,1)
# kenar rengi: içteki renkten doldur, gri halka kalmasın
ic=(al>.98).astype('uint8');ic=cv2.erode(ic,np.ones((3,3)));w=cv2.GaussianBlur(ic.astype('f4'),(0,0),3)[...,None];d=cv2.GaussianBlur(b.astype('f4')*ic[...,None],(0,0),3)/np.maximum(w,1e-3);c=np.where(ic[...,None]>0,b,np.where(w>.01,d,b))
z=.372*1659/b.shape[1];M=np.float32([[z,0,292-830*f*s*z],[0,z,0]]);pm=np.dstack([c*al[...,None],al*255]).astype('f4');sm=cv2.GaussianBlur(pm,(0,0),.5/z*.6) if z<1 else pm
o=cv2.warpAffine(sm,M,(584,776),flags=cv2.INTER_LINEAR);A=o[...,3:]/255;rgb=np.where(A>.004,o[...,:3]/np.maximum(A,.004),0).clip(0,255)
r=np.dstack([rgb,o[...,3]]).round().astype('uint8');Image.fromarray(r).save('rol_saf_pehlivan.webp',quality=88,method=6)
v=(r[...,:3]*A+np.array([60,30,20])*(1-A)).astype('uint8');e=np.asarray(Image.open('/home/claude/oyun/docs/por/rol_saf_pehlivan.jpg').convert('RGB'));y=Image.open('/home/claude/oyun/docs/por/boy/rol_kir_pehlivan.webp').convert('RGBA');bg=Image.new('RGBA',y.size,(60,30,20,255));bg.alpha_composite(y)
C=Image.new('RGB',(584*2+500,776));C.paste(Image.fromarray(v),(0,0));C.paste(bg.convert('RGB'),(584,0));C.paste(Image.fromarray(e),(1175,0));C.save('peh.png');print(e.shape)
