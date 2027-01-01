#!/usr/bin/env python3
"""Köyden şehre, şehirden devlete (oyun_99_sehirkur): şartlar, şehir olma, bütün mekânlar, zaman, kayıt, harita, yol, kuşatma ve kayıp, devlet ve töre, yeni hayat. Kullanım: sehirkur99.py [en boy]. Resimler /tmp/sk99"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SIF=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'yorgun99.py'),encoding='utf8').read().split('SIF="""')[1].split('"""')[0]
TEM="['hikayeKart','son','olay161','konusma','enc','ruya','tanis','sohbet','parsomen','dugun','aw','dv67','kr226','yerOlay','mola'].forEach(k=>{S[k]=null});document.querySelectorAll('#dv67,#sonkart,#nr225,#sf194,#sh192,#nf193,#tk238,#bl79').forEach(e=>e.remove());"
with basla('/tmp/sk99',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur();pg.evaluate(SIF,{});W8=pg.wait_for_timeout;pg.on('response',lambda r:print('   404',r.url) if r.status==404 else None);js=lambda k:pg.evaluate("()=>{const R=__ky99,Q=__sk99;"+k+"}")
    SIG="()=>{const o=[],p=document.getElementById('ky_pn');if(p.scrollHeight>p.clientHeight+1)o.push('panel kayar '+(p.scrollHeight-p.clientHeight));const a=document.getElementById('ky_orta').clientHeight;if(a<200)o.push('harita dar '+a);document.querySelectorAll('#ky99 button:not(.yer)').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.height<44||r.bottom>innerHeight+1||e.scrollWidth>e.clientWidth+1))o.push(e.innerText.slice(0,30)+' '+Math.round(r.height))});return o}"
    def sig(ad):x=pg.evaluate(SIG);ol(ad+' sığıyor',not x,x)
    def sig9(ad):x=pg.evaluate("()=>{const k=document.querySelector('#pn99 .k');return !k?['yok']:k.scrollHeight>k.clientHeight+1?[k.scrollHeight-k.clientHeight]:[]}");ol(ad+' sığıyor',not x,x)
    tik=lambda t:pg.evaluate("t=>{const b=[...document.querySelectorAll('#ky_pn .d:not([disabled])')].find(b=>b.innerText.includes(t));if(!b)throw new Error('düğme yok: '+t+' / '+document.getElementById('ky_pn').innerText.slice(0,200));b.click()}",t)
    js("S.ordu={azap:150,yeniceri:20};orduSay();S.para=30000;S.itibar=2600;S.mod='dunya';S.panel=null;UI.sekme='harita';S.aktif=null;S.poz218=null;S.ceteler=[];S.hizmet=null;Object.keys(S.mulk||{}).forEach(c=>{delete S.mulk[c];delete S.sahip[c]});render()")
    pg.wait_for_function('window.__glHarita',timeout=30000);pg.wait_for_function('window.__ur29&&__ur29.uret',timeout=90000)
    P=js("const B=CITIES.bursa;for(let d=5;d<14;d+=.5)for(let a=0;a<6.2;a+=.3){const x=B.x+Math.cos(a)*d,y=B.y+Math.sin(a)*d;if(!denizde(x,y)&&!R.engelYer(x,y))return [x,y]}")
    n0=js("return [Object.keys(CITIES).length,ROADS.length]")
    js("S.poz218={x:%f,y:%f};R.kurK({x:S.poz218.x,y:S.poz218.y,c:'bursa',kul:'osm',t:R.tur(S.poz218.x,S.poz218.y)},'<b>Yeşilköy')"%tuple(P))
    js("Object.assign(R.K,{kad:3,halk:120,akce:2000,odun:300,tas:300,cit:3,sur:1});R.K.p[0]={t:'pazar',l:1};R.K.p[1]={t:'kisla',l:2};R.ac()");W8(600);T.sh('1_kasaba');sig('kasaba')
    c0=js("return Q.yakin(S.ky99)[0]");js("S.lordIliski['%s']=5"%c0)
    tik('Şehir olsun');W8(200);T.sh('2_sart');sig('şart sayfası');ol('şart tutmadan olmuyor',js("return Q.sehirOl()===false&&!S.ky99.sehir") and pg.evaluate("[...document.querySelectorAll('#ky_pn .d')].some(b=>b.disabled)"))
    js("Object.assign(R.K,{halk:190,sur:2});R.K.p[0].l=2;S.lordIliski['%s']=40"%c0);tik('Geri');tik('Şehir olsun')
    a=js("return [S.para,orduSay(),R.K.akce]");tik('Surları taştan');W8(700);T.sh('3_oldu');sig('kuruluş ekranı')
    b=js("return [S.para,orduSay(),CITIES.zkoy&&CITIES.zkoy.ad,S.mulk.zkoy,sahipOf('zkoy'),S.sehir,!!YER.koyum,Object.keys(CITIES).length,ROADS.length]")
    ol('para, asker, garnizon',b[0]==a[0]-12000+a[2]-1300 and b[1]==a[1]-60 and b[3]['garnizon']==120,[a,b]);ol('şehir tabloda, köy haritadan kalktı',b[2]=='Yeşilköy' and b[4]=='oyuncu' and b[5]=='zkoy' and not b[6] and b[7]==n0[0]+1 and b[8]>n0[1],b)
    tik('Haritaya çık');W8(1500);js(TEM+"render()");W8(1200);js("const G=__glHarita;G.zoomDugme(1);G.orta();");W8(1500);T.sh('4_harita');ol('haritada şehir var',js("return __glHarita.sehirler.some(c=>c.id==='zkoy')"))
    # bütün mekânlar
    for p in ('','pazar','ticaret','demirci','atolye','tuccar','lord','han','banka','arka','arena','m_ibadet','ev'):
        n=len(T.hata);js(TEM+"S.aktif=null;S.sehir='zkoy';S.poz218=null;S.mod='sehir';S.panel='%s'||null;render();%srender()"%(p,TEM));W8(350);T.sh('m_'+(p or 'sehir'));t=pg.evaluate("document.getElementById('app').innerText");ol('mekân '+(p or 'şehir'),len(T.hata)==n and 'undefined' not in t and 'NaN' not in t,[T.hata[n:n+2],[x for x in t.split('\n') if 'undefined' in x or 'NaN' in x][:3]])
    # hancı, tüccar sohbeti
    for tip in ('hanci','tuccar'):
        n=len(T.hata);r=js(TEM+"S.panel=null;render();try{__es63.ac('%s','zkoy')}catch(e){return ''+e}return ''"%tip);W8(500);T.sh('s_'+tip);t=pg.evaluate("document.body.innerText");ol('sohbet '+tip,not r and len(T.hata)==n and 'undefined' not in t,[r,T.hata[n:n+2]]);js("try{__sl79.kapat&&__sl79.kapat()}catch(e){}S.huzur=null;S.konusma=null;S.sohbet=null;")
    # kayıt gidip gelir
    js(TEM+"S.panel=null;S.mod='dunya';S.ekran='oyun';kaydet()");r=js("const s=yukle();return [!!s,s&&s.sehir,s&&!!s.mulk.zkoy]");ol('kayıt okunuyor',r==[True,'zkoy',True],r)
    r=js("const d=S;const f=fresh();const a=!CITIES.zkoy&&!f.pazar.zkoy&&!ROADS.some(r=>r.includes('zkoy'));const s=yukle();return [a,!!s,!!CITIES.zkoy]");ol('yeni hayatta şehir yok, kayıt açılınca geri geliyor',r==[True,True,True],r);ol('tablolar temiz',js("Q.senk({});const n=[Object.keys(CITIES).length,ROADS.length];Q.senk(S);return n")==n0)
    # dönem paketi tabloları sıfırlarsa
    ol('dönem paketi yazınca geri konuyor',js("DONEM.uygula('d1550');const a=!CITIES.zkoy;render();return a&&!!CITIES.zkoy&&!!HANLAR.zkoy"))
    # zaman: iki yıl
    r=js("window.__hizli=1;"+TEM+"S.panel=null;S.para=200000;S.mulk.zkoy.huzur=80;for(let i=0;i<400;i++){gunIsle();"+TEM+"if(S.mulk.zkoy){S.mulk.zkoy.huzur=Math.max(70,S.mulk.zkoy.huzur);S.mulk.zkoy.garnizon=Math.max(150,S.mulk.zkoy.garnizon);if(S.mulk.zkoy.kusat)S.mulk.zkoy.kusat=null}}return [!!S.mulk.zkoy,S.ky99.sehir.b,CITY_EK.zkoy.b,Q.gerek(),S.ky99.h,mulkGelir('zkoy'),sehirGider('zkoy'),Object.values(S.pazar.zkoy).every(x=>isFinite(x))]");print('   400 gün',r);ol('400 gün: ayakta, büyüdü, tek şehirle devlet açıldı',r[0] and r[1]==2 and r[2]==2 and r[3]==1 and r[7],r)
    # yol
    r=js(TEM+"S.para=5000;S.sehir='bursa';S.poz218=null;S.mod='dunya';S.stok.bugday=50;__git25('zkoy');return [!!S.aktif,S.aktif&&S.aktif.to,S.aktif&&S.aktif.gun]");ol('yola çıkılıyor',r[0] and r[1]=='zkoy',r);js("S.aktif=null;S.sehir='zkoy';render()")
    # devlet ve töre
    ol('üç şehirsiz devlet kurma açık',js("return mulkler().length")==1)
    js(TEM+"S.devlet=null;UI.sekme='krallik';UI.kr99=null;S.panel=null;render()");W8(600);T.sh('5_krallik');ol('Krallık sayfasında devlet kutusu',pg.evaluate("/Devlet(ini)? (kur|ilan)/i.test(document.getElementById('app').innerText)"),pg.evaluate("document.getElementById('app').innerText.slice(0,500)"))
    g0=js("return [mulkGelir('zkoy'),sehirGider('zkoy'),mulkSavunma('zkoy')]")
    js(TEM+"uiG().dvAd='Yeşil Beylik';const b=document.createElement('button');b.dataset.t='n156';b.dataset.k='kur';krlTik('krl',b);"+TEM+"render()") if pg.evaluate("typeof uiG==='function'") else js(TEM+"S.devlet={ad:'Yeşil Beylik',gun:S.gun};Q.ilan();render()")
    W8(300);[(js("[...document.body.children].forEach(e=>{const g=getComputedStyle(e);if(!['app','fxk','pn99','ky99','glm'].includes(e.id)&&g.position==='fixed'&&e.offsetHeight>=innerHeight*.8)e.remove()});"+TEM+"S.kart208=[];render()"),W8(300)) for _ in range(4)];ol('töre kendiliğinden açılıyor',pg.evaluate("!!document.querySelector('#pn99')&&/Toprak kimindir/.test(document.querySelector('#pn99').innerText)"),js("return [S.devlet,S.ky99.ts,__pn99.bos(),Object.keys(S).filter(k=>S[k]&&typeof S[k]==='object'&&['hikayeKart','son','huzur','kusatma','olay161','dal','enc','dv67'].includes(k)),[...document.body.children].filter(e=>e.id!=='app'&&e.offsetHeight>=innerHeight*.8&&getComputedStyle(e).position==='fixed').map(e=>e.id+'|'+e.className)]"))
    if not pg.evaluate("!!document.querySelector('#pn99')"):js('Q.toreAc()')
    for i,v in enumerate((1,1,2)):T.sh('6_tore%d'%i);sig9('töre %d'%(i+1));pg.evaluate("v=>document.querySelectorAll('#pn99 [data-pn=c]')[v].click()",v);W8(150)
    T.sh('7_tore');sig9('töre özeti');g1=js("return [mulkGelir('zkoy'),sehirGider('zkoy'),mulkSavunma('zkoy'),S.ky99.tore]");ol('töre işliyor',g1[3]==[1,1,2] and abs(g1[0]/g0[0]-1.176)<.01 and g1[1]==g0[1] and abs(g1[2]/g0[2]-1.1)<.02,[g0,g1]);pg.evaluate("document.querySelector('#pn99 [data-pn=x]').click()");W8(400);T.sh('8_krallik')
    ol('Töre kutusu var',pg.evaluate("!!document.querySelector('[data-sk99]')"))
    # kuşatma ve kayıp
    n=len(T.hata);r=js("mulkKaybet('zkoy','isyan');"+TEM+"render();return [sahipOf('zkoy'),CITY_EK.zkoy.lord,!!CITIES.zkoy,Q.gerek(),S.devlet&&S.devlet.ad]");ol('şehir düşünce haritada kalıyor, beyi var',r[0]!='oyuncu' and bool(r[1]) and r[2] and r[3]==3 and len(T.hata)==n,r)
    js(TEM+"UI.sekme='harita';S.mod='sehir';S.panel='lord';S.sehir='zkoy';render()");W8(500);T.sh('9_dustu');ol('düşmüş şehrin lordu açılıyor',len(T.hata)==n,T.hata[n:n+3])
    for i in range(1):js("for(let i=0;i<60;i++){gunIsle();"+TEM+"}")
    ol('sonra da günler işliyor',len(T.hata)==n,T.hata[n:n+3])
