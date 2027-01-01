/* HANCI VE YAŞLI TÜCCARLA OTURMA (window.__es63, durum S.es63 {n:{söz:1}, g:{kişi:{konu:gün}}}; planın 4. adımı, Ömer, 1 Ocak: “Devam yapmaya”).
   Ekran oyun_79_salon’unkidir (__sl79.kisi), hikâye kuralı oyun_99_lorddert’indir (kişi h:<şehir> ya da t:<şehir>), sözler oyun_99_soz_esnaf.js.
   Handa “Otur, uzun uzun konuş”, Tüccar › Sohbet ve haber’de “Yaşlı tüccarla otur” açar. Hep oyuncu başlatır, zar yoktur.
   Hancı: hikâyesi, uzun sohbet (oyun_63 c1–c3), burası nasıl yer, sen nasılsın, yollar. Tüccar: hikâyesi, uzun sohbet, sen nasılsın, buradan ne götüreyim, şehrin ustası. Yol, fiyat ve usta sözleri gerçek değerlerdir. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__es63||!window.__sb63||!window.__sl79||!window.__ld99||!window.ESNAF_NASIL)return;
var L=window.__sl79,B=window.__sb63,Z=window.__ld99,ARA=5;
var hs=function(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;},cAd=function(c){return (CITIES[c]||{}).ad||'';},ek=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}},kuc=function(x){return String(x).toLocaleLowerCase('tr');};
var D=function(){var d=S.es63=S.es63||{};d.n=d.n||{};d.g=d.g||{};return d;},G=function(k){var g=D().g;return g[k]=g[k]||{};};
/* tüccarın adı şehrinden gelir, değişmez */
var AD={osm:['Hacı Nimet','Bezzaz Kirkor','Attar Musa','Hacı Şaban','Kumaşçı Avram','Hacı Veysel','Tüccar Sarkis','Hacı Kadir'],saf:['Hâce Behram','Hâce Nasır','Hâce Ferruh','Hâce Minas','Hâce Cemşid'],kir:['Aksakal Edige','Hacı Tuğay','Aksakal Mamay','Hacı Kutlu'],ven:['Ser Marin','Ser Zorzi','Ser Alvise','Ser Bortolo'],ita:['Messer Tommaso','Messer Guido','Messer Ansaldo','Messer Nello'],alm:['Meister Ulrich','Meister Anton','Meister Gottfried','Meister Linhart'],fra:['Maître Guillaume','Maître Simon','Maître Honorat'],leh:['Pan Zygmunt','Pan Marcin','Pan Izaak','Pan Kacper','Pan Tomasz'],mos:['Dede Akim','Dede Prohor','Dede Yefim','Dede Sidor','Dede Tihon']};
function tucAd(c){var k=SEHIR_KULTUR(c),A=AD[k]||AD.osm,ay=Object.keys(CITIES).filter(function(x){return SEHIR_KULTUR(x)===k;}).sort();return A[Math.max(0,ay.indexOf(c))%A.length];}
var key=function(t,c){return (t==='hanci'?'h:':'t:')+c;};
function not(t,c){var k=key(t,c),d=null;try{d=Z.dugme(k);}catch(e){}return d&&!d[3]?d[1]:'Dertleş, sor, dinle';}
var kalan=function(k,ne){var g=G(k)[ne];return g==null?0:Math.max(0,ARA-(S.gun-g));};

/* ---- gerçek bilgiler ---- */
var YON=['doğu','kuzeydoğu','kuzey','kuzeybatı','batı','güneybatı','güney','güneydoğu'];
function yollar(c){var C=CITIES[c],A=(S.ceteler||[]).filter(function(x){return x&&x.x!=null&&(x.sayi||x.n)>0;}).map(function(x){return {x:x,u:Math.hypot(x.x-C.x,x.y-C.y)};}).filter(function(x){return x.u<16;}).sort(function(a,b){return a.u-b.u;});
  if(!A.length)return 'Yollar bu ara sakin. Böyle söyleyince de korkuyorum, sen yine de dikkat et.';
  var a=A[0].x,n=Math.round(a.sayi||a.n),y=YON[(Math.round(Math.atan2(C.y-a.y,a.x-C.x)/(Math.PI/4))+8)%8];
  return 'En yakını '+y+' tarafında, '+n+' kişilik bir çete.'+(A.length>1?' Çevrede '+(A.length-1)+' çete daha dolaşıyor.':'')+(n>=40?' Az adamla oradan geçme.':' Kalabalık gidersen yanaşmazlar.');}
/* en çok altı günlük yolda, bugünkü fiyatla en kârlı mal */
function gotur(c){var e=null;try{komsular(c).filter(function(k){return k!==c&&CITIES[k]&&gunSayisi(c,k)<=6&&!(typeof savasta==='function'&&savasta(sahipOf(k)));}).forEach(function(k){Object.keys(MALLAR).forEach(function(m){if(MALLAR[m].ozel)return;var a=fiyat(c,m),b=fiyat(k,m);if(a>0&&b/a>1.15&&(!e||b/a>e.r))e={m:m,k:k,r:b/a,g:gunSayisi(c,k)};});});}catch(x){}
  if(!e)return 'Bugün buradan götürülecek bir şey yok. Bunu söyleyen tüccara güven, az bulunur.';
  return MALLAR[e.m].ad+' al, '+ek(cAd(e.k),'ye')+' götür. '+Math.round(e.g)+' günlük yol, orada '+(e.r>=2?'iki katından fazlaya':e.r>=1.5?'yarı yarıya fazlaya':'biraz fazlaya')+' gidiyor bugün. Yarın için söz vermem.';}
