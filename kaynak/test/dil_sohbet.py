#!/usr/bin/env python3
"""Lord, hancı ve tüccarla uzun sohbetin ve dost-düşman defterinin İngilizcesi: oyun_63_soz_sohbet'teki her sözü ayrı ayrı sözlükten geçirir. Eksikler /tmp/dil_sohbet.txt"""
import os,sys,re
os.environ['DIL']='en'
from ortak70 import basla
JS=r"""()=>{const D=__dil,o=[];const f=t=>{t=(t||'').trim().replace(/\{ben\}/g,'Selim');if(/\p{L}{2}/u.test(t)&&D.cevir(t)===t)o.push(t);};let n=0;
 const g=x=>{if(typeof x!=='string'){if(x&&typeof x==='object')Object.values(x).forEach(g);return;}if(x.indexOf('\n')<0){x.length>9&&f(x);return;}x.split('\n').forEach(l=>{l=l.trim();if(!l)return;n++;if(l[0]==='#')f(l.split('|').pop());else if('>~'.includes(l[0]))f(l.slice(1));else if(l[0]==='-'){const q=l.slice(1).split('|');f(q[0]);f(q.slice(2).join('|'));}});};
 g(SB_SOZ);return [n,[...new Set(o)]];}"""
if __name__=='__main__':
    with basla('/tmp/ds',414,736) as T:
        T.kur();n,L=T.pg.evaluate(JS);open('/tmp/dil_sohbet.txt','w',encoding='utf-8').write('\n'.join(L));print(n,'satır');T.ol('uzun sohbetler çevrildi',n>500 and not L,len(L))
        for x in L[:40]:print('  ',x[:200])
