"""Ev hâli (oyun_99_evhali): eş evde ev kıyafetiyle karşılıyor ve konuşuyor mu, lordun hanımı gizli buluşmaya öyle geliyor mu, dışarıda ve evli olmayanda eski görünüş duruyor mu.
python3 kaynak/test/evhali99.py [en boy]   → TEMİZ bitmeli. Ekranlar /tmp/eh99/"""
import sys,os,glob
from ortak70 import basla,K
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
with basla('/tmp/eh99',W,H) as t:
    pg=t.pg;ol=t.ol;ev=pg.evaluate
    v=ev("()=>[Object.keys(__evh99.V),__evh99.HUY]");yok=[f'{k}_ev{i}' for k in v[0] for i in(1,2,3,4) for y in('docs','www') if not os.path.exists(f'{K}/{y}/por/boy/{k}_ev{i}.webp')];ol(f'{len(v[0])} hanımın dört kıyafeti de yerinde',not yok,yok[:5])
    ol('listedekilerin hepsinin asıl figürü var',ev("()=>Object.keys(__evh99.V).filter(k=>!__bd99.V[k])")==[])
    KUR="""(o)=>{UI.modal=null;S.mod='sehir';S.aktif=null;S.sehir='istanbul';S.panel=null;S.olay161=null;S.konusma=null;const L=S.kisiler.filter(k=>k.cins==='k'&&k.tur!=='dul');let k=L[0];
      for(let i=0;i<400;i++){k.id='evt'+i;const p=portre({tip:'kiz',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,uid:'x'}),a=__bd99.ad(p);if(a&&!!__evh99.V[a]===o.var&&(!o.huy||__evh99.HUY[a]===o.huy)){window.__ad=a;break;}}
      k.sehir='istanbul';k.tanis=true;k.gonul=o.gonul;k.evli=true;S.es=k.id;S.evl=null;S.yas=30;S.ev2={c:'istanbul',sv:2,oda:6,mor:0};window.__kk=k.id;UI.evSek=null;S.panel=o.panel||null;render();return [window.__ad,k.ad];}"""
    for huy in('c','u'):
        t.kur();ev(KUR,dict(var=True,huy=huy,gonul=82,panel='evim'));pg.wait_for_timeout(500)
        for _ in range(3):
            if pg.locator('text=Anladım').count():pg.locator('text=Anladım').first.click(force=True);pg.wait_for_timeout(300)
        a=ev(KUR,dict(var=True,huy=huy,gonul=82,panel='evim'));pg.wait_for_timeout(900);t.sh('karsilama_'+huy);r=ev("()=>{const e=document.querySelector('.kar99'),i=e&&e.querySelector('img');return e&&[i.getAttribute('src'),i.naturalWidth,e.querySelector('p').textContent,e.querySelector('.fg99').getBoundingClientRect().height>200?e.getBoundingClientRect().height:0,document.querySelectorAll('.ev83 .evb').length]}")
        ol(f'{huy}: eve girince ev kıyafetiyle karşılar',bool(r) and '_ev' in r[0] and r[1]>0 and r[3]>110 and r[4]>=7,r)
        try:pg.wait_for_function("()=>document.querySelector('.kar99.cp99h>.fg99>#cp99 canvas')&&/_ev\\d$/.test(__cp99.hal.ad)",timeout=20000);c=True
        except Exception:c=False
        x=ev("()=>{const f=document.querySelector('.fg99>.bdn99'),k=document.querySelector('#cp99');if(!k)return null;const a=f.getBoundingClientRect(),b=k.getBoundingClientRect();return [getComputedStyle(f).visibility,Math.abs(a.bottom-b.bottom)<2,b.width>a.width,__cp99.hal.tam.length>5]}");ol('karşılayan eşin yüzü canlanır, sözü ağzıyla akar',c and x==['hidden',True,True,True],(c,x,ev("()=>__cp99.hal")));pg.wait_for_timeout(1500);t.sh('canli_'+huy)
        s=ev("()=>[...document.querySelectorAll('.ev83 .evb,.kar99 p')].filter(e=>{const r=e.getBoundingClientRect();return r.bottom>innerHeight+1||r.right>innerWidth+1||r.left<-1}).length");ol('ekrana sığar',s==0,s)
        ev("()=>{const w=__fl54.kim('k:'+__kk);UI.a52es=__kk;__fl54.kisiAc(w,'y');}");pg.wait_for_timeout(1500);t.sh('konusma_'+huy);r=ev("()=>{const i=document.querySelector('#fl54 .bdn99');return i&&[i.getAttribute('src'),i.naturalWidth,getComputedStyle(i).visibility]}");ol('evde konuşurken ev kıyafeti',bool(r) and '_ev' in r[0] and r[1]>0 and (r[2]=='visible' or ev("()=>/_ev\\d$/.test(__cp99.hal.ad)&&__cp99.hal.hazir")),r);pg.locator('#fl54 [data-f="kapat"]').first.click();pg.wait_for_timeout(300)
    g=set()
    for i in range(4):g.add(ev("(i)=>{S.gun=300+i*3;return __evh99.ad(__ad);}",i))
    ol('dört kıyafetin de yüz ölçüsü var',ev("()=>Object.keys(__evh99.V).every(k=>[1,2,3,4].every(i=>CANLI_PORTRE_VERI[k+'_ev'+i]))"));ol('kıyafet üç günde bir değişir, dördü de gelir',len(g)==4,g)
    t.kur();ev(KUR,dict(var=True,huy='c',gonul=20,panel='evim'));pg.wait_for_timeout(500);x=ev("()=>document.querySelector('.kar99 p').textContent");ol('gönlü düşükse sitemlidir',any(q in x for q in('mutfakta','üzülürüm','Yorgunum')),x)
    t.kur();ev(KUR,dict(var=False,gonul=80,panel='evim'));pg.wait_for_timeout(700);r=ev("()=>{const i=document.querySelector('.kar99 img');return i&&i.getAttribute('src')}");ol('listede olmayan hanım her zamanki kıyafetiyle',bool(r) and '_ev' not in r,r)
    ev("()=>{S.ev2=null;S.kira=null;S.panel=null;render();const w=__fl54.kim('k:'+__kk);__fl54.kisiAc(w,'y');}");pg.wait_for_timeout(700);r=ev("()=>{const i=document.querySelector('#fl54 .bdn99');return i&&i.getAttribute('src')}");ol('ev dışında normal kıyafet',not r or '_ev' not in r,r);ev("()=>{const b=document.querySelector('#fl54 [data-f=kapat]');if(b)b.click();}")
    t.kur();ev("()=>{S.es=null;S.evl=null;S.ev2={c:S.sehir='istanbul',sv:1,oda:5};S.mod='sehir';S.aktif=null;S.panel='evim';UI.evSek=null;render();}");pg.wait_for_timeout(400);ol('bekârda karşılama yok',ev("()=>!document.querySelector('.kar99')&&!!document.querySelector('.ev83')"))
    r=None
    for c in('smolensk','venedik','istanbul','viyana'):
        t.kur();ok=ev("(c)=>{if(!CITIES[c])return 0;S.mod='sehir';S.aktif=null;S.sehir=c;S.panel='lord';UI.lordSek='sec';render();const h=__sl79.hanim(c);if(!h)return 0;__sl79.tanis(c,20);const s=__as9.A9().sv['l:'+c];if(!s)return 0;s.gonul=70;s.risk=5;s.son=-9;s.hamile=null;S.gun+=3;S.aw={tip:'kisi',key:s.key};const a=__mk61.ac;__mk61.ac=(k,o,b)=>b(true);__as9.eylem('bulus',s.key);document.querySelector('#sl79 footer button').click();__mk61.ac=a;return 1;}",c)
        pg.wait_for_timeout(1200);x=ev("()=>{const i=document.querySelector('#sl79 .bdn99');if(!i)return null;const s=i.getAttribute('src'),k=(s.match(/boy\\/(.+?)(?:_ev\\d)?\\.webp/)||[])[1];return [s,i.naturalWidth,!!__evh99.V[k]]}")
        if x and x[2]:r=x;t.sh('bulusma');break
    ol('lordun hanımı gizli buluşmaya ev kıyafetiyle gelir',bool(r) and '_ev' in r[0] and r[1]>0,r or x)
