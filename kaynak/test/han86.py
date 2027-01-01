#!/usr/bin/env python3
"""Handa ozanlar ve bahisli dama (oyun_86): düğmeler görünür, şiir öğrenilir/okunur, destan yazılır, bahis doğru işler. Kullanım: han86.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,726)
TK="(s)=>{const b=[...document.querySelectorAll(s)].find(b=>b.getBoundingClientRect().width>4&&!b.disabled);if(!b)return false;const r=b.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0)return 'ekran dışı';b.click();return true}"
with basla('/tmp/han86',W,H) as T:
    pg=T.pg
    def tik(s,ad):
        r=pg.evaluate(TK,s);T.ol(ad,r is True,r);pg.wait_for_timeout(450)
    def temiz():pg.evaluate("()=>{S.son=null;S.dv67=null;S.olay161=null;S.konusma=null;S.hikayeKart=null;S.ol161=S.ol161||{son:{}};S.ol161.gun=S.gun+400;document.querySelectorAll('#sonkart').forEach(e=>e.remove());render();const h=document.querySelector('[data-sr=hayir]');if(h)h.click()}");pg.wait_for_timeout(300)
    def han(c):
        pg.evaluate("(c)=>{S.sehir=c;S.mod='sehir';UI.sekme='harita';S.panel=null;render();S.panel='han';UI.hanSek=null;UI.m285={};render()}",c);temiz()
    T.kur();pg.evaluate("()=>{S.rp229z=0;S.uf84={k:'sokak',i:4,b:{}};S.para=2000;S.gorevler=[];S.oz133=null;S.hn86={};S.gun=100;S.say=Object.assign(S.say||{},{haydut:4})}")
    var=pg.evaluate("()=>Object.keys(CITIES).filter(c=>__oz133v(c)>=0)");yok=pg.evaluate("()=>Object.keys(CITIES).filter(c=>__oz133v(c)<0)")
    han(yok[0]);T.ol('ozansız şehirde düğme yok',pg.evaluate("()=>!document.querySelector('[data-hn86=ozan]')&&!!document.querySelector('[data-hn86=dama]')"))
    han(var[0]);pg.wait_for_timeout(900);temiz();T.sh('han')
    tik('[data-hn86=ozan]','ozanlar açılır');T.sh('ozan');tik('.hn86 [data-k=ogren]','şiir öğren');T.ol('para indi',pg.evaluate("()=>S.para")<2000);temiz();T.sh('ogren')
    tik('.hn86 [data-k=kapat]','teşekkür et');tik('.hn86 [data-hn86=oku]','şiir oku');T.sh('oku');tik('.hn86 [data-hn86^="s:"]','şiiri seç');T.sh('kime');tik('.hn86 [data-h=halk]','handa oku');T.ol('okundu',pg.evaluate("()=>Object.keys(S.oz133.oku).length")==1);temiz()
    pg.evaluate("()=>{S.oz133.goster=null;UI.hn86=null;render()}");pg.wait_for_timeout(300);tik('.hn86 [data-hn86=yaz]','destan yazdır');T.sh('destan');tik('.hn86 [data-k=yaz]','destanı yazdı');T.ol('destan var',pg.evaluate("()=>S.oz133.des.length")==1);temiz()
    tik('[data-m285=back]','menüye dön');T.ol('han menüsü',pg.evaluate("()=>!!document.querySelector('.m285g')"))
    # hanın resmi: düğme sayısı artınca ekrandan düşmemeli (Ömer, 25 Aralık); en kalabalık hâl 9 düğme
    for ad,es in (('8 düğme',0),('9 düğme',1)):
        pg.evaluate("(e)=>{const E=__es88.D();if(e&&!window._d88){window._d88=__es88.D;__es88.D=()=>Object.assign({},window._d88(),{n:5});}UI.m285={};UI.hanSek=null;render()}",es);pg.wait_for_timeout(600);T.sh('resim'+str(es))
        T.ol('han resmi görünür, '+ad,pg.evaluate("()=>{const a=document.querySelector('#app .win>.dr99'),n=document.querySelectorAll('#app .m285g button').length;return a&&a.offsetHeight>=70&&!!a.querySelector('canvas,.pr')&&n>=8}"))
        T.ol('düğmeler ekranda, '+ad,pg.evaluate("()=>{const n=document.getElementById('nav').getBoundingClientRect().top;return [...document.querySelectorAll('#app .m285g button')].every(b=>b.getBoundingClientRect().bottom<=n)}"))
    pg.evaluate("()=>{if(window._d88)__es88.D=window._d88;render()}");pg.wait_for_timeout(300)
    # dama
    tik('[data-hn86=dama]','dama açılır');T.sh('dama');p=pg.evaluate("()=>S.para");n=pg.evaluate("()=>__hn86.rakip().b[0]")
    tik('.hn86 [data-hn86="d:%d"]'%n,'bahis koy');pg.wait_for_timeout(300);T.sh('tahta');T.ol('tahta açıldı',pg.evaluate("()=>__dama66.acik()"))
    pg.evaluate("()=>{__dama66.D.bitir(1);document.querySelector('#dm66 [data-d=tamam]').click()}");pg.wait_for_timeout(400);T.ol('kazanınca bahis kadar artar',pg.evaluate("()=>S.para")==p+n,pg.evaluate("()=>S.para"));T.sh('sonuc');temiz()
    T.ol('günde bir el',pg.evaluate("()=>!document.querySelector('.hn86 [data-hn86^=\"d:\"]')"))
    pg.evaluate("()=>{S.gun++;render()}");pg.wait_for_timeout(300);p=pg.evaluate("()=>S.para");tik('.hn86 [data-hn86="d:%d"]'%n,'ertesi gün');pg.evaluate("()=>{__dama66.D.bitir(0);document.querySelector('#dm66 [data-d=tamam]').click()}");pg.wait_for_timeout(300);T.ol('kaybedince bahis gider',pg.evaluate("()=>S.para")==p-n)
