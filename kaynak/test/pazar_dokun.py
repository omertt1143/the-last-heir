#!/usr/bin/env python3
"""Pazar ve asker alma: dokun = 1, basılı tut = hızlı, Hepsini al/sat; yazılar küçülmez. Kullanım: pazar_dokun.py [en boy]. Resimler /tmp/pz"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
OLC="()=>{const w=document.querySelector('#app .win'),z=+w.style.zoom||1,f=[...w.querySelectorAll('.pz51 b,.pz51 small,.pz51 p,.pz51 span,.akart b,.akart small')].filter(e=>e.offsetParent).map(e=>parseFloat(getComputedStyle(e).fontSize)*z);return [z,Math.round(Math.min(...f)*10)/10,[...w.querySelectorAll('.p5m b')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)]}"
TEM="()=>{S.hikayeKart=null;S.olay161=null;S.dv67=null;S.yerOlay=null;S.konusma=null;S.son=null;render();document.querySelectorAll('#tk191,#dv67,#sonkart,#kr226,#nr225').forEach(e=>e.remove());}"
with basla('/tmp/pz',W,H) as t:
    pg=t.pg;ev=pg.evaluate;t.kur();pg.add_style_tag(content='#sr210,#nf193,#fl54{display:none!important}');sy=lambda:(ev("()=>{if(window.__sir)S.sir=null}"),ev(TEM))
    ev("()=>{S.para=2500;S.sehir='istanbul';S.mod='sehir';UI.sekme='harita';S.panel='pazar';S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.stok={};['binek','ipek','kumas','deri','kereste','bugday','yun','sarap','sogan','peynir','tuz','pirinc','zeytin','incir','nohut','balik','bal','kurk'].forEach((g,i)=>{if(MALLAR[g])S.stok[g]=i%7+2});S.kiliclar=[{t:'yay',q:30},{t:'kilic',q:45},{t:'balta',q:44}];}");sy();pg.wait_for_timeout(2200);sy()
    for k in ['','yemek','ham','mamul','hediye','hayvan','el:yemek','el:mal','el:silah']:
        ev("(k)=>{const a=k.split(':');UI.pz51=a[0]||null;UI.pz51e=a[1];UI.pz51m=a[0]==='el'?'sat':'al';UI.malSec=null}",k);sy();pg.wait_for_timeout(400);t.sh('p_'+(k.replace(':','_') or 'giris'));r=ev(OLC);t.ol('okunur '+(k or 'giriş'),k=='' or (r[0]>=(1 if H>=720 else .9) and r[1]>=(13 if H>=720 else 11.5) and not r[2]),r)
    pg.locator('.pz51 [data-pz51=""]').click();pg.locator('[data-pz51="yemek"]').click();d=pg.locator('[data-dk="pazar"][data-g="bugday"]');n=ev("S.stok.bugday")
    d.click();t.ol('dokununca bir alındı',ev("S.stok.bugday")==n+1);d.click();d.click();t.ol('art arda dokunuş',ev("S.stok.bugday")==n+3);t.ol('sonuç kartı çıkmıyor',ev("!document.getElementById('sonkart')"));t.sh('p_alis')
    q=d.bounding_box();n=ev("S.stok.bugday");pg.mouse.move(q['x']+20,q['y']+20);pg.mouse.down();pg.wait_for_timeout(1700);pg.mouse.up();m=ev("S.stok.bugday");pg.wait_for_timeout(600);t.ol('basılı tutunca hızlı, bırakınca durur',m>n+4 and ev("S.stok.bugday")==m,[n,m,ev("S.stok.bugday")])
    b=pg.locator('.pz51 [data-a="al"]');n=int(b.get_attribute('data-n'));m=ev("S.stok.bugday");b.click();r=ev("[S.stok.bugday,S.para,yuk(),kapasite()]");t.ol('hepsini al',r[0]==m+n and r[1]>=0 and r[2]<=r[3]+1,[m,n,r])
    pg.locator('[data-pz51m="sat"]').click();m=ev("S.stok.bugday");d.click();t.ol('sat kipinde bir satıldı',ev("S.stok.bugday")==m-1);pg.locator('.pz51 [data-a="sat"]').click();t.ol('hepsi satıldı',ev("S.stok.bugday||0")==0)
    # asker
    ev("()=>{S.para=400;S.ordu={acemi:6};S.panel='arena';UI.arenaSek='asker';UI.pz51=null}");sy()
    if pg.locator('[data-a="arenaGit284"][data-k="asker"]').count():pg.locator('[data-a="arenaGit284"][data-k="asker"]').click()
    pg.wait_for_timeout(400);sy();t.sh('p_asker');n=ev("S.ordu.acemi");pg.locator('.akresim[data-k="acemi"]').click();t.ol('resme dokununca bir asker',ev("S.ordu.acemi")==n+1);b=pg.locator('.akbtn [data-a="topla"][data-k="acemi"]');k=int(b.get_attribute('data-n'));b.click();t.ol('hepsini al asker',ev("S.ordu.acemi")==n+1+k)