function usta(c){var U=window.__us71,x=null;try{x=U.isi(c);}catch(e){}return x?x[4]+'. Bunu dünyada en iyi burası yapar. Ustasını Pazar’da, “Usta işi”nde bulursun. Ben sattığımda övünmem, utanırım; benim payım yalnız taşımak.':'Buranın malı sabrıdır. Tartıya gelmez, onu da ben satamam.';}

/* ---- ekran ---- */
function men(){var w=L.durum();if(!w)return;var k=w.bk,h=k[0]==='h',c=w.c,t=h?'hanci':'tuccar',g=G(k),op=[],d=null;try{d=Z.dugme(k);}catch(e){if(window.console)console.error('es63',e);}w.ik=1;w.p.ruh='notr';
  if(d)op.push({t:d[1],n:d[2],d:d[3],w:'kn_hikaye',tam:1,f:function(){L.dert();}});
  var u=B.durum(t,c,1);if(u&&u.ac)op.push({t:'Uzun uzun oturalım',n:u.m,w:'uzun',tam:1,f:function(){L.kapat();B.ac(t,c,1);}});
  var sor=function(ne,ad,not_,soz,cevap){var q=kalan(k,ne);op.push({t:ad,n:q?q+' gün sonra':not_,d:!!q,w:ne,f:function(){g[ne]=S.gun;w.log=[];L.sen(soz);cevap();}});};
  var dogru=function(f){return function(){L.soz(f(c));men();};};
  if(h){var ye=Object.keys(Z.coz()).map(function(a){return Z.coz()[a];}).find(function(x){return x.kim===k;});if(ye&&ye.yer)op.push({t:'🏙 Burası nasıl bir yer?',n:cAd(c),w:'yer',f:function(){w.log=[];L.sen('Burası nasıl bir yer?');L.soz(ye.yer);men();}});
    sor('nasil','🙂 Sen nasılsın?','hâlini sor','Sen nasılsın?',nasil);sor('yol','🛣 Yollar nasıl?','haydut, çete','Yollar nasıl bu ara?',dogru(yollar));}
  else{sor('mal','⚖ Ne götüreyim?','yakın şehirler','Buradan ne alıp nereye götüreyim?',dogru(gotur));op.push({t:'🔨 Buranın ustası',n:'şehrin en iyi işi',w:'usta',f:function(){w.log=[];L.sen('Bu şehrin en iyi işi nedir?');L.soz(usta(c));men();}});sor('nasil','🙂 Sen nasılsın?','hâlini sor','Sen nasılsın?',nasil);}
  op.push({t:'Kolay gelsin.',n:'kalk',w:'veda',f:function(){L.kapat();}});if(op.filter(function(o){return !o.tam;}).length%2)op[op.length-1].tam=1;w.op=op;}
var NS=null;
function nasil(){if(!NS){NS={};['h','t'].forEach(function(a){NS[a]=window.ESNAF_NASIL[a].split('\n').map(function(r){var p=r.split(' ¦ ');return {m:p[0],o:p.slice(1).map(function(x){return x.split(' > ');})};});});}
  var w=L.durum(),a=w.bk[0],n=D().n,A=NS[a],bas=hs(w.bk)%A.length,i=A.findIndex(function(x,j){return !n[a+(j+bas)%A.length];});
  if(i<0){L.soz(a==='h'?'Bildiğin gibi. Dünden bir gün eskiyim.':'Aynı dükkân, aynı diz. Soran olunca hafifliyor.');return men();}
  i=(i+bas)%A.length;n[a+i]=1;L.soz(A[i].m);w.ik=0;w.op=A[i].o.map(function(o){return {t:o[0],w:'nscvp',f:function(){L.sen(o[0]);L.soz(o[1]);w.p.ruh='mutlu';try{kazan('hitabet',2);}catch(e){}men();w.p.ruh='mutlu';}};});}
function ac(t,c){var k=key(t,c),q=B.kim(t,c);if(S.aktif)return false;if(window.__gd71&&window.__gd71.kesti(k))return true;var g=G(k),ilk=g.son==null,h=t==='hanci';
  var w=L.kisi({c:c,bk:k,ad:q.ad,un:q.un,p:Object.assign({ruh:'notr'},q.p),yer:h?'han':'tuccar',men:men});
  var x=null;try{x=window.__dd99&&window.__dd99.soyle(h?'h':'t',k,c);}catch(e){}
  if(x)L.soz(x.m);else L.soz(ilk?(h?'Otur. Bu tarafı müşteriye kapalıdır, demek ki müşteri değilsin artık.':'Gel, otur. Ayakta konuşan pazarlık yapar, oturan laf eder.'):S.gun-g.son>60?(h?'Seni sandım öldün. Yani umdum ki ölmemişsindir.':'Uzun oldu. Yüzün aynı, çizmen değişmiş.'):h?'Yine sen. İyi, tabure soğumamış.':'Geldin mi? Çırak, dükkâna sen bak.');
  g.son=S.gun;men();w.cik=null;L.ciz();kaydet();return true;}
window.__es63={ac:ac,not:not,tucAd:tucAd,men:men,yollar:yollar,gotur:gotur,usta:usta,D:D};
})();
