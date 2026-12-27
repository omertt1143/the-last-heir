"""Ev halkı ve hikâye kadınları (oyun_99_kadin): ne zaman çıkar, etkisi gerçek mi, devamı geliyor mu, her cevap sığıyor mu.
python3 kaynak/test/kadin99.py [en boy]   → TEMİZ bitmeli. Ekranlar /tmp/kd99/"""
import sys
sys.path.insert(0,__file__.rsplit('/',1)[0])
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,794)
with basla('/tmp/kd99',W,H) as t:
    pg=t.pg;t.kur();E=lambda s:pg.evaluate(s)
    E("""()=>{window.__T=['konusma','hikayeKart','olay161','son','aw','tanis','sohbet','parsomen','huzur','enc','yerOlay','dv67','esirSecim','esir207','kov218','kr226','mola','ruya'];window.__tz=()=>{__T.forEach(k=>{S[k]=null});const e=document.getElementById('dv67');if(e)e.remove()};window.__id=()=>__kd99.acik()?__kd99.hal.k.id+'.'+__kd99.hal.z+(__kd99.hal.b?'+'+__kd99.hal.b.n:''):null;
     window.__pn=p=>{__tz();S.aktif=null;S.mod='sehir';S.panel=null;render();__tz();S.panel=p;render();if(!__kd99.acik()&&__T.some(k=>S[k])){__tz();render()}return __id()};window.__yl=()=>{__tz();S.aktif=null;S.panel=null;S.mod='sehir';render();__tz();S.mod='dunya';render();if(!__kd99.acik()&&__T.some(k=>S[k])){__tz();render()}return __id()};
     window.__bs=t=>{const b=[...document.querySelectorAll('#kd99 footer button')].find(b=>b.textContent.includes(t));if(!b)throw new Error('yok: '+t+' / '+document.querySelector('#kd99').textContent);b.click()};
     S.rp229z=null;S.mulk={};S.es=null;S.gun=200;S.yasGun=S.yasGun||0;S.al99={gl:{},son:0,yen:-99};S.om99=null;S.sehir='istanbul';S.kd99=null;S.ev2=null;window.__yt78.kapali=true;__kd99.kapali=0;render();const o=__om99.D();o.son=S.gun-5;__kd99.D();CanliPortre.hiz('normal')}""")
    t.ol('ilk günlerde çıkmaz',E("()=>__pn('han')")is None)
    E("()=>{S.gun=230;__om99.D().son=S.gun-5}")
    a=E("()=>__pn('han')");t.ol('handa önce haber gelir, gitmek serbest',a in('nur.0',) and E("()=>!!__kd99.hal.cag&&!document.querySelector('#kd99 .bdn99')"),a);pg.wait_for_timeout(500);t.sh('haber')
    t.ol('"Şimdi değil" bitirmez, birkaç gün sonra yine gelir',E("()=>{__bs('Şimdi değil');const g=S.kd99.gl['nur.0'];const h=S.panel;S.gun+=2;const x=__pn('han');S.gun+=4;__om99.D().son=S.gun-5;return [!g,h,x,__pn('han')]}")==[True,'han',None,'nur.0'],E("()=>JSON.stringify(S.kd99)"))
    E("()=>__bs('Git')")
    try:pg.wait_for_function("()=>__cp99.hal.hazir&&__cp99.hal.ad==='x_kd_nur'",timeout=20000);ok=True
    except Exception:ok=False
    t.ol('yüzü canlanır',ok,E("()=>__cp99.hal"));pg.wait_for_timeout(3000);t.sh('nur')
    t.ol('devam söz verilir, sonra mektup gelir',E("()=>{__bs('Kim sordu');__bs('İkisinin de');const b=S.kd99.bek.length;__bs('Devam et');S.gun+=10;const x=__pn('pazar');if(x)__kd99.kapat();S.gun+=1;__om99.D().son=S.gun-5;const n=S.itibar,y=__pn('pazar');return [b,x,y,S.itibar>n,!!document.querySelector('#kd99 .kg99'),S.kd99.bek.length,S.panel]}")==[1,None,'nur.0+katip',True,True,0,'pazar'],E("()=>JSON.stringify(S.kd99)"));pg.wait_for_timeout(500);t.sh('mektup')
    E("()=>__bs('Devam et')");t.ol('biten hikâye bir daha çıkmaz, 21 gün susar',E("()=>{S.gun+=15;__om99.D().son=S.gun-5;const a=__pn('han');S.gun+=8;__om99.D().son=S.gun-5;const b=__pn('han');if(b)__kd99.kapat();return [a,b!=='nur.0']}")==[None,True])
    # ev
    t.ol('kendi evinde kâhya karşılar, etkisi gerçek',E("()=>{S.kd99.son=S.gun-10;S.kd99.sonEv=S.gun-20;S.ev2={c:'istanbul',sv:2,oda:3};S.sehir='istanbul';const x=__pn('evim');__bs('Otur');return [x,S.kd99.b.kalfa,document.querySelector('#kd99 .et99').textContent]}")==['kalfa.0',10,'Gülfem Kalfa: bağlılık arttı'],E("()=>JSON.stringify(S.kd99)"));pg.wait_for_timeout(2500);t.sh('ev');E("()=>__bs('Devam et')")
    t.ol('ev kartı eş yokken çıkar',E("()=>{while(S.gun%3!==0)S.gun++;S.kd99.son=S.gun;return /Gülfem/.test(__kd99.kart())}"));E("()=>{__tz();S.kd99.sonEv=S.gun;__pn('evim')}");pg.wait_for_timeout(2600);t.sh('kart');t.ol('kart sığar',not t.sig('#app .kar99,#app .ev83 .evb'),t.sig('#app .kar99,#app .ev83 .evb'))
    t.ol('kiralık evde kimse yok',E("()=>{S.ev2.kira=1;const a=__kd99.kart();S.ev2.kira=0;return a===''}"))
    t.ol('eş evdeyse eş karşılar',E("()=>{const e=__evh99.evde;S.gun+=20;__evh99.evde=()=>[{id:1}];const a=__pn('evim'),b=__kd99.kart();__evh99.evde=e;return a===null&&b===''}"))
    # boncuk → Safiye → Gülfem
    t.ol('boncuk hikâyesi Safiye ile bağlanır, evde kavuşurlar',E("""()=>{const d=S.kd99;d.gl={'kalfa.0':1,'meryem.0':1,'despina.0':1};d.bek=[];d.iz={};const z=()=>{__om99.D().son=S.gun-5};S.gun+=30;z();const o=[__pn('pazar')];d.sonEv=S.gun-20;o.push(__pn('evim'));__bs('Anan nereliydi');__bs('Yolda gözüm');o.push(d.iz.boncuk);__bs('Devam et');S.gun+=25;z();o.push(__pn('pazar'));__bs('Git');__bs('boncuğu eksik');__bs('O boncuğu gördüm');__bs('Devam et');S.gun+=7;z();o.push(__pn('evim'));o.push(document.querySelector('#kd99 .bdn99').getAttribute('src'));return o}""")==[None,'kalfa.1',1,'safiye.0','safiye.0+kavus','por/boy/x_kd_kalfa_2.webp'],E("()=>[__id(),JSON.stringify(S.kd99)]"));pg.wait_for_timeout(2500);t.sh('kavus');E("()=>__kd99.kapat()")
    t.ol('yarıda kapatılan etki yapmaz',E("()=>{const p=S.para;__kd99.ac({k:__kd99.H.klara,z:1,n:'bas'});document.querySelector('#kd99 footer button').click();__kd99.kapat();return S.para===p&&!S.kd99.gl['klara.1']}"))
    t.ol('parası yetmeyen ödeyemez',E("()=>{const p=S.para;S.para=10;__kd99.ac({k:__kd99.H.meryem,z:0,n:'bas'});__bs('Neden');const b=document.querySelector('#kd99 footer button').disabled;__kd99.kapat();S.para=p;return b}"))
    t.ol('Lucia giderse ev boş kalır',E("()=>{S.kd99.git={lucia:1};const c=S.sehir;S.sehir='floransa';S.ev2={c:S.sehir,sv:2};const k=SEHIR_KULTUR(S.sehir),a=__kd99.kart();S.kd99.git={};S.sehir=c;return k!=='ita'||a===''}"))
    # her düğüm, iki cinsiyet: sığıyor mu, resim ve yer var mı
    r=E("""async()=>{const K=new Set();let say=0;CanliPortre.hiz('aninda');const url=new Set();for(const cins of ['erkek','kadin']){S.cins=cins;for(const k of __kd99.EV.concat(__kd99.OL))for(let z=0;z<k.z.length;z++)for(const a in k.z[z]){S.kd99={gl:{},b:{},iz:{sargi:1},bek:[],son:0,sonEv:0,git:{}};S.para=5000;S.mod='sehir';S.mulk={istanbul:{huzur:50,garnizon:20}};__kd99.ac({k:Object.assign({},k,{cag:null}),z,n:a});say++;
      const h=document.querySelector('#kd99'),m=h.textContent;if(/undefined|NaN|\\[object|\\bnull\\b/.test(m))K.add(k.id+z+a+' '+m.slice(0,90));if(cins==='kadin'&&/\\bbeyim\\b|Erkek kısmı/i.test(m))K.add('hitap '+k.id+z+a);h.querySelectorAll('img').forEach(i=>url.add(i.getAttribute('src')));const f=/kart\\/[\\w\\/]+\\.jpg/.exec(h.querySelector('.fon68').getAttribute('style'));if(f)url.add(f[0]);
      h.querySelectorAll('footer button,main p,.kg99,.et99 span').forEach(e=>{const q=e.getBoundingClientRect();if(q.bottom>innerHeight+1||q.top<0||q.right>innerWidth+4)K.add(k.id+z+'/'+a+' taşma '+Math.round(q.top)+' '+e.textContent.slice(0,30))});const b=h.querySelector('.boy68');if(b&&!h.querySelector('.kg99')&&(b.getBoundingClientRect().top<30||b.offsetHeight<140))K.add(k.id+z+'/'+a+' figür sıkıştı '+Math.round(b.getBoundingClientRect().top)+' '+b.offsetHeight);__kd99.kapat()}}
      for(const u of url){const ok=await new Promise(o=>{const i=new Image();i.onload=()=>o(1);i.onerror=()=>o(0);i.src=u});if(!ok)K.add('resim yok '+u)}S.cins='erkek';return [say,[...K]]}""")
    t.ol(f'{r[0]} konuşma adımı düzgün',not r[1],'\n   '+'\n   '.join(r[1][:40]))
    # etki: yazılan sayı gerçek mi
    r=E("""()=>{const K=[];for(const k of __kd99.EV.concat(__kd99.OL))for(const z of k.z)for(const a in z){const e=z[a].e;if(!e)continue;S.para=1000;S.can=50;S.asker=S.asker||{};S.asker.sayi=50;S.asker.moral=50;S.kd99.b={};S.stok={bugday:20};S.mulk={istanbul:{huzur:50}};S.sehir='istanbul';const n0=S.itibar,L=__kd99.etki(e,k).join('|');const b=(x,y)=>{if(!y)K.push(k.id+a+' '+x+' '+L)};
      if(e.para)b('para',S.para===1000+e.para&&L.includes(Math.abs(e.para)+' akçe'));if(e.can)b('can',S.can===50+e.can&&L.includes('+'+e.can));if(e.moral)b('moral',S.asker.moral===50+e.moral);if(e.nam)b('nam',S.itibar>n0&&L.includes('+'+Math.round(S.itibar-n0)));if(e.huzur)b('huzur',S.mulk.istanbul.huzur===50+e.huzur);if(e.erzak)b('erzak',S.stok.bugday===20+e.erzak);if(e.bag)b('bag',S.kd99.b[k.id]===e.bag);if(e.mal)b('mal',S.stok[e.mal[0]]===e.mal[1])}return K}""")
    t.ol('ekranda yazan etki gerçekten oluyor',not r,r)
