/* LORDUN SALONU (Ömer, 25 Aralık): window.__sl79, durum S.sl79, metinler oyun_79_soz_salon.js (SAL)
   · Salonda üç düğme vardır: Konuş, Kişiler, ibadethane. Hediye, hizmet, geçiş izni, hayır işi, uzun sohbet… hepsi "Konuş" içindeki seçeneklerdir; lord kendi ağzıyla kabul eder ya da reddeder.
   · Eski bölümlerdeki gerçek düğmeler kaybolmaz: topla(bölüm) onları okur, seçilince o düğmenin kendisi basılır (gercek).
   · Lordun hanımı Kişiler'dedir, sohbette adı geçmez. Tek hanım vardır: ask9.sv['l:'+şehir]; sofradaki eş (sir135) ile adı, yaşı eşitlenir (hanim()).
     Tanışma: ilişki 15 olunca lordun sofrası ya da SAL.yol'daki yollardan biri (salondan çıkınca, handa, pazarda, arenada… haberi önce kart olarak gelir). Hangi şehre hangi yolun düştüğü her hayatta başkadır, aynı yol iki kez çıkmaz.
   · Gizli buluşmada zar yok: devriyeden saklanma oyunu (kc_dev). Sahneler bir kez görülür. Romantizm öpücüğe kadar, resit() şart. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__sl79||!window.SAL||!window.__ol161)return;
var NODE=typeof process!=='undefined'&&process.versions&&process.versions.node,DOM=!NODE&&typeof document!=='undefined'&&!!document.body;
var L=window.SAL,O=window.__ol161,X=window.__as9;
var hs=function(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>15;h=Math.imul(h,2246822519);return (h^h>>>13)>>>0;},cl=function(v,a,b){return Math.max(a,Math.min(b,v));};
var D=function(){var d=S.sl79=S.sl79||{t:Math.floor(Math.random()*1e9),ad:S.ad};if(d.ad!==S.ad){d.ad=S.ad;d.t=Math.floor(Math.random()*1e9);d.c={};d.yol={};d.sf={};d.bl={};}d.c=d.c||{};d.yol=d.yol||{};d.sf=d.sf||{};d.bl=d.bl||{};d.sg=d.sg||{};return d;};
var il=function(c){return Math.round((S.lordIliski||{})[c||S.sehir]||0);},iliEkle=function(c,n){var K=S.lordIliski=S.lordIliski||{},o=K[c]||0;K[c]=cl(o+n,-100,100);return Math.round(K[c]-o);};
var gir=function(c){return nam()>=1||S.kabulIzin&&S.kabulIzin[c]===S.gun||!!(window.__sy79&&!ogr()&&window.__sy79.kabul(c));};
var ogr=function(){return !!(S.rp229z&&!S.rp229serbest);},erk=function(){return S.cins!=='kadin';},yetiskin=function(){return typeof resit!=='function'||resit();};
var kul=function(c){try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}},ek=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}};
var lordu=function(c){return (CITY_EK[c]||{}).lord||'';};
var yab=function(c){try{return sahipOf(c)==='oyuncu';}catch(e){return false;}};
var ruler=function(c){try{return window.__t152.rulerOf(c)||null;}catch(e){return null;}};

/* ================= HANIM ================= */
/* bu şehirde hanımla gönül işi olur mu (Hürrem Sultan'a olmaz) */
function var_(c){if(!X||!erk()||!yetiskin()||yab(c)||!lordu(c))return false;try{var E=window.__y152.esler(c);if(E[0]&&E[0].ozel)return false;}catch(e){}return !(X.A9().sv['l:'+c]||{}).kes;}
function hanim(c){var A=X.A9(),k='l:'+c,s=A.sv[k],w=window.__sir135.es(c);if(!w)return null;
  if(!s){var E=CITY_EK[c],hy=window.__dt99&&__dt99.YER[c+'_h'];if(hy&&+hy.yas>w.yas)w.yas=+hy.yas;/* hikâyesi olan hanım, hikâyesinin yaşından genç olmaz */s=A.sv[k]={key:k,id:'as'+(Object.keys(A.sv).length+1)+k.length,ad:w.ad,c:c,tur:'lord',kral:null,kim:ek(E.lord,'in')+' hanımı',yas:Math.max(19,w.yas),kul:kul(c),gonul:0,risk:0,tanis:false,son:-99,hamile:null,mek:0,buluste:0,yakali:false};}
  if(!s.b79){s.b79=1;if(s.tanis)w.ad=s.ad;else s.ad=w.ad;if(w.asama>0&&!s.tanis){s.tanis=true;s.gonul=Math.max(s.gonul,Math.round(w.gonul));s.risk=Math.max(s.risk,Math.round(w.sup/2));}else if(s.tanis&&!w.asama){w.asama=1;w.gonul=Math.max(8,s.gonul);w.son=S.gun;}}
  return s;}
function gon(s,n){var o=s.gonul;s.gonul=cl(o+n,0,100);return Math.round(s.gonul-o);}
function tanis(c,n){var s=hanim(c);if(!s)return null;var w=window.__sir135.es(c);if(!s.tanis){s.tanis=true;gunlukYaz('🌹 '+s.ad+' ile tanıştın: '+s.kim+', '+CITIES[c].ad+'.');}w.asama=Math.max(1,w.asama);w.son=S.gun;gon(s,n);w.gonul=Math.max(w.gonul,s.gonul);return s;}
var pH=function(s,r){return {tip:'kiz',kul:s.kul||'osm',yas:s.yas,seed:s.id+s.ad,ruh:r||'notr'};};
var V=function(x,c){var s=X&&erk()&&hanim(c);return String(x||'').replace(/\{ad\}/g,s?s.ad:'').replace(/\{lord\}/g,lordu(c)).replace(/\{ben\}/g,S.ad||'yolcu').replace(/\{sehir\}/g,CITIES[c].ad);};
/* saray hanımları listesindeki baş hanım da aynı kişidir */
if(window.__y152&&window.__y152.esler&&window.__y152.adla)window.__y152.adla(function(c){return var_(c)?hanim(c).ad:null;});

