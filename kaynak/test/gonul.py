#!/usr/bin/env python3
"""Küsme, dost ve düşman sayfası (oyun_71). Kullanım: gonul.py [en boy]. Resimler /tmp/gd"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla,KUR
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
with basla('/tmp/gd',W,H) as T:
    pg,ol,sh=T.pg,T.ol,T.sh;T.kur()
    # trip: her huy, her cevap sırası
    r=pg.evaluate("""()=>{const G=__gd71,k=[];let n=0;const E=__ol161.OLAY.find(e=>e.id==='g_trip');const kk=S.kisiler.filter(x=>x.cins==='k')[1];kk.tanis=true;
     const MZ=['nazli','ketum','utangac','magrur','asi','sicak','sair','hazir'],hed=MZ.map(m=>['k:'+kk.id,m]).concat([['l:edirne'],['h:edirne'],['t:istanbul']]);const son={};
     for(const [key,m] of hed){if(m)kk.miz=m;for(const a of ['ozur','dogru','saka','hediye','ust'])for(const b of ['ozur','dogru','saka','hediye','ust']){S.para=500;kk.gonul=50;S.lordIliski.edirne=40;G.G().ks={};G.G().ks[key]={g:S.gun-2,n:5,b:'Ayşe'};G.G().ac=key;const o=E.kur();let r=E.sec(a,o);n++;if(r.devam)r=E.sec(b,o);if(r.devam)r=E.sec('ozur',o);const t=JSON.stringify([o.anlat,o.soz,o.kim,r]);if(/undefined|null|NaN|[{]\\w[}]/.test(t)||r.devam)k.push(key+a+b+t.slice(0,200));son[(m||key[0])+':'+(G.G().ks[key]?'küs':'barış')]=1;}}
     return {k:k.slice(0,5),n,son:Object.keys(son)};}""");ol(f"her huyda barışma yolu var ({r['n']})",not r['k'] and sum(1 for x in r['son'] if x.endswith('barış'))==11,r)
    r=pg.evaluate("""()=>{const E=__ol161.OLAY.find(e=>e.id==='g_laf'),k=[];for(const t of ['kac','don'])for(const q of [0,1])for(const a of 'abc'){__gd71.G().laf={t,d:'Kara çete',n:50,m:90,g:S.gun,k:q};__gd71.G().ac='l:edirne';const o=E.kur(),r=E.sec(a,o),x=__gd71.LAF[t][q][2].find(z=>z[1]===a);if(JSON.stringify([o.anlat,o.soz,o.sec,r]).match(/undefined|[{]\\w+[}]/)||!x[3].endsWith(r.soz.slice(-12)))k.push([t,q,a,r]);}return k;}""");ol('savaş lafları doğru karşılığı veriyor',not r,r)
    # küsme kendiliğinden gelir, konuşunca gelmez
    T.kur();r=pg.evaluate("""()=>{const kk=S.kisiler.filter(x=>x.cins==='k')[1];kk.tanis=true;kk.sehir='istanbul';kk.gonul=50;kk.miz='nazli';kk.son=S.gun;S.sehir='istanbul';let g=0;for(let i=0;i<8;i++){gunIsle();S.olum=null;if(S.gd71.ks['k:'+kk.id]){g=i+1;break;}}const d=S.gd71.df['k:'+kk.id];return [g,d&&d[d.length-1].m];}""");ol('yanı başında uğranmayan 2-4 günde küser',2<=r[0]<=4,r)
    r=pg.evaluate("""()=>{const kk=S.kisiler.filter(x=>x.cins==='k')[1];S.gd71=null;kk.gonul=50;let n=0;for(let i=0;i<12;i++){kk.son=S.gun;gunIsle();S.olum=null;if(S.gd71.ks['k:'+kk.id])n++;}return n;}""");ol('uğranan küsmez',r==0,r)
    # ekranda: küs kişiye gidince trip, barışınca sohbet
    T.kur();pg.evaluate("""()=>{const kk=S.kisiler.filter(x=>x.cins==='k')[1];Object.assign(kk,{tanis:true,sehir:'istanbul',gonul:50,miz:'nazli'});__gd71.G().ks['k:'+kk.id]={g:S.gun-1,n:6,b:'Hatice'};window.__kk=kk.id;sohbetAc(kk.id);}""");pg.wait_for_timeout(1500);sh('trip');ol('küs kişi trip atıyor',pg.evaluate("S.olay161&&S.olay161.id")=='g_trip');t=T.sig();ol('trip sığıyor',not t,t)
    pg.locator('.olsec [data-k="hediye"]').click();pg.wait_for_timeout(700);sh('baris');ol('barıştı',pg.evaluate("!S.gd71.ks['k:'+__kk]"));pg.evaluate("()=>{S.konusma=null;sohbetAc(__kk);}");pg.wait_for_timeout(1500);ol('sonra sohbet açılıyor',pg.locator('#fl54:not([hidden])').count()==1);pg.evaluate("__fl54.kapat()")
    # sayfa
    pg.add_style_tag(content='#tk238{display:none!important}')  # ilerletilen günlerin haber balonları düğmelerin önünde durmasın
    pg.evaluate("()=>{S.vs98={son:1e9,r:{}};}")  # yukarıda ilerletilen günlerde gelen vasallık ulağı sayfanın üstüne açılmasın
    T.kur();pg.evaluate("""()=>{S.sehir='edirne';S.kisiler.filter(x=>x.cins==='k').slice(0,6).forEach((k,i)=>{k.tanis=true;k.gonul=20+i*14;});['edirne','selanik','budin','viyana'].forEach((c,i)=>{if(CITY_EK[c])S.lordIliski[c]=30+i*12;});__gd71.izle();S.konusma={ad:CITY_EK.edirne.lord,anlat:'Köprüyü tutan eşkıyayı onun için temizledin. Halk sevindi.',soz:'Sağ ol.',chg:[]};S.lordIliski.edirne+=9;__gd71.izle();S.konusma=null;const kk=S.kisiler.filter(x=>x.cins==='k')[3];__gd71.G().ks['k:'+kk.id]={g:S.gun-1,n:6};S.nem238=[{id:'n1',ad:"Kara Ali'nin kardeşi",sebep:'çetesini dağıttın',guc:30,gun:S.gun-40}];S.diplo={alm:{d:'savas',bas:S.gun-20,il:-50}};UI.sekme='karakter';render();}""");pg.wait_for_timeout(500);sh('karakter');pg.evaluate("document.querySelectorAll('#lh175ov').forEach(e=>e.remove())");pg.locator('[data-t="gd71"]').click();pg.wait_for_timeout(500)
    for b in ('dost','kus','tan','dus'):pg.locator(f'#gd71 [data-k="{b}"]').click();pg.wait_for_timeout(400);sh('s_'+b);t=T.sig('#gd71 button,#gd71 b,#gd71 li');ol('sayfa sığıyor '+b,not t,t)
    pg.locator('#gd71 [data-k="tan"]').click();pg.locator('#gd71 [data-k="l:edirne"]').click() if pg.locator('#gd71 [data-k="l:edirne"]').count() else None;pg.wait_for_timeout(300);sh('detay');m=pg.locator('#gd71').inner_text();ol('nedeni yazıyor','eşkıyayı' in m and 'Dostu' in m,m);t=T.sig('#gd71 button,#gd71 b,#gd71 li');ol('detay sığıyor',not t,t)
    r=pg.evaluate("()=>{const A=__gd71.ag('edirne');return [S.gd71.df['l:'+A.dost],S.gd71.df['l:'+A.hasim]];}");ol('dostu da duydu',bool(r[0]) and 'yakınlaştığını' in r[0][-1]['m'],r)
