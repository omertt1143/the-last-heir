#!/usr/bin/env python3
"""Meydan savaşında taktik işe yarıyor mu: aynı ordu, aynı düşman, değişik davranış. Ayrıca geri çekilme, kitap dersi, medeniyet.
Kullanım: python3 kaynak/test/taktik.py [tur]   (TEMİZ bitmeli; her satırda kazanılan/oynanan savaş yazar)"""
import sys
from ortak70 import basla
N=int(sys.argv[1]) if len(sys.argv)>1 else 3
JS=r"""([mod,ad,n,kitap])=>{const X=__canliSavas;S.savas=null;S.duello=null;S.rp229z=0;S.rp229serbest=1;S.ordu={azap:25,yeniceri:25,okcu:15,kemankes:15,akinci:10,sipahi:10};orduSay();S.asker.moral=85;S.oklar=0;S.okunan=kitap||[];
 savasBaslat({ad,sayi:n});S.savas.hrt41='ova';S.savas.zg=ad[0]==='A'?1.25:1.45;S.savas.dmoral=65;render();if(!X.d.acik)return null;const st={};if(mod==='duvarsiz')X.d.B.forEach(u=>u.dv=false);X.basla();
 for(let i=0;i<30*150&&X.d.faz==='canli';i++){X.adim(1/30);if(i%15)continue;const d=X.d,t=d.sure,p=d.B.filter(u=>u.rol==='p');
  if(mod==='ileri'&&!st.a&&t>1){st.a=1;for(const r of ['p','o']){const g=d.B.filter(u=>u.rol===r);X.cizimBitti({rol:r,tur:'yol',g,P:[{x:g[0].sx,y:g[0].sy},{x:g[0].sx,y:g[0].sy-150}]});}}
  if(mod==='geri'&&!st.a&&p.length){const y=p.reduce((a,u)=>a+u.y,0)/p.length;if(d.D.filter(u=>u.rol==='p'&&u.y>y-120).length>6){st.a=1;X.sec('p');X.geriCek('p');}}
  if(mod==='geri')st.dag=Math.max(st.dag||0,d.D.filter(u=>u.dag>0).length);}
 const d=X.d,r={z:!d.D.length||d.D.every(u=>u.kac)?1:0,med:d.AYAR.dmed,dag:st.dag||0,kt:Object.keys(d.AYAR.kt)};X.kapat();S.savas=null;return r;}"""
with basla('/tmp/taktik') as T:
    ev=T.pg.evaluate;T.kur()
    def dene(mod,ad,n=100,kitap=None):
        r=[ev(JS,[mod,ad,n,kitap]) for _ in range(N)];z=sum(x['z'] for x in r);print(f"  {ad} · {mod}: {z}/{N}");return z,r
    a,_=dene('duvarli','Lehistan ordusu');b,_=dene('duvarsiz','Lehistan ordusu');T.ol('hücum eden düşmana duvar işe yarar',a>b,[a,b])
    a,_=dene('ileri','Alman ordusu');b,r=dene('duvarli','Alman ordusu');T.ol('yerini tutan düşmana yürümek gerekir',a>b,[a,b]);T.ol('medeniyet adından bulunur',r[0]['med']=='alm',r[0]['med'])
    _,r=dene('geri','Lehistan ordusu');T.ol('geri çekilenin peşine takılan olur',max(x['dag'] for x in r)>2,[x['dag'] for x in r])
    r=ev(JS,['duvarli','Kırım ordusu',60,['taktika','vegetius']]);T.ol('okunan savaş kitabı meydana işler',sorted(r['kt'])==['iz','yuru'],r)
    T.ol('her savaş kitabının dersi var',ev("Object.keys(KITAPLAR).filter(k=>KITAPLAR[k].tur==='savas'&&!KITAP_SAVAS[k])")==[],ev("Object.keys(KITAPLAR).filter(k=>KITAPLAR[k].tur==='savas'&&!KITAP_SAVAS[k])"))
