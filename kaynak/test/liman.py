#!/usr/bin/env python3
"""Liman (oyun_87): deniz kervanı, korsan, filo, kuşatmada liman. Kullanım: liman.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,726)
TK="(s)=>{const b=[...document.querySelectorAll(s)].find(b=>b.getBoundingClientRect().width>4&&!b.disabled);if(!b)return false;const r=b.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0)return 'ekran dışı';b.click();return true}"
FILO="{l:{L:[{id:1,tip:'kadirga',kul:'osm',ad:'Ejder',sev:{},f:1,gov:1,mur:100},{id:2,tip:'kadirga',kul:'osm',ad:'Şahin',sev:{},f:1,gov:1,mur:100}],akce:0,sehir:'istanbul',no:2},h:null,yolda:0,og:1}"
with basla('/tmp/liman87',W,H) as T:
    pg=T.pg;ev=pg.evaluate
    def tik(s,ad):
        r=ev(TK,s);T.ol(ad,r is True,r);pg.wait_for_timeout(400)
    T.kur();ev("()=>{S.rp229z=0;S.uf84={k:'sokak',i:4,b:{}};S.para=90000;S.itibar=3000;S.gorevler=[];S.kervanlar=[];S.lm87={};S.dnz=null;S.gun=100;S.sehir='istanbul';S.mod='sehir';render();S.mod='dunya';UI.sekme='harita';S.panel=null;render()}");pg.wait_for_timeout(1200)
    ev("()=>{['hikayeKart','parsomen','ruya','son','enc','olay161','konusma','dv67','yeniSilah','esirSecim','hedef','hedefYer','poz218'].forEach(k=>S[k]=null);S.ogretici=null;S.mod='dunya';UI.sekme='harita';S.panel=null;UI.sm36='istanbul';UI.nokta218=null;render()}");pg.wait_for_timeout(500)
    for _ in range(4):ev("()=>{S.hikayeKart=null;S.parsomen=null;S.ruya=null;S.dv67=null;S.mod='dunya';UI.sm36='istanbul';render()}");pg.wait_for_timeout(200)
    print('menü',ev("()=>[!!document.querySelector('#sm36'),S.mod,S.panel,UI.sm36,['aktif','enc','savas','duello','kusatma','esirSecim','hikayeKart','olum','dugun','ruya','parsomen','mola','yerOlay','yeniSilah','kov218','konusma','sohbet','poz218'].filter(k=>S[k])]"))
    tik('[data-sm36=deniz]','limana git');T.ol('liman penceresi',ev("()=>!!document.getElementById('lm87')"));T.sh('bos')
    p=ev("()=>S.para");tik('[data-lm87=kur]','deniz kervanı kur');T.ol('bedel kara kervanının 2,5 katı',p-ev("()=>S.para")==ev("()=>KERVAN_BEDEL*2.5"));T.ol('gemi yolda',ev("()=>S.kervanlar.length===1&&S.kervanlar[0].gemi&&LIMANLI(S.kervanlar[0].to)"));T.sh('kuruldu')
    T.ol('karadan kârlı',ev("()=>{const a=[],b=[];for(const c of ['istanbul','izmir','venedik','cenova']){const k={from:c,muh:15},g={from:c,muh:15,gemi:true};const y=JSON.stringify(S.pazar);kervanHedef(k);S.pazar=JSON.parse(y);kervanHedef(g);S.pazar=JSON.parse(y);a.push(k.kar/(k.toplamGun+1));b.push(g.kar/(g.toplamGun+1));}window._o=[a,b];return b.reduce((x,y)=>x+y)>a.reduce((x,y)=>x+y)*1.15}"),ev("()=>JSON.stringify(window._o)"))
    # korsan
    ev("()=>{S.kervanlar[0].sefer=2;let n=0;while(!S.lm87.t&&n<60){S.gun++;__lm87.tehditGun();n++}window._n=n;__lm87.ac()}");pg.wait_for_timeout(300);T.ol('korsan haberi gelir',ev("()=>!!S.lm87.t"),ev("()=>window._n"));T.sh('korsan')
    T.ol('görevlerde görünür',ev("()=>__gorev203().some(g=>/Korsan/.test(g.b))"));T.ol('filosuz yollanmaz',ev("()=>document.querySelector('[data-lm87=filo]').disabled"))
    ev("()=>{S.dnz=%s;S.lm87.t.guc=30;__lm87.ac()}"%FILO);T.ol('güç hesaplanır',ev("()=>__lm87.guc()")>=40,ev("()=>__lm87.guc()"));tik('[data-lm87=filo]','filonu yolla');T.ol('korsan dağıldı',ev("()=>!S.lm87.t&&S.dnz.l.L[0].gov<1"));T.sh('zafer')
    ev("()=>{S.lm87.t={id:S.kervanlar[0].id,ad:'Deli Mercan',guc:40,bit:S.gun+5};__dnz.api.savas({s:'zafer',kul:'kor',nam:4,batan:1,korku:0})}");T.ol('denizde batırınca tehdit biter',ev("()=>!S.lm87.t"))
    ev("()=>{S.lm87.t={id:S.kervanlar[0].id,ad:'Deli Mercan',guc:40,bit:S.gun+1};S.gun+=2;__lm87.tehditGun()}");T.ol('boş verince gemi gider',ev("()=>S.kervanlar.length")==0)
    # kuşatma
    r=ev("()=>{const f=v=>{S.dnz=v;S.kusatma={sehir:'izmir',ad:'İzmir',garnizon:200,ilk:200,sur:100,moral:80,gun:0,kayit:[]};S.asker=S.asker||{};const K=S.kusatma;kusGun(1);const y=K.yemek;K.yardimGun=99;K.yardimDurum='yok';kusGun(6);const o=[y-K.yemek,K.kayit.some(x=>/limanın ağzını/.test(x)),K.kayit.some(x=>/denizden erzak giriyor/.test(x))];S.kusatma=null;return o};const F=%s;const a=f(null);for(const g of F.l.L){g.sev={top:3,govde:3}}S.beceri.denizcilik=100;const b=f(F);return [a,b]}"%FILO)
    T.ol('filo limanı kapatınca ambar çabuk biter',r[1][0]>r[0][0]+3,r);T.ol('kayıtlar yazıldı',r[0][2] and r[1][1],r)
