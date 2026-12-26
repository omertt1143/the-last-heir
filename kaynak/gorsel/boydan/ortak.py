import os;os.environ['BUYUK']='1'
import dort,dene,cv2,sys,numpy as np
from uret import *
KD=lambda g:{'m':'e','r':'e','w':'k'}.get(g[3],g[3])
def govde(k):   # gövde ortası: boynun alt yarısının ağırlık merkezi
    p=cv2.imread(f'par/{k}.png',0);P=np.array(N[k])[:,:2]/2;b=p==14;c=P[152]
    ys,xs=np.where(b)
    if len(ys)<250:return float(c[0]*.6+(P[234][0]+P[454][0])/2*.4)
    m=ys>np.percentile(ys,50);return float(.65*xs[m].mean()+.35*c[0])
def yap(T,sec=(),dos='r',ks0=1.15):
    R=[];A=[]
    for k,o in T.items():
        if sec and k not in sec:continue
        o=dict(o);ex=o.pop('ex',None);ex=govde(k) if ex=='oto' else ex;g=o.pop('g')
        if ex:dort.YAN[k]=ex;o={**dict(ks=ks0,erken=1),**o}
        if ex and g[3]=='w':dort.YAN[k]=ex-8*dort.yer(k,'k',o.get('ks',1))[0]
        s,ox,oy=dort.yer(k,KD(g),o.get('ks',1),0,o.get('ky',0));cx=(8*s if g[3]=='w' else 0)+ox+s*(246.3 if KD(g)=='e' else 239)
        k,c,a=uret(k,g,o.pop('poly',None),**o);alt=int(min(H,oy+s*592));sol=int(max(0,cx-s*236));sag=int(min(W,cx+s*236));c=c[:alt,sol:sag];a=a[:alt,sol:sag];yaz(k,c,a)
        r=(c*a[...,None]+np.float32([142,152,150])*(1-a[...,None])).clip(0,255).astype(np.uint8);f=700/r.shape[0];R.append(cv2.resize(r,None,fx=f,fy=f,interpolation=3));A.append(k)
    dene.levha(A,R,dos)
