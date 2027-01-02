#!/usr/bin/env python3
"""3 boyutlu harita ve tam ekran düzeni: açılış, yakınlık katmanları, gerçek dokunuşla yolculuk, menü, yedek harita. python3 kaynak/test/harita3b.py [en boy]"""
import sys,os
from ortak70 import basla
a=[int(x) for x in sys.argv[1:3]] or [414,736]
HZ="()=>{S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.ogretici=null;S.enc=null;S.rp229z=null;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=9000;S.gorevler=[];S.intikam=null;S.sehir='istanbul';S.konusma=null;S.son=null;S.mod='dunya';UI.sekme='harita';S.panel=null;S.aktif=null;S.poz218=null;S.savas=null;S.kusatma=null;S.hedef=null;S.hedefYer=null;S.gece37='kamp';render();}"
with basla('/tmp/h3b',*a) as t:
    pg=t.pg;t.kur();ev=pg.evaluate;W=pg.wait_for_timeout;ev(HZ)
    pg.wait_for_function("window.__glHarita&&__glHarita.h3",timeout=40000);ev(HZ);W(2500);t.sh('ac')
    t.ol('sade düzen: üst çubuk, alt menü ve harita düğmeleri gizli',ev("()=>['#topbar','#nav','.harhud','#gv79'].every(q=>[...document.querySelectorAll(q)].every(e=>!e.getClientRects().length))&&!!document.querySelector('#h3mn').getClientRects().length"))
    r=ev("()=>{const r=document.getElementById('glm').getBoundingClientRect(),c=document.querySelector('#glm .h3gl').getBoundingClientRect();return [r.left,r.top,innerHeight-r.bottom,c.height-r.height]}");t.ol('harita tam ekran',all(abs(x)<2 for x in r),r)
    r=ev("()=>{const s=document.getElementById('h3st').getBoundingClientRect(),m=document.getElementById('h3mn').getBoundingClientRect();return [s.left>=0,s.right<=m.left,m.right<=innerWidth]}");t.ol('durum satırı sığıyor',all(r),r)
    K="z=>{const G=__glHarita,c=CITIES.istanbul,H=G.host;G.cam.z=z;G.cam.x=H.clientWidth/2-c.x*z;G.cam.y=H.clientHeight/2-c.y*z}"
    for z,ad,bek in((12,'uzak',(0,0)),(24,'orta',(1,0)),(46,'yakın',(1,1))):
        ev(K,z);W(3500);u=ev("__glHarita.h3.uzak()");t.ol('yakınlık '+ad,(round(u['lodC']),round(u['lodV']))==bek,u);t.sh(ad)
    ev(K,26);W(600)
    # ekran ↔ yer dönüşümü
    r=ev("()=>{const G=__glHarita.h3,o=[];for(const [x,y] of [[60,200],[200,400],[350,650]]){const q=G.yer(x,y),s=G.ekran(q[0],q[1]);o.push(Math.hypot(s[0]-x,s[1]-y))}return o}");t.ol('dokunulan yer doğru',max(r)<3,r)
    # gerçek dokunuş: Edirne
    p=ev("()=>{const r=__glHarita.host.getBoundingClientRect(),G=__glHarita,c=CITIES.edirne,z=26;G.cam.x=G.host.clientWidth/2-(c.x+4)*z;G.cam.y=G.host.clientHeight*.4-c.y*z;return 1}");W(700)
    p=ev("()=>{const s=__glHarita.ekran(CITIES.edirne.x,CITIES.edirne.y),r=__glHarita.host.getBoundingClientRect();return [s[0]+r.left,s[1]+r.top-4]}");ev("()=>{S.stok={bugday:90};UI.sm36=null;render()}");W(300);pg.touchscreen.tap(*p);W(700);pg.locator('.hk103 [data-hk="git"]').tap();W(400);r=ev("()=>{const a=S.aktif;clearInterval(TICK);return a&&a.to}");t.ol('dokununca yola çıkıyor',r=='edirne',[r,p]);W(2500);t.sh('yol')
    t.ol('yolda yalnız iki düğme',ev("()=>[...document.querySelectorAll('#sd218h button')].filter(b=>b.getClientRects().length).length")==2)
    ev("document.querySelector('[data-sd=dur]').click()");W(400);r=ev("()=>[...document.querySelectorAll('#sd218h button')].filter(b=>b.getClientRects().length).map(b=>b.dataset.sd||b.dataset.is235)");t.ol('duraklatınca ordugâh düğmesi çıkıyor','kamp' in r,r)
    ev("()=>{document.querySelector('[data-sd=dur]').click();clearInterval(TICK)}");W(300)
    # sürükleme haritayı taşır, yola çıkarmaz
    c0=ev("[__glHarita.cam.x,__glHarita.cam.y,S.aktif&&S.aktif.to]");pg.mouse.move(200,300);pg.mouse.down();pg.mouse.move(260,380,steps=5);W(200);pg.mouse.up();W(200);c1=ev("[__glHarita.cam.x,__glHarita.cam.y,S.aktif&&S.aktif.to]");t.ol('sürükleyince kayıyor',abs(c1[0]-c0[0])>25 and c1[2]==c0[2],[c0,c1])
    # menü açılır, haritaya dokununca kapanır ve yolculuk değişmez
    ev("()=>__th102.ac()");W(400);t.sh('menu');t.ol('menü bütün kapıları getiriyor',ev("()=>['#topbar','#nav'].every(q=>document.querySelector(q).getClientRects().length)"));pg.touchscreen.tap(200,420);W(500);t.ol('haritaya dokununca kapanıyor',ev("!__th102.acik&&document.body.classList.contains('h3sade')"));t.ol('yolculuk sürüyor',ev("S.aktif&&S.aktif.to")=='edirne')
    ev("()=>__th102.ac()");W(300);pg.click('#nav [data-v="karakter"]');W(700);t.ol('sekme açılıyor',ev("UI.sekme")=='karakter' and not ev("document.body.classList.contains('h3sade')"));ev("()=>{UI.sekme='harita';render();clearInterval(TICK)}");W(600);t.ol('dönünce yine sade',ev("document.body.classList.contains('h3sade')"))
    # gece
    ev("()=>{S.aktif.uyku=900;S.aktif.gece='kamp';render();clearInterval(TICK);__glHarita.takipEt()}");W(3500);t.sh('gece')
    # öğreticide eski düzen
    ev("()=>{S.aktif=null;S.rp229z={k:'kervan'};S.rp229serbest=0;render()}");W(500);t.ol('öğreticide menüler yerinde',not ev("document.body.classList.contains('h3sade')"));ev("()=>{S.rp229z=null;S.rp229serbest=1;render()}")
    t.ol('savaş alanı için arazi hazır',ev("()=>new Promise(r=>{let n=0;const f=()=>__ur29.uret?r(true):++n>60?r(false):setTimeout(f,300);f()})"))
# yedekler
with basla('/tmp/h3b',*a) as t:
    pg=t.pg;pg.add_init_script("window.__h3yok=1");t.yukle();t.kur();pg.evaluate(HZ);pg.wait_for_function("window.__glHarita",timeout=20000);t.ol('kapalıyken eski harita',not pg.evaluate("!!__glHarita.h3"))
with basla('/tmp/h3b',*a) as t:
    pg=t.pg;pg.route('**/harita3b/atlas.webp',lambda r:r.abort());t.yukle();t.kur();pg.evaluate(HZ);pg.wait_for_function("window.__glHarita",timeout=20000);t.ol('resim inmezse eski harita',not pg.evaluate("!!__glHarita.h3"));t.hata[:]=[x for x in t.hata if 'Failed to load' not in x]
