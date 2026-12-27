"""Oturan kişilerin alt gövdesi (Ömer, 28 Aralık: "karakterler oturuyor ama ayakları ve modellemesi yok"). alt_govde.c'yi derler, çizer, docs|www/kart/oda/alt_<0 kaftan|1 elbise|2 çizme>.webp yazar.
Renk kanalları: R kumaş ışığı, G deri, B ahşap; oyun rengi kişinin kendi kıyafetinden alıp çarpar (oyun_99_derin_resim.js giydir())."""
import cv2,numpy as np,os,subprocess
from PIL import Image
B=os.path.dirname(os.path.abspath(__file__));K=os.path.join(B,'../../..')
subprocess.run(['gcc','-O3','-march=native','-ffast-math','-fopenmp',B+'/alt_govde.c','-lm','-o','/tmp/ag'],check=True);subprocess.run(['/tmp/ag'],check=True)
for t in range(3):
    a=np.fromfile(f'/tmp/ag_{t}.raw',np.uint8).reshape(560,780,4).copy()
    # etek ucunda kopan kırıntı atılır
    m=cv2.morphologyEx((a[...,3]>40).astype(np.uint8),cv2.MORPH_OPEN,np.ones((21,21),np.uint8)) if t==1 else None
    if t==1:n,q,st,_=cv2.connectedComponentsWithStats(m);g=cv2.dilate((q==1+st[1:,4].argmax()).astype(np.uint8),np.ones((9,9),np.uint8));a[...,3]=np.where(g>0,a[...,3],0)
    for k in('docs','www'):Image.fromarray(a).resize((546,392),Image.LANCZOS).save(f'{K}/{k}/kart/oda/alt_{t}.webp',quality=90,method=6)
