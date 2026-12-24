#!/usr/bin/env python3
"""Lordla konuşmada kapalı seçeneklerin nedeni, denizde esir kararı. Kullanım: salon.py [en boy]. Resimler /tmp/sl"""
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
    ac=lambda:(pg.locator('.m285g [data-t="sl79"]').click(),pg.wait_for_timeout(400));yz=lambda:pg.locator('#sl79 footer').inner_text()
    salon();ac();T.sh('katip');ol('namı yetmeyeni kâtip karşılıyor',pg.locator('#kt79').count()==1);pg.locator('#kt79 [data-k=git]').click()
    salon(950);ac();T.sh('salon');t=yz();ol('Şehrin hâli nedeni yazıyor','5 gün sonra' in t,t);s=T.sig('#sl79 footer button');ol('sığıyor',not s,s);pg.evaluate('__sl79.kapat()')
    salon(950,"S.kabulGun={}");ac();t=yz();ol('nam yetince açık','olmalısın' not in t and 'gün sonra' not in t,t);pg.locator('#sl79 footer button',has_text='dertleşelim').click();pg.wait_for_timeout(1500);T.sh('acik');ol('sohbet açılıyor',pg.locator('#sb63:not([hidden])').count()==1);pg.evaluate("__sb63.kapat()")
    # denizde esir kararı: şerit düğmelerin üstünde durmaz
    T.kur();pg.evaluate("()=>{(0,eval)('denizde=()=>true;yolXY=()=>({x:1,y:1})');S.itibar=320;S.mulk={};S.sahip={};S.mod='dunya';S.panel=null;S.son=null;S.aktif={tur:'yol',durdu:1,p:.5,from:'istanbul',to:'venedik',gun:9};}")
    r=pg.evaluate("()=>{const g=()=>!!document.getElementById('eg232d');render();const a=g();S.esirSecim={esir:4,kaynak:'Cezayirli korsan reisi'};render();return [a,g()];}");pg.wait_for_timeout(900);T.sh('esir')
    ol('şerit denizde var, esir kararında yok',r==[True,False] and pg.locator('#eg232d').count()==0,[r,pg.evaluate("['esirSecim','esir207','enc','duello','kusatma','konusma','sohbet','tanis','hanciKonus','hikayeKart','olay161','parsomen','dugun','ruya','olum','kov218','yeniSilah','savas','yerOlay','mola'].filter(k=>S[k])")])
    ALT="()=>{const n=document.getElementById('nav').getBoundingClientRect().top;return [...document.querySelectorAll('.hy-l button')].filter(b=>b.getBoundingClientRect().bottom>n+1).map(b=>b.innerText+' '+Math.round(b.getBoundingClientRect().bottom-n));}"
    r=pg.evaluate(ALT);ol('esir düğmeleri alt menünün üstünde',not r and pg.locator('.hy-l button').count()>=4,r)
    pg.set_viewport_size({'width':W,'height':H+180});pg.evaluate("render()");pg.wait_for_timeout(300);T.sh('esir_uzun');r=pg.evaluate(ALT);ol('uzun ekranda da',not r,r)
