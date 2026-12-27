#!/usr/bin/env python3
"""Tek tek yeni mekân resmine derinlik haritası ekler; ötekilerin karelerine dokunmaz (derinlik.py hepsini baştan üretir ve elle düzeltilmiş dokuz kareyi ister).
python3 kaynak/gorsel/derinlik_ek.py <model-small.onnx> mekan/taht_dogu [ad ...]   sonra yayin.py. 256 kare dolunca kendiliğinden yeni atlas (d1, h1, i1) açar; yeni atlas sw.js DOSYALAR'a da eklenir. Ateş ve su bulmaz; ateşi harita dosyasına elle yaz."""
import sys,os,json
import numpy as np,cv2,onnxruntime as ort
from PIL import Image
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));N=128;C=16
S=ort.InferenceSession(sys.argv[1]);IN=S.get_inputs()[0].name;J=K+'/js/oyun_98_harita.js';s=open(J,encoding='utf-8').read();i=s.index('{"');T=json.loads(s[i:s.rindex('}')+1])
def kos(x):
    y=cv2.resize(x,(256,256),interpolation=cv2.INTER_AREA);y=((y-[.485,.456,.406])/[.229,.224,.225]).astype('f4').transpose(2,0,1)[None];return S.run(None,{IN:y})[0][0]
A={}
def atlas(b):  # atlas b: 256 kare; yoksa boş açılır
    if b not in A:
        f=f'{K}/docs/kart/derinlik/d{b}.webp';A[b]={h:np.asarray(Image.open(f.replace('/d%d'%b,'/%s%d'%(h,b))).convert('L')).copy() if os.path.exists(f) else np.zeros((N,C*N),'u1') for h in 'dhi'}
    return A[b]
for ad in sys.argv[2:]:
    a=cv2.cvtColor(cv2.imread(f'{K}/docs/kart/{ad}.jpg'),cv2.COLOR_BGR2RGB).astype('f4')/255;d=(kos(a)+kos(a[:,::-1])[:,::-1])/2;lo,hi=np.percentile(d,[1,99.5]);d=cv2.resize(np.clip((d-lo)/(hi-lo),0,1).astype('f4'),(N,N),interpolation=cv2.INTER_AREA)
    n=T[ad][0] if ad in T else max(v[0] for v in T.values())+1;L=atlas(n//(C*C));k=n%(C*C);x,y=k%C*N,k//C*N
    for h in 'dhi':
        if L[h].shape[0]<y+N:L[h]=np.vstack([L[h],np.zeros((y+N-L[h].shape[0],C*N),'u1')])
        L[h][y:y+N,x:x+N]=(d*255).round() if h=='d' else 0
    T[ad]=[n,.5,.45,0,round(float(a.max(2).mean()),2),T[ad][5] if ad in T else []];print(ad,T[ad])
for b in A:
    for h,q in(('d',90),('h',75),('i',75)):
        for k in('docs','www'):Image.fromarray(A[b][h]).save(f'{K}/{k}/kart/derinlik/{h}{b}.webp',quality=q,method=6)
open(J,'w',encoding='utf-8').write(s[:i]+json.dumps(T,separators=(',',':'))+';\n')
