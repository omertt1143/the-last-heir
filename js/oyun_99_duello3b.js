/* 3 BOYUTLU DÜELLO (window.__d3b; Ömer, 2 Ocak: "oyundaki düelloyu değiştirebilirsin, bütün düello maçlarını").
   Görüntü ve dövüş motoru ayrı sayfadadır (duello3b/index.html, three.js), kuşatma gibi çerçevede açılır. Bu dosya köprüdür:
   duelloBaslat zincirinin kurduğu S.duello'yu (can, kalan, hasar, sure, ek) sayfaya verir, sonucu duelloBitir(z)'e yazar; ödül ve ceza orada kalır.
   Kapalıysa (WebGL yok, dosya:// ile açıldı, sayfa yüklenemedi, internetsizken dövüşçü inmemiş, Ayarlar › Görüntü) eski sıra tabanlı düello (oyun_04, oyun_31) çalışır. Zar yoktur: sonucu yön okuma ve zamanlama belirler. */
(function(){
'use strict';
if(typeof document==='undefined'||!document.body||!document.createElement||window.__sim196||window.__d3b||typeof duelloBaslat!=='function'||!window.__dl30)return;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),OGR=d=>d.tip==='ogretici'||d.tip==='ogrreis',hs=s=>{let h=7;s=String(s||'');for(let i=0;i<s.length;i++)h=(Math.imul(h,31)+s.charCodeAt(i))>>>0;return h;};
const KV='267bd1e488';/* dövüşçü paketlerinin sürümü, yayin.py yazar */const DV='aa91bbde65';/* düello kodunun sürümü, o da */
let ISI=0;let KUTU=null,W3=null,hazir=false,bozuk=false,glv=null,BEK=0,SIL=0,CUR=null;
function gl(){if(glv!=null)return glv;glv=false;try{const c=document.createElement('canvas'),g=c.getContext('webgl2')||c.getContext('webgl');glv=!!g;const e=g&&g.getExtension('WEBGL_lose_context');if(e)e.loseContext();}catch(e){}return glv;}
const var_=()=>!bozuk&&!window.__d3yok/* eski ekranın sınamaları */&&location.protocol!=='file:'&&!(typeof CFG!=='undefined'&&CFG&&CFG.d3b==='0')&&gl();
const mevcut=()=>{try{return S&&S.duello||null;}catch(e){return null;}};
/* ---------- rakibin gövdesi: düellonun kıyafeti (oyun_31 kiyafet) hangi dövüşçüye denk gelir ---------- */
const KIY={yeniceri:['tam'],pehlivan:['aki','tam'],tatar:['akr','dag'],tatarok:['dag','yay'],kizilbas:['sip'],arap:['pos'],bedevi:['pos'],moskof:['dag','tuf'],landsk:['par'],parali:['par','tuf'],eskrim:['ven'],korsan:['pos','hay'],kabadayi:['hay'],bicakci:['akr','hay'],dervis:['orm','yay'],yumruk:['hay','akr','orm'],yumruk2:['hay']};
const SAF={pehlivan:[['aki','dag','tam'],'sip'],parali:[['par','tuf','ven'],'ing'],kabadayi:[['hay','pos','orm'],'akr']};
const LORD={osm:'osm',saf:'sip',arap:'osm',mem:'osm',kir:'bey',mos:'bey',leh:'alm',alm:'alm',fra:'fra',ita:'ita',ven:'ita',isp:'isp',ing:'ing'};
function kul(d){let k=d.kul;try{if(!k)k=SEHIR_KULTUR(d.c&&CITY_EK[d.c]?d.c:S.sehir);}catch(e){}return k||'osm';}
function model(d){const ad=String(d.ad||'').replace(/\s*\(\d+\/\d+\)$/,''),h=hs(ad);
 if(d.tip==='lordmey'||(d.tip==='meydan'&&!d.cete&&!d.hay)||d.tip==='varis')return LORD[kul(d)]||'osm';
 /* batı turnuvalarına yabancı şövalyeler de gelir */if(d.tip==='turnuva'&&/^(fra|ita|ven|alm|leh)$/.test(kul(d))&&h%3===0)return ['ing','isp',LORD[kul(d)]][(h>>>3)%3];
 if(/levent|korsan|denizci/i.test(ad))return ['pos','hay'][h%2];if(/suikast|gölge|hırsız|kaçak/i.test(ad))return ['akr','orm'][h%2];
 if(d.tip==='saf'&&S.dal){/* manga: iki er sırayla, bölükbaşı ayrı; en çok üç dövüşçü iner */const D=S.dal,Q=SAF[D.set]||SAF.pehlivan,g=hs((D.adlar||[]).join()+(S.gun||0))%Q[0].length;const i=D.i+(d.sonra||0);return D.dizi[i]==='komutan'?Q[1]:Q[0][(g+i%2)%Q[0].length];}
 const L=KIY[window.__dl30.kiyafet(d)]||KIY.kabadayi;return L[h%L.length];}
/* ---------- S.duello → motor sayıları ---------- */
/* oyun 2 ile 35 arası darbe ister; gerçek zamanda ikisi de kötüdür (biri 4 saniyede biter, öteki bitmez). Ekranda 5-13 pul olur, kalan oranla geri yazılır */
const et=d=>d.tip==='saf'?Math.round(cl(d.gerek,3,6)):OGR(d)?Math.min(7,d.gerek):Math.round(cl(d.gerek<5?4.4+d.gerek*.3:d.gerek,5,13));
function veri(d){const ogr=OGR(d),dov=(S.beceri&&S.beceri.dovus)||0,zirhli=zirh(),w=S.donanim&&S.donanim.silah,t=w&&w.t;
 /* süre beceriyle uzar; rakibin ustalığı o pay çıkarılınca okunur */
 const saf=d.tip==='saf'&&S.dal?S.dal:null,sure=(d.sure||3)/(1+Math.min(.45,dov/2000)),b=ogr?(d.tip==='ogretici'?150:200):Math.round(cl(250+(2.85-sure)*385+(d.ek||0)*12,170,950)),u=b/1000,k=d.kisi280;
 const R={ad:d.ad,beceri:b,ek:0,hasar:12,ara:cl(880-440*u,460,880)*(k==='saldir'?.85:k==='sabir'?1.25:1),ofke:140-85*u,bag:135-42*u,firsat:3700-2100*u,atak:k==='saldir'||(k!=='sabir'&&b>420),karsi:k==='sabir'||b>500,aldat:(b>600?1:0)+(k==='sinsi'?1:0),kac:k==='sinsi'?3400:0};
 const tam=Math.max(4,Math.round((d.hasar||10)*(ogr?1:1.3)*(d.zirhsiz?1.5:1)*(1-Math.min(.4,zirhli/130))));
 let pencere=1,goz=1,kalkan=false;try{kalkan=kalkanVar();pencere=blokTutar({ek:d.ek,hasar:d.hasar})/.72;goz=1+(.2-rakipBlok(d))*1.2;}catch(e){}
 const yum=!!d.yumruk||d.tip==='sokak';
 return {ad:d.ad,ogr,model:model(d),R,beceri:Math.min(1000,dov),silah:yum||d.silahsiz?'kilic':/^(gurz|balta|cifte)$/.test(t)?'gurz':/^(pala|yatagan)$/.test(t)?'pala':'kilic',altin:!!(w&&w.hd&&!yum&&!d.silahsiz),yumruk:yum,silahsiz:!!d.silahsiz,
  gerek:et(d),kalan:Math.max(.5,d.kalan*et(d)/d.gerek),can:d.can,canMax:d.canMax,
  /* oyun_27_ek'teki karar penceresi bu dövüşte çıkar mı */karar:!/^(ogretici|ogrreis|turnuva|arena|meydan|saf|kavga|cetekapi|trn239|talip99|baron99|hz99)$/.test(d.tip||''),
  /* gerçek zamanda daha çok darbe gelir: tek darbe canın en çok %23 kadarını alır */
  vurus:ogr?tam:Math.round(cl(tam/d.canMax,.07,d.tip==='saf'?.12:.23)*d.canMax),
  pencere:cl(pencere,.85,1.35),goz:cl(goz,.8,1.25),kalkan,yer:yerSec(d),
  /* saflara dalma (oyun_18 S.dal): arkada sırasını bekleyenler; canı düellodan düelloya taşınır */saf:saf?{i:saf.i,bek:saf.img.slice(saf.i+1).map(k=>'../kart/cephe/'+k+'.webp'),sonra:saf.i+1<saf.dizi.length?model({tip:'saf',ad:d.ad,sonra:1}):null,geri:saf.mod==='cete'||saf.mod==='in195'?'Geri çekil':'Saflarına dön'}:null};}
/* dövüşün yeri (duello3b/js/yer.js): savaş, turnuva ve yeraltının kendi sahnesi vardır; ötekiler eski ekranın resmini kullanır */
const YERALTI=/^(sokak|cetekapi|cetelider|arka|baron99|hz99)$/;
/* dövüşün haritadaki yeri hangi manzaraya denk gelir: önce köy ve kale, sonra kıyı, sonra arazi; kışın kar. Savaşta savaş alanının kendi bilgisi (oyun_41 ur41), yolda haritadaki konum okunur */
function yore(d){let Y=null,k=false;try{k=mevsim()==='kis';}catch(e){}const sv=S.savas;if(sv&&sv.ur41){Y=sv.ur41.Y;k=!!sv.ur41.k;}
 else try{const D=window.__ur29,P=S.dal&&S.dal.mod==='in195'&&YER[S.dal.c]||D&&D.konum();if(D&&D.uret&&P)Y=window.__su41.slim(D.uret.yer(P.x,P.y));}catch(e){}
 const sa=n=>'../kart/savas/arazi_'+n+'.jpg',ar=n=>'../kart/arka/'+n+'.jpg';if(S.dal&&S.dal.mod==='er99')return k?sa('kar'):sa('kusatma');
 if(!Y){const a=sv&&sv.arazi;return sa(k?'kar':/^(ova|tepe|orman|gecit)$/.test(a||'')?a:'ova');}
 if(Y.koy)return ar(k||Y.tur==='kar'?'kar':'koy');if(k||Y.tur==='kar')return sa('kar');if(Y.kale)return sa('kusatma');if(Y.kiyi)return sa('kiyi');if(Y.tur==='col')return ar('col');if(Y.tur==='nehir')return sa('bataklik');return sa(/^(ova|tepe|orman|gecit)$/.test(Y.tur)?Y.tur:'ova');}
/* düşmanın sancağı: krallığın renkleri, haydutta soluk bez */
const SANCAK={osm:[0xa3231f,0xe0b85a],saf:[0x2f6a3a,0xe6d9a8],kir:[0x3a78a0,0xe0c060],arap:[0x1f1c1a,0xd8c9a0],mem:[0xc0902c,0x7a1f1a],mos:[0x8f1f24,0xd9b25a],leh:[0xd9d2c4,0xa3231f],alm:[0xd0a02c,0x1c1a18],fra:[0x2c478c,0xd9b25a],ita:[0xd9d2c4,0x9a2a22],ven:[0x8c1d22,0xe0b04a],isp:[0xd8c27a,0x9a2418],ing:[0xd9d2c4,0x9c1f24]};
function savasYeri(d){const D=d.tip==='saf'?S.dal:null,sv=S.savas,h=D?D.set==='kabadayi':!!(sv&&/haydut|eşkıya|çete|reis|korsan/i.test(sv.dusman&&sv.dusman.ad||''))||d.tip==='reis';let k='osm';try{k=sv&&(sv.dusmanKul||sv.dmed)||SEHIR_KULTUR(D&&D.c&&CITY_EK[D.c]?D.c:sv&&sv.dusman&&sv.dusman.c||S.sehir);}catch(e){}
 return {tur:'savas',url:yore(d),haydut:h,adam:h?['cp_c_bekci','cp_c_kolcu','cp_c_tufekli','cp_c_sagkol','cp_c_kolcu']:null,bayrak:h?[0x6e2a22,null]:SANCAK[k]||SANCAK.osm};}
function yerSec(d){const t=d.tip,A=k=>'../kart/arka/'+k+'.jpg';let u=A('koy');try{u='../'+window.__dl30.fonSec(d)[0];}catch(e){}
 if(YERALTI.test(t||''))return {tur:'yeralti',url:A(hs(d.ad)%2?'cete_ini':'mahzen')};
 if(t==='saf'&&S.dal&&S.dal.mod==='cete')return {tur:'yeralti',url:A('cete_ini')};if(t==='saf'||t==='meydan'||t==='reis'&&!/gece/.test(u))return savasYeri(d);
 if(t==='turnuva'||t==='arena'||t==='trn239')return {tur:'turnuva',url:/dik_arena_(?!ven)|turnuva\./.test(u)?u:A(t==='arena'?'arena':'turnuva')};
 return {tur:'',url:u};}
/* ---------- çerçeve ---------- */
const H=s=>String(s==null?'':s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function kutuAc(){if(KUTU)return;hazir=false;W3=null;const o=document.createElement('div');o.id='d3b';o.hidden=true;o.innerHTML='<div class="d3y"><span>Rakibin karşına çıkıyor…</span><b></b><i role="progressbar"><u></u></i><button type="button" hidden>Klasik ekranla aç</button></div><div class="d3s" hidden></div><div class="d3g" hidden></div>';
 const f=document.createElement('iframe');f.title='Düello';f.setAttribute('allow','autoplay');f.src='duello3b/index.html?v='+DV;o.insertBefore(f,o.firstChild);document.body.appendChild(o);KUTU=o;o.querySelector('.d3y button').onclick=()=>vazgec();}
function kutuSil(){clearTimeout(BEK);clearTimeout(SIL);SIL=0;if(KUTU)KUTU.remove();KUTU=null;W3=null;hazir=false;CUR=null;}
function vazgec(){bozuk=true;kutuSil();document.body.classList.remove('d3bacik');const d=mevcut();if(d&&!d.bitti)duelloTur();render();}
/* bekleme ekranının çubuğu: 0 sayfa · .25 çizici · .45 kollar · .75 rakip · 1 resimler ve saha */
function ilerle(n){const u=KUTU&&KUTU.querySelector('.d3y u');if(!u)return;n=Math.max(.06,n);if(n<=.06||n>+(u.dataset.n||0)){u.dataset.n=n;u.style.transform='scaleX('+n+')';}}
function yukleniyor(v){if(!KUTU)return;const y=KUTU.querySelector('.d3y');if(v&&y.hidden!==false||v&&!y.dataset.n){y.dataset.n=1;ilerle(0);}y.hidden=!v;if(v){const d=mevcut();y.children[1].textContent=d?String(d.ad||'').replace(/\s*\(\d+\/\d+\)$/,''):'';}clearTimeout(BEK);y.lastChild.hidden=true;if(v)BEK=setTimeout(()=>{y.lastChild.hidden=false;},9000);}
function bagla(){const d=mevcut(),v=var_()&&S.ekran==='oyun',D=S&&S.dal&&S.dal.gecis?S.dal:null,gec=!d&&!!D&&!D.gecis.ilk&&v&&!!KUTU&&hazir,ac=v&&(!!d||gec);if(ac||v&&D)kutuAc();else if(!KUTU&&v&&yakin()&&!ISI)ISI=setTimeout(()=>{ISI=0;if(!KUTU&&var_()&&yakin())kutuAc();},900);if(!KUTU)return document.body.classList.remove('d3bacik');
 const once=!KUTU.hidden;KUTU.hidden=!ac;document.body.classList.toggle('d3bacik',ac);
 if(ac){clearTimeout(SIL);SIL=0;if(once!==ac&&hazir)W3.gorunur(true);ara(gec?D:null);if(gec)CUR=null;else if(CUR!==d){CUR=d;KUTU.querySelector('.d3s').hidden=true;if(d.bitti){yukleniyor(false);sonuc(d);}else baslat();}}
 else{CUR=null;if(once&&hazir)W3.gorunur(false);if(!SIL)SIL=setTimeout(()=>{SIL=0;if(KUTU&&KUTU.hidden){if(yakin())bagla();else kutuSil();}},45000);}}
/* düello çıkabilecek yerde sahne önceden hazırlanır ki düğmeye basınca beklenmesin */
const yakin=()=>{try{return S.ekran==='oyun'&&!S.aktif?.kv97&&(S.panel==='arena'||S.panel==='arka'||!!(S.enc||S.kov218||S.yerOlay||S.beklet154||S.dal));}catch(e){return false;}};
/* iki rakip arası: sahne açık kalır, üstünde kısa haber ve geri dönme düğmesi durur (düğmeyi oyun_18 dinler) */
function ara(D){const g=KUTU.querySelector('.d3g');g.hidden=!D;if(!D)return;const g_=D.gecis;g.innerHTML=`<p><b>${H(D.adlar[g_.dus])} yere yıkıldı</b><span>${H(D.adlar[g_.i])} öne çıkıyor · ${D.dizi.length-D.i} kaldı · can %${Math.round(D.can*100)}</span></p><button type="button" data-sd180="cekil">${D.mod==='cete'||D.mod==='in195'?'Geri çekil':'Saflarına dön'}</button>`;}
function baslat(){const d=CUR;let v=null;if(hazir&&d&&!d.bitti)try{v=veri(d);}catch(e){return api.hata(e);}if(v&&v.saf&&v.saf.i>0){clearTimeout(BEK);BEK=setTimeout(()=>{if(CUR===d)yukleniyor(true);},2500);}else yukleniyor(true);if(!v)return;
 W3.basla(v).then(()=>{if(CUR===d)yukleniyor(false);},e=>{if(CUR===d)api.hata(e||'dövüşçü inmedi');});}
/* #s134 penceresi çıkmayan dövüşler (öğretici, tuzak, talip…) sonucu burada okur */
function sonuc(d){if(!KUTU||CUR!==d||document.getElementById('s134'))return;const s=KUTU.querySelector('.d3s');s.innerHTML=`<div><h3>${d.zafer?'Kazandın!':'Yenildin'}</h3><p>${H(d.sonMetin)}</p><button type="button" data-a="duelloKapat">Devam et</button></div>`;s.hidden=false;}
/* karar 3 boyutlu sahnede verildi: sonucu oyun_27_ek yazsın diye penceredeki aynı düğmeye basılır */
function kararBas(k){let n=0;document.body.classList.add('d3bsec');const t=setInterval(()=>{const b=document.querySelector('#s134 .d280kr [data-d280="'+k+'"]');if(b)b.click();if(b||++n>50){clearInterval(t);document.body.classList.remove('d3bsec');}},40);}
function bitir(z,m,k){const d=CUR;if(!d||d.bitti||S.duello!==d)return;yaz(m);if(z)d.kalan=0;else d.can=Math.max(0,d.can);try{duelloBitir(z);}catch(e){if(window.console)console.error('d3b',e);}
 try{(z?SFX.zafer:SFX.yenilgi).call(SFX);}catch(e){}try{kaydet();}catch(e){}render();if(z&&k)kararBas(k);setTimeout(()=>{if(S.duello===d)sonuc(d);},600);}
function yaz(m){const d=CUR;if(!d||!m||d.bitti)return;d.can=Math.max(0,Math.round(m.can));d.kalan=Math.max(0,Math.ceil(m.kalan*d.gerek/m.gerek-1e-6));d.girdi=1;}
/* beceri ağacındaki düello yetenekleri (oyun_55): eski ekranda tur başında işliyordu, burada darbe başına */
const bc=a=>{try{return window.__bcV?window.__bcV(a):0;}catch(e){return 0;}};
function yetenek(m){const d=CUR;if(!d||OGR(d))return;const a=bc('Kanlı kılıç'),b=bc('İkinci nefes');
 if(a&&!d.kk54&&m.kalan>1&&m.kalan<=m.gerek/2){d.kk54=1;m.kalan=Math.max(1,m.kalan-Math.max(1,Math.round(m.kalan*.2*a)));}
 if(b&&!d.nf54&&m.can>0&&m.can<m.canMax*.3){d.nf54=1;m.can=Math.min(m.canMax,Math.round(m.can+m.canMax*.2*b));return 'Canın toparlandı';}}
const api={var:var_,olur:()=>location.protocol!=='file:'&&gl(),veri,model,get hazir(){return hazir;},get W3(){return W3;},get kutu(){return KUTU;},
 kv:KV,dv:DV,/* ön saflar (oyun_100) da yeri ve sancağı buradan alır */saha:()=>savasYeri({tip:'meydan'}),simdi(){const d=mevcut();try{return d&&!d.bitti?model(d):null;}catch(e){return null;}},ilerle,bagla3(w){W3=w;hazir=true;ilerle(.25);if(CUR&&!CUR.bitti)baslat();else if(!CUR)w.isit();},hata(e){if(!KUTU)return;if(window.console)console.warn('d3b: 3 boyutlu düello açılamadı, eski ekranla sürüyor',e);vazgec();},
 ses(){if(typeof CFG==='undefined'||!CFG)return 1;if(CFG.ses===false)return 0;const a=CFG.vMas==null?1:CFG.vMas,b=CFG.vSfx==null?1:CFG.vSfx;return a*b;},tit(n){try{if(CFG.tit!==false&&navigator.vibrate)navigator.vibrate(n);}catch(e){}},
 durum(m,sakla){const s=yetenek(m);yaz(m);if(sakla)try{kaydet();}catch(e){}return s;},
 bloklandi(m){const d=CUR,n=bc('Karşı hamle');if(!d||!n||OGR(d))return;d.bl54=(d.bl54||0)+1;if(d.bl54%(4/n)===0&&m.kalan>1){m.kalan--;yaz(m);}},
 bitti(z,m,k){bitir(z,m,k);},teslim(m){yaz(m);const d=CUR;if(!d||d.bitti)return;duelloTeslim();setTimeout(()=>{if(S.duello===d)sonuc(d);},600);}};
window.__d3b=api;
/* Dövüşçüler oyun sürerken arkadan, tek tek iner ve telefonda kalır (sw.js 'tlhk'; paket değişmedikçe bir daha inmez): düello beklemeden ve internetsiz açılır. Düello sürerken, oyun arkadayken ve veri tasarrufunda durur */
if('serviceWorker' in navigator&&window.caches&&!window.__d3yok)setTimeout(async()=>{try{
 const c=navigator.connection||{},az=c.saveData||/2g/.test(c.effectiveType||''),M=az?['ben']:['ben','hay','akr','pos','orm','aki','dag','tam','par','tuf','ven','yay','sip','osm','ing','ita','bey','alm','fra','isp'],R=['kareli','kabart','metal','alfa','ten','ten_k'],u=(m,k)=>'duello3b/k/'+m+(k?'_'+k+'.webp':'.bin')+'?v='+KV,bek=ms=>new Promise(r=>setTimeout(r,ms)),K=await caches.open('tlhk');let n=0;
 const KOD=['index.html',...['three.min','hareket','dovuscu','kemik','durus','ortam','giydir','saha','son','yer','kalabalik','zincir','kosu','motor','ekran'].map(k=>'js/'+k+'.js')].map(k=>'duello3b/'+k+'?v='+DV);
 for(const m of M)for(const a of [...(m==='ben'?KOD:[]),...(m==='ben'?R.map(k=>u('tam',k)):m==='tam'?[]:R.map(k=>u(m,k))),u(m)]){
  if(await K.match(a))continue;while(!navigator.serviceWorker.controller||document.hidden||S&&(S.duello||S.savas||S.kusatma)||navigator.onLine===false)await bek(4000);
  try{const r=await fetch(a,{priority:'low'});if(r.ok)await r.blob();else if(++n>3)return;}catch(e){if(++n>3)return;}await bek(700);}
}catch(e){}},15000);
/* ---------- bağlantı: 3B açıkken eski turların zamanlayıcısı işlemez ---------- */
{const a=duelloSaat,b=duelloTur,c=duelloCevap,e=window.duelloHTML||duelloHTML;
duelloSaat=function(){return var_()?undefined:a.apply(this,arguments);};
duelloTur=function(){const d=mevcut();if(!var_()||!d)return b.apply(this,arguments);d.hamle='acik';d.tur=(d.tur||0)+1;d.faz='sec';d.anim=null;};
duelloCevap=function(){return var_()?undefined:c.apply(this,arguments);};
window.duelloHTML=function(){return var_()?'<div class="d3by"></div>':e.apply(this,arguments);};}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{bagla();}catch(e){if(window.console)console.error('d3b',e);}return x;};
/* Ayarlar › Görüntü (düğmesi oyun_35'te). Dövüş ortasında kapatılırsa eski ekranla kaldığı yerden sürer */
window.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-a="d3bSet"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const v=b.dataset.v;CFG.d3b=v;bozuk=false;try{cfgKaydet();}catch(x){}b.dataset.v=v==='1'?'0':'1';b.setAttribute('aria-checked',v==='1'?'true':'false');if(v==='0')kutuSil();const d=mevcut();if(d){if(!d.bitti)duelloTur();render();}},true);
const y=document.createElement('style');y.textContent='body.d3bacik{overflow:hidden}body.d3bacik #nav,body.d3bacik #topbar{display:none!important}body.d3bacik #app{visibility:hidden}body.d3bacik .d282f,body.d3bacik .s134i:has(.d282k),body.d3bsec .d280kr{display:none!important}#d3b{position:fixed;inset:0;z-index:62;background:#120c07;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}#d3b[hidden],#d3b [hidden]{display:none!important}#d3b iframe{width:100%;height:100%;border:0;display:block}#d3b .d3y,#d3b .d3s{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#1d1712;color:#f6e7c6;font:600 20px Lora,Georgia,serif;text-align:center;padding:18px}#d3b .d3y span{font-size:16px;font-weight:500;color:#d9c49a}#d3b .d3y b{font-size:25px;color:#ffe3a0}#d3b .d3y i{display:block;width:min(240px,64vw);height:8px;border-radius:5px;background:#0008;border:1px solid #d9ab5688;overflow:hidden}#d3b .d3y u{display:block;height:100%;background:#d9ab56;transform:scaleX(.06);transform-origin:0 50%;transition:transform .35s ease-out}#d3b .d3g{position:absolute;inset:0;pointer-events:none;display:flex;flex-direction:column;justify-content:space-between;align-items:center;padding:96px 14px 22px;text-align:center;font:600 16px Lora,Georgia,serif;color:#f6e7c6}#d3b .d3g p{margin:0;padding:10px 16px;border-radius:12px;background:#120c07c9}#d3b .d3g b{display:block;font-size:20px;color:#ffe3a0}#d3b .d3g button{pointer-events:auto;width:100%;max-width:360px}#d3b .d3s{background:#0009}#d3b .d3s>div{width:100%;max-width:360px;background:linear-gradient(180deg,#2a2112,#16110a);border:2px solid #d9b061;border-radius:16px;padding:20px 16px}#d3b .d3s h3{margin:0 0 8px;font-size:23px}#d3b .d3s p{margin:0 0 16px;font-size:16px;font-weight:500;line-height:1.45}#d3b button{min-height:50px;padding:8px 24px;font:inherit;font-size:17px;color:#fff0cc;background:#5b3718;border:1.5px solid #d9ab56;border-radius:12px}#d3b .d3s button{width:100%}';document.head.appendChild(y);
})();
