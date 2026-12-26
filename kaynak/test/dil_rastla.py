#!/usr/bin/env python3
"""Karşılaşmaların (oyun_65) İngilizcesi: her sahneyi iki cinsiyetle kurar, çevrilmemiş cümleyi söyler. Eksikler /tmp/dil_rastla.txt"""
import os,sys
os.environ['DIL']='en'
from ortak70 import basla
AL=r"""()=>{const O=__ol161,E=[],h=[];const A=[...O.YOL,...O.OLAY].filter(e=>/^rs_/.test(e.id));const R=__rs65;
['erkek','kadin'].forEach(c=>{S.cins=c;A.forEach(e=>{try{S.rs65={t:1,bas:0,ad:S.ad,g:{},iz:{nereli:'dağ köyünden'}};const o=e.kur();[o.kim,o.anlat,o.soz,...(o.sec||[]).map(s=>s[0])].forEach(t=>E.push([e.id,t]));if(o.ad&&!/^\p{Lu}\p{L}+$/u.test(o.ad))E.push([e.id,o.ad]);}catch(x){h.push(e.id+' '+x.message);}});
const V=x=>String(x||'').replace(/\{ad\}/g,'Ahmed').replace(/\{ben\}/g,'Yolcu').replace(/\{nereli\}/g,'deniz kenarından');
R.OYUNLU.forEach(q=>[9,10,11].forEach(i=>q[i].forEach(t=>E.push([q[0],V(t)]))));
R.SOHBET.forEach(q=>Object.values(q.a).forEach(b=>{E.push([q.id,V(b[0])],[q.id,V(b[1])]);(b[2]||[]).forEach(s=>E.push([q.id,'💬 '+s[0]]));}));});
return [A.length,E.filter(([a,t])=>t&&/\p{L}/u.test(t)).map(([a,t])=>[a,t,__dil.cevir(t)]),h];}"""
if __name__=='__main__':
    with basla('/tmp/dr',414,726) as T:
        T.kur();n,E,h=T.pg.evaluate(AL);k=sorted({a+' '+t for a,t,e in E if t==e and t!='“T”'})
        open('/tmp/dil_rastla.txt','w',encoding='utf-8').write('\n'.join(k));print(n,'karşılaşma',len(E),'cümle')
        T.ol('hepsi kuruldu',n>40 and not h,h[:3]);T.ol('karşılaşmalar çevrildi',not k,k[:6])
        s=[e for a,t,e in E if '«' in e or '{' in e];T.ol('işaret sızmıyor',not s,s[:3])
