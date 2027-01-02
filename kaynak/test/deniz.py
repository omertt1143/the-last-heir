#!/usr/bin/env python3
"""Deniz sınaması: şehir menüsünden denize açılır, başka limana varır, savaşa girer, denizdeyken sayfayı yeniler, şehre döner.
Kullanım: python3 kaynak/test/deniz.py [genişlik yükseklik]   (docs/ klasörünü kendi sunucusundan açar; resimler /tmp/dnz)"""
import sys,os,functools,threading,http.server
from playwright.sync_api import sync_playwright
W,H=([int(x) for x in sys.argv[1:] if x.isdigit()]+[414,736])[:2]; K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
class S0(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
os.makedirs('/tmp/dnz',exist_ok=True);BAS=open(K+'/kaynak/test/sweep158.py').read().split("JS='''")[1].split("'''")[0]
hata=[];sorun=[]
def ol(ad,ok,ek=''):
    print(('✓ ' if ok else '✗ ')+ad,ek);
    if not ok:sorun.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':W,'height':H},has_touch=True,service_workers='block');pg=c.new_page()
    pg.on('pageerror',lambda e:hata.append(str(e)[:300]));pg.on('console',lambda m:hata.append(m.text[:300]) if m.type=='error' else None);pg.on('response',lambda r:hata.append(f'{r.status} {r.url}') if r.status>399 else None)
    U=f'http://127.0.0.1:{sv.server_port}/index.html';pg.goto(U);pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
    hazir="()=>{S.dnz=S.dnz||{l:{L:[{id:1,tip:'kalyata',kul:'osm',ad:'Ejder',sev:{},f:1,gov:.7,mur:85}],akce:0,sehir:'istanbul',no:1},h:null,yolda:0,og:1};S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.ogretici=null;S.enc=null;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.para=5000;S.sehir='istanbul';S.panel=null;UI.sekme='harita';S.mod='dunya';UI.sm36='istanbul';render();}"
    for _ in range(4):
        g=pg.get_by_text('Geç',exact=False).first
        if pg.evaluate("S.ekran")!='oyun' or g.count():
            try:g.click(timeout=1200)
            except Exception:pass
        pg.wait_for_timeout(500)
    pg.evaluate(hazir);pg.wait_for_timeout(1500);n=0
    def anladim():
        for _ in range(3):
            g=pg.get_by_role('button',name='Anladım')
            if not g.count():break
            g.first.click();pg.wait_for_timeout(300)
    anladim();pg.evaluate(hazir);pg.wait_for_timeout(500);anladim()
    def cek():
        global n;n+=1;pg.screenshot(path=f'/tmp/dnz/{n}.png')
    cek();ol('şehir menüsünde Denize açıl',pg.locator('[data-sm36=deniz]').count()==1)
    pg.evaluate("()=>{S.sehir='bursa';UI.sm36='bursa';render();}");ol('iç şehirde yok',pg.locator('[data-sm36=deniz]').count()==0);pg.evaluate(hazir)
    pg.wait_for_timeout(900);anladim();pg.click('[data-sm36=deniz]');pg.wait_for_timeout(900);anladim();pg.click('[data-lm87=deniz]');pg.wait_for_selector('#dnz60 .dnzp',state='detached',timeout=30000);pg.wait_for_timeout(1500);cek()
    f=lambda:[x for x in pg.frames if '/deniz/' in x.url][0]
    ol('akçe ana oyundan',f().evaluate("__dn.LM.akce")==pg.evaluate("S.para"),pg.evaluate("S.para"));ol('filo kayıttan geldi',f().evaluate("__dn.LM.L.length")==1)
    f().click('[data-is=gelis]');f().locator('[data-is=yap]:not([disabled])').first.click();pg.wait_for_timeout(200);ol('harcama oyuna işledi',pg.evaluate("S.para")<5000,pg.evaluate("S.para"));f().click('[data-is=geri]')
    f().click('[data-is=harita]');pg.wait_for_timeout(1200);g0=pg.evaluate("S.gun");f().evaluate("window.__elle=1;__dn.D.ben.dokunma=999;__dn.D.L.forEach(f=>f.dinlen=999);__dn.D.limana('izmir')");f().evaluate("for(let i=0;i<600;i++)__dn.kareCiz(1/30)");cek()
    ol('harita 7 kat',f().evaluate("__dn.HR.c.z")==60)
    pg.evaluate("kaydet()");pg.reload();pg.wait_for_timeout(2500);hk=pg.locator('[data-mod35=h]').first  # önce Hikâye / Online seçimi çıkar
    if hk.count():hk.click();pg.wait_for_timeout(600)
    dev=pg.locator('[data-a=devam]')
    if dev.count():dev.first.click()
    pg.wait_for_timeout(5000);cek();ol('yenileyince denizde açıldı',pg.evaluate("window.__dnz.acik()") and f().evaluate("__dn.faz")=='harita')
    f().evaluate("window.__elle=1;__dn.D.ben.dokunma=999;__dn.D.limana('izmir');for(let i=0;i<9000&&__dn.faz==='harita';i++){__dn.D.ben.dokunma=99;__dn.kareCiz(1/30)}");pg.wait_for_timeout(500);cek()
    ol("İzmir'e vardı",pg.evaluate("S.sehir")=='izmir' and f().evaluate("__dn.faz")=='menu');ol('günler geçti',pg.evaluate("S.gun")>g0,f'{g0} → {pg.evaluate("S.gun")}')
    f().click('[data-is=harita]');pg.wait_for_timeout(600);nm=pg.evaluate("[S.itibar,S.beceri.denizcilik||0,S.para]");f().evaluate("__dn.karsila(__dn.D.L.find(f=>f.tur==='kor'),1)");pg.wait_for_timeout(300);cek();f().click('[data-is=hsavas]');pg.wait_for_timeout(800);f().evaluate("for(let i=0;i<20;i++)__dn.kareCiz(1/30)");cek()
    f().evaluate("(()=>{const S=__dn.S;S.gemi.forEach(g=>{if(g.taraf==='d'){g.gov=0;g.hal='batti'}});S.kazanc.batan=1;S.kazanc.nam=12;S.kazanc.akce=300;S.son('zafer');for(let i=0;i<5;i++)__dn.kareCiz(1/30)})()");pg.wait_for_timeout(2000);cek()
    y=pg.evaluate("[S.itibar,S.beceri.denizcilik||0,S.para]");ol('ödül, nam ve beceri işledi',all(a>b_ for a,b_ in zip(y,nm)),f'{nm} → {y}')
    f().click('[data-is=harita]');pg.wait_for_timeout(400);f().evaluate("(()=>{const D=__dn.D;D.ben.dokunma=99;D.olay.push({t:'liman',s:'selanik'});D.yelken(D.ben.x+1,D.ben.y);for(let i=0;i<60&&__dn.faz==='harita';i++)__dn.kareCiz(1/30)})()");pg.wait_for_timeout(400)
    ol('Selanik',pg.evaluate("S.sehir")=='selanik',f().evaluate("__dn.faz"));f().click('[data-is=sehredon]');pg.wait_for_timeout(1800);cek();ol('şehre döndü',not pg.evaluate("window.__dnz.acik()") and pg.evaluate("S.sehir")=='selanik' and pg.locator('[data-sm36=deniz]').count()==1)
    boy=pg.evaluate("JSON.stringify(S.dnz).length");ol('kayıt küçük',boy<20000,boy);b.close()
print('hatalar',hata[:6]);print('SORUN' if sorun or hata else 'TEMİZ',sorun);sys.exit(1 if sorun or hata else 0)
