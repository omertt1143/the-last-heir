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
    # şart satırları eski listeyle sınanır (rüya ve yol hedefleri artık pencerede yok)
    pg.evaluate("()=>{window.__sade228=window.__sade228eski}");T.kur();pg.evaluate(DUR)
    pg.evaluate("()=>{const e=__sir210;window.__sir210=()=>[{ik:'🗡',b:\"Sır · Kara Tur'un Palası · 1/4\",m:'Erdebil · Demirci',ip:'Mühürdeki işareti tanıyacak bir demirci',btn:'<button class=\"chip\" data-sd203=\"sehirgit\" data-c=\"erdebil\">🗺 Haritada</button>'}].concat(e());}")
    ac();T.sh('pencere');sig('dolu');t=pg.locator('.sd203p').inner_text();print(t)
    ol('son adım yazıyor','6. adım (son)' in t.replace('ADIM (SON)','adım (son)'),t)
    ol('tımar şartı','✓ Nam Saygın' in t and 'ilişki 22/30' in t);ol('rüya sade','İlk şehrini fethet\n' in t and 'Asker 0/50' in t and '/20.000' in t and 'Lordla ilişki 22/60' in t)
    ol('rozet ipucunu saymıyor',pg.locator('#gd213 i').inner_text()=='3',pg.locator('#gd213').inner_text())
    for k in ('evlen','kervan'):
        for g in range(5):
            pg.evaluate('(g)=>{S.gun=9100+g*7;}',g);ac()
            if pg.locator(f'[data-sd203="ipgit"][data-k="{k}"]').count():break
        b=pg.locator(f'[data-sd203="ipgit"][data-k="{k}"]')
        if not b.count():ol(k+' düğmesi',False);continue
        b.click();pg.wait_for_timeout(1800);T.sh('git_'+k);ol(k+' Git',pg.locator('#sd203').count()==0 and pg.evaluate("S.panel")=={'evlen':'han','kervan':'tuccar'}[k],pg.evaluate("[S.panel,UI.hanSek,UI.tucSek]"))
        pg.evaluate("()=>{S.panel=null;UI.hanSek=null;UI.tucSek=null;}")
    ac();pg.locator('[data-sd203="yolgit"]').click();pg.wait_for_timeout(500);ol('yol Git',pg.evaluate("S.panel")=='lord');pg.evaluate("()=>{S.panel=null;S.huzur=null;}")
    ac();pg.locator('[data-sd203="sehirgit"]').first.click();pg.wait_for_timeout(6000);T.sh('haritada');ol('haritada işaretli, yola çıkmadı',pg.evaluate("S.mod=='dunya'&&S.hedef=='erdebil'&&!S.aktif"));pg.evaluate("S.mod='sehir';S.hedef=null")
    # ünlü kişiyle tanışma sohbetinden her adımda çıkılır; balonda son cevap yazar; yarıda bırakılan sürer
    CK='[data-a="tanisKapat"]:visible'
    def cikis(ad):
        pg.wait_for_timeout(900);T.sh('s_'+ad);b=pg.locator(CK);r=b.first.bounding_box() if b.count() else None;ol('çıkış var: '+ad,bool(r) and r['y']+r['height']<=H,r)
    T.kur();pg.evaluate("()=>{S.para=9000;S.tanis={id:SAHISLAR.find(x=>x.ad==='Mimar Sinan').id,secildi:null};S.son=null;render();}");pg.wait_for_timeout(1500);cikis('ilk')
    pg.locator('[data-a="tanisSec"]:visible').first.click();cikis('guven')
    pg.locator('[data-k="tsc"]:visible').first.click();cikis('tepki');g=pg.evaluate("[S.tanis.tur,S.tanis.gk,S.tanis.bik]")
    pg.locator(CK).first.click();pg.wait_for_timeout(400);ol('yarıda çıktı',pg.evaluate("!S.tanis"))
    pg.evaluate("()=>{const b=document.createElement('button');b.dataset.a='tanisAc';b.dataset.id=SAHISLAR.find(x=>x.ad==='Mimar Sinan').id;document.getElementById('app').appendChild(b);b.click();}");pg.wait_for_timeout(500)
    ol('kaldığı yerden sürdü',pg.evaluate("S.tanis&&[S.tanis.tur,S.tanis.gk,S.tanis.bik]")==g)
    for _ in range(9):
        if pg.evaluate("S.tanis.secildi!=null"):break
        b=pg.locator('[data-k="tdv"]:visible,[data-k="tsc"]:visible').first;b.click();pg.wait_for_timeout(250)
    cikis('cevap');t=pg.locator('.sfic').inner_text();ol('balonda cevap var','Yük yalnız' in t.replace('Aman! ','') and 'Ne istersin' not in t,t)
    pg.locator('[data-k="tdevam"]:visible').first.click();cikis('soru');t=pg.locator('.sfic').inner_text();ol('takip cevabı balonda','en sessiz adam' in t and '2/3' in t,t)
    pg.locator(CK).first.click();pg.wait_for_timeout(400);ol('çıktı',pg.evaluate("!S.tanis"))
    T.kur();pg.evaluate(DUR)
    # her yol adımı ve her rüya hedefi boş ya da bozuk yazı üretmez
    r=pg.evaluate("""()=>{const k=[];const bak=(ad)=>{const t=JSON.stringify(__gorev203().map(g=>[g.b,g.m,g.ip,g.st,g.ya]));if(/undefined|NaN|\\[object/.test(t))k.push(ad+t);return t;};
      for(const y in __yl199.YOL)__yl199.YOL[y].A.forEach((a,i)=>{__yl199.baslat(y,true);S.yol199.adim=i;bak(y+i);});
      for(let i=0;i<HIKAYE.length;i++){S.hikaye=i;const t=JSON.parse(bak('ruya'+i)).find(x=>/^Rüya/.test(x[0]));if(!t||!(t[3]||t[4]))k.push('rüya '+i);else console.log(t[1]);}S.hikaye=0;S.lordIliski={};S.sr187=null;S.yol199.adim=5;bak('boş');__yl199.baslat('saray',true);S.yol199.adim=5;S.lordIliski=null;try{bak('ilişkisiz');}catch(e){k.push(e.message)}S.lordIliski={};return k;}""");ol('bütün adımlar temiz',not r,r)
    # en kalabalık hâl
    T.kur();pg.evaluate(DUR);pg.evaluate("""()=>{S.para=9000;S.gorevler=[{metin:'Edirne tüccarına 20 kile buğday götür',son:S.gun+9,veren:'Hancı Yusuf',sehir:'edirne'},{metin:'Bursa yolundaki haydutları dağıt',son:S.gun+5,veren:'Muhtar',sehir:'bursa'}];}""");ac();T.sh('kalabalik');sig('kalabalık')