/* ---- tanışma yolları: haber kartı ve sahneler oyun_15/67 düzenindedir ---- */
var HH={anlat:'',soz:''};
Object.keys(L.yol).forEach(function(k){var Y=L.yol[k],dug=function(n,c){var x=Y.d[n],bitis=typeof x[2]==='number',h=x[3]==='h',s=hanim(c),r={anlat:V(x[0],c),soz:V(x[1],c)};
    if(h){r.ad=n==='bas'?'Bir hanım':s.ad;r.kim=n==='bas'?V(Y.kim,c):s.kim;r.p=pH(s,bitis&&x[2]>=10?'mutlu':'notr');}
    else{r.ad=Y.konusan==='mektup'?'İmzasız kâğıt':Y.konusan==='h'?'Bir hanım':Y.konusan;r.kim=n==='bas'?V(Y.kim,c).replace(/^.* Hanım’ın /,''):V(Y.kim,c);r.p=Y.konusan==='mektup'?{hay:'mektup'}:{tip:Y.tip==='yasli'?'dul':Y.tip||'delikanli',yas:Y.tip==='yasli'?70:Y.tip==='tuccar'?50:20,kul:kul(c),seed:'hy'+k+c,ruh:'notr'};}
    if(bitis){tanis(c,x[2]);D().sg[c]=S.gun;r.chg=[['🌹 '+s.ad+' ile tanıştın · gönül '+Math.round(s.gonul),true],['👥 Onu lordun salonunda, Kişiler’de bulursun',true]];}else r.sec=x[2].map(function(z){return [z[0],z[1]];});return r;};
  O.OLAY.push({id:'hn_'+k,yer:[],w:0,sart:function(){return false;},yuru:Y.yuru,yurYer:{cik:'lord',tuccar:'pazar',m_ibadet:'pazar'}[Y.yer],kur:function(){var c=S.sehir,r=dug('bas',c);r.v={c:c};if(Y.fon)r.fon=Y.fon;else if(Y.yer==='cik')r.yer68='lord';return r;},
   sec:function(a,o){var c=o.v&&o.v.c||S.sehir,r=dug(a,c);return r.sec?{devam:r}:r;}});});
/* şehre düşen yol: ilk salon ziyaretinde bir kez seçilir; dörtte birinde hiç yoktur (orada yalnız sofra) */
function ziyaret(c){var d=D();if(d.c[c]||!var_(c)||hanim(c).tanis)return;var K=Object.keys(L.yol).filter(function(k){return !Object.keys(d.c).some(function(x){return d.c[x].y===k;});}),ilk=!Object.keys(d.c).length;
  if(!ilk&&(!K.length||hs(c+d.t)%100<25)){d.c[c]={y:null};return;}
  if(ilk)K=K.filter(function(k){return L.yol[k].yer==='cik';});K.sort(function(a,b){return hs(a+d.t)-hs(b+d.t);});d.c[c]={y:K[0],g:S.gun+(ilk?0:1+hs(d.t+c)%6)};}
var bos=function(){return S&&S.ekran==='oyun'&&S.mod==='sehir'&&!ogr()&&!['aktif','konusma','sohbet','duello','savas','hikayeKart','huzur','tanis','hanciKonus','dugun','ruya','parsomen','olay161','ogretici','olum','yerOlay','mola','enc','dv67','kusatma','aw','son'].some(function(k){return S[k];})&&!(window.__sb63&&__sb63.acik())&&!AC;};
function yolTetik(onc,pn){var c=S.sehir,d=D(),z=d.c[c];if(!z||!z.y||S.gun<z.g||S.gun<(d.ara||0)||window.__yt78&&!window.__yt78.izin(8)||!bos()||!var_(c)||hanim(c).tanis)return false;var Y=L.yol[z.y];if(nam()<1||(Y.yer==='cik'?!(onc==='lord'&&!pn):Y.yer!==pn))return false;
  z.g=S.gun+3;d.ara=S.gun+2;var E=O.OLAY.find(function(e){return e.id==='hn_'+z.y;});O.cagir(E,false,{davet:Y.davet});return true;}
var son1=null;
if(DOM){var _r=render;render=function(){var o=son1,pn=S&&S.ekran==='oyun'&&S.mod==='sehir'?(S.panel||null)+'|'+S.sehir:null,x;
  if(pn!==o&&pn){son1=pn;if(S.panel==='lord'&&!ogr()&&gir(S.sehir))try{ziyaret(S.sehir);}catch(e){console.error('sl79z',e);}}else if(!pn)son1=null;
  x=_r.apply(this,arguments);
  try{if(pn&&pn!==o&&yolTetik(o&&o.split('|')[1]===S.sehir?o.split('|')[0]:'',S.panel||null)){kaydet();return _r.apply(this,arguments);}}catch(e){console.error('sl79',e);}
  return x;};}

/* ================= KONUŞMA EKRANI ================= */
var AC=null,el=null,bic=0;
function bicim(){if(bic)return;var a=[].find.call(document.querySelectorAll('style'),function(x){return x.textContent.indexOf('#fl54[hidden]')>=0;});if(!a)return;bic=1;var st=document.createElement('style');st.textContent=a.textContent.replace(/#fl54/g,'#sl79')+'#sl79 header .fy{width:58px;height:68px}#sl79 footer.ik{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}#sl79 footer.ik .tam{grid-column:1/3}#sl79 footer .op{min-height:46px;margin:0}#sl79 .op small{display:block;font-size:13px;opacity:.75;font-style:normal;line-height:1.25}#sl79 .op:disabled{opacity:.5}#sl79 footer.ik .op{padding:7px 10px;text-align:center;font-size:16px}';document.head.appendChild(st);}
if(DOM){el=document.createElement('div');el.id='sl79';el.className='yy';el.hidden=true;document.body.appendChild(el);
 el.addEventListener('click',function(ev){ev.stopPropagation();var b=ev.target.closest('[data-f]');if(!AC||!b||b.disabled)return;if(b.dataset.f==='kapat')return AC.cik?AC.cik():kapat();var o=AC.op[+b.dataset.i];if(!o||o.d)return;try{if(window.ses)0;}catch(e){}o.f();if(AC)ciz();kaydet();},true);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&AC)kapat();});
 var _r2=render;render=function(){if(AC&&(!S||S.ekran!=='oyun')){AC=null;el.hidden=true;}return _r2.apply(this,arguments);};}
function kapat(){AC=null;if(el){el.hidden=true;el.innerHTML='';}kaydet();render();}
var o_=function(m){if(AC.log.length)AC.log=AC.log.slice(-4);AC.log.push([0,m]);},ben=function(m){AC.log.push([1,m]);},an=function(m){AC.log.push([2,m]);};
function ciz(){if(!AC||!el||AC.dm)return;/* dm: dama açık */bicim();var w=AC,y=portre(Object.assign({},w.p,{uid:'sl'}));el.hidden=false;
  el.innerHTML='<header><button data-f="kapat" class="ge" aria-label="Geri">‹</button><div><b>'+esc(w.ad)+'</b><small>'+esc(w.un)+'</small></div>'+(w.sag?'<strong>'+w.sag()+'</strong>':'')+'</header>'+window.__fon68.html(w.fon?{fon:w.fon}:{yer68:w.yer||'lord'})+'<div class="boy68">'+window.__boy68.tam(y,w.ev)+'</div><main>'+window.__boy68.son(w.log).slice(-4).map(function(x){return x[0]===2?'<p class="an">'+esc(x[1])+'</p>':'<div class="b '+(x[0]?'sen':'o')+'"><p>'+esc(x[1])+'</p></div>';}).join('')+'</main><footer class="'+(w.ik?'ik':'')+'">'+w.op.map(function(o,i){return '<button data-f="op" data-i="'+i+'" data-w="'+(o.w||'')+'" class="'+(o.go?'go':'op')+(o.tam?' tam':'')+'" '+(o.d?'disabled':'')+'>'+esc(o.t)+(o.n?'<small>'+esc(o.n)+'</small>':'')+'</button>';}).join('')+'</footer>';
  el.style.setProperty('--fr','#c9a24a');}

