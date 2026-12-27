"""Soytarı Alperen (oyun_99_alperen): yalnız kendi şehrinde, girişte ve çıkışta çıkıyor mu, seyrek mi, söz tekrarlıyor mu, sözleri gerçek değerlere uyuyor mu.
python3 kaynak/test/alperen99.py [en boy]   → TEMİZ bitmeli. Ekranlar /tmp/al99/"""
import sys
sys.path.insert(0,__file__.rsplit('/',1)[0])
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,794)
with basla('/tmp/al99',W,H) as t:
    pg=t.pg;t.kur()
    E=lambda s:pg.evaluate(s)
    E("()=>{window.__don=()=>Object.keys(CITIES).filter(c=>CITY_EK[c]);window.__gun=n=>{S.gun=n};window.__gir=c=>{S.panel=null;S.aktif=null;S.hikayeKart=null;S.mod='dunya';S.sehir=__don().find(x=>x!==c&&!__al99.benim(x));render();S.sehir=c;render();S.hikayeKart=null;S.mod='sehir';render();if(S.hikayeKart){S.hikayeKart=null;render()}return __al99.acik()};window.__cik=()=>{S.panel=null;S.aktif=null;S.hikayeKart=null;S.mod='dunya';render();if(S.hikayeKart){S.hikayeKart=null;render()}return __al99.acik()};window.__sus=()=>{let i=0;while(__al99.acik()&&i++<9){const b=document.querySelector('#al99 footer button:not([disabled])');b.click()}return !__al99.acik()};S.al99=null;S.rp229z=null;S.mulk={};S.sahip=S.sahip||{};S.gun=100;window.__A='istanbul';window.__B=__don().find(c=>c!==__A);}")
    t.ol('şehri yokken hiçbir şehirde çıkmaz',E("()=>!__don().some(c=>__gir(c)||__cik())"))
    E("()=>{S.mulk={[__A]:{huzur:70,garnizon:80,eski:sahipOf(__A),alinan:S.gun}};S.sahip[__A]='oyuncu';S.para=5000;}")
    t.ol('başkasının şehrinde, sen şehir sahibiyken de çıkmaz',E("()=>{let k=0;for(const c of __don())if(c!==__A){S.gun+=9;if(__gir(c)||__cik())k++;}return k}")==0)
    t.ol('önce oyunun kendi kartı, o kapanınca Alperen',E("()=>{S.hikayeKart=null;S.konusma={ad:'x',soz:'y',p:{tip:'tuccar',kul:'osm',seed:'a'}};const a=__gir(__A);S.konusma=null;S.hikayeKart=null;render();const b=__al99.acik();S.hikayeKart=null;render();return !a&&(b||__al99.acik())&&__al99.hal.z.id==='tanis'}"),E("()=>JSON.stringify([benimMi=__al99.benim(__A),S.ekran,S.mod,S.aktif,__al99.acik()])"))
    try:pg.wait_for_function("()=>__cp99.hal.hazir&&__cp99.hal.ad==='x_alperen'",timeout=20000);ok=True
    except Exception:ok=False
    t.ol('yüzü canlanır ve konuşur',ok,E("()=>__cp99.hal"));pg.wait_for_timeout(1500);t.sh('giris')
    t.ol('ekrana sığar',not t.sig('#al99 button,#al99 p'),t.sig('#al99 button,#al99 p'))
    pg.mouse.click(W/2,H*.3);pg.wait_for_timeout(300)
    pg.locator('#al99 footer button').nth(0).click();pg.wait_for_timeout(1500);t.sh('cevap')
    t.ol('cevaptan sonra şehre girilir',E("()=>{document.querySelector('#al99 footer .go').click();return !__al99.acik()&&S.mod==='sehir'&&S.sehir===__A}"))
    t.ol('aynı gün çıkarken susar',not E("()=>__cik()"))
    t.ol('6 gün sonra susar, 7 günde konuşur',E("()=>{const g=S.gun;S.gun=g+6;const a=__gir(__A);__sus();S.gun=g+7;const b=__cik()||__gir(__A)&&false;return [a,b]}")==[False,True]);pg.wait_for_timeout(2500);t.sh('cikis')
    t.ol('çıkınca haritada kalırsın',E("()=>__sus()&&S.mod==='dunya'"))
    # olaylar
    t.ol('yenilgi iki gün sonra söylenir',E("()=>{S.gun+=3;__al99.D().yen=S.gun;return __gir(__A)&&__al99.hal.z.id==='yenilgi'}"));pg.wait_for_timeout(1500);t.sh('yenilgi');E("()=>__sus()")
    t.ol('komplo haberi gerçek gruba ve güne uyar',E("()=>{S.gun+=3;krl().komplo={f:'tuc',gun:S.gun-1,bit:S.gun+13};const a=__gir(__A)&&__al99.hal.z.id==='komplo';document.querySelector('#al99 footer button').click();const m=document.querySelector('#al99 main').textContent;krl().komplo=null;__sus();return a&&/Tüccarlar/.test(m)&&/13 günün/.test(m)}"))
    t.ol('ekmek dağıtınca para ve huzur değişir',E("()=>{S.gun+=3;S.mulk[__A].huzur=20;S.para=1000;const a=__gir(__A)&&__al99.hal.z.id==='ofke';document.querySelector('#al99 footer button').click();__sus();return [a,S.para,S.mulk[__A].huzur]}")==[True,940,23])
    t.ol('parası yetmeyen ekmek dağıtamaz',E("()=>{S.gun+=8;S.al99.gl.g_bos=1;S.para=10;S.mulk[__A].huzur=30;const a=__gir(__A)&&__al99.hal.z.id==='g_kizgin',b=document.querySelector('#al99 footer button').disabled;__sus();return [a,b,S.para]}")==[True,True,10],E("()=>JSON.stringify([S.al99,S.para,S.mulk[__A],S.gun])"))
    # bütün sözler: her hâlde her cevap, ekrana sığar, boş söz yok
    r=E("""()=>{const kotu=[];let say=0;CanliPortre.hiz('aninda');for(const p of [100,9000])for(const h of [20,80])for(const g of [20,400]){S.para=p;Object.assign(S.mulk[__A],{huzur:h,garnizon:g,kusat:{k:'saf',t:300,bit:S.gun+9,ek:0}});krl().komplo={f:'ord',gun:1,bit:S.gun+5};S.mod='sehir';S.sehir=__A;
      for(const z of __al99.SOZ)for(let i=0;i<z.d.bas[2].length;i++)for(const yer of z.yer==='her'?['gir','cik']:[z.yer]){__al99.ac(z,yer,__A);const kon=a=>{const m=document.querySelector('#al99 main').textContent;if(/undefined|NaN|null|\\{/.test(m))kotu.push(z.id+a+' '+m.slice(0,80));document.querySelectorAll('#al99 footer button,#al99 main p').forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>innerHeight+1||r.top<0||r.right>innerWidth)kotu.push(z.id+a+' taşma '+Math.round(r.top)+'-'+Math.round(r.bottom))});const y=document.querySelector('#al99 .boy68').getBoundingClientRect();if(y.height<140)kotu.push(z.id+a+' figür '+Math.round(y.height))};kon('');const b=document.querySelectorAll('#al99 footer button')[i];S.para=p;if(b.disabled){__al99.kapat();continue}b.click();kon('/'+i);say++;if(!document.querySelector('#al99 footer .go'))kotu.push(z.id+i+' bitmiyor');__al99.kapat();}}
      S.mulk[__A].kusat=null;krl().komplo=null;CanliPortre.hiz('normal');return [say,[...new Set(kotu)].slice(0,12)]}""")
    t.ol(f'{r[0]} konuşma yolu düzgün',not r[1],r[1])
    # uzun oyun: söz tekrarlamaz, yedi günden sık gelmez
    r=E("""()=>{S.al99=null;S.para=5000;S.mulk[__A]={huzur:70,garnizon:80,alinan:1};krl().tac=true;const L=[];for(let i=0;i<400;i++){S.gun++;S.para=i%80<40?5000:100;S.mulk[__A].huzur=i%60<30?70:35;if(__gir(__A)){L.push([S.gun,__al99.hal.z.id]);__sus()}if(__cik()){L.push([S.gun,__al99.hal.z.id]);__sus()}}return L}""")
    ad=[x[1] for x in r];ara=[b[0]-a[0] for a,b in zip(r,r[1:])]
    t.ol('400 günde söz tekrarlamaz, aralık en az 2 gün',len(ad)==len(set(ad)) and min(ara)>=2 and len(ad)>10,r);print('   ',len(ad),'karşılaşma:',r)
    t.ol('şehri kaybedince görünmez',E("()=>{S.gun+=30;S.al99.gl={tanis:1};S.sahip[__A]='saf';delete S.mulk[__A];return !__gir(__A)&&!__cik()}"))
