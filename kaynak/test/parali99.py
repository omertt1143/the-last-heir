#!/usr/bin/env python3
"""Paralı birlikler (oyun_99_parali). Kullanım: parali99.py [en boy]. Resimler /tmp/pr99"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SIL="for(const k of ['hikayeKart','tanis','ruya','parsomen','aw','sohbet','enc','esirSecim','esir207','son','olay161','konusma','olum','kr226','dv67','savas','duello','mola','yerOlay','kov218','hanciKonus'])S[k]=null;"
with basla('/tmp/pr99',W,H) as T:
    pg,ol,sh=T.pg,T.ol,T.sh;ev=pg.evaluate;pg.add_style_tag(content='#sr210,#bl208,#hd96,#dv67,#nf193,#fl54{display:none!important}')
    def kur(ek=''):T.kur();ev("()=>{"+SIL+"S.pr99=null;S.tr99=null;S.avk97=null;S.av97=null;S.aktif=null;S.poz218=null;S.gun=700;S.mod='sehir';S.panel=null;S.para=50000;S.itibar=1000;S.ordu={azap:20};orduSay();S.stok.bugday=5000;S.kusatma=null;S.yz54=null;S.ceteler=S.ceteler||[];document.querySelectorAll('#pr99,#np169k,#ul54,#fl54').forEach(e=>e.remove());"+ek+"}")
    kur();r=ev("()=>Object.keys(__pr99.BL).map(id=>[id,__pr99.yer(id),__pr99.pesinM(id),__pr99.haftaM(id),(S.gun+=50,__pr99.yer(id)),S.gun-=50])");ol('altı bölük, yerleri var, göçüyorlar',len(r)==6 and all(x[1] for x in r) and any(x[1]!=x[4] for x in r),r);print('  ',[(x[0],x[1],x[2],x[3]) for x in r])
    kur();ev("()=>{S.sehir=__pr99.yer('kusak');render();}");pg.wait_for_timeout(300);ol('şehirde haber',ev("(document.getElementById('bl79')||{textContent:''}).textContent").find('iş arıyor')>0)
    ev("()=>{S.panel='han';render();}");pg.wait_for_timeout(500);sh('han');b=pg.locator('#app [data-pr99]');ol('handa düğme',b.count()==1);
    ev("__pr99.ac()");pg.wait_for_timeout(300);sh('kart');s=T.sig('#pr99 .k, #pr99 button');ol('kart sığıyor',not s,s);p=ev('[S.para,orduSay()]');pg.locator('#pr99 [data-pr99^="tut"]').first.click();pg.wait_for_timeout(300);sh('tuttun');r=ev("[S.para,orduSay(),S.ordu,__pr99.tutulan()]");ol('tutuldu, asker katıldı',r[0]<p[0] and r[1]>p[1] and len(r[3])==1,[p,r]);ev("document.getElementById('pr99').remove()")
    ev("()=>{UI.sekme='ordu';render();}");pg.wait_for_timeout(400);sh('ordu');ol('ordu sayfasında',pg.locator('#app [data-pr99]').count()==1)
    kur("S.sehir=__pr99.yer('kusak');");r=ev("()=>{__pr99.tut('kusak');const u=ASKERLER.sekban.ucret,p=S.para,g=S.gun;let k=0;const o=__pr99.D().tut.kusak;for(let i=0;i<7;i++){S.gun++;__pr99.gun();}return [S.para-p,60*u*7-__pr99.haftaM('kusak'),o.od-S.gun];}");ol('haftalık kesildi, günlük iade edildi',r[0]==r[1] and r[2]==7,r)
    r=ev("()=>{askerKayip(40);const x=__pr99.D().tut.kusak;return [x.sag,S.ordu.sekban,orduSay()];}");ol('kayıp paylaşılır',25<r[0]<35,r)
    r=ev("()=>{const n=__pr99.yolVer('kusak');return [n,S.ordu,__pr99.tutulan().length,S.avk97];}");ol('yol verince dostça ayrılır',r[0]>20 and r[2]==0 and not r[3],r)
    # para biter: üç gün mühlet, sonra huyuna göre
    for id,h in (('kusak','hain'),('bayrak','kotu'),('sagir','sadik')):
        kur(f"S.sehir=__pr99.yer('{id}');");r=ev("(id)=>{__pr99.tut(id);S.para=0;const o=[];for(let i=0;i<7;i++){S.gun++;S.para=0;__pr99.gun();}o.push(__pr99.D().tut[id]&&__pr99.D().tut[id].gec);const b=S.stok.bugday;for(let i=0;i<3;i++){S.gun++;S.para=0;__pr99.gun();}o.push(!!__pr99.D().tut[id],S.avk97,b-S.stok.bugday,orduSay());return o;}",id);ol(f'{h}: mühlet, sonra gider',r[0]==1 and r[1] is False and bool(r[2])==(h=='hain') and (r[3]>0)==(h=='kotu') and r[4]==20,r)
        if h=='hain':K=r[2]
    # hain olan uzun yolda peşine düşer
    kur();ev("(k)=>{S.sehir='istanbul';S.avk97=Object.assign(k,{gun:S.gun});S.ordu={azap:40};orduSay();let en=null;Object.keys(CITIES).forEach(c=>{if(c==='istanbul')return;try{const y=yolBilgi(c);if(!y.deniz&&y.g>=8&&(!en||y.g<en.g))en={c,g:y.g};}catch(e){}});__git25(en.c);UI.hiz=3;}",K);x=None
    for _ in range(50):
        pg.wait_for_timeout(500);x=ev("()=>{const kv=S.kov218;"+SIL+"S.kov218=kv;if(S.aktif&&!kv&&S.aktif.durdu){S.aktif.durdu=false;S.aktif.bekle218=false;zamanla();}const c=(S.ceteler||[]).find(c=>c.prl&&!/^cete_p_/.test(c.id));return [c&&[c.ad,c.sayi],!!(S.aktif&&S.aktif.kv97)];}")
        if x[0]:break
    ol('peşine düştü',x[0] and x[0][0]=='Kızıl Kuşaklılar' and x[0][1]==60,x);pg.wait_for_timeout(400);sh('kovala');ev("()=>{clearInterval(TICK);S.aktif=null;}")
    # haritada: kart, tut, savaş kimseyle arayı bozmaz
    kur("S.sehir=__pr99.yer('stradyot');");r=ev("()=>{__pr99.gun();const c=S.ceteler.find(c=>c.id==='cete_p_stradyot');return [c&&c.sayi,c&&Math.hypot(c.x-CITIES[S.sehir].x,c.y-CITIES[S.sehir].y),YER['cete_p_stradyot']&&YER['cete_p_stradyot'].ad];}");ol('haritada figürü var',r[0]==30 and r[1]<9 and r[2]=='Stradyotlar',r)
    ev("()=>{S.mod='dunya';S.panel=null;UI.sekme='harita';render();}");pg.wait_for_timeout(800);ev("()=>{"+SIL+"S.yz54=null;render();}");ev("__av97.kart?__av97.kart('cete_p_stradyot'):0");pg.wait_for_timeout(300);sh('harita');b=pg.locator('#np169k [data-pr99]');ol('haritadaki kartta tut',b.count()==1,b.count())
    if b.count():b.click();pg.wait_for_timeout(300);sh('harita_tut');ol('kart açıldı',pg.locator('#pr99').count()==1);ev("document.getElementById('pr99').remove()")
    kur("S.sehir=__pr99.yer('stradyot');");r=ev("()=>{__pr99.gun();S.lordIliski={edirne:20};const il=JSON.stringify(S.lordIliski),dp=JSON.stringify(S.dip||S.diplo||{});S.ordu={azap:90};orduSay();S.encCete='cete_p_stradyot';savasBaslat({ad:'Stradyotlar',sayi:30});savasBitir('zafer');return [il===JSON.stringify(S.lordIliski),dp===JSON.stringify(S.dip||S.diplo||{}),__pr99.musait('stradyot'),S.ceteler.some(c=>c.id==='cete_p_stradyot'&&!c.olu)];}");ol('yenince kimseyle ara bozulmaz, bölük dağılır',r==[True,True,False,False],r)
    kur("S.sehir=__pr99.yer('kusak');");r=ev("()=>{__pr99.tut('kusak');S.ordu={};orduSay();S.gun++;__pr99.gun();return __pr99.tutulan().length;}");ol('ordu bitince bölük biter',r==0,r)
