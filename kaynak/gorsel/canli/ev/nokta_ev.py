import json,os,sys,http.server,threading,functools,numpy as np,time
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
            if 25<w<65 and 80<h<170:return q
    for n,k in enumerate(L):
        a=np.asarray(Image.open(f'boy/{k}.webp').convert('RGBA'))[...,3];y0=np.nonzero((a>128).sum(1)>12)[0][0]
        for tur in((( 380,190),(300,160),(470,220)),((300,130),(300,230),(380,130),(380,260),(470,150),(470,300),(560,250))):
            O=[q for S,d in tur for q in[bir(k,584,2*y0+d,S)] if q is not None]
            if len(O)>=2:break
        if len(O)<2:bad.append(k);continue
        O=np.array(O);m=np.median(O,0);c=m[[468,473,13]].mean(0)*2;an=float(np.arctan2(*(m[473]-m[468])[[1,0]]));R=[q for S in(260,320,390) for q in[bir(k,c[0],c[1]+10,S,an)] if q is not None and np.abs(q[[468,473,13],:2]-m[[468,473,13],:2]).max()<9]
        if len(R)<2:bad.append(k+'?')
        N[k]=np.median(R if len(R)>1 else O,0).round(2).tolist()
        if n%40==0:print(n,round(time.time()-t0),flush=True)
    b.close()
json.dump(N,open(f'nok_{ben}.json','w'));print('BITTI',len(N),bad,flush=True)
