#!/usr/bin/env python3
"""Kaybolan özellik taraması: oyuncu gibi yalnız GÖRÜNEN düğmelere basarak gezer; oyunun ürettiği ama hiçbir menüden varılamayan bölümleri yazar. Kullanım: erisim.py"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
ISTE=os.environ.get('SEHIR','istanbul,bursa,venedik,kahire').split(',')
HZ="(c)=>{document.querySelectorAll('#sd203,#sb63,#sonkart,#kt79,#zd61').forEach(e=>{if(e.id==='sb63')e.hidden=true;else e.remove();});S.sehir=c;S.hikayeKart=null;S.huk152={son:{},gor:new Proxy({},{get:()=>1,set:()=>true}),gdm:{}};S.ev2={c,sv:1,oda:2,harem:false};S.mod='sehir';S.panel=null;S.son=null;S.konusma=null;S.olay161=null;S.aktif=null;S.itibar=3000;S.para=90000;UI.sekme='harita';UI.semt=null;UI.sh200d=false;UI.m285={};UI.m286={};UI.hanSek=null;UI.lordSek=null;UI.arenaAna284=null;UI.ak201=null;render();}"
# görünen düğmeler: seçicisi ve yazısı
GOR="()=>[...document.querySelectorAll('#app .win button,#app .win [data-b]')].filter(b=>{const r=b.getBoundingClientRect(),s=getComputedStyle(b);return r.width>4&&r.height>4&&s.visibility!=='hidden'&&!b.disabled;}).map(b=>[[...b.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name+'='+a.value).join('|'),b.innerText.replace(/\\s+/g,' ').slice(0,40)])"
HAM="()=>[...document.querySelectorAll('.sehirtiles [data-b]')].map(b=>[b.dataset.b,((b.querySelector('b,strong')||b).textContent||'').trim().slice(0,30)])"
with basla('/tmp/aud') as T:
    pg=T.pg;T.kur();top={};var=set();gorulen=[]
    for c in ISTE:
        pg.evaluate(HZ,c);pg.wait_for_timeout(900);T.sh(c)
        for b,ad in pg.evaluate(HAM):top[b]=ad
        for m in pg.evaluate("(c)=>{try{return mekanlar(c).map(m=>['m_'+m.tur,m.ad||m.tur]);}catch(e){return [];}}",c):top.setdefault(m[0],m[1])
        gor=pg.evaluate(GOR);kapi=[x[0] for x in gor];
        for k in kapi:
            for p in k.split('|'):
                if p.startswith('data-b='):var.add(p[7:])
        # bir ve iki kat aşağı
        for ana in [x for x in kapi if 'data-b=' in x]:
            pg.evaluate(HZ,c);pg.wait_for_timeout(120)
            yer=ana.split('data-b=')[-1].split('|')[0]
            try:pg.evaluate("(s)=>document.querySelector('#app .win .sh200 [data-b='+s+']').click()",yer);pg.wait_for_timeout(400);T.sh(c+"_"+ana.split("data-b=")[-1].split("|")[0])
            except Exception as e:T.ol('açılıyor '+c+' '+yer,False,str(e)[:120]);continue
            for k,_ in pg.evaluate(GOR):
                gorulen.append((ana.split('data-b=')[-1].split('|')[0],_))
                for p in k.split('|'):
                    if p.startswith('data-b='):var.add(p[7:])
    print('görünenler',sorted(set(gorulen)))
    yok={k:v for k,v in top.items() if k not in var}
    print('oyunda var',len(top),'varılan',sorted(var));T.ol('menüden varılamayan yapı yok',not yok,yok)
