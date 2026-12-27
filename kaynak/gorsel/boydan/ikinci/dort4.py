from yap import *
G4=dict(dek=0,gogus=.36,isik=2.4,gen=.06)
for k,e in(('x_leh00',G4),('x_mos05',G4),('x_kir01',G4),('x_val01',dict(om=2.7,enaz=.92,bel=.05,gogus=0,boyun=4))):
    r=cv2.imread(f'eski_kadin/{k}.webp',-1);A=(r[...,3]/255.).astype(np.float32);C=r[...,:3].astype(np.float32);P=nokta(cv2.resize(goster(r)[:460],None,fx=2,fy=2))/2
    C,A=endam(C,A,P[152][:2],np.ptp(P[:468,0]),P[152][1]-P[10][1],e);C=parla(C,A,P[:,:2],dict(ask=1) if k!='x_val01' else dict(net=.15,kon=.1,isik=.07,renk=.08,kenar=.7,yuz=0));cv2.imwrite(f'cik/{k}.webp',np.dstack([C,A*255]).clip(0,255).astype(np.uint8),[1,1,cv2.IMWRITE_WEBP_QUALITY,84][2:])
