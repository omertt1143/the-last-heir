#!/usr/bin/env python3
"""Ordu ekranında asker terfisi: eksik yazısı, hazır sayısı, gerçekten yükselme. Kullanım: terfi.py [en boy]. Resimler /tmp/tt"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
with basla('/tmp/tt',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur()
    def kur(tec,para=1374):
        pg.evaluate("""([x,p])=>{document.querySelectorAll('#o173ov').forEach(e=>e.remove());S.hikayeKart=null;S.konusma=null;S.ordu={};S.para=p;askerEkle('acemi',13);askerEkle('okcu',1);askerEkle('sekban',4);S.tecrube={acemi:x,okcu:7,sekban:33};S.talimGun=null;S.panel=null;S.mod='sehir';UI.sekme='ordu';render();}""",[tec,para]);pg.wait_for_timeout(600)
        for b in pg.get_by_text('Anladım',exact=True).all():
            if b.is_visible():b.click();pg.wait_for_timeout(300);pg.evaluate("()=>{UI.sekme='ordu';render();}");pg.wait_for_timeout(400)
    def ac():pg.locator('[data-o173="terfi"][data-t="acemi"]').click();pg.wait_for_timeout(300)
    kur(5);T.sh('ordu5');t=pg.locator('.o173u').inner_text();ol('eksik tecrübe satırda','tec. 5/20' in t,t);ol('hazır değilken sönük',pg.locator('.o173tf.on').count()==0)
    ac();T.sh('pen5');t=pg.locator('#o173ov').inner_text();ol('pencere eksiği söylüyor','Eksik: 15 tecrübe' in t and 'Arenada talim' in t and '+52' in t,t);s=T.sig('#o173ov button');ol('sığıyor',not s,s)
    pg.locator('[data-o173="talim"]').click();pg.wait_for_timeout(1500);ol('arenaya gitti',pg.evaluate("S.panel")=='arena');T.sh('arena')
    kur(107);T.sh('ordu57');ol('hazır sayısı',pg.locator('.o173tn').first.inner_text()=='5',pg.locator('.o173u').inner_text());ac();T.sh('pen57')
    pg.locator('#o173ov [data-u="yeniceri"]').click();pg.wait_for_timeout(700);r=pg.evaluate("[S.ordu.acemi,S.ordu.yeniceri,S.tecrube.acemi,S.para]");ol('5 acemi yeniçeri oldu',r==[8,5,7,1174],r)
    kur(107,3);ac();t=pg.locator('#o173ov').inner_text();ol('akçe eksiği',"37 akçe" in t and 'Eksik' in t,t)
