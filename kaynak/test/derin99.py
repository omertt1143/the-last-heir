#!/usr/bin/env python3
"""Lordun ekranındaki derin resim (oyun_99_derin_resim) ve düğme düzeltmeleri. Kullanım: derin99.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,760)
with basla('/tmp/dr99',W,H) as T:
    pg=T.pg;ev=pg.evaluate;T.kur()
    ev("""()=>{window.gp=(c,p)=>{const k=document.querySelector('#kt79');k&&k.remove();document.querySelectorAll('#al99').forEach(e=>e.remove());if(__sl79.acik())__sl79.kapat();['dv67','sohbet','tanis','olay161','konusma','huzur'].forEach(q=>S[q]=null);const d=document.querySelector('#dv67');d&&d.remove();S.sehir=c;S.mod='sehir';UI.sekme='harita';UI.lordSek=null;UI.m285={};S.panel=p;render();for(let i=0;i<6;i++){const b=[...document.querySelectorAll('#app button')].find(b=>/^Anladım/.test(b.textContent.trim()));if(!b)break;b.click()}S.panel=p;S.olay161=S.dv67=null;render()}}""")
    HZ="()=>__dr99.acik()&&__dr99.L().length&&__dr99.L().every(e=>__dr99.O().var_(e.k))"
    def bekle(s=HZ,ms=9000):
        try:pg.wait_for_function(s,timeout=ms);return True
        except Exception:return False
    for c in('istanbul','tebriz','kefe','viyana','paris','floransa','venedik','wilno','moskova'):
        ev("c=>gp(c,'lord')",c);T.ol(c+': resim açıldı',bekle(),ev("()=>[S.panel,__dr99.uygun(),__dr99.L().map(e=>e.k)]"))
        r=ev("""()=>{const L=__dr99.L().map(e=>e.id),P=__dr99.oku(),B=[...P.querySelectorAll('button')];return {L,ko:B.filter(b=>b.dataset.a==='sohbetAc').length,ta:B.filter(b=>b.dataset.a==='tanisAc').length,vz:B.some(b=>b.dataset.vz89==='konus'),bey:B.some(b=>b.dataset.k==='bey'),kart:!!P.querySelector('.kart79')}}""");i=r['L']
        T.ol(c+': herkes resimde','lord' in i and (not r['vz'] or 'vezir' in i) and (not r['bey'] or 'bey' in i) and (not r['kart'] or 'hanim' in i) and sum(x[:2]=='k:' for x in i)==r['ko'] and sum(x[0]=='m' for x in i)>=r['ta']-1,r)
        o=ev("""()=>{const g=[...document.querySelectorAll('#app .win .m285g button')],k=__dr99.kut().getBoundingClientRect(),n=Math.min(...[...document.querySelectorAll('#app [data-a=sekme]')].map(b=>b.getBoundingClientRect().top).filter(t=>t>innerHeight*.7));return {d:g.length,k:[k.width,k.height].map(Math.round),alt:Math.round(n-Math.max(...g.map(b=>b.getBoundingClientRect().bottom))),tas:g.filter(b=>b.scrollWidth>b.clientWidth+2||b.scrollHeight>b.clientHeight+1).map(b=>b.textContent),cak:g.filter(b=>b.querySelector('i').getBoundingClientRect().bottom>b.querySelector('b').getBoundingClientRect().top+1).map(b=>b.textContent),ic:[...document.querySelectorAll('.tbb button')].filter(b=>b.offsetWidth<44||b.offsetHeight<44).length,yan:document.documentElement.scrollWidth-innerWidth}}""")
        T.ol(c+': düğmeler yerinde, sığıyor',o['d']==3 and o['alt']>=0 and not o['tas'] and not o['cak'] and not o['ic'] and o['yan']<=0,o);pg.wait_for_timeout(1500);T.sh(c)
    ev("()=>gp('viyana','lord')");bekle();pg.wait_for_timeout(1500)
    r=ev("()=>{const r=__dr99.kut().getBoundingClientRect();return [r.x,r.y,r.width,r.height]}");x0=ev("()=>__dr99.O().cam.x")
    pg.mouse.move(r[0]+r[2]*.8,r[1]+80);pg.mouse.down();[pg.mouse.move(r[0]+r[2]*.8-i*10,r[1]+80) for i in range(18)];pg.mouse.up();pg.wait_for_timeout(600);T.ol('kayıyor',ev("()=>__dr99.O().cam.x")>x0+80);T.ol('kaydırma konuşma açmaz',ev("()=>!document.querySelector('#kt79')&&!document.querySelector('.dr-k')"))
    a=ev("()=>__dr99.O().cam.x");ev("()=>render()");pg.wait_for_timeout(200);T.ol('ekran yenilenince yerinde kalır',abs(ev("()=>__dr99.O().cam.x")-a)<40 and bekle())
    # gerçek dokunuş: vezire parmakla
    def dok(i):
        ev("()=>gp('viyana','lord')");bekle();pg.wait_for_timeout(2200);ev("i=>{const e=__dr99.L().find(e=>e.id===i||i==='k'&&e.id.startsWith('k:'));__dr99.O().cam.x=e.x}",i);pg.wait_for_timeout(500);bekle("()=>!document.querySelector('#sl79')",3000)
        p=ev("i=>{const e=__dr99.L().find(e=>e.id===i||i==='k'&&e.id.startsWith('k:')),q=__dr99.kutu(e),r=__dr99.kut().getBoundingClientRect();return [r.x+q.x,r.y+q.ust+(q.alt-q.ust)*.35]}",i);pg.mouse.click(*p);pg.wait_for_timeout(900);T.sh('d_'+i)
    AC="()=>[...document.body.children].filter(e=>e.id!=='app'&&e.id!=='fxk'&&e.offsetHeight>200).map(e=>e.id||e.className)"
    dok('lord');T.ol('lorda dokununca kâtip',ev("()=>!!document.querySelector('#kt79')"),ev(AC));ev("()=>{const L=[...document.querySelectorAll('#kt79 button')];L[L.length-1].click()}");T.ol('kâtipten sonra resim',bekle())
    ev("()=>{window._kb=__sy79.kabul;__sy79.kabul=()=>true}");dok('lord');T.ol('izinliyle lord konuşur',ev("()=>__sl79.acik()"),ev(AC));ev("()=>__sl79.acik()&&__sl79.kapat()");T.ol('konuşma bitince resim',bekle())
    dok('vezir');T.ol('vezir konuşur',ev("()=>!__dr99.acik()||!__dr99.kut().contains(document.elementFromPoint(innerWidth/2,innerHeight*.4))"),ev(AC));ev("()=>{document.querySelectorAll('#yr67').forEach(e=>e.remove())}")
    dok('k');T.ol('kızla sohbet',ev("()=>!!S.sohbet"));ev("()=>{S.sohbet=null;render()}");T.ol('sohbetten sonra resim',bekle())
    dok('bey');T.ol('komutan konuşur',ev("()=>__sl79.acik()"));dok('hanim');T.ol('hanım: not ya da seçenek',ev("()=>!!document.querySelector('.dr-l').textContent||!!document.querySelector('.dr-k')"),ev("()=>[document.querySelector('.dr-l')?.textContent,S.panel,__dr99.acik(),[...document.body.children].map(e=>e.id).join()]"));ev("()=>{__sy79.kabul=_kb}")
    # eski düğmeler
    for s,k in(('[data-t=lord159]',"()=>UI.lordSek==='kisi'||UI.m285.lord"),('[data-t=sl79]',"()=>!!document.querySelector('#kt79')||__sl79.acik()"),('[data-b=m_ibadet]',"()=>S.panel!=='lord'||!__dr99.acik()")):
        ev("()=>gp('viyana','lord')");bekle();pg.wait_for_timeout(300);pg.locator('#app .win .m285g '+s).click();pg.wait_for_timeout(600);T.ol('eski düğme '+s,bool(ev(k)))
    # davet kartı düğmeleri örtmez
    ev("()=>{gp('viyana','lord');const k=document.createElement('div');k.id='dv67';k.innerHTML='<span class=\"y\"></span><p>Bir delikanlı tahta kılıcının kabzasına senin adını kazımış.</p><div><button>Yanına git</button><button>Şimdi değil</button></div>';document.body.append(k)}");pg.wait_for_timeout(1500);T.sh('davet')
    T.ol('davet düğmeleri örtmez',ev("()=>{const a=document.querySelector('#dv67')?.getBoundingClientRect(),g=document.querySelector('#app .win .m285g').getBoundingClientRect();return a?a.bottom<=g.top+1&&a.top>=40:'kart yok'}")==True,ev("()=>{const k=document.querySelector('#dv67'),a=k?.getBoundingClientRect(),g=document.querySelector('#app .win .m285g').getBoundingClientRect();return [k&&k.getAttribute('style'),a&&a.top,a&&a.bottom,g.top,__dr99.acik()]}"));ev("()=>document.querySelector('#dv67')?.remove()")
    ev("()=>gp('bursa','lord')");pg.wait_for_timeout(500);T.ol('kendi sarayında eski sahne',ev("()=>sahipOf('bursa')!=='oyuncu'||!__dr99.acik()"))
    ev("()=>gp('viyana','demirci')");pg.wait_for_timeout(300);T.ol('başka ekrana karışmaz',ev("()=>!__dr99.acik()&&!document.querySelector('.dr-w')"));T.ol('ekran kartı boşalır',bekle("()=>!__dr99.O()",26000));ev("()=>gp('viyana','lord')");T.ol('yeniden kurulur',bekle())
