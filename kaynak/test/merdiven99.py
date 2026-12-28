#!/usr/bin/env python3
"""Kılıç yolunun merdiveni: er > çavuş > sancaktar > paralı kaptan > tımar > zeamet (oyun_84 merdiven, oyun_99_er ayril/taban). Kullanım: merdiven99.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,664)
EN=os.environ.get('DIL')=='en'
with basla('/tmp/merdiven99_%d'%W,W,H) as T:
    js=lambda k:T.pg.evaluate("()=>{"+k+"}")
    T.kur();js("Object.assign(S,{rp229z:0,sehir:'bursa',aktif:null,poz218:null,para:5000,can:100,sahip:{},mulk:{},hizmet:null,vs227:null,er99:null,gorevler:[],lordIliski:{},ordu:{},itibar:0,uf84:{k:'kilic',i:0},yol199:null});delete S.er99r;orduSay();__uf84.sec('kilic')")
    m=lambda:js("const x=__uf84.satir();return x?x.m+' | '+x.ip:''")
    def ol(ad,par):
        x=m();T.ol(ad,par in x and 'undefined' not in x and 'NaN' not in x,x)
    ol('ilk basamak er yazılmak','ordusuna er yazıl')
    js("S.ordu={azap:12};orduSay();S.itibar=0");T.ol('10 askerli ama namsız: eski hedef sürer',js("return nam()>0")or 'Dövüş' in m() or 'lordla' in m(),m())
    js("S.itibar=NAM[1].i||NAM[1].itibar||100");ol('er olmak istemeyen kaptanlıktan başlar','Kılıcını bir beye kirala')
    js("S.ordu={};orduSay();__er99.yazil('bursa')");ol('erin hedefi çavuşluk','Çavuş ol')
    js("__er99.puan(90)");ol('sonra sancaktarlık','Sancaktar ol')
    js("__er99.puan(200)");ol('sancaktar tımar ister','tımar iste')
    js("document.querySelectorAll('#sonkart,#o99').forEach(e=>e.remove());S.sehir='bursa';S.aktif=null;S.poz218=null;S.er99.hd.to='izmir';__pn99.kapat();__er99.ac('bursa')");T.pg.wait_for_timeout(1500)
    T.ol('ayrılınca ne olacağı yazıyor',EN or js("return /10 silah arkadaşın/.test(document.querySelector('#pn99').textContent)"));T.sh('er')
    r=js("const k=document.querySelector('#pn99 .k'),q=k.getBoundingClientRect();return [q.top>=0&&q.bottom<=innerHeight+1&&k.scrollHeight<=k.clientHeight+2,q.top,q.bottom,k.scrollHeight,k.clientHeight]");T.ol('ekran sığıyor',r[0],r);js("__pn99.kapat()")
    T.ol('istifada 10 arkadaş gelir',js("S.er99.g=S.gun-40;return __er99.cik('istifa')==='ok'&&orduSay()===10&&S.er99r===4"),js("return JSON.stringify([S.ordu,S.er99r])"))
    ol('şimdi kaptanlık','Kılıcını bir beye kirala')
    T.ol('ücret 18 tabandan başlar',js("return hizmetAl('parali')&&__er99.taban()===18"));ol('kaptan tımar ister','tımar iste')
    T.ol('günlük gerçekten 26 birikir',js("const u=orduUcret;S.hizmetKesir=0;const a=S.para;gunIsle();return S.para-a")>=26-12,'')
    js("S.hizmet.tur='timar'");ol('tımarlı zeamet ister','zeamete çevir')
    js("S.hizmet.tur='zeamet'");T.ol('zeametten sonra asıl yol','ordu' not in m().lower() and 'zeamet' not in m(),m())
    js("S.hizmet=null;S.ordu={};orduSay();__er99.yazil('bursa');__er99.puan(90);__er99.cik('firar')");T.ol('firari arkadaşını ve rütbesini yitirir',js("return S.er99r==null&&orduSay()===0&&__er99.taban()===6"))
    js("S.lordIliski={};__er99.yazil('bursa');__er99.puan(90);S.hizmet={tur:'timar',lord:'bursa',bas:S.gun,koy:'x'};__er99.gun()");T.ol('vasal olunca 3 arkadaş gelir',js("return !S.er99&&orduSay()===3"))
    js("S.hizmet=null;S.er99=null;delete S.er99r;S.ordu={};orduSay();S.uf84.od=null;__uf84.odunc('bursa',20,null);__er99.yazil('bursa');__er99.puan(250);S.er99.g=S.gun-40;__er99.cik('istifa')")
    T.ol('ödünç asker dönünce arkadaşlar kalır',js("const t=S.uf84.od.t;S.ordu[t]-=15;orduSay();const r=__uf84.iade();return r.sag===5&&orduSay()===10"),js("return JSON.stringify([S.ordu,S.uf84.odSon])"))
    js("S.ordu={};orduSay();S.zn67={};S.er99=null;delete S.er99r;__uf84.sec('kilic');S.uf84.i=0;S.uf84.b={dovus:20,ticaret:20,sp:18};S.beceri.dovus=30;__er99.yazil('bursa');__uf84.kontrol()")
    T.ol('ordudayken yol görevi araya girmez',js("return S.uf84.i===0&&!S.zn67.ufcagri"));js("S.er99.g=S.gun-40;__er99.cik('istifa');__uf84.kontrol()");T.ol('ayrılınca yol görevi gelir',js("return S.uf84.i>0&&!!S.zn67.ufcagri"),js("return JSON.stringify([S.uf84,S.zn67])"))
    js("S.hizmet=null;S.er99=null;delete S.er99r;S.ordu={};orduSay();__uf84.sec('kervan')");T.ol('öteki yollar değişmedi','Ticaret' in m(),m())
    js("__uf84.sec('kilic');S.panel=null;UI.sekme='gorev';render()");T.pg.wait_for_timeout(500)
