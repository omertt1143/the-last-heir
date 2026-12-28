#!/usr/bin/env python3
"""Çete içinde devirme (oyun_99_hizip): dört adamın sadakati, dört günde bir iş, şüphe, hizip, ültimatom (çekilir/direnir), ayrılma, kovulma, eski kayıt, miras, ekranın sığması. Kullanım: hizip99.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,664)
with basla('/tmp/hizip99_%d'%W,W,H) as T:
    pg=T.pg
    js=lambda k:pg.evaluate("()=>{const H=__hz99;"+k+"}")
    def bek(n=250):pg.wait_for_timeout(n)
    def kap():js("S.konusma=null;S.olay161=null;S.dv67=null;S.son=null;S.sahip={};S.mulk={};S.hikayeKart=null;S.dal=null;S.duello=null;S.ol161=S.ol161||{son:{}};S.ol161.gun=S.gun+4000;['sonkart','o99','mk61'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});render();[...document.body.children].forEach(e=>{const g=getComputedStyle(e);if(e.id!=='app'&&g.position==='fixed'&&e.offsetHeight>innerHeight*.8&&+g.zIndex>50)e.remove()})")
    def bas(o="{}"):
        T.kur();js("S.rp229z=0;S.sehir='bursa';S.aktif=null;S.para=5000;S.can=100;S.enerji=100;S.yaraliGun=0;S.yeralti={saygi:60,heat:0};S.rs85={};S.hz99={};S.zn67={};S.gorevler=[];S.beceri.hitabet=50;S.beceri.dovus=80;S.gun=101;Object.assign(S,"+o+")");kap()
    ADAMI="{rs85:{c:'bursa',g:50,kay:0,sog:0,n:2,is:null,g2:-99}}"
    ac=lambda v='ana':(kap(),js("UI.sekme='harita';S.mod='sehir';S.panel='arka';UI.ak201=null;UI.hz99='%s';render()"%v),bek(1500))
    def tik(sec):
        r=pg.evaluate("(s)=>{const b=document.querySelector('#app '+s);if(!b)return 'yok';const r=b.getBoundingClientRect();if(r.width<4)return 'görünmez';b.click();return ''}",sec);bek(300);return r
    def sigar(ad):
        r=pg.evaluate("()=>{const o=[],n=document.querySelector('#nav'),alt=n?n.getBoundingClientRect().top:innerHeight;document.querySelectorAll('#app .hz99w button,#app .hz99w p,#app .hz99w .br99b').forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>alt+1||r.right>innerWidth+1||r.left<-1||e.scrollWidth>e.clientWidth+3)o.push(Math.round(r.bottom)+'/'+Math.round(alt)+' '+e.textContent.slice(0,40));});return o;}");T.ol('ekran sığıyor: '+ad,not r and pg.evaluate("()=>!!document.querySelector('#app .hz99w')"),r)

    print('— dışarıdan');bas()
    T.ol('dokunulmamış çete kayda yazılmaz',js("H.bak('bursa');H.ort('bursa');return Object.keys(S.hz99).length")==0)
    T.ol('sadakat 100 iken meydan yok',js("return !H.meydanOk('bursa')&&(krlTik('krl',{dataset:{t:'y85',k:'meydan'}}),!S.dal&&!S.duello)"))
    T.ol('dedikodu düşürür',js("return !!H.dedi('bursa')&&H.ort('bursa')<100"),js("return JSON.stringify(H.bak('bursa'))"))
    T.ol('aynı gün ikinci iş olmaz',js("return H.dedi('bursa')===null&&H.ayart('bursa',0)===null&&H.boz('bursa',1)===null"))
    T.ol('üç gün sonra da olmaz, dördüncü gün olur',js("S.gun+=3;const a=H.dedi('bursa');S.gun++;return a===null&&!!H.dedi('bursa')"))
    T.ol('kötü hitabet şüphe çeker',js("S.beceri.hitabet=5;S.gun+=4;const s=H.bak('bursa').su;H.dedi('bursa');return H.bak('bursa').su-s")==8)
    T.ol('para yoksa iş olmaz',js("S.gun+=4;S.para=0;const a=H.dedi('bursa');S.para=5000;return a===null"))
    T.ol('başka şehirden iş olmaz',js("S.sehir='izmir';const a=H.dedi('bursa');S.sehir='bursa';return a===null"))
    T.ol('adamı değilken hizip kurulmaz',js("return H.kur('bursa')===null&&H.ultimatom('bursa')===null&&H.ayril('bursa')===null"))
    js("H.yaz('bursa').a=[30,45,40,60]");T.ol('ortalama 50 altı meydana yeter',js("return H.ort('bursa')")==47 and js("return H.meydanOk('bursa')"),js("return H.ort('bursa')"))
    kap();js("krlTik('krl',{dataset:{t:'y85',k:'meydan'}})");bek();T.ol('35 altındaki kapıda durmaz',js("return S.dal&&S.dal.adlar.join()")=='Bıçaklı kolcu,Demirci kolu,Sağ kol',js("return JSON.stringify(S.dal&&S.dal.adlar)"))
    kap();js("S.enerji=100;S.can=100;H.yaz('bursa').a=[10,10,10,10];krlTik('krl',{dataset:{t:'y85',k:'meydan'}})");bek();T.ol('kapı boşsa doğrudan reis',js("return S.duello&&S.duello.tip")=='cetelider',js("return JSON.stringify([S.dal,S.duello&&S.duello.tip])"))
    js("S.duello.bitti=false;duelloBitir(true)");T.ol('kazanınca çete senin, 30 gün yarım',js("return S.yeralti.lider.bursa&&H.yari('bursa')")==.5)
    T.ol('31. gün tam haraç',js("S.duello=null;S.gun+=31;return H.yari('bursa')")==1)

    T.yukle();print('— içeriden, kansız');bas(ADAMI)
    T.ol('hizip kurulur',js("return !!H.kur('bursa')"));T.ol('sadakati yüksek adam gelmez',js("return H.cagir('bursa',0)===null"))
    js("H.yaz('bursa').a=[40,40,90,40]");T.ol('üç adam çağrılır',js("return !!H.cagir('bursa',0)&&!!H.cagir('bursa',1)&&H.sonuc('bursa')===null&&!!H.cagir('bursa',3)&&H.sonuc('bursa')")=='cekilir')
    T.ol('şartsız ültimatom olmaz',js("S.yeralti.saygi=10;const a=H.ultimatom('bursa');S.yeralti.saygi=60;return a===null"))
    T.ol('ültimatom kansız biter',js("return H.ultimatom('bursa')")=='ol' and js("return !!S.yeralti.lider.bursa&&!S.duello&&!S.dal"));js("gunIsle()");T.ol('eski bağ biter',js("return !S.rs85.c"))

    print('— içeriden, direnir ve kaybeder');bas(ADAMI);js("H.kur('bursa');H.yaz('bursa').a=[40,40,40,90];[0,1,2].forEach(i=>H.cagir('bursa',i))")
    T.ol('ağırlık 3 direnir',js("return H.sonuc('bursa')")=='direnir');ac('ult');T.sh('ult');sigar('ültimatom');T.ol('reisi indir düğmesi',tik('[data-hz99k=ult]')=='')
    T.ol('kapıda yalnız sağ kol',js("return S.dal&&S.dal.adlar.join()")=='Sağ kol',js("return JSON.stringify([S.dal,S.hz99])"));bek(1200);T.sh('kapi')
    js("S.dal=null;S.duello=null;H.yenildi('bursa')");T.ol('kovulur, adamlar döner',js("return !S.rs85.c&&H.agir('bursa')===0&&H.yasak('bursa')")==60)
    T.ol('kovulan yeniden adamı olamaz',js("__rs85.cete('bursa').il=50;__rs85.ac();return !(S.olay161?.sec||[]).some(s=>/adamın olmak/.test(s[0]))"))

    print('— ayrılma');bas(ADAMI);js("H.kur('bursa');H.yaz('bursa').a=[40,40,40,90];[0,1,2].forEach(i=>H.cagir('bursa',i))");n0=js("return (S.sr187?.adam||[]).length")
    T.ol('ayrılınca üç adam tayfada',js("return H.ayril('bursa')")=='ayr' and js("return S.sr187.adam.length")==n0+3)
    T.ol('komşu çete gevşek başlar',js("return H.ort(H.komsu('bursa'))")==75,js("return H.komsu('bursa')+H.ort(H.komsu('bursa'))"));T.ol('çete reiste kalır',js("return !S.yeralti.lider.bursa&&!S.rs85.c"))

    print('— reisin karşılığı');bas();js("Object.assign(H.yaz('bursa'),{su:45,son:S.gun,a:[60,60,60,60]});gunIsle()");T.ol('şüphe 40: para dağıtır',js("return H.bak('bursa').a.every(x=>x>=70)"),js("return JSON.stringify(H.bak('bursa'))"))
    kap();js("Object.assign(H.yaz('bursa'),{su:80,od:S.gun});gunIsle()");T.ol('şüphe 70: peşine adam takar',js("return H.bak('bursa').bk>S.gun&&H.dedi('bursa')===null"));ac();T.sh('pes');sigar('peşinde')
    T.ol('karşılarına çık',tik('[data-hz99k=pes]')=='' and js("return S.duello&&S.duello.tip")=='hz99');bek(500);T.sh('duello');js("const s=H.bak('bursa').su;duelloBitir(true)");T.ol('yenince peşini bırakırlar',js("return !H.bak('bursa').bk&&H.bak('bursa').su<80"))
    bas(ADAMI);js("Object.assign(H.yaz('bursa'),{su:104,bk:0,kur:90});H.yaz('bursa').su=100;gunIsle()");T.ol('şüphe 100: kovar',js("return !S.rs85.c&&H.yasak('bursa')>50"))
    bas(ADAMI);js("H.kur('bursa');H.yaz('bursa').a=[40,40,90,90];H.cagir('bursa',0);S.rs85={};gunIsle()");T.ol('adamlıktan çıkınca hizip dağılır',js("return H.agir('bursa')===0&&!H.bak('bursa').kur"))
    bas(ADAMI);js("H.kur('bursa');H.yaz('bursa').a=[40,40,90,90];H.cagir('bursa',0);H.cagir('bursa',1);S.sehir='izmir';H.yaz('bursa').gz=S.gun-95;gunIsle()");T.ol('üç ay görünmeyen bir adam yitirir',js("return H.agir('bursa')")==1)

    print('— eski kayıt ve reisle hikâye');bas("{rs85:{c:'bursa',g:50,kay:3,sog:1,hz:1,n:2,is:null,g2:-99}}");js("delete S.hz99")
    T.ol('eski kayıtta kayan üç adam senden yana',js("return H.agir('bursa')")==3 and js("return H.meydanOk('bursa')"))
    bas("{yeralti:{saygi:60,heat:0,lider:{bursa:true},cete:{bursa:{lider:'x',n:14,il:100,tefeci:true,son:-9}}}}");js("delete S.hz99;gunIsle()");T.ol('eskiden alınan çete durur, haraç tam',js("return S.yeralti.lider.bursa&&H.yari('bursa')")==1)
    b=js("let n=0;S.gun=100;const p=x=>{for(let g=0;g<200;g++){S.gun++;S.yeralti={saygi:60,heat:0};if(H.ort('izmir')<50)return g;S.sehir='izmir';S.para=9999;const q=S.gun%8===0?H.dedi('izmir'):S.gun%4===0?H.ayart('izmir',[3,0,1,2][n++%4]):0;const y=H.yaz('izmir');if(S.gun%7===3){y.a=y.a.map(v=>Math.min(100,v+2));y.su=Math.max(0,y.su-3)}}return 999};return p()");T.ol('sadakati kırmak 5 ile 11 hafta sürer',35<=b<=77,b)

    print('— ekranlar');bas(ADAMI);ac();T.sh('ana');sigar('ana');T.ol('hizip kur düğmesi',tik('[data-hz99k=kur]')=='' and js("return !!H.bak('bursa').kur"));js("H.yaz('bursa').a=[40,62,90,81]");ac('k0');T.sh('kisi');sigar('kişi');T.ol('çağır düğmesi',tik('[data-hz99k=cagir]')=='' and js("return H.agir('bursa')")==1);T.sh('kisi_yan');ac();T.sh('ana2');sigar('ana, hizip kurulu')
    T.ol('işini boz saklanma oyununu açar',tik('[data-hz99k=boz]')=='' and js("return __mk61.acik()"),'');bek(600);T.sh('boz');pg.evaluate("()=>{const e=document.getElementById('mk61');if(e)e.remove();}")
    T.kur();bas();js("UI.hz99=null;S.panel='arka';UI.ak201=null;render()");bek(1500);T.sh('arka');T.ol('arka sokakta kapısı var',tik('[data-hz99=ana].ak201b')=='');bek(400);T.sh('disari');sigar('dışarıdan')
