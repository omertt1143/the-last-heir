"""Olay pencerelerinin resmi (oyun_94): her pencere sahnesiyle, kişisi olan yüzüyle açılır, ekrana sığar, düğmesi çalışır."""
import sys,json
sys.path.insert(0,__file__.rsplit('/',1)[0])
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
TEM="const T94=()=>{S.hikayeKart=null;S.kart208=[];S.esir207=null;UI.dv207=null;S.ilt220=null;S.kr226=null;S.son=null;S.enc=null;S.olay161=null;S.dv67=null;document.querySelectorAll('#bl207,#bl208,#sr210,#sy220,#cg222,#nr225,#kr226,#vs227,#ki237,#mo239,#np169k,#dv67').forEach(e=>e.remove());};T94();"
YL="S.yoldas=[{ad:'Rotmistrz Piotr',uzm:'taktik',ucret:3,lvl:2},{ad:'Bayezid Çavuş',uzm:'dovus',ucret:3,lvl:3}];"
K=[(f'yoldas_{k}','bl208',YL+f"S.kart208=[{{tip:'yoldas',y:'Rotmistrz Piotr',k:'{k}',gun:S.gun}}];render();",1) for k in ('ucret','ayril','evlen','timar')]
K+=[('baris','bl208',"S.mulk=S.mulk||{};S.kart208=[{tip:'baris',k:'leh',y:'esit',gun:S.gun}];render();",1),('ilan','bl208',"S.kart208=[{tip:'ilan',k:'ven'}];render();",1),
 ('esir','bl207',"S.esir207={kim:'Eğri çetesi',gun:S.gun,kayip:80,deneme:0};render();",None),('devriye','bl207',YL+"UI.dv207=1;render();",0),
 ('iltica','sy220',"S.devlet=S.devlet||{ad:'Deneme'};S.ilt220={c:'belgrad'};render();",1),
 ('ordu','np169k',"const D=__yh169.N();__yh169.kur&&!D.or.length&&__yh169.kur();const p=D.or.find(x=>x.lord)||D.or[0];__yh169.kartAc(p.id);",1),
 ('kervan','np169k',"const D=__yh169.N();__yh169.kartAc(D.kv[0].id);",0),
 ('pusu','kr226',"__kriz226('pusu',{n:12});",None),('yangin','kr226',"__kriz226('yangin',{c:'bursa'});",None)]
with basla('/tmp/pn94',W,H) as t:
    p=t.pg;t.kur();p.evaluate("S.mod='sehir';S.panel=null;S.aktif=null;S.tanisYarim=null;")
    for ad,i,js,yuz in K:
        try:p.evaluate("()=>{"+TEM+js+"}")
        except Exception as e:t.ol(ad,False,str(e)[:300]);continue
        p.wait_for_timeout(450)
        d=p.evaluate("(i)=>{const o=document.getElementById(i);if(!o)return null;const k=o.firstElementChild,r=k.getBoundingClientRect(),g=k.querySelector('.g94');const u=g&&/url\\(\"?([^\")]+)/.exec(getComputedStyle(g).backgroundImage);return {ust:r.top,alt:r.bottom,h:innerHeight,g:g&&g.offsetHeight,u:u&&u[1],y:g?g.querySelectorAll('.yz>span svg,.yz>span img').length:0,kucuk:[...k.querySelectorAll('p,button,small')].filter(e=>parseFloat(getComputedStyle(e).fontSize)<13).length};}",i)
        t.sh(ad)
        if not d:t.ol(ad,False,'pencere yok');continue
        ok=d['ust']>=0 and d['alt']<=d['h'] and not d['kucuk'] and (yuz is None or (d['g'] and d['g']>=100 and (d['y']>=1)==bool(yuz)))
        if ok and d['u']:ok=p.evaluate("u=>fetch(u).then(r=>r.ok)",d['u'])
        t.ol(ad,ok,json.dumps(d))
    # yeniden çizimde resim kaybolmaz, düğme çalışır
    p.evaluate("()=>{"+TEM+YL+"S.para=9999;S.kart208=[{tip:'yoldas',y:'Rotmistrz Piotr',k:'evlen',gun:S.gun}];render();}");p.wait_for_timeout(200)
    p.evaluate("render();render();");p.wait_for_timeout(200)
    t.ol('yeniden çizimde tek resim',p.evaluate("document.querySelectorAll('#bl208 .g94').length")==1)
    p.click('#bl208 [data-b8]');p.wait_for_timeout(300);t.ol('düğme pencereyi kapatır',p.evaluate("!document.getElementById('bl208')&&!!S.son"))
