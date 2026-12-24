#!/usr/bin/env python3
"""Hikâyeler oyuncuyu ne sıklıkta bölüyor: 3 oyun yılı, 12 günde bir şehir değiştiren, konuşmalara ara sıra uğrayan oyuncu. Yalnız gün işleyişinden gelen olaylar sayılır."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
with basla('/tmp/sk') as T:
    pg,ol=T.pg,T.ol;T.kur(bag=70)
    r=pg.evaluate("""()=>{const say={},gunler=[];let kus=0,mx=0;const Tt=toast;S.itibar=6000;const C=['istanbul','edirne','bursa','selanik'].filter(c=>CITIES[c]);S.kisiler.filter(k=>k.cins==='k').slice(0,7).forEach((k,i)=>{k.tanis=true;k.sehir=C[i%C.length];k.gonul=45;k.son=S.gun;});C.forEach(c=>{S.lordIliski[c]=40;});
     let once={};for(let i=0;i<1095;i++){S.sehir=C[Math.floor(i/12)%C.length];if(i%12===2){const k=S.kisiler.filter(k=>k.tanis&&k.sehir===S.sehir)[0];if(k){k.son=S.gun;}}gunIsle();S.para=8000;S.olum=null;S.kr226=null;S.esir207=null;S.savas=null;const K=Object.keys(S.gd71.ks);mx=Math.max(mx,K.length);K.forEach(a=>{if(!once[a])kus++;});once={};K.forEach(a=>once[a]=1);if(i%30===29)S.gd71.ks={},K.forEach(a=>S.gd71.af[a]=S.gun);
      const b=S.hane&&S.hane.bek;if(b){say[b.id]=(say[b.id]||0)+1;gunler.push(i);const E=__h53.BY[b.id];S.hane.bek=null;try{const v=b.v;const o=E.kur(v);let L=o.sec,n=0;while(L&&n++<10){const x=L.filter(z=>!z[2]);const r=E.sec(x[n%x.length][1],v);if(!r||!r.devam)break;L=r.devam.sec;}}catch(e){say['HATA '+b.id+e.message]=1;}S.olay161=null;S.konusma=null;S.duello=null;S.savas=null;}}
     let yakin=0;gunler.forEach((g,i)=>{if(i&&g-gunler[i-1]<3)yakin++;});return {say,top:gunler.length,yakin,kus,mx,boy:JSON.stringify(S).length};}""")
    print(r);ol('ev ve saray hikâyesi ayda en çok 2',r['top']<=72,r['top']);ol('küsme ayda en çok 2',r['kus']<=72,r['kus']);ol('peş peşe binmiyor',r['yakin']<=r['top']*.25,r['yakin']);ol('hata yok',not [k for k in r['say'] if k.startswith('HATA')],r['say'])
