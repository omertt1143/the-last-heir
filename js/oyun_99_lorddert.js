/* BEYLERİN KENDİ DERTLERİ (window.__ld99, durum S.kn99.h[ağız]={a: beyin anahtarı, c, gor:[bölümler], g: son gün, b:{izler}, n: tur, ic: süren bölüm, bit}; Ömer, 31 Aralık: "Devam", 3. adım).
   Sözler oyun_99_soz_lorddert.js. Dört hikâye, her ağızdan bir tane; o ağızdan yakınlaştığın İLK beyindir. "Bir konu açayım" listesinde 💭 ile durur, hep oyuncu açar.
   · Yalnız adı uydurma Osmanlı beyleri (SEH). Hükümdara, din adamına, bilinen tarihî kişiye bağlanmaz.
   · Söz verilen sahne oyun_67 zinciridir (LDERT_ZN), Görevler'de durur; gidilene kadar bey bekler, süresi yoktur. Zar yok, son cevaplara göre değişir.
   · Bey değişirse (yıl geçince, şehir el değiştirince) hikâye kapanır; bitmemişse o ağızdan başka bey yeniden başlatabilir. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__ld99||!window.__kn99||!window.LDERT_SOZ)return;
var N=window.__zn67,K=window.__kn99,SEH='edirne selanik belgrad bursa izmir ankara konya sofya trabzon kudus kefe azak amasya'.split(' ');
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},cAd=function(c){return (CITIES[c]||{}).ad||'';},E=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}},il=function(c){return Math.round((S.lordIliski||{})[c]||0);};
var anah=function(c){return c+'|'+((CITY_EK[c]||{}).lord||'');},H=function(){var d=S.kn99=S.kn99||{};d.h=d.h||{};return d.h;};
var SZ=null;
function coz(){if(SZ)return SZ;SZ={};var g=null,s=null,n=null;String(window.LDERT_SOZ).split('\n').forEach(function(r){r=r.trim();if(!r)return;var c=r[0],v=r.slice(1).trim();
  if(c==='@'){var p=v.split('|').map(function(x){return x.trim();});g=SZ[p[0]]={ad:p[1],zn:p[2].slice(3),L:[]};}
  else if(c==='#'){var q=v.split('|').map(function(x){return x.trim();}),f=q[2]||'';s={id:q[0],il:+q[1]||0,bek:+(/bek=(\d+)/.exec(f)||[0,0])[1],zn:/(^| )zn( |$)/.test(f),son:/(^| )son( |$)/.test(f),v:(/\?(\w+)/.exec(f)||[])[1],y:(/!(\w+)/.exec(f)||[])[1],n:[]};n=null;g.L.push(s);}
  else if(c==='>'||c==='~'){if(!n||n.o.length){n={h:[],o:[]};s.n.push(n);}var m=/^([?!])(\w+) (.*)$/.exec(v);n.h.push({k:c==='~'?2:0,v:m&&m[1]==='?'?m[2]:null,y:m&&m[1]==='!'?m[2]:null,m:m?m[3]:v});}
  else if(c==='-'){var o=v.split(' | ').map(function(x){return x.trim();}),e=o[3]||'';var om=/^([?!])(\w+) (.*)$/.exec(o[0]);n.o.push({v:om&&om[1]==='?'?om[2]:null,y:om&&om[1]==='!'?om[2]:null,t:om?om[3]:o[0],p:+o[1]||0,k:o[2],iz:(/iz=(\w+)/.exec(e)||[])[1]});}});return SZ;}
var tut=function(x,b){return (!x.v||b[x.v])&&(!x.y||!b[x.y]);};
function uygunBey(c){try{return SEH.indexOf(c)>=0&&!!(CITY_EK[c]||{}).lord&&sahipOf(c)==='osm'&&!window.__t152.rulerOf(c);}catch(e){return false;}}
/* bu beyin hikâyesi: süren kayıt, yoksa başlayabilecek boş kayıt */
function bul(c){if(!uygunBey(c))return null;var a=window.__sl79.huy(c),Z=coz()[a],h=H()[a];
  /* huyu sonradan değişmiş görünen bey, başladığı hikâyeyi sürdürür */
  Object.keys(H()).forEach(function(k){if(H()[k].a===anah(c)){a=k;Z=coz()[k];h=H()[k];}});
  if(!Z)return null;if(h&&h.a!==anah(c)){if(h.bit||h.a===anah(h.c)&&uygunBey(h.c))return null;h=null;}/* sahibi gitmişse yer açılır */
  return {a:a,Z:Z,h:h};}
