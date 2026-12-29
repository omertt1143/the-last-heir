/* ATEŞ (window.__at99; sözler oyun_99_soz_ates*.js): naz biter, kadın açıkça ister, evlenmek ister (Ömer, 29 Aralık). Yeni pencere yoktur: mektupta hikâyesinin ardından gelen bir mektup, yüz yüze sohbetin başında bir bölümdür.
   · Basamaklar: ısınma (mektupta flörtleşmiş, gönül 45–69: isin) → ara ateş (gönül 65, hikâyesi sürse de: ara) → kendi ateşi (hikâyesi bitmiş, gönül 70: m mektupta, y yüz yüze) → sonrası (her görüşmede y, mektuplarında m satırı).
   · Üslup: lord kızı saray, dul dul, ötekiler sokak. Kadının kendi sözü (ATES_KISA) her zaman grubun sözünden önce gelir.
   · Kırgın kadın (mektupta kırılmış t.kr, hikâyesinde kst, küs) bu basamakların hiçbirine çıkmaz; yüz yüze soğuk karşılar (kus). Özür kırgınlığı kaldırır (t.yb).
   · "Geliyorum, isteyeceğim" cevabı oyun_99_ask'ın sözüdür: 40 günlük istemeye git görevi.
   Kayıt: t.gor['ates.ad'] mektup okundu · t.ay yüz yüze söylendi · t.aa ara basamak · t.ks son soğuk karşılama · S.yz54.ag kullanılmış ortak sözler */
