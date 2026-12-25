#!/usr/bin/env python3
"""Esirler (oyun_88): sınır, satış, bağış, tarla, kaçış, komutan. Kullanım: esir88.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,726)
TK="(s)=>{const b=[...document.querySelectorAll(s)].find(b=>b.getBoundingClientRect().width>4&&!b.disabled);if(!b)return false;const r=b.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0)return 'ekran dışı';b.click();return true}"
SEC="(t)=>{const b=[...document.querySelectorAll('.tam68 button')].find(b=>b.textContent.includes(t));if(!b)return 'yok: '+(S.olay161?S.olay161.sec.map(s=>s[0]).join('|'):'sahne yok');if(b.disabled)return 'kapalı';b.click();return ''}"
with basla('/tmp/esir88',W,H) as T:
    pg=T.pg;ev=pg.evaluate
    def tik(s,ad):
        r=ev(TK,s);T.ol(ad,r is True,r);pg.wait_for_timeout(400)
    def sec(t):
        r=ev(SEC,t);T.ol('seçim: '+t,r=='',r);pg.wait_for_timeout(350)
    def tem():
        for _ in range(3):ev("()=>{['son','hikayeKart','parsomen','ruya','dv67','olay161','konusma'].forEach(k=>S[k]=null);S.ol161=S.ol161||{son:{}};S.ol161.gun=S.gun+400;document.querySelectorAll('#sonkart').forEach(e=>e.remove());render();const h=document.querySelector('[data-sr=hayir]');if(h)h.click()}");pg.wait_for_timeout(150)
    def esir(n):ev("(n)=>{S.es88.n=0;S.es88.g=null;S.es88.kk=0;__es88.al(n)}",n)
    T.kur();ev("()=>{S.rp229z=0;S.uf84={k:'sokak',i:4,b:{}};S.para=5000;S.gorevler=[];S.es88=null;S.gun=100;delete (S.mulk||{}).bursa;S.sahip=S.sahip||{};S.sahip.bursa='osm';S.sehir='bursa';S.ordu={azap:100};orduSay();S.itibar=0;S.emlak=[{id:'t1',tur:'ciftlik',sehir:'bursa',lvl:1,urun:'bugday',depo:{},top:0,ekildi:true}];S.mod='sehir';S.panel=null;S.savas=null;S.esirSecim={esir:60,kaynak:'Eşkıya Yusuf'};render()}");pg.wait_for_timeout(1200);T.sh('karar')
    T.ol('sınır asker ve namla',ev("()=>[__es88.sinir(),(S.ordu.azap=200,orduSay(),__es88.sinir()),(S.itibar=9000,__es88.sinir())]")[0]<ev("()=>__es88.sinir()"),ev("()=>__es88.sinir()"));ev("()=>{S.itibar=0;S.ordu.azap=100;orduSay();render()}");L=ev("()=>__es88.sinir()")
    tik('[data-a=esir][data-k=yanina]','yanına al');T.ol('sınır kadar alındı',ev("()=>S.es88.n")==L,(ev("()=>S.es88.n"),L));tem()
    ev("()=>{UI.sekme='ordu';render()}");pg.wait_for_timeout(400);T.sh('ordu');tik('[data-es88=ac]','Ordu sayfasından aç');T.sh('pencere');T.ol('pencere sığar',ev("()=>document.querySelector('#es88 .k').getBoundingClientRect().top>=0"))
    p=ev("()=>S.para");tik('[data-es88=sat]','handa sat');T.ol('para geldi',ev("()=>S.para")>p and ev("()=>S.es88.n")==0);T.sh('sattı')
    esir(20);i0=ev("()=>S.lordIliski.bursa||0");ev("()=>__es88.ac()");tik('[data-es88=bagis]','zindana bağışla');T.ol('beyle ilişki arttı',ev("()=>S.lordIliski.bursa")>i0)
    esir(20);ev("()=>__es88.ac()");T.ol('hemen yeniden bağışlanmaz',ev("()=>document.querySelector('[data-es88=bagis]').disabled"));tik('[data-es88="is:t1"]','tarlaya ver');T.ol('tarlada çalışıyor',ev("()=>S.es88.is.t1")==20);p=ev("()=>{S.gun=105;return S.para}");ev("()=>{S.gun=105;__es88.gun();S.para0=0}")
    p=ev("()=>{while(S.gun%7)S.gun++;const q=S.para;__es88.gun();return S.para-q}");T.ol('haftalık kazanç',110<=p<=120,p)
    esir(20);ev("()=>__es88.ac()");k=ev("()=>S.stok.kereste||0");tik('[data-es88=kes]','odun kestir');T.ol('kereste geldi',ev("()=>S.stok.kereste")==k+20)
    r=ev("()=>{S.es88.n=20;S.es88.g=S.gun;S.es88.kk=0;const o=[];for(let i=0;i<30;i++){const y=__es88.yarin(),n=S.es88.n;S.gun++;__es88.gun();o.push([n,y,n-S.es88.n]);}return o}")
    T.ol('uzun tutunca eksilir',r[-1][0]<8,r[-1]);T.ol('ilk günler az kaçar',r[4][0]>=18,r[4])
    # komutan
    tem()
    ev("()=>{S.es88.n=0;S.es88.km=[];S.es88.kg=null;const c=Object.keys(CITIES).find(c=>sahipOf(c)==='ven');S.savas={dusman:{ad:KUL_AD.ven+' ordusu',sayi:0},ilk:120,biz:100,kayit:[],kayip:0};try{savasBitir('zafer')}catch(e){window._h=String(e)}S.savas=null;S.esirSecim=null}")
    T.ol('komutan yakalandı',ev("()=>S.es88.km.length")==1,ev("()=>window._h"));tem()
    ev("()=>{UI.sekme='ordu';render();__es88.ac()}");pg.wait_for_timeout(300);T.sh('komutan');tik('[data-es88^="ko:"]','komutanla konuş');pg.wait_for_timeout(500);T.sh('sahne');T.ol('sahne sığar',not T.sig(),T.sig());sec('Bir şeye ihtiyacın');T.ol('saygı arttı',ev("()=>S.es88.km[0].gon")==10);tem()
    ev("()=>__es88.konus(S.es88.km[0].id)");pg.wait_for_timeout(400);sec('Benim sancağımda');T.ol('hemen katılmaz',ev("()=>S.es88.km.length")==1);tem()
    ev("()=>{S.beceri.hitabet=150;S.es88.km[0].gon=40;S.gun+=20;S.yoldas=[];__es88.konus(S.es88.km[0].id)}");pg.wait_for_timeout(400);sec('Benim sancağımda');T.ol('sancağına geçti',ev("()=>S.es88.km.length===0&&S.yoldas.length===1"));tem()
    ev("()=>{S.es88.km=[{id:'k1',ad:'Marco',kul:'ven',c:'venedik',g:S.gun,gon:0,sg:-9}];__es88.konus('k1')}");pg.wait_for_timeout(400);sec('Beyine haber');T.sh('pazarlik');p=ev("()=>S.para");sec('akçe fidye');T.ol('fidye geldi',ev("()=>S.para")>=p+400);tem()
    ev("()=>{S.es88.km=[{id:'k2',ad:'Marco',kul:'ven',c:'venedik',g:S.gun-46,gon:0,sg:-9}];__es88.gun()}");T.ol('çok tutulan komutan kaçar',ev("()=>S.es88.km.length")==0)
