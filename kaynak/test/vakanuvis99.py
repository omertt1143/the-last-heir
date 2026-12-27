"""Vakanüvis Ömer (oyun_99_vakanuvis): ne zaman çıkar, defteri gerçek mi, ilk ölümde okuyor, sonrakinde yalnız kâğıt mı geliyor.
python3 kaynak/test/vakanuvis99.py [en boy]   → TEMİZ bitmeli. Ekranlar /tmp/om99/"""
import sys
sys.path.insert(0,__file__.rsplit('/',1)[0])
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,794)
with basla('/tmp/om99',W,H) as t:
    pg=t.pg;t.kur();E=lambda s:pg.evaluate(s)
    E("""()=>{window.__T=['konusma','hikayeKart','olay161','son','aw','tanis','sohbet','parsomen','huzur','enc','yerOlay','dv67','esirSecim','esir207','kov218'];window.__tz=()=>{__T.forEach(k=>{S[k]=null});const e=document.getElementById('dv67');if(e)e.remove()};
     window.__pn=p=>{__tz();S.aktif=null;S.mod='sehir';S.panel=null;render();__tz();S.panel=p;render();if(!__om99.acik()&&__T.some(k=>S[k])){__tz();render()}return __om99.acik()?__om99.hal.z.id:null};
     window.__yl=()=>{__tz();S.aktif=null;S.panel=null;S.mod='sehir';render();__tz();S.mod='dunya';render();if(!__om99.acik()&&__T.some(k=>S[k])){__tz();render()}return __om99.acik()?__om99.hal.z.id:null};
     window.__sus=(n)=>{let i=0;while(__om99.acik()&&i++<14){const b=document.querySelectorAll('#om99 footer button');(b[n||0]||b[0]).click()}return !__om99.acik()};
     S.om99=null;S.al99={gl:{},son:S.gun,yen:-99};S.rp229z=null;S.mulk={};S.cocuklar=[];S.es=null;S.gun=200;S.yasGun=0;S.sehir='istanbul';render();__om99.D();}""")
    t.ol('ilk günlerde ve han dışında çıkmaz',E("()=>[__pn('han'),(S.gun=220,__yl()),__pn('pazar')]")==[None]*3)
    t.ol('ilk kez handa tanışılır',E("()=>__pn('han')")=='tanis',E("()=>JSON.stringify([S.om99,__T.filter(k=>S[k]),S.gun])"))
    t.ol('ekrana sığar',not t.sig('#om99 button,#om99 p'),t.sig('#om99 button,#om99 p'));E("()=>document.querySelector('#om99 footer button').click()")
    try:pg.wait_for_function("()=>__cp99.hal.hazir&&__cp99.hal.ad==='x_omer'",timeout=20000);ok=True
    except Exception:ok=False
    t.ol('yüzü canlanır',ok,E("()=>__cp99.hal"));pg.wait_for_timeout(2500);t.sh('han')
    t.ol('konuşma biter, handa kalırsın',E("()=>__sus()&&S.panel==='han'"))
    t.ol('29 günde susar',E("()=>{S.gun+=29;return __yl()}")is None)
    t.ol('30 günde yolda çıkar',E("()=>{S.gun+=1;return __yl()}")=='ev');pg.wait_for_timeout(1500);E("()=>__sus()")
    t.ol('cenk sonrası gerçek sayıları söyler',E("()=>{S.gun+=31;S.ordu={azap:120};orduSay();savasBaslat({ad:'Kara çetesi',sayi:180});window.__iv=[Math.round(S.savas.ilk),Math.round(S.savas.biz)];savasBitir('zafer');S.savas=null;S.esirSecim=null;S.esir207=null;const a=__yl();document.querySelectorAll('#om99 footer button')[1].click();document.querySelector('#om99 footer button').click();const m=document.querySelector('#om99 main').textContent;return [a,m.includes(__iv[0]+' kişiydi, siz '+__iv[1]),S.om99.b.z]}")==['cenk',True,1],E("()=>JSON.stringify(S.om99)"));pg.wait_for_timeout(2500);t.sh('kamp');E("()=>__sus()")
    t.ol('Alperen ile aynı gün çıkmaz',E("()=>{S.gun+=40;S.al99.son=S.gun;const a=__pn('han');S.al99.son=0;return [a,__pn('han')]}")==[None,'defter'])
    E("()=>document.querySelector('#om99 footer button').click()");pg.wait_for_timeout(700);t.sh('defter');t.ol('defter ekrana sığar',not t.sig('#om99 button,#om99 p,#om99 .kg99'),t.sig('#om99 button,#om99 p,#om99 .kg99'));E("()=>__sus()")
    # ilk ölüm
    E("()=>{S.gun+=5;S.mulk={istanbul:{huzur:70,garnizon:80,eski:'osm',alinan:1}};S.sahip=S.sahip||{};S.sahip.istanbul='oyuncu';S.cocuklar=[{ad:'Kerem',cins:'e',dogum:S.gun-20*365}];S.para=4321;window.__ad0=S.ad;__tz();S.panel=null;S.mod='sehir';S.olum={yas:61,gun:S.gun};render();}")
    t.ol('ölüm ekranı açıkken çıkmaz',E("()=>!__om99.acik()&&!!S.om99.bek"))
    t.ol('miras geçince defteri okur',E("()=>{varisSec(0);__tz();render();__tz();render();return __om99.acik()&&__om99.hal.z.id==='olum'&&__om99.hal.v.ad===__ad0&&S.ad==='Kerem'}"),E("()=>JSON.stringify([S.om99,S.ad])"));pg.wait_for_timeout(500);t.sh('olum1')
    y=E("()=>{const o=[];let i=0;while(__om99.acik()&&i++<12){if(document.querySelector('#om99 .kg99'))break;o.push(document.querySelector('#om99 main').textContent);document.querySelector('#om99 footer button').click()}return o}");print('   ','\n    '.join(y))
    pg.wait_for_timeout(500);t.sh('kayit');k=E("()=>document.querySelector('#om99 .kg99').textContent");print('   ',k)
    t.ol('kayıt gerçek: yaş, cenk, şehir, evlat, para',all(x in k for x in('61 yaşında öldü','Bir cenk gördü, onu da kazandı','İstanbul','1 evladı oldu','4.321')),k)
    t.ol('kâğıt ekrana sığar',not t.sig('#om99 button,#om99 p,#om99 .kg99'),t.sig('#om99 button,#om99 p,#om99 .kg99'))
    E("()=>document.querySelector('#om99 footer button').click()");pg.wait_for_timeout(2500);t.sh('son')
    t.ol('mirasçının adını söyler, bitince oyun sürer',E("()=>{const a=/Kerem/.test(document.querySelector('#om99 main').textContent);return a&&__sus()&&!S.om99.bek&&S.om99.ad==='Kerem'&&S.om99.b.z===0}"),E("()=>JSON.stringify(S.om99)"))
    t.ol('ikinci ölümde yalnız kâğıt gelir',E("()=>{S.gun+=9000;S.cocuklar=[{ad:'Aslı',cins:'k',dogum:S.gun-20*365}];S.olum={yas:70,gun:S.gun};render();varisSec(0);__tz();render();__tz();render();return __om99.acik()&&__om99.hal.z.id==='olum2'&&!!document.querySelector('#om99 .kg99')}"));pg.wait_for_timeout(400);t.sh('olum2');E("()=>__sus()")
    # her sahne, her cevap
    r=E("""()=>{const K=new Set();let say=0;CanliPortre.hiz('aninda');for(const evl of [0,1])for(const r of ['z','y','c']){S.cocuklar=evl?[{ad:'Kerem',cins:'e',dogum:S.gun-900}]:[];Object.assign(S.om99,{sv:{g:S.gun,r:r,n:300,m:1200},b:{z:evl*12,y:evl*3,c:1,f:2,s:evl}});S.para=evl?250000:90;S.mod='sehir';S.sehir='istanbul';
      const v=__om99.kayit();for(const z of __om99.SAH.concat([__om99.OLUM])){if(z.id==='evlat'&&!evl)continue;const gor={};const git=(yol)=>{__om99.ac(z,v,z===__om99.OLUM);for(const i of yol)document.querySelectorAll('#om99 footer button')[i].click();const m=document.querySelector('#om99').textContent;if(/undefined|NaN|null|\\{/.test(m))K.add(z.id+yol+' '+m.slice(0,90));document.querySelectorAll('#om99 footer button,#om99 main p,#om99 .kg99').forEach(e=>{const q=e.getBoundingClientRect();if(q.bottom>innerHeight+1||q.top<0||q.right>innerWidth+4)K.add(z.id+'/'+yol+' taşma '+Math.round(q.top)+'-'+Math.round(q.bottom))});const go=document.querySelector('#om99 footer .go'),n=document.querySelectorAll('#om99 footer button').length,an=__om99.hal.log.map(x=>x[1]).slice(-1)[0];say++;__om99.kapat();if(go||yol.length>10)return yol.length>10&&K.add(z.id+' bitmiyor');if(gor[an])return;gor[an]=1;for(let i=0;i<n;i++)git(yol.concat(i))};git([])}}CanliPortre.hiz('normal');return [say,[...K].slice(0,12)]}""")
    t.ol(f'{r[0]} konuşma adımı düzgün',not r[1],r[1])
