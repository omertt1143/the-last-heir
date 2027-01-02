#!/usr/bin/env python3
"""Haritadaki kartlar (oyun_103): önizleme, şehir, pazar, asker, menü, yer arama; hepsi gerçek dokunuşla. python3 kaynak/test/haritakart.py [en boy]"""
import sys,os
os.environ.setdefault('SURE','20000')
from ortak70 import basla
a=[int(x) for x in sys.argv[1:3]] or [414,736]
HZ=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'harita3b.py'),encoding='utf-8').read().split('HZ="')[1].split('"\nwith')[0]
TAS="""()=>{const a=[];document.querySelectorAll('.hk103').forEach(c=>{const r=c.getBoundingClientRect();if(!r.height)a.push('görünmüyor');if(r.top<54)a.push('yüksek '+Math.round(r.top));if(r.bottom>innerHeight)a.push('altta kalıyor');c.querySelectorAll('*').forEach(e=>{const t=e.getBoundingClientRect();if(t.width&&!e.closest('svg,.rm')&&(t.right>r.right+1||t.left<r.left-1))a.push(e.className+':'+e.textContent.slice(0,20))})});return a.slice(0,5)}"""
with basla('/tmp/hk103',*a) as t:
    pg=t.pg;t.kur();ev=pg.evaluate;W=pg.wait_for_timeout;ev(HZ);pg.wait_for_function("window.__glHarita&&__glHarita.h3",timeout=60000);ev(HZ);W(2500)
    ev("()=>{UI.sm36=null;S.ordu={azap:40};orduSay();S.stok={bugday:60};S.itibar=900;render()}");W(600);t.sh('ana')
    def don(s,f=.3):
        pg.evaluate("([s,f])=>{const G=__glHarita,c=CITIES[s]||YER[s];G.cam.z=26;G.cam.x=G.host.clientWidth/2-c.x*26;G.cam.y=G.host.clientHeight*f-c.y*26}",[s,f]);W(900);p=pg.evaluate("s=>{const c=CITIES[s]||YER[s],q=__glHarita.ekran(c.x,c.y),r=__glHarita.host.getBoundingClientRect();return [q[0]+r.left,q[1]+r.top-4]}",s);pg.touchscreen.tap(*p);W(900)
    def b(q):pg.locator('.hk103 [data-hk="%s"],.hk103 [data-sm36="%s"]'%(q,q)).first.tap();W(450)
    def tas(ad):r=ev(TAS);t.ol(ad+' sığıyor',not r,r);t.sh(ad)
    t.ol('şeritte emoji yok',not ev("/[\\u{1F300}-\\u{1FAFF}]/u.test(document.getElementById('h3st').textContent)"))
    don('edirne');t.ol('başka şehre dokununca kart açılır, yola çıkmaz',ev("()=>__hk103.durum.onz==='edirne'&&!S.aktif"),ev("()=>JSON.stringify([__hk103.durum,S.aktif])"));tas('onizleme')
    pg.touchscreen.tap(a[0]/2,120);W(500);t.ol('boşa dokununca kapanır',ev("()=>!document.querySelector('.hk103')&&!S.aktif"))
    don('istanbul');t.ol('bulunduğun şehrin kartı',ev("()=>!!document.querySelector('#sm36 .hk103')"));tas('sehir')
    ev("()=>{S.ordu={azap:200};S.itibar=7000;orduSay();render()}");W(500);t.ol('kuşatma düğmesi yerinde',ev("()=>!!document.querySelector('#sm36 .hk103 [data-a=sehirKusat]')"));tas('kusat');ev("()=>{S.ordu={azap:40};S.itibar=900;orduSay();render()}");W(400);b('o:pazar');tas('pazar');p0=ev("()=>[S.para,S.stok.zeytin||0,S.pazar.istanbul.zeytin]");b('a:zeytin');p1=ev("()=>[S.para,S.stok.zeytin||0,S.pazar.istanbul.zeytin]");t.ol('bir tane alır, oyunun parası ve pazarı değişir',p1[1]==p0[1]+1 and p1[0]<p0[0] and p1[2]<p0[2],[p0,p1])
    b('n:10');b('a:bugday');b('s:bugday');p2=ev("()=>[S.para,S.stok.bugday]");t.ol('onar onar alıp satar',p2[1]==60,p2);b('k:hediye');tas('hediyelik')
    b('don');b('o:asker');tas('asker');n0=ev("orduSay()");pg.locator('.hk103 [data-hk^="t:"]:not([disabled])').first.tap();W(500);t.ol('asker yazılır',ev("orduSay()")>n0,[n0,ev("orduSay()")]);b('don')
    for k in ['demirci','tuccar','han','arena','lord','atolye','arka','mulk']:
        b(k);W(500);r=ev("()=>S.panel");t.ol(k+' açılır',r==k,r);ev("()=>{S.hikayeKart=null;S.panel=null;render()}");W(500);r=ev("()=>[S.mod,!!document.querySelector('#sm36 .hk103')]");t.ol(k+' kapanınca haritadaki karta döner',r==['dunya',True],r)
    if a[1]>700:don('bursa',.2);t.ol('şehir kartı açıkken başka şehre dokununca onun kartı gelir',ev("()=>__hk103.durum.onz==='bursa'&&!S.aktif"));b('kapat');don('istanbul')
    b('kapat');t.ol('çarpı kapatır',ev("()=>!document.querySelector('.hk103')"))
    pg.locator('#h3mn').tap();W(500);tas('menu')
    b('m:ara');pg.fill('#hk103q','bur');W(300);tas('ara');pg.locator('.hk103 [data-hk="g:bursa"]').tap();W(700);t.ol('aranan yer kartla gelir',ev("()=>__hk103.durum.onz==='bursa'&&!S.aktif"));b('kapat')
    for k in ['karakter','envanter','ordu','krallik']:
        pg.locator('#h3mn').tap();W(400);b('m:'+k);r=ev("()=>UI.sekme");t.ol(k+' sekmesi',r==k,r);ev("()=>{UI.sekme='harita';render()}");W(500)
    pg.locator('#h3mn').tap();W(400);b('m:eski');t.ol('eski düğmelere de ulaşılır',ev("()=>__th102.acik"));ev("()=>__th102.ac(false)");W(300)
    don('edirne');b('git');r=ev("()=>S.aktif&&S.aktif.to");t.ol('Git yola çıkarır',r=='edirne',r);W(1200);t.sh('yol')
    pg.locator('#h3mn').tap();W(500);t.ol('menü açıkken yolculuk bekler',ev("()=>!!(S.aktif&&S.aktif.bekle218)"));b('kapat');t.ol('kapanınca sürer',ev("()=>!!(S.aktif&&!S.aktif.bekle218)"))
    ev("()=>{S.aktif=null;S.poz218=null;S.sehir='istanbul';S.mod='dunya';S.stok={};S.para=9000;S.hedef=S.hedefYer=null;UI.sm36=null;render()}");W(400);don('viyana');t.ol('erzak azsa söyler','Erzağın' in ev("()=>(document.querySelector('.hk103')||{}).textContent||''"));t.sh('uzak');b('kapat')
    ev("()=>{S.aktif=null;S.poz218=null;S.sehir='istanbul';S.mod='dunya';S.stok={bugday:60};S.hedef=null;render()}");k=ev("()=>Object.keys(YER).find(y=>YER[y].tur==='koy'&&YER[y].c==='edirne'&&Object.keys(CITIES).every(c=>Math.hypot(CITIES[c].x-YER[y].x,CITIES[c].y-YER[y].y)>5))");ev("k=>{__ss93.ac(YER[k].x,YER[k].y,10);render()}",k);W(1500);don(k);r=ev("()=>__hk103.durum.onz");t.ol('kaleye dokununca kart',r==k,[r,k]);tas('kale');b('git');t.ol('kaleye yola çıkar',ev("()=>S.aktif&&S.aktif.yer")==k)
    ev("()=>{S.aktif=null;S.poz218=null;S.sehir='istanbul';S.mod='dunya';S.hedefYer=null;S.hedef='edirne';yolaBasla(true);S.aktif.encAt=9;bitir();S.hikayeKart=null;render()}");W(900);t.ol('varınca yeni şehrin kartı açılır',ev("()=>S.sehir==='edirne'&&(document.querySelector('#sm36 .hk103 h2')||{}).textContent==='Edirne'"),ev("()=>[S.sehir,S.mod,S.panel,UI.sm36]"));t.sh('varis')
    ev("()=>{S.rp229z={k:'kervan'};S.rp229serbest=0;render()}");W(500);t.ol('öğreticide kart yok',ev("()=>!document.querySelector('.hk103')"))
