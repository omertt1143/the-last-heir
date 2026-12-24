#!/usr/bin/env python3
"""Lordun salonunda sönük düğmelerin nedeni, hediyeden sonra ana menü, denizde esir kararı. Kullanım: salon.py [en boy]. Resimler /tmp/sl"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
with basla('/tmp/sl',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur()
    def salon(it=320,ek=''):
        pg.evaluate("([it,ek])=>{S.itibar=it;S.para=1447;S.sahip={};S.mulk={};S.sehir='istanbul';S.lordIliski={istanbul:1};S.kabulGun={istanbul:S.gun-2};S.lh203={};S.sb63=null;S.gd71=null;UI.lordSek=null;UI.m285={};S.panel='lord';S.mod='sehir';UI.sekme='harita';eval(ek);render();}",[it,ek]);pg.wait_for_timeout(1500)
        for b in pg.get_by_text('Anladım',exact=True).all():
            if b.is_visible():b.click();pg.wait_for_timeout(600);pg.evaluate("()=>{S.panel='lord';render();}");pg.wait_for_timeout(600)
    salon();T.sh('salon');t=pg.locator('.m285g').inner_text();ol('Sohbet nedeni yazıyor','Nam salmış olmalısın' in t,t);ol('Konuş nedeni yazıyor','5 gün sonra' in t,t);s=T.sig('.m285g button');ol('sığıyor',not s,s)
    pg.locator('.m285g [data-t="sb63"]').click();pg.wait_for_timeout(500);T.sh('sohbet');ol('dokununca neden görünüyor',pg.locator('#tk238.g').count()==1 and 'nam ister' in pg.locator('#tk238').inner_text())
    pg.locator('.m285g [data-sd203="konus"]').click();pg.wait_for_timeout(700);T.sh('konus');t=pg.locator('.lordned').all_inner_texts();ol('Huzur sayfası nedenleri yazıyor',len(t)==3 and '320/900' in ' '.join(t),t);s=T.sig('#app .win button,.lordned');ol('sığıyor',not s,s)
    salon();pg.locator('.m285g [data-sd203="hediyeac"]').click();pg.wait_for_timeout(500);T.sh('hediye');pg.locator('#sd203 [data-sd203="hediye"]').first.click();pg.wait_for_timeout(900)
    T.sh('hediye2');ol('hediye verildi',pg.evaluate("S.lordIliski.istanbul")==4,pg.evaluate("S.lordIliski.istanbul"));ol('sonra ana menü',pg.locator('.m285g').count()==1)
    pg.evaluate("()=>{S.son=null;document.querySelectorAll('#sonkart').forEach(e=>e.remove());render();}")
    pg.locator('.m285g [data-sd203="hediyeac"]').click();pg.wait_for_timeout(300);b=pg.locator('[data-sd203="hediyeek"]')
    print('öteki armağan düğmesi',b.count(),pg.evaluate("[UI.lh203ek,Object.keys(MALLAR).filter(x=>MALLAR[x].kat==='hediye').length]"))
    if b.count():b.click();pg.wait_for_timeout(500);ol('öteki armağanlar açılıyor',pg.locator('.lordalt2 button').count()>0);T.sh('ferman')
    pg.evaluate("()=>{const o=document.getElementById('sd203');if(o)o.remove();}")
    salon(950,"S.kabulGun={}");t=pg.locator('.m285g').inner_text();ol('nam yetince açık','olmalısın' not in t and 'gün sonra' not in t,t);pg.locator('.m285g [data-t="sb63"]').click();pg.wait_for_timeout(1500);T.sh('acik');ol('sohbet açılıyor',pg.locator('#sb63:not([hidden])').count()==1);pg.evaluate("__sb63.kapat()")
    # başka lordun hizmetindeyken Hizmet sayfası yol gösterir
    pg.evaluate("()=>{S.konusma=null;S.olay161=null;}")
    salon(320,"S.sehir='kazvin';S.para=123;S.hizmet={tur:'parali',lord:'istanbul',bas:S.gun-30};S.lordIliski={istanbul:12,kazvin:17};S.sr210son=1e9;__yl199.baslat('saray',true);S.yol199.adim=5;S.yol199.giris=1;")
    pg.locator('.m285g [data-sd203="hizmet"]').click();pg.wait_for_timeout(700);T.sh('hizmet');t=pg.locator('#app .win').inner_text();ol('Hizmet nedeni yazıyor','Zaten bir lordun hizmetindesin' in t and '12/30' in t,t);s=T.sig('#app .win button,.lordned');ol('sığıyor',not s,s)
    pg.locator('#gd213').click();pg.wait_for_timeout(400);T.sh('hizmet_gorev');b=pg.locator('#sd203 [data-sd203="sehirgit"][data-c="istanbul"]');ol('görev doğru şehri gösteriyor',b.count()==1);pg.locator('#sd203 [data-sd203="kapat"]').click();pg.wait_for_timeout(400)
    pg.locator('#app .win [data-sd203="sehirgit"]').click();pg.wait_for_timeout(1500);ol('haritada işaretli',pg.evaluate("[S.mod,S.hedef]")==['dunya','istanbul'],pg.evaluate("[S.mod,S.hedef]"))
    salon(320,"S.sehir='kazvin';S.yol199=null;S.hizmet=null;S.hedef=null;");pg.locator('.m285g [data-sd203="hizmet"]').click();pg.wait_for_timeout(700);T.sh('hizmet2');t=pg.locator('#app .win').inner_text();ol('bağsızken tımar şartı','0/30' in t,t);pg.evaluate("()=>{S.sehir='istanbul';UI.lordSek=null;}")
    # denizde esir kararı: şerit düğmelerin üstünde durmaz
    T.kur();pg.evaluate("()=>{(0,eval)('denizde=()=>true;yolXY=()=>({x:1,y:1})');S.itibar=320;S.mulk={};S.sahip={};S.mod='dunya';S.panel=null;S.son=null;S.aktif={tur:'yol',durdu:1,p:.5,from:'istanbul',to:'venedik',gun:9};}")
    r=pg.evaluate("()=>{const g=()=>!!document.getElementById('eg232d');render();const a=g();S.esirSecim={esir:4,kaynak:'Cezayirli korsan reisi'};render();return [a,g()];}");pg.wait_for_timeout(900);T.sh('esir')
    ol('şerit denizde var, esir kararında yok',r==[True,False] and pg.locator('#eg232d').count()==0,[r,pg.evaluate("['esirSecim','esir207','enc','duello','kusatma','konusma','sohbet','tanis','hanciKonus','hikayeKart','olay161','parsomen','dugun','ruya','olum','kov218','yeniSilah','savas','yerOlay','mola'].filter(k=>S[k])")])
    ALT="()=>{const n=document.getElementById('nav').getBoundingClientRect().top;return [...document.querySelectorAll('.hy-l button')].filter(b=>b.getBoundingClientRect().bottom>n+1).map(b=>b.innerText+' '+Math.round(b.getBoundingClientRect().bottom-n));}"
    r=pg.evaluate(ALT);ol('esir düğmeleri alt menünün üstünde',not r and pg.locator('.hy-l button').count()>=4,r)
    pg.set_viewport_size({'width':W,'height':H+180});pg.evaluate("render()");pg.wait_for_timeout(300);T.sh('esir_uzun');r=pg.evaluate(ALT);ol('uzun ekranda da',not r,r)