/* ---- salonun eski bölümlerindeki gerçek düğmeler ---- */
function topla(k){var a=UI.lordSek,b=UI.m285.lord,d=document.createElement('div');try{UI.m285.lord='sec';UI.lordSek=k;d.innerHTML=panelIcerik('lord');}finally{UI.lordSek=a;UI.m285.lord=b;}return [].filter.call(d.querySelectorAll('.lordalt2 button'),function(x){return !x.closest('.kart79');});}
function metin(b){var s=b.querySelector('small'),n=s?s.textContent.trim():'';var t=b.cloneNode(true);if(t.querySelector('small'))t.querySelector('small').remove();return [t.textContent.trim(),n];}
function gercek(b){kapat();var x=b.cloneNode(true);x.style.display='none';x.dataset.sl79g='1';/* öğretici kilidi bu tıklamayı durdurmasın */(document.querySelector('#app .win')||document.getElementById('app')).appendChild(x);x.click();x.remove();}
var secB=function(b,ad,n){return {t:ad||metin(b)[0],n:n===undefined?metin(b)[1]:n,d:b.disabled,f:function(){gercek(b);}};};

/* ================= LORDLA KONUŞMA ================= */
var HK={'':'',um:'ım',un:'ın',u:'ı',dan:'dan'};
function agiz(c){var ls=window.__ld99&&window.__ld99.ses(c);if(ls)return L.lord[ls];/* hikâyesi olan bey hep kendi ağzıyla konuşur */var R=ruler(c),k=(S.sb63&&S.sb63.k||{})['l:'+(R?R.id:c)];if(k&&k.hal)return L.lord[k.hal];var H=R?['sert','hesap','bilge']:['sert','hesap','bilge','sen'];return L.lord[H[hs(c+lordu(c))%H.length]];}
var L_=function(k){var c=AC.c,t=agiz(c)[k];return ruler(c)?t.replace(/([Ll])ord(um|un|u|dan)?(?![a-zçğıöşü])/g,function(m,l,e){return (l==='L'?'Hükümdar':'hükümdar')+HK[e||''];}):t;};
var Y79=function(){return window.__sy79;},LW=function(){return window.__sb63.kim('lord',AC.c);};
/* siyaset, emir, emanet mektup, hükümdar konuları: kural oyun_79_saray'dadır (konu/sorCevap), sözler burada gösterilir */
function satir(L){(L||[]).forEach(function(x){AC.log.push([x[0],x[1]]);});var q=Y79().sor();AC.ik=0;if(q)AC.op=q.map(function(x,i){return {t:x[0],w:'sor',f:function(){satir(Y79().sorCevap(i));}};});else kok();}
function konus(k){satir(Y79().konu(LW(),k));}
function lordAc(kon){var c=S.sehir,E=CITY_EK[c];if(S.aktif||yab(c))return false;
  var izin=ogr()||!Y79()?gir(c):Y79().kabul(c);if(!izin&&!ogr()&&Y79()){Y79().katip(c);return true;}if(window.__gd71&&window.__gd71.kesti('l:'+c))return true;if(Y79())Y79().bitir();AC={c:c,log:[],op:[],ad:izin?E.lord:'Kapı kâtibi',un:(izin?E.unvan+' · ':'Lordun kapısında · ')+CITIES[c].ad,p:izin?{tip:'lord',kul:kul(c),seed:c+'lord',ruh:il(c)>=30?'mutlu':'notr'}:{tip:'tuccar',yas:45,kul:kul(c),seed:'ktp'+c,ruh:'notr',res:{d:'efe04',b:'baj01'}},sag:izin?function(){return '🤝 '+il(c);}:null};
  if(!izin){o_('Efendim, defterde adınız yok. Adı olmayanı içeri alamam. Tabii defteri başka türlü de tutabilirim.');kapi();}
  else{o_(L_(il(c)<15?'sel0':il(c)<40?'sel1':'sel2'));if(kon==='hizmet')hizmet(1);else if(kon==='armagan')armagan(1);else if(!duyum()&&!kitapSor())kok();}
  AC.cik=izin?veda:null;ciz();return true;}
/* senden duyduğu haber: söz arasında söyler, cevabın ilişkiyi değiştirir (oyun_99_dedi) */
function duyum(){var c=AC.c,x=!ogr()&&window.__dd99&&window.__dd99.soyle('l','l:'+c,c);if(!x)return false;o_(x.m);AC.ik=0;AC.op=x.c.map(function(y){return {t:y[0],w:'duyum',f:function(){var I=S.lordIliski=S.lordIliski||{};ben(y[0]);o_(y[2]);I[c]=Math.max(-100,Math.min(100,(I[c]||0)+y[1]));an('🤝 İlişki '+(y[1]>0?'+':'−')+Math.abs(y[1]));try{window.__gd71.yaz('l:'+c,y[1]>0?'Hakkında duyduklarını konuştunuz, sözünü beğendi.':'Hakkında duyduklarını konuştunuz, sözün hoşuna gitmedi.',y[1]);window.__gd71.G().sn['l:'+c]=Math.max(0,I[c]);}catch(e){}kok();}};});return true;}
/* lord kitaptan söz açar (oyun_99_kitap) */
function kitapSoz(q){o_(q.m);AC.ik=0;AC.op=q.c.map(function(y){return {t:y.t,n:y.n,w:'kitap',f:function(){ben(y.t.replace(/^✓ /,''));var r=y.f()||{};if(r.c)return kitapSoz(r);if(r.m)o_(r.m);if(r.an)an(r.an);kok();}};});return true;}
function kitapSor(){var q=!ogr()&&window.__kt99&&window.__kt99.lord(AC.c);return q?kitapSoz(q):false;}
function kapi(){AC.op=[{t:'(Avucuna bahşiş bırak.)',n:BAHSIS+' akçe · bugün içeri girersin',w:'bahsis',d:S.para<BAHSIS,f:function(){S.para-=BAHSIS;S.kabulIzin[AC.c]=S.gun;lordAc();}},{t:'Başka zaman gelirim.',f:kapat}];}
function geri(){return {t:'Başka bir şey konuşalım.',tam:1,f:function(){kok();}};}
var neden=function(k){return window.__lordEngel?window.__lordEngel(k):null;};
/* konuyu oyuncu açar (kural oyun_99_konu, sözler oyun_99_soz_konu) */
function konular(sus){var c=AC.c,K=window.__kn99;AC.ik=1;if(!sus)ben('İzninizle bir konu açmak isterim.');
  AC.op=K.liste(c).map(function(x){return {t:x[1],n:x[2],w:'kn_'+x[0],d:x[3],f:function(){if(x[0]==='hikaye')return dertAc();AC.log=[];an(x[1]+' · Nasıl açarsın?');AC.ik=0;AC.op=K.tonlar(x[0],c).map(function(y){return {t:y[2],n:y[1],w:'ton_'+y[0],f:function(){konuAc(x[0],y[0]);}};});AC.op.push({t:'Vazgeçtim, başka konu.',w:'vazgec',f:function(){AC.log=[];konular(1);}});}};});AC.op.push(geri());if(AC.op.length%2===0)AC.op[AC.op.length-1].tam=0;}
