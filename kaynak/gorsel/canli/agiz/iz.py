"""Gerçek dudak arasını resimden izler. iz(k,v) -> [X,w,yk,yc,eg] (ölçü birimi) + güven"""
import json,cv2,numpy as np,ciz,sys
B='/home/claude/the-last-heir/docs/por/boy/';Z=2;HX,HY=100,46
def kirp(k,v):
    a=cv2.imread(B+k+'.webp',-1).astype('f4');al=a[...,3:]/255;a=a[...,:3]*al+110*(1-al);r=v[2]/2;an=v[3];ag=v[6]
    X,Y=np.meshgrid(np.arange(-HX*Z,HX*Z+1)/Z,np.arange(-HY*Z,HY*Z+1)/Z);qx=(ag[0]-478.5+X)*r;qy=(ag[3]-509+Y)*r;c,s=np.cos(an),np.sin(an)
    return cv2.remap(a,(v[0]/2+qx*c-qy*s).astype('f4'),(v[1]/2+qx*s+qy*c).astype('f4'),cv2.INTER_CUBIC).clip(0,255)
def egri(v,u):return v[2]+(v[3]-v[2])*(1-u*u)+v[4]*u
def iz(k,v):
    p=kirp(k,v);ag=v[6];lab=cv2.cvtColor((p/255).astype('f4'),cv2.COLOR_BGR2LAB);L=lab[...,0];A=cv2.GaussianBlur(lab[...,1],(0,0),4)
    n=cv2.GaussianBlur(L,(0,0),sigmaX=5,sigmaY=2);b=cv2.GaussianBlur(L,(0,0),sigmaX=5,sigmaY=11);val=(b-n)/max(4,b.mean()*.22)
    # altı dudak rengi (kırmızı) olan vadi yeğlenir
    alt=np.roll(A,-14,0);red=(alt-np.median(A))/6;S=val*1.6+np.clip(red,-1,1.5)*.55
    H,W=S.shape;xs=np.arange(W)/Z-HX;w=ag[1]/1.17;u=xs/ag[1];y0=(egri(ag,u.clip(-1,1))-ag[3]+HY)*Z
    yy=np.arange(H)[:,None];S=S-np.abs(yy-y0[None])*.028
    i0,i1=[int((x+HX)*Z) for x in(-w*.95,w*.95)];st=4;cols=list(range(i0,i1,st));D=S[:,cols[0]].copy();bk=[]
    for c in cols[1:]:
        E=np.stack([np.roll(D,d)-abs(d)*.09 for d in range(-3,4)]);j=E.argmax(0);bk.append(j-3);D=E.max(0)+S[:,c]
    D[:6]=D[-20:]=-1e9;y=int(D.argmax());g=D[y]/len(cols);Y=[y]
    for j in bk[::-1]:y=int(np.clip(y-j[y],0,H-1));Y.append(y)
    Y=np.array(Y[::-1])/Z-HY;U=xs[cols]/ag[1];M=np.c_[1-U*U,U*U,U];wt=np.ones(len(U))
    for _ in range(4):
        q=np.linalg.lstsq(M*wt[:,None],Y*wt,rcond=None)[0];e=Y-M@q;wt=1/(1+(e/3)**2)
    dv=val[((Y+HY)*Z).astype(int),cols].mean()
    return dict(yc=float(q[0]),yk=float(q[1]),eg=float(q[2]),art=float(np.abs(e).mean()),g=float(g),vadi=float(dv),Y=Y,x=xs[cols],p=p)
if __name__=='__main__':
    V=ciz.veri('/home/claude/the-last-heir/js','ev' in sys.argv);T=[];C={};L=sorted(V)
    for k in L:
        r=iz(k,V[k]);C[k]=r;i=r['p'].astype(np.uint8).copy();ag=V[k][6]
        ii=np.hstack([i,i])
        for x in range(-int(ag[1]),int(ag[1]),1):
            u=x/ag[1];a=egri(ag,u)-ag[3];b=r['yk']+(r['yc']-r['yk'])*(1-u*u)+r['eg']*u
            for yy_,c,o in((a,(0,255,0),0),(b,(255,255,0),0)):cv2.circle(ii,(int((x+HX)*Z)+o,int((yy_+HY)*Z)),0,c,-1)
        ii=cv2.resize(ii,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA) if 0 else ii
        d=max(abs(r['yc']),abs(r['yk']-(ag[2]-ag[3])),abs(r['eg']-ag[4]));r['d']=d;cv2.putText(ii,f"{k[:22]} d{d:.0f} v{r['vadi']:.1f}",(4,180),0,.45,(255,255,255),1);T.append((d,k,ii))
    json.dump({k:{a:b for a,b in r.items() if a not in('Y','x','p')} for k,r in C.items()},open('iz_ev.json' if 'ev' in sys.argv else 'iz.json','w'))
    d=np.array([t[0] for t in T]);print(np.percentile(d,[10,25,50,75,90,97]),(d>6).sum(),len(d))
    T.sort(key=lambda t:-t[0]);n=4
    for q in range(0,min(len(T),240),40):
        y=[t[2] for t in T[q:q+40]];y+=[y[0]*0]*(-len(y)%n);I=np.vstack([np.hstack(y[z:z+n]) for z in range(0,len(y),n)]);cv2.imwrite(f"{'ev' if 'ev' in sys.argv else 'iz'}{q//40}.jpg",cv2.resize(I,None,fx=.6,fy=.6,interpolation=cv2.INTER_AREA),[1,90])
