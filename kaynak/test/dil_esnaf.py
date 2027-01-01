#!/usr/bin/env python3
"""Hancı ve yaşlı tüccarların kendi hikâyelerinin İngilizcesi (en_32_esnaf): 124 hikâyedeki her sözü, adlar yerine konmuş hâliyle sözlükten geçirir. Eksikler /tmp/dil_esnaf.txt"""
import os
os.environ['DIL']='en'
from ortak70 import basla
JS=r"""()=>{const D=__dil,C=__ld99.coz(),o=[],kir=[];let n=0;const f=t=>{if(!t)return;n++;t=String(t).replace(/^~ /,'').replace(/\{ben\}/g,'Selim').replace(/\{@([\w:]+)\}/g,(m,k)=>__ld99.adi(k));const c=D.cevir(t);if(c===t&&/\p{L}{3}/u.test(t))o.push(t);else if(/\{|\}|[ğşıİĞŞ]/.test(c.replace(/İsmail|Ahmed|Hacı|Hâce|kadı|Kadı|Hacı|Rıza|Şaban|Kutlu|Tuğay|Ağa|Cemşid/g,'')))kir.push(c);};
 Object.keys(C).filter(a=>/^[ht]:/.test(C[a].kim||'')).forEach(a=>{const Z=C[a];f(Z.ad);f(Z.yer);Z.L.forEach(s=>s.n.forEach(t=>{t.h.forEach(h=>f(h.m));t.o.forEach(q=>{f(q.t);f(q.k);});}));});
 ['h','t'].forEach(k=>ESNAF_NASIL[k].split('\n').forEach(r=>r.split(/ ¦ | > /).forEach(f)));return [n,[...new Set(o)],[...new Set(kir)]];}"""
if __name__=='__main__':
    with basla('/tmp/des',414,736) as T:
        T.kur();n,L,K=T.pg.evaluate(JS);open('/tmp/dil_esnaf.txt','w',encoding='utf-8').write('\n'.join(L));print(n,'söz')
        T.ol('hancı ve tüccar hikâyeleri çevrildi',n>1500 and not L,len(L));T.ol('çeviride Türkçe harf ya da boşluk kalmadı',not K,K[:12])
        for x in L[:40]:print('  ',x[:200])
