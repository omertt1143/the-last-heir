#!/usr/bin/env python3
"""Dil katmanı sınaması. Kullanım: python3 kaynak/test/dil.py [en boy]
Türkçede hiçbir şeye dokunulmadığını, İngilizcede ekranın çevrildiğini, kodun yine Türkçe okuduğunu, seçimin kalıcı olduğunu ve taşma olmadığını sınar. Sonunda çevrilmemiş yazıları /tmp/dil_eksik.txt'ye yazar."""
import sys,functools,threading,http.server,os
from playwright.sync_api import sync_playwright
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
N=[int(x) for x in sys.argv[1:] if x.isdigit()];W,H=(N+[414,726])[:2]
class S0(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def handle_one_request(self):
        try:super().handle_one_request()
        except ConnectionError:pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
BAS=open(K+'/kaynak/test/sweep158.py').read().split("JS='''")[1].split("'''")[0]
os.makedirs('/tmp/dil',exist_ok=True);kotu=[]
def ol(ad,ok,ek=''):
    print(('✓ ' if ok else '✗ ')+ad,'' if ok else ek)
    if not ok:kotu.append(ad)
GOR="()=>{const v=[];const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const p=n.parentElement;if(p&&!/STYLE|SCRIPT/.test(p.tagName)&&p.getClientRects().length)v.push(n.data)}return v.join('|')}"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=b.new_context(viewport={'width':W,'height':H},has_touch=True,service_workers='block').new_page()
    er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    sh=lambda a:pg.screenshot(path=f'/tmp/dil/{a}.png');git=lambda s:(pg.evaluate("s=>document.querySelector(s).click()",s),pg.wait_for_timeout(500))
    pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(3500)
    ol('ilk açılış Türkçe','Hikâye modu' in pg.evaluate(GOR));ol('Türkçede katman kapalı',pg.evaluate("()=>/native code/.test(Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML').set.toString())"))
    pg.evaluate("()=>document.querySelector('[data-dil=en]').click()");pg.wait_for_timeout(4000)
    t=pg.evaluate(GOR);ol('İngilizceye geçti','Story mode' in t and 'Hikâye modu' not in t,t[:200]);ol('kod Türkçe okur','Hikâye modu' in pg.evaluate("()=>document.querySelector('.gy.mod').textContent"))
    pg.evaluate("()=>{window.__dil.eksik=new Map()}");sh('mod');git('[data-mod35=h]');sh('ana');git('[data-a=girisSek][data-k=ayar]');sh('ayar')
    ol('ayarlarda dil seçimi',pg.evaluate("()=>document.querySelector('[data-dil=en]').getAttribute('aria-pressed')")=='true')
    ol('sayfada taşma yok',pg.evaluate("()=>{const e=document.querySelector('.gy.sayfa .gy-ic');return e.scrollHeight<=e.clientHeight+1}"));git('[data-a=girisSek][data-k=ana]')
    git('[data-a=yeni]');pg.wait_for_timeout(800);sh('medeniyet')
    pg.evaluate(BAS,{});pg.wait_for_timeout(1500)
    for i in range(4):pg.evaluate("()=>{const b=[...document.querySelectorAll('button')].find(b=>/^Geç/.test(b.textContent));if(b)b.click()}");pg.wait_for_timeout(400)
    ac=lambda js,ad:(pg.evaluate("()=>{S.hikayeKart=null;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.yol199=null;S.namT170=99;document.querySelectorAll('#nm170,#yl199').forEach(e=>e.remove());S.para=9000;S.itibar=900;S.ordu={acemi:30,okcu:10};"+js+"render();}"),pg.wait_for_timeout(1000),pg.evaluate("()=>document.querySelectorAll('#nm170,#yl199').forEach(e=>e.remove())"),pg.wait_for_timeout(300),sh(ad))
    ac("S.mod='sehir';S.sehir='istanbul';UI.sekme='harita';S.panel=null;",'sehir');ac("S.panel='pazar';",'pazar');ac("S.panel='han';",'han');ac("S.panel=null;UI.sekme='ordu';",'ordu');ac("UI.sekme='envanter';",'envanter');ac("UI.sekme='karakter';",'karakter')
    ac("UI.sekme='harita';S.mod='dunya';S.hedef=null;",'dunya');pg.wait_for_timeout(1500);sh('dunya')
    kl=pg.evaluate("()=>{kaydet();return (JSON.stringify(S).match(/.{0,50}(Istanbul|Ottoman|Renown).{0,30}/g)||[]).slice(0,5)}");ol("kayıt Türkçe kaldı",not kl,kl)
    ol('dil kalıcı',pg.evaluate("()=>localStorage.getItem('tlh_dil')")=='en')
    E=pg.evaluate('()=>[...window.__dil.eksik.keys()]');open('/tmp/dil_eksik.txt','w').write('\n'.join(E));print('çevrilmemiş',len(E))
    ol('JS hatası yok',not er,er[:3]);b.close()
print('TEMİZ' if not kotu else 'SORUN '+str(kotu));sys.exit(bool(kotu))
