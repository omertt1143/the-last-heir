import re,json,os,http.server,threading,functools,numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
K='/home/claude/oyun/';s=open(K+'js/oyun_99_canli_veri.js').read();V=json.loads(s[s.index('{"'):s.rindex('}')+1])
B=sorted(f[:-5] for f in os.listdir('boy') if f.endswith('.webp') and f!='derin.webp');L=[k for k in B if k not in V];print(len(B),len(V),'eksik',len(L))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8177),functools.partial(Q,directory='.'));threading.Thread(target=sv.serve_forever,daemon=True).start()
# yüz hep aynı boyda: göz ortası dağılımı mevcutlardan
E=np.array([V[k][:3] for k in V]);print('göz x,y,r',np.percentile(E,[2,50,98],0).round(2).tolist())
N={};bad=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.goto('http://127.0.0.1:8177/yuz3.html')
    def dene(L):
        for k in L:
            a=np.asarray(Image.open(f'boy/{k}.webp').convert('RGBA'))[...,3];y0=np.nonzero(a.max(1)>128)[0][0];O=[]
            P=[(584,Y,S) for S in (300,380,470) for Y in (2*y0+130,2*y0+190,2*y0+250)]
            for X,Y,S in P:
                e=g.evaluate(f"bul('boy/{k}.webp',{X},{Y},{S},0)")
                if e:
                    q=np.array(e)/2;w=np.hypot(*(q[473]-q[468])[:2]);h=np.hypot(*(q[152]-q[10])[:2])
                    if 25<w<65 and 80<h<170:O.append(q)
            if len(O)<3:bad.append(k);continue
            O=np.array(O);m=np.median(O,0);d=np.abs(O[:,[468,473,13,152],:2]-m[[468,473,13,152],:2]).max((1,2));O=O[d<9]
            if len(O)<3:bad.append(k);continue
            # ince: ortancanın çevresinden iki kez daha
            c=m[[468,473,13]].mean(0)*2;R=[]
            for S in (260,320,390):
                e=g.evaluate(f"bul('boy/{k}.webp',{c[0]},{c[1]+10},{S},{float(np.arctan2(*(m[473]-m[468])[[1,0]]))})")
                if e:R.append(np.array(e)/2)
            R=[r for r in R if np.abs(r[[468,473,13],:2]-m[[468,473,13],:2]).max()<9]
            N[k]=np.median(R if len(R)>1 else O,0).round(2).tolist()
    dene(L);b.close()
json.dump(N,open('nok.json','w'));print(len(N),'bulundu; bulunamayan',bad)
