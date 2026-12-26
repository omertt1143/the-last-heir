#!/usr/bin/env python3
"""Deniz sayfasının İngilizcesi: limanı, filoyu, tersaneyi, haritayı, karşılaşmaları ve savaşı açar; çevrilmemiş yazıyı söyler. Eksikler /tmp/dil_deniz.txt"""
import os,sys,re
os.environ['DIL']='en'
from ortak70 import basla,K
if __name__=='__main__':
    with basla('/tmp/dd',414,726) as T:
        pg=T.pg;W=pg.wait_for_timeout;U=pg.url.split('/index.html')[0]+'/deniz/index.html';pg.goto(U);W(4000);ev=pg.evaluate
        T.ol('sözlük yüklendi',ev("()=>!!(window.__dil&&__dil.k==='en'&&window.__DIL_EN)"));T.sh('liman')
        def bas(d):
            try:pg.locator(f'[data-is={d}]').first.click(timeout=700);W(250);return 1
            except Exception:return 0
        ev("()=>{__dn.LM.akce=90000;__dn.limanEkran()}");W(300)
        for yol in (['almak','geri'],['filo','gemi','gsnr','gelis2','geri'],['liman'],['gelis','yap','geri'],['beceri','cok','sehirler'],['liman'],['seferler']):
            for d in yol:bas(d)
            T.sh('l_'+yol[0]);ev("()=>__dn.limanEkran()");W(200)
        for t in range(3):
            ev("()=>{window.__elle=1;__dn.haritaAc();}");W(700)
            ev("t=>{const D=__dn.D,f=D.L.filter(f=>f.tur===['kor','yuk','bey'][t])[0]||D.L[t];if(f){__dn.karsila(f,0);}}",t);W(300);T.sh('k%d'%t);ev("()=>{const f=__dn.D.L.find(f=>f.tur==='kor');if(f)__dn.karsila(f,1)}");W(200);bas('hselam') or bas('hkac')
            ev("()=>{for(let i=0;i<200;i++)__dn.kareCiz(1/30)}");T.sh('h%d'%t)
        ev("()=>{__dn.haritaAc()}");W(400);ev("()=>{const f=__dn.D.L.find(f=>f.tur==='kor');__dn.karsila(f,1)}");W(200);bas('hsavas');W(900)
        for i in range(8):
            ev("()=>{for(let i=0;i<120;i++)__dn.kareCiz(1/30)}");W(120)
            ev("i=>{const b=[...document.querySelectorAll('#alt button,#yan button')].filter(b=>b.offsetParent&&!b.disabled);if(b.length)b[i%b.length].click()}",i);T.sh('s%d'%i)
        ev("()=>{const S=__dn.S;if(S&&S.son){S.kazanc.batan=1;S.kazanc.nam=12;S.kazanc.akce=300;S.son('zafer');for(let i=0;i<5;i++)__dn.kareCiz(1/30)}}");W(1800);T.sh('son')
        L=ev("()=>[...(__dil.eksik||new Map()).keys()]");ad=re.compile(r"^[\W\d_]*[A-ZÇĞİÖŞÜ][\w'’çğıöşü.-]*( ([A-ZÇĞİÖŞÜ][\w'’çğıöşü.-]*|de|di|von)){0,3}[\W_\d]*$")
        k=sorted(x for x in set(L) if re.search('[a-zA-ZçğıöşüÇĞİÖŞÜ]{3}',x) and not ad.match(x));open('/tmp/dil_deniz.txt','w',encoding='utf-8').write('\n'.join(k))
        for x in k[:90]:print('  ',x[:200])
        T.hata[:]=[h for h in T.hata if '404' not in h]  # yalın sunucuda kök simgesi yok
        T.ol('deniz çevrildi',len(k)<1,len(k))
