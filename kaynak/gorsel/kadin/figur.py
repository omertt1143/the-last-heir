import cv2,numpy as np,http.server,threading,functools,json
from playwright.sync_api import sync_playwright
U='/mnt/user-data/uploads/'
B={'kalfa_1':'3f6e2c7a','kalfa_2':'fd071a43','kalfa_3':'8f7dc84c','kahya_1':'7c5cd13b','kahya_2':'aee5bcb6','kahya_3':'a6386de9','klara_1':'66629bee','klara_2':'ef766e2c'}
F={}
for k,f in B.items():F[k]=cv2.imread(U+f+'-image.png',-1)
q=lambda x0,y0,x1,y1:[int(v/.36) for v in(x0,y0,x1,y1)]
for k in 'gerda yuliya katerina nur ferah leyla sofia meryem seyyide'.split():
    im=cv2.imread(f'kes/{k}.png',-1);a=im[...,3].astype('f4')/255
    if k=='gerda':
        # mum: GrabCut ile
        x0,y0,x1,y1=q(248,188,296,332);R=im[y0:y1,x0:x1,:3].copy();m=np.where(a[y0:y1,x0:x1]>.8,1,2).astype('u1');X=lambda x,y:(int(x/.36)-x0,int(y/.36)-y0)
        cv2.rectangle(m,X(265,224),X(277,268),1,-1);cv2.ellipse(m,X(271,209),(6,26),0,0,360,1,-1);m[:, :8]=np.where(m[:, :8]==1,1,0);b=np.zeros((1,65));f=b.copy()
        bg=np.ones_like(m,bool);p0=X(258,195);p1=X(290,332);bg[p0[1]:p1[1],p0[0]:p1[0]]=False;m[bg&(m!=1)]=0
        cv2.grabCut(R,m,None,b,f,4,cv2.GC_INIT_WITH_MASK);g=cv2.GaussianBlur(((m==1)|(m==3)).astype('f4'),(0,0),1.5);a[y0:y1,x0:x1]=np.maximum(a[y0:y1,x0:x1],g)
    KS={'seyyide':([(88,366),(196,366),(214,400),(228,440),(236,500),(56,500),(66,440),(82,400)],(20,360,285,500)),'yuliya':([(62,398),(226,398),(232,440),(236,520),(48,520),(54,440)],(12,392,292,520))}
    if k in KS:
        L,z=KS[k];x0,y0,x1,y1=q(*z);R=im[y0:y1,x0:x1,:3].copy();m=np.full(R.shape[:2],2,'u1');pp=(np.array(L)/.36-[x0,y0]).astype(int);cv2.fillPoly(m,[pp],1);zz=cv2.dilate((m==1).astype('u1'),np.ones((75,75)));m[(zz==0)&(a[y0:y1,x0:x1]<.3)]=0
        cv2.grabCut(R,m,None,np.zeros((1,65)),np.zeros((1,65)),5,cv2.GC_INIT_WITH_MASK);g=((m==1)|(m==3)).astype('u1');g=cv2.morphologyEx(cv2.morphologyEx(g,cv2.MORPH_CLOSE,np.ones((25,25))),cv2.MORPH_OPEN,np.ones((21,21)));a[y0:y1,x0:x1]=np.maximum(a[y0:y1,x0:x1],cv2.GaussianBlur(g.astype('f4'),(0,0),1.5))
    a=np.clip((a-.4)/.45,0,1);n,l,st,_=cv2.connectedComponentsWithStats((a>.3).astype('u1'));a*=cv2.dilate((l==1+st[1:,4].argmax()).astype('u1'),np.ones((5,5)))
    F[k]=np.dstack([im[...,:3],(a*255).astype('u1')])
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8178),functools.partial(Q,directory='.'));threading.Thread(target=sv.serve_forever,daemon=True).start()
S=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.goto('http://127.0.0.1:8178/yuz3.html')
    for k,im in F.items():
        cv2.imwrite('tmp.png',im);y0=np.nonzero((im[...,3]>128).sum(1)>20)[0][0];xs=np.nonzero(im[y0+60:y0+120,:,3].max(0)>128)[0];cx=(xs[0]+xs[-1])/2;e=None
        for s in(420,520,640,340):
            for d in(200,240,160):
                e=e or g.evaluate(f"bul('tmp.png?{k}{s}{d}',{cx*2},{(y0+d)*2},{s*2},0)")
        if not e:print('YOK',k);continue
        e=np.array(e)/2;c=(e[468]+e[473])/2;io=np.hypot(*(e[473]-e[468])[:2]);h=np.hypot(*(e[152]-e[10])[:2]);io=max(io,h*.4);s=54/io;print(k,'io',round(io),'olcek',round(s,3))
        al=im[...,3:].astype('f4')/255;pm=np.dstack([im[...,:3]*al,im[...,3:]]).astype('f4')
        M=np.float32([[s,0,292-c[0]*s],[0,s,186-c[1]*s]])
        pb=cv2.GaussianBlur(pm,(0,0),max(.01,.32/s)) if s<.8 else pm
        o=cv2.warpAffine(pb,M,(584,776),flags=cv2.INTER_CUBIC);A=o[...,3:].clip(0,255);rgb=(o[...,:3]/np.maximum(A/255,.02)).clip(0,255);o=np.dstack([rgb,A]).round().astype('u1');o[...,:3][A[...,0]<2]=0
        cv2.imwrite(f'boy/x_{k}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,90]);v=(rgb*(A/255)+np.array([95,120,130])*(1-A/255)).astype('u1');S.append(v)
    b.close()
S=[cv2.resize(x,None,fx=.62,fy=.62,interpolation=cv2.INTER_AREA) for x in S]
S+=[S[0]*0]*(-len(S)%6);cv2.imwrite('fig.jpg',np.vstack([np.hstack(S[i:i+6]) for i in range(0,len(S),6)]))
