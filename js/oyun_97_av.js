/* KOVALAMACA (Ömer, 26 Aralık): haritadaki çetenin, kervanın, ordunun peşine düşülür; askerin azsa onlar da senin peşine düşer. window.__av97
   Avlanma  S.av97  {tip:'cete'|'kv'|'or', id, x, y, g gün, f gün kesri, gel:1 üstüne geliyor, kova:1 seni kovalarken durdun}. Oyuncu S.poz218'dir, yolculuk (S.aktif) yoktur.
   Kaçma    S.aktif.kv97 {tip,id,x,y,g}: yolculuk sürer, kovalayan arkadan gelir. Şehre varan kurtulur. Bir yolda en çok bir kez.
   Zar yok: hızı binicilik, süvari oranı, binek ve kalabalık belirler (hizO, hizH). Dövüşün kuralı eskisidir (savasBaslat, __bl207.kervanSoy, __bl207o). */
(function(){
'use strict';
if(typeof window==='undefined'||window.__av97)return;
var NODE=typeof process!=='undefined'&&process.versions&&process.versions.node,DOM=!NODE&&typeof document!=='undefined'&&!!document.body;
if(!DOM)return;
var GUN=5.8,SN=5,EN=8,cl=function(v,a,b){return Math.max(a,Math.min(b,v));},uz=function(a,b){return Math.hypot(a.x-b.x,a.y-b.y);};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var asker=function(){return Math.floor((S.asker&&S.asker.sayi)||0);},ogr=function(){return !!(S.rp229z&&!S.rp229serbest);};
var bil=function(m){if(window.__sy79)window.__sy79.bil(m);},su=function(x,y){try{return denizde(x,y);}catch(e){return false;}};
var KA=function(k){return KUL_AD[k]||'Yabancı';},savasta=function(k){try{return diplo(k).d==='savas';}catch(e){return false;}};
var gorevKul=function(){try{return S.hizmet&&S.hizmet.lord?sahipOf(S.hizmet.lord):null;}catch(e){return null;}};
var dost=function(k){if(k==='oyuncu'||k===gorevKul())return true;try{var D=diplo(k);return !!(D.vasal||D.ittifak||D.akraba);}catch(e){return false;}};
var N=function(){return S.npc169||{kv:[],or:[]};};
function bul(tip,id){return (tip==='cete'?S.ceteler||[]:tip==='kv'?N().kv:N().or).find(function(p){return p.id===id&&!p.olu;})||null;}
function adi(tip,p){return tip==='cete'?p.ad+(p.od?'':p.kar?' ve adamları':p.prl?'':' çetesi'):tip==='kv'?KA(p.kul)+' kervanı':(p.lord?p.lord+' · ':'')+KA(p.kul)+' ordusu';}

/* ---------- hız ---------- */
function hizO(){var n=asker(),sv=0;try{sv=n?orduOran().suvari||0:0;}catch(e){}return .92+((S.beceri&&S.beceri.binicilik)||0)/1000*.4+sv*.3+((S.stok&&S.stok.binek)>0?.06:0)-Math.min(.35,n/500);}
function hizH(tip,n){return tip==='cete'?1.05-Math.min(.35,n/200):tip==='kv'?.62:.92-Math.min(.3,n/700);}
var yorgun=function(g){return Math.max(.4,1-.1*g);};/* kaçan ağır ağır yorulur: süren er geç yetişir */
function kaciyor(tip,p){var n=asker();return tip==='kv'||(tip==='cete'?p.sayi<n*1.3:savasta(p.kul)&&p.sayi<n*.9);}
function geliyor(tip,p){return tip!=='kv'&&(tip==='cete'||savasta(p.kul))&&!kaciyor(tip,p);}

/* ---------- yer ---------- */
function rota(p){var G=window.__glHarita,u=G&&G.birimler&&G.birimler[p.id];return u&&u.rota&&u.key===p.from+'|'+p.to?u:null;}
function yerAt(p,t){var u=rota(p);if(u){var q=u.rota.at(cl(t,0,1)*u.rota.L);return {x:q.x,y:q.y,su:q.sea,L:u.rota.L};}var A=CITIES[p.from],B=CITIES[p.to];return {x:A.x+(B.x-A.x)*t,y:A.y+(B.y-A.y)*t,L:Math.max(1,uz(A,B))};}
function yeri(tip,p){if(p.av)return {x:p.av.x,y:p.av.y};if(tip!=='cete'){var u=rota(p);return yerAt(p,u?u.vt:p.t||0);}var G=window.__glHarita,k=G&&G.yerS&&G.yerS[p.id];return k?{x:k.x,y:k.y}:{x:p.x,y:p.y};}
function ben(){var a=S.aktif;if(a&&a.tur==='yol')try{return yolXY(a);}catch(e){}return S.poz218||CITIES[S.sehir];}
function yaz(tip,p,x,y){p.av={x:x,y:y};if(tip==='cete'){p.x=p.wx=+x.toFixed(2);p.y=p.wy=+y.toFixed(2);var Y=YER[p.id];if(Y){Y.x=p.x;Y.y=p.y;}}}
function sal(tip,id){var p=bul(tip,id);if(!p||!p.av)return;var q=p.av;delete p.av;if(tip==='cete')return;
  /* yola en yakın yerden devam eder */var en=0,ed=1e9;for(var t=0;t<=.95;t+=.05){var r=yerAt(p,t),d=uz(r,q);if(d<ed){ed=d;en=t;}}p.t=en;var u=rota(p);if(u){u.vt=en;u.eski=null;}}
/* karada bir adım: deniz çıkarsa kıyıdan dolanır */
var kiyida=function(x,y){for(var c in CITIES)if(Math.hypot(CITIES[c].x-x,CITIES[c].y-y)<3.5)return true;return false;};/* İstanbul gibi kıyı şehirlerinin kendisi suda sayılır: kapısından çıkılabilsin */
function adimla(x,y,a,d){if(d<=0)return {x:x,y:y,a:a};var kk=kiyida(x,y),k0=kk&&su(x,y);for(var i=0;i<(kk?30:15);i++){if(i===15)k0=true;var j=i%15,k=(j%2?1:-1)*Math.ceil(j/2)*.42,nx=x+Math.cos(a+k)*d,ny=y+Math.sin(a+k)*d*1;if(nx>6&&nx<314&&ny>14&&ny<190&&(k0||!su(nx+Math.cos(a+k)*.5,ny+Math.sin(a+k)*.5)&&!su(nx,ny)))return {x:nx,y:ny,a:a+k};}return null;}
/* kaçan çetenin yönü: süvariden uzağa, denizden ve şehirden sakınarak; baktığı yönü kolay bırakmaz */
function kacYon(o,B,P){var en=B.a==null?Math.atan2(o.y-P.y,o.x-P.x):B.a,ep=-1e9;for(var i=0;i<16;i++){var a=i/16*6.283,x=o.x+Math.cos(a)*5,y=o.y+Math.sin(a)*5,p=uz({x:x,y:y},P);
    if(x<10||x>310||y<24||y>182||su(x,y)||su((x+o.x)/2,(y+o.y)/2))p-=20;for(var c in CITIES)if(uz(CITIES[c],{x:x,y:y})<4)p-=6;if(B.a!=null)p+=Math.cos(a-B.a)*1.2;if(B.ev&&YER[B.ev]){var Y=YER[B.ev];p+=Math.cos(a-Math.atan2(Y.y-o.y,Y.x-o.x))*(uz(o,Y)<5||uz(o,P)>4.5?14:6);}if(p>ep){ep=p;en=a;}}return en;}

/* kaçan çete inine koşar (Ömer, 26 Aralık: "çok kovalarsan inine gidiyor, arı kovanı gibi"): bir gün kovalanınca en yakın dolu ini seçer; oyuncunun arkasında kalan ya da deniz aşırı olan seçilmez. Görevin çetesi ine girmez, yoksa görev bitmez. */
var KOVAN=40;/* çete sığınan in kovan gibidir, en az bu kadar haydut */
var IN=function(){return window.__in195&&window.__in195.inler?window.__in195:null;};
function inBul(o,P,p){var I=IN(),en=null,ed=45;if(!I||p.gorev||p.rs)return null;I.inler().forEach(function(Y){if(!I.aktifMi(Y))return;var d=uz(o,Y);if(d>=ed||uz(P,Y)<d*.55)return;for(var t=.1;t<1;t+=.1)if(su(o.x+(Y.x-o.x)*t,o.y+(Y.y-o.y)*t))return;ed=d;en=Y.id;});return en;}
function ineGir(v,p){var I=IN(),Y=YER[v.ev],o=I.bilgi(Y),n=p.sayi,ad=p.ad;S.av97=null;UI.hiz=1;o.sayi=Math.max(KOVAN,o.sayi+n);S.ceteler=S.ceteler.filter(function(c){return c.id!==p.id;});ceteSenkron();
  try{window.__ss93.ac(Y.x,Y.y,8);}catch(e){}try{kazan('izsurme',12);gunlukYaz('🏕 '+ad+' çetesini inine kadar izledin: '+Y.ad+'.');}catch(e){}kaydet();render();inKart(Y,ad,n,o.sayi);}
function inKart(Y,ad,n,top){var e=document.getElementById('np169k');if(e)e.remove();e=document.createElement('div');e.id='np169k';e.innerHTML='<div class="k av97k" data-g94="in"><h4>🏕 İnlerini buldun!</h4><p class="a">'+esc(ad)+' ve '+n+' adamı inine kaçtı: '+esc(Y.ad)+'. Burası arı kovanı gibi: '+top+' haydut. Senin '+asker()+' askerin var. '+(asker()<top?'Bu kadar askerle üstüne gitme.':'Askerin yeter, basabilirsin.')+'</p><div class="b">'+
  '<button data-av="in" data-id="'+esc(Y.id)+'">⚔ İni bas<small>gece baskını ya da ordunla saldırı</small></button><button class="k2" data-np2="kapat">Kovalamayı bırak</button></div></div>';document.body.appendChild(e);}

/* ---------- kaç günde yetişilir (null: yetişilmez) ---------- */
function tahmin(tip,p){var P=ben(),q=yeri(tip,p),vo=hizO()*GUN,n=p.sayi||10,vh=hizH(tip,n)*GUN,d=uz(P,q),dt=.05,g=0;
  if(geliyor(tip,p))return d/(vo+vh);
  if(tip==='cete'){while(g<EN){d+=(vh*.93*yorgun(g)-vo)*dt;g+=dt;if(d<=.9)return g;}return null;}
  var L=yerAt(p,0).L,t=p.t||0,x=P.x,y=P.y,v=kaciyor(tip,p)?vh:Math.min(vh,L/Math.max(1,p.gun||4));
  while(g<EN){t+=v*dt/L;if(t>=1)return null;var r=yerAt(p,t),m=Math.hypot(r.x-x,r.y-y),s=vo*dt;if(m<=s+.9)return g;x+=(r.x-x)/m*s;y+=(r.y-y)/m*s;g+=dt;}return null;}
function engel(tip,p){var n=asker();if(ogr())return 'Önce öğretici bitsin';if(tip!=='cete'){if(dost(p.kul))return 'dost';var u=rota(p);if(u&&(u.gemi||u.rota.deniz))return 'Denizde, atla yetişilmez';}
  if(tip==='kv'&&n<10)return 'En az 10 asker ister';if(tip==='or'&&n<20)return 'En az 20 asker ister';
  if(S.aktif&&S.aktif.deniz)return 'Gemidesin';if(S.aktif&&S.aktif.kv97||S.av97&&S.av97.kova)return 'Şu an kovalanan sensin';return '';}
function gunYaz(g){return g<1?'bir günden önce yetişirsin':'yaklaşık '+Math.round(g)+' günde yetişirsin';}
function dugme(tip,p){var e=engel(tip,p);if(e==='dost')return '';var g=e?null:tahmin(tip,p),alt=e||(geliyor(tip,p)?'senden kalabalık, kaçmaz, üstüne gelir':g==null?(tip==='kv'||tip==='or'?'şehre senden önce varır':'senden hızlı, izini kaybettirebilir'):gunYaz(g));
  var bas=tip==='kv'?'🐎 Peşine düş, soy':'🐎 Peşine düş',ek=tip==='kv'?' · suç sayılır':tip==='or'&&!savasta(p.kul)?' · '+KA(p.kul)+' ile savaş çıkar':'';
  return '<button data-av="bas" data-tip="'+tip+'" data-id="'+esc(p.id)+'"'+(e?' disabled':'')+'>'+bas+'<small>'+esc(alt+ek)+'</small></button>';}
/* çeteye dokununca: peşine düş ya da konuşmak için yanaş */
function kart(id){var p=bul('cete',id);if(!p||ogr())return false;var o=document.getElementById('np169k');if(o)o.remove();var say=p.sayi;try{say=ceteGoster(YER[id]);}catch(e){}
  o=document.createElement('div');o.id='np169k';o.innerHTML='<div class="k av97k" data-g94="cete"><h4>'+(p.prl||p.od?'⚔ '+esc(p.ad):p.rs&&window.__hb99&&window.__hb99.mi(p.id)?'👑 '+esc(window.__hb99.ad(p.id)):'🏴 '+esc(p.ad)+' çetesi')+'</h4><p class="a">'+esc(say)+(p.od?' avcı, başındaki ödülün peşindeler':p.prl?' paralı asker, kimsenin sancağında değiller':' haydut')+'. Senin '+asker()+' askerin var.</p>'+(p.rs&&window.__hb99?window.__hb99.kart(p.id):'')+'<div class="b">'+(p.prl&&window.__pr99&&window.__pr99.musait(p.prl)?'<button data-pr99="ac:'+p.prl+'">🤝 Konuş, tut<small style="display:block;margin-top:3px;opacity:.85">parasını verirsen yanında savaşırlar</small></button>':'')+dugme('cete',p)+
    (p.prl||p.od?'':'<button data-av="yak" data-id="'+esc(id)+'">🗣 Yanaş, konuş<small>söz dinler mi, bakarsın</small></button>')+'<button class="k2" data-np2="kapat">Kapat</button></div></div>';document.body.appendChild(o);return true;}

/* ---------- av ---------- */
function basla(tip,id){var p=bul(tip,id);if(!p||engel(tip,p))return;if(S.av97)birak(1);
  if(S.aktif){if(!window.__sd218.dur('🐎 Yolunu bırakıp '+adi(tip,p)+' peşine düştün.'))return;}
  var P=ben(),q=yeri(tip,p);S.poz218={x:P.x,y:P.y};S.mod='dunya';S.panel=null;S.hedef=null;S.hedefYer=null;UI.nokta218=null;UI.hiz=1;
  S.av97={tip:tip,id:id,x:q.x,y:q.y,g:0,f:0};yaz(tip,p,q.x,q.y);if(tip==='cete')p.dog=S.gun;
  try{window.__glHarita.takipEt();}catch(e){}kaydet();render();}
function birak(ses,m){var v=S.av97;if(!v)return;S.av97=null;UI.hiz=1;sal(v.tip,v.id);if(m)bil(m);if(!ses){kaydet();render();}}
/* S.son burada YOKTUR: sonucun yazısı haritada görünmez ama kayıtta durur; avı sonsuza dek donduruyordu (Ömerin videosu, 2 Ocak). Ekranı kaplayan sonuç kartını acikHarita zaten bekler. */
var bos=function(){return !(S.enc||S.savas||S.duello||S.kov218||S.konusma||S.sohbet||S.olay161||S.dv67||S.kr226||S.hikayeKart||S.esir207||S.esirSecim||S.yerOlay||S.mola||S.ikna||S.olum||S.dugun||S.ruya||S.parsomen||S.kusatma||document.querySelector('#bl208,#sy220,#nr225,#vs227,#lh175ov,#np169k,#tk238k,#sr210'))&&!(window.__fl54&&__fl54.acik())&&!(window.__sf78&&__sf78.acik());};
/* haritanın üstünü örten herhangi bir pencere varsa bekle (kimliği bilinmese de) */
var aT=0,aV=true;function acikHarita(){if(Date.now()-aT>350){aT=Date.now();var h=document.getElementById('glm'),e=document.elementFromPoint(innerWidth/2,innerHeight*.42);aV=!h||!e||h.contains(e);}return aV;}
var haritada=function(){return S&&S.ekran==='oyun'&&S.mod==='dunya'&&(UI.sekme||'harita')==='harita'&&!S.panel;};
function avAdim(){var v=S.av97,p=bul(v.tip,v.id);if(!p||S.aktif){birak(0);return;}
  var h=(UI.hiz||1)*.1,gd=h/SN,P=S.poz218,o={x:v.x,y:v.y},vo=hizO()*GUN*gd,vh=hizH(v.tip,p.sayi||10)*GUN*gd,d=uz(P,o);if(!P){birak(0);return;}
  /* hedef */
  var gel=v.gel||geliyor(v.tip,p);
  if(gel){var a0=Math.atan2(P.y-o.y,P.x-o.x),s0=adimla(o.x,o.y,a0,Math.min(vh,d));if(s0){v.x=s0.x;v.y=s0.y;}}
  else if(v.tip==='cete'){if(d<9){if(!v.ev&&v.g+v.f>=(v.et||1)){v.ev=inBul(o,P,p);v.et=v.g+v.f+.25;}
    if(v.ev&&YER[v.ev]&&uz(o,YER[v.ev])<1.3&&d>.9){ineGir(v,p);return;}v.yt=(v.yt||0)-gd;if(v.a==null||v.yt<=0){v.a=kacYon(o,v,P);v.yt=.18;}var s=adimla(o.x,o.y,v.a,vh*yorgun(v.g+v.f));if(s){v.x=s.x;v.y=s.y;}else v.a=null;}}
  else{var L=yerAt(p,0).L,hz=kaciyor(v.tip,p)?vh:Math.min(vh,L/Math.max(1,p.gun||4)*gd);p.t=(p.t||0)+hz/L;var q=yerAt(p,p.t);
    if(p.t>=.96){var sh=CITIES[p.to].ad;p.t=.95;birak(0,'🏰 '+adi(v.tip,p)+' '+sh+' surlarının ardına sığındı.');return;}v.x=q.x;v.y=q.y;}
  yaz(v.tip,p,v.x,v.y);
  /* sen */
  if(!v.kova){var a=Math.atan2(v.y-P.y,v.x-P.x),b=adimla(P.x,P.y,a,Math.min(vo,uz(P,v)));if(b)S.poz218={x:b.x,y:b.y};else v.tk=(v.tk||0)+1;}
  if(uz(S.poz218,v)<=.9){yakala();return;}
  if(v.tk>25||uz(S.poz218,v)>30){birak(0,'🌫 '+adi(v.tip,p)+' izini kaybettirdi.');return;}
  v.f+=gd;if(v.f>=1){v.f-=1;v.g++;var kx=v.x,ky=v.y;gunIsle();if(S.av97!==v)return;p=bul(v.tip,v.id);if(!p){birak(0);return;}yaz(v.tip,p,kx,ky);
    if(!v.kova)try{kazan('binicilik',3);kazan('izsurme',3);}catch(e){}
    if(v.g>=EN){birak(0,'🌫 Atlar yoruldu; '+adi(v.tip,p)+' izini kaybettirdi.');return;}kaydet();render();}
  serit();}
function cateSavas(p){S.encCete=p.id;if(asker()>0){savasBaslat({ad:p.ad+(p.prl||p.od?'':' çetesi'),sayi:p.sayi});if(S.savas)S.savas.av97=p.sayi;}
  else duelloBaslat({tip:'reis',ad:p.od?'Ödül avcısı':p.ad,sayi:p.sayi,hasar:16+Math.round(p.sayi/3),sure:3.5,ek:Math.floor(p.sayi/12)});}
function yakala(){var v=S.av97,p=bul(v.tip,v.id);S.av97=null;UI.hiz=1;sal(v.tip,v.id);if(!p)return;
  if(v.kova){yakGoster();S.kov218={id:p.id,ad:adi(v.tip,p),sayi:p.sayi,av:v.tip};kaydet();render();return;}
  try{kazan('binicilik',6);}catch(e){}
  if(v.tip==='cete'){cateSavas(p);if(S.savas)S.savas.av97y=1;/* sen yakaladın: reis kaçamaz (oyun_99_haydutbas) */}
  else if(v.tip==='kv'){window.__bl207.kervanSoy(p.id);if(S.savas){S.savas.av97k=p.kul;korkuEkle(3);}}
  else{if(!savasta(p.kul))savasAc(p.kul);window.__bl207o(p.id);}
  kaydet();render();}
var yakGoster=function(){var o=document.getElementById('bl79');if(o)o.remove();};/* eski haber kartın üstüne binmesin */
function savasAc(k){var D=diplo(k);D.d='savas';D.bas=S.gun;D.skor=0;D.ateskeBit=0;D.haraci=0;D.il=cl((D.il||0)-30,-100,100);S.lordIliski=S.lordIliski||{};Object.keys(CITIES).forEach(function(c){if(sahipOf(c)===k)S.lordIliski[c]=cl((S.lordIliski[c]||0)-15,-100,100);});
  try{gunlukYaz('⚔ '+KA(k)+' ordusuna saldırdın. Artık onlarla savaştasın.');}catch(e){}}
/* çetenin bıraktığı yağma (in ve kamp baskınındaki ölçü); soyulan kervanın sahibi sonra peşine adam takar */
{var _sb=savasBitir;savasBitir=function(s){var sv=S.savas,r=_sb.apply(this,arguments);try{if(sv&&s==='zafer'){if(sv.av97){var n=sv.av97*4;S.para+=n;(sv.kayit=sv.kayit||[]).push('🏴 Çete dağıldı; geride bıraktıkları '+n+' akçe senin oldu.');}
   if(sv.av97k)S.avk97={kul:sv.av97k,gun:S.gun+12};}}catch(e){}return r;};}
/* yeni yolculuk avı bitirir; kovalanırken durduysan kovalayan yeni yolda da peşindedir */
{var _ib=isBaslat;isBaslat=function(o){var v=S.av97,k=null;if(v){if(v.kova&&o&&o.tur==='yol'&&!o.deniz){k=v;S.av97=null;}else birak(1);}var r=_ib.apply(this,arguments);
  if(k&&S.aktif){S.aktif.kv97={tip:k.tip,id:k.id,x:k.x,y:k.y,g:k.g};S.aktif.kv97n=1;}return r;};}

/* ---------- onlar kovalarsa ---------- */
function kovala(a,tip,p,zorla){if(a.kv97||a.kv97n||S.av97||a.deniz||ogr())return true;var q=yeri(tip,p);if(!zorla&&uz(q,ben())<2.4)return false;a.kv97n=1;a.kv97={tip:tip,id:p.id,x:q.x,y:q.y,g:0};yaz(tip,p,q.x,q.y);if(tip==='cete')p.dog=S.gun;
  bil((tip==='cete'?'🏴 ':'⚔ ')+adi(tip,p)+' peşine düştü! Şehre varırsan kurtulursun.');return true;}
/* Nefes (30 Aralık): eskiden son olayın üstünden 2 gerçek dakika geçmesi gerekirdi; yolun günü 5 saniye olduğundan kovalamaca neredeyse hiç başlamıyordu. Şimdi 24 saniye yeter (uzun yolun çetesi gibi),
   sıklığı oyun günü tutar: sıradan çete en sık ARA günde bir peşe düşer ve yolda haydut çıktıktan sonraki temiz seferlerde (yt78 ys) düşmez. Soyduğun kervanın, kaçırdığın kızın, aranmanın hesabı (avk97) bu arayı beklemez. */
/* 31 Aralık (Ömer: "haydut takip etme işi yok gibi"): ölçümde askerin varken 200 günde 1-2 kovalama çıkıyordu; en çok 15 günlük ara tıkıyordu. Ara 6 gün, iki günlük yolda da kovalanılır. */
/* 1 Ocak (Ömer'in görevi): yolda peşe düşen çete ordunun en az %70'i kadar olur (%90'dı; ordu büyüyünce yolda neredeyse hiç kovalanılmıyordu). Haritada dururken (gozcu) %90 kalır. */
var NEFES=.4,ARA=6,GOZ=6,YOL_ESIK=.7;
function ara(a){if(a.kv97n||a.deniz||a.kvg||a.gun<2||a.p<.08||a.p>.7||ogr()||window.__yt78&&!window.__yt78.izin(NEFES))return;var P=ben(),n=asker(),K=S.avk97;
  /* soyduğun kervanın sahibinin tuttuğu adamlar */
  if(K&&S.gun>=K.gun&&a.gun>=5&&a.p>.15){for(var i=0;i<14;i++){var g=i/14*6.283,x=P.x+Math.cos(g)*6,y=P.y+Math.sin(g)*6;if(su(x,y)||x<8||x>312||y<22||y>184)continue;S.avk97=null;
      var C={id:'cete_k'+(S.ceteSay=(S.ceteSay||0)+1),c:yakinSehir(x,y),x:+x.toFixed(2),y:+y.toFixed(2),sayi:Math.max(8,Math.min(150,Math.round(n*(K.oran||.9)))),ad:K.kar||K.prl||K.od?K.ad:rnd(haydutAdlar()),kar:K.kar||K.od,od:K.od,prl:K.prl,dog:S.gun,omur:20};S.ceteler.push(C);ceteSenkron();a.kv97n=1;a.kv97={tip:'cete',id:C.id,x:x,y:y,g:0};yaz('cete',C,x,y);
      if(K.kar&&window.__ak99){window.__ak99.karBasladi(C.id);bil('⚔ '+K.ad+' seni buldu! Kaçırdığın kardeşinin hesabını soracak. Şehre varırsan kurtulursun.');return;}
      if(K.od){if(K.oran>1)C.sayi=Math.max(14,C.sayi);ceteSenkron();window.__ar99.avciCikti();bil('🏹 Ödül avcıları izini buldu: '+C.sayi+' kişi! Şehre varırsan kurtulursun.');return;}
      if(K.prl){C.sayi=K.say||C.sayi;ceteSenkron();bil('⚔ '+K.ad+' alacağını tahsile geldi! Şehre varırsan kurtulursun.');return;}
      bil('🏴 '+KA(K.kul)+' lordları soyduğun kervanı unutmadı: '+C.ad+' çetesini peşine taktılar!');return;}}
  if(a.hk||S.gun-(S.kvS97==null?-99:S.kvS97)<ARA||window.__yt78&&!window.__yt78.kapali&&window.__yt78.YT().ys>0)return;
  var c=(S.ceteler||[]).find(function(c){if(c.olu||c.prl||c.od||c.gorev||window.__gr99&&window.__gr99.korur(P.x,P.y,c.sayi)||a.yer===c.id||(a.cg&&a.cg[c.id])||c.sayi<Math.max(4,n*YOL_ESIK))return false;var d=uz(yeri('cete',c),P);return d>3&&d<8;});if(c&&kovala(a,'cete',c)&&a.kv97)S.kvS97=S.gun;}
/* haritada dururken (ordugâh, yolculuk yok): görüş içindeki (GOZ) senden güçlü çete seni fark eder ve üstüne gelir. Kural eskisidir: yolculuktaki gibi ARA günde bir, ordunun en az %90'ı kadar çete (yolda 1 Ocak'tan beri %70, YOL_ESIK);
   kaçmak için yola çık, şehre varan kurtulur (isBaslat sarması kovalamayı yola taşır). 31 Aralık. */
var gT=0;function gozcu(){if(Date.now()-gT<1000)return;gT=Date.now();var P=S.poz218;if(!P||S.aktif||S.av97||ogr()||su(P.x,P.y)||window.__yt78&&!window.__yt78.izin(NEFES)||S.gun-(S.kvS97==null?-99:S.kvS97)<ARA)return;var n=asker();
  var c=(S.ceteler||[]).filter(function(c){if(c.olu||c.prl||c.od||c.gorev||c.av||S.encCete===c.id||c.sayi<Math.max(4,n*.9)||window.__gr99&&window.__gr99.korur(P.x,P.y,c.sayi))return false;var d=uz(yeri('cete',c),P);return d>.9&&d<GOZ;}).sort(function(a,b){return uz(yeri('cete',a),P)-uz(yeri('cete',b),P);})[0];if(!c)return;
  var q=yeri('cete',c);S.kvS97=S.gun;S.av97={tip:'cete',id:c.id,x:q.x,y:q.y,g:0,f:0,gel:1,kova:1};yaz('cete',c,q.x,q.y);c.dog=S.gun;
  bil('🏴 '+adi('cete',c)+' seni gördü, üstüne geliyor! Yola çıkıp bir şehre varırsan kurtulursun.');kaydet();render();}
var KV=null;/* son kovalanan yolculuk */
function kvBitir(k,m,kaz){sal(k.tip,k.id);KV=null;if(m)bil(m);if(kaz)try{kazan('binicilik',8);}catch(e){}serit();}
{var _a=adim;adim=function(){var a=S&&S.aktif;if(!a||a.tur!=='yol')return _a.apply(this,arguments);
  if(!a.kv97&&!a.durdu&&!S.enc)try{ara(a);}catch(e){if(window.console)console.error('av97 ara',e);}
  var k=a.kv97,p0=a.p||0;if(k)KV=a;var r=_a.apply(this,arguments);if(!k)return r;
  try{if(S.aktif!==a)return r;var p=bul(k.tip,k.id);if(!p){a.kv97=null;kvBitir(k);return r;}
    var g=Math.max(0,(a.p-p0)*a.gun),L=0;try{L=window.__gl29api.aktifRota(a).L;}catch(e){}var P=ben(),d=uz(k,P),v=(L?L/a.gun:GUN)*((hizH(k.tip,p.sayi)+.34)/hizO())*Math.max(.7,1-.04*k.g)*g;k.g+=g;
    var s=adimla(k.x,k.y,Math.atan2(P.y-k.y,P.x-k.x),Math.min(v,d));if(s){k.x=s.x;k.y=s.y;}yaz(k.tip,p,k.x,k.y);d=uz(k,P);
    if(S.enc||S.savas||S.kov218)return r;
    if(d<=.9){a.kv97=null;kvBitir(k);a.durdu=true;clearInterval(TICK);if(k.tip==='cete')a.hk=(a.hk||0)+1;UI.hiz=1;yakGoster();S.kov218={id:p.id,ad:adi(k.tip,p),sayi:p.sayi,av:k.tip};kaydet();render();return r;}
    if(d>13||k.g>=5){a.kv97=null;kvBitir(k,'🐎 '+adi(k.tip,p)+' arkanda kaldı, izini kaybettirdin.',1);}
    serit();}catch(e){if(window.console)console.error('av97',e);}return r;};}
/* yakalandın: savaş, haraç, teslim (kart oyun_22'de çizilir) */
function haracN(K){return Math.min(S.para||0,Math.max(20,Math.round((S.para||0)*(K.av==='or'?.2:.12))));}
function kov(k,K){var a=S.aktif;
  if(k==='harac'){var h=haracN(K);S.para-=h;S.kov218=null;if(K.av==='cete'&&a)(a.cg=a.cg||{})[K.id]=1;if(a){a.durdu=false;a.bekle218=false;try{zamanla();}catch(e){}}bil('💰 '+K.ad+' '+h+' akçe alıp yolu açtı.');kaydet();render();return true;}
  if(k==='savas'&&K.av==='cete'){S.kov218=null;var p=bul('cete',K.id)||{id:K.id,ad:K.ad.replace(/ çetesi$/,''),sayi:K.sayi};cateSavas(p);if(a)S.kovSavas218=1;render();return true;}
  return false;}

/* ---------- ekran ---------- */
var st=document.createElement('style');st.textContent='#av97{position:fixed;left:8px;right:68px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:62;display:flex;align-items:center;gap:8px;max-width:420px;padding:8px 8px 8px 12px;border-radius:14px;background:var(--card);border:1px solid var(--line);border-left:4px solid var(--accent);color:var(--fg);box-shadow:0 4px 14px rgba(0,0,0,.5)}'+
'#av97.kv{border-left-color:#d2402e;right:68px}#av97 .y{flex:1;min-width:0;line-height:1.3}#av97 b{display:block;font-size:15px}#av97 span{font-size:13px;opacity:.85}#av97 button{min-width:44px;height:44px;padding:0 10px;border-radius:11px;border:1px solid var(--line);background:rgba(255,255,255,.07);color:var(--fg);font:inherit;font-size:15px}#av97 button.on{background:var(--accent);color:#1a1006}'+
'body.av97a #av97{right:8px}body.av97a #sd218k,body.av97a #hb212,body:has(#np169k) #av97,body:has(#dv67) #av97,body:has(.tam68) #av97,body:has(#gc37) #av97{display:none!important}#np169k [data-av] small{display:block;font-size:13px;font-weight:400;opacity:.85}#np169k [data-av][disabled]{opacity:.55}';document.head.appendChild(st);
var onD=null;
function ara2(d){var y=onD==null||Math.abs(d-onD)<.02?'':d<onD?' · ara kapanıyor':' · ara açılıyor';onD=d;return y;}
var yT=0,yY='';
function serit(){var v=S&&S.av97,a=S&&S.aktif,k=!v&&a&&a.tur==='yol'&&a.kv97,x=v||k,o=document.getElementById('av97'),g=!!(x&&haritada()&&!S.enc&&!S.savas&&!S.duello&&!S.kov218);
  document.body.classList.toggle('av97a',!!(g&&v));if(!g){if(o)o.remove();onD=null;yT=0;return;}var p=bul(x.tip,x.id);if(!p)return;
  if(Date.now()-yT>700){yT=Date.now();yY=ara2(uz(x,ben()));}
  if(!o){o=document.createElement('div');o.id='av97';o.setAttribute('role','status');document.body.appendChild(o);}o.className=k||v.kova?'kv':'';
  var b=k||v.kova?'⚠ '+adi(x.tip,p)+' peşinde':'🐎 '+adi(x.tip,p),h='<div class="y"><b>'+esc(b)+'</b><span>'+p.sayi+' kişi'+(v&&v.ev&&YER[v.ev]&&uz(v,YER[v.ev])<7?' · inine koşuyor':yY)+'</span></div>'+(v&&!v.kova?'<button data-av="hiz" class="'+(UI.hiz>1?'on':'')+'" title="Hızlandır">⏩</button><button data-av="birak">Bırak</button>':'');
  if(o.__h!==h){o.__h=h;o.innerHTML=h;}}
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-av]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();var k=b.dataset.av,c=document.getElementById('np169k');
  if(k==='bas'){var p=bul(b.dataset.tip,b.dataset.id);if(p&&b.dataset.tip==='or'&&!savasta(p.kul)&&!b.dataset.em){b.dataset.em=1;b.innerHTML='⚔ Eminim, peşine düş<small>'+esc(KA(p.kul))+' ile savaş çıkar, lordları sana küser</small>';return;}if(c)c.remove();basla(b.dataset.tip,b.dataset.id);return;}
  if(k==='yak'){if(c)c.remove();if(S.aktif&&!window.__sd218.dur())return;S.hedef=null;S.hedefYer=b.dataset.id;UI.erzakUyari=null;yolaBasla(false);if(!S.aktif)render();return;}
  if(k==='in'){if(c)c.remove();S.hedef=null;S.hedefYer=b.dataset.id;UI.erzakUyari=null;yolaBasla(false);if(!S.aktif)render();return;}
  if(k==='hiz'){UI.hiz=(UI.hiz||1)>1?1:3;serit();return;}
  if(k==='birak'){birak(0);return;}},true);
{var _r=render;render=function(){if(S&&S.av97&&(S.mod==='sehir'||!S.poz218))birak(1);var x=_r.apply(this,arguments);try{serit();}catch(e){}return x;};}
var sonS=null;
setInterval(function(){try{if(typeof S==='undefined'||!S||S.ekran!=='oyun')return;
  /* yeni açılan kayıtta yarım kalmış iz bırakma */
  if(S!==sonS){sonS=S;var ck=S.av97||S.aktif&&S.aktif.kv97;(S.ceteler||[]).concat(N().kv,N().or).forEach(function(p){if(p.av&&(!ck||ck.id!==p.id))delete p.av;});}
  /* yolculuk bitti: şehre vardıysa kurtuldu, yarıda durduysa kovalayan üstüne gelir */
  if(KV&&S.aktif!==KV){var k=KV.kv97,a=KV,p=k&&bul(k.tip,k.id);KV=null;if(k){a.kv97=null;if(!p){}else if(!S.aktif&&S.poz218&&!S.savas&&!S.kov218&&!S.esir207&&!S.av97){S.av97={tip:k.tip,id:k.id,x:k.x,y:k.y,g:Math.floor(k.g),f:0,gel:1,kova:1};render();}
      else if(!S.aktif||S.aktif.tur!=='yol'||!S.aktif.kv97)kvBitir(k,S.aktif||S.savas?'':'🏰 Vardın; '+adi(k.tip,p)+' geri döndü.',1);}}
  if(S.av97&&haritada()&&bos()&&acikHarita()&&!document.hidden)avAdim();
  else if(!S.av97&&!S.aktif&&S.poz218&&haritada()&&bos()&&acikHarita()&&!document.hidden)gozcu();
}catch(e){if(window.console)console.error('av97',e);}},100);

window.__av97={NEFES:NEFES,ARA:ARA,GOZ:GOZ,YOL_ESIK:YOL_ESIK,gozcu:gozcu,dugme:dugme,kart:kart,basla:basla,birak:birak,kovala:kovala,kov:kov,haracN:haracN,hizO:hizO,hizH:hizH,tahmin:tahmin,yeri:yeri,adim:avAdim,
  konum:function(id){var v=S&&(S.av97||S.aktif&&S.aktif.kv97);return v&&v.id===id?v:null;}};
})();
