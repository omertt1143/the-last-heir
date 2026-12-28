/* SAVAŞ YORGUNLUĞU (window.__yr99, durum S.diplo[k].yr; LISTE.md 9.2, Ömer, 28 Aralık: "2 ile devam"). Diplomacy modunun fikri, kuralı bizimdir.
   Oyuncunun krallığıyla savaşan her devlet için iki sayaç: b oyuncunun halkı, o onlar (0–100).
   yr {bas savaşın başı, b, o, sk son görülen skor, km esir komutan, son: divanın süresi, n:[son nedenler]} · yrk {b,o,g} savaş bitince kalan yorgunluk, günde yarım iner; ardı ardına savaş açan yorgun başlar.
   · Ne yorar: geçen gün, meydan savaşı ve kayıp, kuşatma, düşen şehir (skor değişiminden okunur), esir komutan, yakılan köy. Büyük devlet yavaş, küçük devlet çabuk yorulur (kO). Siyaset becerisi halkı dayanıklı kılar (kB).
   · Onlar: 40'ta barış teklif eder (oyun_21 haftalik), 60'ta ateşkesi skora bakmadan kabul eder, 75'te yeni kuşatma açmaz, 100'de haraca da razı olur.
   · Sen: 50'de huzur haftada −1, 75'te −2 ve moral −2, 100'de divan DIVAN gün verir; süre dolunca ateşkes imzalanır. Kendi kuşatman ya da savaşın sürerken beklenir.
   · Zar yok. Şehri olmayanın savaşı krallık savaşı sayılmaz. Yeni sebep eklemek için __yr99.ekle(k,'b'|'o',puan,'neden'). */
