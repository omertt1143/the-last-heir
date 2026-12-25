#!/usr/bin/env python3
"""Atölye orduya çalışır (oyun_90). Kullanım: donat90.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,726)
TK="(s)=>{const b=[...document.querySelectorAll(s)].find(b=>b.getBoundingClientRect().width>4&&!b.disabled);if(!b)return false;const r=b.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0)return 'ekran dışı';b.click();return true}"
with basla('/tmp/donat90',W,H) as T:
    pg=T.pg;ev=pg.evaluate
    def tem():
        for _ in range(3):ev("()=>{['son','hikayeKart','parsomen','ruya','dv67','olay161','konusma'].forEach(k=>S[k]=null);document.querySelectorAll('#sonkart').forEach(e=>e.remove());S.ol161=S.ol161||{son:{}};S.ol161.gun=S.gun+400;render()}");pg.wait_for_timeout(150)
    T.kur();ev("()=>{S.rp229z=0;S.uf84={k:'sokak',i:4,b:{}};S.para=5000;S.itibar=3000;S.gorevler=[];S.at90=null;S.gun=100;S.sehir='edirne';S.ordu={azap:60};orduSay();S.asker.moral=50;S.atolyeler=[{tur:'dokuma',sehir:'edirne',son:null},{tur:'bira',sehir:'ankara',son:null,ordu:1},{tur:'yag',sehir:'izmir',son:null}];S.mod='sehir';UI.sekme='harita';S.panel='atolye';render()}");pg.wait_for_timeout(1200);tem();T.sh('once')
    g=ev("()=>orduGucHam()");r=ev(TK,'[data-at90=deg]');T.ol('orduma çalışsın',r is True,r);pg.wait_for_timeout(400);tem()
    T.ol('atölye işaretlendi',ev("()=>S.atolyeler[0].ordu")==1);m=ev("()=>S.asker.moral");n=ev("()=>S.atolyeler.length");ev("()=>{for(let i=0;i<3;i++)haftalik()}");T.ol('atölye kaybolmadı',ev("()=>S.atolyeler.length")==n)
    T.ol('asker giydi',ev("()=>S.at90.don")>=35,ev("()=>S.at90.don"));T.ol('güç arttı',ev("()=>orduGucHam()")>g*1.08,(g,ev("()=>orduGucHam()")));T.ol('moral arttı',ev("()=>S.asker.moral")>m+10);ev("()=>render()");pg.wait_for_timeout(300);tem();T.sh('sonra')
    T.ol('alet malzemesi eski hâl',ev("()=>kusMalz('mancinik').kereste")==12);ev("()=>{S.atolyeler[2].ordu=1}");T.ol('yağhane ucuzlatır',ev("()=>kusMalz('mancinik').kereste")==8)
    ev("()=>{S.para=0;haftalik()}");T.ol('parasız kalınca pazara döner',ev("()=>S.atolyeler.every(a=>!a.ordu)"))
