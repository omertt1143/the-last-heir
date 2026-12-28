#!/usr/bin/env python3
"""Büyüyen haydut reisleri (oyun_99_haydutbas): çıkış, birleşme, kervan ve köy baskını, kaçma, dönüş, yakalama kararları, kart, yol kesme, eski kayıt. Kullanım: haydutbas99.py [en boy]. Resimler /tmp/hb99"""
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SIF="""(o)=>{clearInterval(TICK);['aktif','av97','avk97','dv67','enc','konusma','hikayeKart','olay161','son','poz218','intikam','mola','savas','duello','kov218','kr226','esir207','esirSecim','encCete','hizmet','hb99','yerOlay','ikna','kusatma','sohbet','ruya','parsomen','ogretici'].forEach(k=>S[k]=null);S.rp229z=0;S.rp229serbest=1;S.tanit=new Proxy({},{get:()=>1,set:()=>true});if(S.zincir)S.zincir.adim=99;S.yol199=null;
 document.querySelectorAll('#np169k,#nr225,#kr226,#dv67,#tk238k,#bl208,#nf193,#yl199,#bl79').forEach(e=>e.remove());if(__fl54.acik())__fl54.kapat();__yt78.kapali=1;UI.hiz=1;S.gun=o.gun||200;S.para=3000;S.can=100;S.enerji=100;S.korku=0;S.gorevler=[];S.zn67={};S.dd99=null;S.yg208={};S.ordu=o.ordu||{azap:60};orduSay();S.itibar=o.nam==null?1000:o.nam;S.stok.bugday=900;S.stok.ekmek=900;S.yoldas=[];S.lordIliski={};
 S.diplo={};S.sahip={};S.mulk={};S.sehir=o.c||'edirne';S.mod='dunya';UI.sekme='harita';S.panel=null;S.ceteler=[];ceteSenkron();render();}"""
