/* BEYLERİN VE KLAN SAHİPLERİNİN KENDİ DERTLERİ (window.__ld99, durum S.kn99.h[hikâye]={a: kişinin anahtarı, c: şehri, gor:[bölümler], g: son gün, b:{izler}, n: tur, ic: süren bölüm, q: süren görev, bit}; Ömer, 31 Aralık).
   Sözler oyun_99_soz_lorddert.js. Her hikâye bir kişinindir (@ satırında kim=): adı uydurma Osmanlı beyi ya da savaş beyi (b:id, oyun_13 BEY; şehri olmayan klan sahibi, Salon › Kişiler).
   · Beyde "Bir konu açayım" listesinde 💭 ile, savaş beyinde konuşmasının ilk düğmesi olarak durur. Hep oyuncu açar, zar yoktur, son cevaplara göre değişir.
   · Hükümdara, din adamına, bilinen tarihî kişiye bağlanmaz. Bey değişirse (yıl geçince, şehir el değiştirince) hikâye kapanır, yerine gelen baştan başlatır.
   · Görevler gerçektir: is=mektup|cete __sy79 ile S.gorevler'e girer, sonucu gorevBitir'den okunur; mal= stoktan alınır; dama= gerçek oyundur; zn oyun_67 zinciridir. Süresi dolan görev hikâyeyi durdurmaz, sözü değişir. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__ld99||!window.__kn99||!window.LDERT_SOZ)return;
var N=window.__zn67,K=window.__kn99,BEY=function(id){return window.__d155&&window.__d155.BEY.find(function(b){return b.id===id;});};
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},cAd=function(c){return (CITIES[c]||{}).ad||'';},E=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}},KY=function(c){return String(c).slice(0,2)==='b:'?BEY(c.slice(2)):null;},SH=function(c){var b=KY(c);return b?b.c:c;},adi=function(c){var b=KY(c);return b?b.ad:(CITY_EK[c]||{}).lord||'';},
il=function(c){var b=KY(c);return b?Math.round(window.__d155.D().bey[b.id].il):Math.round((S.lordIliski||{})[c]||0);},ilE=function(c,n){var b=KY(c),o=il(c);if(b)window.__d155.D().bey[b.id].il=cl(o+n,0,100);else{var I=S.lordIliski=S.lordIliski||{};I[c]=cl((I[c]||0)+n,-100,100);}return il(c)-o;};
/* c: şehir (oranın beyi) ya da 'b:id' (savaş beyi) */
var anah=function(c){return c+'|'+adi(c);},H=function(){var d=S.kn99=S.kn99||{};d.h=d.h||{};return d.h;};
var SZ=null;
function coz(){if(SZ)return SZ;SZ={};var g=null,s=null,n=null;String(window.LDERT_SOZ).split('\n').forEach(function(r){r=r.trim();if(!r)return;var c=r[0],v=r.slice(1).trim();
  if(c==='@'){var p=v.split('|').map(function(x){return x.trim();});var hp=p.slice(2).join(' ');g=SZ[p[0]]={ad:p[1],kim:(/kim=([\w:]+)/.exec(hp)||[])[1],ses:(/ses=(\w+)/.exec(hp)||[])[1],zn:(/zn=(\w+)/.exec(hp)||[])[1],L:[]};}
  else if(c==='#'){var q=v.split('|').map(function(x){return x.trim();}),f=q[2]||'';s={id:q[0],il:+q[1]||0,bek:+(/bek=(\d+)/.exec(f)||[0,0])[1],zn:/(^| )zn( |$)/.test(f),son:/(^| )son( |$)/.test(f),is:/(^| )is( |$)/.test(f),v:(/\?(\w+)/.exec(f)||[])[1],y:(/!(\w+)/.exec(f)||[])[1],n:[]};n=null;g.L.push(s);}
  else if(c==='>'||c==='~'){if(!n||n.o.length){n={h:[],o:[]};s.n.push(n);}var m=/^([?!])(\w+) (.*)$/.exec(v);n.h.push({k:c==='~'?2:0,v:m&&m[1]==='?'?m[2]:null,y:m&&m[1]==='!'?m[2]:null,m:m?m[3]:v});}
  else if(c==='-'){var o=v.split(' | ').map(function(x){return x.trim();}),e=o[3]||'';var om=/^([?!])(\w+) (.*)$/.exec(o[0]);n.o.push({v:om&&om[1]==='?'?om[2]:null,y:om&&om[1]==='!'?om[2]:null,t:om?om[3]:o[0],p:+o[1]||0,k:o[2],iz:(/iz=(\w+)/.exec(e)||[])[1],is:(/is=(\w+)/.exec(e)||[])[1],mal:(/mal=(\w+):(\d+)/.exec(e)||[]).slice(1),para:+(/para=(-?\d+)/.exec(e)||[0,0])[1],dama:+(/dama=(\d)/.exec(e)||[0,0])[1]});}});return SZ;}
