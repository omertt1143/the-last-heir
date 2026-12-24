#!/usr/bin/env python3
"""Şehir ustaları, eskime, tamir ve demirci ustasının hikâyesi (oyun_71, oyun_72): tarayıcıda gerçek düğmelerle. Kullanım: usta.py [en boy]. Resimler /tmp/ust"""
import sys,os,functools,threading,http.server
from playwright.sync_api import sync_playwright
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/ust',exist_ok=True)
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
class S0(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def handle(self):
        try:super().handle()
        except ConnectionError:pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
BAS=open(K+'/kaynak/test/sweep158.py').read().split("JS='''")[1].split("'''")[0];hata=[];sorun=[]
HZ=open(K+'/kaynak/test/hikaye.py').read().split('HZ="')[1].split('"\n')[0]
KUR="()=>{S.esir207=null;S.esirSecim=null;S.savas=null;S.son=null;S.yerOlay=null;S.zn67={_son:9999};S.ol161={son:{},gun:9999};S.rs65=S.rs65;S.us71=null;S.sehir='sam';Object.assign(S.donanim,{silah:{t:'kilic',q:60},sirt:{t:'yay',q:55},govde:'zincir',bas:'tolga',kol:'demirkol',bacak:'dizcek',sol:'yuvkal'});S.canta=[];S.kiliclar=[];}"
def ol(ad,ok,ek=''):
    print(('✓ ' if ok else '✗ ')+ad,ek if not ok else '')
    if not ok:sorun.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=b.new_context(viewport={'width':W,'height':H},has_touch=True,service_workers='block').new_page();pg.set_default_timeout(5000)
    pg.on('pageerror',lambda e:hata.append(str(e)[:300]));pg.on('console',lambda m:hata.append(m.text[:300]) if m.type=='error' else None)
    pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
    for _ in range(4):
        try:pg.get_by_text('Geç',exact=False).first.click(timeout=800)
        except Exception:pass
    sh=lambda a:pg.screenshot(path=f'/tmp/ust/{a}.png');ev=pg.evaluate
    TAS="()=>[...document.querySelectorAll('.us71 button,.us71 .ok6k,.us71 .note')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.bottom>innerHeight-54||r.top<0||r.right>innerWidth+1);}).map(e=>e.textContent.slice(0,30))"
    # 1) her şehrin üç işi vardır, adlar yinelenmez, silah türü ve yuva geçerlidir
    r=ev("()=>{const U=__us71,k=[],g={};Object.keys(CITIES).forEach(c=>{const x=U.IS[c];if(!x){k.push('yok '+c);return;}if(!SILAHLAR[x[0]])k.push('tür '+x[0]);if(!ZIRHLAR['us_'+c]||!SLOTAD[x[2]])k.push('zırh '+c);[1,3,4].forEach(i=>{if(g[x[i]])k.push('aynı '+x[i]);g[x[i]]=1;});[U.silahF(c),U.zirhF(c),U.malF(c)].forEach(f=>{if(!(f>0))k.push('fiyat '+c);});});if(Object.keys(ZIRHLAR).some(z=>/^us_/.test(z)))k.push('listeye sızıyor');return k;}");ol('62 şehrin üç işi',not r,r)
    # 2) bütün şehirlerin ekranı sığar
    ev(HZ);ev(KUR);r=ev("(T)=>{const f=eval(T),k=[];S.us71={z:{zincir:80},t:{},m:{bursa:2,paris:1,kazan:3,riga:1},st:{},al:{}};for(const c in CITIES){S.sehir=c;S.panel='demirci';S.dv67=null;S.olay161=null;for(const m of ['usta','tamir']){UI.us71=m;render();const t=f();if(t.length)k.push([c,m,t[0]]);if(/undefined|NaN/.test(document.querySelector('.us71').innerHTML))k.push([c,m,'boş alan']);}}return k;}",TAS);ol('usta ve tamir ekranları sığıyor',not r,r[:4])
    # 3) düello ve savaş eskitir, eskiyince güç düşer, yumruk dövüşü silahı eskitmez
    ev(HZ);ev(KUR);r=ev("()=>{const a=[zirh(),silahQ()];for(let i=0;i<12;i++){duelloBaslat({tip:'arena',ad:'x',hasar:10,sure:3,ek:0});S.duello.bitti=true;S.duello.zafer=true;duelloKapat();S.son=null;}const b=[zirh(),silahQ(),S.donanim.silah.a];const w=S.donanim.silah.a;duelloBaslat({tip:'sokak',ad:'x',hasar:10,sure:3,ek:0});const y=S.duello.yumruk;S.duello.bitti=true;duelloKapat();return {a,b,y,yum:S.donanim.silah.a===w};}");print('  ',r);ol('dövüş eskitiyor',r['b'][0]<r['a'][0] and r['b'][1]<r['a'][1] and 15<r['b'][2]<70 and (not r['y'] or r['yum']),r)
    r=ev("()=>{S.savas=null;S.duello=null;const z=S.us71.z.zincir;S.savas={dusman:{ad:'x',sayi:0},ilk:160,kayit:[],dmoral:0,tur:1,f:1};let e='';try{savasBitir('zafer');}catch(x){e=x.message;}const n=S.us71.z.zincir;try{savasBitir('zafer');}catch(x){}const m=S.us71.z.zincir;S.savas=null;return {z,n,m,e};}");ol('savaş bir kez eskitiyor',r['n']>r['z'] and r['m']==r['n'],r)
    # 4) usta işinin payı: düelloda bir vuruş az, zırhla can fazla, yay sert
    r=ev("()=>{S.beceri.dovus=100;const o=()=>{duelloBaslat({tip:'zz',ad:'x',hasar:10,sure:3,ek:0});const d=S.duello,x=[d.kalan,d.can,d.hasar];S.duello=null;return x;};S.us71.z={};S.donanim.silah={t:'kilic',q:80};S.donanim.govde='pullu';const a=o();S.donanim.silah={t:'kilic',q:80,us:'sam',ad:'Şam kılıcı'};const b=o();S.oklar=50;const y1=__ok62.savas().has;S.donanim.sirt.us='bahcesaray';const y2=__ok62.savas().has;S.donanim.sirt.a=100;const y3=__ok62.savas().has;S.donanim.sirt.a=0;return {a,b,y1,y2,y3};}");print('  ',r);ol('usta silahı ve yayı ölçülü fark yaratıyor',r['b'][0]==r['a'][0]-1 and 1.08<r['y2']/r['y1']<1.16 and r['y3']<r['y1'],r)
    # 5) gerçek düğmeler: tamir, al, sat; köyde yarım
    ev(HZ);ev(KUR);ev("()=>{S.us71={z:{zincir:80,tolga:40},t:{sam:2},m:{paris:2},st:{},al:{}};S.donanim.silah.a=60;S.panel='demirci';UI.us71=null;S.dv67=null;render();S.dv67=null;render();}");pg.wait_for_timeout(1200);sh('1demirci')
    pg.locator('.m285g [data-us71="tamir"]').click();sh('2tamir');p0=ev("S.para");pg.locator('[data-us71="tamir"][data-m="silah"]').click();ol('tek parça tamir',ev("(p)=>S.donanim.silah.a===0&&S.para<p&&S.us71.t.sam===3&&S.us71.z.zincir===80",p0));pg.locator('[data-m="hep"]').click() if pg.locator('[data-m="hep"]').count() else None;ol('hepsi tamir',ev("S.us71.z.zincir===0&&S.us71.z.tolga===0"))
    pg.locator('[data-us71=""]').click();pg.locator('.m285g [data-us71="usta"]').click();sh('3usta')
    for k in ('silah','zirh','mal'):pg.locator(f'[data-us71="{k}"]').click()
    pg.locator('[data-us71="sat"]').first.click();r=ev("({w:S.donanim.silah,k:S.donanim.kol,m:S.us71.m})");ol('usta işi alındı, mal satıldı',r['w'].get('us')=='sam' and r['k']=='us_sam' and r['m']=={'paris':1,'sam':1},r);sh('4usta')
    r=ev("()=>{const L=Object.keys(CITIES);let en=0,kim='';const v=S.gun;S.us71.st={};for(const a of L){S.sehir=a;const f=__us71.malF(a),n=__us71.stok(a);for(const b of L)if(a!==b){S.us71.st={};let k=0;for(let i=0;i<Math.min(24,n+(S.us71.al[a]?1:0));i++){k+=__us71.satF(a,b)-f;S.us71.st[b]=[S.gun,i+1];}if(k>en){en=k;kim=a+'→'+b;}}}S.us71.st={};S.sehir='sam';return {en,kim};}");print('   en kârlı usta malı seferi',r);ol('usta malı abartı kazandırmıyor',r['en']<900,r)
    ev("()=>{__us71.asinZ(100);S.panel=null;S.mod='dunya';const Y=Object.values(YER).find(y=>y.tur==='koy');S.aktif={tur:'yol',from:S.sehir,to:Y.c,gun:6,sure:20,p:.5,encAt:9,duraklar:[],durakI:0,gecen:0,durdu:true};S.yerOlay={id:Y.id};render();}");pg.wait_for_timeout(400);sh('5koy');pg.locator('[data-k="tamir71"]').click();pg.wait_for_timeout(200);z1=ev("S.us71.z.zincir");pg.locator('[data-k="tamir71"]').click();pg.wait_for_timeout(200);ol('köyde yarım tamir, 30’da durur',z1==50 and ev("S.us71.z.zincir")==30 and pg.locator('[data-k="tamir71"]').count()==0,[z1,ev("S.us71.z.zincir")])
    # 6) hikâye: tanıdık olunca başlar, örs oyunu açılır ve ilerletir, beş son da sonuna varır
    ev(HZ);ev(KUR);r=ev("()=>{S.us71={z:{},t:{sam:2}};const a=__zn67.ZN.usta.sart();S.us71.t.sam=3;return [a,__zn67.ZN.usta.sart()];}");ol('usta tanıyınca başlar',r==[False,True],r)
    ev("()=>{S.zn67={};__zn67.basla('usta');S.panel='demirci';const n=__zn67.ZN.usta.d.ocak;__zn67.cagir(n.E,false,{dogrudan:1});render();}");pg.wait_for_timeout(1500);sh('6ocak');pg.locator('[data-k="koruk"]').first.click();pg.wait_for_timeout(300)
    pg.wait_for_timeout(900);ol('örs oyunu açıldı',ev('__mk61.acik()'));sh('7ors');pg.click('#mk61 .ka button');q=pg.locator('#mk61 .bs').bounding_box();pg.mouse.move(q['x']+50,q['y']+20);pg.mouse.down();pg.wait_for_function("__mk61.D.h>=__mk61.D.tav-.02||__mk61.D.n7>0");pg.mouse.up();pg.wait_for_timeout(60);sh('8ors');ol('körük bırakınca çekiç iner',ev("__mk61.D.n7")>=1,ev("__mk61.D"));ev("__mk61.D.son=1");pg.wait_for_timeout(2400);ol('oyun hikâyeyi ilerletti',ev("S.zn67.usta.d")=='bez',ev("S.zn67.usta"))
    r=ev("""()=>{const Z=__zn67.ZN.usta,o={},L=['siparis','iz','kuyu','hatira','hazine'];localStorage.removeItem('tlh_usta_son');L.forEach(s=>{const yol=new Set();let sil=0,bd=0;for(let i=0;i<60;i++){S.konusma=null;S.kiliclar=[];S.us71={z:{},t:{sam:3}};S.para=5000;S.zn67={};S.sehir='sam';const z=__zn67.basla('usta');z.v.son=s;let g=0;while(z.d!=='son'&&g++<30){const n=Z.d[z.d],d0=z.d;let k='bas',b=0;yol.add(z.d);while(z.d===d0&&b++<12){const x=n.a[k],e=x[3];if(e&&e.oyun){k=e.oyun[1+(i%2)];continue;}if(e&&e.kavga){k=i%2?e.kavga.w:e.kavga.l;continue;}n.E.sec(k,n.E.kur());if(z.d!==d0)break;const c=(x[2]||[]).filter(q=>(!q[3]||q[3](z.v))&&q[1]!=='gec');if(!c.length)throw new Error('tıkandı '+z.d+'/'+k);k=c[Math.floor(Math.random()*c.length)][1];}}if(z.d!=='son')throw new Error('bitmedi '+s);sil=Math.max(sil,...S.kiliclar.map(w=>w.q),0);if(S.us71.bd)bd=1;}o[s]=[[...yol].join('>'),sil,bd];});o.gorulen=JSON.parse(localStorage.getItem('tlh_usta_son'));localStorage.removeItem('tlh_usta_son');return o;}""")
    for k,v in r.items():print('  ',k,v)
    ol('yalnız iki sonda kılıç var',[k for k in ('siparis','iz','kuyu','hatira','hazine') if r[k][1]>0]==['siparis','iz'],r)
    r=ev("()=>{localStorage.setItem('tlh_usta_son','[\"iz\",\"siparis\",\"kuyu\"]');const g=new Set();for(let i=0;i<60;i++){S.zn67={};g.add(__zn67.basla('usta').v.son);}localStorage.removeItem('tlh_usta_son');return [...g].sort();}");ol('görülen son tekrar gelmez',r==['hatira','hazine'],r)
    for n in ('bez','iz','kuyu','hatira','degirmen','kestane'):
        ev(HZ);ev(KUR);ev("(n)=>{S.zn67={};const z=__zn67.basla('usta');z.d=n;S.panel='demirci';__ol161.olayBaslat(__zn67.ZN.usta.d[n].E,false);render();}",n);pg.wait_for_timeout(900);sh('h_'+n)
    print('HATA',hata[:6]);print('TEMİZ' if not sorun and not hata else ('SORUN',sorun));b.close()