KOY="""(o)=>{const A=CITIES[S.sehir];let x,y;for(let a=0;a<6.3;a+=.3){x=A.x+Math.cos(a)*(o.uz||8);y=A.y+Math.sin(a)*(o.uz||8);if(!denizde(x,y))break;}S.ceteler.push({id:'cete_t',c:S.sehir,x,y,sayi:o.n,ad:'Kara Yusuf',dog:S.gun-20,omur:60});ceteSenkron();const r=__hb99.cikar();render();return r&&r.id;}"""
with basla('/tmp/hb99',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur();W8=pg.wait_for_timeout;js=lambda k:pg.evaluate("()=>{const H=__hb99,d=H.D();"+k+"}")
    def kur(n=40,**o):
        pg.evaluate(SIF,o);return pg.evaluate(KOY,{'n':n,'uz':o.get('uz',8)})
    pg.evaluate(SIF,{});pg.wait_for_function('window.__glHarita',timeout=30000)
    ol('reis çıkıyor',kur(40));ol('adı ve lakabı var',js("const r=d.r[0];return r.l&&r.ad&&H.cete(r).ad===r.ad"),js("return JSON.stringify(d.r)"))
    ol('16 gün geçmeden ikinci çıkmaz',js("S.ceteler.push({id:'cete_u',c:'bursa',x:20,y:60,sayi:30,ad:'a',dog:0,omur:999});return H.cikar()===null"))
    ol('öğreticide çıkmaz',js("S.hb99=null;S.rp229z=1;S.rp229serbest=0;H.gun();const a=!S.hb99||!S.hb99.r.length;S.rp229z=0;S.rp229serbest=1;return a"))
    # birleşme: çağrılan çete yürüyüp katılır
    kur(40);js("const C=H.cete(d.r[0]);for(let a=0;a<6.3;a+=.3){const x=C.x+Math.cos(a)*7,y=C.y+Math.sin(a)*7;let ok=1;for(let t=0;t<=1;t+=.1)if(denizde(C.x+(x-C.x)*t,C.y+(y-C.y)*t))ok=0;if(ok){S.ceteler.push({id:'cete_v',c:S.sehir,x,y,sayi:15,ad:'b',dog:S.gun,omur:60});break;}}ceteSenkron();")
    g=js("let i=0;for(;i<25&&!d.r[0].b;i++){S.gun++;H.gun();}return [i,H.cete(d.r[0]).sayi,S.ceteler.some(c=>c.id==='cete_v')]");ol('çağırdığı çete yürüyüp katılıyor',g[0]<25 and g[1]==55 and not g[2],g)
    ol('sınırı nam belirler',js("S.itibar=0;const t0=H.tavan();S.itibar=8000;const t1=H.tavan();return t0===28&&t1===260"))
    # baskın
    kur(90);g=js("const r=d.r[0],C=H.cete(r);S.npc169.kv.push({id:'kvt',from:S.sehir,to:'istanbul',t:0,gun:9,kul:'osm',sayi:12,yuk:'ipek'});const L=r.l,a=H.kervanVur(r,C);return [a,r.kv,r.lt,L,r.l,S.npc169.kv.some(k=>k.id==='kvt')]");ol('kervan vuruyor, lakap değişiyor',g[0] and g[1]==1 and g[2]=='kv' and g[5],g)
    g=js("const r=d.r[0],a=H.koyYak(r,H.cete(r)),k=Object.keys(S.yg208)[0];return [a,r.ky,k&&YER[k].ad,S.yg208[k]-S.gun,S.raporlar[0].m]");ol('köy yakıyor',g[0] and g[3]==30,g)
    ol('söylenti yürüyor',js("return !!S.dd99&&S.dd99.o.some(o=>o.t==='reis99')"));g=js("S.gun+=30;const s=__dd99.soyle('h','h:x',S.sehir);return s&&s.m");ol('hancı adını anıyor',g and '{' not in g,g)
    # harita ve kart
    kur(90);js("const r=d.r[0];r.b=5;r.kv=3;r.ky=1;render();");W8(1500)
    pg.evaluate("()=>{const G=__glHarita,k=G.yerS.cete_t;document.querySelectorAll('#bl79,#sm36').forEach(e=>e.remove());S.poz218={x:k.ex-1.6,y:k.ey+3.2};k.gz=true;G.cam.z=17;k.x=k.ex;k.y=k.ey;render();document.querySelectorAll('#sm36').forEach(e=>e.remove());}");W8(1200);W8(900);pg.mouse.move(340,400);pg.mouse.down();[(pg.mouse.move(340-i*9,400-i*2),W8(40)) for i in range(1,19)];W8(500);pg.mouse.up();W8(1200);T.sh('harita')
    ol('haritada adı yazıyor',pg.evaluate("__glHarita.yerS.cete_t.et.text.startsWith('👑')"),pg.evaluate("__glHarita.yerS.cete_t.et.text"))
    pg.evaluate("__av97.kart('cete_t')");W8(400);T.sh('kart');print('  ',pg.evaluate("document.querySelector('#np169k').innerText"));ol('kart sığıyor',not T.sig('#np169k .k,#np169k button,#np169k p'),T.sig('#np169k .k,#np169k button,#np169k p'));pg.evaluate("document.querySelector('#np169k').remove()")
    # meydanda ilk yenilgi: kaçar, döner
    ZAF="S.encCete='cete_t';savasBaslat({ad:S.ceteler[0].ad+' çetesi',sayi:S.ceteler[0].sayi});%ssavasBitir('zafer');render();"
    js(ZAF%'');g=js("return [d.r[0].du,!!d.sh,S.savas.kayit.some(k=>k.includes('👑'))]");ol('ilk yenilgide kaçıyor',g==['kacak',False,True],g)
    js("S.savas=null;S.esirSecim=null;S.encCete=null;S.gun+=H.DON;H.gun();");g=js("const r=d.r[0],C=H.cete(r);return [r.du,r.kin,C&&C.sayi]");ol('adam toplayıp dönüyor',g[0]=='gez' and g[1]==1 and g[2]>=60,g)
    g=js("const C=H.cete(d.r[0]);S.ordu={azap:30};orduSay();S.poz218=null;const P=CITIES[S.sehir];const a=Math.hypot(C.x-P.x,C.y-P.y);for(let i=0;i<3;i++){S.gun++;H.gun();}return [a,Math.hypot(C.x-P.x,C.y-P.y)]");ol('gücü yetince üstüne yürüyor',g[1]<g[0] or g[0]<3,g)
    js("const C=H.cete(d.r[0]);S.encCete=C.id;savasBaslat({ad:C.ad+' çetesi',sayi:C.sayi});savasBitir('zafer');render();");ol('ikinci yenilgide yakalanıyor',js("return d.r[0].du==='esir'&&!!d.sh"));js("S.savas=null;S.esirSecim=null;S.encCete=null;")
    # kovalayınca ilkinde yakalanır; sahne ve dört karar
    for k,bek in (('as','olu'),('bey','olu'),('al','adam'),('birak','borclu')):
        kur(90);js("S.beceri.hitabet=90;"+ZAF%'S.savas.av97y=1;'+"S.savas=null;S.esirSecim=null;S.encCete=null;S.para=1000;['son','konusma','dv67'].forEach(k=>S[k]=null);render();")
        pg.evaluate("document.querySelectorAll('#np169k,#nr225,#mk61,#kr226').forEach(e=>e.remove())")
        try:pg.wait_for_function("S.olay161",timeout=4000)
        except Exception:pass
        W8(900)
        if k=='as':
            T.sh('sahne');x=T.sig();ol('sahne sığıyor',not x,x)
        g=pg.evaluate("(k)=>{const o=S.olay161;if(!o)return 'sahne yok '+JSON.stringify(Object.keys(S).filter(k=>S[k]&&/^(enc|savas|duello|kov218|konusma|sohbet|dv67|kr226|hikayeKart|esir|son|mola|ikna|olum|ruya|kusatma|yerOlay)/.test(k)));const E=__zn67.ZN.reis99.d.tut.E,L=o.sec.map(s=>s[0]+'|'+s[1]);const r=E.sec(k,o);S.olay161=null;render();const h=__hb99.D();return [L,r.soz,h.r[0].du,h.sh,S.para,S.yoldas.length,orduSay(),S.raporlar[0].m]}",k)
        ol('karar: '+k,isinstance(g,list) and g[2]==bek and not g[3],g);print('    ',g)
    g=js("const p=S.para;S.gun=d.r[0].don;H.gun();return [d.r[0].du,S.para-p]");ol('borcunu ödüyor',g[0]=='dost' and g[1]>0,g)
    kur(90);g=js("d.r[0].du='borclu';S.ceteler=[];S.korku=60;S.gun+=60;d.r[0].don=S.gun;H.gun();return [d.r[0].du,d.r[0].kin]");ol('zalime borç ödenmez, düşman döner',g==['gez',1],g)
    kur(90);js("S.beceri.hitabet=0;S.itibar=0;d.r[0].te=200;"+ZAF%'S.savas.av97y=1;'+"S.savas=null;S.esirSecim=null;S.encCete=null;S.son=null;S.konusma=null;render();")
    try:pg.wait_for_function("S.olay161",timeout=4000)
    except Exception:pass
    g=pg.evaluate("()=>{const o=S.olay161;if(!o)return 'yok';const r=__zn67.ZN.reis99.d.tut.E.sec('olmaz',o);S.olay161=null;return r.devam}");ol('ikna yetmezse nedenini söylüyor, sahne sürüyor',g!='yok' and 'gereken' in g['soz'] and len(g['sec'])==3,g)
    js("d.sh=null;d.r=[];S.zn67={}")
    # gerçek düello ve gerçek kovalamaca yolu
    kur(20);js("duelloKapat;S.encCete='cete_t';duelloBaslat({tip:'reis',ad:S.ceteler[0].ad,sayi:20,hasar:10,sure:3.5,ek:0});duelloBitir(true);");g=js("return [d.r[0].du,!!d.sh,S.ceteler.some(c=>c.id==='cete_t'&&!c.olu)]");ol('düelloda yenilen reis yakalanıyor',g==['esir',True,False],g);js("d.sh=null;S.duello=null;S.encCete=null;")
    kur(20,ordu={'akinci':60});g=js("S.beceri.binicilik=300;__av97.basla('cete','cete_t');let n=0;while(S.av97&&n++<4000){__av97.adim();['kr226','son','dv67','konusma'].forEach(k=>S[k]=null);}clearInterval(TICK);const s=!!S.savas,y=S.savas&&S.savas.av97y;if(s){savasBitir('zafer');render();}return [s,y,d.r[0].du]");ol('kovalayıp yenince yakalanıyor',g==[True,1,'esir'],g);js("d.sh=null;S.savas=null;S.esirSecim=null;S.encCete=null;")
    # yenerse büyür
    kur(40);js("S.encCete='cete_t';savasBaslat({ad:'x çetesi',sayi:40});savasBitir('yenilgi');");ol('yenerse kalabalıklaşır',js("return d.r[0].z===1&&H.cete(d.r[0]).sayi===48"),js("return JSON.stringify(d.r[0])"))
    # yolda
    kur(60,ordu={'azap':50});pg.evaluate("()=>{S.savas=null;S.esir207=null;S.esirSecim=null;S.hedef='selanik';yolaBasla(true);clearInterval(TICK);const a=S.aktif;a.p=.3;a.cg={};const P=yolXY(a),C=S.ceteler[0];C.x=P.x;C.y=P.y;S.hb99.r[0].kin=1;S.hb99.r[0].y=1;document.querySelectorAll('#bl79').forEach(e=>e.remove());ceteSenkron();S.dv67=null;S.mola=null;a.durdu=false;adim();clearInterval(TICK);}");W8(900);T.sh('yol');g=pg.evaluate("S.enc&&S.enc.metin");ol('yolu kesince seni tanıyor',g and 'Yine sen' in g,g)
    # iki yıl başıboş
    for nm in (0,1000,8000):
        pg.evaluate(SIF,{'nam':nm,'gun':20})
        g=js("S.sehir='bursa';S.mod='sehir';let en=0,cok=0,say=[];const t=performance.now();for(let i=0;i<730;i++){S.gun++;ceteGun();H.gun();const L=S.hb99?S.hb99.r.filter(r=>r.du==='gez').map(r=>(H.cete(r)||{}).sayi||0):[];en=Math.max(en,...L,0);cok=Math.max(cok,L.length);if(i%120===119)say.push(L.join('/'));}const R=S.hb99.r;return {en,cok,say,n:S.hb99.n,kv:R.map(r=>r.kv),ky:R.map(r=>r.ky),b:R.map(r=>r.b),yanik:Object.values(S.yg208).filter(x=>x>S.gun).length,ms:Math.round(performance.now()-t),cete:S.ceteler.length}")
        ol(f'iki yıl, nam {nm}: sınırlar tutuyor',g['cok']<=3 and g['en']<={0:28,1000:110,8000:260}[nm],g);print('    ',json.dumps(g))
