import json,cv2,numpy as np
V=json.load(open('cp/veri.json'));N=json.load(open('cp/nok.json'));K=json.load(open('kf/nok.json'));D='/tmp/yeni/www/por/boy/';R={}
for k,v in V.items():
    a=cv2.imread(D+k+'.webp',-1)[...,:3].astype(np.float32);r=v[2]/2;an=v[3];ag=v[6];cx,cy=v[0]/2,v[1]/2
    # ölçü düzleminde ağız çevresi: 1 birim = 1 px
    X,Y=np.meshgrid(np.arange(-40,41),np.arange(-34,35));qx=(ag[0]-478.5+X)*r;qy=(ag[3]-509+Y)*r;c,s=np.cos(an),np.sin(an);mx=(cx+qx*c-qy*s).astype(np.float32);my=(cy+qx*s+qy*c).astype(np.float32)
    p=cv2.remap(a,mx,my,cv2.INTER_CUBIC);p=cv2.GaussianBlur(p,(0,0),1.3);L=p.mean(-1);g=L[:,18:63];pr=np.median(g,1);bant=cv2.GaussianBlur(pr[:,None],(1,0) if 0 else (1,31),0)[:,0] if 0 else np.convolve(np.pad(pr,10,'edge'),np.ones(21)/21,'valid')
    val=(bant-pr)-np.abs(np.arange(-34,35))*.12;i=int(val.argmax());R[k]=(i-34,float(val[i]),float(val[34]))
json.dump(R,open('cp/agiz.json','w'))
d=np.array([x[0] for x in R.values()]);print(np.histogram(d,[-34,-20,-12,-8,-5,-2,3,6,9,13,21,35]));print([(k,R[k]) for k in('x_L33','x_asc15','x_N11','x_W20','x_W21','02_sehzade_mustafa','x_N20')])
# sheet: kaymışlar + yeni 113
L=[k for k in V if abs(R[k][0])>=5];print(len(L));P=[]
for k in L:
    v=V[k];a=cv2.imread(D+k+'.webp',-1);a=(a[...,:3]*(a[...,3:]/255.)+90*(1-a[...,3:]/255.)).astype(np.uint8);q=np.array(N[k])[:,:2];r=v[2]/2;an=v[3];f=min(4,150/ (330*r));cx,cy=v[0]/2,v[1]/2+50*r
    M=np.float32([[f,0,75-cx*f],[0,f,85-cy*f]]);i=cv2.warpAffine(a,M,(150,180),flags=cv2.INTER_AREA if f<1 else cv2.INTER_CUBIC)
    P_=lambda y:tuple((M@np.r_[v[0]/2+(-(y-509)*r*np.sin(an)),v[1]/2+(y-509)*r*np.cos(an),1]).astype(int).tolist())
    for j in(468,473):x=(M@np.r_[q[j],1]).astype(int);cv2.circle(i,tuple(x.tolist()),2,(0,255,0),-1)
    y=P_(v[6][3]);cv2.line(i,(y[0]-22,y[1]),(y[0]-8,y[1]),(0,255,0),1);y=P_(v[6][3]+R[k][0]);cv2.line(i,(y[0]+8,y[1]),(y[0]+22,y[1]),(0,0,255),1);cv2.putText(i,k[:16]+' %d'%R[k][0],(2,10),0,.33,(255,255,255),1);P.append(i)
n=17;P+=[P[0]*0]*(-len(P)%n);h=len(P)//n;I=np.vstack([np.hstack(P[j*n:j*n+n]) for j in range(h)]);print(I.shape)
m=(h+1)//2;cv2.imwrite('/tmp/y1.png',I[:m*180]);cv2.imwrite('/tmp/y2.png',I[m*180:])
