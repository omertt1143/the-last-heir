import cv2,numpy as np,http.server,threading,functools,json
from playwright.sync_api import sync_playwright
U='/mnt/user-data/uploads/'
B={'kalfa_1':'3f6e2c7a','kalfa_2':'fd071a43','kalfa_3':'8f7dc84c','kahya_1':'7c5cd13b','kahya_2':'aee5bcb6','kahya_3':'a6386de9','klara_1':'66629bee','klara_2':'ef766e2c'}
F={}
import glob,os
for f in sorted(glob.glob('up/*.png')):
    k=os.path.basename(f)[:-4];im=cv2.imread('kes/'+k+'.png',-1);a=im[...,3].astype('f4')/255;h,w=a.shape;c=cv2.GaussianBlur(im[...,:3],(0,0),2)
    bg=np.median(c[:60].reshape(-1,3),0);yak=(np.abs(c.astype(int)-bg).max(-1)<16).astype('u1');a0=a.copy();acik=(np.abs(c.astype(int)-bg).max(-1)<14)&(a<.42);acik|=(k in('bogna','emine'))&(np.abs(c.astype(int)-bg).max(-1)<22)&(a<.9)&(np.arange(h)[:,None]<620);yak[a>.85]=0
    n,l,st,_=cv2.connectedComponentsWithStats(yak);kn=set(l[0])|set(l[:int(h*.93),0])|set(l[:int(h*.93),-1]);kn.discard(0);dis=np.isin(l,list(kn)).astype('u1')
    ic=cv2.erode(1-dis,np.ones((9,9)));n,l,st,_=cv2.connectedComponentsWithStats(((a>.25)&(ic>0)).astype('u1'));g=cv2.morphologyEx((l==1+st[1:,4].argmax()).astype('u1'),cv2.MORPH_CLOSE,np.ones((41,41)))
    g=(g>0)&(ic>0);a=np.maximum(np.clip((a-.4)/.45,0,1),cv2.GaussianBlur(g.astype('f4'),(0,0),1.6))
    a*=1-cv2.GaussianBlur(cv2.dilate(cv2.morphologyEx(acik.astype('u1'),cv2.MORPH_OPEN,np.ones((3,3))),np.ones((5,5))).astype('f4'),(0,0),1.2)
    n,l,st,_=cv2.connectedComponentsWithStats((a>.3).astype('u1'));a*=cv2.dilate((l==1+st[1:,4].argmax()).astype('u1'),np.ones((5,5)));F[k]=np.dstack([im[...,:3],(a*255).astype('u1')])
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
        e=np.array(e)/2;c=(e[468]+e[473])/2;io=np.hypot(*(e[473]-e[468])[:2]);h=np.hypot(*(e[152]-e[10])[:2]);io=max(io,h*.4);s={'bogna':.42,'emine':.43}.get(k,54/io);print(k,'io',round(io),'olcek',round(s,3))
        al=im[...,3:].astype('f4')/255;pm=np.dstack([im[...,:3]*al,im[...,3:]]).astype('f4')
        M=np.float32([[s,0,{'lucia_2':310,'bogna':243,'emine':322}.get(k,292)-c[0]*s],[0,s,186-c[1]*s]])
        pb=cv2.GaussianBlur(pm,(0,0),max(.01,.32/s)) if s<.8 else pm
        o=cv2.warpAffine(pb,M,(584,776),flags=cv2.INTER_CUBIC);A=o[...,3:].clip(0,255);rgb=(o[...,:3]/np.maximum(A/255,.02)).clip(0,255);o=np.dstack([rgb,A]).round().astype('u1');o[...,:3][A[...,0]<2]=0
        cv2.imwrite(f'boy/x_{k}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,90]);v=(rgb*(A/255)+np.array([95,120,130])*(1-A/255)).astype('u1');S.append(v)
    b.close()
S=[cv2.resize(x,None,fx=.62,fy=.62,interpolation=cv2.INTER_AREA) for x in S]
S+=[S[0]*0]*(-len(S)%8);cv2.imwrite('fig3.jpg',np.vstack([np.hstack(S[i:i+8]) for i in range(0,len(S),8)]))