/* beyin kendi hikâyesi (oyun_99_lorddert): tur tur sürer */
function dertAc(q){var c=AC.bk||AC.c;q=q||window.__ld99.ac(c);if(!q)return;AC.log=(q.once||[]).concat(q.l);AC.ik=0;
  AC.op=q.o.map(function(o){return {t:o.t,n:o.n,d:o.d,w:'ldcvp',f:function dv(z){var w=AC;if(o.dama&&z===undefined&&window.__dama66){var yz='';try{yz=portre(Object.assign({},w.p,{uid:'dm'}));}catch(e){}w.dm=1;el.hidden=true;/* tahta bu ekranın altında kalmasın */window.__dama66.ac({ad:w.ad,zor:o.dama,yuz:yz,bitti:function(s){AC=w;w.dm=0;dv(s?1:0);ciz();kaydet();}});return;}var r=o.f(z);AC.log=r.l.slice();AC.p.ruh=r.p>=3?'mutlu':r.p<0?'kizgin':'notr';if(r.sur){AC.ik=0;AC.op=[{t:'(Dinle.)',w:'ldsur',go:1,f:function(){AC.p.ruh='notr';dertAc(r.sur());}}];return;}if(AC.bk){AC.ik=0;AC.op=[{t:AC.men?'Kolay gelsin.':'Yolun açık olsun.',go:1,w:'bitti',f:kapat}];if(AC.men)AC.op.unshift({t:'Başka bir şey konuşalım.',w:'men',f:AC.men});return;}AC.ik=1;AC.op=[{t:'Başka bir konu açayım',w:'konular',f:function(){AC.log=[];konular();}},geri()];AC.op[1].tam=0;}};});}
function konuAc(k,t){var c=AC.c,K=window.__kn99,q=K.ac(k,c,t);if(!q)return;AC.log=q.l.slice();AC.ik=0;AC.p.ruh=q.ruh||'notr';if(!q.o.length){AC.op=[{t:'(Yanından ayrıl.)',go:1,w:'kes',f:kapat}];return;}AC.op=q.o.map(function(o){return {t:o.t,n:o.is?'görev alırsın':'',w:'kncvp',f:function(){var r=o.f();AC.log=r.l.slice();AC.p.ruh=r.p>=3?'mutlu':r.p<0?'kizgin':'notr';AC.ik=1;AC.op=[{t:'Başka bir konu açayım',w:'konular',f:function(){AC.log=[];konular();}},geri()];AC.op[1].tam=0;}};});}
function kok(){var c=AC.c,H=topla('huzur'),kb=H.find(function(b){return b.dataset.a==='kabul';}),sb=!ogr()&&window.__sb63&&window.__sb63.durum('lord',c),R=ruler(c),hz=S.hizmet,op=[];AC.ik=1;
  op.push({t:'Şehrin hâlini konuşalım',n:kb&&kb.disabled?neden('konus')||'bu hafta konuştunuz':'ilişki, siyaset',w:'siyaset',d:!kb||kb.disabled,f:function(){if(ogr()||!Y79())gercek(kb);else konus('dert');}});
  if(!ogr()&&Y79()){var KN=Y79().konular(LW());if(KN.some(function(x){return x[0]==='mektup';}))op.unshift({t:'Size bir emanet getirdim',n:'mektubu ver',w:'mektup',go:1,tam:1,f:function(){konus('mektup');}});}
  if(!ogr())op.push({t:'Oturup dertleşelim',w:'uzun',n:sb?(sb.ac?'uzun sohbet':sb.m):'',d:!sb||!sb.ac,f:function(){var x=AC;AC=null;el.hidden=true;if(!window.__sb63.ac('lord',c,1)){AC=x;ciz();}}});
  if(!ogr()&&window.__kn99){if(sb&&!sb.ac&&/bitti/.test(sb.m||''))op.pop();op.push({t:'Bir konu açayım',n:'savaş, vergi, komşu, aile',w:'konular',f:function(){konular();}});}
  op.push({t:'Size bir armağanım var',n:'gönlünü kazan',w:'armagan',f:function(){armagan();}});
  op.push({t:hz&&hz.lord===c?'Hizmetim hakkında':'Hizmetinize girmek istiyorum',n:hz&&hz.lord===c?HIZMET[hz.tur].ad:'asker ol, toprak al',w:'hizmet',f:function(){hizmet();}});
  if(!ogr()){op.push({t:'Bir ricam var',n:'emir, geçiş izni, hayır işi',w:'rica',f:rica});if(R)op.push({t:'Size bir şey sorayım',n:'sefer, hatıra, fıkra',w:'sor79',f:sor});}
  if(!ogr()){var vd=document.createElement('div'),vs;try{vd.innerHTML=window.__vas143.html();}catch(e){}vs=[].slice.call(vd.querySelectorAll('[data-t="vs143"]'));if(vs.length)op.push({t:'Bana bağlanın',n:'vassalın olur, haraç ve asker verir',w:'vassal',tam:op.length%2===0,f:function(){vassal(vs);}});}
  op.push({t:'İzninizle',go:1,tam:1,f:veda});AC.op=op;}
/* vassallığa ikna (kural oyun_12 vs143): eski Saray bölümündeki düğmeler menü sadeleşince kaybolmuştu */
function vassal(vs){AC.ik=0;ben('Sancağımın altına girin. Şehriniz sizde kalsın.');o_({sert:'Büyük laf. Karşılığında ne koyuyorsun masaya?',hesap:'Rakamı duymadan cevap vermem.',bilge:'Söz ağırdır. Seninkinin yanında ne var?',sen:'Ben mi, sana mı? Anlat bakalım, neyin var?'}[Object.keys(L.lord).find(function(k){return L.lord[k]===agiz(AC.c);})]);
  var AD={soz:'Sözümden başka bir şeyim yok.',para:'Altın.',kale:'Bir kale.',kiz:'Kızımın eli.'};AC.op=['soz','para','kale','kiz'].map(function(k){return vs.find(function(b){return b.dataset.k===k;});}).filter(Boolean).map(function(b){return secB(b,AD[b.dataset.k]);});AC.op.push(geri());}
