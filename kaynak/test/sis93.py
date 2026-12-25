#!/usr/bin/env python3
"""Harita sisi, görüş, basılan kampın ve dağıtılan çetenin haritadan kalkması. Kullanım: sis93.py [en boy]"""
import sys;from ortak70 import *
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
HZ=open(K+'/kaynak/test/harita_dokun.py').read().split('HZ="')[1].split('"\n')[0]
with basla('/tmp/sis93',W,H) as T:
    pg=T.pg;ev=pg.evaluate;w=pg.wait_for_timeout
    ev(HZ);ev("()=>{S.ordu={};S.yoldas=[];S.fiyatDefteri={konya:{gun:1,f:{}}};S.hanciGun={};S.kabulGun={};S.mulk={};S.atolyeler=[];S.dogum='konya';delete S.sis93;S.sehir='konya';S.poz218=null;S.mod='dunya';UI.sekme='harita';ceteGun();render();clearInterval(TICK);}");w(6000);T.sh('ilk')
    T.ol('harita açıldı',ev("!!window.__glHarita"));o0=ev("__ss93.oran()");T.ol('çoğu yer kapalı',o0<.12,o0)
    T.ol('Konya açık, Moskova kapalı',ev("__ss93.acik(CITIES.konya.x,CITIES.konya.y)&&!__ss93.acik(CITIES.moskova.x,CITIES.moskova.y)"))
    T.ol('bütün şehirler görünür',ev("__glHarita.sehirler.every(c=>c.spr.visible&&c.spr.alpha===1)"))
    T.ol('kapalı yerdekiler gizli, açık yerdekiler görünür',ev("()=>{const G=__glHarita,o=G.oyuncu,r=__ss93.R()+2,L=G.kamplar.concat(Object.values(G.birimler).filter(b=>b.p.kul!=='oyuncu'));return L.length>20&&L.every(k=>{const x=k.spr.x,y=k.spr.y,d=Math.hypot(x-o.x,y-o.y);return d<r&&d>r-4||k.spr.visible===(__ss93.acik(x,y)||d<=r-4&&(!!k.cete||!!k.pusu||!!k.p));});}"))
    print('  ',ev("()=>{const G=__glHarita,o=G.oyuncu;return JSON.stringify([__ss93.R(),G.kamplar.concat(Object.values(G.birimler)).map(k=>[k.id||k.p&&k.p.id,Math.round(Math.hypot(k.spr.x-o.x,k.spr.y-o.y)*10)/10,k.spr.visible,__ss93.acik(k.spr.x,k.spr.y),k.gz,k.al,!!k.pusu]).filter(k=>k[2]!==k[3])])}"))
    r=ev("()=>{const G=__glHarita,o=G.oyuncu;return [G.kamplar.filter(k=>k.cete&&k.spr.visible).length,Object.values(G.birimler).length]}");T.ol('çevrede çeteler görünüyor',r[0]>=2,r);print('  ',r)
    r=ev("()=>{window.__c0={...__glHarita.cam};return ['edirne','ankara','sam'].filter(c=>CITIES[c])}")
    for c in r:ev('c=>__glHarita.goster(c)',c);w(1500);k=ev("c=>{const G=__glHarita,C=CITIES[c],f=p=>[p.x*G.cam.z+G.cam.x,p.y*G.cam.z+G.cam.y],a=f(C),b=f(G.oyuncu);return [a,b].every(q=>q[0]>30&&q[0]<innerWidth-30&&q[1]>15&&q[1]<G.app.screen.height-90)}",c);T.ol('öğretici şehri ekrana sığar '+c,k)
    ev("()=>{__glHarita.ilkKonum()}")
    # görünmeyene dokunulmaz
    T.ol('gizli çeteye dokunmak onu seçmez',ev("()=>{const G=__glHarita,k=G.kamplar.find(k=>k.cete&&!k.spr.visible);G.dokun(k.x*G.cam.z+G.cam.x,k.y*G.cam.z+G.cam.y);clearInterval(TICK);const r=S.hedefYer!==k.id&&!(S.aktif&&S.aktif.yer===k.id);S.aktif=null;S.hedef=null;S.hedefYer=null;UI.nokta218=null;S.enc=null;S.poz218=null;render();return r;}"))
    # yolda açılır, geride kalan açık kalır
    ev("()=>{S.para=9000;S.stok={bugday:50};S.hedef='istanbul';yolaBasla(true);clearInterval(TICK);}");w(1200)
    T.ol('yola çıktı',ev("!!S.aktif&&S.aktif.to==='istanbul'"))
    for i in range(1,11):ev("p=>{if(S.aktif)S.aktif.p=p;}",i/10);w(700)
    T.sh('yol');o1=ev("__ss93.oran()");T.ol('gittikçe açıldı',o1>o0*1.3,[o0,o1]);T.ol('Konya açık kaldı',ev("__ss93.acik(CITIES.konya.x,CITIES.konya.y)"))
    s=ev("()=>{const a=S.sis93,n=S.sis93.length;const tn=S.tanit;S=JSON.parse(JSON.stringify(S));S.tanit=tn;return [__ss93.oran(),n,S.sis93===a];}");T.ol('kayıttan aynı açılır',abs(s[0]-o1)<.001 and s[1]<3000 and s[2],s)
    # kamp
    ev("()=>{S.aktif=null;S.hedef=null;S.enc=null;const Y=Object.values(YER).find(Y=>Y.tur==='kamp'&&!['napoli','kandiye'].includes(Y.c)&&Y.y>40&&Y.y<130);window.__Y=Y;S.sehir=Y.c;S.poz218={x:Y.x+3,y:Y.y+2};S.mod='dunya';render();clearInterval(TICK);__glHarita.ilkKonum();}");w(2500);T.sh('kamp')
    var="__glHarita.yerS[__Y.id]";T.ol('kamp yakında görünür',ev(f"!!{var}&&{var}.spr.visible"))
    ev("()=>{window.__e=[__Y.x,__Y.y,__Y.ad];S.aktif={tur:'yol',from:S.sehir,to:S.sehir,yer:__Y.id,p:1,gun:1,gecen:1,sure:1,durdu:true,kampSaldiri:__Y.id};kampGanimet();S.aktif=null;S.son=null;render();}");w(1500);T.sh('kampsiz')
    T.ol('basılan kamp haritadan kalktı',ev(f"!{var}"))
    ev("()=>{S.gun+=49;render()}");w(1000);T.ol('49 gün sonra hâlâ yok',ev(f"!{var}"))
    ev("()=>{S.gun+=1;render()}");w(500);ev("()=>{const b=[...document.querySelectorAll('button')].find(b=>/Anladım/.test(b.textContent));if(b)b.click()}");w(1500);r=ev(f"[!!{var},Math.hypot(__Y.x-__e[0],__Y.y-__e[1]),__Y.ad,__e[2]]");T.ol('50. gün başka yerde yeni kamp',r[0] and r[1]>=4 and r[2]!=r[3],r);print('  ',r,ev('JSON.stringify([S.gun,S.in195[__Y.id],S.mod,!!document.querySelector(".harkap")])'))
    ev("()=>{const s=S;S=JSON.parse(JSON.stringify(S));S.in195={};__in195.bilgi(__Y);window.__b=__Y.x===__e[0]&&__Y.ad===__e[2];S=s;__in195.bilgi(__Y);}");T.ol('başka kayıtta kamp ilk yerinde',ev("__b&&__Y.x!==__e[0]"))
    r=ev("()=>{let n=0,t=0,L=[];for(const Y of __in195.inler()){t++;const o=__in195.bilgi(Y),x=Y.x,y=Y.y;o.temiz=S.gun-50;if(__in195.bilgi(Y).temiz==null&&(Y.x!==x||Y.y!==y))n++;else L.push(Y.c);}return [n,t,L];}");T.ol('bütün kamplar yeniden kurulabiliyor',r[0]>=r[1]-1,r);print('  ',r)
    # çete
    r=ev("()=>{const n=()=>S.ceteler.filter(c=>!c.olu).length;ceteGun();const C=S.ceteler.find(c=>!c.olu),a=n();ceteSil(C.id);const y=YER[C.id]?YER[C.id].olu:true;S.gun++;ceteGun();const b=n();S.gun+=21;ceteGun();return [a,y,b,n()];}");T.ol('dağılan çetenin yeri 20 gün boş',r[1] and r[2]<r[0] and r[3]>r[2],r)
    ev("()=>{for(const c in CITIES)__ss93.ac(CITIES[c].x,CITIES[c].y,40);S.poz218=null;S.sehir='kiev' in CITIES?'kiev':'istanbul';render();__glHarita.ilkKonum()}");w(2500);T.sh('hepsi')
