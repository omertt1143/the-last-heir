"""Gizli buluşma: yer seçimi, ücret, risk, ilk ve sonraki sahneler, resimler, çeviri.
python3 kaynak/test/bulusma.py [en boy]   → TEMİZ bitmeli. Ekranlar /tmp/bulus/"""
import sys
sys.path.insert(0,__file__.rsplit('/',1)[0])
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,794)
with basla('/tmp/bulus',W,H) as t:
    pg=t.pg;t.kur();J=pg.evaluate
    J("()=>{UI.modal=null;S.mod='sehir';S.sehir='viyana';S.panel=null;S.aktif=null;S.cins='erkek';S.itibar=5000;S.namT170=99;S.ogretici=null;S.gun=300;S.para=5000;S.lordIliski=S.lordIliski||{};S.lordIliski.viyana=40;render();window.__mk61.ac=(k,o,f)=>f(true);}")
    ac=lambda c,g,p=5000:J("a=>{S.sehir=a[0];S.gun++;S.para=a[2];S.lordIliski[a[0]]=40;window.__sl79.ac;const A=__as9.A9(),k='l:'+a[0];if(!A.sv[k]){S.panel='lord';UI.lordSek='kisi';render();}__sl79T(a[0]);const s=A.sv[k];s.tanis=true;s.gonul=a[1];s.risk=10;S.aw=null;__as9.eylem('bulus',k);return [...document.querySelectorAll('#sl79 footer button')].map(b=>b.textContent+(b.disabled?'✗':''))}",[c,g,p])
    J("()=>{window.__sl79T=c=>{const A=__as9.A9(),k='l:'+c;if(!A.sv[k]){const w=__sir135.es(c);A.sv[k]={key:k,id:'x'+c,ad:w.ad,c:c,tur:'lord',kral:null,kim:'lordun hanımı',yas:30,gonul:60,risk:0,mek:0,buluste:0,tanis:true};}}}")
    bas=lambda m:J("m=>{const b=[...document.querySelectorAll('#sl79 footer button')].find(b=>b.textContent.includes(m));if(!b||b.disabled)return false;b.click();return true}",m)
    d=lambda c:J("c=>{const s=__as9.A9().sv['l:'+c],f=document.querySelector('#sl79 .fon68');return {g:s.gonul,r:s.risk,p:S.para,f:f&&(f.dataset.b99||f.style.backgroundImage),m:[...document.querySelectorAll('#sl79 main p')].map(p=>p.textContent).join(' | '),b:[...document.querySelectorAll('#sl79 footer button')].map(b=>b.textContent)}}",c)
    b=ac('viyana',65);pg.wait_for_timeout(1800);t.sh('yer');t.ol('altı yer ve vazgeç çıkar',len(b)==7,b);t.ol('samanlık 70, kulübe 80 gönül ister',sum('✗' in x for x in b)==2,b)
    b=ac('viyana',65,10);t.ol('parası yetmeyen han ve kervansarayı seçemez',sum('✗' in x for x in b)==4,b)
    for ad,re,uc,ri in(('Bahçe','bahce_gece',0,16),('Kervansaray','kervansaray_gece',40,12),('Han odası','han_odasi_gece',60,9),('samanlığı','samanlik_gece',0,11),('kulübe','kulube_gece',0,6)):
        g=[]
        for tur in range(3):
            ac('viyana',85);ok=bas(ad);pg.wait_for_timeout(900 if tur==0 else 250);x=d('viyana');g.append(x['m'])
            if tur==0:t.sh(re)
            t.ol('%s %d. geliş: resim, ücret, risk'%(ad,tur+1),ok and re in (x['f'] or '') and x['p']==5000-uc and x['r']==10+ri and '{' not in x['m'],x)
            if tur!=1:t.ol('%s %d. gelişte üç cevap'%(ad,tur+1),len(x['b'])==3,x['b']);J("()=>document.querySelector('#sl79 footer button').click()")
            else:t.ol('%s sonraki gelişte yalnız ayrılma'%ad,len(x['b'])==1,x['b'])
            t.ol('ayrılınca kapanır',bas('Kimse görmeden') and J("()=>document.getElementById('sl79').hidden"))
        t.ol('%s üç gelişte üç ayrı söz'%ad,len(set(g))==3)
    n=0
    while n<9:
        b=ac('viyana',85)
        if not any('Yeri sen seç' in x for x in b):break
        bas('Yeri sen seç');pg.wait_for_timeout(60);J("()=>document.querySelector('#sl79 footer button').click()");bas('Kimse görmeden');n+=1
    t.ol('hanımın seçtiği yedi yer bitince düğme kalkar',n==7,n)
    ac('istanbul',85);bas('Bahçe');pg.wait_for_timeout(300);t.ol('doğu şehrinde bahçe doğuludur','bahce_dogu_gece' in d('istanbul')['f'],d('istanbul')['f'])
