#!/usr/bin/env python3
"""Şehir ve yol olaylarının (oyun_15, 20, 65, 80 …) İngilizcesi: her olayı iki cinsiyetle birkaç kez kurar, bütün cevaplarını dener, çevrilmemiş cümleyi söyler.
Eksikler /tmp/dil_olay.txt"""
import os,sys
os.environ['DIL']='en'
from ortak70 import basla
AL=r"""()=>{const O=__ol161,E=new Map(),h=[];const koy=(id,o)=>{if(!o)return;[o.ad,o.kim,o.anlat,o.soz,...(o.sec||[]).flatMap(s=>[s[0],s[2]]),...(o.chg||[]).map(c=>Array.isArray(c)?c[0]:c)].forEach(t=>{if(typeof t==='string'&&/\p{L}/u.test(t))E.set(id+'|'+t,1);});};
const sak=JSON.stringify(S);
['erkek','kadin'].forEach(c=>[...O.OLAY,...O.YOL].forEach(e=>{if(e.id==='arama')return;for(let t=0;t<6;t++){try{S=JSON.parse(sak);S.cins=c;S.para=9000;S.yasBonus=0;const o=e.kur();if(!o||!o.anlat)continue;if(window.__cs80&&__cs80.sec)try{__cs80.sec(e,o)}catch(x){}koy(e.id,o);
 for(const s of (o.sec||[]))for(let n=0;n<4;n++){try{S.olay161=Object.assign({id:e.id},JSON.parse(JSON.stringify(o)));const r=e.sec(s[1],S.olay161);koy(e.id,r);if(r&&r.devam)koy(e.id,r.devam);}catch(x){h.push(e.id+'.'+s[1]+' '+x.message.slice(0,60));}}}catch(x){h.push(e.id+' '+x.message.slice(0,60));}}}));
S=JSON.parse(sak);const A=[...E.keys()].map(k=>{const i=k.indexOf('|');return [k.slice(0,i),k.slice(i+1)];});return [O.OLAY.length+O.YOL.length,A.map(([a,t])=>[a,t,__dil.cevir(t)]),[...new Set(h)]];}"""
if __name__=='__main__':
    with basla('/tmp/do',414,726) as T:
        T.kur();n,E,h=T.pg.evaluate(AL)
        import re
        ad=re.compile(r"^[\W\d_]*[A-ZÇĞİÖŞÜ][\w'’çğıöşü-]*( [A-ZÇĞİÖŞÜ][\w'’çğıöşü-]*){0,2}[\W_]*$")
        SONRA=re.compile(r'^(hn_|i_|y_|p_|h_(borc|gitti|hasta|hizmetci|itiraf|kardes|kayin|oda|ordu|tadim|vefa|yalniz|mektup)$)') # aile hikâyeleri: sonraki iş
        k=sorted({a+' '+t for a,t,e in E if t==e and not ad.match(t) and not re.search(r'\{\w+\}|undefined',t) and not SONRA.match(a)})
        open('/tmp/dil_olay.txt','w',encoding='utf-8').write('\n'.join(k));print(n,'olay',len(E),'cümle, eksik',len(k),'denenemeyen',len(h),h[:4])
        T.ol('olaylar çevrildi',not k,k[:4]);s=[e for a,t,e in E if '«' in e or '{' in e and '{' not in t];T.ol('işaret sızmıyor',not s,s[:3])
