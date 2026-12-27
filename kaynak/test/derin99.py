#!/usr/bin/env python3
"""Lordun ekranındaki derin resim (oyun_99_derin_resim) ve düğme düzeltmeleri. Kullanım: derin99.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,760)
with basla('/tmp/dr99',W,H) as T:
    pg=T.pg;ev=pg.evaluate;T.kur()
    ev("""()=>{window.gp=(c,p)=>{const k=document.querySelector('#kt79');k&&k.remove();document.querySelectorAll('#al99').forEach(e=>e.remove());if(__sl79.acik())__sl79.kapat();['dv67','sohbet','tanis','olay161','konusma','huzur'].forEach(q=>S[q]=null);const d=document.querySelector('#dv67');d&&d.remove();S.sehir=c;S.mod='sehir';UI.sekme='harita';UI.lordSek=null;UI.m285={};S.panel=p;render();for(let i=0;i<6;i++){const b=[...document.querySelectorAll('#app button')].find(b=>/^Anladım/.test(b.textContent.trim()));if(!b)break;b.click()}S.panel=p;S.olay161=S.dv67=null;render()}}""")
    HZ="()=>__dr99.acik()&&__dr99.isaret().length===2&&__dr99.kut().classList.contains('hz')"
    def bekle(s=HZ,ms=9000):
        try:pg.wait_for_function(s,timeout=ms);return True
        except Exception:return False
    SL=dict(istanbul='dogu',tebriz='iran',bahcesaray='kirim',viyana='bati',paris='fransa',floransa='floransa',venedik='venedik',wilno='leh',moskova='rus')
    for c in('istanbul','tebriz','bahcesaray','viyana','paris','floransa','venedik','wilno','moskova'):
        ev("c=>gp(c,'lord')",c);y=SL[c];T.ol(c+': resim açıldı',bekle("()=>__dr99.salon()==='salon_"+y+"'&&("+HZ+")()"),ev("()=>[S.panel,__dr99.uygun(),__dr99.salon()]"))
        o=ev("""()=>{const g=[...document.querySelectorAll('#app .win .m285g button')],k=__dr99.kut().getBoundingClientRect(),n=Math.min(...[...document.querySelectorAll('#app [data-a=sekme]')].map(b=>b.getBoundingClientRect().top).filter(t=>t>innerHeight*.7));return {d:g.length,k:[k.width,k.height].map(Math.round),alt:Math.round(n-Math.max(...g.map(b=>b.getBoundingClientRect().bottom))),tas:g.filter(b=>b.scrollWidth>b.clientWidth+2||b.scrollHeight>b.clientHeight+1).map(b=>b.textContent),cak:g.filter(b=>b.querySelector('i').getBoundingClientRect().bottom>b.querySelector('b').getBoundingClientRect().top+1).map(b=>b.textContent),ic:[...document.querySelectorAll('.tbb button')].filter(b=>b.offsetWidth<44||b.offsetHeight<44).length,yan:document.documentElement.scrollWidth-innerWidth}}""")
        T.ol(c+': düğmeler yerinde, sığıyor',o['d']==3 and o['alt']>=0 and not o['tas'] and not o['cak'] and not o['ic'] and o['yan']<=0,o);pg.wait_for_timeout(1500);T.sh(c)
    ev("()=>gp('viyana','lord')");bekle();pg.wait_for_timeout(1500)
    r=ev("()=>{const r=__dr99.kut().getBoundingClientRect();return [r.x,r.y,r.width,r.height]}");x0=ev("()=>__dr99.O().cam.x")
    pg.mouse.move(r[0]+r[2]*.8,r[1]+80);pg.mouse.down();[pg.mouse.move(r[0]+r[2]*.8-i*10,r[1]+80) for i in range(18)];pg.mouse.up();pg.wait_for_timeout(600);T.ol('kayıyor',ev("()=>__dr99.O().cam.x")>x0+80);T.ol('kaydırma konuşma açmaz',ev("()=>!document.querySelector('#kt79')"))
    a=ev("()=>__dr99.O().cam.x");ev("()=>render()");pg.wait_for_timeout(200);T.ol('ekran yenilenince yerinde kalır',abs(ev("()=>__dr99.O().cam.x")-a)<40 and bekle())
    ev("()=>gp('viyana','lord')");bekle();pg.wait_for_function("()=>{const x=__dr99.O().cam.x,d=x===window._sx;window._sx=x;return d}",polling=700,timeout=20000);ev("()=>{__dr99.O().cam.x=900}");pg.wait_for_timeout(400);r=ev("()=>{const r=__dr99.isaret()[0].b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}");x0=ev("()=>__dr99.O().cam.x")
    pg.mouse.move(*r);pg.mouse.down();[pg.mouse.move(r[0]-i*8,r[1]) for i in range(16)];pg.mouse.up();pg.wait_for_timeout(500);T.ol('işaretin üstünden de kayar, açmaz',ev("()=>__dr99.O().cam.x")>x0+60 and ev("()=>!document.querySelector('#kt79')&&!__sl79.acik()"),[r,x0,ev("()=>[__dr99.O().cam.x,!!document.querySelector('#kt79'),__sl79.acik(),document.querySelector('#dv67')?.textContent,S.panel]")])
    # resimdeki işaretlere parmakla
    for i,k in((0,"()=>!!document.querySelector('#kt79')||__sl79.acik()"),(1,"()=>UI.lordSek==='kisi'||UI.m285.lord")):
        for c in SL:
            ev("c=>gp(c,'lord')",c);bekle("()=>__dr99.salon()==='salon_"+SL[c]+"'&&("+HZ+")()");pg.wait_for_timeout(2600);ev("i=>{const O=__dr99.O(),y=__dr99.kut().clientWidth/2/O.cam.z/.97;O.cam.x=Math.max(y,Math.min(1980-y,__dr99.isaret()[i].x))}",i);pg.wait_for_timeout(400)
            p=ev("i=>{const r=__dr99.isaret()[i].b.getBoundingClientRect(),k=__dr99.kut().getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.top>=k.top&&r.bottom<=k.bottom&&r.left>=k.left&&r.right<=k.right,r.width>=44&&r.height>=44]}",i);T.ol(c+f': işaret {i} resmin içinde, büyük',p[2] and p[3],p);pg.mouse.click(p[0],p[1]);pg.wait_for_timeout(500);T.ol(c+f': işaret {i} açar',bool(ev(k)),ev("()=>[S.panel,UI.lordSek,document.body.lastElementChild.id]"))
    # eski düğmeler
    for s,k in(('[data-t=lord159]',"()=>UI.lordSek==='kisi'||UI.m285.lord"),('[data-t=sl79]',"()=>!!document.querySelector('#kt79')||__sl79.acik()"),('[data-b=m_ibadet]',"()=>S.panel!=='lord'||!__dr99.acik()")):
        ev("()=>gp('viyana','lord')");bekle();pg.wait_for_timeout(300);pg.locator('#app .win .m285g '+s).click();pg.wait_for_timeout(600);T.ol('eski düğme '+s,bool(ev(k)))
    # davet kartı düğmeleri örtmez
    ev("()=>{gp('viyana','lord');const k=document.createElement('div');k.id='dv67';k.innerHTML='<span class=\"y\"></span><p>Bir delikanlı tahta kılıcının kabzasına senin adını kazımış.</p><div><button>Yanına git</button><button>Şimdi değil</button></div>';document.body.append(k)}");pg.wait_for_timeout(1500);T.sh('davet')
    T.ol('davet düğmeleri örtmez',ev("()=>{const a=document.querySelector('#dv67')?.getBoundingClientRect(),g=document.querySelector('#app .win .m285g').getBoundingClientRect();return a?a.bottom<=g.top+1&&a.top>=40:'kart yok'}")==True,ev("()=>{const k=document.querySelector('#dv67'),a=k?.getBoundingClientRect(),g=document.querySelector('#app .win .m285g').getBoundingClientRect();return [k&&k.getAttribute('style'),a&&a.top,a&&a.bottom,g.top,__dr99.acik()]}"));ev("()=>document.querySelector('#dv67')?.remove()")
    ev("()=>gp('bursa','lord')");pg.wait_for_timeout(500);T.ol('kendi sarayında eski sahne',ev("()=>sahipOf('bursa')!=='oyuncu'||!__dr99.acik()"))
    ev("()=>gp('viyana','demirci')");pg.wait_for_timeout(300);T.ol('başka ekrana karışmaz',ev("()=>!__dr99.acik()&&!document.querySelector('.dr-w')"));T.ol('ekran kartı boşalır',bekle("()=>!__dr99.O()",26000));ev("()=>gp('viyana','lord')");T.ol('yeniden kurulur',bekle())
