#!/usr/bin/env python3
"""Düelloda zamanında blok hep tutar, geç blok kırılır; şehir ekranı vh büyük ölçülünce de menüye sığar; deniz şeridi karada kalkar. Resimler /tmp/dl"""
import sys,os,functools,threading,http.server
from playwright.sync_api import sync_playwright
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/dl',exist_ok=True)
class S0(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
BAS=open(K+'/kaynak/test/sweep158.py').read().split("JS='''")[1].split("'''")[0];hata=[];sorun=[];SEC=sys.argv[1:] 
def ol(ad,ok,ek=''):
    print(('✓ ' if ok else '✗ ')+ad,ek,flush=True)
    if not ok:sorun.append(ad)
HZ="()=>{S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.ogretici=null;S.enc=null;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=9000;S.sehir='istanbul';S.konusma=null;S.son=null;S.mod='sehir';S.panel=null;S.aktif=null;S.savas=null;S.kusatma=null;}"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=b.new_context(viewport={'width':414,'height':727},has_touch=True,service_workers='block').new_page()
    pg.add_init_script('window.__d3yok=1')  # eski sıra tabanlı ekranın sınaması; 3 boyutlusu duello3b.py
    pg.on('pageerror',lambda e:hata.append(str(e)[:300]));pg.on('console',lambda m:hata.append(m.text[:300]) if m.type=='error' else None)
    BUYUK=lambda yol:(lambda t:yol.fulfill(status=200,content_type='text/javascript',body=t.replace('11.6vh','14.4vh').replace('24vh','29.6vh')))(open(K+'/docs/js/'+yol.request.url.split('/')[-1].split('?')[0]).read())
    for f in ('oyun_23.js','oyun_27_ek.js'):pg.route('**/js/'+f+'*',BUYUK)
    pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
    for _ in range(4):
        try:pg.get_by_text('Geç',exact=False).first.click(timeout=1200)
        except Exception:pass
    W=pg.wait_for_timeout;ss=lambda a:pg.screenshot(path=f'/tmp/dl/{a}.png')
    pg.evaluate("""()=>{S.beceri.x=0;S.yol199='kilic';}""")
    for c in ('kiev','istanbul','venedik','moskova'):
        pg.evaluate(HZ);pg.evaluate("c=>{S.para=2665;S.sehir=c;render();}",c);W(1500);r=pg.evaluate("[Math.round(document.querySelector('#nav').getBoundingClientRect().top-document.querySelector('#app .win').getBoundingClientRect().bottom),document.querySelector('.sh200b').offsetHeight,document.body.style.getPropertyValue('--shr')]");ol('şehir sığıyor '+c,0<=r[0]<60,r);ss(c)
    DB="([ge,h,gec])=>{S.duello=null;duelloBaslat({tip:'yol',ad:'Harabe eşkıyası',hasar:12,ek:ge});const d=S.duello;d.hamle=h;d.faz='sec';d.basla=Date.now()-d.sure*1000*gec;d.karsi=false;const c0=d.can;duelloCevap(h==='sag'?'bsag':h==='sol'?'bsol':'vsol');const o=[c0-d.can,d.anim.m,d.anim.vur];S.duello=null;return o;}"
    pg.evaluate(HZ);pg.evaluate("()=>{S.donanim.sol=null;S.can=100;}")
    e=[pg.evaluate(DB,[1,h,.3]) for h in ['sag','sol']*10];ol('zamanında blok hep tutar',all(x[0]==0 for x in e),e[0]);g=[pg.evaluate(DB,[1,h,.9]) for h in ['sag','sol']*5];ol('geç blok kırılır',all(x[0]>0 for x in g),g[0])
    e=[pg.evaluate(DB,[1,'acik',.2]) for _ in range(12)];ol('açığa zamanında vuruş hep iner',all(x[2]>0 for x in e),e[0]);g=pg.evaluate(DB,[1,'acik',.97]);ol('açığa geç vuruş karşılanır',g[2]==0,g);print('  ',pg.evaluate(DB,[1,'gsol',.2]))
    pg.evaluate("()=>{S.duello=null;duelloBaslat({tip:'yol',ad:'Harabe eşkıyası',hasar:12,ek:1});const d=S.duello;d.sure=8;d.hamle='gsag';render();}");W(4500);pg.evaluate("()=>{const d=S.duello;if(d.faz!=='sec'){d.faz='sec';}d.hamle='gsag';d.karsi=false;d.basla=Date.now()-3000;render();}");W(900);ss('duello');pg.evaluate("()=>{clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.duello=null;render();}")
    pg.evaluate(HZ);r=pg.evaluate("""async()=>{S.ordu={};S.mod='dunya';S.sehir='istanbul';render();await new Promise(r=>setTimeout(r,2500));isBaslat({tur:'yol',from:'istanbul',to:'kiev',gun:9,sure:9,encAt:9,duraklar:[],durakI:0,deniz:true});clearInterval(TICK);const o=[];for(const p of [.15,.3,.5,.75,.9,.99]){S.aktif.p=p;await new Promise(r=>setTimeout(r,1300));clearInterval(TICK);const q=yolXY(S.aktif);o.push([p,!!document.getElementById('eg232d'),denizde(q.x,q.y)]);}S.aktif=null;render();return o;}""");ol('deniz şeridi yalnız denizde',all(x[1]==x[2] for x in r) and any(x[1] for x in r) and not r[-1][1],r)
    b.close()
print('hatalar',hata[:5]);print('SORUN' if sorun or hata else 'TEMİZ',sorun);sys.exit(1 if sorun or hata else 0)