var tut=function(x,b){return (!x.v||b[x.v])&&(!x.y||!b[x.y]);};
function uygunBey(c){try{if(KY(c))return true;return !!(CITY_EK[c]||{}).lord&&sahipOf(c)==='osm'&&!window.__t152.rulerOf(c);}catch(e){return false;}}
/* bu kişinin hikâyesi: süren kayıt, yoksa başlayabilecek boş kayıt */
function bul(c){var C=coz(),a=Object.keys(C).find(function(k){return C[k].kim===c;});if(!a||!uygunBey(c))return null;var h=H()[a];if(h&&h.a!==anah(c))h=null;return {a:a,Z:C[a],h:h};}
var znHal=function(x){var z=N&&N.D()[x.Z.zn];return z&&z.v.ld===x.h.a?z:null;};
/* sıradaki bölüm: {s, bek: kaç gün, dar: gereken ilişki, git: sahne bekliyor} ya da null */
function sirada(x,c){var h=x.h||{gor:[],b:{},g:-99};if(h.bit)return null;if(h.ic)return {s:x.Z.L.find(function(s){return s.id===h.ic;})};
  var s=x.Z.L.find(function(s){return h.gor.indexOf(s.id)<0&&tut(s,h.b);});if(!s)return null;
  if(s.zn){var z=znHal(x);if(!z&&N){sahneKur(x,c);return {s:s,git:1};}if(z&&z.d!=='son')return {s:s,git:1};if(z&&z.v.r)h.b[z.v.r]=1;}
  if(s.is&&h.q){var g=(S.gorevler||[]).some(function(y){return y.id===h.q;});if(g)return {s:s,gor:1};h.b[H().$b&&H().$b[h.q]?'yapti':'olmadi']=1;h.q=null;h.g=S.gun;}
  var k=s.bek-(S.gun-h.g);if(k>0)return {s:s,bek:k};if(il(c)<s.il)return {s:s,dar:s.il};return {s:s};}
/* söz verilen sahneyi Görevler'e koyar */
function sahneKur(x,c){var z=N.basla(x.Z.zn),u=uzak(x,c);x.h.yz=1;z.v=Object.assign(z.v,{c:u,ch:u,ld:x.h.a,yd:E(cAd(u),'de'),ad:adi(c)});return z;}
/* listedeki düğme: [konu, yazı, alt yazı, kapalı mı] */
var malAdi=function(k){return ((MALLAR[k]||{}).ad||k).toLocaleLowerCase('tr');};
function dugme(c){var x=bul(c);if(!x)return null;var q=sirada(x,c);if(!q)return null;if(!x.h&&q.dar)return null;/* tanışmadan görünmez */
  return ['hikaye','💭 '+x.Z.ad,q.git?'önce handaki işini bitir':q.gor?'önce verdiği görevi bitir':q.bek?q.bek+' gün sonra':q.dar?'ilişki '+q.dar+' olunca':x.h?'kaldığı yerden':'ağzında bir şey var',!!(q.git||q.gor||q.bek||q.dar)];}