var znHal=function(x){var z=N&&N.D()[x.Z.zn];return z&&z.v.ld===x.h.a?z:null;};
/* sıradaki bölüm: {s, bek: kaç gün, dar: gereken ilişki, git: sahne bekliyor} ya da null */
function sirada(x,c){var h=x.h||{gor:[],b:{},g:-99};if(h.bit)return null;if(h.ic)return {s:x.Z.L.find(function(s){return s.id===h.ic;})};
  var s=x.Z.L.find(function(s){return h.gor.indexOf(s.id)<0&&tut(s,h.b);});if(!s)return null;
  if(s.zn){var z=znHal(x);if(!z&&N){sahneKur(x,c);return {s:s,git:1};}if(z&&z.d!=='son')return {s:s,git:1};if(z&&z.v.r)h.b[z.v.r]=1;}
  var k=s.bek-(S.gun-h.g);if(k>0)return {s:s,bek:k};if(il(c)<s.il)return {s:s,dar:s.il};return {s:s};}
/* söz verilen sahneyi Görevler'e koyar */
function sahneKur(x,c){var z=N.basla(x.Z.zn),u=uzak(x,c);x.h.yz=1;z.v=Object.assign(z.v,{c:u,ch:u,ld:x.h.a,yd:E(cAd(u),'de'),ad:CITY_EK[c].lord});return z;}
/* listedeki düğme: [konu, yazı, alt yazı, kapalı mı] */
function dugme(c){var x=bul(c);if(!x)return null;var q=sirada(x,c);if(!q)return null;if(!x.h&&q.dar)return null;/* tanışmadan görünmez */
  return ['hikaye','💭 '+x.Z.ad,q.git?'önce handaki işini bitir':q.bek?q.bek+' gün sonra':q.dar?'ilişki '+q.dar+' olunca':x.h?'kaldığı yerden':'ağzında bir şey var',!!(q.git||q.bek||q.dar)];}
var yaz=function(t,c,x){return String(t).replace(/\{yer\}/g,cAd(uzak(x,c))).replace(/\{ben\}/g,S.ad||'yolcu');};
function uzak(x,c){var h=x.h;if(h.u)return h.u;var Z=window.LDERT_ZN[x.Z.zn],k=c;if(Z.uzak){try{var L=komsular(c).filter(function(y){return CITIES[y]&&y!==c&&typeof HANLAR!=='undefined'&&HANLAR[y]&&!(typeof savasta==='function'&&savasta(sahipOf(y)));}).sort(function(a,b){return gunSayisi(c,a)-gunSayisi(c,b);});k=L[0]||c;}catch(e){}}h.u=k;return k;}
/* turu açar: {l, o, ruh}; o[i].f() → {l, p, sur: konuşma sürüyor mu} */
function ac(c){var x=bul(c),q=x&&sirada(x,c);if(!q||q.git||q.bek||q.dar)return null;if(!x.h){x.h=H()[x.a]={a:anah(c),c:c,gor:[],g:S.gun,b:{},n:0,top:0};if(N)delete N.D()[x.Z.zn];}
  var h=x.h;if(!h.ic){h.ic=q.s.id;h.n=0;h.top=0;}return tur(x,c,q.s);}
