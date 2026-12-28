#!/usr/bin/env python3
"""Kendi köyünü kurma (oyun_99_koykur): şartlar, kurma, tek köy, hafta, kâhya, baskın, savaş ekranı, gelen kişi, harita, eski kayıt, sığma. Kullanım: koykur99.py [en boy]. Resimler /tmp/ky99"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SIF=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'yorgun99.py'),encoding='utf8').read().split('SIF="""')[1].split('"""')[0]
with basla('/tmp/ky99',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur();pg.evaluate(SIF,{});W8=pg.wait_for_timeout;js=lambda k:pg.evaluate("()=>{const R=__ky99;"+k+"}")
    SIG="()=>{const o=[],p=document.getElementById('ky_pn');if(document.getElementById('ky99').hidden)return ['kapalı'];if(p.scrollHeight>p.clientHeight+1)o.push('panel kayar '+(p.scrollHeight-p.clientHeight));const a=document.getElementById('ky_orta').clientHeight;if(a<200)o.push('harita dar '+a);document.querySelectorAll('#ky99 button:not(.yer)').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;if(r.height<44)o.push('küçük '+e.innerText);if(e.scrollWidth>e.clientWidth+1||r.right>innerWidth+1||r.bottom>innerHeight+1)o.push('taşma '+e.innerText);});return o;}"
    def sig(ad):x=pg.evaluate(SIG);ol(ad+' sığıyor',not x,x)
    tik=lambda t,n=0:pg.evaluate("([t,n])=>{const L=[...document.querySelectorAll('#ky_pn .d:not([disabled])')].filter(b=>b.innerText.includes(t));if(!L[n])throw new Error('düğme yok: '+t+' / '+document.getElementById('ky_pn').innerText.slice(0,200));L[n].click();}",[t,n])
    yaz=lambda:pg.evaluate("document.getElementById('ky_pn').innerText")
    HAF="const h=n=>{for(let i=0;i<n*7;i++){S.gun++;R.gunluk();}};"
    js("S.ordu={azap:30};S.para=500;S.itibar=100;S.mod='dunya';S.panel=null;UI.sekme='harita';S.aktif=null;S.poz218=null;S.ceteler=[];render()")
    pg.wait_for_function('window.__glHarita',timeout=30000);pg.wait_for_function('window.__ur29&&__ur29.uret',timeout=90000)
    # boş ve uygun bir nokta bul
    P=js("const B=CITIES.bursa;for(let d=5;d<14;d+=.5)for(let a=0;a<6.2;a+=.3){const x=B.x+Math.cos(a)*d,y=B.y+Math.sin(a)*d;if(!denizde(x,y)&&!R.engelYer(x,y))return [x,y]}")
    ol('uygun yer bulundu',bool(P),P);js("S.poz218={x:%f,y:%f};render()"%tuple(P));W8(500)
    ol('ordugâh kartında düğme var',pg.evaluate("!!document.querySelector('#sd218k .ky99b')"));T.sh('0_ordugah')
    pg.evaluate("document.querySelector('#sd218k .ky99b').click()");W8(900);T.sh('1_sart');sig('şart ekranı');x=yaz();ol('şartlar yazıyor, kurulamıyor','6.000 akçe' in x and '80 asker' in x and pg.evaluate("[...document.querySelectorAll('#ky_pn .d')].some(b=>b.disabled)"),x)
    tik('Vazgeç');ol('vazgeçince köy kurulmaz',js("return R.K===null&&!(S.ky99&&S.ky99.k)&&!YER.koyum"))
    turs=js("const s={};for(const c in CITIES){const B=CITIES[c];for(let a=0;a<6.2;a+=.5)for(const d of [5,8]){const x=B.x+Math.cos(a)*d,y=B.y+Math.sin(a)*d;if(!denizde(x,y)){const t=R.tur(x,y);s[t]=(s[t]||0)+1}}}return s");ol('yer türleri dağılmış',len(turs)>=4 and max(turs.values())<.75*sum(turs.values()),turs);print('   yer türleri',turs)
    js("S.ordu={azap:70,yeniceri:20};orduSay();S.para=9000;S.itibar=1000;render()");W8(300);pg.evaluate("document.querySelector('#sd218k .ky99b').click()");W8(700);T.sh('2_kur');sig('kurma ekranı')
    pg.fill('#ky_is','<b>Yeşilköy');tik('İlk kazığı');W8(500);T.sh('3_ilk');sig('ilk ekran')
    ol('kuruldu: para ve asker gitti',js("return [S.para,orduSay(),S.ordu.yeniceri]")==[3000,70,20],js("return [S.para,orduSay(),S.ordu.yeniceri]"));ol('haritada yeri var',js("return YER.koyum&&YER.koyum.ad==='<b>Yeşilköy'"));ol('ad html olarak işlenmiyor',pg.evaluate("!document.querySelector('#ky_ust b b')"))
    js("R.K.ad='Yeşilköy';");tik('Kasa');sig('kasa');tik('500 koy');ol('kasaya para kondu',js("return [S.para,R.K.akce]")==[2500,1400],js("return [S.para,R.K.akce]"));tik('200 kalsın');ol('kasadan para alındı',js("return [S.para,R.K.akce]")==[3700,200],js("return [S.para,R.K.akce]"));js("R.K.akce=900");tik('Kapat')
    tik('Kâhya:');sig('kâhya');tik('Para kazan');ol('emir değişti',js("return R.K.emir")=='kazan')
    pg.evaluate("document.querySelector('[data-kyp=\"0\"]').click()");sig('arsa');T.sh('4_arsa');tik('Tarla');ol('elle kuruluyor',js("return R.K.p[0].t")=='tarla');js("R.kapat()")
    js("render()");W8(300);ol('ikinci köy kurulamaz',js("const a=S.para;S.poz218={x:S.poz218.x+6,y:S.poz218.y};render();const b=!document.querySelector('#sd218k .ky99b');R.kurK({x:1,y:1,c:'bursa',kul:'osm',t:'ova'},'iki');return b&&S.para===a&&R.K.ad==='Yeşilköy'"))
    # zaman
    g=js(HAF+"const a=R.K.h;h(5);return [a,R.K.h,R.K.halk,R.K.p.filter(Boolean).length]");ol('yedi günde bir hafta, kâhya kuruyor',g[1]-g[0]==5 and g[2]>30 and g[3]>=5,g)
    g=js("return [S.ky99.konu,S.gunluk.slice(0,6).map(x=>x.m).join('|')]");ol('gelen kişi bekliyor, günlüğe yazıldı',bool(g[0]) and 'bekleyen biri' in g[1],g)
    js("R.ac()");W8(500);T.sh('5_kisi');sig('gelen kişi');ol('kişi ekranı açılıyor',pg.evaluate("!!document.querySelector('#ky_pn .kisi')"));pg.evaluate("[...document.querySelectorAll('#ky_pn .d:not([disabled])')].pop().click()");ol('cevaplayınca kalkıyor',js("return S.ky99.konu===null"));js("while(document.querySelector('#ky_pn .kisi')||document.querySelector('#ky_pn h1'))[...document.querySelectorAll('#ky_pn .d:not([disabled])')].pop().click();R.kapat()")
    # baskın: yeterse kâhya, yetmezse pencere
    g=js(HAF+"const K=R.K;S.ky99.konu=null;K.hb=0;K.h=6;S.ky99.g0=S.gun-42;K.halk=90;h(1);return [K.hb,K.def,S.ky99.bsk]");ol('savunması yeten baskını kâhya savar',g[0]==1 and g[1]>=1 and g[2] is None,g)
    js(HAF+"const K=R.K;S.ky99.konu=null;K.hb=3;K.h=28;S.ky99.g0=S.gun-7*28;K.halk=60;K.kad=1;K.cit=0;K.p=K.p.map(q=>q&&q.t==='kisla'?null:q);S.gun++;R.gunluk();S.poz218=null;S.mod='dunya';render()");W8(700);T.sh('6_baskin');sig('baskın')
    ol('yetmezse pencere açılıyor',js("return R.acik&&!!S.ky99.bsk") and 'Karşı koy' in yaz(),yaz()[:80]);tik('Karşı koy');W8(500);sig('savaş başı');tik('Savaş başlasın');W8(5000);T.sh('7_savas');sig('savaş')
    g=js("window.__hizli=1;const V=R.SV;let n=0;while(!V.bit&&n++<9000)R.savasAdim(1/60);return [V.bit,V.kaz]");ol('savaş bitiyor',g[0]==1,g);pg.wait_for_function("document.getElementById('ky_pn').innerText.includes('Köye dön')",timeout=15000);T.sh('8_sonuc');sig('sonuç');tik('Köye dön');ol('baskın kapandı',js("return S.ky99.bsk===null"))
    js("R.kapat()");g=js(HAF+"const K=R.K;S.ky99.konu=null;K.hb=3;K.h=28;S.ky99.g0=S.gun-7*28;K.halk=40;S.panel='x';S.gun++;R.gunluk();const a=!!S.ky99.bsk;for(let i=0;i<8;i++){S.gun++;R.gunluk()}S.panel=null;return [a,S.ky99.bsk,K.h,K.p.filter(q=>q&&q.y).length]");ol('bakılmazsa dört gün sonra kâhya dövüşür',g[0] and g[1] is None and g[3]>0,g)
    # ordu katkısı
    g=js("S.poz218={x:S.ky99.x,y:S.ky99.y};const a=R.savun();S.poz218=null;return a-R.savun()");ol('köydeyken ordu savunmaya katılır',g>20,g)
    # büyüme: kâhya, büyüt
    g=js(HAF+"const K=R.K,L=[];K.emir='buyut';K.p=Array(12).fill(null);Object.assign(K,{akce:900,odun:70,tas:16,ekmek:50,halk:22,kad:0,h:1,hb:0,cit:0,ol:{},huzur:60,bey:0,def:0});S.ky99.g0=S.gun-7;S.itibar=2600;S.ordu={};orduSay();let k=0;for(let i=0;i<140;i++){h(1);if(K.kad!==k){k=K.kad;L.push([k,K.h])}}return [L,K.kad,K.halk,K.akce,K.sur||0,K.def]");ol('kasabaya kadar büyüyor',any(x[0]==3 for x in g[0]),g);print('   basamaklar [basamak, hafta]',g)
    g=js(HAF+"const K=R.K;const a=K.kad;S.itibar=1000;K.kad=2;Object.assign(K,{halk:140,akce:9000,odun:900,tas:900});h(1);const b=K.kad;S.itibar=2600;return [b]");ol('kasaba Şanlı nam ister',g[0]==2,g)
    js("const K=R.K;K.kad=3;S.ky99.kut=3;S.ky99.bsk=null;S.ky99.konu=null;R.ac()");W8(500);T.sh('9_kasaba');sig('kutlama');tik('Devam');W8(200);T.sh('10_ana');sig('kasaba ana');js("R.kapat()")
    # harita
    js("S.poz218=null;S.mod='dunya';UI.sekme='harita';render()");W8(500);js("const G=__glHarita,d=S.ky99;G.goster?G.goster(d.x,d.y):0;G.cam.z=26;G.cam.x=innerWidth/2-d.x*26;G.cam.y=innerHeight*.42-d.y*26;G.senk(true)");W8(1500);T.sh('11_harita')
    ol('haritada resmi var',js("const o=__glHarita.yerS.koyum;return !!(o&&o.et9&&o.et9.visible)"))
    g=js("const c=document.querySelector('#glm canvas').getBoundingClientRect(),G=__glHarita,d=S.ky99;return [c.left+d.x*G.cam.z+G.cam.x,c.top+d.y*G.cam.z+G.cam.y]");pg.mouse.click(*g);W8(500);T.sh('12_dokun');ol('dokununca kart çıkıyor',pg.evaluate("(document.getElementById('np169k')||{}).innerText||''").find('Yönet')>=0,g)
    pg.evaluate("(document.querySelector('[data-ky99=git]')||{click(){}}).click()");W8(300);ol('oraya yola çıkılıyor',js("return !!S.aktif&&S.aktif.yer==='koyum'"),js("return [S.aktif&&S.aktif.yer,S.son&&S.son.metin,UI.erzakUyari]"))
    js("if(S.aktif){S.aktif.encBakildi=true;S.aktif.duraklar=[];S.aktif.durdu=true;S.aktif.p=1;S.aktif.yerVardi=true;S.yerOlay={id:'koyum',cevap:null};render()}");W8(500);ol('varınca köy açılıyor',js("return R.acik&&R.orada()&&!S.aktif"));js("R.kapat()")
    # basamak resimleri
    for k in range(4):js("R.K.kad=%d;R.senk();__glHarita.senk(true)"%k);W8(500);T.sh('h%d'%k)
    # kayıt gidip geliyor
    ol('kayıttan dönüyor',js("const j=JSON.parse(JSON.stringify(S));delete YER.koyum;S=j;R.senk();return R.K===S.ky99.k&&YER.koyum.ad==='Yeşilköy'"));ol('köysüz kayıtta iz kalmıyor',js("const d=S.ky99;S.ky99=undefined;R.senk();const a=R.K===null&&!YER.koyum;R.gunluk();const b=S.ky99&&S.ky99.duy===1;S.ky99=d;R.senk();return a&&b"))
    print('HATA' if T.hata or T.sorun else 'TEMİZ',T.hata[:4],T.sorun)
