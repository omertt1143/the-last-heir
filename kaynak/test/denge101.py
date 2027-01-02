#!/usr/bin/env python3
"""Düello dengesi (oyun_101_denge): kalabalık taraf düelloyu reddeder, azınlık kabul eder; ordusuz ret tek başına savaş açar. Resimler /tmp/denge101"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
os.environ['D3']='1'
from ortak70 import basla
W,H=(int(x) for x in (sys.argv[1:3] or (414,736)))
O="document.querySelector('#os100 iframe').contentWindow";F=O+".document.querySelector('#dk iframe').contentWindow"
YOL="(a)=>{S.huzur=S.konusma=S.sohbet=S.hikayeKart=null;S.dal=S.duello=S.son=S.savas=S.enc=S.esirSecim=S.esir207=null;S.can=100;S.para=1000;S.ordu=a.ordu?{acemi:a.ordu}:{};S.asker.sayi=a.ordu;S.beceri.dovus=400;S.donanim.sirt=null;S.kiliclar=[];S.oklar=0;S.mod='dunya';S.panel=null;S.ekran='oyun';S.rp229serbest=1;const c=Object.keys(CITIES);S.aktif={tur:'yol',from:S.sehir,to:c.find(x=>x!==S.sehir),gun:3,p:.3,gecen:0,durdu:true,prev:snap()};S.enc={tip:'haydut',ad:'Kara Yusuf',sayi:a.d,metin:'Yol kesildi. \"Harçlık bırakın!\"'};render();}"
VUR="()=>{const d="+F+".__d3.d;d.akil=()=>{};d.r.dur='topar';d.r.T=9999;d.r.t=0;d.r.blok=null;d.p.dur='kur';d.p.hat='sag';d.p.t=0;d.p.T=1;d.kalan=.5;}"
with basla('/tmp/denge101',W,H) as t:
    pg,ol,w=t.pg,t.ol,t.pg.wait_for_timeout
    pg.evaluate("localStorage.tlh_d3b=JSON.stringify({y:1,n:9,h:'orta'})")
    def bek(js,n=160,ms=250):
        for _ in range(n):
            try:
                if pg.evaluate(js):return True
            except Exception:pass
            w(ms)
        return False
    bas=lambda k:pg.evaluate("(k)=>document.querySelector('#canliSv [data-cse=\"'+k+'\"]').click()",k)
    reis=lambda:pg.evaluate("document.querySelector('[data-a=\"encSec\"][data-k=\"reis\"]').click()")
    # 1) ordu var, haydut az: kabul
    t.kur();pg.evaluate(YOL,dict(ordu=30,d=20));w(500);ol('az olan reis düelloya çıkar yazısı',pg.evaluate("!/kabul etmez/.test(document.querySelector('[data-k=\"reis\"]').innerText)"));reis();w(600);ol('kabul: düello',pg.evaluate("!!S.duello&&S.duello.tip==='reis'&&!S.savas"))
    # 2) ordu var, haydut çok: ret, meydan savaşı
    t.yukle();t.kur();pg.evaluate(YOL,dict(ordu=12,d=20));w(500);ol('ret önceden yazar',pg.evaluate("/kabul etmez/.test(document.querySelector('[data-k=\"reis\"]').innerText)"));t.sh('1yol');reis();w(900);ol('ret: meydan savaşı',pg.evaluate("!S.duello&&!!S.savas&&!S.savas.tek100&&/reddetti/.test(document.querySelector('#canliSv').innerText)"));t.sh('2ret')
    bas('kapat');w(300);ol('reddeden bir daha çağrılmaz',not pg.is_visible('#cs_duel'));bas('basla');w(500);ol('savaş başladı',pg.evaluate("__sv44.faz==='canli'&&!__os100.acik"))
    # 3) savaştan önce lordu çağırma
    def lord(o,d):
        t.yukle();t.kur();pg.evaluate("(a)=>{S.dal=S.duello=S.son=S.savas=S.enc=S.aktif=S.esirSecim=S.esir207=null;S.can=100;S.para=1000;S.ordu={acemi:a[0]};S.asker.sayi=a[0];S.asker.moral=80;S.rp229serbest=1;S.mod='dunya';S.panel=null;savasBaslat({ad:'Kont Albrecht · Habsburg ordusu',sayi:a[1]});render();}",[o,d]);w(900)
    lord(20,40);ol('lord çokken düğme söyler','kalabalık' in pg.inner_text('#cs_duel'));bas('duel');w(300);ol('lord reddeder',pg.evaluate("!S.duello&&/reddetti/.test(document.querySelector('#canliSv').innerText)"));t.sh('3lordret')
    lord(50,40);ol('lord azken kabul eder','kabul eder' in pg.inner_text('#cs_duel'));t.sh('4lord');bas('duel');w(700);ol('lordla düello',pg.evaluate("!!S.duello&&S.duello.r101===1&&S.duello.ad==='Kont Albrecht'"),pg.evaluate("S.duello&&S.duello.ad"));ol('lordun kılığı',pg.evaluate("__d3b.model(S.duello)")=='alm',pg.evaluate("__d3b.model(S.duello)"))
    pg.evaluate("()=>{duelloBitir(true);render();}");w(900);pg.evaluate("()=>{if(S.duello)duelloKapat();}");w(900);ol('kazanınca ordu dağılır',pg.evaluate("!S.duello&&S.savas&&S.savas.bitti&&S.savas.sonuc==='zafer'&&orduSay()===50"),pg.evaluate("[S.savas&&S.savas.sonuc,orduSay()]"));t.sh('5lordzafer')
    lord(50,40);bas('duel');w(600);pg.evaluate("()=>{S.duello.can=0;duelloBitir(false);render();}");w(700);pg.evaluate("()=>{if(S.duello)duelloKapat();}");w(1000);ol('kaybedince savaş sensiz',pg.evaluate("!S.duello&&S.savas&&!S.savas.bitti&&__sv44.faz==='konus'&&!__sv44.kom()&&S.asker.moral<80"));bas('basla');w(700);ol('saf düğmesi yok',not pg.is_visible('#cs_saf'));t.sh('6sensiz')
    # 4) tek başına 20 kişiye
    t.yukle();t.kur();pg.evaluate(YOL,dict(ordu=0,d=20));w(500);t.sh('7tekyol');ol('yazı: saflarına dal','Saflarına dal' in pg.inner_text('[data-k="reis"]'));reis();w(900);ol('tek başına savaş',pg.evaluate("!!S.savas&&S.savas.tek100===1&&!S.duello&&__sv44.sag().length===20"),pg.evaluate("[S.savas&&S.savas.tek100,__sv44.sag().length]"));t.sh('8tek');bas('tek')
    ol('doğrudan kılıç',bek(f"()=>{F}.__d3&&{F}.__d3.d&&{F}.__d3.kip==='dovus'",240));w(2600);t.sh('9kilic')
    ol('düğme meydana dön',pg.evaluate(f"{F}.document.querySelector('#ordu').textContent")=='Meydana dön');pg.evaluate(f"{F}.document.querySelector('#ordu').click()");w(500);ol('meydanda',pg.evaluate("!__os100.acik&&__sv44.faz==='canli'"));t.sh('10meydan');bas('saf');w(900);ol('geri dalındı',pg.evaluate("__os100.acik&&__os100.suren"))
    pg.evaluate("()=>{for(let i=0;i<18;i++)__sv44.oldur();}");w(1500);ol('18 düşünce savaş bitmez, kimse kaçmaz',pg.evaluate("__sv44.faz==='canli'&&__sv44.sag().length===2&&__os100.acik"),pg.evaluate("[__sv44.faz,__sv44.sag().length]"))
    for i in range(2):
        bek(f"()=>!{F}.__d3.sh.gel&&{F}.__d3.d&&!{F}.__d3.d.son&&{F}.__d3.kip==='dovus'");pg.evaluate(VUR);bek(f"()=>__sv44.sag().length==={1-i}",40)
    ol('hepsi düşünce zafer',bek("()=>S.savas&&S.savas.sonuc==='zafer'",60),pg.evaluate("[S.savas&&S.savas.sonuc,__sv44.sag().length]"));w(900);t.sh('11zafer');ol('para arttı',pg.evaluate('S.para>1000'))
    # 5) tek başına yenilgi ve çekilme
    t.yukle();t.kur();pg.evaluate(YOL,dict(ordu=0,d=20));w(400);reis();w(800);bas('tek');w(700);pg.evaluate("__os100.yenildi()");ol('yenilgi',bek("()=>S.savas&&S.savas.sonuc==='yenilgi'",60));r=pg.evaluate("[S.para,!!S.esir207,S.savas.kayit.join(' ')]");ol('ceza: kesenin yüzde 15i, esirlik yok',r[0]==850 and not r[1],r);w(700);t.sh('12yenilgi')
    t.yukle();t.kur();pg.evaluate(YOL,dict(ordu=0,d=20));w(400);reis();w(800);bas('cekilTamam');w(500);r=pg.evaluate("[S.para,S.savas&&S.savas.sonuc]");ol('çekilme',r==[920,'cekildi'],r)
    print('hata',t.hata[:5])
sys.exit(1 if t.sorun or t.hata else 0)
