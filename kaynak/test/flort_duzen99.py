#!/usr/bin/env python3
"""Flört düzeni (oyun_54 ton): erken söz, tekrar, dinleyip söyleme, kırgınken iltifat, ısrar, naz karşılığı, lordun hanımı. Sonra bir yıllık iki yazışma: düşünen ile hep iltifat eden. Kullanım: flort_duzen99.py"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
KUR="""()=>{if(__fl54.acik())__fl54.kapat();S.cins='erkek';S.kisiler=[];S.yz54=null;S.ak99=null;S.ht78=null;S.dt99={};S.zn67={};S.ask9=null;S.es=null;kisilerKur();Object.assign(S,{sehir:'ankara',mod:'sehir',panel:null,aktif:null,para:50000,ev2:{c:'ankara',sv:0,oda:4,kira:true,gecik:0}});S.dt99={};
 window.__huy=h=>{const M=__mf165,k=S.kisiler.find(k=>k.sehir!=='ankara'&&k.cins==='k'&&M.mzKey(k)===h);if(!k)return null;k.tanis=true;k.gonul=30;k.konus=2;const w=__fl54.kim('k:'+k.id);const t=__fl54.T(w.key);for(const x in t)delete t[x];Object.assign(t,{gor:{},bay:{},log:[],mkt:[],ms:0,son:-99});return w;};
 window.__eski=w=>{const t=__fl54.T(w.key);t.ms=8;t.ilk=S.gun-60;return t;};return ['sicak','ketum','nazli','sair','hazir','utangac','magrur','asi'].filter(h=>!!__huy(h));}"""
with basla('/tmp/fd99') as T:
    T.kur();ev=T.pg.evaluate;H=ev(KUR);print('  huylar',H);T.ol('sekiz huydan çoğu var',len(H)>=5,H)
    for h in H:
        r=ev("""(h)=>{const F=__fl54,w=__huy(h),o={};let t=F.T(w.key);o.erken=F.ton(w,'gonul');t=__eski(w);o.g=F.ton(w,'gonul');t.ft={son:'gonul',n:1};o.t1=F.ton(w,'gonul');t.ft={son:'gonul',n:3};o.t3=F.ton(w,'gonul');t.ft={son:'hal',n:1};o.d=F.ton(w,'gonul');t.ft=null;t.kr=1;o.k=F.ton(w,'gonul');o.al=F.ton(w,'olcu');o.alh=F.ton(w,'hal');t.kr=2;o.i=F.ton(w,'gonul');t.kr=0;return o;}""",h)
        naz=h in('nazli','utangac','magrur','ketum')
        T.ol(h+' erken gönül sözü az eder',r['erken']['p']<=2 and r['erken']['n']=='erken',r['erken'])
        T.ol(h+' tekrar solar',r['t3']['p']<=r['t1']['p']<4 and r['t1']['n']=='ayni',(r['t1'],r['t3']))
        T.ol(h+' naz ya da dinleme',(r['g']['n']=='naz' and r['g']['nz']>=3 and r['g']['p']==1) if naz else (r['d']['n']=='dinle' and r['d']['p']>r['g']['p']),(r['g'],r['d']))
        T.ol(h+' kırgınken iltifat işlemez, dürüst söz işler',r['k']['p']<=0 and r['al']['p']>=3 and r['alh']['p']>=3,(r['k'],r['al']))
        T.ol(h+' ısrar batar',r['i']['p']==-3,r['i'])
    r=ev("()=>{const s=__sl79.tanis('edirne',30),w=__fl54.kim('sv:l:edirne');return [__fl54.ton(w,'gonul'),__fl54.ton(w,'hal')];}");T.ol('lordun hanımına kur geri teper',r[0]['p']<0 and r[1]['p']>0,r)
    # nazın karşılığı bir sonraki mektupta
    r=ev("""()=>{const F=__fl54,w=__huy('nazli')||__huy('magrur')||__huy('utangac')||__huy('ketum'),t=__eski(w);t.mkt=[];F.teslim({key:w.key,gen:1,yz:S.gun},'ev');t.mek={gen:1,yer:'ev',g:S.gun};const O=F.mekSec(t.mek),i=O.findIndex(o=>o.tur==='gonul'),g0=w.k.gonul;F.mekCevap(w,O[i]);const q=S.yz54.kuy.find(q=>q.key===w.key);S.gun=q.g;F.teslim(q,'ev');const g1=w.k.gonul,p1=t.mkt.slice(-1)[0].p.join(' / '),nz=t.nz;t.mek=null;S.gun+=20;F.teslim({key:w.key,gen:1,yz:S.gun},'ev');return {i,g0,g1,g2:w.k.gonul,nz,p1,p2:t.mkt.slice(-1)[0].p.join(' / ')};}""")
    print('  naz',r);T.ol('naz: önce 1, sonra karşılık',r['g1']-r['g0']<=2 and r['nz']>=3 and r['g2']-r['g1']>=3,r)
    # bir yıl: hep iltifat / düşünen
    for h in H:
        r=ev("""(h)=>{const sim=f=>{const w=__huy(h),t=F.T(w.key);S.yz54.gd={};S.yz54.kuy=[];w.k.gonul=20;let son='',g=0;for(let i=0;i<14;i++){const tur=f(i,t,w);const x=F.ton(w,tur);g+=x.p+(x.nz||0);t.ft=t.ft&&t.ft.son===tur?{son:tur,n:t.ft.n+1}:{son:tur,n:1};if(x.p<0)t.kr=(t.kr||0)+1;else if(x.p>=3)t.kr=0;t.ms=(t.ms||0)+2;if(t.ilk==null)t.ilk=S.gun-1;t.ilk-=16;}return g;},F=__fl54;
          return [sim(()=>'gonul'),sim((i,t)=>t.kr?'olcu':['hal','gonul','saka','hal','gonul','olcu'][i%6])];}""",h)
        T.ol(f'{h}: hep iltifat {r[0]}, düşünen {r[1]}',r[1]>=r[0]+10 and 15<=r[1]<=60,r)
    n=ev("()=>{const L=[];for(const h in FL_DUZEN)for(const k in FL_DUZEN[h])FL_DUZEN[h][k].forEach(x=>L.push(x));return [L.length,new Set(L).size,L.filter(x=>/ {2}|\\|/.test(x))];}");T.ol('sözler tek tek, biçimi düzgün',n[0]==n[1] and not n[2],n);print('  söz sayısı',n[0])
