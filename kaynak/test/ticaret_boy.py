"""Ticaret ekranı: kartlar boşluğu doldurur, her kart yerini açar, geri döner, davet kartı kartlara binmez."""
from ortak70 import basla
for en,boy in((390,844),(360,640)):
    with basla('/tmp/ticaret_boy',en,boy) as T:
        pg=T.pg;ev=pg.evaluate;T.kur()
        ev("()=>{window.gp=(c,p)=>{S.dv67=null;S.sehir=c;S.mod='sehir';UI.sekme='harita';UI.m285={};UI.tic61=null;S.panel=p;S.tanit=new Proxy({},{get:()=>1,set:()=>true});render();for(let i=0;i<6;i++){const b=[...document.querySelectorAll('button')].find(b=>/^Anladım/.test(b.textContent.trim()));if(!b)break;b.click()}S.panel=p;S.dv67=S.olay161=null;render()}}")
        git=lambda:(ev("()=>gp('istanbul','ticaret')"),pg.wait_for_timeout(900),ev("()=>document.querySelectorAll('#nf193,#tk191').forEach(e=>e.remove())"))
        AL="()=>Math.min(...[...document.querySelectorAll('#app [data-a=sekme]')].map(b=>b.getBoundingClientRect().top).filter(t=>t>innerHeight*.7))-document.querySelector('#app .win').getBoundingClientRect().bottom"
        git();b=ev(AL);T.ol(f'{boy}: altta boşluk kalmaz, taşmaz',0<=b<=45,b)
        for k in('pazar','demirci','atolye','tuccar'):
            git();q=ev("k=>{const r=document.querySelector('.tic61 [data-b='+k+']').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}",k);pg.mouse.click(*q);pg.wait_for_timeout(500);T.ol(f'{boy}: {k} açılır',ev("()=>S.panel")==k,ev("()=>S.panel"))
        git();ev("()=>{const d=document.createElement('div');d.id='dv67';d.style.cssText='position:fixed;left:10px;right:10px;bottom:'+(innerHeight-Math.min(...[...document.querySelectorAll('#app [data-a=sekme]')].map(b=>b.getBoundingClientRect().top).filter(t=>t>innerHeight*.7))+6)+'px;height:90px;background:#f0dfbd';document.body.append(d)}");pg.wait_for_timeout(1000)
        r=ev("()=>[document.getElementById('dv67').getBoundingClientRect().top,Math.max(...[...document.querySelectorAll('.tic61 button')].map(b=>b.getBoundingClientRect().bottom))]");T.ol(f'{boy}: davet kartlara binmez',r[0]>=r[1],r);ev("()=>document.getElementById('dv67').remove()")
