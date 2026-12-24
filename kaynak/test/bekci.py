#!/usr/bin/env python3
"""Bekçi: oyunun bütün ekranlarını telefon boyutunda açar, bozulmaları yakalar.
Kullanım: python3 test/bekci.py [dosya.html] [genişlik yükseklik]  -> çıkış kodu 0 = temiz"""
import sys,json,os
os.makedirs('/tmp/bk',exist_ok=True)
from playwright.sync_api import sync_playwright
F=sys.argv[1] if len(sys.argv)>1 and sys.argv[1].endswith('.html') else '/home/claude/tg.html'
nums=[int(x) for x in sys.argv[1:] if x.isdigit()];W,H=(nums+[414,794])[:2]
src=open('/home/claude/test/sweep158.py').read();START=src.split("JS='''")[1].split("'''")[0]
SET="""window.__pgOff=false;S.hikayeKart=null;S.acik=S.acik||{};['atolye','demirci','emlak','fetih','kervan','mekan','ordu','saray','sarraf','tuccar'].forEach(k=>S.acik[k]=1);
if(S.zincir){S.zincir.adim=99;['lonca','hoca','pazar','arena','tuccar','demirci','saray','hamam','harita','atolye','mulk','kapi','han','lord','sahaf','arka'].forEach(k=>S.zincir.ac[k]=1);}
S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.yol199=null;document.querySelectorAll('#yl199').forEach(e=>e.remove());S.para=90000;S.itibar=900;S.ordu={acemi:30,okcu:10};S.hanciKonus=null;S.sohbet=null;S.tanis=null;S.dugun=null;S.mod='sehir';S.sehir='istanbul';S.namT170=99;S.yasBaz=20;"""
# beklenen şehir butonları (görünmezse HATA)
SEHIR=['Pazar','Arena','Han','Saray','Tüccar','Demirci','Atölye','Mülk','Harita','Banka']
PANEL=['han','demirci','lord','atolye','m_hamam','m_ibadet','tuccar','arena','banka','arka','mulk','pazar']
KAYAR={'pazar','han>kisi'}  # aşağı kayması serbest ekranlar
OLC="""(tag)=>{const r={tag,err:[],uyari:[]};const app=document.getElementById('app');const nav=document.getElementById('nav');
 const fs=document.querySelector('.duelfs');const w=fs||app.querySelector('.win');
 if(!w){r.err.push('ekran boş (win yok)');return r;}
 const txt=(w.innerText||'').trim();const btn=[...w.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
 if(txt.length<15&&btn.length===0)r.err.push('boş ekran');
 btn.forEach(b=>{if(b.closest('details:not([open])'))return;if(!(b.innerText||'').trim()&&!b.getAttribute('aria-label')&&!b.querySelector('svg,img'))r.err.push('yazısız buton '+(b.dataset.a||''));});
 if(document.documentElement.scrollWidth>innerWidth+2)r.err.push('yatay taşma '+document.documentElement.scrollWidth);
 [...w.querySelectorAll('*')].forEach(e=>{const cs=getComputedStyle(e);if((cs.overflowX==='auto'||cs.overflowX==='scroll')&&e.scrollWidth>e.clientWidth+4&&e.clientWidth>0&&!e.closest('.harkap,.harsar'))r.err.push('yana kayan öğe '+e.className);});
 if(!fs&&nav&&tag!=='dunya'&&getComputedStyle(nav).display!=='none'){const lim=nav.getBoundingClientRect().top;const alt=w.getBoundingClientRect().bottom+scrollY;if(alt>lim+4)r.uyari.push('aşağı taşma '+Math.round(alt-lim)+'px');}
 if(document.getElementById('pgbar')&&getComputedStyle(document.getElementById('pgbar')).display!=='none')r.err.push('sayfa çubuğu görünüyor');
 r.btn=btn.length;return r;}"""