/* kalkarken: tanıdığı kişiyi sofrasına buyur eder */
function veda(){var c=AC.c;if(AC.son){kapat();return;}if(gir(c)&&il(c)>=15&&!ogr()&&var_(c)&&!D().sf['ilk_'+c]&&!(D().dvt||{})[c+S.gun]){(D().dvt={})[c+S.gun]=1;AC.log=[];AC.ik=0;AC.son=1;o_(L_('sofra'));AC.op=[{t:'(Sofrasına otur.)',f:function(){sofraAc(c);}},{t:'Bu akşam olmaz, bağışlayın.',f:kapat}];ciz();return;}kapat();}
function armagan(ilk){var c=AC.c,s=(S.lh203||{})[c],bek=s!=null&&S.gun-s<7;AC.ik=1;if(!ilk)ben('Size bir armağanım var.');
  if(bek){o_(L_('hE'));an((7-(S.gun-s))+' gün sonra yeniden armağan verebilirsin.');}
  var op=[[100,3,'h1','Küçük bir kese'],[300,7,'h2','Dolgun bir kese'],[1000,15,'h3','Ağır bir sandık']].map(function(x){return {t:x[3],n:x[0]+' akçe · ilişki +'+x[1],w:'hediye',d:bek||S.para<x[0],f:function(){S.para-=x[0];(S.lh203=S.lh203||{})[c]=S.gun;var n=iliEkle(c,x[1]);kazan('hitabet',2);gunlukYaz('🎁 '+lordu(c)+' için '+x[0]+' akçelik armağan verdin.');AC.p.ruh='mutlu';ben('('+x[3]+' uzattın.)');o_(L_(x[2]));an('🤝 İlişki +'+n+' · 💰 −'+x[0]);kok();}};});
  topla('hediye').filter(function(b){return !b.disabled&&b.dataset.t!=='b155'&&b.dataset.k!=='ferman';}).slice(0,3).forEach(function(b){var m=metin(b);op.push(secB(b,m[0].replace(/ (hediye et|sun)\b.*/,'').replace(/^🎁 /,''),m[1].split('.')[0]));});
  op.push(geri());AC.op=op;}
var sart=function(k){var N=HIZMET[k],c=AC.c,a=nam()<N.nam?['Nam: '+NAM[N.nam].ad+' gerek, sende '+NAM[nam()].ad]:[];if(il(c)<N.iliski)a.push('İlişki: '+N.iliski+' gerek, sende '+il(c));return a.join(' · ');};
function hizmet(ilk){var c=AC.c,H=S.hizmet;AC.ik=0;var op=[];
  if(H&&H.lord!==c){if(!ilk)ben('Hizmetinize girmek istiyorum.');o_(L_('hizB'));op.push({t:'O zaman oradaki sözümü bitiriyorum.',n:lordu(H.lord)+' ile ilişkin '+(H.tur==='parali'?5:25)+' düşer',f:function(){hizmetBirak();ben('Oradaki sözümü bitiriyorum.');an('Artık kimsenin hizmetinde değilsin.');AC.log=AC.log.slice(-2);hizmet(1);}});}
  else if(!H){if(!ilk)ben('Hizmetinize girmek istiyorum.');op.push({t:'Kılıcımı kiralamaya geldim.',n:'paralı asker · harç '+PARALI_HARC+' akçe · günlük ücret',w:'parali',f:function(){iste('parali');}},{t:'Yemin edip toprağınızı korumak istiyorum.',n:'tımar · bir köy, haftalık gelir · ilişki '+HIZMET.timar.iliski+' ister',f:function(){iste('timar');}});}
  else{var s=H.tur==='parali'?'timar':H.tur==='timar'?'zeamet':null;an(HIZMET[H.tur].ad+(H.koy?' · '+H.koy+' köyü':'')+' · '+(S.gun-H.bas)+' gündür hizmettesin');if(s)op.push({t:s==='timar'?'Yemin etmeye hazırım. Bir köy isterim.':'Toprağım bana dar geliyor.',n:s==='timar'?'tımar · haftalık gelir':'zeamet · daha büyük gelir, daha büyük ordu',f:function(){iste(s);}});
    op.push({t:'Hizmetinizden ayrılmak istiyorum.',n:'ilişki '+(H.tur==='parali'?'5':'25')+' düşer'+(H.koy?', köyün gider':''),f:function(){ben('Hizmetinizden ayrılmak istiyorum.');o_('Bunu iyi düşündün mü?');AC.op=[{t:'Düşündüm. Ayrılıyorum.',f:function(){var t=H.tur;hizmetBirak();o_(L_(t==='parali'?'ayr':'ayrT'));an('Artık kimsenin hizmetinde değilsin.');kok();}},{t:'Hayır, kalıyorum.',f:function(){kok();}}];}});}
  op.push(geri());AC.op=op;}
function iste(k){var c=AC.c,N=HIZMET[k],n=nam()>=N.nam,i=il(c)>=N.iliski,p=k!=='parali'||S.para>=PARALI_HARC,q={parali:'hiz',timar:'tim',zeamet:'zea'}[k];
  ben({parali:'Kılıcımı kiralamaya geldim.',timar:'Yemin etmeye hazırım.',zeamet:'Toprağım bana dar geliyor.'}[k]);
  if(n&&i&&p){var m=hizmetAl(k);AC.p.ruh='mutlu';o_(L_(q+'K'));an('⚔ '+N.ad+' oldun'+(S.hizmet&&S.hizmet.koy?' · '+S.hizmet.koy+' köyü senin':' · her gün ücretin ödenir'));gunlukYaz(m);kok();return;}
  AC.p.ruh='notr';o_(L_(q+(!n?'N':!i?'I':'P')));an(!n||!i?sart(k):PARALI_HARC+' akçe gerek, sende '+Math.floor(S.para));
  var op=[],d=D(),sg=d.ikna=d.ikna||{};
  /* yalnız ilişki biraz eksikse, sözü güçlü olan ikna eder: beceri belirler, zar yok */
  if(!(k==='timar'&&ruler(c))/* büyük hükümdarın ilişki 40 şartı sözle geçilmez, öteki beylerinki geçilir */&&n&&!i&&N.iliski-il(c)<=10&&!(sg[c]>S.gun)){var h=(S.beceri||{}).hitabet||0,ok=h>=120;op.push({t:'Beni tanımıyorsunuz, ama sözümü tartın.',n:'hitabet 120 ister, sende '+Math.floor(h),f:function(){sg[c]=S.gun+15;ben('Beni tanımıyorsunuz, ama sözümü tartın.');if(ok){var o=S.lordIliski[c];S.lordIliski[c]=N.iliski;var m=hizmetAl(k);S.lordIliski[c]=o;gunlukYaz(m);kazan('hitabet',5);AC.p.ruh='mutlu';o_(L_('sozK'));an('⚜ '+N.ad+' oldun · '+S.hizmet.koy+' köyü senin');}else{kazan('hitabet',2);o_(L_('sozR'));an('15 gün sonra yeniden deneyebilirsin.');}kok();}});}
  op.push(geri());AC.op=op;AC.ik=0;}
