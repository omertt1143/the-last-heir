# yana dönük portreyi karşıya çevirir → por/<k>_c.jpg, yüz noktaları n_ek.json
import sys,json,cv2,numpy as np,os,subprocess
import mediapipe as mp
from mediapipe.tasks import python as T
from mediapipe.tasks.python import vision as V
from cevir import cevir
lm=V.FaceLandmarker.create_from_options(V.FaceLandmarkerOptions(base_options=T.BaseOptions(model_asset_path='m/yuz.task'),num_faces=1))
def nokta(im):
    r=lm.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=im[...,::-1].copy()))
    if not r.face_landmarks:return None
    h,w=im.shape[:2];return [[p.x*w*2,p.y*h*2,p.z*w*2] for p in r.face_landmarks[0]]
def yon(P):P=np.array(P);a=P[1][0]-P[234][0];b=P[454][0]-P[1][0];return (b-a)/(a+b)
E_='n_ek.json';D=json.load(open(E_)) if os.path.exists(E_) else {};Y=[]
for k in sys.argv[1:]:
    k,_,r_=k.partition(':');c,o,A,p=cevir(k,2.5,float(r_ or 1));n=nokta(o)
    if n is None:print(k,'yuz bulunamadi');continue
    s=o.astype(np.float32);s=np.clip(s+(s-cv2.GaussianBlur(s,(0,0),1.2))*.45,0,255).astype(np.uint8)
    f=f'por/{k}_c.jpg';assert not os.path.islink(f);cv2.imwrite(f,s,[1,96]);D[k+'_c']=n;Y.append(k+'_c');print(k,p,'kalan',round(yon(n),2))
json.dump(D,open(E_,'w'));subprocess.run(['python3','ayir1.py',*Y],stdout=subprocess.DEVNULL)
