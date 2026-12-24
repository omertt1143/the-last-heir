#!/usr/bin/env python3
"""Çanta: silah ve zırh resimleri, ad, kalite, yük yazısı, sığma. Kullanım: canta.py [en boy]. Resimler /tmp/cn"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SG="()=>{const n=document.getElementById('nav').getBoundingClientRect().top;return [...document.querySelectorAll('#app .win button')].filter(b=>b.offsetHeight&&b.getBoundingClientRect().bottom>n+1).length;}"
with basla('/tmp/cn',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur()
    pg.evaluate("()=>{S.mulk={};S.sahip={};S.krl=null;S.sr210son=1e9;S.panel=null;render();}");pg.wait_for_timeout(1300)
    for x in pg.get_by_text('Anladım',exact=True).all():
        if x.is_visible():x.click();pg.wait_for_timeout(500)
    pg.evaluate("""()=>{const w=(t,q)=>({t,q,m:'demir'});S.kiliclar=[w('yay',30),w('kilic',45),w('balta',44),w('balta',37),w('kilic',46),w('gurz',38),w('yay',41),w('mizrak',30),w('pala',30),w('balta',52),w('elbalta',30),w('ikielli',55),w('yatagan',40),w('kargi',42),w('sopa',20)];S.canta=['levhagogus','zincir','deribas','migfer','kecekulah','halkazirh','yuvkal'];S.stok={};S.mulk={};S.sahip={};S.krl=null;UI.sekme='envanter';UI.envSec=null;UI.envSlot=null;render();}""");pg.wait_for_timeout(1200);T.sh('env')
    b=pg.get_by_role('button',name='Çanta');
    if b.count():b.first.click();pg.wait_for_timeout(600)
    T.sh('canta');n=pg.locator('.g76 .kutu:not(.bos)').count();ol('eşyalar',n==22,n);ol('resimli',pg.locator('.g76 .u76').count()>=18,pg.locator('.g76 .u76').count());t=pg.locator('.y76').inner_text();ol('yük yazıyor','22 eşya' in t and '/' in t,t);r=pg.evaluate(SG);ol('sığıyor',r==0,r)
    pg.locator('.g76 .kutu').nth(1).click();pg.wait_for_timeout(700);T.sh('detay');ol('ayrıntı açıldı, büyük resimli',pg.locator('#ed76 .edetay>.u76:visible').count()==1 and pg.locator('.edetay').count()==1);b0=pg.locator('#ed76 .ebt').bounding_box();ol('düğmeler ekranda',b0['y']+b0['height']<H-60,b0);pg.locator('#ed76 [data-ed76]').click();pg.wait_for_timeout(300);ol('kapandı',pg.locator('#ed76').count()==0);pg.locator('.g76 .kutu').nth(1).click();pg.wait_for_timeout(400);pg.locator('#ed76 [data-a="envGiy"]').click();pg.wait_for_timeout(600);ol('kuşandı',pg.evaluate("S.donanim.silah.t")=='kilic' and pg.locator('#ed76').count()==0);T.sh('giyili');r=pg.evaluate(SG);ol('ayrıntı sığıyor',r==0,r)
    pg.evaluate("()=>{UI.envSec=null;S.stok={bugday:12,sarap:2,ipek:3,demir:8,binek:2,peynir:5,kahve:1};S.kiliclar.length=5;S.canta.length=3;render();}");pg.wait_for_timeout(500);b=pg.get_by_role('button',name='Çanta')
    if b.count():b.first.click();pg.wait_for_timeout(500)
    T.sh('mal')
