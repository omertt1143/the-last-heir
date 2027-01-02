#!/usr/bin/env python3
"""Saflarda zorunlu kılıç ve yorgunluk. Resimler /tmp/saf_yorgun"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(x) for x in (sys.argv[1:3] or (414,736)))
O="document.querySelector('#os100 iframe').contentWindow";F=O+".document.querySelector('#dk iframe').contentWindow"
SAV="(a)=>{S.dal=S.duello=S.son=S.savas=null;S.can=100;S.ordu={acemi:a.ordu};S.asker.sayi=a.ordu;S.beceri.okculuk=300;S.beceri.dovus=400;S.donanim.sirt=a.ok?{t:'yay',q:60}:null;S.kiliclar=[];S.oklar=a.ok;S.mod='dunya';S.panel=null;S.ekran='oyun';savasBaslat({ad:'Haydutlar',sayi:a.d});render();}"
VUR="()=>{const d="+F+".__d3.d;d.akil=()=>{};d.r.dur='topar';d.r.T=9999;d.r.t=0;d.r.blok=null;d.p.dur='kur';d.p.hat='sag';d.p.t=0;d.p.T=1;d.kalan=.5;}"
DUR="()=>{const k=document.querySelector('#os100');return [!!k&&!k.hidden,__sv44.sag().length,__os100.suren,__sv44.faz]}"
with basla('/tmp/saf_yorgun',W,H) as t:
    pg,ol,w=t.pg,t.ol,t.pg.wait_for_timeout
    pg.evaluate("localStorage.tlh_d3b=JSON.stringify({y:1,n:9,h:'orta'})")
    def bek(js,n=120,ms=250):
        for _ in range(n):
            try:
                if pg.evaluate(js):return True
            except Exception:pass
            w(ms)
        return False
    def savas(**a):
        t.kur();pg.evaluate(SAV,a);w(1200);b=pg.locator('#canliSv [data-cse=\"kapat\"]')
        if b.count() and b.first.is_visible():b.first.click()
        pg.evaluate("()=>document.querySelector('#canliSv [data-cse=\"basla\"]').click()");w(700)
    SEC=f"!{O}.document.querySelector('#sec').hidden"
    def ok_ac(**a):
        savas(**a);pg.click('#cs_saf');ol('ok faslı açıldı',bek(f"()=>{O}.__os&&{O}.__os.O&&!{O}.document.querySelector('#ordu').hidden&&document.querySelector('#os100 .osy').hidden"))
    # 1) 100 ok varken iki düşman dibine girince kılıç zorunlu
    ok_ac(ordu=40,d=40,ok=100)
    ol('ilk düşman dibine girdi',bek(f"()=>{O}.__os.O.dip===1",200));ol('bir kişide kılıç zorunlu değil',pg.evaluate(f"!{O}.__os.O.zor"));t.sh('1uyari')
    ol('ikincide zorunlu',bek(f"()=>{O}.__os.O.zor===1",120));t.sh('2zorunlu')
    ol('seçim çıkmadan kılıç faslı',bek(f"()=>{F}.__d3&&{F}.__d3.d&&{F}.__d3.kip==='dovus'&&{O}.document.querySelector('#dy').hidden",200) and not pg.evaluate(SEC));ol('okları duruyor',pg.evaluate("S.oklar>=95"),pg.evaluate("S.oklar"));w(2500);t.sh('3kilic')
    # 2) yorgunluk: beceri 400 ~9 kişi
    def vur():
        bek(f"()=>!{F}.__d3.sh.gel&&{F}.__d3.d&&!{F}.__d3.d.son&&{F}.__d3.kip==='dovus'");n=pg.evaluate(f"{F}.__d3.devrilen");pg.evaluate(VUR);return bek(f"()=>{F}.__d3.devrilen==={n+1}",40)
    Y=f"{F}.__d3.d.yorgun";ol('başta yorgun değil',not pg.evaluate(Y));L=[]
    for i in range(12):
        if not vur():break
        bek(f"()=>{F}.__d3.d&&!{F}.__d3.d.son",20);L.append(round(pg.evaluate(Y) or 0,2))
        if i==9:t.sh('4yorgun')
    ol('devirdikçe yorulur',len(L)==12 and L[5]==0 and L[-1]>.3 and L==sorted(L),L)
    d3=[f for f in pg.frames if 'duello3b/' in f.url][-1];d3.evaluate("document.querySelector('#ordu').click()");w(9000);r=None
    if pg.is_visible('#cs_saf'):
        pg.click('#cs_saf');w(1500);vur();w(900);r=pg.evaluate(Y);ol('ordunun başında dinlendi',r<L[-1],[L[-1],r])
    else:ol('savaş dinlenirken bitti (denenmedi)',True)
    print('hata',t.hata[:5])
sys.exit(1 if t.sorun or t.hata else 0)
