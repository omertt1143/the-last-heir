#!/usr/bin/env python3
"""Kitaptan öğrenilen savaş düzenleri (KITAP_DUZEN, oyun_43; duzenKur, oyun_44) ve üç yeni savaş kitabı.
Kullanım: python3 kaynak/test/duzen100.py [en boy]   (TEMİZ bitmeli; ekranlar /tmp/duzen100)"""
import sys
from ortak70 import basla
en,boy=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
AC=r"""([kt,h,ord])=>{S.savas=null;S.duello=null;S.rp229z=0;S.rp229serbest=1;S.ordu=ord||{azap:25,yeniceri:25,okcu:15,kemankes:15,akinci:10,sipahi:10};orduSay();S.asker.moral=85;S.okunan=kt;S.beceri.taktik=0;
 savasBaslat({ad:'Alman ordusu',sayi:100});S.savas.hrt41=h||'ova';S.savas.dmoral=65;render();return __canliSavas.d.acik}"""
OLC=r"""()=>{const X=__canliSavas,d=X.d,B=d.B,s=d.H.h*d.H.cz;let ust=0;for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++)if(Math.hypot(B[i].x-B[j].x,B[i].y-B[j].y)<6)ust++;
 return {n:B.length,dis:B.filter(u=>u.y<s-1||u.x<10||u.x>d.H.w-10||u.y>d.H.h-8).length,ust,dv:B.filter(u=>u.dv).length,yon:[...new Set(B.filter(u=>u.dv).map(u=>Math.round(u.yx)+','+Math.round(u.yy)))].length}}"""
with basla('/tmp/duzen100',en,boy) as T:
    pg=T.pg;ev=pg.evaluate;T.kur()
    ev(AC,[[],'ova',None]);pg.wait_for_timeout(900)
    pg.locator('[data-cse="duzen"]').click();pg.wait_for_timeout(400);T.sh('kilitli')
    T.ol('kitap okumadan düzenler kilitli',ev("document.querySelectorAll('#cs_panel [data-csd]:disabled').length")==9)
    TUM=ev("[...new Set(Object.values(KITAP_DUZEN).flatMap(x=>x.k))]");T.ol('her düzenin kitabı oyunda var',ev("L=>L.every(k=>KITAPLAR[k])",TUM),TUM)
    for h in ('ova','orman','gecit','kopru'):
        ev(AC,[TUM,h,None]);pg.wait_for_timeout(500)
        for id in ev("Object.keys(KITAP_DUZEN)"):
            if h=='ova':
                pg.locator('[data-cse="duzen"]').click();pg.wait_for_timeout(250)
                if id=='testudo':T.sh('secim');T.ol('seçim sayfası sığıyor',ev("(()=>{const p=document.querySelector('#cs_panel');return p.scrollHeight<=p.clientHeight+1&&[...p.querySelectorAll('small,b,button')].every(e=>e.scrollWidth<=e.clientWidth+1&&parseFloat(getComputedStyle(e).fontSize)>=13)})()"))
                pg.locator(f'[data-csd="{id}"]').click();pg.wait_for_timeout(2300)
                T.sh('d_'+id)
            else:ev("i=>__canliSavas.duzenKur(i)",id)
            o=ev(OLC);T.ol(f'{h} · {id}: herkes yerinde',o['n']==101 and o['dis']==0 and o['ust']<16,o)
            if id in('testudo','tabur'):T.ol(f'  {id} kalkanı {3 if id=="testudo" else 4} yana bakıyor',o['yon']==(3 if id=='testudo' else 4),o['yon'])
    # az asker, tek sınıf
    for ord in ({'azap':6},{'okcu':12},{'akinci':14},{'azap':1,'okcu':1,'akinci':1}):
        ev(AC,[TUM,'ova',ord])
        for id in ev("Object.keys(KITAP_DUZEN)"):
            ev("i=>__canliSavas.duzenKur(i)",id);o=ev(OLC);T.ol(f'{ord} · {id}',o['dis']==0,o) if o['dis'] else None
    T.ol('az askerle de kurulur',True)
    ev(AC,[TUM,'ova',None]);ev("__canliSavas.duzenKur('tabur');__canliSavas.yedekAyir()");o=ev(OLC);T.ol('yedek ayrılınca düzen korunur',o['yon']==4 and ev("__canliSavas.d.dzn")=='tabur',o);T.ol('Stratejikon yedek açar',ev("__canliSavas.d.YDK.length")>0)
    ev("__canliSavas.basla()");ev("()=>{for(let i=0;i<600;i++)__canliSavas.adim(1/30)}");T.ol('savaş başlıyor, sürüyor',ev("__canliSavas.d.sure")>15)
