/* LORDLA KONUYU SEN AÇ (window.__kn99, durum S.kn99 {k:{lord anahtarı:{g:{konu:gün}, r:[görülen], iz:{ad:gün}, p:[[gün,puan]]}}}; Ömer, 31 Aralık: "Başla").
   Metinler oyun_99_soz_konu.js, biçimi oradadır. Ekran oyun_79_salon'undur: "Konuş" içindeki "Bir konu açayım" (kok). Yeni pencere yoktur, konuşmayı hep oyuncu başlatır, zar yoktur.
   · Söz, lordun ağzına (__sl79.huy: sert, hesap, bilge, sen) ve ilişkiye göredir. Aynı ağızdaki lordlarda önce hiç duyulmamış sahne seçilir.
   · Sahneler bitince konu kapanmaz: =hâl sözleri oyunun gerçek durumundan gelir (savaştaki devlet, buğday fiyatı, komşu lordun seninle ilişkisi, ordun).
   · Aynı konu aynı lorda ARA günde bir. Sohbetten gelen ilişki HAFTA günde en çok SINIR; eksinin sınırı yoktur.
   · iz=yalan sonraki açılışta yüzüne vurulur (KONU_HAT), öteki izler ?iz sahnesini açar. is=mektup / is=haydut gerçek görevdir (__sy79), iş veremeyecekken o cevap görünmez. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__kn99||!window.KONU_SOZ)return;
var ARA=8,HAFTA=7,SINIR=8,IZGUN=5,ILIK=30;
var KONU=[['savas','⚔ Savaş','Savaşın gidişini konuşmak isterim.'],['vergi','🪙 Vergi','Vergilerden söz açmak isterim.'],['komsu','🏰 Komşu lord','{k:yi} nasıl bilirsiniz?'],['aile','🏠 Ailesi','Aileniz nasıl?'],['ben','🧭 Ben','Benim için ne düşünüyorsunuz?']];
var hs=function(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;},cl=function(v,a,b){return Math.max(a,Math.min(b,v));};
var ek=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}},cAd=function(c){return (CITIES[c]||{}).ad||'';},ruler=function(c){try{return window.__t152.rulerOf(c)||null;}catch(e){return null;}};
var il=function(c){return Math.round((S.lordIliski||{})[c]||0);};
var anah=function(c){var R=ruler(c);return R?R.id:c+'|'+((CITY_EK[c]||{}).lord||'');};/* şehrin lordu değişirse yeni lord baştan tanışır */
function D(c){var d=S.kn99=S.kn99||{};d.k=d.k||{};d.gl=d.gl||{};var a=anah(c),k=d.k[a]=d.k[a]||{};k.g=k.g||{};k.r=k.r||[];k.iz=k.iz||{};k.p=k.p||[];return k;}
var SZ=null;
function coz(){if(SZ)return SZ;SZ={};var g=null,s=null,ky='';String(window.KONU_SOZ).split('\n').forEach(function(r){r=r.trim();if(!r)return;var c=r[0],v=r.slice(1).trim();
  if(c==='@'){ky=v.replace(' ','.');g=SZ[ky]=[];}
  else if(c==='#'){var p=v.split('|').map(function(x){return x.trim();});s={id:ky+'.'+p[0],h:[],o:[],evli:p[2]==='evli'};if(p[1][0]==='?')s.iz=p[1].slice(1);else if(p[1][0]==='=')s.hal=p[1].slice(1);else s.a=+p[1];g.push(s);}
  else if(c==='>')s.h=v.split('¦¦').map(function(x){return x.trim();});
  else if(c==='-'){var q=v.split(' | ').map(function(x){return x.trim();}),f=q[3]||'';s.o.push({t:q[0],p:+q[1]||0,k:q[2],iz:/iz=(\w+)/.test(f)?RegExp.$1:null,is:/is=(\w+)/.test(f)?RegExp.$1:null});}});return SZ;}