function tur(x,c,s){var h=x.h,n=s.n[h.n];return {l:n.h.filter(function(y){return tut(y,h.b);}).map(function(y){return [y.k,yaz(y.m,c,x)];}),o:n.o.filter(function(o){return tut(o,h.b);}).map(function(o){return {t:yaz(o.t,c,x),f:function(){return cevap(x,c,s,o);}};})};}
function cevap(x,c,s,o){var h=x.h,L=[[1,yaz(o.t,c,x)],[0,yaz(o.k,c,x)]];h.top+=o.p;if(o.iz)h.b[o.iz]=1;h.n++;
  /* çok kıran söz konuşmayı orada bitirir, bölüm yine görülmüş sayılır */
  if(h.n<s.n.length&&o.p>-4)return {l:L,p:o.p,sur:function(){return tur(x,c,s);}};
  h.gor.push(s.id);h.ic=null;h.g=S.gun;var y=cl(h.top,-6,6),I=S.lordIliski=S.lordIliski||{},e=I[c]||0;I[c]=cl(e+y,-100,100);y=Math.round(I[c]-e);var m=[];if(y)m.push('🤝 İlişki '+(y>0?'+':'−')+Math.abs(y));
  try{kazan('hitabet',4);if(y&&window.__gd71){window.__gd71.yaz('l:'+c,y>0?'Derdini dinledin.':'Derdini açtı, sözün onu kırdı.',y);window.__gd71.G().sn['l:'+c]=Math.max(0,I[c]);}}catch(q){}
  if(h.b.yol&&!h.yz){if(N){sahneKur(x,c);m.push('Görevlerine yazıldı: '+window.LDERT_ZN[x.Z.zn].isim);}}
  if(s.son){h.bit=1;var r=ODUL[x.a+'.'+s.id];if(r){try{var t=r(c,h);if(t)m.push(t);}catch(q){}}try{gunlukYaz('💭 '+CITY_EK[c].lord+' ile “'+x.Z.ad+'” bitti.');}catch(q){}}
  if(m.length)L.push([2,m.join(' · ')]);return {l:L,p:o.p};}
var para=function(n){S.para+=n;return '💰 +'+n+' akçe';},nam_=function(n){itibarEkle(n);return 'nam +'+n;},bec=function(k,n,ad){kazan(k,n);return ad+' gelişti';};
/* sonların karşılığı; olmayan sonun karşılığı yalnız sözdür */
var ODUL={
 'sert.6':function(){var a=nam_(20);if(ASKERLER.azap){askerEkle('azap',17);return a+' · 17 asker orduna katıldı';}return a+' · '+bec('taktik',25,'taktiğin');},
 'sert.6b':function(){return bec('taktik',12,'taktiğin');},
 'hesap.5':function(){return para(450)+' · '+bec('ticaret',25,'ticaretin');},
 'bilge.5':function(){return bec('taktik',20,'taktiğin')+' · '+bec('siyaset',20,'siyasetin');},
 'bilge.5b':function(){return bec('hitabet',30,'hitabetin');},
 'sen.5':function(){return nam_(12)+' · '+bec('hitabet',20,'hitabetin');},
 'sen.5b':function(){return nam_(12)+' · '+bec('siyaset',20,'siyasetin');}};
if(N)Object.keys(window.LDERT_ZN).forEach(function(k){var Z=window.LDERT_ZN[k];var ip=Z.ip.map(function(t){return t.replace(/\{ld\}/g,'{ad}');});
  N.ekle(k,{ana:1,isim:Z.isim,oran:0,bas:'gel',sart:function(){return false;},kur:function(){return {c:S.sehir||'edirne',yd:'',ad:''};},ipucu:{gel:ip},d:{gel:Object.assign({bek:0},Z.d)}});});
/* Görevler: handaki iş bitince beyin yanına dönülecek */
function gorevler(){var L=[];Object.keys(H()).forEach(function(a){var h=H()[a];if(h.bit||!h.yz||h.a!==anah(h.c)||h.gor.length>4)return;var x={a:a,Z:coz()[a],h:h},s=x.Z.L.find(function(s){return h.gor.indexOf(s.id)<0&&tut(s,h.b);});var z=znHal(x);if(s&&s.zn&&z&&z.d==='son')L.push({ik:'💭',b:x.Z.ad,m:CITY_EK[h.c].lord+' senden haber bekliyor',ip:cAd(h.c)+' sarayı › Konuş › Bir konu açayım',c:h.c,k:62});});return L;}
{var T=window.__ht78;if(T&&T.gorevler){var g0=T.gorevler;T.gorevler=function(){var L=g0.apply(this,arguments)||[];try{L=L.concat(gorevler());}catch(e){}return L;};}}
var l0=K.liste;K.liste=function(c){var L=l0(c),d=null;try{d=dugme(c);}catch(e){if(window.console)console.error('ld99',e);}return d?[d].concat(L):L;};
window.__ld99={bul:bul,sirada:sirada,dugme:dugme,ac:ac,coz:coz,H:H,gorevler:gorevler,uygunBey:uygunBey,ODUL:ODUL};
})();
