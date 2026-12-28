#!/usr/bin/env python3
"""Haber yazıları (#tk238, #bl79) üstte durur, dokununca kapanır, dokunuş alttaki düğmeye geçmez. Kullanım: haber100.py [en boy]. Resimler /tmp/hb"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
AC={'tk238':"__tk238f.balon('Bunun için paran yetmiyor; önce biraz akçe kazan. '+Math.random().toFixed(3))",'bl79':"__sy79.bil('Mektubu verdin. Bey teşekkür etti, kesene on akçe koydu.')"}
with basla('/tmp/hb',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur()
    YER={'sehir':"S.panel=null",'han':"S.panel='han'",'mulk':"S.panel='mulk'"}
    for yer,js in YER.items():
        pg.evaluate("j=>{S.son=null;S.konusma=null;S.dv67=null;S.mod='sehir';UI.sekme='harita';eval(j);render();window.scrollTo(0,0);}",js);pg.wait_for_timeout(1200)
        for b in pg.get_by_text('Anladım',exact=True).all():
            if b.is_visible():b.click();pg.wait_for_timeout(600)
        pg.evaluate("document.querySelectorAll('#dv67,#sonkart').forEach(e=>e.remove())")
        for i,a in AC.items():
            pg.evaluate("a=>{eval(a)}",a);pg.wait_for_timeout(400);T.sh(yer+'_'+i)
            r=pg.evaluate("i=>{const r=document.getElementById(i).getBoundingClientRect(),t=document.getElementById('topbar');return [r.top,r.bottom,r.left,r.right,t?t.getBoundingClientRect().bottom:0]}",i)
            ol(f'{yer} {i} üstte, sığıyor',r[1]<H*.3 and r[2]>=0 and r[3]<=W and r[0]>=80,str(r))
            once=pg.evaluate("[S.panel,S.para,S.mod].join()")
            pg.mouse.click((r[2]+r[3])/2,(r[0]+r[1])/2);pg.wait_for_timeout(350)
            ol('  dokununca kapandı',pg.evaluate("i=>{const b=document.getElementById(i);return !b||getComputedStyle(b).opacity==='0'&&getComputedStyle(b).pointerEvents==='none'}",i))
            ol('  alttaki düğmeye geçmedi',pg.evaluate("[S.panel,S.para,S.mod].join()")==once)
    pg.evaluate("__tk238f.balon('kendi kendine')");pg.wait_for_timeout(3300);ol('dokunmasan da kapanır',pg.evaluate("!document.querySelector('#tk238.g')"))
    # çete baskını: kapı resmi yok, hat çubuğu ekranda; yabancı gidince boş çerçeve yok
    pg.evaluate("()=>{S.enerji=100;S.panel=null;render();}")
    pg.evaluate("()=>{S.om99=null;__om99.D();__om99.ac(__om99.SAH.find(z=>z.id==='tanis'));}");pg.wait_for_timeout(700);T.sh('yabanci1');ol('konuşurken portre var',pg.evaluate("document.querySelector('#om99 .boy68').offsetHeight>80"))
    for _ in range(12):
        if pg.evaluate("!!(__om99.hal&&__om99.hal.o.son)"):break
        pg.evaluate("document.querySelector('#om99 footer button').click()")
    pg.wait_for_timeout(500);T.sh('yabanci2');ol('gidince boş çerçeve kalmaz',pg.evaluate("document.querySelector('#om99 .boy68').offsetHeight===0"));pg.evaluate("__om99.kapat()")
