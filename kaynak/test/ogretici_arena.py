#!/usr/bin/env python3
"""Rehber parmağı arenada derin resmin yazısını değil asıl düğmeyi gösterir; basınca bölüm açılır (kervan ve kılıç yolu). Kullanım: ogretici_arena.py"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
with basla('/tmp/ogretici_arena',414,736) as T:
    pg=T.pg
    for yol,adim,bolum in (('kervan',1,'asker'),('kilic',0,'dovus')):
        T.kur();pg.evaluate("""([y,a])=>{Object.assign(S,{gun:1,itibar:0,para:380,ordu:{},sehir:'edirne',gorevler:[],hizmet:null,uf84:null,rp229z:1,rp229serbest:0,rp229off:0,aktif:null,poz218:null,mod:'sehir',panel:'arena'});orduSay();__yl199.baslat(y,true);S.yol199.adim=a;S.tanit=new Proxy({},{get:()=>1,has:()=>true});UI.arenaAna284=true;render();}""",[yol,adim])
        for i in range(25):
            pg.wait_for_timeout(300)
            d=pg.evaluate("()=>{if(UI.arenaAna284===false)return 'ac';S.hikayeKart=null;const o=document.getElementById('rp229');if(!o||o.style.display==='none')return null;const h=o.querySelector('.h').getBoundingClientRect();return [h.left+h.width/2,h.top+h.height/2]}")
            if d=='ac':break
            if d:pg.mouse.click(*d)
        T.ol(yol+': parmak '+bolum+' bölümünü açar',d=='ac' and pg.evaluate("UI.arenaSek")==bolum,[d,pg.evaluate("UI.arenaSek")]);T.sh(yol)
