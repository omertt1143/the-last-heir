#!/usr/bin/env python3
"""Hikâye adları çakışmasın: aynı ad iki kez eklenirse sonraki öncekini sessizce siler. Komşu reis (oyun_70) ile reisle konuşma (oyun_85) böyle çakışmıştı; eski kayıttaki yarım konuşma da sınanır."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
with basla('/tmp/hikaye_ad') as T:
    pg=T.pg;T.kur()
    r=pg.evaluate("()=>{const g={},k=[];__ol161.OLAY.concat(__ol161.YOL).forEach(e=>{if(!e.zn)return;const Z=__zn67.ZN[e.zn];if(!Z||!Object.values(Z.d).some(n=>n.E===e))k.push(e.id);if(g[e.id])k.push('iki kez '+e.id);g[e.id]=1;});return [k,Object.keys(g).length];}");T.ol('hiçbir hikâye başkasını ezmiyor',not r[0] and r[1]>50,r)
    r=pg.evaluate("()=>Object.keys(__zn67.ZN.reis.d)");T.ol('komşu reis hikâyesi yerinde',r==['haber','pusu','ihanet','in'],r)
    r=pg.evaluate("""()=>{S.zn67={reis:{d:'gor',g:S.gun,v:{c:'bursa',reis:'Deneme'}}};S.olay161=null;const o=JSON.parse(JSON.stringify(S));kayitYukleObj(o);const a=[!!S.zn67.reis,S.zn67.reisk&&S.zn67.reisk.d];
      o.zn67={reis:{d:'pusu',g:o.gun,v:{c:'bursa',c2:'edirne',reis:'Deneme'}}};kayitYukleObj(o);return a.concat([S.zn67.reis&&S.zn67.reis.d,!!S.zn67.reisk]);}""");T.ol('eski kayıt: konuşma taşınır, hikâye kalır',r==[False,'gor','pusu',False],r)