/* ---- oyunun gerçek hâli ---- */
/* şehrin devletinin savaşta olduğu devlet: divan savaşı, yoksa dönemin düşmanlığı */
function dusman(c){var k=null,L=[];try{k=sahipOf(c);}catch(e){return null;}try{Object.keys(S.sv193||{}).forEach(function(x){if(S.sv193[x]>S.gun)L.push(x.split('|'));});}catch(e){}try{DUSMANLAR.forEach(function(x){L.push(x);});}catch(e){}
  var x=L.find(function(p){return p[0]===k||p[1]===k;}),d=x&&(x[0]===k?x[1]:x[0]);if(!d)return null;if(d==='oyuncu')return S.ad;return {osm:'Osmanlı',ven:'Venedik',alm:'Almanlar',mos:'Moskova',kir:'Kırım',saf:'Safeviler',fra:'Fransa',ita:'İtalyanlar',leh:'Lehistan'}[d]||null;}
/* konuşulacak komşu: kendi lordu olan en yakın şehirler arasından, on beş günde bir değişir */
function komsu(c){var L=[];try{L=komsular(c).filter(function(k){return CITY_EK[k]&&CITY_EK[k].lord&&CITY_EK[k].lord!==CITY_EK[c].lord&&!/Meclis|Beyleri/.test(CITY_EK[k].lord)&&sahipOf(k)!=='oyuncu'&&(sahipOf(k)!==sahipOf(c)||!ruler(c)&&!ruler(k));/* bey kendi hükümdarından, hükümdar kendi beyinden komşu diye söz etmez */}).sort(function(a,b){return gunSayisi(c,a)-gunSayisi(c,b);}).slice(0,3);}catch(e){}return L.length?L[Math.floor(S.gun/15+hs(c)%7)%L.length]:null;}
var dinci=function(c){var E=CITY_EK[c]||{};return /Papa|[Kk]ardinal|piskopos|Türbedar/.test(E.unvan+' '+E.lord);},meclis=function(c){var E=CITY_EK[c]||{};return /[Mm]eclis|Beyleri/.test(E.unvan+' '+E.lord);};
function hal(k,c){if(window.__kn99.zor)return window.__kn99.zor;/* yalnız sınama */if(k==='savas')return dusman(c)?'harp':'sulh';if(k==='vergi'){var p=1;try{p=fiyat(c,'bugday')/MALLAR.bugday.b;}catch(e){}return p>=1.25?'pahali':'ucuz';}if(k==='komsu'){var n=komsu(c);return n&&il(n)<10?'soguk':'dost';}if(k==='ben'){var o=0;try{o=orduSay();}catch(e){}return o>=60?'kalaba':'tenha';}return 'hep';}
var HK={'':'',um:'ım',un:'ın',u:'ı',dan:'dan'};
function yaz(x,c){var n=komsu(c),kd=n?CITY_EK[n].lord:'',ks=n?cAd(n):'';
  var t=String(x||'').replace(/\{(ks?)(?::(\w+))?\}/g,function(m,a,e){var y=a==='k'?kd:ks;return e?ek(y,e):y;}).replace(/\{d\}/g,dusman(c)||'').replace(/\{ben\}/g,S.ad||'yolcu');
  return ruler(c)?t.replace(/([Ll])ord(um|un|u|dan)?(?![a-zçğıöşü])/g,function(m,l,e){return (l==='L'?'Hükümdar':'hükümdar')+HK[e||''];}):t;}

/* ---- iş verebilir mi ---- */
function isVar(c,t){var Y=window.__sy79;if(!Y||(S.gorevler||[]).length>=5)return false;var a=ruler(c)?ruler(c).id:c,g=Y.D().gg[a];if(g!=null&&S.gun-g<12)return false;if((S.gorevler||[]).some(function(x){return x.sehir===c&&/^g\d+_sy/.test(x.id)&&!x.kapi;}))return false;return t==='mektup'?!!komsu(c):orduSay()>=8;}
function isVer(c,t){var Y=window.__sy79,E=CITY_EK[c],a=ruler(c)?ruler(c).id:c,g=t==='mektup'?Y.mektupVer(E.unvan+' '+E.lord,c,komsu(c)):Y.haydutVer(c);if(!g)return null;Y.D().gg[a]=S.gun;g.il=t==='mektup'?cl(1+Math.round((g.sure-30)/8),2,5):cl(2+Math.floor((g.sayi||0)/12),2,5);return 'Görevlerine yazıldı: '+g.metin+' '+(g.son-S.gun)+' gün, '+g.odul+' akçe, ilişki +'+g.il+'.';}

