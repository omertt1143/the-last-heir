#!/usr/bin/env python3
"""Parayla tutulan yoldaşların sohbetlerinin İngilizcesi: genel altı kişiliğin ve adı yazılı bütün hikâyelerin her sahnesini, önceki cevabın iki hâliyle kurar. Eksikler /tmp/dil_yoldas.txt"""
import os,sys,re
os.environ['DIL']='en'
from ortak70 import basla
JS=r"""()=>{const Y=__yl73,D=__dil,h=[];D.eksik=new Map();let n=0;const f=x=>{if(typeof x==='string'&&/\p{L}{2}/u.test(x)){n++;const t=x.replace(/<[^>]*>/g,'');if(D.cevir(t)===t)D.eksik.set(t,1);}};
 const kur=(ad,u,b,oz)=>{S.panel='han';S.konusma=null;Y.ST().ac={ad,u,b,oz,p:60,uc:1,kul:'osm'};S.olay161=null;try{const g=o=>{if(!o)return;[o.ad,o.kim,o.anlat,o.soz].forEach(f);(o.sec||[]).forEach(s=>{f(s[0]);f(s[2]);});};const o=Y.E.kur();g(o);(o.sec||[]).forEach(s=>{try{const r=Y.E.sec(s[1],{});g(r);if(r&&r.devam)g(r.devam);(r&&Array.isArray(r.chg)?r.chg:[]).forEach(c=>f(Array.isArray(c)?c[0]:c));}catch(e){h.push(ad+b+e.message.slice(0,60));}Y.ST().ac={ad,u,b,oz,p:60,uc:1,kul:'osm'};});}catch(e){h.push(ad+' '+b+' '+e.message.slice(0,80));}};
 const hep=x=>{if(typeof x==='string')x.length>12&&!/^[a-z0-9_]+$/i.test(x)&&f(x.replace(/\{[fy]\}/g,'60'));else if(Array.isArray(x))x.forEach(hep);else if(x&&typeof x==='object')Object.values(x).forEach(hep);};
 for(const q in KUL_ISIM)KUL_ISIM[q].y.forEach((ad,i)=>['h1','h2','h3','al'].forEach(b=>['a','b'].forEach(on=>{S.para=9000;S.yl73=null;const u=['dovus','izsurme','binicilik'][i];S.yoldas=b==='al'?[]:[{ad,uzm:u,ucret:1}];Object.assign(Y.kayit(ad).v,{h1:on,h2:on});kur(ad,u,b,b==='al'?1:0);})));
 if(Y.KIM)hep(Y.KIM);return [n,[...new Set(h)].slice(0,8),!!Y.KIM,Object.keys(Y)];}"""
if __name__=='__main__':
    with basla('/tmp/dy',414,736) as T:
        pg=T.pg;T.kur();print(str(pg.evaluate(JS))[:600])
        L=sorted(x for x in pg.evaluate("()=>[...__dil.eksik.keys()]") if re.search('[a-zçğıöşü]{3}',x) and not re.match(r"^[A-ZÇĞİÖŞÜ][\w'’ -]{0,24}$",x))
        open('/tmp/dil_yoldas.txt','w',encoding='utf-8').write('\n'.join(L));T.ol('yoldaş sohbetleri çevrildi',not L,len(L))
        for x in L[:60]:print('  ',x[:200])