function rica(){var c=AC.c,H=topla('huzur'),op=[],g=function(f){return H.find(f);};AC.ik=1;ben('Bir ricam var.');o_({sert:'Söyle.',hesap:'Bakalım bana kaça patlayacak.',bilge:'Söyle, utanma.',sen:'Rica mı? Korkuttun beni, söyle.'}[Object.keys(L.lord).find(function(k){return L.lord[k]===agiz(c);})]);
  try{var k=sahipOf(c),bitis=((S.gm234||{}).izin||{})[k]||0,f=window.__gm234f.bedel(c);if(!window.__gm234f.benim(k))op.push(bitis>S.gun?{t:'Geçiş iznim',n:(bitis-S.gun)+' gün daha geçerli',d:1,f:function(){}}:{t:'Geçiş izni isterim',n:f+' akçe · 90 gün gümrüksüz',f:function(){ben('Topraklarınızdan gümrüksüz geçmek isterim.');if(il(c)<10){o_(L_('iI'));an('İlişki 10 gerek, sende '+il(c));}else if(S.para<f){o_(L_('iP'));an(f+' akçe gerek');}else{window.__gm234f.izinAl(c);o_(L_('iK'));an('📜 90 gün gümrük yok · 💰 −'+f);}kok();}});}catch(e){}
  if(Y79()&&Y79().konular(LW()).some(function(x){return x[0]==='emir';}))op.unshift({t:'Bir emriniz var mı?',n:'küçük bir görev',w:'emir',f:function(){konus('emir');}});
  var b=g(function(x){return x.dataset.a==='hayir';});if(b)op.push(secB(b,'Halk için hayır yaptırayım',(400*(nam()+1)*(nam()+1))+' akçe · nam, ilişki'));
  {var A9=window.__ar99;if(A9&&A9.dunya()>=15&&sahipOf(c)!=='oyuncu'){var fd=A9.silB(),se=A9.silE();op.push({t:'Adımı defterden sildirin',n:se||fd+' akçe · dünya aranması −25',d:!!se,f:function(){ben('Adım çok yerde yazılı. Defterden silinsin isterim.');var sz=function(o){o_(o[Object.keys(L.lord).find(function(k){return L.lord[k]===agiz(c);})]||o.sert);};if(il(c)<10){sz({sert:'Seni tanımıyorum ki temize çıkarayım.',hesap:'Tanımadığım adamın borcunu silmem.',bilge:'Önce kendini tanıt, sonra adını konuşuruz.',sen:'Daha adını yeni duydum, onu da defterden.'});an('İlişki 10 gerek, sende '+il(c));}else{var s=A9.sil();if(s){sz({sert:'Sayfayı yırttım. Yenisini yazdırma bana.',hesap:'Mürekkep pahalıdır, silmek daha pahalı. Ödeştik.',bilge:'Defter unutur, insanlar geç unutur. Bir süre uslu dur.',sen:'Kâtibin üstüne mürekkep döktüm, tam senin sayfana. Ne talihsizlik!'});an('🌍 Dünya aranması −'+s[0]+' · 💰 −'+s[1]);}}kok();}});}}
  op.push(geri());AC.op=op;}
function sor(){var AD={gorus:'Bir fikrim var',hatira:'Gençliğiniz nasıldı?',sefer:'Seferleriniz nasıl?',fikra:'Size bir fıkra anlatayım',methiye:'Sizi övmeme izin verin',gundem:'Bugün divanda ne var?',ferman:'Himayenizi isterim'},w=LW();AC.ik=1;ben('Size bir şey sorayım.');
  var K=['gorus','hatira','sefer','fikra','methiye','gundem','ferman'],var_=Y79().hepsi(w);AC.op=var_.filter(function(x){return K.indexOf(x[0])>=0||/^konu:/.test(x[0]);}).slice(0,8).map(function(x){return {t:AD[x[0]]||x[1].replace(/^📖 /,''),n:x[2],w:x[0],f:function(){konus(x[0]);}};});if(!AC.op.length)an('Bugünlük konuşulacak yeni bir şey yok.');AC.op.push(geri());}

/* ---- salondaki savaş beyi (oyun_13 `__d155`): lordun değil, onun işidir; Kişiler'den konuşulur ---- */
var beyi=function(c){try{return window.__d155.BEY.find(function(b){return b.c===c;})||null;}catch(e){return null;}};
function beyAc(c){var b=beyi(c);if(!b||S.aktif)return;var s=window.__d155.D().bey[b.id],H=document.createElement('div');H.innerHTML=window.__d155.beyHTML(c);
  AC={c:c,log:[],op:[],ad:b.ad,un:b.tur+' · '+b.ask+' atlı',p:{tip:'lord',kul:kul(c),seed:'bey'+b.id,ruh:'notr',res:{d:'efe'+('0'+hs(b.id)%16).slice(-2),b:'baj'+('0'+hs(b.id)%16).slice(-2)}},sag:function(){return '🤝 '+Math.round(s.il);}};
  o_(s.du==='bizde'?'Atlarım hazır, bayrağın altındayım.':s.du!=='serbest'?'Yeminim başkasına. Yeminimi bozacak bir sebep göster.':s.il>=60?'Seninle ata binmek hoşuma gidiyor. Bir devletin olursa ilk ben gelirim.':s.il>=25?'Yine geldin. Atlar da seni tanımaya başladı.':'Ben kimsenin adamı değilim. Atlılarım bana bakar, ben ufka.');
  var N={hediye:'Sana bir armağanım var.',ziyafet:'Adamlarına bir ziyafet vereyim.',gorev:'Bana göre bir iş var mı?',kat:'Devletime katıl.',cek:'Yeminini satın alayım.'};
  [].forEach.call(H.querySelectorAll('button[data-t="b155"]'),function(x){var m=metin(x);AC.op.push(secB(x,/^📜 Görevde/.test(m[0])?m[0].slice(3):N[x.dataset.k],{hediye:'150 akçe · ilişki +8',ziyafet:'400 akçe · ilişki +15',cek:'2500 akçe · '+m[1]}[x.dataset.k]||m[1]));});
  AC.bk='b:'+b.id;var ld=window.__ld99&&!ogr()&&window.__ld99.dugme(AC.bk);if(ld)AC.op.unshift({t:ld[1],n:ld[2],d:ld[3],w:'kn_hikaye',f:function(){dertAc();}});
  AC.op.push({t:'Yolun açık olsun.',f:kapat});ciz();}
