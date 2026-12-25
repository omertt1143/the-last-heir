#!/usr/bin/env python3
"""Hikâye hatırlatması (oyun_82) ve yeni hikâyeler (oyun_81): her bölümün özeti var mı, metin bozuk mu, ekrana sığıyor mu, akış doğru mu. Kullanım: ozet.py [en boy]. Resimler /tmp/oz"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
HZ="S.hikayeKart=null;S.tanis=null;S.parsomen=null;S.ruya=null;S.ogretici=null;S.enc=null;S.son=null;S.rp229serbest=1;S.sr210son=9999;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.huk152={son:{},gor:new Proxy({},{get:()=>1,set:()=>true}),gdm:{}};"
W,H=([int(x) for x in sys.argv[1:] if x.isdigit()]+[414,726])[:2]
with basla('/tmp/oz',W,H) as T:
    pg,ol,sh=T.pg,T.ol,T.sh;T.kur(bag=70);ev=pg.evaluate
    r=ev("""()=>{const k=[];let n=0,d=0;for(const a in __zn67.ZN){const Z=__zn67.ZN[a];n++;if(!__oz82.ad(a))k.push('ad yok '+a);for(const q in Z.d){d++;const B=Z.d[q].a,g=new Set(['bas']);if(q!==Z.bas&&!(Z.d[q].oz||(__oz82.OZ[a]||{})[q]))k.push('özet yok '+a+'.'+q);
      for(const x in B){(B[x][2]||[]).forEach(s=>{g.add(s[1]);if(!B[s[1]])k.push('kopuk '+a+'.'+q+'.'+x+'>'+s[1]);});const e=B[x][3];if(!B[x][2]&&!e)k.push('çıkmaz '+a+'.'+q+'.'+x);if(e){['kavga','oyun','dama'].forEach(t=>{const o=e[t];if(!o)return;(t==='kavga'?[o.w,o.l]:[o[1],o[2]]).forEach(y=>{g.add(y);if(!B[y])k.push('kopuk '+a+'.'+q+'>'+y);});});if(e.git&&e.git!=='son'&&!Z.d[e.git])k.push('düğüm yok '+a+'.'+q+'>'+e.git);if(!B[x][2]&&!e.git&&!e.gitf&&!e.is&&!e.kavga&&!e.oyun&&!e.dama)k.push('bitmiyor '+a+'.'+q+'.'+x);}}
      for(const x in B)if(!g.has(x))k.push('ulaşılmaz '+a+'.'+q+'.'+x);}for(const q in (__oz82.OZ[a]||{}))if(!Z.d[q])k.push('fazla '+a+'.'+q);}return {n,d,k};}""")
    print(r['n'],'hikâye',r['d'],'bölüm');ol('her bölümün özeti ve bağı tam',not r['k'],r['k'])
    r=ev("""()=>{const k=[],M=[],TS=()=>[...document.querySelectorAll('.tam68 .sfic button,.tam68 p,.tam68 .dust,.tam68 .boy68')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.bottom>innerHeight+1||r.top<-1||r.right>innerWidth+1||r.left<-1);}).map(e=>e.textContent.slice(0,40));
     const yeni=['sancak','boru','sampiyon','terazi','posta','tuz','kopek','soz81','haritaci','dilsiz'];
     S.zn67={};['hanci','harita','reis','oteki'].concat(Object.keys(__zn67.ZN)).forEach(a=>{if(!S.zn67[a])__zn67.basla(a);});const V0=JSON.stringify(S.zn67);
     for(const a in __zn67.ZN)for(const q in __zn67.ZN[a].d){S.zn67=JSON.parse(V0);const z=S.zn67[a],n=__zn67.ZN[a].d[q];z.d=q;Object.assign(z.v,{adi:'Rüzgâr',kadin:'Zeynep',hala:z.v.hala});z.g=S.gun-40;z.on={n:'x',c:'istanbul',p:'han',g:S.gun-65};S.mod='sehir';S.panel=n.yer==='yol'?null:n.yer;S.konusma=null;S.olay161=null;
       __ol161.olayBaslat(n.E,n.yer==='yol');const o=S.olay161;const oz=!!(o.sec[0]&&o.sec[0][1]==='oz82');if(q!==__zn67.ZN[a].bas&&!oz)k.push('özet açılmadı '+a+'.'+q);if(oz){M.push(a+'.'+q+' | '+o.ad+' | '+o.anlat+' «'+o.soz+'»');if(/undefined|null|NaN|[{}]/.test(o.anlat+o.soz))k.push('bozuk '+a+'.'+q+': '+o.anlat+o.soz);render();TS().forEach(t=>k.push('taştı '+a+'.'+q+': '+t));const r=n.E.sec('oz82',o);if(!r.devam||r.devam.soz===o.soz||!r.devam.sec.length)k.push('devam yok '+a+'.'+q);}
       if(yeni.includes(a))for(const x in n.a){const e=n.a[x][3];if(e&&e.kavga)continue;S.zn67=JSON.parse(V0);S.zn67[a].d=q;__ol161.olayBaslat(n.E,n.yer==='yol');const r=x==='bas'?{devam:S.olay161}:n.E.sec(x,S.olay161),m=r.devam||r;if(/undefined|null|NaN|[{}]/.test(m.anlat+m.soz+JSON.stringify(m.sec||'')).toString()==='true'&&/undefined|NaN|\\{\\w+\\}/.test(m.anlat+m.soz+JSON.stringify(m.sec||'')))k.push('bozuk '+a+'.'+q+'.'+x);
         if(r.devam)Object.assign(S.olay161,r.devam);else{const o2=S.olay161;S.olay161=null;S.konusma={fon:o2.fon,yol:o2.yol,anlat:r.anlat,soz:r.soz,chg:[],ad:o2.ad,kim:o2.kim,p:o2.p};}render();TS().forEach(t=>k.push('taştı '+a+'.'+q+'.'+x+': '+t));S.konusma=null;S.son=null;}}
     S.olay161=null;return {k,M};}""")
    open('/tmp/oz/metin.txt','w').write('\n'.join(r['M']));ol('özetler ve yeni metinler sağlam, sığıyor',not r['k'],r['k'][:12])
    # akış: kefil ol → 40 gün sonra handa bul
    ev("()=>{document.querySelectorAll('.tam68').forEach(e=>e.remove());S.zn67={_son:9999};S.gun=600;S.sehir='edirne';S.mod='sehir';S.panel='pazar';S.para=5000;S.konusma=null;S.olay161=null;const z=__zn67.basla('kefil');__ol161.olayBaslat(__zn67.ZN.kefil.d.ist.E,false);__zn67.ZN.kefil.d.ist.E.sec('ol',S.olay161);S.olay161=null;S.gun+=11;const E=__zn67.ZN.kefil.d.kapi.E;__ol161.olayBaslat(E,false);S.olay161=null;E.sec('sure',{});S.gun+=65;S.sehir=z.v.c2;"+HZ+"S.panel=null;render();S.panel='han';render();"+HZ+"render();}");pg.wait_for_timeout(900);sh('1kart')
    ol('haber kartı',pg.locator('#dv67').count()==1);pg.click('#dv67 [data-g="1"]');pg.wait_for_timeout(2300);sh('2ozet');t=pg.locator('.tam68').first.inner_text();print(t);ol('ne kadar önce ve nerede yazıyor','İki ay önce, Edirne pazarında' in t,t)
    pg.get_by_text('Hatırlıyorum.').first.click();pg.wait_for_timeout(500);sh('3asil');t=pg.locator('.tam68').first.inner_text();ol('asıl sahne açıldı','Kaçmadım' in t,t);pg.locator('.olsec button').first.click();pg.wait_for_timeout(300);ol('hikâye sürüyor',ev("!!S.olay161||!!S.konusma"))
    r=ev("()=>{S.olay161=null;S.konusma=null;const z=__zn67.basla('nefer');z.d='yazi';z.g=S.gun-3;const E=__zn67.ZN.nefer.d.yazi.E;return E.kur().sec.some(x=>x[1]==='oz82');}");ol('arası kısaysa özet yok',not r)
    r=ev("()=>{S.zn67={_son:9999};__zn67.basla('saatci').d='parca';__zn67.basla('davut').d='ates2';return __gorev203().map(x=>x.b+' | '+x.m+' | '+(x.ip||''));}");print(r);ol('görev listesinde adıyla duruyor',any('Saatçi' in x for x in r) and any('Eski asker' in x for x in r),r)
    # yol olayı ve köpek resmi
    ev("()=>{S.zn67={_son:9999};const z=__zn67.basla('kopek');z.d='kamp';z.g=S.gun-14;z.on={n:'mezar',p:'yol',c:S.sehir,g:S.gun-14};S.panel=null;__ol161.olayBaslat(__zn67.ZN.kopek.d.kamp.E,true);render();}");pg.wait_for_timeout(600);sh('4kopek')
    # sayaçlar
    r=ev("()=>{S.olay161=null;S.z81=null;S.savas={dusman:{ad:'x',sayi:5},kayit:[],basAsker:5,tur:1};try{savasBitir('zafer');}catch(e){}const a=__z81.Z().zf;S.savas=null;S.duello={tip:'arena',ad:'x',odul:1,nm:1};try{duelloBitir(true);}catch(e){}const b=__z81.Z().ar;S.duello=null;return [a,b];}");ol('zafer ve arena sayılıyor',r==[1,1],r)
