import warnings;warnings.filterwarnings('ignore')
import sys,cv2,numpy as np,json,torch;sys.path.insert(0,'ms')
from mobile_sam import sam_model_registry,SamPredictor
from PIL import Image
P=SamPredictor(sam_model_registry['vit_t'](checkpoint='ms/weights/mobile_sam.pt').eval());d='/home/claude/oyun/docs/kart/'
exec(open('sr.py').read().split("d='/home")[0].replace('m=N()','net=N()').replace('m.load','net.load').replace('m.eval','net.eval'))
# ad: resim, SAM kutuları, çokgenler, kişi x, arka kenar y, büyüt
Y={'ziyafet':('mekan/salon_bati',[(148,242,182,432),(186,222,234,410),(98,344,142,412),(238,245,262,345),(300,315,312,350),(325,308,365,325)],[[(0,432),(60,400),(170,350),(235,325),(310,313),(366,313),(376,350),(352,469),(0,469)]],262,326,1),
'fici':('mekan/liman',[(0,350,65,467),(57,358,146,467),(150,320,234,392),(143,378,296,467),(265,406,376,458)],[],100,364,1),
'mazgal':('yer/pazar_ita',[(640,470,905,619)],[[(646,515),(900,512),(905,619),(646,619)]],765,512,1),
'ev_osm':('yer/ev_osm',[(485,418,652,607)],[],565,466,0),'ev_alm':('yer/ev_alm',[(668,402,902,606),(788,374,829,426),(844,360,882,421)],[[(748,407),(882,407),(895,440),(890,500),(700,498),(676,498),(692,430)]],772,412,1),
'sini':('yer/ev_kir',[(412,440,682,597),(499,427,533,484),(549,417,591,486)],[],628,458,1),
'ev_mos':('yer/ev_mos',[(292,392,600,598),(414,338,466,405),(480,380,560,406)],[[(330,396),(570,396),(596,416),(560,428),(300,426)]],540,398,0),
'ev_leh':('yer/ev_leh',[(683,418,1002,472),(738,380,885,619),(955,383,1078,619),(836,396,880,437),(890,460,960,606)],[[(690,428),(985,430),(998,445),(950,462),(700,446)]],930,430,0)}
O=[];Z={}
for n,(f,B,pl,cx,ky,bu) in Y.items():
  im=cv2.imread(d+f+'.jpg');P.set_image(im[:,:,::-1]);H,W=im.shape[:2];m=np.zeros((H,W),'u1')
  for b in B:
    ms,s,_=P.predict(box=np.array(b),multimask_output=True);k=ms[int(s.argmax())];g=np.zeros_like(k);g[max(0,b[1]-3):b[3]+3,max(0,b[0]-3):b[2]+3]=1;m[k&g]=255
  for p in pl:cv2.fillPoly(m,[np.array(p)],255,cv2.LINE_AA)
  z=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),'u1'));inv=(z<128).astype('u1');c_,l,st,_=cv2.connectedComponentsWithStats(inv)
  for i in range(1,c_):
    if st[i,4]<140:z[l==i]=255
  c_,l,st,_=cv2.connectedComponentsWithStats((z>127).astype('u1'))
  for i in range(1,c_):
    if st[i,4]<60:z[l==i]=0
  a=np.clip((cv2.GaussianBlur(z,(0,0),.9).astype('f4')/255-.34)/.58,0,1);ys,xs=np.where(a>.1);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
  # ayakların arası karanlık
  al=np.zeros_like(a)
  if n not in('mazgal','fici','ziyafet'):
    for x in range(x0,x1):
      q=np.where(a[:,x]>.5)[0]
      if len(q):al[q.min()+10:y1,x]=1
    al=cv2.GaussianBlur(al,(0,0),4)*.86;yy=np.arange(H)[:,None];al=al*np.clip((yy-(ky+(y1-ky)*.42))/14,0,1);al=al*(np.clip((np.arange(W)-x0)/(.06*(x1-x0)),0,1)*np.clip((x1-np.arange(W))/(.06*(x1-x0)),0,1))[None]
  A=a+al*(1-a);C=im[y0:y1,x0:x1];a_,al_,A_=a[y0:y1,x0:x1],al[y0:y1,x0:x1],A[y0:y1,x0:x1];w,h=x1-x0,y1-y0
  if bu:
    t=torch.from_numpy(C[:,:,::-1].copy()).permute(2,0,1)[None].float()/255
    with torch.inference_mode():C=(net(t)[0].clamp(0,1).permute(1,2,0).numpy()[:,:,::-1]*255).astype('u1')
    C=cv2.resize(C,(w*2,h*2),interpolation=cv2.INTER_AREA);a_,al_,A_=[cv2.resize(q,(w*2,h*2),interpolation=cv2.INTER_CUBIC).clip(0,1) for q in(a_,al_,A_)]
  C=(C*a_[...,None]+np.array([6,9,14])*(al_*(1-a_))[...,None])/np.maximum(A_,1e-3)[...,None]
  o=np.dstack([np.clip(C,0,255)[:,:,::-1],A_*255]).astype('u1');Image.fromarray(o).save(f'on/{n}.webp',quality=86,method=6);Z[n]=[f,W,H,int(x0),int(y0),int(w),int(h),cx,ky]
  v=(o[...,:3]*(o[...,3:]/255.)+np.array([200,0,200])*(1-o[...,3:]/255.)).astype('u1');r=min(500/v.shape[1],380/v.shape[0]);v=cv2.resize(v,None,fx=r,fy=r);c=np.zeros((400,510,3),'u1');c[:v.shape[0],:v.shape[1]]=v;O.append(c)
json.dump(Z,open('son.json','w'));cv2.imwrite('son.png',cv2.cvtColor(np.vstack([np.hstack(O[:4]),np.hstack(O[4:])]),cv2.COLOR_RGB2BGR));print(Z)
