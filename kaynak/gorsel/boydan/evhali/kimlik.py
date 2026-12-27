# iki çizim ile portrenin ten ve saç rengi: yanlış kişi çizilmiş mi
from evkat import *
def por(k):
    im=cv2.imread(R+k+'.jpg');P=nokta(im);q=bolge(im,P);L=lab(im.astype(np.float32));h=q[...,13]>.8;return np.median(L[q[...,1]>.8],0),(np.median(L[h],0) if h.sum()>400 else None)
O=[]
for k in HEP:
    try:t,h=por(k)
    except Exception as e:print('?',k,repr(e)[:60]);continue
    a,b=oz(k+'_ev1'),oz(k+'_ev2');f=lambda z:(float(z['tn'][0]-t[0]),float(z['tn'][2]-t[2]),float(0 if h is None else np.hypot(*(z['hc']-h)[1:])))
    O.append((k,t,h,f(a),f(b),float(a['tn'][0]-b['tn'][0]),float(np.hypot(*(a['hc']-b['hc'])[1:]))))
L0=np.median([o[3][0] for o in O]+[o[4][0] for o in O]);print('taban',L0)
for o in sorted(O,key=lambda o:-max(abs(o[5]),o[6]*1.0)):
    if abs(o[5])>7 or o[6]>9:print(o[0],'L farkı',round(o[5],1),'saç farkı',round(o[6],1),'| ev1',[round(x-L0*(i==0),1) for i,x in enumerate(o[3])],'ev2',[round(x-L0*(i==0),1) for i,x in enumerate(o[4])])