/* ---- sıradaki söz ---- */
function sirada(k,c){var d=D(c),gl=S.kn99.gl,a=window.__sl79.huy(c),bey=k==='aile'&&(ruler(c)||dinci(c))?'R':a,L=coz()[bey+'.'+k]||[],yok=dinci(c)||meclis(c),x;
  x=L.find(function(s){return s.iz&&d.iz[s.iz]!=null&&S.gun-d.iz[s.iz]>=IZGUN;});if(x)return x;
  var B=L.filter(function(s){return s.a!=null&&s.a<=il(c)&&d.r.indexOf(s.id)<0&&!(s.evli&&yok);});
  x=B.find(function(s){return !gl[s.id];})||B[0];if(x)return x;
  var h=hal(k,c);return L.find(function(s){return s.hal===h;})||null;}
var kalan=function(k,c){var g=D(c).g[k];return g==null?0:Math.max(0,ARA-(S.gun-g));};
/* düğmeler: [konu, yazı, alt yazı, kapalı mı] */
function liste(c){return KONU.filter(function(x){return (x[0]!=='komsu'||komsu(c))&&(x[0]!=='aile'||!meclis(c));}).map(function(x){var q=kalan(x[0],c);return [x[0],x[0]==='komsu'?'🏰 '+CITY_EK[komsu(c)].lord:x[1],q?q+' gün sonra yine açılır':{savas:dusman(c)?dusman(c)+' ile':'sınırın hâli',vergi:'halk ve hazine',komsu:cAd(komsu(c)),aile:'evi, geçmişi',ben:'seni nasıl görüyor'}[x[0]],!!q];});}
/* ---- üslup (2. adım) ----
   Zar yok. Saygılı: sert ve şakacı lord sıkılır, hükümdar sever. İğneli: aranız IGNE'yi geçmişse hoşuna gider, geçmemişse kızar, aranız eksiyse konuşma biter. Dürüst: herkeste iyidir, seni tanımayan hükümdar hariç. Kurnaz: siyasetin KURNAZ'a yetiyorsa en çok kazandıran, yetmiyorsa yakalanırsın.
   Puan, sahnenin cevabına eklenir (haftalık sınır ikisini birden sayar). */
var IGNE={sert:30,hesap:30,bilge:20,sen:0},KURNAZ={sert:80,hesap:120,bilge:100,sen:40},TON=[['s','🎩 Saygılı'],['i','🪡 İğneli'],['d','🤝 Dürüst'],['k','🦊 Kurnaz']];
function tonNot(t,c){var a=window.__sl79.huy(c),R=!!ruler(c),r=il(c);
  if(t==='s')return R?[2,'i']:a==='sert'?[0,'k']:a==='sen'?[-1,'k']:[1,'i'];
  if(t==='i')return r<0&&(a!=='sen'||R)?[-3,'kes']:r>=(R?45:IGNE[a])?[2,'i']:[-2,'k'];
  if(t==='d')return R&&r<15?[-1,'k']:[a==='sert'||a==='bilge'?2:1,'i'];
  return ((S.beceri||{}).siyaset||0)>=KURNAZ[a]?[3,'i']:[-2,'k'];}