DUZ=r"""()=>{const app=document.getElementById('app');const ov=[...document.querySelectorAll('#sy185,#sr187,#gz52,#tk191,#sh192,#nf193,#sf194,#in195s')].pop();const fs=document.querySelector('.duelfs');const w=ov||fs||app.querySelector('.win')||app;const ZM=document.body.classList.contains('pgz')?(parseFloat(getComputedStyle(document.body).getPropertyValue('--pgz'))||1):1;const o={tasan:[],grup:[],kucuk:[],buyuk:[],fon:{},zoom:ZM};
 const gor=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden';};
 const ad=e=>(e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'')+(e.dataset&&e.dataset.a?'['+e.dataset.a+']':''));
 const B=[...w.querySelectorAll('button,.chip,.tile')].filter(gor);
 B.forEach(b=>{if(b.scrollWidth>b.clientWidth+2||b.scrollHeight>b.clientHeight+3)o.tasan.push(ad(b)+' «'+(b.innerText||'').trim().slice(0,30).replace(/\n/g,' ')+'»');});
 const P=new Set(B.map(b=>b.parentElement));P.forEach(pa=>{const K=[...pa.children].filter(x=>B.includes(x));if(K.length<2)return;const sat={};K.forEach(k=>{const t=Math.round(k.getBoundingClientRect().top/4);(sat[t]=sat[t]||[]).push(k);});
  Object.values(sat).forEach(L=>{if(L.length<2)return;const h=L.map(x=>Math.round(x.getBoundingClientRect().height)),f=L.map(x=>parseFloat(getComputedStyle(x).fontSize));
   if(Math.max(...h)-Math.min(...h)>5||Math.max(...f)-Math.min(...f)>1)o.grup.push(ad(pa)+' h='+h.join('/')+' f='+f.join('/'));});});
 const T=[...w.querySelectorAll('*')].filter(e=>!e.closest('svg')&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1)&&gor(e));
 T.forEach(e=>{const f=Math.round(parseFloat(getComputedStyle(e).fontSize)*ZM);o.fon[f]=(o.fon[f]||0)+1;if(f<11)o.kucuk.push(ad(e)+' '+f+'px «'+e.textContent.trim().slice(0,20)+'»');if(f>26&&!/^h[1-3]$/i.test(e.tagName))o.buyuk.push(ad(e)+' '+f+'px');});
 o.btnler=B.map(b=>{const r=b.getBoundingClientRect(),cs=getComputedStyle(b);const sm=b.querySelector('small');return [ad(b.parentElement),ad(b),Math.round(parseFloat(cs.fontSize)*ZM),Math.round(r.width),Math.round(r.height),sm?Math.round(parseFloat(getComputedStyle(sm).fontSize)):0,(b.innerText||'').trim().slice(0,18).replace(/\n/g,' ')];});return o;}"""
