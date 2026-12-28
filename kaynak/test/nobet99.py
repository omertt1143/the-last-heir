#!/usr/bin/env python3
"""Nöbet olayları (oyun_99_nobet): sekiz olay, sonuçlar, geri dönenler, gecelerin geçmesi. Kullanım: nobet99.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,664)
EN=os.environ.get('DIL')=='en'
with basla('/tmp/nobet99_%d'%W,W,H) as T:
    pg=T.pg;js=lambda k:pg.evaluate("()=>{"+k+"}");bek=pg.wait_for_timeout
    TEM="S.konusma=S.olay161=S.dv67=S.son=S.hikayeKart=S.dal=S.duello=S.savas=S.enc=S.tanis=S.esir207=null;S.tanit=new Proxy({},{get:()=>1,has:()=>true});document.querySelectorAll('#al99,#sonkart,#o99').forEach(e=>e.remove());"
    def bas(sira=None):
        T.kur();js(TEM+"Object.assign(S,{rp229z:0,sehir:'bursa',aktif:null,poz218:null,para:5000,can:100,enerji:100,sahip:{},mulk:{},devlet:null,hizmet:null,vs227:null,er99:null,nb99:null,gorevler:[],lordIliski:{},ordu:{},yoldas:[],zn67:{},yol199:null,halkSev:50,mod:'sehir',panel:null});S.yeralti={heat:0,lider:{},cete:{}};S.ol161={son:{},gun:S.gun+4000};orduSay();__er99.yazil('bursa');Object.assign(S.er99.hd,{t:'nobet',to:'bursa',var:0,son:S.gun+30});UI.sekme='harita';__pn99.kapat();")
        if sira is not None:js("__nb99.NO.forEach((q,i)=>{if(i<%d)__nb99.D().kn[q.id]=1})"%sira)
    n=js("return __nb99.NO.length");T.ol('sekiz olay',n==8,n)
    for i in range(n):
        bas(i);r=js("const g=S.gun;const x=__nb99.tut();render();return [x,S.olay161&&S.olay161.id,S.gun-g]");ad=js("return __nb99.NO[%d].id"%i);T.ol(ad+' iki gece sonra çıkıyor',r==['olay','nb99_'+ad,2],r);bek(500);t=T.sig();T.ol(ad+' sığıyor',not t,t);T.sh('n%d'%i)
        sec=js("return S.olay161.sec.length")
        for s in range(sec):
            bas(i);js("__nb99.tut();render()");bek(250);pg.locator('.olsec button').nth(s).click();bek(250)
            k=js("const k=S.konusma;return k&&[k.anlat,k.soz,JSON.stringify(k.chg)]");T.ol(f'{ad} cevap {s}',bool(k) and not any(q in ' '.join(k) for q in('undefined','NaN','null')),k);t=T.sig();T.ol(f'{ad} sonuç {s} sığıyor',not t,t)
            if s==0 or i==0:T.sh('s%d%d'%(i,s))
    bas(0);js("__nb99.tut();render()");bek(2200);T.ol('ordu penceresi olayın üstüne binmez',js("return !!S.olay161&&!document.getElementById('pn99')"))
    # beceri kapıları
    bas(0);T.ol('hekimliksiz üç seçenek',js("S.beceri.hekimlik=0;__nb99.tut();return S.olay161.sec.length")==3);bas(0);T.ol('hekimlikle dört seçenek',js("S.beceri.hekimlik=30;__nb99.tut();return S.olay161.sec.length")==4)
    for h,p in ((10,-4),(60,10)):bas(1);T.ol(f'hitabet {h}: {p}',js("S.beceri.hitabet=%d;S.er99.p=20;const q=__nb99.NO[1];q.E.sec('s2');return S.er99.p"%h)==20+p,js("return S.er99.p"))
    # akış: olaydan sonra nöbet biter, yeni yer çıkar
    bas(2);r=js("__nb99.tut();S.olay161=null;const n=S.er99.n,p=S.er99.p;const x=__nb99.tut();return [x,S.er99.n>n,S.er99.p-p]");T.ol('nöbet biter, +8',r==['bitti',True,8],r)
    bas(2);r=js("S.er99.hd.var=S.gun;gunIsle();const a=!!S.olay161;gunIsle();return [a,!!S.olay161]");T.ol('kendi beklerse ikinci gün gelir',r==[False,True],r)
    bas(8);T.ol('hepsi görülünce baştan',js("return __nb99.sira().id")=='kundak')
    # İlyas
    bas(1);r=js("__nb99.NO[1].E.sec('s0');__er99.puan(90);S.er99.g=S.gun-40;__er99.cik('istifa');return [orduSay(),S.nb99.ily]");T.ol('İlyas da gelir: 3+1',r==[4,0],r)
    bas(1);r=js("__nb99.NO[1].E.sec('s1');__er99.puan(90);S.er99.g=S.gun-40;__er99.cik('istifa');return orduSay()");T.ol('ele verirsen biri eksik: 2',r==2,r)
    # geri dönenler
    for a,yer,gun,ol_,sc in (('nbkadin','pazar',60,0,0),('nbtuccar','han',45,2,1),('nbkardes','han',70,4,0)):
        bas(ol_);js("__nb99.NO[%d].E.sec('s%d');S.er99=null"%(ol_,sc));T.ol(a+' hemen gelmez',js("return !!S.zn67.%s&&!__zn67.uygun('%s')"%(a,a)))
        js("S.gun+=%d;S.panel='%s';S.mod='sehir'"%(gun,yer));T.ol(a+' zamanı gelince',js("return __zn67.uygun('%s')"%a))
        for c in js("return Object.keys(__zn67.ZN.%s.d.gel.a)"%a):
            if c=='bas':continue
            r=js("const E=__zn67.ZN.%s.d.gel.E,o=E.kur(),r=E.sec('%s',o);return [r.kavga?'k':r.anlat,r.kavga?'k':r.soz,o.anlat,S.zn67.%s.d]"%(a,c,a));T.ol(a+' '+c,all(r) and (r[0]=='k' or r[3]=='son'),r);js("S.zn67.%s.d='gel'"%a)
        js("S.zn67.%s.d='gel';const E=__zn67.ZN.%s.d.gel.E;__ol161.olayBaslat(E,false);render()"%(a,a));bek(2600);t=T.sig();T.ol(a+' sığıyor',not t,t);T.sh(a)
    bas(0);js("S.itibar=0;S.vs98=null;render();document.querySelectorAll('#vs98').forEach(e=>e.remove());__er99.ac('bursa')");bek(1600);T.ol('düğme',js("const b=document.querySelector('#pn99 [data-pn=nobet]');return !!b"));T.sh('pencere');js("document.querySelector('#pn99 [data-pn=nobet]').click()");bek(500);T.ol('düğme olayı açar',js("return !!S.olay161"))
    if EN:
        js("const d=document.createElement('div');d.id='hep';const p=x=>{const e=document.createElement('p');e.textContent=x;d.append(e)};__nb99.NO.forEach(q=>{q.kim.split('|').concat(q.bas).forEach(p);q.sec.forEach(s=>{p('💬 '+s[0]);p(s[1][0]);p(s[1][1]);if(s[2]&&s[2][2]){p(s[2][2][0]);p(s[2][2][1])}})});['nbkadin','nbtuccar','nbkardes'].forEach(a=>{const Z=__zn67.ZN[a],n=Z.d.gel;[Z.isim,n.davet].concat(n.kim.split('|')).forEach(p);for(const k in n.a){p(n.a[k][0]);p(n.a[k][1]);(n.a[k][2]||[]).forEach(s=>p('💬 '+s[0]))}});document.getElementById('app').append(d)");bek(1500)
