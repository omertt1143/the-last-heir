#!/usr/bin/env python3
"""Şehirdeki Ticaret kapısı: içindeki dükkânlar, geri dönüş, öğretici parmağı. Kullanım: ticaret.py [en boy]. Resimler /tmp/tc"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SG="()=>{const n=document.getElementById('nav').getBoundingClientRect().top;return [...document.querySelectorAll('#app .win button')].filter(b=>b.offsetHeight&&b.getBoundingClientRect().bottom>n+1).map(b=>b.innerText.slice(0,30)+Math.round(b.getBoundingClientRect().bottom-n));}"
with basla('/tmp/tc',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur()
    pg.evaluate("()=>{S.para=3949;S.mulk={};S.sahip={};S.krl=null;S.ev2=null;S.sehir='istanbul';S.mod='sehir';S.sr210son=1e9;S.panel=null;render();}");pg.wait_for_timeout(1500)
    for b in pg.get_by_text('Anladım',exact=True).all():
        if b.is_visible():b.click();pg.wait_for_timeout(500)
    P=lambda:pg.evaluate("S.panel")
    def tem():pg.evaluate("document.querySelectorAll('#dv67,#bl208,#nr225,#sonkart').forEach(e=>e.remove())")
    T.sh('sehir');ol('şehirde Ticaret var, Pazar yok',pg.locator('.sh200 [data-b="ticaret"]').count()==1 and pg.locator('.sh200 [data-b="pazar"]').count()==0,pg.locator('.sh200').inner_text())
    pg.locator('.sh200 [data-b="ticaret"]').click();pg.wait_for_timeout(1500);tem();T.sh('ticaret');ol('Ticaret açıldı',P()=='ticaret');r=pg.evaluate(SG);ol('sığıyor',not r,r)
    for k in ('pazar','demirci','atolye','tuccar'):
        tem();pg.locator(f'.tic61 [data-b="{k}"]').click();pg.wait_for_timeout(1500);tem();T.sh(k);a=P();r=pg.evaluate(SG);pg.locator('#app .win h3 .geri').click();pg.wait_for_timeout(1200);ol(f'{k}: giriş ve geri',a==k and P()=='ticaret' and not r,[a,P(),r])
    for k,sec in (('yay','[data-pz51=""]'),('usta','[data-us71=""]')):
        tem();pg.locator(f'[data-tic61="{k}"]').click();pg.wait_for_timeout(900);T.sh(k);t=pg.locator('#app .win .m285b').first.inner_text();pg.locator('#app .win .m285b'+sec).click();pg.wait_for_timeout(700);ol(k+' ve geri',P()=='ticaret' and 'Ticaret' in t,[t,P()])
    tem();pg.locator('.tic61 [data-b="pazar"]').click();pg.wait_for_timeout(1200);pg.locator('[data-pz51="yemek"]').click();pg.wait_for_timeout(400);tem();n=pg.evaluate("S.para");pg.locator('.p5s .al').click();pg.wait_for_timeout(400);ol('pazardan alışveriş',pg.evaluate("S.para")<n)
    pg.locator('#app .win h3 .geri').click();pg.wait_for_timeout(700);pg.locator('#app .win h3 .geri').click();pg.wait_for_timeout(900);ol('Ticaretten şehre',P() is None)
    pg.evaluate("()=>{S.panel='pazar';render();}");pg.wait_for_timeout(500);pg.locator('#app .win h3 .geri').click();pg.wait_for_timeout(500);ol('görevden gelince şehre döner',P() is None)