var yaz=function(t,c,x){return String(t).replace(/\{yer\}/g,function(){return cAd(uzak(x,c));}).replace(/\{ben\}/g,S.ad||'yolcu');};
function uzak(x,c){var h=x.h;if(h.u)return h.u;var Z=window.LDERT_ZN[x.Z.zn]||{};c=SH(c);var k=c;if(Z.uzak){try{var L=komsular(c).filter(function(y){return CITIES[y]&&y!==c&&typeof HANLAR!=='undefined'&&HANLAR[y]&&!(typeof savasta==='function'&&savasta(sahipOf(y)));}).sort(function(a,b){return gunSayisi(c,a)-gunSayisi(c,b);});k=L[0]||c;}catch(e){}}h.u=k;return k;}
/* turu açar: {l, o, ruh}; o[i].f() → {l, p, sur: konuşma sürüyor mu} */
function ac(c){var x=bul(c),q=x&&sirada(x,c);if(!q||q.git||q.gor||q.bek||q.dar)return null;if(!x.h){x.h=H()[x.a]={a:anah(c),c:c,gor:[],g:S.gun,b:{},n:0,top:0};if(N&&x.Z.zn)delete N.D()[x.Z.zn];}
  var h=x.h;if(!h.ic){h.ic=q.s.id;h.n=0;h.top=0;}return tur(x,c,q.s);}
function tur(x,c,s){var h=x.h,n=s.n[h.n];return {l:n.h.filter(function(y){return tut(y,h.b);}).map(function(y){return [y.k,yaz(y.m,c,x)];}),o:n.o.filter(function(o){return tut(o,h.b);}).map(function(o){var m=o.mal,v=m.length?Math.floor((S.stok||{})[m[0]]||0):0,d=m.length&&v<+m[1]||o.para<0&&S.para<-o.para||o.is&&!isOlur(c,o.is);
   return {t:yaz(o.t,c,x),d:!!d,n:m.length?m[1]+' '+malAdi(m[0])+' · sende '+v:o.is?(d?'elinde çok görev var ya da burada iş yok':'görev alırsın'):o.dama?'dama oynarsınız':o.para<0&&d?'paran yetmiyor':'',dama:o.dama,f:function(z){if(o.dama)h.b[z?'dmy':'dmk']=1;return cevap(x,c,s,o);}};})};}
/* gerçek görev: mektup en yakın uygun saraya, çete şehrin yoluna */
function isYer(c){try{return komsular(c).filter(function(k){return CITY_EK[k]&&k!==c&&sahipOf(k)!=='oyuncu';}).sort(function(a,b){return gunSayisi(c,a)-gunSayisi(c,b);})[0]||null;}catch(e){return null;}}
function isOlur(c,t){return !!window.__sy79&&(S.gorevler||[]).length<5&&(t!=='mektup'||!!isYer(SH(c)));}
function isVer(c,t){var Y=window.__sy79,q=SH(c),g=t==='mektup'?Y.mektupVer(adi(c),q,isYer(q)):Y.haydutVer(q);if(!g)return null;g.veren=adi(c);g.ld=1;if(KY(c))g.il=0;return g;}
{var _gb=gorevBitir;gorevBitir=function(g){var r=_gb.apply(this,arguments);try{if(g&&g.ld){var h=H();h.$b=h.$b||{};h.$b[g.id]=1;}}catch(e){}return r;};}
function cevap(x,c,s,o){var ek=[],h=x.h;if(o.mal.length){S.stok[o.mal[0]]=Math.max(0,(S.stok[o.mal[0]]||0)-o.mal[1]);ek.push('−'+o.mal[1]+' '+malAdi(o.mal[0]));}if(o.para){S.para+=o.para;ek.push('💰 −'+(-o.para));}
  if(o.is){var g=isVer(c,o.is);if(g){h.q=g.id;ek.push('Görevlerine yazıldı: '+g.metin+' '+(g.son-S.gun)+' gün, '+g.odul+' akçe.');}}
  return cevap2(x,c,s,o,ek);}
