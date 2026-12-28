"""Demirci ve arenadaki derin resim: işaretler ve düğmeler doğru yeri açar, davet kartı düğmeleri örtmez, alt sayfada resim eskisidir. python3 kaynak/test/derin_yer99.py [en boy]"""
import sys
from ortak70 import basla
en,boy=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,760)
with basla('/tmp/derin_yer',en,boy) as T:
    pg=T.pg;ev=pg.evaluate;T.kur()
    ev("()=>{window.gp=(c,p)=>{S.dv67=null;S.sehir=c;S.mod='sehir';UI.sekme='harita';UI.m285={};UI.lordSek=null;S.panel=null;render();S.panel=p;render();for(let i=0;i<6;i++){const b=[...document.querySelectorAll('#app button')].find(b=>/^Anladım/.test(b.textContent.trim()));if(!b)break;b.click()}S.panel=p;S.dv67=S.olay161=null;render()}}")
    IM="()=>[document.querySelector('#app .win')?.innerText.slice(0,400),!!document.querySelector('.dr99')]"
    for p,c in(('demirci','istanbul'),('demirci','venedik'),('arena','viyana'),('arena','moskova')):
        def git():
            ev("([c,p])=>gp(c,p)",[c,p]);pg.wait_for_function("p=>__dr99.acik()&&__dr99.salon().startsWith(p)&&__dr99.kut().classList.contains('hz')",arg=p,timeout=15000)
        git();n=ev("()=>__dr99.isaret().length");T.ol(f'{p} {c}: işaretler',n>=2,n)
        r=ev("()=>[...document.querySelectorAll('.dr-g button')].map(b=>{const r=b.getBoundingClientRect();return [r.height,r.bottom,b.scrollWidth<=b.clientWidth+1]})");nav=ev("()=>Math.min(...[...document.querySelectorAll('#app [data-a=sekme]')].map(b=>b.getBoundingClientRect().top).filter(t=>t>innerHeight*.7))")
        T.ol(f'{p} {c}: düğmeler çubuğun üstünde, yazı sığar',len(r)==4 and all(x[0]>=44 and x[1]<=nav and x[2] for x in r),[r,nav])
        for i in range(n):
            git();pg.wait_for_timeout(2500);ad=ev("i=>__dr99.isaret()[i].b.textContent",i)
            ev("i=>{const O=__dr99.O(),y=__dr99.kut().clientWidth/2/O.cam.z/.97;O.cam.x=Math.max(y,Math.min(1980-y,__dr99.isaret()[i].x))}",i);pg.wait_for_timeout(400)
            q=ev("i=>{const r=__dr99.isaret()[i].b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}",i);pg.mouse.click(*q);pg.wait_for_timeout(500);a=ev(IM)
            git();ev("a=>[...document.querySelectorAll('.dr-g button')].find(b=>b.querySelector('b').textContent===a).click()",ad);pg.wait_for_timeout(500);b=ev(IM)
            T.ol(f'{p} {c}: {ad} işareti düğmeyle aynı yeri açar',a[0]==b[0] and not a[1],[a,b])
        git();ev("()=>{const d=document.createElement('div');d.id='dv67';d.style.cssText='position:fixed;left:10px;right:10px;bottom:60px;height:90px';document.body.append(d)}");pg.wait_for_timeout(600)
        T.ol(f'{p} {c}: davet düğmeleri örtmez',ev("()=>{const r=document.getElementById('dv67').getBoundingClientRect().bottom<=document.querySelector('.dr-g').getBoundingClientRect().top;document.getElementById('dv67').remove();return r}"))
