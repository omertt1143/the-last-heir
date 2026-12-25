#!/usr/bin/env python3
"""Vezir (oyun_89): kart, konuşma, mühür zinciri, divan kararları. Kullanım: vezir89.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,726)
TK="(s)=>{const b=[...document.querySelectorAll(s)].find(b=>b.getBoundingClientRect().width>4&&!b.disabled);if(!b)return false;const r=b.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0)return 'ekran dışı';b.click();return true}"
SEC="(t)=>{const b=[...document.querySelectorAll('.tam68 button')].find(b=>b.textContent.includes(t));if(!b)return 'yok: '+(S.olay161?S.olay161.sec.map(s=>s[0]).join('|'):'sahne yok');if(b.disabled)return 'kapalı';b.click();return ''}"
with basla('/tmp/vezir89',W,H) as T:
    pg=T.pg;ev=pg.evaluate
    def tik(s,ad):
        r=ev(TK,s);T.ol(ad,r is True,r);pg.wait_for_timeout(450)
    def sec(t):
        r=ev(SEC,t);T.ol('seçim: '+t,r=='',r);pg.wait_for_timeout(350)
    def tem():
        for _ in range(3):ev("()=>{['son','hikayeKart','parsomen','ruya','dv67','olay161','konusma'].forEach(k=>S[k]=null);document.querySelectorAll('#sonkart').forEach(e=>e.remove());S.ol161=S.ol161||{son:{}};S.ol161.gun=S.gun+400;render()}");pg.wait_for_timeout(150)
    def kisiler():
        ev("()=>{S.mod='sehir';UI.sekme='harita';S.panel='lord';UI.m285=UI.m285||{};UI.m285.lord='sec';UI.lordSek='kisi';render()}");pg.wait_for_timeout(500);tem()
    T.kur();ev("()=>{S.rp229z=0;S.uf84={k:'sokak',i:4,b:{}};S.para=5000;S.itibar=9000;S.gorevler=[];S.vz89=null;S.zn67={};S.gun=300;S.sehir='edirne';S.lordIliski=S.lordIliski||{};S.lordIliski.edirne=30;S.hizmet=null;S.beceri.siyaset=20}")
    kisiler();T.sh('kisiler');tik('[data-vz89=konus]','kart ve konuş');pg.wait_for_timeout(400);T.sh('konus');T.ol('sahne sığar',not T.sig(),T.sig());sec('Bu salonda nasıl');T.ol('eksikler söylenir',ev("()=>/vasalı ol/.test(S.konusma?S.konusma.soz:document.body.textContent)"));T.sh('yol');T.ol('mühür başlamaz',not ev("()=>!!S.zn67.vezirlik"));tem()
    ev("()=>__vz89.konus('edirne')");pg.wait_for_timeout(300);sec('küçük bir armağan');T.ol('yakınlık arttı',ev("()=>S.vz89.il.edirne")==15);tem()
    ev("()=>{S.vz89.il.edirne=40;__vz89.konus('edirne')}");pg.wait_for_timeout(300);sec('Beyin keyfi');sec('Hazine');sec('Kalenin');T.sh('kale');tem()
    ev("()=>{S.hizmet={tur:'timar',lord:'edirne',bas:100,koy:'x'};S.lordIliski.edirne=70;S.beceri.siyaset=130;__vz89.konus('edirne')}");pg.wait_for_timeout(300);sec('Bu salonda nasıl');T.ol('mühür hikâyesi başlar',ev("()=>S.zn67.vezirlik&&S.zn67.vezirlik.d")=='dosya');tem()
    for d,c in [('dosya','ile yüz yüze'),('muhur','İstiyorum')]:
        ev("()=>{S.gun+=14;S.panel=null;render();S.panel='lord';render()}");pg.wait_for_timeout(700);T.ol('haber '+d,ev("()=>!!S.dv67"),ev("()=>JSON.stringify([S.zn67.vezirlik,S.panel])"));ev("()=>__zn67.git(true)");pg.wait_for_timeout(2600)
        if ev("()=>S.olay161&&S.olay161.sec.length===1&&/Hatırlıyorum/.test(S.olay161.sec[0][0])"):sec('Hatırlıyorum')
        T.sh(d);T.ol('sahne sığar',not T.sig(),T.sig());sec(c);tem()
    T.ol('vezir oldu',ev("()=>__vz89.vezirMi('edirne')"));kisiler();T.sh('kart2');tik('[data-vz89=ac]','divan defteri');T.sh('divan');T.ol('defter sığar',ev("()=>document.querySelector('#vz89 .k').getBoundingClientRect().top>=0"))
    n=ev("()=>orduSay()");tik('[data-vz89=asker]','otuz asker');T.ol('asker geldi',ev("()=>orduSay()")==n+30);T.ol('hemen ikinci karar yok',ev("()=>document.querySelector('[data-vz89=vergi]').disabled"));ev("()=>{S.gun+=13;render()}");ev("()=>{const b=document.querySelector('#vz89');if(b)b.remove()}")
    p=ev("()=>S.para");r=ev("()=>__vz89.karar('hazine')");T.ol('hazine kararı',bool(r) and ev("()=>S.para")>p,r)
    ev("()=>{S.lordIliski.edirne=20;__vz89.gun()}");T.ol('ilişki düşünce mühür gider',not ev("()=>__vz89.vezirMi()"))
