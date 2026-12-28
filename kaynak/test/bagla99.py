"""Yazılmış ama ulaşılamayan işler yeniden bağlandı mı (28 Aralık): ana hikâye düğmesi, savaş kitapları sayfası, kan parası, devlet adı, vassallığa ikna, siyasi nikâh. Kullanım: bagla99.py [en boy]. Resimler /tmp/bagla"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
KRAL="()=>{const M=e=>({eski:e,garnizon:120,huzur:70,vergi:'orta',alinan:7000});S.sahip={bursa:'oyuncu',istanbul:'oyuncu',edirne:'oyuncu',izmir:'oyuncu'};S.mulk={bursa:M('osm'),istanbul:M('osm'),edirne:M('osm'),izmir:M('osm')};S.para=900000;S.itibar=60000;S.devlet={ad:'Deneme',gun:7000};lordUygula();S.ev2={c:'istanbul',sv:3,oda:6,harem:true};for(const c in CITIES)S.lordIliski[c]=60;}"
SAKIN="Object.assign(S,{hikayeKart:null,konusma:null,son:null,aw:null,dv67:null,olay161:null,aktif:null,duello:null});S.al99={son:9e5,hb:9e5};S.om99={son:9e5};S.kt99={sr:new Proxy({},{get:()=>S.gun})};S.dd99=null;document.querySelectorAll('#dv67,#sonkart').forEach(e=>e.remove());"
with basla('/tmp/bagla',W,H) as T:
    pg,ol,J=T.pg,T.ol,T.pg.evaluate;T.kur();pg.add_style_tag(content='#sr210,#bl208,#nf193,#lh175ov,#yl199,#kr226,#nr225,#vs98,#fl54{display:none!important}')
    def bekle(ms=900):
        pg.wait_for_timeout(ms)
        for _ in range(3):J("[...document.querySelectorAll('button')].filter(b=>/^(Anladım|Tamam)$/.test(b.innerText.trim())&&b.offsetHeight).forEach(b=>b.click())");pg.wait_for_timeout(150)
    def git(c,p=None,sek='harita'):J("([c,p,s])=>{"+SAKIN+"S.sehir=c;S.mod='sehir';S.panel=p;UI.sekme=s;render();}",[c,p,sek]);bekle()
    gor=lambda s:pg.locator(s+':visible').count()
    tasan=lambda:J("()=>{const n=document.getElementById('nav').getBoundingClientRect().top;return [...document.querySelectorAll('#app .win button,#app .win input')].filter(b=>b.offsetHeight&&b.getBoundingClientRect().bottom>n+1).map(b=>b.innerText.slice(0,30));}")
    # 1) ana hikâye baştan sona oynanır
    J("S.varis=null;S.itibar=5000;S.para=20000;");git('istanbul');ol('hikâye yokken düğme yok',gor('.v88b')==0)
    J("S.hikayeAcildi=true;S.intikam={bitti:true};__v88.teklif();render()");pg.wait_for_timeout(600);pg.locator('[data-t="v88"][data-k="kabul"]').first.dispatch_event('click');pg.wait_for_timeout(400)
    ol('kabul edildi',J("S.varis.kabul&&S.varis.asama===1"));ol('Görevlerde duruyor',J("__gorev203().some(x=>x.b==='Tonyukuk’un mirası')"))
    # savaştığın hükümdar sona bırakılır
    J("diplo(Object.keys(KUL_AD).find(k=>k!=='oyuncu'&&CITY_EK.istanbul.kul===k)).d='savas'");ol('savaştaki hükümdara yollamaz',J("(__v88.gorev()||{}).c")!='istanbul',J("(__v88.gorev()||{}).c"))
    for i in range(12):
        J("Object.keys(S.diplo).forEach(k=>S.diplo[k].d='baris')")
        c=J("(__v88.gorev()||{}).c")
        if J("S.varis.asama")!=1:break
        git(c);b=gor('.v88b')
        if i==0:T.sh('1sehir');ol('düğme sığıyor',not tasan(),tasan());J("S.mod='dunya';S.panel=null;UI.sm36=S.sehir;render()");pg.wait_for_timeout(500);T.sh('1harita');ol('harita menüsü söylüyor','iz' in pg.locator('#sm36 .l .on').inner_text());git(c)
        if not b:ol('düğme '+c,False);break
        pg.locator('.v88b').dispatch_event('click');pg.wait_for_timeout(500)
        if i==0:T.sh('1panel')
        pg.locator('[data-t="v88"][data-k="sor"]:visible').dispatch_event('click');pg.wait_for_timeout(300)
        J("gunIsle()")
    ol('bütün hükümdarlar konuştu',J("S.varis.asama")==2,J("JSON.stringify(S.varis)"))
    for c in ('paris','novgorod','isfahan'):
        git(c);ol('parça düğmesi '+c,gor('.v88b')==1);pg.locator('.v88b').dispatch_event('click');pg.wait_for_timeout(500);ol('dövüş düğmesi',gor('[data-t="v88"][data-k="parca"]')==1)
        J("()=>{S.can=100;document.querySelector('[data-t=\"v88\"][data-k=\"parca\"]').click();duelloBitir(true);S.duello=null;}")
    ol('üç parça',J("S.varis.asama")==3,J("JSON.stringify(S.varis)"));git('istanbul');pg.locator('.v88b').dispatch_event('click');pg.wait_for_timeout(400);pg.locator('[data-t="v88"][data-k="demir"]:visible').dispatch_event('click');pg.wait_for_timeout(400);ol('kılıç birleşti',J("S.varis.asama")==4)
    J(KRAL);git('istanbul');pg.locator('.v88b').dispatch_event('click');pg.wait_for_timeout(400);T.sh('1hak');pg.locator('[data-t="v88"][data-k="hak"]:visible').dispatch_event('click');pg.wait_for_timeout(600);ol('hak ilan edildi',bool(J("S.varis.bitti")),J("JSON.stringify(S.varis)"))
    git('istanbul');ol('bitince düğme kalkar',gor('.v88b')==0);ol('bitince görev kalkar',not J("__gorev203().some(x=>x.b==='Tonyukuk’un mirası')"))
    # 2) savaş kitapları
    J("S.okunan=['vegetius','taktika']");git('istanbul',None,'karakter');pg.locator('button:visible',has_text='savaş dersleri').first.dispatch_event('click');bekle();T.sh('2kitap');t=pg.locator('#app').inner_text();ol('gerçek etki yazıyor','Kalkan duvarı yürürken' in t and 'okuyunca açılır' not in t,t[-500:])
    # 3) kan parası, saraydaki adam
    J("()=>{const A=__as9.A9();A.av={c:'bursa',lord:'Deneme Bey',kral:null,bas:S.gun,sert:false};A.pusuGun=S.gun+99;const s=__as9.sev(__as9.hedefler('venedik')[0]);s.tanis=true;s.gonul=70;A.gc.push({id:'g1',ad:'Marco',cins:'e',dogum:S.gun-4000,c:'venedik',durum:'gizli',anne:s.ad});__gd71.ac('dus');}");pg.wait_for_timeout(300);T.sh('3dusman')
    pg.locator('#gd71 [data-g="kisi"][data-k^="a:"]').dispatch_event('click');pg.wait_for_timeout(200);T.sh('3kan');p=J("S.para");pg.locator('#gd71 [data-g="kan"]').dispatch_event('click');pg.wait_for_timeout(200);ol('kan parası ödendi',J("!__as9.A9().av") and J("S.para")==p-1500)
    pg.locator('#gd71 [data-g="sir"]').dispatch_event('click');pg.wait_for_timeout(200);T.sh('3sir');ol('gizli çocuk görünüyor','Marco' in pg.locator('#gd71').inner_text());pg.locator('#gd71 [data-g="casus"]').dispatch_event('click');pg.wait_for_timeout(200);ol('adam içeride',J("__as9.A9().casusBit-S.gun")==60);ol('sırlar sığıyor',J("document.getElementById('gd71').scrollHeight<=innerHeight+1"));J("__gd71.kapat()")
    # 4) devlet adı ve sancak
    J("UI.krlSek='ozet';UI.krlSehir=null");git('istanbul',None,'krallik');T.sh('4ozet');pg.locator('[data-kr99]:visible',has_text='Ad ve sancak').dispatch_event('click');pg.wait_for_timeout(1200);T.sh('4devlet')
    ol('ikinci sayfa yok',J("document.getElementById('pg203').hidden"));ol('ad, renk ve sancak tek ekranda',gor('#dvAd')==1 and gor('[data-t="n156"]')==17,gor('[data-t="n156"]'));ol('devlet sayfası sığıyor',not tasan(),tasan())
    pg.locator('#dvAd').fill('Yeni Devlet');pg.locator('[data-t="n156"][data-k="amb"][data-i="3"]').dispatch_event('click');pg.wait_for_timeout(900);pg.locator('[data-t="n156"][data-k="ad"]').dispatch_event('click');pg.wait_for_timeout(300);ol('ad ve sancak kaydedildi',J("S.devlet.ad==='Yeni Devlet'&&S.dvSancak.a===3"))
    J("UI.kr99=null;UI.krlSek='ozet';UI.krlSehir=null");git('istanbul',None,'krallik');B=J("[...document.querySelectorAll('[data-kr99]')].filter(b=>b.offsetHeight).map(b=>[b.dataset.kr99,b.innerText.split('\\n').filter(x=>/[a-zçğıöşü]/.test(x))[0]])");print('   bölümler',B);ol('krallık bölümleri ayrı',len(B)>=6 and not any('/' in b[1] for b in B),B)
    ol('taç düğmesi bir tane',gor('[data-t="tac"]')<=1,gor('[data-t="tac"]'))
    for i,(k,ad) in enumerate(B):
        J("k=>{UI.krlSehir=null;UI.kr99=k;render()}",k);pg.wait_for_timeout(1100);T.sh('4b%d'%i);ol('tek ekran: '+ad,J("document.getElementById('pg203').hidden") and not tasan(),tasan())
    # 5) vassallığa ikna
    git('venedik','lord');J("S.lordIliski.venedik=60;S.gd71=null;__sl79.ac()");pg.wait_for_timeout(500);T.sh('5konus');pg.locator('#sl79 [data-w="vassal"]').dispatch_event('click');pg.wait_for_timeout(300);T.sh('5vassal');J("window.__mr=Math.random;Math.random=()=>0");pg.locator('#sl79 footer button',has_text='Altın').dispatch_event('click');pg.wait_for_timeout(600);J("Math.random=window.__mr");ol('vassal oldu',J("!!(S.sf143&&S.sf143.vas.venedik)"),J("JSON.stringify(S.sf143)"))
    # 6) siyasi nikâh
    git('istanbul');r=J("()=>{const X=__as9,A=X.A9(),L=S.kisiler.filter(k=>k.tur==='lord'&&k.cins==='k'&&!k.evli);S.aw={tip:'olay',k:'siyasiNikah',ctx:{n:L[0].id}};render();return [__a52.esler().length,S.para]}");pg.wait_for_timeout(400);T.sh('6nikah');pg.locator('[data-k="olay"][data-i="0"]:visible').dispatch_event('click');pg.wait_for_timeout(400);T.sh('6sonuc');ol('eş geldi, para gitmedi',J("[__a52.esler().length,S.para]")==[r[0]+1,r[1]],r)
    # 7) kendi şehrinde yönetim: vergi, garnizon, vali (kapısı Krallık ekranındaki şehir sayfası)
    git('istanbul','lord');T.sh('7menu');ol('kendi şehrinde Konuş yok, yönetim var',gor('.m285g [data-a="krlGit"]')==1 and gor('.m285g [data-t="sl79"]')==0)
    pg.locator('.m285g [data-a="krlGit"]').dispatch_event('click');pg.wait_for_timeout(1200);T.sh('7yonet');ol('şehir sayfası açılır',J("UI.sekme")=='krallik',J("[UI.sekme,UI.krlSek]"));ol('vergi, vali, garnizon ulaşılır',J("/vergi/i.test(document.querySelector('#app').innerText)&&/vali/i.test(document.querySelector('#app').innerText)&&/garnizon/i.test(document.querySelector('#app').innerText)"))
