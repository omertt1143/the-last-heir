import sys,cv2,numpy as np,ciz
on,js=sys.argv[1:3];g=ciz.ac(js);T=[]
for k in sys.argv[3:]:
    i=ciz.al(g,k,[[0,0],[.86,0],[.58,.3],[.27,-.12],[.5,0]],160,130,165,170);cv2.putText(i,k[:28],(2,126),0,.4,(255,255,255),1);T.append(i)
if len(T)%2:T.append(T[0]*0)
cv2.imwrite(on,np.vstack([np.hstack(T[z:z+2]) for z in range(0,len(T),2)]),[1,92])
