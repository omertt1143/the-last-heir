#!/usr/bin/env python3
"""25 Aralık kod okumasında bulunan hataların sınaması. Kullanım: python3 kaynak/test/hata25.py [en boy]"""
import sys
from ortak70 import basla
W,H=([int(x) for x in sys.argv[1:] if x.isdigit()]+[414,736])[:2]
with basla('/tmp/hata25',W,H) as t:
    pg,ol=t.pg,t.ol
    def sor(ad,js,bek=None):
        try:r=pg.evaluate("()=>{"+js+"}")
        except Exception as e:r=str(e)[:160]
        ol(ad,r is True if bek is None else r==bek,r)
    t.kur()
    sor('düello: canı biten, arka plandan dönünce yenilir',"""S.duello={tip:'arena',ad:'X',can:0,canMax:100,kalan:2,hasar:5,tur:3,faz:'sonuc',kayit:[],odul:1,nm:1,ek:0,sure:3,hamle:'sol'};S.arenaLog=[];
      document.dispatchEvent(new Event('visibilitychange'));const r=!!S.duello.bitti&&!S.duello.zafer;S.duello=null;return r;""")
    t.kur()
    sor('yoldaş yeri doluyken vali kaybolmaz',"""S.yoldas=[1,2,3,4,5,6].map(i=>({ad:'Y'+i,uz:'savas',bag:50}));S.mulk={sofya:{eski:'osm',vali:{ad:'Vali',uz:'savas'},garnizon:10,isyan:0,bina:{}}};
      try{mulkKaybet('sofya','isyan');}catch(e){}return S.yoldas.some(y=>y.ad==='Vali');""")
    sor('yarım turnuva ayı geçince kapanır',"""S.yoldas=[];S.mulk={};S.turnuva={c:S.sehir,d:Math.floor(S.gun/30),tur:0,bitti:false,rakip:['a','b','c']};turnuvaHTML();const a=S.turnuva.bitti;S.gun+=400;turnuvaHTML();const b=S.turnuva.bitti;S.turnuva=null;return !a&&b;""")
    sor('hizmet bitince eski lordun emri silinir',"""S.hizmet={lord:S.sehir,tur:'parali',bas:S.gun};S.vs227=S.vs227||{};S.vs227.emir={t:'sefer',c:'bursa'};hizmetBirak();return S.vs227.emir===null;""")
    sor('elinde mektup olan saraya alınır',"""S.itibar=0;S.kabulIzin=null;S.sy79={iz:{},gg:{}};S.gorevler=[{id:'g1',sy79:1,tur:'mektup',hedef:S.sehir,son:S.gun+9}];const a=__sy79.kabul(S.sehir);S.gorevler=[];const b=__sy79.kabul(S.sehir);return a&&!b;""")
    t.kur()
    sor('yorgunken silah dövmek malzeme yemez',"""S.stok=Object.assign(S.stok||{},{demir:9,komur:9,kereste:9});S.enerji=0;UI.silahSec='kilic';UI.maden='demir';const o=JSON.stringify(S.stok),b=document.createElement('button');b.dataset.a='silahYap';
      document.querySelector('#app').appendChild(b);b.click();return o===JSON.stringify(S.stok)&&!S.aktif;""")
    t.kur()
    r=pg.evaluate("""()=>{const o=[];const ZN=__zn67.ZN;for(const [z,n] of [['saatci','bey'],['sahte','yuz'],['oteki','karsi']])for(const zf of [true,false]){try{
      const Z=ZN[z],D=S.zn67;D[z]={d:n,g:S.gun-50,v:Object.assign({c:'bursa',c2:'edirne',c3:'izmir',ch:'edirne',yad:'Y'},(()=>{try{return Z.kur()||{};}catch(e){return {};}})())};
      const kv=Object.values(Z.d[n].a).map(x=>x[3]&&x[3].kavga).find(Boolean);
      S.konusma=null;S.olay161=null;S.duello={tip:'olay161',sonra161:'zn67',bitti:true,zafer:zf,ad:'X',can:50,canMax:100,kalan:0,kayit:[],v161:{zn:z,nk:n,w:kv.w,l:kv.l,o:{ad:'X',kim:'',p:{tip:'delikanli',seed:'x',yas:30}}}};
      duelloKapat();const k=S.olay161||S.konusma;o.push([z,zf,!!(k&&k.soz&&k.anlat!==undefined&&(S.olay161?S.olay161.sec.length:1))]);S.duello=null;S.konusma=null;S.olay161=null;}catch(e){o.push([z,zf,String(e).slice(0,90)]);}}return o;}""")
    ol('hikâye kavgasının sonucu soruyla sürer',all(x[2] is True for x in r),r)
    t.kur()
    t.kur()
    sor('aynı gün aynı pazarda al-sat para basmaz',"""S.beceri.ticaret=700;S.beceri54=null;S.para=1e6;S.ordu=S.ordu||{};S.sehir='istanbul';const g='mucevher' in MALLAR?'mucevher':'ipek';S.stok[g]=0;const p=S.para;for(let i=0;i<8;i++){al(g,20);sat(g,20);}return S.para<=p||S.para-p;""")
    sor('başka şehirden gelen malın kârı kesilmez',"""const g='ipek';S.al55=null;S.stok[g]=20;S.maliyet[g]={a:20,t:20};const p=S.para;sat(g,20);return S.para-p>100||S.para-p;""")
    sor('kopan vasal haraç ödemez',"""S.diplo=S.diplo||{};S.diplo.ven=Object.assign(S.diplo.ven||{},{vasal:true,il:-90,haraci:160,haraciBit:0,d:'baris'});for(let i=0;i<300&&S.diplo.ven.vasal;i++)__sy220f.haftalik();return !S.diplo.ven.vasal?S.diplo.ven.haraci===0:'vasal kopmadı';""")
    sor('hükümdar adı yeni oyunda da yıla göre değişir',"""DONEM.uygula('d1550');const d=Object.getOwnPropertyDescriptor(CITY_EK.istanbul,'lord'),n=Object.getOwnPropertyDescriptor(NAM[0],'cap');return !!(d&&d.get&&n&&n.get);""")
    sor('parasız ambar açmak isyanı söndürmez',"""S.para=0;S.mulk={bursa:{garnizon:9,huzur:50}};__nr225f.isyanSec('bursa','bekle');const a=__nr225f.isyanSec('bursa','ambar');S.mulk={};const n=JSON.stringify(S).match(/"isyan":\\{"bursa":(\\d+)/);return (n&&+n[1]===60)||String(n)+a;""")
    t.kur()
    sor('köken ailesi baştan işler, gençler ölmez',"""const u=(rol,yas0,cins)=>({id:rol,rol,cins,ad:rol,yas0,meslek:'',saglik:85,iliski:70,hayatta:true,mek:0});S.koken='tuccar';S.gun=1;S.yasGun=1;S.yasBaz=20;
      S.soy={koken:'tuccar',uyeler:[u('baba',45,'e'),u('anne',42,'k'),u('kardes',12,'e')],gecmis:[],ev:'bursa',basladi:true};let mek=0,para=0;const gy=window.gunlukYaz;
      for(let i=0;i<1100;i++){S.erzakKesir=0;S.soy.olay&&(mek++,S.soy.olay=null);S.soy.uyeler.forEach(x=>x.iliski=80);const p=S.para=100;gunIsle();if(/Ailen ev/.test(JSON.stringify((S.gunluk||[]).slice(0,3))))para=1;S.hikayeKart=null;S.olum=null;}
      return mek>3&&S.soy.uyeler.every(x=>x.hayatta)||JSON.stringify([mek,para,S.soy.uyeler]);""")
    sor('esirleri zindana atma düğmesi yok',"""S.esirSecim={esir:20};let h='';try{h=esirHTML();}catch(e){h='hata '+e;}S.esirSecim=null;return /data-a="esir"/.test(h)&&!/data-k="zindan"/.test(h)||h.slice(0,150);""")
    # deniz kuralları
    pg.route('**/favicon.ico',lambda r:r.fulfill(status=204))
    pg.goto(pg.url.replace('index.html','deniz/index.html'));pg.wait_for_timeout(1500)
    pg.evaluate("()=>{addEventListener('error',()=>{});}")
    r=pg.evaluate("""async()=>{const d=await import('./js/deniz.js'),l=await import('./js/liman.js');const M=Object.values(d).find(x=>x&&x.prototype&&x.prototype.kiyiyaVur),P=M.prototype;
      const a=P.kiyiyaVur.call({ben:{x:40,y:40},limanAcik:()=>false,ev:'alm'});
      const f={G:[{tip:'barca'}],tur:'yuk',kul:'ven'},o={L:[f],ben:{},dus:{},birak(){},ayir(){},acik(){return false;}};
      P.sonuc.call(o,f,{bitti:{s:'zafer'},gemi:[{taraf:'d',hid:0,hal:'kacti',birak:1}],kazanc:{batan:0,zapt:0,esir:0,akce:10}});
      const L=Object.values(l).find(x=>x&&x.prototype&&x.prototype.donus).prototype;let yeni=0;
      const g={id:1,tip:'kalyata',ad:'E',f:1,sev:{}};const lm={L:[g],bul:k=>k===1?g:null,tam:()=>({mur:80}),yeni(){yeni++;return {ad:'F'};},yedek(){return 0;},akce:0};
      const q={kid:1,tip:'kalyata',ad:'E',taraf:'b',hal:'yuzer',zapt:200,gov:50,govM:100,mur:40};
      L.donus.call(lm,{kazanc:{akce:200},filo0:[q],gemi:[q],bitti:{s:'zafer'}},3);return {kiyi:!!a,kervan:o.L.length,cift:yeni};}""")
    ol('deniz: bütün limanlar kapalıyken de kıyı bulunur',r['kiyi'],r);ol('deniz: yağmalanıp bırakılan kervan haritadan gider',r['kervan']==0,r);ol('deniz: geri alınan gemi iki olmaz',r['cift']==0,r)