/* düğmeler: [üslup, ad, söyleyeceğin söz] */
function tonlar(k,c){var n=D(c).n||0,sy=Math.floor((S.beceri||{}).siyaset||0),g=KURNAZ[window.__sl79.huy(c)];return TON.map(function(x){var A=window.KONU_AC[k][x[0]];return [x[0],x[1]+(x[0]==='k'?' · siyaset '+sy+'/'+g:''),yaz(A[n%A.length],c)];});}
function tepki(t,c,h){var gl=S.kn99.gl,a=window.__sl79.huy(c),T=window.KONU_TEPKI,B=ruler(c)&&T.R[t]&&T.R[t][h]?T.R[t][h]:(T[a][t]||{})[h]||[],k=a+(B===((T.R[t]||{})[h])?'R':'')+t+h,i=B.findIndex(function(x,j){return !gl['t.'+k+j];});if(i<0)return '';gl['t.'+k+i]=1;return yaz(B[i],c);}
/* hep aynı ağızla konuşana bir kez söyler */
function alisti(t,d,c){d.u=d.u||{};d.u[t]=(d.u[t]||0)+1;var top=Object.keys(d.u).reduce(function(a,x){return a+d.u[x];},0);if(d.al||d.u[t]<4||d.u[t]*10<top*7)return '';d.al=1;return yaz(window.KONU_ALISTI[window.__sl79.huy(c)][t],c);}
/* konuyu açar: {l:[[kim,söz]…], o:[cevaplar], ruh}; t üslup (yoksa düz soru) */
function ac(k,c,t){if(kalan(k,c))return null;var s=sirada(k,c),d=D(c);if(!s)return null;var K=KONU.find(function(x){return x[0]===k;}),N=t?tonNot(t,c):[0,''],on='',L=[[1,t?tonlar(k,c).find(function(x){return x[0]===t;})[2]:yaz(K[2],c)]];
  if(t){d.n=(d.n||0)+1;if(N[1]==='kes'){d.g[k]=S.gun;var r=puan(N[0],c);L.push([0,window.KONU_KES[window.__sl79.huy(c)]]);if(r)L.push([2,'🤝 İlişki −'+Math.abs(r)]);return {id:'kes',l:L,o:[],ruh:'kizgin'};}
    on=alisti(t,d,c)||tepki(t,c,N[1]);try{kazan(t==='k'?'siyaset':'hitabet',N[0]>0?2:1);}catch(e){}}
  if(d.iz.yalan!=null&&S.gun-d.iz.yalan>=IZGUN){delete d.iz.yalan;L.push([0,window.KONU_HAT.yalan[window.__sl79.huy(c)]||window.KONU_HAT.yalan.sert]);}
  d.g[k]=S.gun;if(s.a!=null){d.r.push(s.id);S.kn99.gl[s.id]=1;}if(s.iz)delete d.iz[s.iz];
  L.push([0,(on?on+' ':'')+yaz(il(c)>=ILIK&&s.h[1]||s.h[0],c)]);
  return {id:s.id,ruh:N[0]<0?'kizgin':N[0]>1?'mutlu':'notr',l:L,o:s.o.filter(function(o){return !o.is||isVar(c,o.is);}).map(function(o){return {t:yaz(o.t,c),is:o.is,f:function(){return cevap(o,c,N[0]);}};})};}
/* ilişkiye yazar, gerçekten değişeni döndürür; artıda haftalık sınır vardır */
function puan(n,c){var d=D(c);d.p=d.p.filter(function(x){return S.gun-x[0]<HAFTA;});
  if(n>0){n=Math.min(n,Math.max(0,SINIR-d.p.reduce(function(a,x){return a+x[1];},0)));if(n)d.p.push([S.gun,n]);}
  var I=S.lordIliski=S.lordIliski||{},e=I[c]||0;I[c]=cl(e+n,-100,100);n=Math.round(I[c]-e);
  try{if(n&&window.__gd71){window.__gd71.yaz('l:'+c,n>0?'Konuştunuz, sözünü beğendi.':'Konuştunuz, sözün hoşuna gitmedi.',n);window.__gd71.G().sn['l:'+c]=Math.max(0,I[c]);}}catch(x){}return n;}
function cevap(o,c,ek_){var d=D(c),L=[[1,yaz(o.t,c)],[0,yaz(o.k,c)]],h=o.p+(ek_||0),n=puan(h,c);if(o.iz)d.iz[o.iz]=S.gun;
  try{kazan('hitabet',2);if(o.p>=3)kazan('siyaset',2);}catch(x){}
  var m=o.is?isVer(c,o.is):null,b=n?'🤝 İlişki '+(n>0?'+':'−')+Math.abs(n):h>0?'Sözün hoşuna gitti. Bu hafta seni yeterince dinledi, ilişki artmaz.':'';if(m)b=m+(n?' '+b:'');if(b)L.push([2,b]);
  return {l:L,p:o.p};}
window.__kn99={liste:liste,ac:ac,tonlar:tonlar,tonNot:tonNot,coz:coz,D:D,sirada:sirada,dusman:dusman,komsu:komsu,hal:hal,KONU:KONU,ARA:ARA};
})();
