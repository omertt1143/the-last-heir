#!/usr/bin/env python3
"""Okçuluk: pazardan yay ve ok alınır; meydan savaşı, kuşatma hücumu ve şehir savunmasında dokunarak atılır. Resimler /tmp/ok"""
import sys,os,functools,threading,http.server
from playwright.sync_api import sync_playwright
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/ok',exist_ok=True)
class S0(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
BAS=open(K+'/kaynak/test/sweep158.py').read().split("JS='''")[1].split("'''")[0];hata=[];sorun=[];SEC=sys.argv[1:] or ['pazar','savas','kusatma','savunma']
def ol(ad,ok,ek=''):
    print(('✓ ' if ok else '✗ ')+ad,ek,flush=True)
    if not ok:sorun.append(ad)
HZ="()=>{S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.ogretici=null;S.enc=null;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=9000;S.sehir='istanbul';S.konusma=null;S.son=null;S.mod='sehir';S.panel=null;S.aktif=null;S.savas=null;S.kusatma=null;}"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=b.new_context(viewport={'width':414,'height':736},has_touch=True,service_workers='block').new_page()
    pg.on('pageerror',lambda e:hata.append(str(e)[:300]));pg.on('console',lambda m:hata.append(m.text[:300]) if m.type=='error' else None)
    pg.add_init_script('window.__k3yok=1')  # bu sınama eski 2B kuşatma ekranına göredir
    pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
    for _ in range(4):
        try:pg.get_by_text('Geç',exact=False).first.click(timeout=1200)
        except Exception:pass
    ss=lambda a:pg.screenshot(path=f'/tmp/ok/{a}.png');W=pg.wait_for_timeout
    if 'pazar' in SEC:
        pg.evaluate(HZ);pg.evaluate("()=>{S.donanim.sirt=null;S.oklar=0;S.panel='pazar';UI.pz51='';render();}");W(2500);ss('pazar0');pg.click('.dk76 [data-ok62=ac]');W(500);ss('pazar1')
        tas=pg.evaluate("(()=>{const e=document.querySelector('.ok62'),n=document.querySelector('#nav');const r=e.getBoundingClientRect();return [Math.round(r.bottom),n?Math.round(n.getBoundingClientRect().top):0,e.scrollWidth-e.clientWidth,document.scrollingElement.scrollHeight-innerHeight];})()");ol('ekrana sığıyor',tas[2]<=0 and (not tas[1] or tas[0]<=tas[1]+1),tas)
        pg.click('[data-ok62=al][data-t=arbalet]');W(300);pg.click('[data-ok62=ok][data-n="60"]');W(300);ss('pazar2')
        print('  adlar',pg.evaluate("[SILAHLAR.arbalet.ad,silahAd(S.donanim.sirt),silahAd({t:'kisayay',q:40})]"));print('  satış',pg.evaluate("[...['kisayay','yay','uzunyay','arbalet','agirarbalet'].map(t=>[t,...['istanbul','venedik','konya'].map(c=>silahFiyat(c,{t,q:68}))])]"));ol('yay ve ok alındı',pg.evaluate("S.donanim.sirt&&S.donanim.sirt.t==='arbalet'&&S.oklar===60&&S.para===9000-950-110"),pg.evaluate("[S.donanim.sirt,S.oklar,S.para]"))
        for c in ('konya','kirim','venedik','tebriz','paris','edirne'):print('  ',c,pg.evaluate("c=>{if(!CITIES[c])return null;S.sehir=c;render();return [...document.querySelectorAll('.ok6b>b')].map(e=>e.textContent)}",c))
    YAY="([t,n])=>{S.donanim=S.donanim||{};S.donanim.sirt=t?{t,q:58}:null;S.kiliclar=[];S.oklar=n;S.ordu={azap:60,okcu:30,akinci:20};orduSay();S.asker.moral=80;}"
    if 'savas' in SEC:
        pg.evaluate(HZ);pg.evaluate(YAY,['yay',40]);pg.evaluate("()=>{savasBaslat({ad:'Kara çetesi',sayi:80});render();}");W(2500);ss('savas0')
        for t in ('Askerini diz','Başla','Savaş'):
            try:pg.locator('#canliSv button:visible',has_text=t).first.click(timeout=700)
            except Exception:pass
        W(600);print('  faz',pg.evaluate("__canliSavas.d.faz"),pg.evaluate("[...document.querySelectorAll('#canliSv button')].filter(e=>e.offsetHeight).map(e=>e.textContent.slice(0,20))"));ss('savas1')
        if pg.evaluate("__canliSavas.d.faz")!='canli':pg.evaluate("__canliSavas.basla()");W(400)
        pg.click('#cs_ok');W(300);ss('savas2')
        # düşman yaklaşana dek bekle, sonra ona dokun
        N="""()=>{const d=__canliSavas.d,l=d.B.find(u=>u.rol==='k'&&u.can>0);if(!l)return null;let v=null,m=1e9;for(const u of d.D){const q=Math.hypot(u.x-l.x,u.y-l.y);if(u.can>0&&q<m){m=q;v=u;}}if(!v)return null;const c=document.querySelector('#cs_alan').getBoundingClientRect();return {m,okcd:l.okcd,cam:d.cam,x:v.x,y:v.y,X:v.X,Y:v.Y,oklar:S.oklar,z:d.cam.z,w:c.width,h:c.height,can:v.can};}"""
        pg.wait_for_function("(()=>{const d=__canliSavas.d,l=d.B.find(u=>u.rol==='k');return l&&d.D.some(u=>u.can>0&&Math.hypot(u.x-l.x,u.y-l.y)<340)})()",timeout=60000);ol('nişan açıkken kendi atmaz',pg.evaluate("S.oklar")==40);n=pg.evaluate(N);print('  ',n);ss('savas3')
        pg.evaluate("window.__n0=S.oklar");vur=0
        for i in range(14):
            q=pg.evaluate("""()=>{const d=__canliSavas.d,l=d.B.find(u=>u.rol==='k'&&u.can>0);if(!l)return null;let v=null,m=1e9;for(const u of d.D){const q=Math.hypot(u.x-l.x,u.y-l.y);if(u.can>0&&q<m){m=q;v=u;}}return v?[(v.x-d.cam.x)*d.cam.z,(v.y-20-d.cam.y)*d.cam.z]:null;}""")
            if not q:break
            pg.mouse.click(q[0],q[1]);W(180)
            if i==0:ss('savas4')
            W(500)
        ol('dokununca atıyor',pg.evaluate("S.oklar")<40,pg.evaluate("[S.oklar,S.beceri.okculuk]"));pg.click('#cs_ok') if pg.locator('#cs_ok').is_visible() else None;o=pg.evaluate("S.oklar");W(5000);ol('kapalıyken kendi atıyor',pg.evaluate("S.oklar")<o or not pg.evaluate("__canliSavas.d.D.some(u=>u.can>0)"),pg.evaluate("S.oklar"));ss('savas5')
        pg.evaluate("()=>{__canliSavas.d.D.forEach(u=>u.can=0);}");W(3000);ss('savas6')
    if 'kusatma' in SEC:
        pg.evaluate(HZ);pg.evaluate(YAY,['arbalet',30]);pg.evaluate("()=>{S.savas=null;S.itibar=900;S.ordu={acemi:300,okcu:80,sipahi:60};S.sehir='venedik';if(sahipOf('venedik')==='oyuncu')S.sehir='roma';sehirKusatBas();S.son=null;S.savas=null;S.esirSecim=null;S.esir207=null;render();}");W(6000);ss('kus0');print('  kusatma',pg.evaluate("S.kusatma&&Object.keys(S.kusatma)"),pg.evaluate("[S.savas&&1,S.son,S.sehir,orduSay()]"))
        print('  ',pg.evaluate("[...document.querySelectorAll('#kf41 [data-kf]')].filter(e=>e.offsetHeight).map(e=>e.dataset.kf+':'+e.textContent.slice(0,18))"));pg.get_by_text("Kuşatma kampı kur").first.click();W(500);pg.evaluate("document.querySelector('[data-ab=kamp2]').click()");W(7000);ss("kus05");pg.evaluate("__kf41f.hucumBasla()");W(1500);ss('kus1')
        print('  ',pg.evaluate("[...document.querySelectorAll('#kf41 [data-kf]')].filter(e=>e.offsetHeight).map(e=>e.dataset.kf+':'+(e.dataset.k||'')+':'+e.textContent.slice(0,22))"));pg.click('#kf41 [data-kf=nis][data-k=ok]');W(400)
        # at öne gelir, burçtaki okçuya dokunulur
        BR="(i=>{const d=__kf41f.durum(),Y=d.Y;return __kf41f.ekran(Y.G.OKX[i]*Y.k,Y.yt-8)})"
        q=pg.evaluate(BR,2);pg.mouse.click(*q);W(300);ss('kus2');W(4500);print('  BN',pg.evaluate("(({x,y,yol,cd})=>[x,y,yol.length,cd])(__kf41f.durum().BN)"));g0=pg.evaluate("S.kusatma.garnizon");o0=pg.evaluate("S.oklar")
        for i in range(4):
            q=pg.evaluate(BR,2+i);pg.mouse.click(*q);W(260)
            if i==0:ss('kus3')
            W(500)
            if i==0:ss('kus4')
            W(5600)
        ol('burca ok atıldı',o0-pg.evaluate("S.oklar")>=3,[o0,pg.evaluate("S.oklar"),g0,pg.evaluate("S.kusatma&&S.kusatma.garnizon")])
        q=pg.evaluate("(()=>{const d=__kf41f.durum(),Y=d.Y;return __kf41f.ekran(Y.W?0:Y.G.OKX[2]*Y.k,Y.yb-30)})()");o1=pg.evaluate("S.oklar");pg.mouse.click(*q);W(300);ss('kus5');ol('ok sura işlemez',pg.evaluate("S.oklar")==o1)
        # atından yol çizilir
        a=pg.evaluate("(()=>{const b=__kf41f.durum().BN;return __kf41f.ekran(b.x,b.y-30)})()");pg.mouse.move(*a);pg.mouse.down();pg.mouse.move(a[0]-40,a[1]+5,steps=4);pg.mouse.move(a[0]-90,a[1]+10,steps=6);pg.mouse.up();W(200);ol('at yol alır',pg.evaluate("__kf41f.durum().BN.yol.length")>0);W(600);ss('kus6')
        for _ in range(45):
            W(2000)
            if not pg.evaluate("!!(__kf41f.durum()||{}).H1"):break
        ol('hücum bitti',pg.evaluate("!(__kf41f.durum()||{}).H1"),pg.evaluate("[S.beceri.okculuk,S.kusatma&&S.kusatma.garnizon,S.oklar]"));W(1500);ss('kus7')
    if 'savunma' in SEC:
        pg.evaluate(HZ);pg.evaluate(YAY,['uzunyay',40]);pg.evaluate("()=>{S.kusatma=null;S.savas=null;S.esirSecim=null;S.esir207=null;S.son=null;S.konusma=null;S.panel=null;S.sehir='bursa';S.mulk=S.mulk||{};S.mulk.bursa=Object.assign({vali:null,halk:70},S.mulk.bursa||{});S.mulk.bursa.kusat={k:'fra',t:400,bit:S.gun,bas:S.gun-6};render();}");W(2500)
        T=lambda t:pg.locator('#savun50 button:visible',has_text=t).first.click(timeout=4000)
        T('Askerini diz');W(400);T('Önerilen diziliş');W(500);T('Hücumu karşıla');W(1200);print('  faz',pg.evaluate("__sv50.faz"));ss('sav1');pg.click('#sv_ok');W(300)
        # surun üstündeki karakterin menziline düşman girene dek ilerle
        YK="""()=>{const T=__sv50.T,o=__sv50.K.okb,l=T.B.find(u=>u.rol==='k');if(!l||!o)return null;let v=null,m=1e9;for(const u of T.D){const q=Math.hypot(u.x-l.x,u.y-l.y);if(u.can>0&&!(u.gec>0)&&q<m){m=q;v=u;}}return {m,men:o.men,v:v&&v.no,x:v&&v.x,y:v&&v.y,okcd:l.okcd,t:T.t,ev:T.evre,sz:T.sonuc,n:o.n};}"""
        for _ in range(120):
            y=pg.evaluate(YK)
            if not y or y['m']<y['men']-20 or y['sz']:break
            pg.evaluate("__sv50.ilerle(60)");W(20)
        print('  ',y);W(300);ss('sav2')
        for i in range(8):
            q=pg.evaluate("("+YK+")()");
            if not q or q['x'] is None:break
            e=pg.evaluate("([x,y])=>{const c=__sv50.cam;return [(x-c.x)*c.z,(y-20-c.y)*c.z];}",[q['x'],q['y']])
            if not(0<e[0]<399 and 60<e[1]<560):print('  ekran dışı',e);pg.evaluate("y=>{const c=__sv50.cam;c.y=y-300/c.z;}",q['y']);W(100);continue
            pg.mouse.click(*e);W(200)
            if i<2:ss('sav%d'%(3+i))
            W(800);pg.evaluate("__sv50.ilerle(60)")
        ol('savunmada ok atıldı',pg.evaluate("S.oklar")<40,pg.evaluate("S.oklar"));ss('sav6');print('  ',pg.evaluate("[__sv50.faz,__sv50.T.asama,__sv50.T.sonuc,__sv50.K.okb,!!__sv50.T.B.find(u=>u.rol==='k')]"));
        if pg.evaluate("__sv50.T.asama")>1:
            for t in ('Askerini diz','Diz','Önerilen','karşıla','başla','Savaş'):
                try:pg.locator('#savun50 button:visible',has_text=t).first.click(timeout=700);W(300)
                except Exception:pass
            print('  içeride',pg.evaluate("[__sv50.faz,__sv50.T.asama]"),pg.evaluate("[...document.querySelectorAll('#savun50 button')].filter(e=>e.offsetHeight).map(e=>e.textContent.slice(0,20))"))
        else:pg.click('#sv_ok',timeout=6000)
        o=pg.evaluate("S.oklar")
        for _ in range(12):pg.evaluate("__sv50.ilerle(300)");W(60)
        W(500);ol('savunmada kendi atıyor',pg.evaluate("S.oklar")<o,[o,pg.evaluate("S.oklar")]);ss('sav6')
    b.close()
print('hatalar',hata[:5]);print('SORUN' if sorun or hata else 'TEMİZ',sorun);sys.exit(1 if sorun or hata else 0)
