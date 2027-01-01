#!/usr/bin/env python3
"""Görevler penceresi: şart satırları, ipuçları, düğmeler, sığma. Kullanım: gorevler.py [en boy]. Resimler /tmp/gv"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
AC="()=>{const o=document.getElementById('sd203');if(o)o.remove();document.querySelectorAll('#yl199,#kr226,#nr225').forEach(e=>e.remove());render();document.getElementById('gd213').click();}"
# ekrandaki kayıt: Abbas, 2.370 akçe, Saygın, asker 0, yol son adımda, bir sır açık
DUR="""()=>{S.es=null;S.esGun=null;S.cocuklar=[];S.mulk={};S.sahip={};S.krl=null;S.ordu={};S.para=2370;S.itibar=320;S.kervanlar=[];S.gorevler=[];S.hizmet=null;S.lordIliski={istanbul:12,edirne:22};S.sr187={sp:20,r:1,adam:[]};
 S.intikam=Object.assign(S.intikam||{},{bitti:true});S.hikayeAcildi=true;S.ruyaGoruldu=true;S.hikaye=0;S.hk206=1;__yl199.baslat('saray',true);S.yol199.adim=5;S.sehir='istanbul';
 const id='palas';S.sr210={};window.__srId=(window.__sir210ad||[])[0];S.rehber=new Proxy({},{get:()=>1});}"""
with basla('/tmp/gv',W,H) as T:
    pg,ol=T.pg,T.ol
    def ac():pg.evaluate(AC);pg.wait_for_timeout(300)
    SIG="()=>{const p=document.querySelector('.sd203p');const r=p.getBoundingClientRect();return [p.scrollHeight-p.clientHeight,Math.round(r.top),Math.round(r.bottom),innerHeight,p.scrollWidth-p.clientWidth]}"
    def sig(ad):
        s=pg.evaluate(SIG);ol('sığıyor '+ad,s[0]<=1 and s[1]>=0 and s[2]<=s[3] and s[4]<=1,s)
    # görünen liste: yalnız kabul edilen işler ve süren hikâyeler
    T.kur();pg.evaluate(DUR);t=pg.evaluate("__gorev203().map(g=>g.b)");ol('kendiliğinden hedef yok',not [x for x in t if x.startswith(('Yol','Rüya','Rehber','İlk hedef','İpucu'))],t)
    pg.evaluate("()=>{S.gorevler=[{metin:'Edirne tüccarına 20 kile buğday götür',son:S.gun+9,veren:'Hancı Yusuf',sehir:'edirne'}];}");ac();T.sh('sade');ol('kabul edilen iş görünüyor','Edirne tüccarına' in pg.locator('.sd203p').inner_text());sig('sade');pg.evaluate("S.gorevler=[]")
    # eski şart satırları pencereden ve güven turları sohbetten kalktı (29 Aralık); kod duruyor, yalnız yazıları denetlenir
    pg.evaluate("()=>{window.__sade228=window.__sade228eski}")
    T.kur();pg.evaluate(DUR)
    # her yol adımı ve her rüya hedefi boş ya da bozuk yazı üretmez
    r=pg.evaluate("""()=>{const k=[];const bak=(ad)=>{const t=JSON.stringify(__gorev203().map(g=>[g.b,g.m,g.ip,g.st,g.ya]));if(/undefined|NaN|\\[object/.test(t))k.push(ad+t);return t;};
      for(const y in __yl199.YOL)__yl199.YOL[y].A.forEach((a,i)=>{__yl199.baslat(y,true);S.yol199.adim=i;bak(y+i);});
      for(let i=0;i<HIKAYE.length;i++){S.hikaye=i;const t=JSON.parse(bak('ruya'+i)).find(x=>/^Rüya/.test(x[0]));if(!t||!(t[3]||t[4]))k.push('rüya '+i);else console.log(t[1]);}S.hikaye=0;S.lordIliski={};S.sr187=null;S.yol199.adim=5;bak('boş');__yl199.baslat('saray',true);S.yol199.adim=5;S.lordIliski=null;try{bak('ilişkisiz');}catch(e){k.push(e.message)}S.lordIliski={};return k;}""");ol('bütün adımlar temiz',not r,r)
    # en kalabalık hâl
    T.kur();pg.evaluate(DUR);pg.evaluate("""()=>{S.para=9000;S.gorevler=[{metin:'Edirne tüccarına 20 kile buğday götür',son:S.gun+9,veren:'Hancı Yusuf',sehir:'edirne'},{metin:'Bursa yolundaki haydutları dağıt',son:S.gun+5,veren:'Muhtar',sehir:'bursa'}];}""");ac();T.sh('kalabalik');sig('kalabalık')
