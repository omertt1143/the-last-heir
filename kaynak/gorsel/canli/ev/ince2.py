import re,json,os,sys,http.server,threading,functools,numpy as np,time
from PIL import Image
from playwright.sync_api import sync_playwright
ben=int(sys.argv[1]);L=sorted(f[:-5] for f in os.listdir('boy/') if '_ev' in f and f.endswith('.webp'))[ben::2]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8177+ben),functools.partial(Q,directory='.'));threading.Thread(target=sv.serve_forever,daemon=True).start()
N={};bad=[];t0=time.time()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.goto(f'http://127.0.0.1:{8177+ben}/yuz3.html')
    def bir(k,X,Y,S,a=0):
        e=g.evaluate(f"bul('boy/{k}.webp',{X},{Y},{S},{a})")
        if e:
            q=np.array(e)/2;w=np.hypot(*(q[473]-q[468])[:2]);h=np.hypot(*(q[152]-q[10])[:2])
            if 25<w<100 and 80<h<250:return q
    ESK=json.load(open(f'nok_{ben}.json'));BAD=set(x.rstrip('?') for x in re.findall(r"'(x_\w+\??)'",open(f'n{ben}.log').read()));N=dict(ESK);BAD|={k for k in ESK if np.hypot(*(np.array(ESK[k][473])-ESK[k][468])[:2])>56};kalan=[]
    P=lambda q:q[[468,473,13,152],:2]
    for k in sorted(BAD):
        a=np.asarray(Image.open(f'boy/{k}.webp').convert('RGBA'))[...,3];y0=np.nonzero((a>128).sum(1)>12)[0][0];U=[]
        for S0,dy,dx in((340,190,0),(400,230,0),(480,280,0),(560,320,0),(640,300,0)):
            c=(584+dx,2*y0+dy);an=0;on=None
            for t in range(6):
                q=bir(k,c[0],c[1],S0 if t==0 else 2.05*float(np.hypot(*(on[152]-on[10])[:2]))*1.25,an)
                if q is None:break
                c=q[[468,473,13]].mean(0)*2+np.array([0,8,0]);an=float(np.arctan2(*(q[473]-q[468])[[1,0]]))
                ok=on is not None and np.abs(P(q)-P(on)).max()<2.5;on=q
                if ok:U.append(q);break
        if not U:kalan.append(k+('' if k in ESK else '!'));continue
        U=np.array(U);d=[(np.abs(P(q)-np.array([P(z) for z in U])).max((1,2))<7).sum() for q in U];q=U[int(np.argmax(d))];N[k]=np.median([z for z in U if np.abs(P(q)-P(z)).max()<7],0).round(2).tolist()
        if max(d)<3:kalan.append(k+'~%d/%d'%(max(d),len(U)))
    b.close()
json.dump(N,open(f'nok_{ben}.json','w'));print('BITTI',len(N),kalan,flush=True)
