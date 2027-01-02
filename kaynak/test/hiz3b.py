#!/usr/bin/env python3
"""Düello ekranı ne kadar çabuk açılıyor: yavaş bağlantıda (4 Mbit, 120 ms) gerçek sunucu ve sw.js ile. İlk düello, arenada önceden hazırlanmış düello, sayfa yenilenince ve internet kesikken."""
import sys,os,threading,http.server,functools
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
KOK=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','docs')
import time,ortak70
http.server.ThreadingHTTPServer.handle_error=lambda *a:None
class HS(http.server.ThreadingHTTPServer):
    def handle_error(s,*a):pass
class H(http.server.SimpleHTTPRequestHandler):
    yavas=False;protocol_version='HTTP/1.1';kilit=threading.Lock();say=0
    def log_message(s,*a):pass
    def end_headers(s):s.send_header('Cache-Control','no-store');super().end_headers()
    def copyfile(s,a,b):
        d=a.read();H.say+=len(d)
        if not H.yavas:b.write(d);return
        time.sleep(.12)
        for i in range(0,len(d),16384):
            with H.kilit:time.sleep(len(d[i:i+16384])*8/4e6*(.5 if s.path.split('?')[0].endswith('.js') else 1))# js sıkışık gider
            b.write(d[i:i+16384])
sv=HS(('localhost',0),functools.partial(H,directory=KOK));threading.Thread(target=sv.serve_forever,daemon=True).start();U='http://localhost:%d/index.html'%sv.server_port
sorun=0
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':414,'height':736},device_scale_factor=1);HT=[];HIZ=[]
    def ac(offline=False):
        H.yavas=False;g=c.new_page();g.on('pageerror',lambda e:HT.append(str(e)));g.goto(U,wait_until='load',timeout=90000);g.wait_for_function("()=>typeof S!=='undefined'&&typeof duelloBaslat==='function'&&window.__d3b",timeout=60000);g.wait_for_timeout(2500)
        g.evaluate("()=>{localStorage.tlh_d3b=JSON.stringify({y:1,y2:1,n:9});}");HAZ(g);g.wait_for_timeout(4000);H.yavas=len(HIZ)>0;return g
    HAZ=lambda g:(g.evaluate(ortak70.BAS,{}),g.evaluate("(K)=>{"+ortak70.KART+"const o=K[1];eval(K[0])(o);S.gd71=null;S.prn=null;S.yd72=null;S.zn67={};if(window.__yt78)__yt78.kapali=1;if(window.__kd99)__kd99.kapali=1;S.rp229z=null;S.ogretici=null;}",[ortak70.KUR,{}]),g.evaluate("render()"))
    KUR="""([t,a])=>{S.duello=null;window.__t1=0;window.__t0=performance.now();duelloBaslat({tip:t,ad:a,hasar:10,sure:3.6,ek:0,odul:0});render();const f=()=>{const k=document.querySelector('#d3b');if(k&&!k.hidden&&k.querySelector('.d3y').hidden){__t1=performance.now();return;}setTimeout(f,30);};f();}"""
    def olc(g,ad,t,a,sn):
        global sorun
        n0=H.say;g.evaluate(KUR,[t,a])
        try:g.wait_for_function("()=>__t1",timeout=60000);s=g.evaluate("()=>(__t1-__t0)/1000")
        except Exception:s=99
        iyi=s<=sn;sorun+=not iyi;print('✓' if iyi else '✗',ad,round(s,1),'sn ·',round((H.say-n0)/1024),'KB indi · sınır',sn)
        g.evaluate("()=>{S.duello=null;render();}");g.wait_for_timeout(400)
    ESKI='eski' in sys.argv
    g=ac();g.wait_for_function("()=>navigator.serviceWorker.ready.then(r=>r.active&&r.active.state==='activated')",timeout=90000);H.yavas=True;HIZ.append(1)
    olc(g,'ilk düello, hiçbir şey inmemiş','kavga','Topal Rıza',99 if ESKI else 16);olc(g,'aynı rakip yeniden','kavga','Topal Rıza',1.5)
    g.close();g=ac();olc(g,'oyun yeniden açıldı, aynı rakip','kavga','Topal Rıza',99 if ESKI else 3)
    if not ESKI:
        g.close();g=ac();g.evaluate("()=>{S.ekran='oyun';S.panel='arena';render();}");g.wait_for_timeout(7000);olc(g,'arenada, sahne önceden hazır','kavga','Topal Rıza',1.5)
        H.yavas=False;g.wait_for_timeout(60000);k=g.evaluate("async()=>(await (await caches.open('tlhk')).keys()).length");print('arkadan inen dosya',k);iyi=k>=40;sorun+=not iyi
        g.close();g=ac();c.set_offline(True);sv.shutdown();olc(g,'internet kesik','kavga','Topal Rıza',4)
    print('HATA',HT[:5]);b.close()
print('TEMİZ' if not sorun and not HT else 'SORUN');sys.exit(1 if sorun or HT else 0)
