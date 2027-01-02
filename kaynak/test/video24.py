#!/usr/bin/env python3
"""24 Aralık ekran kaydında görülen hatalar, telefon ölçüsünde (402×704, dokunmatik): yaş sınırı, tek soygun, düelloda yenilen çete, savaş düğmelerindeki sayılar, çantanın sığması, yuvaya dokunup takma, mektubun yolda lorda ulaşmaması. Kullanım: video24.py [en boy]. Resimler /tmp/v24"""
import sys,os,functools,threading,http.server
from playwright.sync_api import sync_playwright
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import S0,BAS,K
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (402,704)
os.makedirs('/tmp/v24',exist_ok=True);hata=[];sorun=[]
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
def ol(ad,ok,ek=''):
    print(('✓ ' if ok else '✗ ')+ad,ek if not ok else '',flush=True)
    if not ok:sorun.append(ad)
TEMIZ="""()=>{window.temiz=()=>{['hikayeKart','tanis','ruya','parsomen','dugun','aw','sohbet','enc','encCete','esirSecim','esir207','son','olay161','konusma','olum','kr226','dv67','savas','duello','kusatma','huzur','kriz226','ogretici','aktif'].forEach(k=>{S[k]=null;});['kr226','nr225','dv67','yr67','sonkart','mn61','mk61','yl199','s134','bl208'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove();});};
 S.rp229serbest=1;S.yol199=null;if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});Object.assign(S,{para:2506,itibar:357,gun:233,namT170:99,yasBaz:null});temiz();render();temiz();render();}"""
