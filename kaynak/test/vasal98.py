#!/usr/bin/env python3
"""Vasallık daveti (oyun_98_vasal) ve hükümdarın verdiği işin ilişkisi. Kullanım: vasal98.py [en boy]. Resimler /tmp/vs98"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
HZ="""(o)=>{S.itibar=o.it==null?500:o.it;S.hizmet=o.hz||null;S.devlet=null;S.diplo={};S.vs98=null;S.vs227=null;S.lordIliski={};S.gorevler=[];S.sehir='istanbul';S.mod='sehir';S.panel=null;S.aktif=null;UI.sekme='harita';S.para=5000;S.hd96=null;S.sf78=null;S.kervanlar=[];S.yz54=null;document.querySelectorAll('#sr210,#bl208,#hd96').forEach(e=>e.remove());}"""
TMZ="()=>{['hikayeKart','tanis','ruya','parsomen','dugun','aw','sohbet','enc','esirSecim','esir207','son','olay161','konusma','olum','kr226','dv67','savas','duello','kusatma','mola','yerOlay','kov218','kv227'].forEach(k=>{S[k]=null;});S.panel=null;S.aktif=null;render();}"
SIG="()=>{const o=[];document.querySelectorAll('#vs98 .ic *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.top<0||r.bottom>innerHeight||r.left<0||r.right>innerWidth+1))o.push(e.tagName+' '+e.textContent.slice(0,30));if(e.matches('b,small,em,p,button')&&parseFloat(getComputedStyle(e).fontSize)<13)o.push('yazı '+e.textContent.slice(0,20));});if(/undefined|NaN|null/.test(document.querySelector('#vs98').textContent))o.push('boş alan');return o;}"
with basla('/tmp/vs98',W,H) as T:
    pg,ol=T.pg,T.ol;ev=pg.evaluate;pg.add_style_tag(content='#sr210,#bl208,#hd96{display:none!important}')
    def kur(**o):T.kur();ev(HZ,o)
    b=lambda k:(pg.locator(f'[data-vs98="{k}"]').first.click(),pg.wait_for_timeout(350))
    def davet(k=None):ev("(k)=>{const V=__vs98;for(let i=0;i<6&&!V.D().dv;i++){S.gun++;V.gun();}if(k){const c=V.bas(k);V.D().dv={k,c,g:S.gun,m:0};}}",k);ev(TMZ);pg.wait_for_timeout(300)
    kur();r=ev("__vs98.kucukler()");print('  küçük krallıklar',r);ol('Venedik küçük, Osmanlı değil','ven' in r and 'osm' not in r,r)
    kur(it=200);davet();ol('nam üçüncü basamakta değilse davet yok',not ev("(S.vs98||{}).dv"))
    kur();davet();ol('nam yetince ulak gelir',pg.locator('#vs98').count()==1);T.sh('davet');s=ev(SIG);ol('davet sığıyor',not s,s)
    ev("()=>{document.getElementById('vs98').remove();}")
    kur();davet();ev("()=>{S.vs98.dv=null;render();S.vs98.dv={k:'ven',c:__vs98.bas('ven'),g:S.gun,m:0};S.av97={};}");r=ev("!!__sf78.dolu()");ol('kovalamacada araya girmez',r is True,r);ev("()=>{S.av97=null;}");ev(TMZ);pg.wait_for_timeout(300)
    b('dusun');ol('düşününce kapanır, Görevler’de durur',pg.locator('#vs98').count()==0 and ev("__vs227g().some(x=>/Vasallık daveti/.test(x.b)&&/data-vs98/.test(x.btn))"));ev(TMZ);pg.wait_for_timeout(200);ol('kendiliğinden yeniden açılmaz',pg.locator('#vs98').count()==0)
    ev("__sd203=1");ev("()=>{const d=document.createElement('div');d.id='t98';d.style.cssText='position:fixed;top:0;left:0;z-index:99999';d.innerHTML=__vs227g().find(x=>/Vasallık/.test(x.b)).btn;document.body.appendChild(d);}");b('ac');ev("document.getElementById('t98').remove()");ol('Görevler’den açılır',pg.locator('#vs98').count()==1);T.sh('dusun')
    b('kabul');T.sh('kabul');r=ev("[S.hizmet&&S.hizmet.tur,S.hizmet&&S.hizmet.lord,S.hizmet&&S.hizmet.koy,S.sehir,S.lordIliski]");ol('kabul edince vasal olur, yeri değişmez',r[0]=='timar' and bool(r[2]) and r[3]=='istanbul',r);b('tamam');ol('pencere kapandı',pg.locator('#vs98').count()==0)
    ev("()=>{for(let i=0;i<60;i++){S.gun++;__vs98.gun();}}");ol('vasalken yeni davet gelmez',not ev("S.vs98.dv"))
    kur();davet('ven');n=ev("S.itibar");b('ret');T.sh('ret');r=ev("[S.vs98.dv,S.lordIliski[__vs98.bas('ven')],S.itibar]");ol('ret: ilişki biraz düşer, nam aynı',r[0] is None and r[1]==-3 and r[2]==n,r);b('tamam');r=ev("()=>{const o=[];for(let i=0;i<140;i++){S.gun++;__vs98.gun();const v=S.vs98.dv;if(v){o.push(v.k);__vs98.ret();}}return o;}");ol('reddedilen krallık uzun süre sormaz','ven' not in r,r)
    kur();davet();ev("()=>{__vs98.dusun();S.gun+=21;__vs98.gun();}");ol('cevapsız davet düşer',ev("S.vs98.dv===null"))
    kur(hz={'tur':'parali','lord':'istanbul','bas':1});davet('ven');T.sh('parali');s=ev(SIG);ol('paralı askere de sığar',not s,s);b('kabul');ol('paralı askerlikten vasallığa geçer',ev("S.hizmet.tur==='timar'&&S.hizmet.lord!=='istanbul'"));b('tamam')
    r=ev("()=>{const k=[];Object.keys(CITIES).forEach(c=>{const kr=sahipOf(c);if(kr==='oyuncu')return;S.hizmet=null;S.itibar=500;for(let m=0;m<3;m++){S.vs98={r:{},dv:{k:kr,c,g:S.gun,m}};const t=__vs98.metin(S.vs98.dv);if(!t||/undefined/.test(t))k.push(c);}if(__vs98.kabul()!==c||!S.hizmet.koy)k.push(c);});return k;}");ol('her şehirde çalışıyor',not r,r)
    # büyük hükümdar: ilişki 40
    r=ev("()=>{const o={};S.sehir='istanbul';S.hizmet=null;S.itibar=5000;for(const i of [30,39,40]){S.hizmet=null;S.lordIliski.istanbul=i;hizmetAl('timar');o[i]=!!S.hizmet;}S.hizmet=null;return o;}");ol('büyük hükümdar 40 ister',r=={'30':False,'39':False,'40':True},r)
    # hükümdarın işi +2..+5, kaçınca −3
    r=ev("()=>{const o=[];for(const g of [{tur:'haydut',sayi:8},{tur:'haydut',sayi:200},{tur:'mektup',il:3},{tur:'kale'}]){S.lordIliski={istanbul:10};S.hizmet=null;gorevBitir(Object.assign({id:'x',sehir:'istanbul',odul:1,itibar:1,metin:'x'},g),'');o.push(S.lordIliski.istanbul-10);}S.lordIliski={istanbul:10};S.gorevler=[{id:'y',tur:'haydut',sayi:9,sehir:'istanbul',son:S.gun-1,metin:'y'}];gorevSure();o.push(S.lordIliski.istanbul-10);return o;}");ol('iş ilişkisi 2–5, kaçan iş −3',all(2<=x<=5 for x in r[:4]) and r[4]==-3,r)
    kur();ev("()=>{S.itibar=5000;S.ordu={acemi:30};S.lordIliski.istanbul=20;}");r=ev("()=>{const w={c:'istanbul',R:window.__t152.rulerOf('istanbul')},o=[];for(let i=0;i<12;i++){S.gorevler=[];S.sy79=null;const L=__sy79.konu(w,'emir');const c=__sy79.sorCevap(0);const g=S.gorevler[0];o.push(g&&g.il>=2&&g.il<=5&&JSON.stringify(c).includes('ilişki +'+g.il));}return o;}");ol('emir alınca kazancı yazıyor',all(r),r)
