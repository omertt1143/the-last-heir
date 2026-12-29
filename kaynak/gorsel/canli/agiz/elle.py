import sys,cv2,numpy as np,json,iz,ciz
V=ciz.veri('yeni');O=ciz.veri('/home/claude/the-last-heir/js');T=[]
for k in sys.argv[2:]:
    i=iz.kirp(k,O[k]).astype(np.uint8);i=cv2.resize(i,None,fx=1.15,fy=1.15,interpolation=cv2.INTER_CUBIC);j=i.copy();s=2.3;a=V[k][6];o=O[k][6]
    P=lambda x,y:(int((x-o[0]+100)*s),int((y-o[3]+46)*s))
    for x in np.arange(a[0]-a[1],a[0]+a[1],1):cv2.circle(j,P(x,iz.egri(a,(x-a[0])/a[1])),0,(255,255,0),-1)
    for t in range(-80,81,20):cv2.putText(i,str(t),(int((t+100)*s)-8,10),0,.3,(0,255,255),1);cv2.line(i,(int((t+100)*s),12),(int((t+100)*s),16),(0,255,255),1)
    for t in range(-40,41,10):cv2.putText(i,str(t),(0,int((t+46)*s)+3),0,.3,(0,255,0),1)
    cv2.putText(j,k,(4,205),0,.45,(255,255,255),1);T.append(np.hstack([i,j]))
if len(T)%2:T.append(T[0]*0)
cv2.imwrite(sys.argv[1],np.vstack([np.hstack(T[z:z+2]) for z in range(0,len(T),2)]),[1,92])
