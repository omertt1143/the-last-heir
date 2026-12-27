import warnings;warnings.filterwarnings('ignore')
import sys,cv2,numpy as np,json;sys.path.insert(0,'/home/claude/w/ms')
from mobile_sam import sam_model_registry,SamPredictor
from PIL import Image,ImageOps
P=SamPredictor(sam_model_registry['vit_t'](checkpoint='/home/claude/w/ms/weights/mobile_sam.pt').eval());U='/mnt/user-data/uploads/'
ac=lambda f:np.asarray(ImageOps.exif_transpose(Image.open(U+f+'-image.jpg')).convert('RGB'))
# ad: dosya, kutular, [arka plan farkıyla alınacak kutu], kişi x, arka kenar y, ölçek (2352 genişlikte)
Y={'tezgah':('3d626fc3',[(188,745,2162,1410),(425,550,626,804),(562,682,702,832),(706,651,834,794),(853,667,1202,832),(1368,654,1502,798),(1588,676,1788,812),(1810,680,1948,828)],1285,756,.30),
'mazgal':('d1e759ce',None,1365,792,.30),'cit':('c2e02fa7',None,1330,690,.30),
'kamp':('2661658b',[(166,551,630,1167),(470,855,1038,1242),(1320,586,1786,1196),(1603,758,2210,1196)],1210,800,.29)}
Z={};O=[]
for n,(f,B,cx,ky,s) in Y.items():
  a=ac(f);H,W=a.shape[:2];q=W/2352;print(n,a.shape)
  # düz arka plandan fark (gölge gri olduğu için parlaklık değil renk + koyuluk)
  g=a.astype('f4');bgc=np.median(np.concatenate([g[:int(300*q)].reshape(-1,3),g[-int(200*q):].reshape(-1,3)]),0);d=np.abs(g-bgc).max(-1);sat=g.max(-1)-g.min(-1)
  if B:
    P.set_image(a);m=np.zeros((H,W),bool)
    for b in B:
      b=(np.array(b)*q).astype(int);ms,sc,_=P.predict(box=b,multimask_output=True);k=ms[int(sc.argmax())];gg=np.zeros_like(k);gg[max(0,b[1]-4):b[3]+4,max(0,b[0]-4):b[2]+4]=1;m|=k&gg
    # açık gri arka plan delikleri (kulp içi) temizlenir
    m&=~((d<14)&(sat<16))
    if n=='tezgah':
      al=(d*0);yy,xx=np.mgrid[0:H,0:W];al=((np.abs(xx-1608*q)<16*q)&(yy>676*q)&(yy<752*q)&(sat>45));m|=al;pt=np.zeros((H,W),'u1');cv2.fillPoly(pt,[(np.array([(350,752),(2000,752),(2150,850),(2150,890),(200,890),(200,850)])*q).astype(int)],1);m|=pt>0
  else:
    m=(d>26)&((sat>14)|(d>60))
    if n=='mazgal':m[int(996*q):]=False;m[:int(596*q)]=False
    if n=='cit':
      m=(d>22)&((sat>16)|(d>70));m=cv2.morphologyEx(m.astype('u1'),cv2.MORPH_OPEN,np.ones((3,3)))>0
  if n=='kamp':m[int(900*q):int(1062*q),int(990*q):int(1300*q)]=False
  m=cv2.morphologyEx(m.astype('u1'),cv2.MORPH_CLOSE,np.ones((5,5),'u1'));c,l,st,_=cv2.connectedComponentsWithStats(m)
  for i in range(1,c):
    if st[i,4]<500*q*q:m[l==i]=0
  if n=='mazgal':
    inv=1-m;c,l,st,_=cv2.connectedComponentsWithStats(inv)
    for i in range(1,c):
      if st[i,4]<4000:m[l==i]=1
  al=np.clip((cv2.GaussianBlur(m.astype('f4'),(0,0),1.5)-.5)/.42,0,1)
  # kenarda arka plan rengi kalmasın
  ic=cv2.erode(m,np.ones((5,5)));w=cv2.GaussianBlur(ic.astype('f4'),(0,0),3)[...,None];dl=cv2.GaussianBlur(g*ic[...,None],(0,0),3)/np.maximum(w,1e-3);C=np.where(ic[...,None]>0,g,np.where(w>.02,dl,g))
  if n=='kamp':# modern eyer çıkarıldı; sağdaki grup yaklaştırılır, kişi araya girer
    k=int(230*q);x=int(1300*q);C2=np.zeros_like(C);A2=np.zeros_like(al);C2[:,:x-k]=C[:,:x-k];A2[:,:x-k]=al[:,:x-k]
    sg=al[:,x:];A2[:,x-k:W-k]=np.where(sg>A2[:,x-k:W-k],sg,A2[:,x-k:W-k]);C2[:,x-k:W-k]=np.where(sg[...,None]>.02,C[:,x:],C2[:,x-k:W-k]);C,al=C2,A2;cx=1090
  ys,xs=np.where(al>.1);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
  o=np.dstack([C.clip(0,255),al*255]).astype('f4')[y0:y1,x0:x1];o[...,:3]*=o[...,3:]/255;e=.72*2352/W;o=cv2.resize(o,None,fx=e,fy=e,interpolation=cv2.INTER_AREA);A=o[...,3:]/255;o[...,:3]=np.where(A>.004,o[...,:3]/np.maximum(A,.004),0)
  o=o.clip(0,255).round().astype('u1');Image.fromarray(o).save(f'on/{n}.webp',quality=84,method=6);r=s/q
  Z[n]=['',int(2352*s),int(1568*s),round(x0*r,1),round(y0*r,1),round((x1-x0)*r,1),round((y1-y0)*r,1),round(cx*s,1),round(ky*s,1)]
  v=(o[...,:3]*A+np.array([200,0,200])*(1-A)).astype('u1');O.append(cv2.resize(v,(1000,int(1000*v.shape[0]/v.shape[1])),interpolation=cv2.INTER_AREA))
h=max(v.shape[0] for v in O);O=[np.pad(v,((0,h-v.shape[0]),(0,10),(0,0))) for v in O];Image.fromarray(np.vstack([np.hstack(O[:2]),np.hstack(O[2:])])).save('dokuz.png');Z={k:[float(x) if not isinstance(x,str) else x for x in v] for k,v in Z.items()};json.dump(Z,open('dokuz.json','w'));print(Z)
import os
for f,n in(('d274e264','pazar_ita'),('5e9a5f28','pazar_mos'),('6037800f','pazar_leh'),('f1c94fcd','kapi_dogu'),('df515c0e','kapi_bati'),('6af1287b','kapi_saf'),('42f6c7da','kapi_mos'),('93783d81','kapi_ven')):
  i=Image.fromarray(ac(f)).resize((900,1600),Image.LANCZOS);i.save(n+'.jpg',quality=80,optimize=True,progressive=True);print(n,os.path.getsize(n+'.jpg')//1024,'KB')
