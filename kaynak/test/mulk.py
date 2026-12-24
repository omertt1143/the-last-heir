#!/usr/bin/env python3
"""Ev kiralama → Evin düğmesi → ev ekranı, Mülkler menüsü (alınanı yönetme, eksik akçe, vakıf). Kullanım: mulk.py [en boy]. Resimler /tmp/ml"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SG="()=>{const n=document.getElementById('nav').getBoundingClientRect().top;return [...document.querySelectorAll('#app .win button')].filter(b=>b.offsetHeight&&b.getBoundingClientRect().bottom>n+1).map(b=>b.innerText.slice(0,30)+Math.round(b.getBoundingClientRect().bottom-n));}"
with basla('/tmp/ml',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur()
    def bekle():
        pg.wait_for_timeout(1300)
        for b in pg.get_by_text('Anladım',exact=True).all():
            if b.is_visible():b.click();pg.wait_for_timeout(500)
        pg.evaluate("document.querySelectorAll('#dv67,#sonkart').forEach(e=>e.remove())")
    def git(p,ek=''):pg.evaluate("([p,ek])=>{S.son=null;S.konusma=null;S.dv67=null;S.mod='sehir';UI.sekme='harita';UI.m286={};UI.mulkSek=null;eval(ek);S.panel=p;render();}",[p,ek]);bekle()
    TEMIZ="S.para=1297;S.itibar=320;S.es=null;S.esGun=null;S.cocuklar=[];S.ev2=null;S.emlak=[];S.mulk={};S.sahip={};S.krl=null;S.sehir='istanbul';"
    git(None,TEMIZ);ol('evsizken Evin yok',pg.locator('.sh200 [data-b="evim"]').count()==0 and pg.locator('.sh200 [data-b="mulk"]').count()==1)
    git('mulk');T.sh('mulk0');t=pg.locator('.m285g').inner_text();ol('kirala ve fiyatlar','Ev kirala' in t and 'akçe' in t,t);r=pg.evaluate(SG);ol('sığıyor',not r,r)
    pg.locator('[data-m286yok]').first.click();pg.wait_for_timeout(300);ol('eksik akçe söyleniyor','eksik' in pg.locator('#tk238.g').inner_text());T.sh('eksik')
    pg.locator('.m285g [data-t="ev159"][data-k="kira"]').click();pg.wait_for_timeout(700);T.sh('kira');ol('kiraladı',pg.evaluate("S.ev2&&S.ev2.c")=='istanbul')
    git(None);T.sh('sehir');b=pg.locator('.sh200 [data-b="evim"]');ol('şehirde Evin düğmesi',b.count()==1);r=pg.evaluate(SG);ol('şehir sığıyor',not r,r)
    b.click();bekle();T.sh('ev');ol('eve girdi',pg.evaluate("S.panel")=='evim' and pg.locator('[data-t="evs159"][data-k="oda"]').count()==1);r=pg.evaluate(SG);ol('ev sığıyor',not r,r)
    git('mulk');T.sh('mulk1');pg.locator('.m285g [data-b="evim"]').click();pg.wait_for_timeout(700);ol('Mülklerden de giriliyor',pg.evaluate("S.panel")=='evim')
    git('mulk');pg.locator('.m285g [data-k="vakif"]').click();pg.wait_for_timeout(500);T.sh('vakif');ol('vakıf sayfası açılıyor','Çeşme' in pg.locator('#app .win').inner_text(),pg.locator('#app .win').inner_text()[:200])
    git(None);git('mulk',"UI.mulkSek='vakif';S.panel=null;render();");ol('yeniden girince menü tam',pg.locator('.m285g button').count()>=5)
    git('mulk',"S.para=30000;");pg.locator('.m285g [data-a="emAl"][data-k="ciftlik"]').click();pg.wait_for_timeout(700);git('mulk');T.sh('mulk2');b=pg.locator('.m285g button.benim');ol('alınan çiftlik yerinde duruyor',b.count()==1 and 'Çiftlik' in b.inner_text(),b.count());b.click();pg.wait_for_timeout(500);T.sh('benim');ol('  geliştir, sat, kâhya','Geliştir' in pg.locator('#app .win').inner_text() and 'Kâhya' in pg.locator('#app .win').inner_text())
    git('mulk',"['liman','han','hara'].forEach(t=>S.emlak.push({id:'x'+t,sehir:'istanbul',tur:t,lvl:1,depo:{},top:0}));");T.sh('mulk3');ol('hepsi alınınca hepsi görünür',pg.locator('.m285g button.benim').count()==4);r=pg.evaluate(SG);ol('sığıyor',not r,r);pg.locator('.m285g button.benim').nth(2).click();pg.wait_for_timeout(500);ol('han kartı açıldı','Han' in pg.locator('.emlakkart').inner_text() and pg.locator('.emlakkart').count()==1)
    git('mulk',"S.sehir='edirne';");ol('başka şehirdekiler yazıyor','İstanbul çiftlik' in pg.locator('#app .win').inner_text());T.sh('baska');pg.locator('[data-m286="ev"]').click();pg.wait_for_timeout(400);ol('başka şehirden taşınma',pg.locator('[data-t="ev159"][data-k="tasin"]').count()==1);git(None);ol('başka şehirde Evin yok',pg.locator('.sh200 [data-b="evim"]').count()==0)
