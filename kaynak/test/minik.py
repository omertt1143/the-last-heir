#!/usr/bin/env python3
"""Küçük oyunlar ve gece: bilek güreşi olaydan açılır, oynanır, sonuç oyuna döner; uzun yolda gece kaç kez geliyor sayılır. Resimler /tmp/mk"""
import sys,os,functools,threading,http.server
from playwright.sync_api import sync_playwright
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/mk',exist_ok=True)
class S0(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
BAS=open(K+'/kaynak/test/sweep158.py').read().split("JS='''")[1].split("'''")[0];hata=[];sorun=[]
def ol(ad,ok,ek=''):
    print(('✓ ' if ok else '✗ ')+ad,ek);
    if not ok:sorun.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=b.new_context(viewport={'width':414,'height':736},has_touch=True,service_workers='block').new_page()
    pg.on('pageerror',lambda e:hata.append(str(e)[:300]));pg.on('console',lambda m:hata.append(m.text[:300]) if m.type=='error' else None)
    pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
    for _ in range(4):
        try:pg.get_by_text('Geç',exact=False).first.click(timeout=1200)
        except Exception:pass
    HZ="()=>{S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.ogretici=null;S.enc=null;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=5000;S.sehir='istanbul';S.konusma=null;S.son=null;}"
    pg.evaluate(HZ)
    for kaz in (1,0):
        pg.evaluate("()=>{S.konusma=null;S.mod='sehir';S.panel='arena';UI.sekme='harita';window.__ol161.olayBaslat(window.__ol161.OLAY.find(e=>e.id==='bilek'),false);render();}");pg.wait_for_timeout(700)
        if kaz:pg.screenshot(path='/tmp/mk/1.png')
        a0=pg.evaluate("S.para");pg.evaluate("document.querySelector('[data-t=ol161][data-k=evet]').click()");pg.wait_for_timeout(900)
        if kaz:pg.screenshot(path='/tmp/mk/2.png')
        ol('bilek güreşi açıldı',pg.evaluate("__mk61.acik()&&!!S.olay161"));pg.click('#mk61 .ka button');pg.mouse.move(200,680);pg.mouse.down();pg.wait_for_timeout(900)
        if kaz:
            pg.evaluate("Object.assign(__mk61.D,{x:.35,e:'gev',et:3})");pg.wait_for_timeout(250);pg.screenshot(path='/tmp/mk/3.png');pg.mouse.up();pg.evaluate("Object.assign(__mk61.D,{x:-.55,e:'yuk',et:3})");pg.wait_for_timeout(250);pg.screenshot(path='/tmp/mk/4.png')
        pg.mouse.up();pg.evaluate(f"__mk61.D.x={'1.2' if kaz else '-1.2'}");pg.wait_for_function("!__mk61.acik()",timeout=25000);pg.wait_for_timeout(500)
        ol('sonuç '+('kazandı' if kaz else 'kaybetti'),pg.evaluate("S.para")-a0==(10 if kaz else -10) and pg.evaluate("!S.olay161&&!!S.konusma&&!__mk61.acik()"),pg.evaluate("S.konusma&&S.konusma.anlat"))
    # uzun yol: 20 gün
    pg.evaluate(HZ);r=pg.evaluate("""async()=>{S.konusma=null;S.panel=null;S.beceri.izsurme=500;S.gece37=null;S.geceSon37=null;UI.sekme='harita';let sor=0,kamp=0,son=null,gun=0;const kar=window.karsilasma;
      for(let y=0;y<4;y++){S.mod='dunya';S.aktif=null;isBaslat({tur:'yol',from:'istanbul',to:'halep',gun:8,sure:8,encAt:9,duraklar:[],durakI:0,deniz:false});clearInterval(TICK);
        for(let i=0;i<4000&&S.aktif;i++){const a=S.aktif;if(S.enc){S.enc=null;a.durdu=false;}if(a.geceSor){sor++;document.querySelector('[data-gc37=kamp]').click();clearInterval(TICK);}if(a.uyku>0&&son!==y+'.'+a.geceI){son=y+'.'+a.geceI;kamp++;}a.durdu=false;adim();clearInterval(TICK);}gun+=8;S.konusma=null;S.son=null;S.hikayeKart=null;S.olay161=null;S.enc=null;}
      return {sor,kamp,gun};}""");ol('gece bir kez soruldu',r['sor']==1,r);ol('gece seyrek',r['kamp']<=r['gun']/3+1 and r['kamp']>=4,r)
    b.close()
print('hatalar',hata[:5]);print('SORUN' if sorun or hata else 'TEMİZ',sorun);sys.exit(1 if sorun or hata else 0)