(function(){
'use strict';
if(typeof window==='undefined'||window.__yr99||typeof diplo!=='function')return;
var DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body;
var GUN=.4,DIVAN=14,cl=function(v,a,b){return Math.max(a,Math.min(b,v));},R0=Math.round,E=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}},es=function(x){return String(x==null?'':x).replace(/[&<>"]/g,'');};
var bec=function(k){return Math.floor((S.beceri||{})[k]||0);},var_=function(){try{return mulkler().length>0;}catch(e){return false;}};
var kO=function(k){return cl(1.3-krlSehirSay(k)/20,.5,1.25);},kB=function(){return 1-Math.min(.25,bec('siyaset')/1600);};
var kmSay=function(k){return ((S.es88&&S.es88.km)||[]).filter(function(x){return x.kul===k;}).length;};
/* savaş yeniyse defteri açar; eskiden süren savaş geçen günü kadar yorgun başlar */
function defter(k){var X=diplo(k);if(X.d!=='savas'||!var_())return null;if(!X.yr||X.yr.bas!==X.bas){var g=Math.max(0,S.gun-(X.bas||0)),q=X.yrk,kal=function(v){return q?Math.max(0,v-(X.bas-q.g)*.5):0;},t=Math.min(35,g*GUN);
    X.yr={bas:X.bas,b:Math.min(80,kal(q&&q.b)+t),o:Math.min(80,kal(q&&q.o)+t),sk:g>2?X.skor||0:0,km:kmSay(k),son:0,n:[]};delete X.yrk;}return X.yr;}
function ekle_(k,y,p,m){var Y=defter(k);if(!Y||!(p>0))return 0;p*=y==='o'?kO(k):kB();Y[y]=cl(Y[y]+p,0,100);if(m&&p>=1){Y.n.unshift({y:y,p:R0(p),m:m});Y.n=Y.n.slice(0,3);}return p;}
var o=function(k){var Y=defter(k);return Y?Y.o:0;},b=function(k){var Y=defter(k);return Y?Y.b:0;};
var savaslar=function(){return Object.keys(S.diplo||{}).filter(function(k){return k!=='oyuncu'&&KUL_AD[k]&&S.diplo[k].d==='savas';});};

/* ---------- gün ---------- */
function skorOku(k,X,Y){var d=(X.skor||0)-(Y.sk||0);if(!d)return;Y.sk=X.skor||0;if(d>0)ekle_(k,'o',d*.9,d>=20?'bir şehirleri düştü':d>=12?'sarayları karıştı':'kuşatmaları püskürtüldü');else ekle_(k,'b',-d*1.2,d<=-12?'bir şehrin düştü':'bir şehrin elinden alındı');}
function gun(){if(!S||S.ekran!=='oyun'||!S.diplo)return;Object.keys(S.diplo).forEach(function(k){var X=S.diplo[k];if(X.d!=='savas'&&X.yr){X.yrk={b:X.yr.b,o:X.yr.o,g:S.gun};delete X.yr;}});if(!var_())return;
  var en=0,L=savaslar();L.forEach(function(k){var X=S.diplo[k],Y=defter(k);if(!Y)return;ekle_(k,'b',GUN);ekle_(k,'o',GUN);skorOku(k,X,Y);
    if(mulkler().some(function(c){var Q=S.mulk[c].kusat;return Q&&Q.k===k;}))ekle_(k,'b',.8);
    if(S.kusatma&&S.kusatma.sehir&&sahipOf(S.kusatma.sehir)===k){ekle_(k,'o',1);ekle_(k,'b',.3);}
    var m=kmSay(k);if(m>Y.km)ekle_(k,'o',5*(m-Y.km),'komutanları elinde');Y.km=m;
    if(Y.b>=100)divan(k,X,Y);else Y.son=0;if(S.diplo[k].d==='savas')en=Math.max(en,Y.b);});
  if(S.gun%7===0&&en>=50){mulkler().forEach(function(c){var M=S.mulk[c];M.huzur=cl((M.huzur==null?50:M.huzur)-(en>=75?2:1),0,100);});if(en>=75&&S.asker)S.asker.moral=cl((S.asker.moral||0)-2,0,100);}}
function divan(k,X,Y){if(!Y.son){Y.son=S.gun+DIVAN;var m='🏛 Halk savaştan bıktı. Divan '+KUL_AD[k]+' ile barış istiyor: '+DIVAN+' gün içinde sen bitirmezsen onlar bitirecek.';krlHaber(m);if(DOM&&window.__sy79)window.__sy79.bil(m);return;}
  if(S.gun<Y.son||S.savas||S.kusatma&&S.kusatma.sehir&&sahipOf(S.kusatma.sehir)===k||mulkler().some(function(c){var Q=S.mulk[c].kusat;return Q&&Q.k===k;}))return;
  var kot=(X.skor||0)<=-20,h=kot?Math.max(40,mulkler().length*35):0;X.d='ateskes';X.ateskeBit=S.gun+90;X.haraci=kot?-h:0;X.haraciBit=kot?S.gun+120:0;X.yrk={b:Y.b,o:Y.o,g:S.gun};delete X.yr;S.kart208=(S.kart208||[]).filter(function(c){return !(c.tip==='baris'&&c.k===k);});
  var s='🏛 Divan senin yerine imzaladı: '+KUL_AD[k]+' ile 90 günlük ateşkes'+(kot?', haftada '+h+' akçe haraç ödeyeceksin.':', kimse kimseye haraç ödemiyor.');krlHaber(s);if(DOM&&window.__sy79)window.__sy79.bil(s);}
{var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{gun();}catch(e){if(window.console)console.error('yr99',e);}return r;};}

/* ---------- meydan savaşı ---------- */
function kim(sv){if(sv.av97k)return sv.av97k;if(S.kusatma&&S.kusatma.sehir)return sahipOf(S.kusatma.sehir);var a=String(sv.dusman&&sv.dusman.ad||'');return Object.keys(KUL_AD).filter(function(k){return k!=='oyuncu'&&a.indexOf(KUL_AD[k])>=0;})[0]||null;}
{var _s=savasBitir;savasBitir=function(s){var sv=S.savas,once=sv&&sv.bitti,k=null,n0=0;try{if(sv&&!once){k=kim(sv);n0=sv.biz||0;}}catch(e){}var r=_s.apply(this,arguments);
  try{if(k&&k!=='oyuncu'&&diplo(k).d==='savas'&&defter(k)){var kay=Math.max(0,n0-orduSay()),ol=Math.max(0,(sv.ilk||0)-((sv.dusman||{}).sayi||0));
    if(s==='zafer'){ekle_(k,'o',5+Math.min(15,(sv.ilk||0)/10),'meydanda yenildiler');ekle_(k,'b',Math.min(12,kay/6),kay+' asker kaybettin');}
    else if(s==='yenilgi'||s==='bozgun'){ekle_(k,'b',10+Math.min(10,kay/6),'meydanda yenildin');ekle_(k,'o',Math.min(8,ol/15),'kazandılar ama kan döktüler');}}}catch(e){if(window.console)console.error('yr99 savas',e);}return r;};}
{var _k=koySec;koySec=function(k){var Y=S.yerOlay&&YER[S.yerOlay.id],u=k==='yagma'&&Y?sahipOf(Y.c):null,y0=Y&&(S.yg208||{})[Y.id],r=_k.apply(this,arguments);try{if(u&&u!=='oyuncu'&&(S.yg208||{})[Y.id]!==y0)ekle_(u,'o',4,'bir köyleri yandı');}catch(e){}return r;};}

/* ---------- barış ---------- */
/* oyun_21 haftalik: elçi ne zaman gelir (eskiden zardı) */
function teklif(k,X){var Y=defter(k);if(!Y||S.gun-(X.bas||0)<14)return false;return Y.o>=40||(X.skor||0)<=-20&&Y.b>=40;}
var gerek=function(k,t){var y=o(k);return t==='fazla'?Math.max(20,R0(120-y)):Math.max(20,R0(90-y/2));};
/* ekranda: Krallık › Diplomasi, savaşılan devletin altında */
function serit(k){var Y=defter(k);if(!Y)return '';var c=function(ad,v,iyi){v=R0(v);return '<div class="sk"><span>'+ad+'</span><span class="bar"><i style="width:'+v+'%;background:'+(v>=75?(iyi?'#6fd18a':'#b3261e'):v>=40?'#d4a84b':iyi?'#8a7a5a':'#6fd18a')+'"></i></span><b>'+v+'</b></div>';};
  var B=Y.b,O=Y.o,s=[];s.push(O>=100?'Onlar tükendi: haraca bile razılar.':O>=75?'Onlar bezgin: yeni kuşatma açamıyorlar.':O>=60?'Onlar yorgun: ateşkesi hemen kabul ederler.':O>=40?'Onlar yoruluyor: barış elçisi yollayabilirler.':'Onlar hâlâ diri.');
  s.push(Y.son?'<b>Divan '+Math.max(0,Y.son-S.gun)+' gün sonra savaşı kendi bitirecek.</b>':B>=75?'Halkın bezgin: huzur haftada −2, moral −2.':B>=50?'Halkın yorgun: huzur haftada −1.':'Halkın dayanıyor.');
  return '<div class="yr99"><h5>😮‍💨 Savaş yorgunluğu</h5>'+c('Halkın',B)+c('Onlar',O,1)+'<p class="note">'+s.join(' ')+(Y.n[0]?' Son: '+es(Y.n[0].m)+' ('+(Y.n[0].y==='b'?'halkın':'onlar')+' +'+Y.n[0].p+').':'')+'</p></div>';}
/* Krallık ana sayfasındaki acil işler */
function acil(){return savaslar().filter(function(k){var Y=S.diplo[k].yr;return Y&&Y.son;}).map(function(k){return {k:k,g:Math.max(0,S.diplo[k].yr.son-S.gun)};});}
window.__yr99={defter:defter,ekle:ekle_,o:o,b:b,gun:gun,teklif:teklif,gerek:gerek,serit:serit,acil:acil,bezgin:function(k){return o(k)>=75;},kO:kO,kB:kB,DIVAN:DIVAN};
if(!DOM)return;
var st=document.createElement('style');st.textContent='.yr99{margin:4px 0 8px}.yr99 h5{margin:4px 0;font-size:15px}.yr99 .note{margin:4px 0 0}#app .win:has(.yr99)>.kr196{display:none!important}';document.head.appendChild(st);
})();