function cevap2(x,c,s,o,ek){var h=x.h,L=[[1,yaz(o.t,c,x)],/^~ /.test(o.k)?[2,yaz(o.k.slice(2),c,x)]:[0,yaz(o.k,c,x)]];h.top+=o.p;if(o.iz)h.b[o.iz]=1;h.n++;
  /* çok kıran söz konuşmayı orada bitirir, bölüm yine görülmüş sayılır */
  if(h.n<s.n.length&&o.p>-4)return {l:ek.length?L.concat([[2,ek.join(' · ')]]):L,p:o.p,sur:function(){return tur(x,c,s);}};
  h.gor.push(s.id);h.ic=null;h.g=S.gun;var y=ilE(c,Math.round(cl(h.top,-6,6)*(KY(c)?1.5:1))),m=ek;if(y)m.push('🤝 İlişki '+(y>0?'+':'−')+Math.abs(y));
  try{kazan('hitabet',4);if(y&&!KY(c)&&window.__gd71){window.__gd71.yaz('l:'+c,y>0?'Derdini dinledin.':'Derdini açtı, sözün onu kırdı.',y);window.__gd71.G().sn['l:'+c]=Math.max(0,il(c));}}catch(q){}
  if(h.b.yol&&!h.yz&&x.Z.zn){if(N){sahneKur(x,c);m.push('Görevlerine yazıldı: '+window.LDERT_ZN[x.Z.zn].isim);}}
  if(s.son){h.bit=1;var r=ODUL[x.a+'.'+s.id];if(r){try{var t=r(c,h);if(t)m.push(t);}catch(q){}}try{gunlukYaz('💭 '+adi(c)+' ile “'+x.Z.ad+'” bitti.');}catch(q){}}
  if(m.length)L.push([2,m.join(' · ')]);return {l:L,p:o.p};}
var para=function(n){S.para+=n;return '💰 +'+n+' akçe';},nam_=function(n){itibarEkle(n);return 'nam +'+n;},bec=function(k,n,ad){kazan(k,n);return ad+' gelişti';};
/* savaş beyinin ödülü: ilişkisi 60'a varan bey devletine para istemeden katılır (oyun_13) */
var bagla=function(c,n){var y=ilE(c,n);return '🤝 İlişki +'+y+(il(c)>=60?' · devletin olursa sana katılır':'');},katil=function(c,t,n){if(ASKERLER[t]){askerEkle(t,n);return bagla(c,10)+' · '+n+' atlı sana katıldı';}return bagla(c,15);};
/* sonların karşılığı; olmayan sonun karşılığı yalnız sözdür */
var ODUL={
 'sert.6':function(){var a=nam_(20);if(ASKERLER.azap){askerEkle('azap',17);return a+' · 17 asker orduna katıldı';}return a+' · '+bec('taktik',25,'taktiğin');},
 'sert.6b':function(){return bec('taktik',12,'taktiğin');},
 'hesap.5':function(){return para(450)+' · '+bec('ticaret',25,'ticaretin');},
 'bilge.5':function(){return bec('taktik',20,'taktiğin')+' · '+bec('siyaset',20,'siyasetin');},
 'bilge.5b':function(){return bec('hitabet',30,'hitabetin');},
 'sen.5':function(){return nam_(12)+' · '+bec('hitabet',20,'hitabetin');},
 'sen.5b':function(){return nam_(12)+' · '+bec('siyaset',20,'siyasetin');},
 'trabzon.4':function(c,h){return bec('ticaret',30,'ticaretin')+(h.b.acik?' · '+nam_(10):'');},'sofya.4':function(){return nam_(12)+' · '+bec('siyaset',20,'siyasetin');},'sofya.4b':function(){return bec('siyaset',20,'siyasetin');},
 'ankara.4':function(){return bec('hitabet',30,'hitabetin');},'ankara.4b':function(){return bec('hitabet',30,'hitabetin');},
 'izmir.3a':function(){return nam_(10);},'izmir.3b':function(){return nam_(12);},'izmir.3c':function(){return bec('siyaset',25,'siyasetin');},'izmir.3e':function(){return nam_(12)+' · '+bec('siyaset',15,'siyasetin');},
 'durak.3':function(c){return katil(c,'akinci',8);},'durak.3b':function(c){return katil(c,'akinci',15);},'kaspar.3':function(c){return bagla(c,15);},'kaspar.3b':function(c){return bagla(c,8);},'kaspar.3c':function(c){return bagla(c,10);},
 'taras.3':function(c){return bagla(c,15);},'taras.3b':function(c){return bagla(c,10)+' · '+bec('taktik',15,'taktiğin');},'marko.3':function(c){return bagla(c,15);},'marko.3b':function(c){return bagla(c,12);}};
