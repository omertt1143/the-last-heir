#!/usr/bin/env python3
"""Ön saflar (oyun_100_onsaf): canlı savaştan saflara dalma, ok ve kılıç faslı, orduya dönüp kaldığı yerden sürme, haritadan eksilme, düşme. Resimler /tmp/onsaf100"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(x) for x in (sys.argv[1:3] or (414,736)))
O="document.querySelector('#os100 iframe').contentWindow";F=O+".document.querySelector('#dk iframe').contentWindow"
SAV="(a)=>{S.dal=S.duello=S.son=S.savas=null;S.can=100;S.ordu={acemi:a.ordu};S.asker.sayi=a.ordu;S.beceri.okculuk=300;S.beceri.dovus=400;S.donanim.sirt=a.ok?{t:'yay',q:60}:null;S.kiliclar=[];S.oklar=a.ok;S.mod='dunya';S.panel=null;S.ekran='oyun';savasBaslat({ad:'Haydutlar',sayi:a.d});render();}"
VUR="()=>{const d="+F+".__d3.d;d.akil=()=>{};d.r.dur='topar';d.r.T=9999;d.r.t=0;d.r.blok=null;d.p.dur='kur';d.p.hat='sag';d.p.t=0;d.p.T=1;d.kalan=.5;}"
DUR="()=>{const k=document.querySelector('#os100');return [!!k&&!k.hidden,__sv44.sag().length,__os100.suren,__sv44.faz]}"
with basla('/tmp/onsaf100',W,H) as t:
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
    # 1) oklu
    savas(ordu=40,d=40,ok=30);t.sh('1harita');ol('düğme savaşta görünür',pg.is_visible('#cs_saf'));ol('adı',pg.inner_text('#cs_saf')=='Saflara dal')
    n0=pg.evaluate("__sv44.sag().length");pg.click('#cs_saf');ol('ok faslı açıldı',bek(f"()=>{O}.__os&&{O}.__os.O&&!{O}.document.querySelector('#ordu').hidden&&document.querySelector('#os100 .osy').hidden"));w(4500);t.sh('2ok')
    o0=pg.evaluate('S.oklar');fr=[f for f in pg.frames if 'onsaf/' in f.url][0]
    pg.mouse.move(W/2,H*.62);pg.mouse.down();w(1300);pg.mouse.up();w(600);ol('atılan ok eksilir',pg.evaluate('S.oklar')==o0-1,[o0,pg.evaluate('S.oklar')])
    a=pg.evaluate("__sv44.sag().length");pg.evaluate(f"()=>{{__os100.dustu()}}");b=pg.evaluate("__sv44.sag().length");ol('düşen haritadan eksilir',b==a-1,[a,b])
    tt=pg.evaluate(f"{O}.__os.O.t");fr.click('#ordu');w(500);ol('orduya dönüldü',pg.evaluate(DUR)[0]==False);ol('düğme dönüşü söyler',pg.inner_text('#cs_saf')=='Saflara dön');t.sh('3harita');w(1200)
    t2=pg.evaluate(f"{O}.__os.O.t");ol('ok faslı bekledi',abs(t2-tt)<.6,[tt,t2]);pg.click('#cs_saf');w(900);ol('kaldığı yerden',pg.evaluate(DUR)[0] and pg.evaluate(f"{O}.__os.O.t")>=t2)
    # okları bitir, dal
    pg.evaluate(f"()=>{{const q={O}.__os.O;q.ok=0;q.can=70}}");ol('okun bitti seçimi',bek(f"()=>!{O}.document.querySelector('#sec').hidden"));w(300);t.sh('4secim');fr.click('#cdal')
    ol('kılıç faslı açıldı',bek(f"()=>{F}.__d3&&{F}.__d3.d&&{F}.__d3.kip==='dovus'&&{O}.document.querySelector('#dy').hidden",200));w(2500);t.sh('5kilic')
    r=pg.evaluate(f"[{F}.__d3.d.can,__sv44.sag().length,{F}.document.querySelector('#rad').textContent]");ol('can taşındı',r[0]<=70,r)
    a=pg.evaluate("__sv44.sag().length");pg.evaluate(VUR);w(2200);b=pg.evaluate("__sv44.sag().length");ol('kılıçla düşen haritadan eksilir',b<a,[a,b]);t.sh('6siradaki')
    d3=[f for f in pg.frames if 'duello3b/' in f.url][-1];bek(f"()=>!{F}.__d3.sh.gel&&!{F}.__d3.d.son");ad=pg.evaluate(f"{F}.document.querySelector('#rad').firstChild.textContent");kal=pg.evaluate(f"{F}.__d3.d.gerek");ol('düğme açıkta',d3.evaluate("()=>{const b=document.querySelector('#ordu'),r=b.getBoundingClientRect();return r.height>=40&&r.right<=innerWidth&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===b}"));d3.evaluate("document.querySelector('#ordu').click()");w(500);ol('dövüşten orduya',pg.evaluate(DUR)[0]==False);t.sh('7harita')
    z1=pg.evaluate(f"{F}.__d3.d.z");w(1500);ol('dövüş bekliyor',pg.evaluate(f"{F}.__d3.d.z")==z1);ol('emir verilebiliyor',pg.is_enabled('#canliSv [data-cse=\"hucum\"]'))
    if pg.is_visible('#cs_saf'):
        pg.click('#cs_saf');w(1500);r=pg.evaluate(f"[{F}.__d3.kip,{F}.document.querySelector('#rad').firstChild.textContent,{F}.__d3.d.z]");ol('aynı rakiple sürüyor',r[0]=='dovus' and r[1]==ad and r[2]>z1,[r,ad,z1]);t.sh('8donus')
        # hepsi biterse savaş kazanılır
        pg.evaluate("()=>{const n=__sv44.sag().length;for(let i=0;i<n-1;i++)__sv44.oldur();}");pg.evaluate(VUR);ol('son adam da düşünce harita döner',bek(DUR.replace('return [!!k&&!k.hidden','return !(!!k&&!k.hidden)||![!!k&&!k.hidden'),60));ol('savaş sonuçlandı',bek("()=>!document.querySelector('#canliSv')",60),pg.evaluate("S.savas&&S.savas.faz"));w(500);t.sh('9sonuc');ol('zafer',pg.evaluate("!!(S.savas&&S.savas.sonuc==='zafer')||/zafer/i.test(document.body.innerText)"))
    # 2) oksuz: doğrudan kılıç, sonra düşme
    t.yukle();savas(ordu=40,d=30,ok=0);pg.click('#cs_saf');ol('oksuz doğrudan kılıç',bek(f"()=>{F}.__d3&&{F}.__d3.d&&{F}.__d3.kip==='dovus'",200));ol('ok ekranı hiç çıkmadı',pg.evaluate(f"{O}.document.querySelector('#alt').hidden"));w(2600)
    pg.evaluate("()=>{const d="+F+".__d3.d;d.can=1;d.p.dur='topar';d.p.t=0;d.p.T=3000;d.r.dur='kur';d.r.hat='sol';d.r.t=0;d.r.T=1;}");w(3800);r=pg.evaluate(DUR);ol('düşünce haritaya döner',r[0]==False and r[3]=='canli',r);ol('komutan düştü, düğme gitti',not pg.is_visible('#cs_saf'));t.sh('10dustu')
    print('hata',t.hata[:5])
sys.exit(1 if t.sorun or t.hata else 0)
