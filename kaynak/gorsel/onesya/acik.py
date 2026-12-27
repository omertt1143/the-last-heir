import warnings;warnings.filterwarnings('ignore')
import sys,cv2,numpy as np;sys.path.insert(0,'ms')
from mobile_sam import sam_model_registry,SamPredictor
from PIL import Image
P=SamPredictor(sam_model_registry['vit_t'](checkpoint='ms/weights/mobile_sam.pt').eval());d='/home/claude/oyun/docs/kart/arka/'
# ad: resim, kutular, çokgen, alttan yumuşama başı, kişi x, arka kenar y
Y={'kuyu':('s_kuyu',[(180,545,575,800)],[(188,590,),(215,560),(300,549),(420,551),(530,570),(562,590),(560,640),(545,760),(480,795),(300,798),(210,770),(186,640)],790,375,565),
'degirmen':('s_degirmen',[(210,595,545,750)],[(222,615),(260,604),(330,600),(480,601),(525,612),(543,640),(540,690),(560,700),(560,725),(520,745),(350,752),(230,735),(215,690)],752,385,612),
'kar':('kar',[(530,985,720,1140)],[(533,1050),(534,1036),(548,1031),(566,1035),(580,1041),(620,1030),(680,1005),(720,984),(720,1230),(535,1230)],1205,610,1020),
'orman':('orman',[(425,840,720,1090)],[(432,1000),(500,990),(560,970),(620,950),(720,905),(720,1240),(425,1240),(425,1060)],1215,585,965),
'harabe':('harabe',[(535,1000,720,1200)],[(552,1072),(580,1050),(640,1045),(655,1020),(720,1000),(720,1215),(540,1215),(532,1150)],1190,620,1045)}
import json;O=[];Z={}
for n,(f,B,pl,alt,cx,ky) in Y.items():
  im=cv2.imread(d+f+'.jpg');P.set_image(im[:,:,::-1]);H,W=im.shape[:2];m=np.zeros((H,W),'uint8');cv2.fillPoly(m,[np.array(pl)],255,cv2.LINE_AA);yk=np.zeros_like(m)
  for b in B:
    ms,s,_=P.predict(box=np.array(b),multimask_output=True);k=ms[int(s.argmax())]
    if n in('orman',):yk[k]=255
  if n=='orman':m=np.maximum(m,yk)
  a=cv2.GaussianBlur(m.astype('f4')/255,(0,0),1.1);a=np.clip((a-.3)/.6,0,1)
  yy=np.arange(H)[:,None];a=a*np.clip((alt+18-yy)/26,0,1)
  ys,xs=np.where(a>.05);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
  o=np.dstack([cv2.cvtColor(im,cv2.COLOR_BGR2RGB),(a*255).astype('u1')])[y0:y1,x0:x1];Image.fromarray(o).save(f'on/{n}.webp',quality=88,method=6)
  Z[n]=['arka/'+f,W,H,*[int(v) for v in(x0,y0,x1-x0,y1-y0)],cx,ky]
  v=(o[...,:3]*(o[...,3:]/255.)+np.array([200,0,200])*(1-o[...,3:]/255.)).astype('u1');r=min(500/v.shape[1],380/v.shape[0]);v=cv2.resize(v,None,fx=r,fy=r);c=np.zeros((400,510,3),'u1');c[:v.shape[0],:v.shape[1]]=v;O.append(c)
json.dump(Z,open('acik.json','w'));print(Z);cv2.imwrite('acik.png',cv2.cvtColor(np.hstack(O),cv2.COLOR_RGB2BGR))