sonuc=[];hatalar=[]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':W,'height':H})
    pe=[];pg.on('pageerror',lambda e:pe.append(str(e)[:160]))
    pg.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#nav{padding-bottom:34px!important}#sonbar,.yeniac,#kapigec,#nm170{display:none!important}';document.head.appendChild(s);});")
    pg.goto('file://'+F);pg.wait_for_timeout(600);pg.evaluate(START);pg.wait_for_timeout(500)
    def ac(js,tag,bekle=650):
        n0=len(pe);pg.evaluate("async()=>{"+SET+js+"render();}");pg.wait_for_timeout(bekle)
        r=pg.evaluate(OLC,tag);r['err']+= ['JS hatası: '+x for x in pe[n0:]]
        if tag.split('>')[0].replace('panel:','') in KAYAR or tag.replace('panel:','') in KAYAR:r['uyari']=[]
        try:r['duz']=pg.evaluate(DUZ)
        except Exception as ex:r['duz']=None
        try:pg.screenshot(path='/tmp/bk/%03d_%s.png'%(len(sonuc),tag.replace('>','_').replace(':','_').replace(' ','_')))
        except Exception as ex:r['duz']=None;print('DUZ',str(ex)[:300])
        sonuc.append(r);return r
    def tikla_hepsi(sel,tag):
        n=pg.evaluate(f"()=>document.querySelectorAll('{sel}').length")
        for i in range(min(n,10)):
            n0=len(pe);pg.evaluate(f"(i)=>{{const t=[...document.querySelectorAll('{sel}')][i];t&&t.click()}}",i);pg.wait_for_timeout(450)
            r=pg.evaluate(OLC,f'{tag}>{i}');r['err']+=['JS hatası: '+x for x in pe[n0:]]
            if tag.replace('panel:','').split(' ')[0] in KAYAR:r['uyari']=[]
            try:r['duz']=pg.evaluate(DUZ)
            except Exception as ex:r['duz']=None;print('DUZ',str(ex)[:300])
            sonuc.append(r)
    # şehir ekranı
    r=ac("UI.sekme='harita';S.panel=null;","sehir")
    t=pg.evaluate("()=>[...document.querySelectorAll('.sehirtiles .tile')].map(x=>x.innerText.trim())")
    for s in SEHIR:
        if not any(s in x for x in t):r['err'].append('şehir butonu yok: '+s)
    # alt menü sekmeleri
    for sk in ['karakter','envanter','ordu']:ac(f"UI.sekme='{sk}';S.panel=null;",sk)
    ac("S.ev2=null;S.kira=null;UI.sekme='harita';S.panel='han';UI.hanSek='oda';","han>kira")
    ac("S.kira={c:S.sehir,bit:S.gun+5};UI.sekme='harita';S.panel='han';UI.hanSek='oda';","han>oda")
    pg.evaluate("()=>{UI.hanSek=null;}")
    ac("S.ev2=null;UI.hanOda=true;UI.sekme='defter';S.panel=null;","defter>hanoda")
    if pg.evaluate("()=>UI.sekme")!='defter':r_=None
    ac("S.ev2={c:S.sehir,sv:1,oda:5,harem:false,calisma:true};UI.sekme='defter';S.panel=null;","defter")
    ac("S.ev2={c:S.sehir,sv:1,oda:5,harem:false,calisma:true};S.kitaplar=['iskender','prens','kanun','tevarih','vegetius','pacioli','bahriye','retorik','anabasis','mukaddime','kabus'];S.okunan=['kabus'];S.kitapIl={prens:2};UI.sekme='harita';S.panel='evim';UI.evSek='oda';UI.raf170=true;UI.kitap170=null;","evim>kitaplik")
    ac("UI.raf170=true;UI.kitap170='mukaddime';S.panel='evim';","evim>kitap")
    ac("UI.raf170=true;UI.kitap170='mukaddime';UI.oku170={id:'mukaddime',ch:2,p:0};S.panel='evim';","evim>okuyucu")
    pg.evaluate("()=>{UI.oku170=null;}")
    ac("UI.kitap170=null;UI.raf170=false;S.kitapSon170={id:'prens',i:4,n:4,baslik:'Talih',ders:'Talih bir nehir gibidir; set çekmeyeni sel götürür.',kaz:[['Siyaset +18',true],['💡 Yeni bir söz öğrendin',true]],bitti:true,soz:'İnsanlar ellerine değil gözlerine göre yargılar.'};S.panel='evim';","evim>kitapsonuc")
    pg.evaluate("()=>{S.kitapSon170=null;UI.raf170=false;UI.kitap170=null;}")
    ac("S.aktif={tur:'yol',from:'istanbul',to:'moskova',p:.3,gecen:0,durdu:true,gun:5};S.mod='dunya';S.enc={tip:'haydut',ad:'Kara İvan',sayi:12,metin:'Kara İvan ve 12 adamı yolu kesmiş: razboynikler! \\u0022Stoy! Keseni bırak!\\u0022'};","yol>haydut")
    ac("S.enc={tip:'olay',v:'yarali',metin:'Yol kenarında yaralı bir strelets oturuyor; atı kaçmış.',secenek:[['sar','🩹 Yarasını sar','x'],['gec','➡ Yoluna devam et','y']]};","yol>yarali")
    pg.evaluate("()=>{S.enc=null;S.aktif=null;S.mod='sehir';}")
    # harem (evli)
    r=ac("const k=S.kisiler.find(x=>x.cins==='k')||S.kisiler[0];S.es=k.id;S.esGun=S.gun-6000;S.cocuklar=[{ad:'Ali',cins:'e',dogum:S.gun-5800}];UI.sekme='harem';S.panel=null;","harem")
    if pg.evaluate("()=>UI.sekme")!='harem':r['err'].append('Aile ekranı evde açılmadı')
    ac("UI.sekme='harita';S.panel='evim';UI.evSek=null;","evim")
    if not pg.evaluate("()=>!!document.querySelector('[data-t=\"evt160\"][data-k=\"harem\"]')"):r['err'].append('Evde Aile düğmesi yok (evliyken)')
    ac("window.__gl159.gelenEkle({tip:'k',id:S.kisiler[0].id,ad:'Ayşe',kim:'tüccar kızı',c:S.sehir,metin:'Selam.',d:2,cevapGerek:true,tur:'ozlem'});S.ev2.tadilat={k:'oda',bit:S.gun+3,bas:S.gun};UI.sekme='harita';S.panel='evim';UI.evSek=null;","evim>tadilat")
    pg.evaluate("()=>{S.ev2.tadilat=null;}")
    ac("S.olay161=null;S.panel='han';window.__ol161.olayBaslat(window.__ol161.OLAY.find(e=>e.id==='bakan'),false);","olay>han")
    pg.evaluate("()=>{S.olay161=null;}")
    ac("UI.sekme='harita';S.panel='evim';UI.evSek='yolla';UI.ulak161='lord';S.kabulGun={istanbul:1,edirne:1,bursa:1};","evim>ulak")
    ac("UI.ulakLord='edirne';","evim>ulak>lord")
    pg.evaluate("()=>{UI.ulakLord=null;UI.ulak161=null;}")
    for ek in ['oda','kabul','yolla']:ac(f"UI.sekme='harita';S.panel='evim';UI.evSek='{ek}';",'evim>'+ek)
    for ek in ['gelen','calisma','elci','para','tapu']:ac(f"UI.sekme='harita';S.panel='evim';UI.evSek='{ek}';",'evim>'+ek)
    ac("UI.evSek=null;S.panel=null;UI.ansikEv=true;UI.sekme='ansik';","ansik")
    for an in range(12):ac(f"UI.ansikEv=true;UI.sekme='ansik';UI.ansSek={an};UI.ansDet=null;",f'ansik>{an}')
    pg.evaluate("()=>{UI.ansSek=null;}")
    pg.evaluate("()=>{UI.ansikEv=false;S.gelen=[];}")
    ac("UI.haremSek='cocuk';UI.sekme='harem';","harem>cocuk");pg.evaluate("()=>{UI.haremSek=null;}")
    pg.evaluate("()=>{S.es=null;S.cocuklar=[];S.ev2=null;}")
    # mekânlar ve alt sekmeleri
    for pn in PANEL:
        ac(f"UI.sekme='harita';S.panel='{pn}';UI.lordSek=null;UI.hanSek=null;","panel:"+pn)
        tikla_hepsi('#app .win .seg button','panel:'+pn)
        if pn=='lord':tikla_hepsi('#app .lordkat button','panel:lord kategori')
        if pn=='han':
            for k in ['kisi','inz']:
                ac(f"UI.sekme='harita';S.panel='han';UI.hanSek='{k}';",f"panel:han>{k}")
    # sohbet & tanış tam ekran
    r=ac("const k=S.kisiler[0];k.tanis=true;k.gonul=55;UI.sekme='harita';S.panel='m_hamam';sohbetAc(k.id);","sohbet")
    if not pg.evaluate("()=>!!document.querySelector('.sohbetfs .fsarka')"):r['err'].append('sohbet tam ekran/arka plan yok')
    pg.evaluate("()=>{S.sohbet=null}")
    r=ac("S.tanis={id:SAHISLAR[0].id};UI.sekme='harita';S.panel=null;","tanis")
    # yeni ekranlar (arka sokak alt ekranları, düello, in, şehir hâli, divan)
    def kapat_ov():pg.evaluate("()=>{UI.sy185=null;UI.sr187=null;window.__gz52&&window.__gz52.dur();S.duello=null;S.dal=null;S.yerOlay=null;S.mola=null;S.enc=null;S.esirSecim=null;S.aktif=null;window.__in195son=null;document.querySelectorAll('#sy185,#sr187,#gz52,#tk191,#sh192,#nf193,#sf194,#in195s').forEach(e=>e.remove());}")
    for kod,tg in [("S.panel='arka';UI.sy185='namli';","arka>namli"),("S.panel='arka';setTimeout(()=>__gz52.hazirlik('kese'),0);","arka>kese"),("S.panel='arka';UI.sr187='tayfa';","arka>tayfa"),("S.panel='arka';setTimeout(()=>__gz52.hub(),0);","arka>gizli"),
                   ("S.panel=null;duelloBaslat({ad:'Kabadayı Ali',ek:0});","duello"),
                   ("S.panel=null;const Y=Object.values(YER).find(y=>y.tur==='kamp');S.aktif={tur:'yol',from:S.sehir,to:Y.c,yer:Y.id,p:1,gecen:0,durdu:true,yerVardi:true,sure:5,prev:snap()};S.mod='dunya';S.yerOlay={id:Y.id,cevap:null};","in"),
                   ("S.panel=null;const Y=Object.values(YER).find(y=>y.kale==='derbent');S.aktif={tur:'yol',from:S.sehir,to:Y.c,yer:Y.id,p:1,gecen:0,durdu:true,yerVardi:true,gun:5,sure:5,prev:snap()};S.mod='dunya';S.yerOlay={id:Y.id,cevap:null};","yer>derbent"),
                   ("S.panel=null;const Y=Object.values(YER).find(y=>y.kale==='hisar'&&y.elit);S.aktif={tur:'yol',from:S.sehir,to:Y.c,yer:Y.id,p:1,gecen:0,durdu:true,yerVardi:true,gun:5,sure:5,prev:snap()};S.mod='dunya';S.yerOlay={id:Y.id,cevap:null};","yer>hisar"),
                   ("S.panel=null;const Y=Object.values(YER).find(y=>y.tur==='kacak');S.aktif={tur:'yol',from:S.sehir,to:Y.c,yer:Y.id,p:1,gecen:0,durdu:true,yerVardi:true,gun:5,sure:5,prev:snap()};S.mod='dunya';S.yerOlay={id:Y.id,cevap:null};","yer>kacak"),
                   ("S.panel=null;const Y=Object.values(YER).find(y=>y.tur==='maden');S.aktif={tur:'yol',from:S.sehir,to:Y.c,yer:Y.id,p:1,gecen:0,durdu:true,yerVardi:true,gun:5,sure:5,prev:snap()};S.mod='dunya';S.yerOlay={id:Y.id,cevap:null};","yer>maden"),
                   ("S.panel=null;S.aktif={tur:'yol',from:S.sehir,to:'edirne',p:.3,gecen:1,durdu:true,gun:5,sure:5,prev:snap()};S.mod='dunya';S.esirSecim={esir:8,kaynak:'Eşkıya Yusuf'};","yol>esir"),
                   ("S.panel=null;S.ordu={acemi:30};orduSay();S.asker.sayi=30;S.aktif={tur:'yol',from:S.sehir,to:'edirne',p:.3,gecen:1,durdu:true,gun:5,sure:5,prev:snap()};S.mod='dunya';S.enc={tip:'haydut',ad:'Eşkıya Yusuf',sayi:13,gece:1,metin:'🌙 Gece pususu! Karanlıkta oklar vızıldadı; Eşkıya Yusuf ve 13 adamı yolun iki yanından çıktı. \u0022Kesen bizimdir!\u0022'};","yol>pusu"),
                   ("S.panel=null;S.aktif={tur:'yol',from:S.sehir,to:'edirne',p:.5,gecen:2,durdu:true,gun:5,sure:5,prev:snap()};S.mod='dunya';S.mola={c:'edirne',tip:'Kervansaray',ad:'Kervansaray'};","yol>mola"),
                   ("S.panel=null;","sehirhali"),("S.panel=null;","divan")]:
        if tg=='sehirhali':pg.evaluate("()=>{try{window.__sh192.ac()}catch(e){}}")
        if tg=='divan':pg.evaluate("()=>{try{window.__nf193.ac()}catch(e){}}")
        ac("UI.sekme='harita';"+kod,tg,900)
        kapat_ov();pg.evaluate("()=>{S.mod='sehir';}")
    # dünya haritası
    r=ac("UI.sekme='harita';S.panel=null;S.mod='dunya';S.hedef=null;","dunya",1200)
    pg.evaluate("()=>{S.hedef=S.sehir;render();}");pg.wait_for_timeout(600)  # 198: kart ancak şehir seçilince açılır
    if not pg.evaluate("()=>{const sh=document.getElementById('harSheet'),nv=document.getElementById('nav');const bt=sh&&sh.querySelector('[data-a=\"sehreDon\"]');if(!bt||!nv)return false;const r=bt.getBoundingClientRect();return r.height>10&&r.top>0&&r.bottom<=nv.getBoundingClientRect().top+2}"):r['err'].append('haritada şehre dön butonu görünmüyor')
    b.close()
E=[(r['tag'],e) for r in sonuc for e in r['err']];U=[(r['tag'],u) for r in sonuc for u in r['uyari']]
print(f"BEKÇİ {W}x{H}: {len(sonuc)} ekran · {len(E)} hata · {len(U)} uyarı")
for t,e in E:print('  ✗',t,'·',e)
for t,u in U:print('  ⚠',t,'·',u)
json.dump(sonuc,open('/tmp/bekci.json','w'),ensure_ascii=False)
sys.exit(1 if E else 0)
