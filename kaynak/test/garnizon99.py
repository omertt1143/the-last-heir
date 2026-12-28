#!/usr/bin/env python3
"""Çalışan garnizon (oyun_99_garnizon): asker yazma, talim, yol devriyesi, savunma, gider, koruma, ekran, eski kayıt. Kullanım: garnizon99.py [en boy]. Resimler /tmp/gr99"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SIF=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'yorgun99.py'),encoding='utf8').read().split('SIF="""')[1].split('"""')[0]
with basla('/tmp/gr99',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur();W8=pg.wait_for_timeout;js=lambda k:pg.evaluate("()=>{const R=__gr99,M=S.mulk.bursa;"+k+"}")
    def kur(g=100,**o):
        pg.evaluate(SIF,o);js("S.diplo={};S.ceteler=[];Object.values(S.mulk).forEach(m=>{m.garnizon=%d;m.huzur=60});S.gun=399;S.yeralti=null;"%g)
    HAFTA="const h=n=>{for(let i=0;i<n*7;i++){S.gun++;R.gun();}};"
    kur();ol('dokunulmayan garnizon kayda yazılmaz',js("R.gun();return !M.gr"))
    s0=js("return [mulkSavunma('bursa'),sehirGider('bursa')]")
    g=js(HAFTA+"R.ac('bursa','yaz');const p=S.para,y=R.YAZ('bursa');h(3);return [M.garnizon,y,p-S.para,M.huzur,S.raporlar[0].m]");ol('haftada asker yazılıyor, parası ve huzuru düşüyor',g[0]==100+3*g[1] and g[2]==3*g[1]*6 and g[3]==57,g);print('  ',g[4])
    g=js(HAFTA+"M.huzur=44;const a=M.garnizon,e=R.engel('bursa');h(1);M.huzur=60;S.para=10;const e2=R.engel('bursa');S.para=9000;M.kusat={k:'ven',t:10,bit:9999};const e3=R.engel('bursa');M.kusat=null;M.garnizon=200;M.gr.hd=200;return [a===M.garnizon||M.garnizon===200,e,e2,e3,R.engel('bursa')]");ol('yazmanın durduğu yerler söyleniyor',all(g),g)
    g=js(HAFTA+"M.garnizon=196;M.gr.hd=200;h(3);return M.garnizon");ol('hedefi aşmıyor',g==200,g)
    kur();g=js(HAFTA+"R.ac('bursa','tal');const d=sehirGider('bursa');h(10);return [M.gr.tl,mulkSavunma('bursa'),d]");ol('talim savunmayı artırıyor, gideri yazılıyor',g[0]==30 and g[1]>s0[0] and g[2]==s0[1]+30,[g,s0])
    g=js("M.gr.tl=100;const o=S.sehir;S.sehir='izmir';const a=mulkSavunma('bursa');M.gr.tl=0;const b=mulkSavunma('bursa');S.sehir=o;return a/b");ol('tam talim en çok %40',1.3<g<=1.41,g)
    g=js("const s=[];[10,50,90].forEach(t=>{M.gr.tl=t;S.ordu={};s.push(R.al('bursa',10)+' = '+orduSay())});S.ordu={azap:60};orduSay();return s");ol('alınan asker talime göre',all(x.endswith('= 10') for x in g) and 'acemi' in g[0] and 'yeniçeri' in g[2],g);print('  ',g)
    g=js(HAFTA+"M.gr={tl:60,yaz:1,hd:400};h(1);return M.gr.tl");ol('yeni gelen talimi seyreltir',50<g<59,g)
    # devriye
    kur(30);ol('az askerle devriye çıkmaz',js("R.ac('bursa','dev');return !R.cikar('bursa')"))
    kur();g=js("const B=CITIES.bursa,q=(id,n,x)=>S.ceteler.push({id,c:'bursa',x:B.x+x,y:B.y,sayi:n,ad:'x',dog:S.gun,omur:90});R.ac('bursa','dev');q('cete_a',10,5);q('cete_b',60,6);q('cete_c',9,40);q('cete_d',8,3);S.ceteler[3].gorev='g1';for(let i=0;i<10;i++){S.gun++;R.gun();}return [S.ceteler.map(c=>c.id),R.devN('bursa')]");ol('yalnız yakındaki küçük çeteyi dağıtır, göreve dokunmaz',g[0]==['cete_b','cete_c','cete_d'],g)
    g=js("const B=CITIES.bursa;return [R.korur(B.x+5,B.y,20),R.korur(B.x+5,B.y,31),R.korur(B.x+30,B.y,5),komsular('bursa').some(k=>yolHaydutlu('bursa',k))]");ol('yolları korur, büyüğüne gücü yetmez',g==['bursa',None,None,False],g)
    g=js("const L=[];for(let i=0;i<14;i++){S.gun++;R.gun();const y=M.gr.y;L.push(y.from+'>'+y.to)}return [...new Set(L)]");ol('komşulara gidip dönüyor',len(g)>=3 and all('bursa' in x for x in g),g)
    g=js("M.kusat={k:'ven',t:10,bit:9999};const a=R.cikar('bursa');R.gun();const y=M.gr.y;M.kusat=null;return [a,y]");ol('kuşatmada surlara döner',g==[False,None],g)
    # reis köy yakamaz
    g=js("const Y=Object.values(YER).filter(y=>y.tur==='koy').sort((a,b)=>Math.hypot(a.x-CITIES.bursa.x,a.y-CITIES.bursa.y)-Math.hypot(b.x-CITIES.bursa.x,b.y-CITIES.bursa.y))[0];M.garnizon=300;M.gr.dev=1;const a=!!R.korur(Y.x,Y.y,100,2);return [a,!!R.korur(Y.x,Y.y,130,2),Math.hypot(Y.x-CITIES.bursa.x,Y.y-CITIES.bursa.y)]");ol('köyü reisten korur, çok büyüğünden koruyamaz',g[0] and not g[1],g)
    # ekran
    kur(devlet=1);js("M.garnizon=180;M.gr=null;delete M.gr;R.ac('bursa','yaz');R.ac('bursa','tal');R.ac('bursa','dev');M.gr.tl=46;S.panel=null;UI.sekme='krallik';UI.krlSek='ozet';UI.krlSehir='bursa';UI.kr99s='asker';render();");W8(600);T.sh('sayfa')
    SIG="()=>{const n=document.querySelector('#nav'),a=n?n.getBoundingClientRect().top:innerHeight;return [...document.querySelectorAll('#app .win button,#app .win p')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.bottom>a+1||r.right>innerWidth+1||r.left<-1||e.scrollWidth>e.clientWidth+3)}).map(e=>e.textContent.slice(0,40))}"
    x=pg.evaluate(SIG);ol('bulunduğun şehirde sığıyor',not x,x);print('  ',pg.evaluate("document.querySelector('.gr99n').innerText"))
    ol('masraf ve kalan para yazıyor',pg.evaluate("(()=>{const t=document.querySelector('#app').innerText;return t.includes('Kasana haftada')&&t.includes('dolunca haftada 160')})()"))
    pg.evaluate("document.querySelector('[data-gr99^=hd]').click()");ol('hedefe dokununca değişiyor',js("return M.gr.hd")==300,js("return M.gr.hd"))
    pg.evaluate("document.querySelector('[data-gr99^=hep]').click()");g=js("return ['izmir','ankara'].map(c=>[S.mulk[c].gr.yaz,S.mulk[c].gr.tal,S.mulk[c].gr.dev,S.mulk[c].gr.hd])");ol('hepsine uygulanıyor',g==[[1,1,1,300]]*2,g)
    js("UI.krlSehir='izmir';render()");W8(500);T.sh('uzak');x=pg.evaluate(SIG);ol('uzak şehirde sığıyor',not x,x)
    js("UI.kr99s=null;render()");W8(300);ol('şehir sayfasında talim yazıyor',pg.evaluate("document.querySelector('#app').innerText.includes('asker')"))
    # harita
    js("UI.sekme='harita';S.mod='dunya';UI.krlSehir=null;R.gun();render()");pg.wait_for_function('window.__glHarita',timeout=30000);js("S.gun++;R.gun();render()");W8(2500)
    g=pg.evaluate("()=>{const u=__glHarita.birimler;return Object.keys(u).filter(k=>k.startsWith('dv_'))}");ol('devriyeler haritada yürüyor',len(g)==3,g)
    pg.evaluate("()=>{document.querySelectorAll('#bl79,#sm36,#np169k').forEach(e=>e.remove());const G=__glHarita,u=G.birimler.dv_bursa.spr,z=G.cam.z;G.cam.x=200-u.x*z;G.cam.y=300-u.y*z;}");pg.mouse.move(200,560);pg.mouse.down();[pg.mouse.move(200+i,560) for i in range(1,16)];W8(400);pg.mouse.up();W8(700);T.sh('harita')
    pg.evaluate("__yh169.kartAc('dv_bursa')");W8(200);g=pg.evaluate("(document.querySelector('#np169k')||{}).innerText");ol('devriyeye dokununca kart',g and 'atlı' in g,g)
