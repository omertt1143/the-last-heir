#!/usr/bin/env python3
"""26 Aralık kalan işler, bölüm 3 (C): kuşatma atışları, acemi sayacı, sefer, hancı uyarısı, eski eş, yarım hikâye, rütbe namı, küçükler."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=([int(x) for x in sys.argv[1:] if x.isdigit()]+[414,736])[:2]
with basla('/tmp/kalan3',W,H) as t:
    pg,ol=t.pg,t.ol
    t.kur();pg.evaluate("()=>{window.__S0=JSON.stringify(S);}")
    def sor(ad,js):
        pg.evaluate("()=>{S=JSON.parse(window.__S0);render();}")
        try:r=pg.evaluate("()=>{const bas=(o)=>{const b=document.createElement('button');Object.assign(b.dataset,o);return b;};"+js+"}")
        except Exception as e:r=str(e)[:200]
        ol(ad,r is True,r)
    sor('günlük turnuva düellosu acemi sayacına girer',"S.rp229d=0;S.gt239a={t:'tek',c:S.sehir,tur:0,bitti:false,rakip:['a','b','c'],sans:null};S.duello={tip:'trn239',ad:'a',t239:{m:'trn'},can:0,canMax:100,kayit:[]};duelloBitir(false);S.duello=null;return S.rp229d===1||S.rp229d;")
    sor('yarıda kalan sefer yazılır',"S.ordu={acemi:80};orduSay();S.stok.bugday=999;S.sf143=Object.assign(S.sf143||{},{vas:{},kont:{},z:0});const g=gunIsle;let n=0;gunIsle=function(){n++;S.gun++;if(n===3)S.enc={tip:'haydut',ad:'X',sayi:5,metin:'m'};};try{krlTik('krl',bas({t:'sf143',k:'sefer',v:'meydan'}));}finally{gunIsle=g;S.enc=null;}return /3 gün sonra sefer yarıda kaldı/.test(JSON.stringify(S.gunluk))||n;")
    sor('hancının uyarısı oyuncuya görünür',"S.yeralti=Object.assign(S.yeralti||{},{heat:80});const o=[],T=toast;toast=m=>{o.push(m);return T(m);};try{gorevKabul('yok');}finally{toast=T;}return /iş vermez\\.$/.test(o[0]||'')||o;")
    sor('soy devralınınca eski eş yoldaş kalmaz',"S.olum={};S.es='e1';S.yoldas=[{ad:'Zeynep',es:'e1',uzm:'siyaset',lvl:1,xp:0},{ad:'Ali',uzm:'dovus',lvl:1,xp:0}];__kurtar203('evlat');return S.yoldas.length===1&&S.yoldas[0].ad==='Ali'||JSON.stringify(S.yoldas);")
    sor('başkasıyla evlenince hancı hikâyesi kapanır',"S.kisiler.push({id:'h1',ad:'Elif',cins:'k',yas:22,sehir:S.sehir,gonul:80,tanis:1,tur:'han'});S.zn67={hanci:{d:'baba',g:S.gun,v:{kid:'h1',ad:'Elif'}}};S.es='e9';gunIsle();const a=S.zn67.hanci.d;S.zn67={hanci:{d:'baba',g:S.gun,v:{kid:'h1',ad:'Elif'}}};S.es='h1';gunIsle();return a==='son'&&S.zn67.hanci.d==='baba'||[a,S.zn67.hanci.d];")
    sor('yazmacı: evliyken nikâh seçeneği çıkmaz',"const s=Object.values(__zn67.ZN).find(z=>z.d&&z.d.nikah&&z.d.kiskan).d.nikah.a.bas[2];const v={evli0:false};S.es='x';const a=[s[0][3](v),s[1][3](v)];S.es=null;const b=[s[0][3](v),s[1][3](v)];return !a[0]&&a[1]&&b[0]&&!b[1]||[a,b];")
    sor('aynı rütbenin namı bir kez',"const F=__vs227f;S.hizmet={tur:'timar',lord:'bursa',bas:0};S.lordIliski.bursa=100;S.vs227={p:{bursa:0},r:0,emir:null,sonEmir:0,ks:null};S.itibar=500;const i=()=>S.itibar;F.pEkle(120);const a=i();F.pEkle(-100);F.pEkle(100);const b=i();F.pEkle(200);const c=i();return a>500&&b===a&&c>b||[a,b,c];")
    sor('liman tüccarı limansız şehirde çıkmaz',"const e=__ol161.OLAY.find(x=>x.id==='h_gumruksuz');S.sehir='istanbul';const a=e.sart();S.sehir='konya';const b=e.sart();return a&&!b||[a,b];")
    sor('kendi şehrindeki muhbir yakalanmaz',"const c=Object.keys(CITIES).find(x=>sahipOf(x)!=='oyuncu');S.is235={m:{[c]:S.gun-900},s:null};const a=__cs91.duser(c);S.mulk[c]={garnizon:20,huzur:60};S.sahip=S.sahip||{};S.sahip[c]='oyuncu';const b=__cs91.duser(c);return a&&!b||[a,b,sahipOf(c)];")
    sor('mektupta ada gelen ek ada uyar',"const o=n=>{S.ad=n;return ['e','im','di'].map(__fl54.benEk).join(' ').replace(/['’]/g,'-');};const r=[o('Ayşe'),o('Kaya'),o('Mehmet'),o('Orhun')];return r.join('|')==='Ayşe-ye Ayşe-m Ayşe-ydi|Kaya-ya Kaya-m Kaya-ydı|Mehmet-e Mehmet-im Mehmet-ti|Orhun-a Orhun-um Orhun-du'||r;")
    r=pg.evaluate("""async()=>{S=JSON.parse(window.__S0);S.panel=null;const d=document.createElement('div');d.innerHTML='<div style="position:fixed;inset:0;z-index:99999"><button aria-label="Kapat">x</button></div>';document.body.appendChild(d);let n=0;d.querySelector('button').onclick=()=>{n=1;d.remove();};
      const h=await (await fetch('index.html')).text(),i=h.indexOf('function gorunur'),j=h.indexOf('var sonGeri');const f=new Function(h.slice(i,j)+';return geriBas;')();const r=f();d.remove();return [r,n];}""")
    ol('Android geri açık pencereyi kapatır',r==[True,1],r)
    # kuşatma: iki atıştan sonra sayfa yenilenince atış hakkı yenilenmez
    KS="""()=>{S=JSON.parse(window.__S0);S.ordu={acemi:200};orduSay();S.panel=null;S.savas=null;S.gorevler=[{id:'k1',tur:'kale',kale:'Deneme Kalesi',garnizon:120,odul:1,son:S.gun+90}];kusatmaBas('k1');S.kusatma.motor214={mancinik:1};S.son=null;render();}"""
    pg.evaluate(KS);pg.wait_for_timeout(1500)
    HAK="()=>[...document.querySelectorAll('[data-kf=nis][data-k=mancinik] small')].map(e=>e.textContent).join()"
    def dov():
        pg.evaluate("()=>{const b=[...document.querySelectorAll('[data-kf]')].find(e=>e.dataset.kf==='gun'||e.dataset.kf==='dov'||/döv/i.test(e.textContent));b&&b.click();}");pg.wait_for_timeout(500);return pg.evaluate(HAK)
    a=dov();pg.evaluate("()=>{const c=S.kusatma;}")
    kn=pg.locator('#kf41 canvas, canvas').first.bounding_box()
    for y in (.30,.36,.42,.25):
        pg.mouse.click(W*.5,H*y);pg.wait_for_timeout(300)
        if pg.evaluate(HAK)!=a:break
    b=pg.evaluate(HAK);k=pg.evaluate("()=>S.kusatma&&JSON.parse(JSON.stringify(S.kusatma))")
    pg.evaluate("(k)=>{window.__K0=k;const o=S;S=JSON.parse(JSON.stringify(o));S.kusatma=null;render();}",k);pg.wait_for_timeout(700)
    pg.evaluate("()=>{S.kusatma=window.__K0;render();}");pg.wait_for_timeout(1200);c=dov()
    ol('kalan atışlar kapatıp açınca durur',a!=b and b==c,[a,b,c])
    pg.evaluate("""()=>{S=JSON.parse(window.__S0);S.ordu={acemi:200};orduSay();S.sf143={kont:{bursa:{n:100,sag:100}},vas:{},z:0};const c=S.sehir;S.mulk={[c]:{garnizon:0,huzur:60,kusat:{k:'ven',bit:S.gun+3,t:120}}};S.sahip=S.sahip||{};S.sahip[c]='oyuncu';S.mod='sehir';S.panel=null;gunIsle=()=>{};if(!__sv50.acik)__sv50.ac(c);}""");pg.wait_for_timeout(800)
    pg.evaluate("()=>{const e=document.querySelector('#savun50 [data-e=kapat]');if(e)e.click();const K=__sv50.K;for(const r in K.sav)K.sav[r]=Math.floor(K.sav[r]/2);const b=document.createElement('button');b.dataset.e='s-duvar';document.getElementById('savun50').appendChild(b);b.click();b.remove();}")  # gece bitti, sabah işi: kayıp yazılır
    for _ in range(24):
        pg.wait_for_timeout(500);n,v=pg.evaluate("()=>[orduSay(),S.sf143.kont.bursa.sag]")
        if n<200:break
    ol('savunmada ölen askerin vassal payı düşer',n<200 and abs(v-n/2)<4,[n,v])
