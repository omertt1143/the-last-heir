import sys,re,json,os,cv2,numpy as np;sys.path.insert(0,'h')
# iki göz birlikte kapansın: kapak yükseklikleri eşitlenir
import hazirla
K='/home/claude/oyun/';N=json.load(open('nok.json'));W,H=584,776;G=lambda a,s:cv2.GaussianBlur(a,(0,0),s);V={};Z={};AG={};ELLE=json.load(open('elle_ag.json')) if os.path.exists('elle_ag.json') else {};Nn=json.load(open('nok.json'));P=[]
R=lambda v:[round(float(x),1) for x in v]
for k in sorted(N,key=lambda k:(k=='rol_saf_pehlivan',k)):
    hazirla.N[k]=(np.array(N[k])*2).tolist();o=hazirla.olc(k);im=cv2.imread(f'boy/{k}.webp',-1);assert im.shape==(H,W,4),(k,im.shape);r=o['r'];ex,ey=o['e'];an=o['an'];ag=o['ag'];u=r/2;g_=o['goz'];b_=max(g_[6],g_[14]);g_[6]=max(g_[6],b_-1);g_[14]=max(g_[14],b_-1);b_=max(g_[7],g_[15]);g_[7]=max(g_[7],b_-1);g_[15]=max(g_[15],b_-1);cx,cy=ex/2,ey/2
    a=im[...,:3].astype('f4');X,Y=np.meshgrid(np.arange(-40,41),np.arange(-34,35));qx=(ag[0]-478.5+X)*u;qy=(ag[3]-509+Y)*u;c,s=np.cos(an),np.sin(an)
    p=cv2.remap(a,(cx+qx*c-qy*s).astype('f4'),(cy+qx*s+qy*c).astype('f4'),cv2.INTER_CUBIC);p=cv2.GaussianBlur(p,(0,0),1.3);pr=np.median(p.mean(-1)[:,18:63],1);bant=np.convolve(np.pad(pr,10,'edge'),np.ones(21)/21,'valid')
    val=(bant-pr)-np.abs(np.arange(-34,35))*.12;d=int(val.argmax())-34;AG[k]=[d,float(val.max()),float(val[34])];y0=ag[3]
    dd=ELLE[k] if k in ELLE else d*(.62 if abs(d)>=15 else .35 if abs(d)>=10 else 0);ag[3]+=dd;ag[2]+=dd
    V[k]=[*R(o['e']),round(r,3),round(an,3),R(o['goz']),R(o['kas']),R(ag),[1552,40,1128,40,1128,2,0,0,1552,1552,0,0],(1 if hazirla.kadin(k) else 0)+(2 if hazirla.cocuk(k) else 0)+(4 if k in hazirla.AGIZSIZ else 0)+(8 if k in hazirla.GOZSUZ else 0)]
    yy,xx=np.mgrid[0:H,0:W].astype('f4');dm=np.sqrt(np.clip(1-((xx-cx)/(150*u))**2-((yy-cy-20*u)/(230*u))**2,0,1));bur=np.exp(-((xx-cx)/(26*u))**2-((yy-cy-75*u)/(48*u))**2);n=150+62*dm+16*bur
    ch=cy+(ag[6]-509)*u;t=np.clip((yy-ch+10*u)/(95*u),0,1);t=t*t*(3-2*t);n=np.maximum(n,110)*(1-t)+165*t;Z[k]=cv2.resize(G(n.astype('f4'),3),(60,70),interpolation=cv2.INTER_AREA)
    # denetim karesi
    b=(im[...,:3]*(im[...,3:]/255.)+90*(1-im[...,3:]/255.)).astype('uint8');f=150/(330*u);M=np.float32([[f,0,75-cx*f],[0,f,70-cy*f]]);i=cv2.warpAffine(b,M,(150,180),flags=cv2.INTER_AREA if f<1 else cv2.INTER_CUBIC)
    def S(x,y):
        q=[(x-478.5)*u,(y-509)*u];w=[cx+q[0]*c-q[1]*s,cy+q[0]*s+q[1]*c,1];return tuple((M@w).astype(int).tolist())
    g=o['goz']
    for j in(0,8):cv2.circle(i,S(g[j+2],g[j+3]),2,(0,255,0),-1);cv2.line(i,S(g[j]-g[j+1],g[j+4]-g[j+5]*1.25),S(g[j]+g[j+1],g[j+4]+g[j+5]*1.25),(0,255,255),1)
    cv2.line(i,S(ag[0]-ag[1],ag[3]),S(ag[0]-ag[1]*.35,ag[3]),(0,255,0),1);cv2.line(i,S(ag[0]+ag[1]*.35,ag[3]),S(ag[0]+ag[1],ag[3]),(0,255,0),1)
    cv2.putText(i,k[:18]+' %d'%d,(2,176),0,.33,(255,255,255),1);P.append(i)
s=open(K+'js/oyun_99_canli_veri.js').read() if not os.path.exists('veri0.js') else open('veri0.js').read();open('veri0.js','w').write(s)
if not os.path.exists('derin0.webp'):open('derin0.webp','wb').write(open(K+'docs/por/boy/derin.webp','rb').read())
i=s.index('{"');E=json.loads(s[i:s.rindex('}')+1]);D=cv2.imread('derin0.webp',0);son=max(v[9] for v in E.values())+1;ny=-(-(son+len(V))//20);A=np.zeros((ny*70,1200),'uint8');A[:min(D.shape[0],ny*70)]=D
for j,k in enumerate(V):
    m=son+j;A[m//20*70:m//20*70+70,m%20*60:m%20*60+60]=Z[k].clip(0,255);V[k].append(m)
E.update(V);cv2.imwrite('derin.webp',np.dstack([A]*3),[cv2.IMWRITE_WEBP_QUALITY,92])
open('veri.js','w').write(s[:i]+json.dumps(E,separators=(',',':'),ensure_ascii=False)+s[s.rindex('}')+1:]);print('ilk',son,'toplam',len(E),A.shape,os.path.getsize('derin.webp'));json.dump(AG,open('agiz2.json','w'))
n=15
for q in range(0,len(P),75):
    y=P[q:q+75];y+=[y[0]*0]*(-len(y)%n);cv2.imwrite(f'den{q//75}.png',np.vstack([np.hstack(y[z:z+n]) for z in range(0,len(y),n)]))