CANTA="""(n)=>{const K=Object.keys(SILAHLAR);S.donanim.sirt=null;S.kiliclar=[{t:'yay',q:30}];for(let i=1;i<n;i++)S.kiliclar.push({t:K[i%K.length],q:30+i%60});S.canta=['zincir','pullu','migfer','tolga','deribas'];Object.keys(S.stok).forEach(k=>S.stok[k]=0);Object.keys(MALLAR).slice(0,11).forEach((k,i)=>S.stok[k]=i+1);UI.envSlot=null;UI.envSec=null;UI.sekme='harita';render();}"""
OLC="""()=>{const w=document.querySelector('#app .win').getBoundingClientRect(),n=document.getElementById('nav').getBoundingClientRect().top,g=[...document.querySelectorAll('.kutugrid .kutu')].map(e=>e.getBoundingClientRect()).filter(r=>r.height),P=document.getElementById('pg203');return {sayfa:!!P&&!P.hidden,kutu:g.length,sag:Math.max(0,...g.map(r=>r.right))-w.right,alt:Math.max(w.bottom,0,...g.map(r=>r.bottom))-n,en:g.length?Math.min(...g.map(r=>r.width)):0};}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None,args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader'])
    pg=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=True,service_workers='block').new_page();pg.set_default_timeout(8000)
    pg.on('pageerror',lambda e:hata.append(str(e)[:300]));pg.on('console',lambda m:hata.append(m.text[:300]) if m.type=='error' else None)
    pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
    for _ in range(4):
        try:pg.get_by_text('Geç',exact=False).first.click(timeout=800)
        except Exception:pass
    pg.evaluate(TEMIZ);pg.wait_for_timeout(300)
    r=pg.evaluate("()=>{const o=[S.gun,yas()];S.yasBaz=16;S.yasGun=S.gun;o.push(yas(),resit());S.yasBaz=null;S.yasGun=0;return o;}");ol('oyuncu 18 başlar, 16 yaşındaki varis 16 kalır',r==[233,18,16,False],r)
    # 1) yaş sınırı
    r=pg.evaluate("""()=>{temiz();const k=S.kisiler.find(k=>k.cins==='k');k.tanis=true;k.gonul=46;k.sehir='izmir' in CITIES?'izmir':k.sehir;S.yz54=null;const o={};
      const dene=y=>{S.yasBaz=y;S.yasGun=S.gun;S.yz54=null;for(let i=0;i<25;i++){try{gunIsle();}catch(e){}temiz();S.yasGun=S.gun;}render();const q=S.yz54?(S.yz54.kuy||[]).length+Object.keys(S.yz54.th||{}).filter(a=>(S.yz54.th[a].mkt||[]).length).length:0;__fl54.ac({m:'kisi',key:'k:'+k.id,yer:'m'});const a=__fl54.acik();if(a)__fl54.kapat();const H=__ol161.OLAY.find(e=>e.id==='hayran').sart(),Y=__ol161.YOL.find(e=>e.id==='kadin').sart();return {q,a,H,Y};};
      S.itibar=357;S.cins='erkek';if(S.ol161)S.ol161.hayranGun=S.ol161.kadinGun=null;o.k=dene(15);o.b=dene(20);S.yasBaz=null;S.yasGun=0;temiz();render();return o;}""")
    ol('15 yaşında mektup, hayran ve gece olayı yok',r['k']['q']==0 and not r['k']['a'] and not r['k']['H'] and not r['k']['Y'],r)
    ol('20 yaşında yazışma sürüyor',r['b']['q']>0 and r['b']['a'] and r['b']['H'] and r['b']['Y'],r)
    # 2) yenilgide para bir kez gider
    r=pg.evaluate("""()=>{temiz();S.para=2506;S.ordu={};askerEkle('azap',49);savasBaslat({ad:'Opryszek',sayi:43});savasBitir('yenilgi');const o={para:S.para,kayip:S.esir207&&S.esir207.kayip};temiz();render();return o;}""")
    ol('yenilgide para bir kez gider',r['kayip']==2506-r['para'] and 480<=r['kayip']<=520,r)
    # 3) düelloda yenilen çete
    r=pg.evaluate("""()=>{const o={};for(const z of [true,false]){temiz();S.ordu={acemi:20};orduSay();S.ceteler=[{id:'cete_v',c:S.sehir,x:100,y:100,sayi:11,ad:'Styopka',dog:S.gun,omur:99}];ceteSenkron();S.enc={tip:'haydut',ad:'Styopka',sayi:11,metin:'x'};S.encCete='cete_v';encSec('reis');render();duelloBitir(z);render();o[z]=!!S.ceteler.find(c=>c.id==='cete_v').olu;}temiz();render();return o;}""")
    ol('düelloda yenilen çete dağılır, yenen kalır',r=={'true':True,'false':False},r)
    # 4) çanta
    pg.wait_for_timeout(1500);pg.evaluate('temiz();render()');pg.wait_for_timeout(600)
    for n in (4,12,30,60):
        pg.evaluate('temiz()');pg.evaluate(CANTA,n);pg.tap('#nav [data-v="envanter"]');pg.wait_for_timeout(800);pg.evaluate('temiz()');d=pg.locator('[data-sk291="1"]:visible')
        if d.count():d.first.tap();pg.wait_for_timeout(800)
        o=pg.evaluate(OLC);pg.screenshot(path=f'/tmp/v24/canta{n}.png');ol(f'çanta sığar ({n+16} eşya)',not o['sayfa'] and o['kutu']>=n+16 and o['sag']<=1 and o['alt']<=1 and o['en']>=28,o)
    # 5) eşya seçiliyken yuvaya dokunma
    pg.evaluate(CANTA,4);r=pg.evaluate("""()=>{UI.sekme='envanter';UI.envSec='w0';render();document.querySelector('.yuva[data-s="sirt"]').click();return {s:(S.donanim.sirt||{}).t,n:S.kiliclar.length};}""")
    ol('seçili yay sırt yuvasına dokununca takılır',r=={'s':'yay','n':3},r)
    r=pg.evaluate("""()=>{temiz();UI.envSec='w0';render();const a=JSON.stringify(S.donanim);document.querySelector('.yuva[data-s="bas"]').click();return a===JSON.stringify(S.donanim)&&UI.envSlot==='bas';}""");ol('uymayan yuva yalnız seçilir',r)
    # 6) mektup yolda lorda ulaşmaz
    r=pg.evaluate("""()=>{temiz();const Z=__zn67.ZN.casus,o={};S.zn67={};const z=__zn67.basla('casus');z.d='yol';const n0=S.itibar;let x=Z.d.yol.E.sec('lorda',{});o.d1=z.d;o.nam=S.itibar-n0;o.ip=!!Z.ipucu.ihbar;S.panel='han';S.sehir=z.v.c;o.uy=__zn67.uygun('casus',false);const k=Z.d.ihbar.E.kur();o.sec=k.sec.length;Z.d.ihbar.E.sec('lorda',{});o.d2=z.d;o.ihbar=z.v.ihbar;S.panel=null;S.zn67={};render();return o;}""")
    ol('mektup lorda şehirde verilir',r['d1']=='ihbar' and r['nam']==0 and r['uy'] and r['d2']=='donus' and r['ihbar']==1,r)
    # 7) savaş düğmelerindeki sayılar
    pg.evaluate("""()=>{temiz();S.mod='dunya';S.ordu={};askerEkle('azap',37);savasBaslat({ad:'Opryszek',sayi:120});S.savas.zg=3;render();}""");pg.wait_for_timeout(2500)
    try:pg.locator('[data-cse="basla"],[data-cse="savas"]').first.tap(timeout=3000)
    except Exception:print('  düğmeler',pg.evaluate("[...document.querySelectorAll('[data-cse]')].map(b=>b.dataset.cse+':'+b.textContent)"))
    fark=0;son=None;dustu=0
    for _ in range(90):
        pg.wait_for_timeout(500);s=pg.evaluate("""()=>{const q=i=>document.getElementById('cs_'+i)||document.getElementById(i);const r=document.querySelector('[data-csr="all"] small');const n=[...document.querySelectorAll('#nb,#cs_nb')][0];const k=document.querySelector('[data-csr="k"] small');return r&&n&&r.offsetParent?[n.textContent,r.textContent,k&&k.textContent]:null;}""")
        if not s:
            if son:break
            continue
        son=s;fark+=s[0]!=s[1];dustu=max(dustu,37-int(s[0]))
    pg.screenshot(path='/tmp/v24/savas.png');ol('savaşta düğme sayısı üstteki sayıyla aynı',son and dustu>5 and fark==0,[son,dustu,fark])
    print('HATA',hata[:6]);print('TEMİZ' if not sorun and not hata else ('SORUN',sorun));b.close()
