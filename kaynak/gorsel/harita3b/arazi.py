import numpy as np,re
from PIL import Image,ImageDraw
from scipy.ndimage import distance_transform_edt as edt,gaussian_filter as gf,binary_dilation as bd,binary_opening as bo,label
from scipy.interpolate import CubicSpline
W,H=1600,950;X=lambda lo:((lo-2)*5.8+4)*5;Y=lambda la:((62-la)*5.8+1)*5
Z=np.array(Image.open('/tmp/zemin.png').resize((3200,1900),Image.LANCZOS)).astype('f4')
su=np.load('/tmp/su.npy').astype(bool)
blue=(Z[...,2]-Z[...,0])>-4
SU=np.array(Image.fromarray((su*255).astype('u1')).resize((3200,1900),Image.NEAREST))>127
yak=bd(SU,iterations=7);ic=~bd(~SU,iterations=7) # maskenin 1.4 hücre yakını
w=blue&yak
w=gf(w.astype('f4'),1.3)>.5
bz=Image.new('L',(3200,1900),0);ImageDraw.Draw(bz).line([(2*X(a),2*Y(b)) for a,b in [(29.2,41.35),(29.08,41.15),(28.98,40.9)]],fill=255,width=5);w=w|(np.array(bz)>0)
lab,n=label(w);sz=np.bincount(lab.ravel());w=w&(sz[lab]>60)
lab,n=label(~w);sz=np.bincount(lab.ravel());w=w|((sz[lab]<36)&~w)
print('maske uyumu',(w[2::5,2::5][:380,:640]==su).mean())
sd=edt(~w)-edt(w);sd=np.array(Image.fromarray(sd.astype('f4')).resize((W,H),Image.BOX))/2;sd=gf(sd,.7)
R=np.clip(128+sd*7,0,255)
def lines(L):
    o=np.zeros((H,W),'f4')
    for h,wd,pts in L:
        m=Image.new('L',(W,H),255);ImageDraw.Draw(m).line([(X(a),Y(b)) for a,b in pts],fill=0,width=3);q=edt(np.array(m));o=np.maximum(o,h*np.exp(-(q/(wd*29))**2))
    return o
M=lines([(1,.75,[(6.8,44.2),(7,45.8),(9.5,46.5),(12.5,47),(14.5,46.9)]),(.55,.45,[(8.5,44.4),(11,44.1),(13.3,42.6),(14.5,41.4),(16,40)]),
(.75,.6,[(19,49.3),(22,48.8),(24.5,47.6),(25.7,46),(24.5,45.4),(22.6,45.3)]),(.6,.6,[(14.8,45.3),(17,44),(19,42.9),(20.6,41.8),(21,40),(21.8,38.8)]),(.55,.35,[(22.8,43.2),(24.8,42.75),(27,42.8)]),(.55,.35,[(23.4,42),(24.5,41.6)]),
(1,.6,[(38,44),(41,43.4),(44,42.7),(47.5,41.5)]),(.8,.5,[(34.5,41.3),(37,40.6),(39.5,40.7),(41.5,40.9),(42.8,41.3)]),(.8,.5,[(29.5,37),(32,36.9),(34.5,37.4),(36.5,38),(39,38.5),(42,38.1),(44,37.9)]),
(.85,.8,[(44.5,37),(46,35),(48,33),(50.5,31),(52.5,29)]),(.85,.5,[(48.5,37.2),(51,36.1),(54,36)]),(.75,.8,[(44,39.7),(46,39.3)]),(.5,.6,[(2,35.6),(4,36),(8,35.6)]),
(.4,.35,[(35.9,34.3),(35.7,33)]),(.35,.6,[(2.8,45.2),(3.5,44.4)]),(.3,.4,[(12.8,50.4),(15.5,50.7)]),(.3,.3,[(8,48.3),(8.2,47.8)]),(.45,.3,[(23.8,35.2),(25,35.2)]),(.9,.8,[(7.5,60.5),(8,61.5),(9,62.5)]),(.6,.6,[(56.5,54),(57.5,58)]),(.4,.3,[(9,42.2),(9.1,41.6)]),(.35,.3,[(14,37.8),(15,37.9)])])
M=gf(M,3);yy,xx=np.mgrid[0:H,0:W];lo=(xx/5-4)/5.8+2;la=62-(yy/5-1)/5.8
D=np.clip((36.8-la)/5,0,1);bl=lambda a,b,sa,sb,h:h*np.exp(-((lo-a)/sa)**2-((la-b)/sb)**2)
for q in((33,38.6,3,1.3,.5),(50,34,5,4,.8),(50,46,5,3.2,.62),(55,41,3,5,.9),(41,35.5,4,2,.85)):D=np.maximum(D,bl(*q))
D=np.clip(D-bl(31.1,30.6,.9,1.1,.9)-bl(4,36.6,6,.7,.5)-bl(36,34,.7,2,.4)-bl(51,37,3,.6,.5),0,1);D=gf(D,8)
s=open('/home/claude/the-last-heir/js/oyun_02.js').read();N=eval(re.search(r'const NEHIRLER=(\[.*?\n\]);',s,re.S).group(1))
rng=np.random.RandomState(3);V=Image.new('L',(W,H),255);dv=ImageDraw.Draw(V)
for p in N:
    p=np.array(p);t=np.arange(len(p));q=np.linspace(0,len(p)-1,len(p)*10);f=(lambda k:np.interp(q,t,p[:,k])) if len(p)<3 else (lambda k:CubicSpline(t,p[:,k])(q))
    dv.line(list(zip(X(f(0))+3*gf(rng.randn(len(q)),1.2),Y(f(1))+3*gf(rng.randn(len(q)),1.2))),fill=0,width=1)
RV=np.clip(gf(np.clip(edt(np.array(V)),0,8),.7)*32,0,255)
Image.fromarray(np.vstack([np.dstack([R,M*255,D*255]),np.dstack([RV,RV*0,RV*0])]).astype('u1')).save('ter2.png',optimize=True);import os;print(os.path.getsize('ter2.png')//1024)
Image.fromarray(np.dstack([R,M*255,D*255]).astype('u1')).save('/tmp/t2.png')
