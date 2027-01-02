"""Ömer'in 26 Aralık videosu: varınca harita menüsü, kısa dönüş yolu, dururken yürüyen çete/kervan/ordu, asker resmi."""
import sys,os
os.environ.setdefault('H3YOK','1')  # süre ölçer; ekran kartsız makinede 3 boyutlu harita yavaş çizilir
sys.path.insert(0,__file__.rsplit('/',1)[0])
from ortak70 import basla
with basla('/tmp/v94',*( (int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736))) as t:
    p=t.pg;t.kur();p.evaluate("()=>{S.rp229z=null;S.rp229serbest=1;S.mod='dunya';S.sehir='konya';S.panel=null;S.hedef=null;S.aktif=null;S.stok.bugday=60;S.ceteler=(S.ceteler||[]).slice(0,40);S.hikayeKart=null;__yh169.kur();UI.sekme='harita';render();}");p.wait_for_timeout(2500)
    NB="()=>{const a={};(S.npc169?S.npc169.kv.concat(S.npc169.or):[]).forEach(x=>a[x.id]=x.t);return a;}"
    a=p.evaluate(NB);p.wait_for_timeout(3000);b=p.evaluate(NB)
    t.ol('dururken kervan ve ordular yürür',len(a)>5 and sum(b[k]>a[k] for k in a if k in b)>len(a)*.5,str(list(a.items())[:3])+str(list(b.items())[:3]))
    im=[]
    for i in range(6):p.wait_for_timeout(700);t.sh(f'dur{i}')
    p.evaluate("()=>{const C=CITIES.konya;S.ceteler=[0,1,2].map(i=>({id:'cete_t'+i,c:'konya',x:C.x-5+i*5,y:C.y+[-6,6.5,-7][i],sayi:[8,25,45][i],ad:'Deneme',dog:S.gun,omur:99}));ceteSenkron();__ss93&&__ss93.ac(C.x,C.y);}");p.wait_for_timeout(1800)
    for i in range(6):t.sh(f'cete{i}');p.wait_for_timeout(900)
    p.evaluate("()=>{S.ceteler=[];ceteSenkron();}")
    yol="(h)=>{UI.hiz=1;S.hedef=null;S.aktif=null;isBaslat({tur:'yol',from:S.sehir,to:h[0],gun:h[1],sure:h[1]*5,encBakildi:true,encAt:9,duraklar:[],fromXY:h[2]||undefined});}"
    p.evaluate("()=>{S.mod='dunya';}");p.evaluate("window.__yt78&&(__yt78.yol=()=>false,__yt78.mola=()=>false)");p.evaluate(yol,['halep',2,None]);p.wait_for_timeout(300);p.evaluate("UI.hiz=6");p.wait_for_function("!S.aktif",timeout=30000);p.wait_for_timeout(60);t.sh('varis0');t.ol('şehir kapısı canlandırması çıkmaz',p.evaluate("!document.querySelector('.kapiL,.kapi-l,#kapi:not([hidden])')"));p.wait_for_timeout(500);t.sh('varis')
    d=p.evaluate("({mod:S.mod,c:S.sehir,m:!!document.getElementById('sm36'),son:S.son&&S.son.metin,p:S.panel,dv:!!S.dv67,hk:JSON.stringify(S.hikayeKart||0).slice(0,150),og:[S.rp229z,S.rp229serbest],en:!!(S.enc||S.konusma||S.sohbet)})")
    t.ol('varınca haritada şehir menüsü',d['mod']=='dunya' and d['c']=='halep' and d['m'],str(d))
    p.evaluate("()=>{const A=CITIES.halep;"+"("+yol+")(['halep',1,{x:A.x-.6,y:A.y-.5}]);}");z=p.evaluate("()=>new Promise(r=>{const t=performance.now(),i=setInterval(()=>{if(!S.aktif){clearInterval(i);r(performance.now()-t);}},30)})")
    t.ol('şehrin dibinden dönüş bekletmez',z<2600,str(z))
    p.evaluate("()=>{S.niyet211={c:'konya',p:'han'};S.mod='dunya';UI.sm36=null;}");p.evaluate(yol,['konya',1,None]);p.wait_for_timeout(200);p.evaluate("UI.hiz=6");p.wait_for_timeout(4000);p.wait_for_timeout(500)
    t.ol('seçilen yer yine açılır',p.evaluate("S.mod==='sehir'&&S.panel==='han'"),str(p.evaluate("JSON.stringify([S.mod,S.panel,S.sehir,S.niyet211,UI.hiz,S.aktif&&[S.aktif.p,S.aktif.sure,S.aktif.durdu],S.enc&&S.enc.tip,!!S.yerOlay,!!S.konusma,S.olay161&&1])")))
    p.evaluate("()=>{S.mod='sehir';S.panel='arena';UI.arenaSek='asker';UI.arenaAna284=false;S.para=5000;render();render();}");p.wait_for_timeout(500);t.sh('asker')
    t.ol('asker resmi küçük parça',p.evaluate("[...document.querySelectorAll('#app .ask34')].every(e=>/data:image/.test(e.style.backgroundImage))&&!!document.querySelector('#app .ask34')"))
    u=p.evaluate("()=>{isBaslat({tur:'yol',from:'istanbul',to:'edirne',gun:6,sure:9,encBakildi:true,duraklar:[]});return new Promise(r=>setTimeout(()=>{const x=S.aktif.sure;S.aktif=null;render();r(x);},400));}");t.ol('normal yolda gün 5 saniye',u>=30,str(u))