/* ================= SOFRA ================= */
/* hanımın kendi sahnesi (oyun_99_ozel): bölüm bölüm oynar, bitince bit(toplam gönül) */
var OZ=function(){return window.__ozl99;};
function ozelOyna(q,s,c,bit){var i=0,top=0,ac=function(){q.n[i].h.forEach(function(h){(h[0]?an:o_)(V(h[1],c));});AC.op=/* iyi cevap hep aynı yerde durmasın */q.n[i].o.slice().sort(function(x,y){return hs(x.t)%97-hs(y.t)%97;}).map(function(x){return {t:V(x.t,c),f:function(){var n=gon(s,x.p);top+=n;ben(V(x.t,c));AC.p=pH(s,x.p>=3?'mutlu':x.p<0?'kizgin':'notr');o_(V(x.k,c));i++;if(i<q.n.length)ac();else bit(top);}};});};OZ().gordu(q);ac();}
function sofraAc(c){var s=hanim(c);if(!s||S.aktif)return;var w=window.__sir135.es(c),d=D(),ilk=!d.sf['ilk_'+c],K=ilk?(s.tanis?L.gizli:L.ilk):null,id=null;
  var oq=!ilk&&OZ()&&OZ().hanim(c,'sofra',s.gonul);if(oq){AC={c:c,log:[],op:[],ad:s.ad,un:'Lordun sofrasında · '+CITIES[c].ad,p:pH(s),sag:function(){return '💗 '+Math.round(s.gonul);},cik:null};d.sg[c]=S.gun;s.risk=cl(s.risk+1,0,100);
   ozelOyna(oq,s,c,function(n){kazan('hitabet',3);an(n?'💗 Gönül '+(n>0?'+':'−')+Math.abs(n):'💗 Gönül değişmedi');AC.op=[{t:'Sofradan kalk',go:1,f:kapat}];AC.cik=null;});ciz();return;}
  if(!ilk){var P=L.sofra[w.tip]||L.sofra.nese,g=d.sf;id=[0,1,2].map(function(i){return w.tip+i;}).find(function(x){return !g[x];});
    if(!id){Object.keys(L.sofra).some(function(t){for(var i=0;i<3;i++)if(!g[t+i]){id=t+i;return true;}return false;});}if(!id)return;K=L.sofra[id.replace(/\d$/,'')][+id.slice(-1)];}
  AC={c:c,log:[],op:[],ad:s.ad,un:'Lordun sofrasında · '+CITIES[c].ad,p:pH(s),sag:function(){return '💗 '+Math.round(s.gonul);}};
  an(V(K[0],c));o_(V(K[1],c));AC.op=K[2].map(function(x){return {t:x[0],f:function(){if(ilk){d.sf['ilk_'+c]=1;var n0=s.gonul;tanis(c,x[1]);w.kd.konus=S.gun;}else{d.sf[id]=1;}var n=ilk?Math.round(s.gonul-n0):gon(s,x[1]);d.sg[c]=S.gun;s.risk=cl(s.risk+1,0,100);kazan('hitabet',3);ben(x[0]);AC.p=pH(s,x[1]>=3?'mutlu':x[1]<0?'kizgin':'notr');o_(V(x[2],c));an((n?'💗 Gönül '+(n>0?'+':'−')+Math.abs(n):'💗 Gönül değişmedi')+(ilk?' · Onu artık Kişiler’de bulursun':''));AC.op=[{t:'Sofradan kalk',go:1,f:kapat}];AC.cik=null;}};});AC.cik=null;ciz();}
/* sofrada konuşulacak söz: herkesle 3 kendi sahnesi, sonra ortak kalanlar */
function sofraVar(c){var d=D(),hs_=hanim(c);return !d.sf['ilk_'+c]||!!(OZ()&&hs_&&OZ().hanim(c,'sofra',hs_.gonul))||Object.keys(L.sofra).some(function(t){return [0,1,2].some(function(i){return !d.sf[t+i];});});}

/* ================= GİZLİ BULUŞMA: önce saklanma oyunu, sonra sahne ================= */
if(DOM&&X&&X.eylem){var _e=X.eylem;X.eylem=function(e,key){var s=X.A9().sv[key],t=this;if(e!=='bulus'||!s||X.zk!=null||S.sehir!==s.c||S.aktif||s.gonul<60||s.son===S.gun||!window.__mk61||!window.__mk61.OYUN.kc_dev)return _e.apply(this,arguments);
  if(s.risk>=80){toast('Nöbetçiler iki katına çıkmış. Birkaç gün bekle, risk düşsün.');return;}
  if(window.__mk61.acik())return;yerSec(s,function(y){S.para-=y.f;var r0=s.risk;window.__mk61.OYUN.kc_dev.arka=dogu_(s.c)?'kart/arka/bahce_dogu_gece.jpg':'kart/arka/bahce_gece.jpg';
  window.__mk61.ac('kc_dev',{ad:'saray nöbetçisi'},function(z){X.zk=z?1:0;try{_e.call(t,e,key);}finally{X.zk=null;}var a=S.aw;if(z&&a&&a.tip==='sonuc'){s.risk=cl(r0+(X.A9().casusBit>S.gun?Math.ceil(y.r/2):y.r),0,100);/* içerideki adam (oyun_71 Sırların) riski yarıya indirir */bulusma(s,String(a.m||''),y.k);}});});};}
var dogu_=function(c){return /^(osm|saf|kir)$/.test(kul(c));};
/* yer seçimi: [anahtar, ad, ücret, yakalanma riskine eklenen, gereken gönül]. 'o': hanımın seçtiği yerler (SAL.bulus), bitince düğme kalkar */
var BY=[['bahce','🌳 Bahçe kapısı',0,16,60],['kervan','🐪 Kervansaray',40,12,60],['oda','🛏 Han odası',60,9,60],['samanlik','🌾 Köyün samanlığı',0,11,70],['kulube','🏚 Kimsesiz kulübe',0,6,80]];
function kalanO(){var d=D();return L.bulus.findIndex(function(x,j){return j!==2&&!d.bl[j];});}
function yerSec(s,f){var c=s.c,bitir=function(y){return function(){AC=null;el.hidden=true;el.innerHTML='';f(y);};};
  AC={c:c,log:[],op:[],ik:1,ad:s.ad,un:s.kim,p:pH(s),fon:dogu_(c)?'arka/bahce_dogu_gece.jpg':'arka/bahce_gece.jpg',sag:function(){return '💗 '+Math.round(s.gonul)+' · 👁 '+Math.round(s.risk);},cik:kapat};
  an('Haberci kapıda bekliyor.');o_('Nerede buluşalım?');
  if(kalanO()>=0)AC.op.push({t:'🌹 Yeri sen seç',n:'risk +16',tam:1,f:bitir({k:'o',f:0,r:16})});
  BY.forEach(function(y){var g=s.gonul<y[4],p=S.para<y[2];AC.op.push({t:y[1],n:g?'gönül '+y[4]+' gerek':(y[2]?y[2]+' akçe · ':'')+'risk +'+y[3],d:g||p,f:bitir({k:y[0],f:y[2],r:y[3]})});});
  AC.op.push({t:'Bu gece olmaz',go:1,tam:1,f:kapat});ciz();}
function bulusma(s,m,yk){var oq=yk!=='o'&&OZ()&&OZ().hanim(s.c,'gizli',s.gonul);var d=D(),c=s.c,K,ekM=m.replace(/^[^]*?buluştunuz\. ?/,''),i,by=d.by=d.by||{},n=by[yk]||0,y=L.byer[yk];
  if(oq)K=[yk==='bahce'&&dogu_(c)?'arka/bahce_dogu_gece.jpg':y[0]];
  else if(!y){i=kalanO();if(i<0)return;d.bl[i]=1;K=L.bulus[i];}
  else{by[yk]=n+1;var ilk=n===2?y[3]:yk==='bahce'?(d.bl[2]?null:L.bulus[2].slice(1)):n?null:y[1];if(yk==='bahce')d.bl[2]=1;var t=y[2][n===1?0:(n+1)%y[2].length];K=[yk==='bahce'&&dogu_(c)?'arka/bahce_dogu_gece.jpg':y[0]].concat(ilk||[t[0],t[1],null]);}
  S.aw=null;var cik=function(){S.aw={tip:'kisi',key:s.key};kapat();},son=function(n){return (/^Sabaha karşı/.test(ekM)||!ekM?'':ekM+' ')+(n?'💗 Gönül +'+n:'');},git=[{t:'Kimse görmeden ayrıl',go:1,f:cik}];
  AC={c:c,log:[],op:[],ev:1,ad:s.ad,un:s.kim,p:pH(s),fon:K[0],sag:function(){return '💗 '+Math.round(s.gonul);},cik:cik};
  if(oq){ozelOyna(oq,s,c,function(n){an(son(n));AC.op=git;});render();ciz();return;}
  an(V(K[1],c));o_(V(K[2],c));
  if(K[3])AC.op=K[3].map(function(x){return {t:x[0],f:function(){var n=gon(s,x[1]);ben(x[0]);AC.p=pH(s,'mutlu');o_(V(x[2],c));an(son(n));AC.op=git;}};});else{var q=son(0).trim();if(q)an(q);AC.op=git;}render();ciz();}

