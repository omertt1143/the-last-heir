import cv2,numpy as np
# (ad, kutu listesi) : kutu içindeki boşluk çevredeki kumaşla kapanır
J={'x_koy00_ev2':[(215,170,100,70),(150,440,90,140)],'x_asi12_ev1':[(190,190,100,90),(80,430,80,80)],'x_kir00_ev1':[(235,200,50,50)],'x_mey01_ev1':[(110,215,110,80)],'x_mey00_ev2':[(235,215,90,50)],'x_mey01_ev2':[(345,130,50,60),(250,300,80,65)],'x_hal05_ev2':[(180,280,80,90)],'x_asb07_ev1':[(305,130,40,50)],'x_asb11_ev2':[(300,130,40,50)],'x_sar06_ev2':[(300,140,45,40)],'x_sar11_ev2':[(300,140,40,45)],'x_hal03_ev1':[(333,172,20,14)],'x_mos09_ev2':[(343,233,22,18)]}
for k,B in J.items():
    f=f'cikev2/{k}.webp';r=cv2.imread(f'yedek_kaynak/{k}.webp',-1);a=r[...,3];m=np.zeros_like(a)
    for x,y,w,h in B:
        kp=cv2.morphologyEx(cv2.copyMakeBorder(a,60,60,60,60,0),cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(41,41)))[60:-60,60:-60];n=((a<235)&(kp>200)).astype(np.uint8)*255;m[y:y+h,x:x+w]=n[y:y+h,x:x+w]
    m=cv2.dilate(m,np.ones((5,5),np.uint8));c=cv2.inpaint(r[...,:3],m,4,cv2.INPAINT_TELEA);a2=np.where(m>0,np.maximum(a,cv2.GaussianBlur(np.where((m>0)&(kp>200),255,a).astype(np.uint8),(0,0),.8)),a);cv2.imwrite(f,np.dstack([c,a2]),[cv2.IMWRITE_WEBP_QUALITY,82])