if(N)Object.keys(window.LDERT_ZN).forEach(function(k){var Z=window.LDERT_ZN[k];var ip=Z.ip.map(function(t){return t.replace(/\{ld\}/g,'{ad}');});
  N.ekle(k,{ana:1,isim:Z.isim,oran:0,bas:'gel',sart:function(){return false;},kur:function(){return {c:S.sehir||'edirne',yd:'',ad:''};},ipucu:{gel:ip},d:{gel:Object.assign({bek:0},Z.d)}});});
/* Görevler: handaki iş bitince beyin yanına dönülecek */
function gorevler(){var L=[];Object.keys(H()).forEach(function(a){var h=H()[a];if(a==='$b'||!coz()[a]||h.bit||h.a!==anah(h.c))return;var x={a:a,Z:coz()[a],h:h},s=x.Z.L.find(function(s){return h.gor.indexOf(s.id)<0&&tut(s,h.b);});var z=znHal(x);var c=SH(h.c),ip=cAd(c)+(KY(h.c)?' sarayı › Kişiler':' sarayı › Konuş › Bir konu açayım'),ic=h.ic&&x.Z.L.find(function(s){return s.id===h.ic;}),mo=ic&&ic.n[h.n].o.find(function(o){return o.mal.length;});
  if(mo)L.push({ik:'💭',b:x.Z.ad,m:adi(h.c)+' için '+mo.mal[1]+' '+malAdi(mo.mal[0])+' götürebilirsin',ip:ip,c:c,k:64});
  else if(s&&(s.zn&&z&&z.d==='son'||s.is&&h.q&&!(S.gorevler||[]).some(function(y){return y.id===h.q;})))L.push({ik:'💭',b:x.Z.ad,m:adi(h.c)+' senden haber bekliyor',ip:ip,c:c,k:62});});return L;}
{var T=window.__ht78;if(T&&T.gorevler){var g0=T.gorevler;T.gorevler=function(){var L=g0.apply(this,arguments)||[];try{L=L.concat(gorevler());}catch(e){}return L;};}}
var l0=K.liste;K.liste=function(c){var L=l0(c),d=null;try{d=KY(c)?null:dugme(c);}catch(e){if(window.console)console.error('ld99',e);}return d?[d].concat(L):L;};
window.__ld99={ses:function(c){var C=coz(),k=Object.keys(C).find(function(k){return C[k].kim===c&&C[k].ses;});return k&&uygunBey(c)?C[k].ses:null;},adi:adi,SH:SH,il:il,bul:bul,sirada:sirada,dugme:dugme,ac:ac,coz:coz,H:H,gorevler:gorevler,uygunBey:uygunBey,ODUL:ODUL};
})();
