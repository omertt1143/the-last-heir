import sys,numpy as np,cv2,warnings;warnings.filterwarnings('ignore')
sys.path.insert(0,'/home/claude/w/ms')
import torch
from mobile_sam import sam_model_registry,SamPredictor
P=SamPredictor(sam_model_registry['vit_t'](checkpoint='/home/claude/w/ms/weights/mobile_sam.pt').eval())
d='/home/claude/oyun/docs/kart/';q=2.009
Y={'kutuphane':('mekan/kutuphane',q,[(222,160,440,257)]),
'cadir':('mekan/cadir',q,[(160,147,432,302)]),
'fal':('mekan/fal',q,[(212,144,405,299)]),'satranc':('mekan/satranc',q,[(200,147,432,273)]),
'meyhane':('mekan/meyhane',q,[(45,170,205,300)]),'meyhaneR':('mekan/meyhane',q,[(383,185,540,300)]),'meyhane2':('mekan/meyhane2',q,[(405,200,547,307)]),
'hazine':('mekan/hazine',q,[(277,97,374,212)]),'atolye_ven':('yer/atolye_ven',q,[(329,197,546,306)]),
'isyan':('arka/s_isyan_cadiri',1.533,[(142,283,342,488)]),'yazma':('arka/s_yazma_tezgahi',1.533,[(262,393,493,656)]),
'carsi':('arka/carsi',1.46,[(315,688,493,876)]),'carsiL':('arka/carsi',1.46,[(0,738,110,876)]),
'pazar':('mekan/pazar',q,[(0,205,150,295)]),'pazar2':('mekan/pazar2',q,[(440,190,547,306)])}
for k,b in dict(osm=(99,150,352,301),alm=(149,121,466,307),ven=(80,129,438,307),fra=(100,137,401,306),mos=(146,130,443,307),saf=(120,154,393,305),leh=(133,121,464,307),ita=(127,138,436,307),kir=(143,118,393,282)).items():Y['sarraf_'+k]=('yer/sarraf_'+k,q,[b])
for k,b in dict(alm=(243,205,371,280),osm=(238,208,343,280)).items():Y['ors_'+k]=('yer/demirci_'+k,2.209,[b])
if __name__=='__main__':
  T=[];np.random.seed(0)
  for n,(f,s,B) in Y.items():
    im=cv2.imread(d+f+'.jpg');P.set_image(im[:,:,::-1]);m=np.zeros(im.shape[:2],bool)
    for b in B:
      ms,sc,_=P.predict(box=np.array(b)*s,multimask_output=True);m|=ms[int(sc.argmax())]
    cv2.imwrite(f'/home/claude/w/m_{n}.png',(m*255).astype('uint8'))
    o=np.where(m[...,None],im,np.array([200,0,200]));b=[int(v*s) for v in B[0]];h,w=im.shape[:2];o=o[max(0,b[1]-20):min(h,b[3]+20),max(0,b[0]-20):min(w,b[2]+20)]
    r=min(480/o.shape[1],330/o.shape[0]);o=cv2.resize(o.astype('uint8'),None,fx=r,fy=r);c=np.zeros((350,490,3),'uint8');c[18:18+o.shape[0],:o.shape[1]]=o;cv2.putText(c,n,(4,14),0,.5,(0,255,255),1);T.append(c)
  while len(T)%4:T.append(T[0]*0)
  cv2.imwrite('/home/claude/w/kes.png',np.vstack([np.hstack(T[i:i+4]) for i in range(0,len(T),4)]))