(function(){
'use strict';
if(typeof window==='undefined'||window.__at99||!window.__fl54||!window.__ht78||!window.__ak99||!window.__dt99||!window.ATES_SOY)return;
var F=window.__fl54,H=window.__ht78,A=window.__ak99,D=window.__dt99,M5=window.__mf165,SOY=window.ATES_SOY,HUY=window.ATES_HUY,ESKI={edirne:'edirne_s',nurnberg:'nurnberg_s',istanbul:'istanbul_l'};
var DOM=typeof document!=='undefined'&&!!document.body;
var K={};(function(){var k=null;String(window.ATES_KISA||'').split('\n').forEach(function(r){r=r.trim();if(!r)return;var c=r[0],v=r.slice(1).trim();
 if(c==='@'){if(K[v]&&window.console)console.error('ateş iki kez',v);k=K[v]={m:[],mo:[],y:'',yo:[]};}
 else if(!k)return;else if(c==='m')k.m=v.split(' // ');else if(c==='y')k.y=v;
 else if(c==='-'||c==='+'){var o=v.split('|').map(function(x){return x.trim();});(c==='-'?k.mo:k.yo).push([o[0],+o[1]||0,o[2]||'',o[3]==='i'?1:0]);}
 else if(window.console)console.error('ateş satırı',r);});})();
var ad=function(w){var a=!w||w.sv?null:D.kimin(w);return a?ESKI[a]||a:null;},soy=function(w){return SOY[w.k.tur==='lord'?'saray':w.k.tur==='dul'?'dul':'sokak'];},huy=function(w){var h=M5.mzKey(w.k);return HUY[h]?h:'sicak';};
var gon=function(w){return w.k.gonul||0;},T=function(w){return F.T(w.key);};
/* her ortak söz bütün oyunda bir kez */
var gl=function(){var y=F.Y();return y.ag=y.ag||{};};
function bos(L,n){var g=gl();for(var i=0;i<L.length;i++)if(!g[n+i])return i;return -1;}
function al(L,n){var i=bos(L,n);if(i<0)return '';gl()[n+i]=1;return L[i];}
/* kadın tarafı: evli, eş, başkasına verilmiş ve kocası kayıp olan dışarıda */
var olur=function(w){return !!(w&&!w.sv&&!w.es&&w.k&&S&&S.cins!=='kadin'&&A.uygun(w)&&!D.bagli(w));};
function kirgin(w){if(!w||w.sv||!w.k)return false;var t=T(w),b=t.bay||{};return (t.kr||0)>0||D.sus(w)||!!(b.kst&&!b.bar&&!t.yb);}
var okundu=function(w){var a=ad(w);return !!(a&&T(w).gor['ates.'+a]);},yandi=function(w){return okundu(w)||!!T(w).ay;};
var hazir=function(w){return olur(w)&&gon(w)>=70&&!kirgin(w)&&D.biten(w)>0;};
var mektupVar=function(w){var a=ad(w);return !!(a&&K[a]&&!okundu(w)&&hazir(w)&&S.gun-D.biten(w)>=6);};
var yuzVar=function(w){var a=ad(w);return !!(a&&K[a]&&!T(w).ay&&hazir(w));};
/* görücü (oyun_99_ask) onun ateşinin önüne geçmesin; en çok 40 gün beklenir */
function once(w){if(!mektupVar(w)&&!yuzVar(w))return false;var t=T(w);if(t.as==null)t.as=S.gun;return S.gun-t.as<40;}
/* oyuncu "isteyeceğim" dedi */
function soz(w){var a=A.A(w);if(a.is)return '';a.sr=a.sr||['gorucu','kac'];a.i=a.i||0;A.D().ak=w.key;return A.sec(w,'iste');}
var bil=function(m){if(m&&DOM&&window.__sy79)window.__sy79.bil(m);};

/* ---- mektup ---- */
{var _s=D.sira;D.sira=function(w,durum){var x=_s.apply(this,arguments);if(x!==undefined||durum||!mektupVar(w))return x;return F.coz().hepsi['ates.'+ad(w)]||undefined;};
 var _e=D.ekle;D.ekle=function(h){_e.apply(this,arguments);if(S&&S.cins==='kadin')return;Object.keys(K).forEach(function(a){h['ates.'+a]={id:'ates.'+a,g:'ates',min:0,ad:'ates',et:['m'],n:[{h:[],o:K[a].mo.map(function(o){return {t:o[0],p:o[1],k:o[2],b:null,bl:'ates'+(o[3]?'!':'')};})}]};});};
 var _k=D.kagit;D.kagit=function(w,q){var m=/^ates\.(\w+)$/.exec(q.sid||'');if(!m)return _k.apply(this,arguments);if(!K[m[1]])return null;var P=q.tepki?[q.tepki]:[];if(T(w).ay){var x=al(soy(w).kop,'kop'+w.k.tur);if(x)P.push(x);}return {p:P.concat(K[m[1]].m),im:w.ad};};
 var _c=D.cevap;D.cevap=function(w,o){if(!o||!/^ates/.test(o.bl||''))return _c.apply(this,arguments);if(o.bl==='ates!')bil(soz(w));};
 var _dv=D.devam;D.devam=function(w){return _dv.apply(this,arguments)||mektupVar(w);};}
/* ateşten sonra olağan mektuplarına iki mektupta bir açık bir satır girer; kırgınken girmez */
{var _mk=H.mektup;H.mektup=function(w,q,M){M=_mk.apply(this,arguments);try{if(!q.ak&&!q.yak&&olur(w)&&yandi(w)&&!kirgin(w)){var t=T(w);t.am=(t.am||0)+1;if(t.am%2){var x=al(soy(w).m,'m'+w.k.tur);if(x)M.p.splice(Math.max(1,M.p.length-1),0,x);}}}catch(e){if(window.console)console.error('at99m',e);}return M;};}

/* ---- yüz yüze ---- */
var OZ=[['Seni kırdım. Haksızdım.',4],['(Yanına otur, bir şey deme.)',2],['Bunu biraz büyüttün.',-4]];
{var _ac=A.acilis;A.acilis=function(w){if(w.sv||!olur(w))return _ac.apply(this,arguments);if(kirgin(w))return '';if(yandi(w)){var x=al(soy(w).y,'y'+w.k.tur);if(x)return x;}
  if(gon(w)>=45&&gon(w)<70&&((T(w).bay||{}).f||T(w).nz)){var z=al(HUY[huy(w)].isin,'isin'+huy(w));if(z)return z;}return _ac.apply(this,arguments);};
 var _y=D.yuz;D.yuz=function(w){var s=D.sus(w),r=_y.apply(this,arguments);if(s&&!D.sus(w)){var t=T(w);t.yb=1;t.kr=0;}return r;};
 var _bb=H.basBolum;H.basBolum=function(w){var r=_bb.apply(this,arguments);if(r||w.sv||!olur(w))return r;var t=T(w),i,L;
  if(kirgin(w)){if(D.sus(w)||t.ks!=null&&S.gun-t.ks<6)return r;L=HUY[huy(w)].kus;i=bos(L,'kus'+huy(w));if(i<0)return r;gl()['kus'+huy(w)+i]=1;t.ks=S.gun;return 'ht|kus|'+i;}
  if(yuzVar(w)){t.ay=S.gun;return 'ht|at';}
  if(!t.aa&&!yandi(w)&&gon(w)>=65){L=soy(w).ara;i=bos(L,'ara'+w.k.tur);if(i<0)return r;gl()['ara'+w.k.tur+i]=1;t.aa=S.gun;return 'ht|ara|'+i;}
  return r;};
 var _bl=H.bolum;H.bolum=function(id,w){var p=String(id).split('|'),z;
  if(p[1]==='at'){z=K[ad(w)];return z?{h:[[0,z.y]],o:z.yo.map(function(o){return {t:o[0],p:o[1],k:o[2],ht:'at'+(o[3]?'!':'')};})}:null;}
  if(p[1]==='ara'){z=soy(w).ara[+p[2]];return z?{h:[[0,z[0]]],o:z.slice(1).map(function(o){return {t:o[0],p:o[1],k:o[2],ht:'at'};})}:null;}
  if(p[1]==='kus'){z=HUY[huy(w)].kus[+p[2]];return z?{h:[[0,z[0]]],o:OZ.map(function(o,i){return {t:o[0],p:o[1],k:z[i+1],ht:'at'+(i?'':'*')};})}:null;}
  return _bl.apply(this,arguments);};
 var _yp=H.yap;H.yap=function(o,w){if(!/^at[!*]?$/.test(String(o.ht)))return _yp.apply(this,arguments);if(o.ht==='at!')bil(soz(w));if(o.ht==='at*'){var t=T(w);t.kr=0;t.yb=1;}};}
window.__at99={K:K,ad:ad,soy:soy,kirgin:kirgin,yandi:yandi,mektupVar:mektupVar,yuzVar:yuzVar,once:once,soz:soz,olur:olur};
})();
