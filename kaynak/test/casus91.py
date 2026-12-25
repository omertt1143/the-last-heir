#!/usr/bin/env python3
"""Casusluk (oyun_91) ve mevsimler (oyun_92). Kullanım: casus91.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,726)
TK="(s)=>{const b=[...document.querySelectorAll(s)].find(b=>b.getBoundingClientRect().width>4&&!b.disabled);if(!b)return false;const r=b.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0)return 'ekran dışı';b.click();return true}"
with basla('/tmp/casus91',W,H) as T:
    pg=T.pg;ev=pg.evaluate
    def tik(s,ad):
        r=ev(TK,s);T.ol(ad,r is True,r);pg.wait_for_timeout(450)
    def tem():
        for _ in range(3):ev("()=>{['son','hikayeKart','parsomen','ruya','dv67','olay161','konusma'].forEach(k=>S[k]=null);document.querySelectorAll('#sonkart').forEach(e=>e.remove());S.ol161=S.ol161||{son:{}};S.ol161.gun=S.gun+400;render();const h=document.querySelector('[data-sr=hayir]');if(h)h.click()}");pg.wait_for_timeout(150)
    def han():
        ev("()=>{S.mod='sehir';UI.sekme='harita';S.panel='han';UI.hanSek=null;UI.m285={};render()}");pg.wait_for_timeout(400);tem()
    T.kur();ev("()=>{S.rp229z=0;S.uf84={k:'sokak',i:4,b:{}};S.para=9000;S.itibar=5000;S.gorevler=[];S.is235=null;S.cs91=null;S.gun=130;S.sehir='edirne';S.beceri.gizlilik=10;S.beceri.izsurme=5;S.ordu={azap:300};orduSay();S.asker.moral=80;S.hizmet=null}")
    han();tik('[data-cs91=ac]','Muhbir penceresi');T.sh('bos');tik('#cs91 [data-cs91=tut]','muhbir tut');T.ol('muhbir var',ev("()=>S.is235.m.edirne")==130);T.sh('tuttu')
    s=ev("()=>__cs91.saklan('edirne')");T.ol('beceri saklanmayı uzatır',ev("()=>{S.beceri.gizlilik=80;S.beceri.izsurme=60;const x=__cs91.saklan('edirne');return x}")>s+50,s)
    T.ol('kapı erken satın alınmaz',ev("()=>!!__cs91.kapiEngel('edirne')"));ev("()=>{S.gun+=20;render()}");han();tik('[data-cs91=ac]','yeniden aç');T.sh('hazir');tik('#cs91 [data-cs91=kapi]','nöbetçiyi satın al');T.ol('nöbetçi alındı',ev("()=>S.cs91.edirne")==1)
    ev("()=>{const b=document.getElementById('cs91');if(b)b.remove();S.stok.bugday=200;S.panel=null;S.son=null;S.vs227=S.vs227||{};const r=sehirKusatBas();window._r=r;S.son=null;render()}");pg.wait_for_timeout(1500);tem();T.ol('kuşatma başladı',ev("()=>!!S.kusatma"),ev("()=>window._r"));ev("()=>{kusGun(1);S.son=null;render()}");T.ol('keşif hazır',ev("()=>S.kusatma.kesif===true&&S.kusatma.cs91===1"));pg.wait_for_timeout(1500)
    for _ in range(3):
        ev("()=>{const b=[...document.querySelectorAll('button')].find(b=>/Eve bırak/.test(b.textContent)&&b.getBoundingClientRect().width>4);if(b)b.click()}");pg.wait_for_timeout(400)
    T.sh('abluka');tik('[data-ab=casus]','kapıyı açsın');pg.wait_for_timeout(700);T.sh('acik');T.ol('kapı açık',ev("()=>__kc216f.C(S.kusatma).kapi")==0);T.ol('şehre gir düğmesi açık',ev("()=>!!document.querySelector('.gir.var')"))
    # mevsim
    ev("()=>{S.kusatma=null}")
    r=ev("()=>{const o={};for(const m of ['yaz','sonbahar','kis']){const n=__mv92.gunVar(m);const g=S.gun;S.gun=g+n+3;o[m]=fiyat('edirne','bugday');o[m+'h']=fiyat('edirne','demir');S.gun=g;}return o}");T.ol('yiyecek kışın pahalı, güzün ucuz',r['kis']>r['yaz']*1.3 and r['sonbahar']<r['yaz']*.9 and abs(r['kish']-r['yazh'])<.01,r)
    r=ev("()=>{const f=m=>{const g=S.gun;S.gun=g+__mv92.gunVar(m)+3;S.asker.moral=80;S.stok.bugday=300;const K=S.kusatma={sehir:'edirne',ad:'Edirne',garnizon:200,ilk:200,sur:100,moral:80,gun:0,kayit:[]};kusGun(1);K.yardimGun=99;K.hast=0;const a=S.asker.moral,y=K.yemek;kusGun(4);const o=[a-S.asker.moral,K.hast,K.kayit.some(x=>/Kış bastırdı/.test(x))];S.kusatma=null;S.gun=g;return o};return [f('yaz'),f('kis')]}");T.ol('kış kuşatması zor',r[1][0]>=r[0][0]+3 and r[1][2] and not r[0][2],r)
    ev("()=>{S.gun+=__mv92.gunVar('kis')+3;S.mod='sehir';S.panel='pazar';UI.sekme='harita';render()}");pg.wait_for_timeout(700);tem();T.sh('pazar');T.ol('pazarda yazar',ev("()=>/Kış: yiyecek/.test(document.querySelector('.mv92')?.textContent||'')"))
    T.ol('deniz yolu uzar',ev("()=>{const k={from:'istanbul',muh:15,gemi:true};kervanHedef(k);const y=k.toplamGun;return y>=2}"))