/* ================= SALON VE KİŞİLER ================= */
function hanimKart(c){if(!var_(c)||!gir(c))return '';var s=hanim(c),n=il(c),dis=S.aktif?'disabled':'',b=function(k,t,a,x){return '<button class="chip" data-a="krl" data-t="sl79" data-k="'+k+'" '+(x?'disabled':dis)+'>'+t+'<small>'+a+'</small></button>';};
  if(!s.tanis)return '<div class="kart79"><span class="y79 bos">🌹</span><div><b>'+esc(s.kim)+'</b><small>'+(n>=15?'Lord seni sofrasına buyur ediyor. Eşi de orada olacak.':'Henüz tanışmadınız. Lord seni yakın sayınca sofrasına çağırır: ilişki 15 gerek, sende '+n+'. Belki o seni daha önce fark eder.')+'</small></div></div>'+(n>=15?'<div class="dg79 tek">'+b('sofra','🍽 Sofraya otur','eşiyle tanış')+'</div>':'');
  var bug=D().sg[c]===S.gun,sz=sofraVar(c);
  return '<div class="kart79"><span class="y79">'+portre(Object.assign(pH(s,s.gonul>=60?'mutlu':'notr'),{uid:'k79'}))+'</span><div><b>'+esc(s.ad)+'</b><small>'+esc(s.kim)+' · '+s.yas+' yaşında</small><i>💗 '+Math.round(s.gonul)+' · 👁 risk '+Math.round(s.risk)+'</i></div></div><div class="dg79">'+
   b('sofra','🍽 Sofraya otur',n<15?'ilişki 15 gerek':!sz?'söz bitti, gizlice görüş':bug?'yarın':'göz önünde, tehlikesiz',n<15||bug||!sz)+b('gizli','🌙 Gizli görüşme',s.gonul>=60?'mektup, armağan, buluşma':'mektup, armağan · buluşma için gönül 60')+'</div>';}
if(DOM){var st=document.createElement('style');st.textContent='.kart79{display:flex;gap:12px;align-items:center;margin:8px 10px 6px;padding:10px;border-radius:14px;border:1.5px solid var(--accent,#e0b354);background:#0004;grid-column:1/-1}.kart79 .y79{flex:none;width:64px;height:76px;border-radius:12px;overflow:hidden;border:1px solid var(--accent,#e0b354);display:block}.kart79 .y79.bos{display:grid;place-items:center;font-size:30px;background:#0005}html body #app .win .kart79 .y79 svg{width:100%!important;height:100%!important;margin:0!important;border:0!important;border-radius:0!important;display:block}.kart79 b{display:block;font-size:17px}.kart79 small,.kart79 i{display:block;font-size:14px;line-height:1.3;font-style:normal}.kart79 i{color:var(--accent,#e0b354)}.dg79{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 10px 8px}.dg79.tek{grid-template-columns:1fr}.dg79 .chip{margin:0!important;width:100%!important}.dg79 .chip small{font-size:13px!important}';document.head.appendChild(st);
 /* savaş beyi Kişiler'de tek düğmedir */
 {var _pb=panelIcerik;panelIcerik=function(k){var h=_pb.apply(this,arguments);try{var b=k==='lord'&&UI.lordSek==='kisi'&&UI.m285.lord==='sec'&&!ogr()&&!yab(S.sehir)&&gir(S.sehir)&&beyi(S.sehir);if(b&&typeof h==='string'){var t=document.createElement('template');t.innerHTML=h;var g=t.content.querySelector('.lordalt2');if(g){g.insertAdjacentHTML('beforeend','<button class="chip" data-a="krl" data-t="sl79" data-k="bey" '+(S.aktif?'disabled':'')+'>⚔ '+esc(b.ad)+'<small>'+esc(b.tur)+' · '+b.ask+' atlı</small></button>');h=t.innerHTML;}}}catch(e){console.error('sl79b',e);}return h;};}
 /* Kişiler: hanımın kartı başa gelir, eski üç ayrı düğmesi kalkar */
 var _pi=panelIcerik;panelIcerik=function(k){var h=_pi.apply(this,arguments);try{if(k==='lord'&&UI.lordSek==='kisi'&&UI.m285.lord==='sec'&&typeof h==='string'&&var_(S.sehir)&&!yab(S.sehir)){var t=document.createElement('template');t.innerHTML=h;t.content.querySelectorAll('.lordalt2 [data-t="sir135"],.lordalt2 [data-t="zs158"],.lordalt2 [data-a="as9"][data-key^="l:"]').forEach(function(e){e.remove();});var g=t.content.querySelector('.lordalt2'),y=g&&g.querySelector('[data-t="y152"]');if(y){y.innerHTML='🌙 Öteki hanımlar<small>sarayın gizli kapısı</small>';}
   var x=document.createElement('template');x.innerHTML=hanimKart(S.sehir);if(g)g.before(x.content);h=t.innerHTML;}}catch(e){console.error('sl79k',e);}return h;};}
var _k=krlTik;krlTik=function(a,b){var d=b&&b.dataset;if(a==='krl'&&d&&d.t==='sl79'){var c=S.sehir;if(S.aktif)return true;if(d.k==='ac')lordAc(d.n);else if(d.k==='bey')beyAc(c);else if(d.k==='sofra'&&var_(c)&&il(c)>=15&&D().sg[c]!==S.gun)sofraAc(c);else if(d.k==='gizli'&&var_(c)&&hanim(c).tanis)X.islem({k:'sev',key:'l:'+c});return true;}return _k.apply(this,arguments);};
window.__sl79={kisi:function(o){AC=Object.assign({log:[],op:[]},o);return AC;},dert:function(){dertAc();},soz:o_,sen:ben,anlat:an,huy:function(c){var a=agiz(c);return Object.keys(L.lord).find(function(k){return L.lord[k]===a;})||'sert';},ac:lordAc,kapat:kapat,acik:function(){return !!AC;},el:el,sofra:sofraAc,bulusma:bulusma,ciz:function(){ciz();},hanim:hanim,tanis:tanis,ziyaret:ziyaret,tetik:yolTetik,var_:var_,D:D,durum:function(){return AC;},topla:topla,
 /* öğretici parmağı: açık konuşmada istenen seçeneğin düğmesi */
 dugme:function(w){return AC&&el?el.querySelector('[data-w="'+w+'"]:not([disabled])'):null;}};
})();
