#!/usr/bin/env python3
"""Haritadaki resimli kamp, haydut kalesi, yürüyen ordu/çete/kervan ve görev figürleri. Kullanım: harita_figur.py [en boy]"""
import sys;from ortak70 import *
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
HZ=open(K+'/kaynak/test/harita_dokun.py').read().split('HZ="')[1].split('"\n')[0]
with basla('/tmp/figur',W,H) as T:
    pg=T.pg;ev=pg.evaluate;w=pg.wait_for_timeout
    ev(HZ);ev("""()=>{S.intikam={asama:1,sorulan:[],yol:['istanbul','edirne'],bitti:false};S.sehir='istanbul';S.poz218=null;S.mod='dunya';UI.sekme='harita';S.gorevler=[
     {id:'a',tur:'mektup',veren:'x',sehir:'istanbul',hedef:'edirne',odul:1,itibar:1,son:S.gun+30,metin:'m'},{id:'b',tur:'mal',veren:'x',sehir:'istanbul',g:'bugday',n:3,odul:1,itibar:1,son:S.gun+30,metin:'m'},
     {id:'c',tur:'kale',veren:'x',sehir:'istanbul',kale:'Ali kalesi',garnizon:30,odul:1,itibar:1,son:S.gun+30,metin:'m'},{id:'d',tur:'kervan',veren:'x',sehir:'bursa',hedef:'istanbul',odul:1,itibar:1,son:S.gun+30,metin:'m'}];
     ceteGun();for(const c in CITIES)__ss93.ac(CITIES[c].x,CITIES[c].y,40);render();clearInterval(TICK);}""");w(5000)
    T.ol('resimler indi',ev("__glHarita.resim()"))
    r=ev("Object.values(__glHarita.gorF).map(o=>o.tip).sort().join()");T.ol('görev figürleri',r=='cete,kale,kervan,mal,ulak',r);ev("()=>{__glHarita.zoomDugme(-1)}");w(900);T.sh('gorev')
    a=ev("Object.values(__glHarita.gorF).map(o=>o.x)");w(2500);b=ev("Object.values(__glHarita.gorF).map(o=>o.x)");T.ol('figürler yürüyor',sum(abs(x-y)>.05 for x,y in zip(a,b))>=3,[a,b])
    git="(p)=>{const G=__glHarita;G.cam.z=30;G.zoomDugme(-1);S.poz218={x:p[0]+3.4,y:p[1]+2.5};render();clearInterval(TICK);G.ilkKonum();}"
    for ad,q in(('kale',"kaleMi(Y)"),('kamp',"!__in195.kaleMi(Y)")):
        p=ev("()=>{const Y=__in195.inler().find(Y=>%s&&__in195.aktifMi(Y)&&Y.y>40&&Y.y<140);window['__'+'%s']=Y;return [Y.x,Y.y]}"%(('__in195.' if ad=='kale' else '')+q,ad));ev(git,p);w(2500);T.sh(ad)
    ev("()=>{const o=__in195.bilgi(window.__kamp);o.temiz=S.gun;render()}");w(1500);T.sh('yikik')
    T.ol('basılan kamp yıkıntı, dokunulmaz',ev("!!__glHarita.yikF[__kamp.id]&&!__glHarita.yerS[__kamp.id]"))
    ev("()=>{S.gun+=4;render()}");w(500)
    ANL="()=>{const b=[...document.querySelectorAll('button')].find(b=>/Anladım/.test(b.textContent));if(b)b.click()}";ev(ANL);w(1500);T.ol('üç gün sonra yıkıntı kalkar',ev("!__glHarita.yikF[__kamp.id]"))
    p=ev("()=>{const L=Object.values(__glHarita.birimler).filter(b=>b.ordu&&!b.gemi);window.__L=L.length;const u=L[0];return u&&[u.spr.x,u.spr.y]}")
    if p:
        ev(git,p);w(2500);T.sh('ordu')
    ev("()=>{S.poz218=null;S.sehir='bursa';S.gorevler=S.gorevler.filter(g=>g.id==='d');S.para=9000;S.stok={bugday:50};S.hedef='istanbul';yolaBasla(true);clearInterval(TICK);if(S.aktif){S.aktif.kvg='d';S.aktif.p=.4;}render()}");w(400);ev(ANL);w(2500);T.sh('refakat')
    T.ol('korunan kervan yanında yürür',ev("!!__glHarita.gorF.refakat"))
    for a,c in(('venedik','venedik'),('moskova','moskova'),('roma','roma'),('viyana','viyana')):
        p=ev("c=>CITIES[c]&&[CITIES[c].x-3.4,CITIES[c].y-2.5]",c)
        if p:
            ev("()=>{S.aktif=null;S.hedef=null}");ev(git,p);w(1500);ev(ANL);w(1200);T.sh(a)
    e0=ev("__glHarita.atli()");ev("()=>{S.cins='kadin';render()}");w(1500);T.sh('kadin');e1=ev("__glHarita.atli()");ev("()=>{S.cins='erkek';render()}");w(1500);T.ol('atlı cinsiyete göre değişir',[e0,e1,ev("__glHarita.atli()")]==['e','k','e'],[e0,e1])
    T.ol('kare süresi',ev("()=>new Promise(r=>{let n=0,t=performance.now();const f=()=>{if(++n>30)r((performance.now()-t)/30<400);else requestAnimationFrame(f)};f()})"))
