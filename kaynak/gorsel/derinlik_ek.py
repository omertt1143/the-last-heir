#!/usr/bin/env python3
"""Tek tek yeni mekân resmine derinlik haritası ekler; ötekilerin karelerine dokunmaz (derinlik.py hepsini baştan üretir ve elle düzeltilmiş dokuz kareyi ister).
python3 kaynak/gorsel/derinlik_ek.py <model-small.onnx> mekan/taht_dogu [ad ...]   sonra yayin.py. Ateş ve su bulmaz; ateşi harita dosyasına elle yaz."""
import sys,os,json
import numpy as np,cv2,onnxruntime as ort
from PIL import Image
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));N=128;C=16
S=ort.InferenceSession(sys.argv[1]);IN=S.get_inputs()[0].name;J=K+'/js/oyun_98_harita.js';s=open(J,encoding='utf-8').read();i=s.index('{"');T=json.loads(s[i:s.rindex('}')+1])
def kos(x):
    y=cv2.resize(x,(256,256),interpolation=cv2.INTER_AREA);y=((y-[.485,.456,.406])/[.229,.224,.225]).astype('f4').transpose(2,0,1)[None];return S.run(None,{IN:y})[0][0]
A={h:np.asarray(Image.open(f'{K}/docs/kart/derinlik/{h}0.webp').convert('L')).copy() for h in 'dhi'}
for ad in sys.argv[2:]:
    a=cv2.cvtColor(cv2.imread(f'{K}/docs/kart/{ad}.jpg'),cv2.COLOR_BGR2RGB).astype('f4')/255;d=(kos(a)+kos(a[:,::-1])[:,::-1])/2;lo,hi=np.percentile(d,[1,99.5]);d=cv2.resize(np.clip((d-lo)/(hi-lo),0,1).astype('f4'),(N,N),interpolation=cv2.INTER_AREA)
    n=T[ad][0] if ad in T else max(v[0] for v in T.values())+1;assert n<C*C,'ilk atlas doldu';x,y=n%C*N,n//C*N
    for h in 'dhi':
        if A[h].shape[0]<y+N:A[h]=np.vstack([A[h],np.zeros((y+N-A[h].shape[0],C*N),'u1')])
        A[h][y:y+N,x:x+N]=(d*255).round() if h=='d' else 0
    T[ad]=[n,.5,.45,0,round(float(a.max(2).mean()),2),T[ad][5] if ad in T else []];print(ad,T[ad])
for h,q in(('d',90),('h',75),('i',75)):
    for k in('docs','www'):Image.fromarray(A[h]).save(f'{K}/{k}/kart/derinlik/{h}0.webp',quality=q,method=6)
open(J,'w',encoding='utf-8').write(s[:i]+json.dumps(T,separators=(',',':'))+';\n')
