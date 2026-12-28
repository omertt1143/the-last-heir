"""Lord dışındaki ekranların derin resmi: işaretler ve düğmeler doğru yeri açar, davet kartı düğmeleri örtmez, alt sayfada resim eskisidir. python3 kaynak/test/derin_yer99.py [en boy]"""
import sys
from ortak70 import basla
en,boy=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,760)
with basla('/tmp/derin_yer',en,boy) as T:
    pg=T.pg;ev=pg.evaluate;T.kur()
    ev("()=>{window.gp=(c,p)=>{window._sn=window._sn||JSON.stringify(S);window._ui=window._ui||JSON.stringify(UI);if(window.__fl54&&__fl54.acik())__fl54.kapat();for(const k in S)delete S[k];Object.assign(S,JSON.parse(_sn));for(const k in UI)delete UI[k];Object.assign(UI,JSON.parse(_ui));S.dv67=null;S.sehir=c;S.mod='sehir';UI.sekme='harita';UI.m285={};UI.lordSek=null;S.panel=null;render();S.panel=p;render();for(let i=0;i<6;i++){const b=[...document.querySelectorAll('#app button')].find(b=>/^Anladım|Han masalı/.test(b.textContent.trim()));if(!b)break;b.click()}S.panel=p;S.dv67=S.olay161=null;S.tanit=new Proxy({},{get:()=>1,set:()=>true});render();document.querySelectorAll('#tk191').forEach(e=>e.remove())}}")
    IM="()=>[document.querySelector('#app .win')?.innerText.slice(0,300)+(document.querySelector('#hn86,.pn88,.fl54')?1:0),!!document.querySelector('.dr99')]"
    S_=sys.argv[3:]
    for p,c in (('demirci','venedik'),('arena','viyana'),('han','istanbul'),('m_ibadet','moskova'),('m_ibadet','istanbul'),('banka','viyana'),('atolye','tebriz'),('tuccar','istanbul'),('kapi','wilno'),('m_zurhane','tebriz'),('m_kimiz','bahcesaray')):
        if S_ and p not in S_:continue
        def git():
            ev("([c,p])=>gp(c,p)",[c,p]);pg.wait_for_timeout(350);ev("()=>{const b=[...document.querySelectorAll('button')].find(b=>/Han masalı/.test(b.textContent));b&&b.click()}");pg.wait_for_function("p=>__dr99.acik()&&__dr99.salon().startsWith(({m_ibadet:'ibadet',banka:'sarraf',tuccar:'liman',m_zurhane:'zurhane',m_kimiz:'kimiz'})[p]||p)&&__dr99.kut().classList.contains('hz')",arg=p,timeout=15000)
        git();n=ev("()=>__dr99.isaret().length");T.ol(f'{p} {c}: işaretler',n>=1,n)
        r=ev("()=>[...document.querySelectorAll('.dr-g button,.dr-w .tilegrid button:not(.detaybtn),.dr-w [data-a=dunyayaCik]')].filter(b=>b.offsetHeight).map(b=>{const r=b.getBoundingClientRect();return [r.height,r.bottom,b.scrollWidth<=b.clientWidth+1]})");nav=ev("()=>Math.min(...[...document.querySelectorAll('#app [data-a=sekme]')].map(b=>b.getBoundingClientRect().top).filter(t=>t>innerHeight*.7))")
        T.ol(f'{p} {c}: düğmeler çubuğun üstünde, yazı sığar',len(r)>=1 and all(x[0]>=44 and x[1]<=nav and x[2] for x in r),[r,nav])
        for i in range(n):
            git();pg.wait_for_timeout(2500);ad,sec=ev("i=>[__dr99.isaret()[i].b.textContent,__dr99.isaret()[i].s]",i)
            ev("i=>{const O=__dr99.O(),y=__dr99.kut().clientWidth/2/O.cam.z/.97;O.cam.x=Math.max(y,Math.min(1980-y,__dr99.isaret()[i].x))}",i);pg.wait_for_timeout(400)
            ev("()=>{window._tk=[];window._tl||(window._tl=1,addEventListener('click',e=>{const b=e.target.closest('#app .win button:not(.dr-e)');if(b)_tk.push(b)},true))}")
            q=ev("i=>{const r=__dr99.isaret()[i].b.getBoundingClientRect(),k=__dr99.kut().getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.top>=k.top&&r.bottom<=k.bottom]}",i);ev("s=>{window._hd=document.querySelector('#app .win '+s)}",sec);ev("()=>document.querySelectorAll('#nf193,#tk191').forEach(e=>e.remove())");pg.mouse.click(q[0],q[1]);pg.wait_for_timeout(300)
            tam=ev("()=>_tk.length===1&&_tk[0]===_hd")
            if not tam:   # oyun bazı düğmelerin tıklamasını kendi yakalar (han): açılan yer aynı mı
                pg.wait_for_timeout(300);a=str(ev(IM));git();ev("s=>document.querySelector('#app .win '+s).click()",sec);pg.wait_for_timeout(600);tam=a==str(ev(IM)) and 'True' not in a
            T.ol(f'{p} {c}: {ad} işareti kendi düğmesine basar',q[2] and tam,[q,ev("()=>_tk.map(b=>b.textContent)")])
        git();ev("()=>{const d=document.createElement('div');d.id='dv67';d.style.cssText='position:fixed;left:10px;right:10px;bottom:60px;height:90px';document.body.append(d)}");pg.wait_for_timeout(600)
        T.ol(f'{p} {c}: davet düğmeleri örtmez',ev("()=>{const r=document.getElementById('dv67').getBoundingClientRect().bottom<=document.querySelector('.dr-g,.dr-w .tilegrid,.dr-w [data-a=dunyayaCik]').getBoundingClientRect().top;document.getElementById('dv67').remove();return r}"))
