#!/usr/bin/env python3
"""Haritada dokunma: şehrin üstünde kervan varken şehir seçilir, gidilen yere yeniden dokunmak para almaz"""
import sys,os,functools,threading,http.server
from playwright.sync_api import sync_playwright
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/ok',exist_ok=True)
class S0(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
BAS=open(K+'/kaynak/test/sweep158.py').read().split("JS='''")[1].split("'''")[0];hata=[];sorun=[];SEC=sys.argv[1:] 
def ol(ad,ok,ek=''):
    print(('✓ ' if ok else '✗ ')+ad,ek,flush=True)
    if not ok:sorun.append(ad)
HZ="()=>{S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.ogretici=null;S.enc=null;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=9000;S.sehir='istanbul';S.konusma=null;S.son=null;S.mod='sehir';S.panel=null;S.aktif=null;S.savas=null;S.kusatma=null;}"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=b.new_context(viewport={'width':414,'height':736},has_touch=True,service_workers='block').new_page()
    pg.on('pageerror',lambda e:hata.append(str(e)[:300]));pg.on('console',lambda m:hata.append(m.text[:300]) if m.type=='error' else None)
    pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
    for _ in range(4):
        try:pg.get_by_text('Geç',exact=False).first.click(timeout=1200)
        except Exception:pass
    W=pg.wait_for_timeout
    pg.evaluate(HZ);pg.evaluate("()=>{S.para=5000;S.ordu={};S.yoldas=[];S.sehir='bahcesaray' in CITIES?'bahcesaray':'kefe';S.mod='dunya';UI.sekme='harita';S.hedef=null;S.enc=null;render();}");W(4000)
    if not pg.evaluate("!!window.__glHarita"):print('harita açılmadı',hata[:3]);sys.exit(2)
    U="const G=__glHarita,c=G.sehirler.find(c=>c.id==='istanbul');"
    KUR="()=>{"+U+"G.cam.z=Math.max(G.cam.zmin,2.2);G.cam.x=200-c.x*G.cam.z;G.cam.y=300-c.y*G.cam.z;const k=Object.values(G.birimler);window.__k=k.length;k.forEach((u,i)=>{if(i<3){u.spr.x=c.x+(i-1)*2;u.spr.y=c.y-1.5;}});return [k.length,G.cam.z];}"
    DK="([dx,dy])=>{("+KUR+")();"+U+"G.dokun(c.x*G.cam.z+G.cam.x+dx,c.y*G.cam.z+G.cam.y+dy);clearInterval(TICK);return {kart:!!document.querySelector('#np169k'),to:S.aktif&&S.aktif.to,yer:S.aktif&&S.aktif.yer,para:S.para,uyari:!!UI.erzakUyari};}"
    print('  ',pg.evaluate(KUR))
    for d in ([0,0],[-6,-8],[9,-9]):
        pg.evaluate("()=>{const e=document.querySelector('#np169k');if(e)e.remove();S.aktif=null;S.poz218=null;S.hedef=null;S.hedefYer=null;UI.erzakUyari=null;clearInterval(TICK);}");W(400);r=pg.evaluate(DK,d);ol('kervan üstündeyken şehir seçildi %s'%d,not r['kart'] and (r['to']=='istanbul' or r['uyari']),r)
    if not pg.evaluate("!!S.aktif"):pg.evaluate("()=>{S.hedef='istanbul';yolaBasla(true);clearInterval(TICK);}")
    p0=pg.evaluate("S.para");pg.evaluate("()=>{S.aktif.p=.3;}")
    for i in range(3):W(400);r=pg.evaluate(DK,[0,0])
    ol('aynı yere dokunmak para almıyor',r['para']==p0 and pg.evaluate("S.aktif&&S.aktif.p")>=.3,[p0,r['para'],pg.evaluate("S.aktif&&S.aktif.p")])
    W(400);r=pg.evaluate("()=>{const G=__glHarita,c=G.sehirler.find(c=>c.id==='edirne');G.dokun(c.x*G.cam.z+G.cam.x,c.y*G.cam.z+G.cam.y);clearInterval(TICK);return [S.aktif&&S.aktif.to,S.aktif&&S.aktif.yer];}");ol('başka şehre yön değişiyor',r[0]=='edirne',r)
    # kervan şehirden uzaktayken kart yine açılır
    pg.evaluate("()=>{S.aktif=null;S.poz218=null;S.hedef=null;}");W(400);r=pg.evaluate("()=>{"+U+"G.cam.z=8;G.cam.x=200-c.x*8;G.cam.y=300-c.y*8;const u=Object.values(G.birimler)[0];u.spr.x=c.x+11;u.spr.y=c.y-11;u.gz=true;G.dokun((c.x+11)*8+G.cam.x,(c.y-11)*8+G.cam.y);clearInterval(TICK);return !!document.querySelector('#np169k');}");ol('uzaktaki kervanın kartı açılıyor',r)
    SIF="S.aktif=null;S.enc=null;S.poz218=null;S.hedef=null;S.hedefYer=null;UI.erzakUyari=null;S.sehir='kefe';S.mod='dunya';S.para=5000;S.ordu={};const e=document.querySelector('#np169k');if(e)e.remove();render();clearInterval(TICK);"
    DUR="()=>{const r={to:S.aktif&&S.aktif.to,uyari:!!UI.erzakUyari,yazi:document.body.innerText.includes('Erzakın yetmiyor')};clearInterval(TICK);return r;}"
    KV="()=>{"+SIF+"const D=__yh169.N(),k=D.kv[0];k.from='istanbul';k.to='edirne';k.t=0;k.p=0;__yh169.kartAc(k.id);return !!document.querySelector('[data-np2=git]');}"
    print('  kart düğmesi',pg.evaluate(KV));c=pg.evaluate("document.querySelector('[data-np2=git]').dataset.c");pg.click('[data-np2=git]');W(300);r=pg.evaluate(DUR);ol('karttaki düğme yola çıkarıyor',r['to']==c,[c,r])
    pg.evaluate(KV);pg.evaluate("()=>{S.ordu={azap:49};orduSay();UI.harSheetMan=0;S.stok=S.stok||{};}");pg.click('[data-np2=git]');W(500);r=pg.evaluate(DUR);ol('erzak azsa uyarı görünüyor',r['to']==c or r['yazi'],r)
    p1=pg.evaluate("S.para");pg.evaluate("document.querySelector('[data-a=erzakYol]').click()");W(400);r=pg.evaluate(DUR);ol('erzak alınca yola çıkıyor',r['to']==c,[r,p1,pg.evaluate("S.para")])
    pg.evaluate(KV);pg.evaluate("()=>{S.para=0;}");pg.click('[data-np2=git]');W(200);ol('para yoksa sebebi yazıyor',pg.evaluate("!S.aktif&&document.body.innerText.includes('paran yetmiyor')"))
    pg.evaluate("()=>{"+SIF+"S.poz218={x:CITIES.kefe.x+3,y:CITIES.kefe.y-3};render();}");W(400);v=pg.locator('[data-sd=sehir]');print('  ordugâh düğmesi',v.count());
    if v.count():pg.evaluate("document.querySelector('[data-sd=sehir]').click()");W(200);ol('ordugâhtan şehre git',bool(pg.evaluate(DUR)['to']),pg.evaluate("S.aktif&&S.aktif.to"))
    pg.evaluate("()=>{"+SIF+"__hs198.araAc();}");W(300);pg.evaluate("()=>{const i=document.querySelector('#hs198a');i.value='ista';i.dispatchEvent(new Event('input',{bubbles:true}));}");W(300);n=pg.evaluate("document.querySelectorAll('#hs198 [data-c]').length");print('  arama listesi',n)
    if n:pg.evaluate("document.querySelector('#hs198 [data-c]').click()");W(400);ol('aramadan şehir seçince yola çıkıyor',bool(pg.evaluate(DUR)['to']),pg.evaluate("S.aktif&&S.aktif.to"))
    b.close()
print('hatalar',hata[:5]);print('SORUN' if sorun or hata else 'TEMİZ',sorun);sys.exit(1 if sorun or hata else 0)
