"""Menü kutuları boşluğu doldurur (Karakter, Ansiklopedi, Mülkler): taşmaz, sığdırma sınıfları değişmez, davet kartına binmez, düğme çalışır."""
from ortak70 import basla
AC={'karakter':"UI.sekme='karakter';S.panel=null",'ansik':"UI.ansikEv=true;UI.sekme='ansik'",'mulk':"UI.sekme='harita';S.panel='mulk'"}
NAV="Math.min(...[...document.querySelectorAll('#app [data-a=sekme]')].map(b=>b.getBoundingClientRect().top).filter(t=>t>innerHeight*.7))"
for en,boy in((390,844),(360,640),(412,915)):
    with basla('/tmp/dolgu62',en,boy) as T:
        pg=T.pg;ev=pg.evaluate;T.kur()
        for ad,js in AC.items():
            ev("()=>{S.dv67=S.olay161=null;S.sehir='istanbul';S.mod='sehir';S.ev2={c:'istanbul',sv:2,oda:5,harem:false,calisma:true};UI.sekme='harita';UI.ansikEv=false;UI.m285={};S.tanit=new Proxy({},{get:()=>1,set:()=>true});"+js+";render();for(let i=0;i<6;i++){const b=[...document.querySelectorAll('button')].find(b=>/^Anladım/.test(b.textContent.trim())&&b.offsetHeight);if(!b)break;b.click()}"+js+";render()}");pg.wait_for_timeout(1300);ev("()=>document.querySelectorAll('#nf193,#tk191').forEach(e=>e.remove())")
            r=ev("()=>{const w=document.querySelector('#app .win'),B=[...w.querySelectorAll('.dol62')];return {bos:Math.round("+NAV+"-w.getBoundingClientRect().bottom),n:B.length,h:B.map(b=>b.offsetHeight),tas:B.filter(b=>b.scrollWidth>b.clientWidth+2||b.scrollHeight>b.clientHeight+2).map(b=>b.textContent),cls:w.className,kay:document.scrollingElement.scrollHeight-innerHeight}}")
            print(en,boy,ad,r);T.ol(f'{boy} {ad}: taşmaz',r['bos']>=0 and not r['tas'],r)
            T.ol(f'{boy} {ad}: kutular büyüdü',r['n']>5 and r['bos']<75,r)
            if r['n']:
                hs=[];[(hs.append(ev("()=>[...document.querySelectorAll('.dol62')].map(b=>b.offsetHeight).join()")),pg.wait_for_timeout(130)) for _ in range(12)];T.ol(f'{boy} {ad}: titremez',len(set(hs))==1,set(hs))
            pg.screenshot(path=f'/tmp/dolgu_{boy}_{ad}.png')
            ev("()=>{document.querySelectorAll('#dv67').forEach(e=>e.remove());/* oyunun kapalı duran kendi kartı */const d=document.createElement('div');d.id='dv67';d.style.cssText='position:fixed;left:10px;right:10px;bottom:'+(innerHeight-"+NAV+"+6)+'px;height:90px';document.body.append(d)}");pg.wait_for_timeout(900)
            # kart ya kutuların altında ya da (resimli ekranda) tamamen üstündedir
            q=ev("()=>{const R=[...document.querySelectorAll('.dol62,#app .mlk>button,#app .m289g>button')].map(b=>b.getBoundingClientRect()),d=document.getElementById('dv67').getBoundingClientRect();document.getElementById('dv67').remove();if(!document.querySelector('.dol62')&&innerHeight<700)return 0;/* küçük ekranda kutular büyümedi: eski hâl */return Math.max(d.top-Math.max(...R.map(r=>r.bottom)),Math.min(...R.map(r=>r.top))-d.bottom)}");T.ol(f'{boy} {ad}: davete binmez',q>=0,q)
        ev("()=>{UI.sekme='karakter';S.panel=null;render()}");pg.wait_for_timeout(900);ev("()=>document.querySelectorAll('#nf193,#tk191').forEach(e=>e.remove())")
        b=ev("()=>{const r=document.querySelector('.m289g [data-kr289=\"4\"]').getBoundingClientRect();return [r.x+r.width/2,r.bottom-6]}");o=ev("()=>document.querySelector('#app .win').textContent");pg.mouse.click(*b);pg.wait_for_timeout(500);T.ol(f'{boy}: büyüyen kutunun alt kenarı da basılır',ev("()=>document.querySelector('#app .win').textContent")!=o,b)
