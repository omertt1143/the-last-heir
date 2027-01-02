/* ================= ADIM 103: HARİTADA KARTLAR (window.__hk103) =================
   Ömer, 2 Ocak 2027: "menü o kadar iyi ki… bunu oyuna ekleyelim". Denemesi ayrı sayfada yapıldı, burada oyunun gerçek işlevlerine bağlıdır: kural yazmaz.
   Yalnız sade 3 boyutlu haritada çalışır (body.h3sade, oyun_102). Üç kart vardır, aynı anda biri açıktır:
   · önizleme: başka şehre ya da kaleye dokununca (yolaBasla(false) burada karta çevrilir; "Git" yolaBasla(true) çağırır)
   · şehir: bulunduğun şehirde #sm36'nın içine çizilir (oyun_36'nın açma, kapama ve kuşatma kuralları aynen kalır). data-sm36="<panel>" o paneli açar, kapanınca haritaya dönülür.
     Pazar ve Asker al kartın içinde açılır: al(), sat(), topla() oyunun kendi işlevleridir.
   · menü: ☰. Sekmeleri, görevleri, yer aramayı ve eski menüyü açar. Yoldayken açılırsa yolculuk bekler.
   Kart açıkken haritaya ilk dokunuş kartı kapatır, yola çıkarmaz. Öğreticide hiçbiri çalışmaz. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__hk103||!window.__th102)return;
var $=function(i){return document.getElementById(i);},E=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var F=function(n){return Math.round(n).toLocaleString('tr-TR');},dene=function(f,y){try{var r=f();return r==null?y:r;}catch(e){return y;}};
/* ---------- ikonlar: yumuşak dolgulu ---------- */
var d=function(p,f){return '<path d="'+p+'" fill="'+f+'"/>';},c=function(p,w){return '<path d="'+p+'" fill="none" stroke="currentColor" stroke-width="'+(w||2)+'" stroke-linecap="round" stroke-linejoin="round"/>';},G=function(k){return 'url(#hk'+k+')';};
var IC={
 kese:d('M8.5 7.5C5 10 3 13 3 16a5 5 0 0 0 5 5h8a5 5 0 0 0 5-5c0-3-2-6-5.500-8.500z',G('al'))+d('M8 2.800c1.500.9 2.500.9 4 0 1.500.9 2.500.9 4 0l-1.300 3.400H9.300z',G('al'))+'<circle cx="12" cy="14.500" r="3" fill="#8a5a1c" opacity=".45"/>',
 kalkan:d('M12 2.300c2.900 1.800 5.300 2.400 8 2.400.2 8-1.800 13.600-8 17-6.200-3.400-8.200-9-8-17 2.700 0 5.100-.6 8-2.400z',G('gm'))+d('M12 5c1.800 1 3.500 1.600 5.400 1.800 0 5.600-1.400 9.500-5.400 12z','#5d6f92'),
 ekmek:d('M3 11.500C3 7.500 7 5 12 5s9 2.500 9 6.500c0 1.500-.8 2.500-2 3V17a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2.500c-1.200-.5-2-1.500-2-3z',G('ek'))+'<path d="M8.500 8.500l1.500 3M12 7.800l1.500 3M15.500 8.500l1.200 2.600" stroke="#8a4f22" stroke-width="1.500" stroke-linecap="round"/>',
 men:c('M5 7h14M5 12h14M5 17h14',2.2),x:c('M7 7l10 10M17 7L7 17'),geri:c('M14.500 6l-6 6 6 6',2.2),
 dur:'<rect x="7" y="6" width="3.600" height="12" rx="1.300" fill="currentColor"/><rect x="13.400" y="6" width="3.600" height="12" rx="1.300" fill="currentColor"/>',
 oyna:'<path d="M9 6.500l8.500 5.500L9 17.500z" fill="currentColor" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round"/>',
 hiz:'<path d="M5 7l7 5-7 5zM12.500 7l7 5-7 5z" fill="currentColor" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"/>',
 cad:d('M12 4l9.500 15.500h-19z',G('ek'))+d('M12 9l4 10.500H8z','#5f3616'),
 kisi:'<circle cx="12" cy="7.500" r="4.300" fill="url(#hkal)"/>'+d('M3.800 20c0-4.600 3.500-7 8.200-7s8.200 2.400 8.200 7c0 .8-.6 1.300-1.400 1.300H5.200c-.8 0-1.400-.5-1.400-1.300z',G('al')),
 ordu:d('M7 4c3-1.800 5.500 1.400 8.500.3 1.300-.5 2.500-.8 3.500-.6v8.600c-3-.3-4 1.600-7 .9-1.800-.5-3.300-1-5 0z',G('kz'))+'<rect x="4.800" y="2.500" width="2.200" height="19" rx="1.100" fill="url(#hkal)"/>',
 canta:d('M8 7V6a4 4 0 0 1 8 0v1h-2V6a2 2 0 0 0-4 0v1z','#a36a33')+d('M6.500 7h11a2 2 0 0 1 2 1.800l1 9.700a2.500 2.500 0 0 1-2.500 2.700H6a2.500 2.500 0 0 1-2.500-2.700l1-9.700A2 2 0 0 1 6.500 7z',G('ek'))+'<rect x="10" y="11" width="4" height="5" rx="1.500" fill="url(#hkal)"/>',
 gorev:d('M6 3h11a2.500 2.500 0 0 1 2.500 2.500V18a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6H3.500C3.500 4.300 4.500 3 6 3z','#f3e2b8')+'<path d="M9 8.500h6.500M9 12h6.500M9 15.500h4" stroke="#9a6b32" stroke-width="1.600" stroke-linecap="round"/>',
 tac:d('M3 8l4.500 4L12 5l4.500 7L21 8l-1.600 9.500H4.600z',G('al'))+'<rect x="4.600" y="18.500" width="14.800" height="2.600" rx="1.300" fill="#d99a3f"/><circle cx="12" cy="14" r="1.700" fill="#b8503e"/>',
 ara:'<circle cx="10.500" cy="10.500" r="6" fill="#ffffff22" stroke="url(#hkal)" stroke-width="2.600"/><path d="M15.300 15.300l4.700 4.700" stroke="#d99a3f" stroke-width="3.400" stroke-linecap="round"/>',
 ayar:'<path d="M4 7.500h16M4 16.500h16" stroke="#96a5c0" stroke-width="2.400" stroke-linecap="round"/><circle cx="9" cy="7.500" r="3.300" fill="url(#hkal)"/><circle cx="15" cy="16.500" r="3.300" fill="url(#hkal)"/>',
 ben:c('M12 3v3M12 18v3M3 12h3M18 12h3')+'<circle cx="12" cy="12" r="5" fill="none" stroke="url(#hkal)" stroke-width="2.400"/><circle cx="12" cy="12" r="2" fill="url(#hkal)"/>'};
var ic=function(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>';};
var gr=function(i,a,b){return '<linearGradient id="hk'+i+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';};
var sv=document.createElement('div');sv.style.cssText='position:absolute;width:0;height:0;overflow:hidden';sv.innerHTML='<svg width="0" height="0" aria-hidden="true"><defs>'+gr('al','#ffe3a6','#d99a3f')+gr('gm','#f4f6fa','#96a5c0')+gr('ek','#f7cb8e','#c07a3c')+gr('kz','#e98a70','#a8402f')+'</defs></svg>';document.body.appendChild(sv);
var alt='calc(12px + env(safe-area-inset-bottom,0px))',K='.hk103';
var st=document.createElement('style');st.textContent=
'body.h3sade #h3st,body.h3sade #h3mn{background:#0c1730e0!important;border-color:#b9924f!important;color:#f8eed6!important;box-shadow:0 3px 12px #0006}body.h3sade #h3st{height:42px;border-radius:21px;padding:0 14px 0 11px}body.h3sade #h3mn{width:46px;height:46px}#h3st span{display:flex;gap:5px;align-items:center}#h3st svg{width:20px;height:20px}#h3st small{color:#c9bc9c!important}#h3mn svg{width:23px;height:23px}'+
'body.h3sade #sd218h{gap:10px}body.h3sade #sd218h button{width:46px;height:46px;font-size:0;background:#0c1730e0;border:1px solid #b9924f;color:#f8eed6;box-shadow:0 3px 12px #0006}body.h3sade #sd218h button.on{background:#eec373;color:#2b1c07}body.h3sade #sd218h svg{width:23px;height:23px}body.hk103a #sd218h,body.hk103a .harsheet{display:none!important}'+
'#hk103{position:fixed;left:0;right:0;bottom:0;z-index:62;padding:0 10px '+alt+';pointer-events:none}#sm36 .k.hk103{max-width:430px;padding:0}#sm36:has(.hk103)>.k:not(.hk103){display:none}#sm36:has(.hk103){padding-left:10px;padding-right:10px}'+
K+'{--a:#eec373;--y:#f8eed6;--s:#c9bc9c;--c:#b9924f;--k2:#182646;pointer-events:auto;box-sizing:border-box;width:100%;max-width:430px;margin:0 auto;border-radius:24px!important;background:#0c1730f2!important;border:1px solid var(--c)!important;box-shadow:0 10px 34px #0009!important;overflow:hidden;color:var(--y)!important;font-family:inherit;font-size:15px;line-height:1.35;text-align:left;animation:hk103g .22s ease-out}'+
'@keyframes hk103g{from{transform:translateY(24px);opacity:0}}@media(prefers-reduced-motion:reduce){'+K+'{animation:none}}'+
K+' *{box-sizing:border-box;min-width:0}'+K+' button{all:unset;box-sizing:border-box;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}'+K+' button:focus-visible{outline:2px solid var(--a);outline-offset:2px}'+K+' svg{width:22px;height:22px;flex:none;display:block}'+
K+' .ic{padding:14px 16px 16px}'+K+' .ba{display:flex;align-items:center;gap:10px}'+K+' h2{flex:1;margin:0;padding:0;border:0;background:none;font:inherit;font-size:21px;line-height:1.15;font-weight:700;color:var(--y);text-align:left;text-transform:none;letter-spacing:0}'+
K+' .kp{width:44px;height:44px;margin:-8px -10px -8px 0;border-radius:50%;display:grid;place-items:center;color:var(--s)}'+K+' .kp.gr{margin:-8px -6px -8px -12px}'+
K+' .rs{position:relative;height:118px;background:center 35%/cover #24304c}'+K+' .rs:after{content:"";position:absolute;inset:0;background:linear-gradient(#0c173000 35%,#0c1730f2)}'+K+' .rs h2{position:absolute;z-index:1;left:16px;bottom:5px;font-size:24px;text-shadow:0 2px 6px #000a}'+K+' .rs .kp{position:absolute;z-index:1;top:8px;right:8px;margin:0;background:#0c1730a8;color:var(--y)}'+
K+' .be{display:flex;align-items:center;gap:10px}'+K+' .be>i{width:48px;height:48px;border-radius:50%;border:1.5px solid var(--c);background:center 12%/cover #24304c;flex:none}'+K+' .be>div{flex:1}'+K+' .be b,'+K+' .be small{display:block}'+K+' b{font-weight:600;color:inherit}'+K+' small{font-size:13.5px;color:var(--s);line-height:1.25}'+K+' .be u{text-decoration:none;text-align:right;font-weight:600}'+
K+' .bs{display:flex;gap:10px;margin-top:14px}'+K+' .bs button{flex:1;height:48px;border-radius:24px;background:var(--k2);font-weight:600;display:flex;align-items:center;justify-content:center;text-align:center}'+K+' .an{background:linear-gradient(#f6d592,#e2ae55)!important;color:#2b1c07}'+K+' button:disabled{opacity:.4}'+K+' p{margin:8px 0 0;color:var(--s);font-size:14px}'+K+' .ph,'+K+' small.ph{color:#ffb09c}'+K+' small.uc{color:#9fdc9a}'+
K+' .iz{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 4px;margin-top:14px}'+K+' .iz button{display:grid;justify-items:center;align-content:start;gap:5px;font-size:13.5px;font-weight:600;line-height:1.15;text-align:center}'+K+' .yv{position:relative;width:58px;height:58px;border-radius:50%;border:1.5px solid var(--c);display:grid;place-items:center;background:center/cover #17244a}'+K+' .yv svg{width:31px;height:31px}'+K+' .iz button:active .yv{transform:scale(.94)}'+K+' .on .yv{border-color:var(--a);box-shadow:0 0 0 3px #eec37355}'+
K+' .rz{position:absolute;right:-4px;top:-4px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#c9503c;color:#fff;font-size:12.5px;line-height:20px;text-align:center;font-style:normal}'+
K+' .ks{display:block;margin:12px 0 0}'+K+' .ks button{display:block;width:100%;padding:9px 14px;margin-top:6px;border-radius:16px;background:var(--k2);font-weight:600;font-size:14px}'+K+' .ks small{display:block;font-weight:400}'+
K+' .kes{display:flex;gap:4px;align-items:center;font-weight:600}'+K+' .kes svg{width:20px;height:20px}'+K+' .sk{display:flex;gap:5px;margin-top:12px}'+K+' .sk button{flex:1 1 auto;height:38px;padding:0 6px;border-radius:19px;background:var(--k2);font-size:13.5px;font-weight:600;color:var(--s);text-align:center}'+K+' .sk [aria-pressed=true]{background:var(--a);color:#2b1c07}'+K+' .us{display:flex;justify-content:space-between;align-items:center;margin-top:12px}'+K+' .us .sk{margin:0}'+K+' .us .sk button{height:32px;padding:0 12px}'+
K+' .ky{max-height:min(46vh,392px);overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;margin:8px -8px 0 0;padding-right:8px}'+K+' .sr{display:flex;align-items:center;gap:12px;min-height:54px;padding:5px 0}'+K+' .sr+.sr{border-top:1px solid #ffffff14}'+K+' .sr>span{flex:1;line-height:1.25}'+K+' .sr small{display:block}'+
K+' .rm{display:grid;place-items:center;width:44px;height:44px;border-radius:11px;overflow:hidden;background:#191814;flex:none;font-size:24px}'+K+' .rm>*{width:100%!important;height:100%!important;margin:0!important;border-radius:0!important;background-color:transparent}'+K+' .rm .u76{background-size:400% 400%;display:block}'+
K+' .yr{width:40px;height:40px;border-radius:50%;background:var(--k2);font-size:22px;line-height:40px;text-align:center;flex:none}'+K+' .yr.al{background:linear-gradient(#f6d592,#e2ae55);color:#2b1c07}'+K+' .sy{min-width:24px;text-align:center}'+K+' .ok{height:36px;padding:0 15px;border-radius:18px;background:var(--k2);font-weight:600;font-size:14px;display:flex;align-items:center;flex:none}'+
K+' .me{min-height:20px;margin:8px 0 -4px;text-align:center}'+K+' input{width:100%;height:46px;margin-top:12px;border:0;border-radius:23px;background:var(--k2);color:var(--y);font:inherit;font-size:17px;padding:0 18px;outline:0}'+K+' .es{display:block;width:100%;margin-top:12px;text-align:center;color:var(--s);font-size:14px;min-height:32px;line-height:32px}'+
K+'{max-height:calc(100vh - 74px);max-height:calc(100dvh - 74px)}'+K+' .ks>*{margin-left:0!important;margin-right:0!important}@media(max-height:760px){'+K+':has(.ks) .rs{height:64px}'+K+':has(.ks) .yv{width:48px;height:48px}'+K+':has(.ks) .iz{gap:8px 4px;margin-top:9px}'+K+':has(.ks) .ks{margin-top:7px}}@media(max-height:700px){'+K+' .rs{height:88px}'+K+' .yv{width:50px;height:50px}'+K+' .iz{gap:9px 4px}'+K+' .ic{padding:11px 14px 12px}'+K+' .ky{max-height:40vh}}@media(max-width:375px){'+K+' .sk{gap:4px}'+K+' .sk button{font-size:12.5px;padding:0 3px}}#h3st.dar small{display:none}';
document.head.appendChild(st);
/* ---------- durum ---------- */
var onz=null,oda=null,men=null,kat='yemek',adet=1,mes='',mesT=0,beklet=false,ara='';
var ogr=function(){return !!(S.rp229z&&!S.rp229serbest);},sade=function(){return typeof S!=='undefined'&&S&&S.ekran==='oyun'&&document.body.classList.contains('h3sade')&&!ogr();};
var ekr=function(){return S.ekran==='oyun'&&S.mod==='dunya'&&(UI.sekme||'harita')==='harita'&&!S.panel;};
var KL='osm ven alm mos kir saf ita fra leh'.split(' '),kul=function(x){var k=dene(function(){return SEHIR_KULTUR(x);},'osm');return KL.indexOf(k)>=0?k:'osm';};
var yerR=function(y,k){return 'background-image:url(kart/yer/'+y+'_'+k+'.jpg)';},yuz=function(x){var h=dene(function(){return portre({tip:'lord',kul:CITY_EK[x]&&CITY_EK[x].kul||kul(x),seed:x+'lord',ruh:'notr'});},''),m=String(h).match(/por\/[\w\/]+\.(?:jpg|webp)/);return m?m[0]:'';};
var devlet=function(x){var k=dene(function(){return sahipOf(x);},'osm');return k==='oyuncu'?'Senin':KUL_AD[k]||'';};
var bey=function(x,u){var y=yuz(x),e=CITY_EK[x]||{},hk=dene(function(){return sahipOf(x)==='oyuncu';},false);return '<div class="be"><i'+(y&&!hk?' style="background-image:url('+y+')"':'')+'></i><div><b>'+E(hk?'Senin şehrin':e.lord||'')+'</b><small>'+E(hk?'Hükmün burada geçer':(e.unvan?e.unvan+', ':'')+devlet(x))+'</small></div>'+(u||'')+'</div>';};
var kap=function(a){return '<button class="kp" data-hk="'+(a||'kapat')+'" aria-label="Kapat">'+ic('x')+'</button>';},res=function(u,ad){return '<div class="rs" style="background-image:url('+u+')"><h2>'+E(ad)+'</h2>'+kap()+'</div>';};
var bas=function(t,g,s){return '<div class="ba">'+(g?'<button class="kp gr" data-hk="'+g+'" aria-label="Geri">'+ic('geri')+'</button>':'')+'<h2>'+E(t)+'</h2>'+(s||'')+'</div>';},kes=function(){return '<span class="kes">'+ic('kese')+F(S.para||0)+'</span>';};
function bil(t){mes=t||'';clearTimeout(mesT);mesT=setTimeout(function(){mes='';ciz();},3600);}
/* ---------- önizleme ---------- */
function onizHTML(){var Y=!CITIES[onz]&&YER[onz]?YER[onz]:null,x=Y?Y.c:onz;if(!CITIES[x])return '';var b=dene(function(){return yolBilgi(onz);},null);if(!b)return '';
 var e=dene(function(){return partiSayi()?erzakGun()||0:null;},null),az=e!==null&&e<b.g,har=b.navlun+(b.sinir?SINIR_HARC:0),yok=S.para<b.gider;
 var yol='<u>'+b.g+' gün<small>'+(b.navlun?'Gemi '+har+' akçe':b.sinir?'Gümrük '+har+' akçe':'karadan')+'</small></u>';
 var ust=Y?res('kart/mekan/kale_avlu.jpg',Y.ad):res('kart/sehir/'+kul(x)+'.jpg',CITIES[x].ad);
 var kim=Y?'<div class="be"><div><b>'+E(CITIES[x].ad)+' yakınında</b><small>'+E(devlet(x))+'</small></div>'+yol+'</div>':bey(x,yol);
 return ust+'<div class="ic">'+kim+(yok?'<p class="ph">Yola yetecek akçen yok, '+F(b.gider)+' gerekir.</p>':az?'<p class="ph">Erzağın '+e+' gün yeter.</p>':'')+'<div class="bs"><button class="an" data-hk="git"'+(yok?' disabled':'')+'>'+(az&&!yok?'Yine de git':'Git')+'</button></div></div>';}
/* yoldayken başka yere dokunmak eskisi gibi hemen yön değiştirir; ine, kampa ve görev yerlerine de kart çıkmaz, onların kendi ekranı vardır */
/* yalnız haritaya parmakla dokununca karta çevrilir; oyunun öteki "yola çık" düğmeleri (kervan kartı, arama, ordugâh) doğrudan çalışır */
var yon=false,harT=-1e9,_y=yolaBasla;yolaBasla=function(z){var h=S&&(S.hedefYer||S.hedef);if(!z&&h&&sade()&&ekr()&&!S.aktif&&!yon&&performance.now()-harT<150&&(S.hedefYer?YER[h]&&YER[h].tur==='koy':CITIES[h])){onz=h;men=null;oda=null;UI.sm36=null;ciz();return;}return _y.apply(this,arguments);};
function onzKapat(){onz=null;S.hedef=null;S.hedefYer=null;UI.erzakUyari=null;}
/* ---------- şehir ---------- */
function kare(k,r,t,a,on){return '<button '+a+'="'+k+'"'+(on?' class="on"':'')+'><span class="yv" style="'+r+'"></span>'+t+'</button>';}
function sehirHTML(){var x=S.sehir,k=kul(x),dn=!!(window.__dnz&&dene(function(){return window.__dnz.var(x);},false)),tr=dene(function(){return !!turnuvaBurada(x);},false),P=function(p,r,t,on){return kare(p,r,t,'data-sm36',on);};
 var lp=dene(function(){return sahipOf(x)==='oyuncu';},false);
 return res('kart/sehir/'+k+'.jpg',CITIES[x].ad)+'<div class="ic">'+bey(x)+'<div class="iz">'+kare('o:pazar',yerR('pazar',k),'Pazar','data-hk')+kare('o:asker','background-image:url(kart/mekan/ordugah.jpg)','Asker al','data-hk')+P('demirci',yerR('demirci',k),'Demirci')+P('tuccar',yerR('sarraf',k),'Tüccar')+P('han',yerR('han',k),'Han')+P('arena',yerR('arena',k),'Arena',tr)+P('lord',yerR('saray',k),lp?'Sarayın':'Saray')+P('atolye',yerR('atolye',k),'Atölye')+P('arka',yerR('sokak',k),'Arka sokak')+P('mulk',yerR('ev',k),'Mülkler')+(dn?P('deniz',yerR('liman',k),'Liman'):'')+kare('gir',yerR('kapi',k),'Şehre gir','data-hk')+'</div></div>';}
var KAT=[['yemek','Yiyecek'],['ham','Ham'],['mamul','Mamul'],['hediye','Hediyelik'],['hayvan','Hayvan']];
function pazarHTML(){var x=S.sehir,L=Object.keys(MALLAR).filter(function(g){return !MALLAR[g].ozel&&MALLAR[g].kat===kat;});
 return '<div class="ic">'+bas('Pazar','don',kes())+'<div class="sk">'+KAT.map(function(a){return '<button data-hk="k:'+a[0]+'" aria-pressed="'+(kat===a[0])+'">'+a[1]+'</button>';}).join('')+'</div><div class="us"><small'+(yuk()>kapasite()?' class="ph"':'')+'>Yük '+Math.round(yuk())+'/'+Math.round(kapasite())+'</small><span class="sk">'+[[1,'1'],[10,'10'],[999,'Hepsi']].map(function(a){return '<button data-hk="n:'+a[0]+'" aria-pressed="'+(adet===a[0])+'">'+a[1]+'</button>';}).join('')+'</span></div><div class="ky" data-k="'+kat+'">'+
 L.map(function(g){var M=MALLAR[g],o=fiyat(x,g)/M.b,n=S.stok[g]||0,var_=Math.floor(S.pazar[x][g]||0),f=alis1(x,g),s=satis1(x,g),r=dene(function(){return window.__rs76.malR(g);},'')||dene(function(){return ik(g);},'');
  return '<div class="sr"><span class="rm" style="flex:none">'+r+'</span><span><b>'+E(M.ad)+'</b><small class="'+(o<.85?'uc':o>1.15?'ph':'')+'">'+(n?'Al '+f+', sat '+s:var_<1?'kalmadı':f+' akçe'+(o<.85?', ucuz':o>1.15?', pahalı':''))+'</small></span><button class="yr" data-hk="s:'+g+'"'+(n?'':' disabled')+' aria-label="Sat">−</button><b class="sy">'+n+'</b><button class="yr al" data-hk="a:'+g+'"'+(var_>=1?'':' disabled')+' aria-label="Al">+</button></div>';}).join('')+'</div><p class="me">'+E(mes)+'</p></div>';}
function askerHTML(){var H=havuz(S.sehir),T=Object.keys(H).filter(function(t){return ASKERLER[t]&&H[t]>0;}).slice(0,6),bos=Math.max(0,cap()-orduSay());
 return '<div class="ic">'+bas('Asker al','don',kes())+'<p>'+(bos?'Ordunda '+bos+' kişilik yer var.':'Ordun dolu. Namın arttıkça sınırın büyür.')+'</p><div style="margin-top:6px">'+(T.map(function(t){var A=ASKERLER[t],u=birimUcret(t),n=Math.max(0,Math.min(5,H[t],bos,Math.floor(S.para/u)));
  return '<div class="sr"><span class="rm" style="flex:none">'+dene(function(){return askerKartSVG(t);},'')+'</span><span><b>'+E(A.ad)+'</b><small>'+E(SINIFAD[A.sinif]||'')+', güç '+String(A.guc).replace('.',',')+', '+H[t]+' kişi</small></span><button class="ok" data-hk="t:'+t+'"'+(n?'':' disabled')+'>'+(n?n+' al, '+F(n*u):F(u)+' akçe')+'</button></div>';}).join('')||'<p>Bu hafta gönüllü kalmadı.</p>')+'</div><p class="me">'+E(mes)+'</p></div>';}
/* ---------- menü ---------- */
function rozet(q){var e=document.querySelector(q),n=e&&(e.textContent||'').match(/\d+/);return n?'<i class="rz">'+n[0]+'</i>':'';}
function menuHTML(){var m=function(k,i,t,r){return '<button data-hk="m:'+k+'"><span class="yv">'+ic(i)+(r||'')+'</span>'+t+'</button>';};
 if(men==='ara')return '<div class="ic">'+bas('Yer ara','m:ana',kap())+'<input id="hk103q" type="search" placeholder="Şehir ya da kale" aria-label="Yer ara" autocomplete="off" value="'+E(ara)+'"><div id="hk103l" style="margin-top:8px">'+araHTML()+'</div></div>';
 return '<div class="ic">'+bas('Menü','',kap())+'<div class="iz">'+m('karakter','kisi','Karakter',rozet('#nav .bc54r'))+m('envanter','canta','Envanter')+m('ordu','ordu','Ordu')+m('krallik','tac','Krallık')+m('gorev','gorev','Görevler',rozet('#gd213 i,#gd213 b'))+m('ara','ara','Yer ara')+m('ben','ben','Bana dön')+m('ayar','ayar','Ayarlar')+'</div><button class="es" data-hk="m:eski">Haritanın öteki düğmeleri</button></div>';}
function araHTML(){var q=ara.trim().toLocaleLowerCase('tr'),B=dene(function(){return S.poz218||CITIES[S.sehir];},{x:0,y:0}),uz=function(p){return Math.hypot(p.x-B.x,p.y-B.y);},ad=function(p){return String(p.ad).toLocaleLowerCase('tr');};
 var L=Object.keys(CITIES).filter(function(x){return x!==S.sehir||S.poz218;}).map(function(x){return [x,CITIES[x],devlet(x)];});if(q)Object.keys(YER).forEach(function(y){var Y=YER[y];if(Y.tur==='koy'&&Y.ad&&CITIES[Y.c])L.push([y,Y,CITIES[Y.c].ad+' yakını']);});
 L=L.filter(function(a){return !q||ad(a[1]).indexOf(q)>=0;}).sort(function(a,b){return (q?(ad(b[1]).indexOf(q)===0)-(ad(a[1]).indexOf(q)===0):0)||uz(a[1])-uz(b[1]);}).slice(0,5);
 return L.map(function(a){return '<div class="sr"><span><b>'+E(a[1].ad)+'</b><small>'+E(a[2])+'</small></span><button class="ok" data-hk="g:'+E(a[0])+'">Göster</button></div>';}).join('')||'<p>Böyle bir yer yok.</p>';}
function menuAc(k){men=k;onz=null;oda=null;if(S.aktif&&S.aktif.tur==='yol'&&!S.aktif.bekle218&&!beklet){var b=document.querySelector('#sd218h [data-sd="dur"]');if(b){b.click();beklet=true;}}ciz();}
function menuKapat(surdur){men=null;if(beklet&&surdur!==false){beklet=false;var b=document.querySelector('#sd218h [data-sd="dur"]');if(b&&S.aktif&&S.aktif.bekle218)b.click();}beklet=false;ciz();}
/* ---------- çizim ---------- */
function yazdir(o,h){if(o.__k103===h&&o.querySelector('.hk103'))return;var y=o.querySelector('.ky'),t=y?y.scrollTop:0,dk=y&&y.dataset.k,var_=o.querySelector('.hk103'),n;if(var_)n=var_;else{n=document.createElement('div');n.className='k hk103';n.setAttribute('role','dialog');o.appendChild(n);}
 o.__k103=h;n.innerHTML=h;y=n.querySelector('.ky');if(y&&t&&y.dataset.k===dk)y.scrollTop=t;}
function ciz(){var o=$('hk103'),ok=sade()&&ekr(),h='';if(!ok||S.enc||S.savas||S.duello||S.yerOlay){onz=null;if(men!==null)men=null;if(!ok)oda=null;}
 if(ok){if(men)h=menuHTML();else if(onz&&!S.aktif)h=onizHTML();else onz=null;}
 var s=$('sm36');if(s&&ok&&!h){var es=s.querySelector('.k:not(.hk103)'),X=s.__ek||(s.__ek={});
   /* eski menü gizli durur; öteki parçaların ona eklediği düğmeler (kuşatma, panayır) buraya taşınır */
   if(s.__h!==X.h){X.h=s.__h;X.ks=null;}['ks','pan99k'].forEach(function(k){var e=es&&es.querySelector('.'+k);if(e)X[k]=e;});if(X.pan99k&&!X.pan99k.isConnected)X.pan99k=null;
   yazdir(s,oda==='pazar'?pazarHTML():oda==='asker'?askerHTML():sehirHTML());var i=s.querySelector('.hk103 .ic');
   if(i)['pan99k','ks'].forEach(function(k){i.querySelectorAll('.'+k).forEach(function(e){if(e!==X[k]||oda)e.remove();});if(X[k]&&!oda&&X[k].parentNode!==i)i.appendChild(X[k]);});}
 else if(!s)oda=null;
 if(s)s.style.display=h?'none':'';
 if(!h){if(o)o.remove();}else{if(!o){o=document.createElement('div');o.id='hk103';document.body.appendChild(o);}if(!(men==='ara'&&o.querySelector('#hk103q')))yazdir(o,h);}
 document.body.classList.toggle('hk103a',!!(h||s&&ok));sus();}
/* üst şerit ve yol düğmeleri: emoji yerine yumuşak ikon */
function sus(){var a=$('h3st'),m=$('h3mn');if(a&&a.__h&&a.__k103!==a.__h){a.innerHTML=a.__h.replace('💰',ic('kese')).replace('🛡',ic('kalkan')).replace('🍞',ic('ekmek'));a.__k103=a.__h;a.classList.remove('dar');if(m&&a.getBoundingClientRect().right>m.getBoundingClientRect().left-6)a.classList.add('dar');}
 if(m&&m.__h&&m.__k103!==m.__h){m.innerHTML=ic('men')+(m.__h.indexOf('<i>')>=0?'<i></i>':'');m.__k103=m.__h;}
 document.querySelectorAll('#sd218h button').forEach(function(b){var t=b.textContent,k=t==='▶'?'oyna':t==='⏸'?'dur':t==='⏩'?'hiz':t==='⛺'?'cad':'';if(k&&document.body.classList.contains('h3sade')){b.innerHTML=ic(k)+'<span style="display:none">'+t+'</span>';}});}
function kap2(){oda=null;UI.sm36=null;}
/* ---------- dokunuş ---------- */
function son(){dene(function(){kaydet();});render();}
function tik(k){var i=k.indexOf(':'),a=i<0?k:k.slice(0,i),v=i<0?'':k.slice(i+1),r,x=S.sehir;
 if(a==='kapat'){if(men)return menuKapat();if(onz)onzKapat();else kap2();return render();}
 if(a==='git'){var h=onz;onz=null;if(CITIES[h]){S.hedef=h;S.hedefYer=null;}else S.hedefYer=h;return _y(true);}
 if(a==='don'){oda=null;mes='';return ciz();}
 if(a==='o'){oda=v;mes='';return ciz();}
 if(a==='k'){kat=v;return ciz();}
 if(a==='n'){adet=+v;return ciz();}
 if(a==='a'){var w=MALLAR[v].w,yer=MALLAR[v].kap||!(w>0)?999:Math.floor((kapasite()-yuk())/w+1e-6),n=Math.min(adet,yer);if(n<1)bil('Yükün dolu.');else{var n0=S.stok[v]||0;r=al(v,n);if((S.stok[v]||0)===n0)bil(S.para<alis1(x,v)?'Akçen yetmiyor.':'Pazarda kalmadı.');else if(n>1)bil((S.stok[v]-n0)+' '+MALLAR[v].br+' aldın.');}return son();}
 if(a==='s'){var p0=S.para,s0=S.stok[v]||0;sat(v,Math.min(adet,s0));bil(s0-(S.stok[v]||0)+' '+MALLAR[v].br+' sattın, '+F(S.para-p0)+' akçe.');return son();}
 if(a==='t'){var A=orduSay();topla(v,5);bil(orduSay()>A?(orduSay()-A)+' asker sancağına yazıldı.':'Asker yazılamadı.');return son();}
 if(a==='gir'){oda=null;UI.sm36=null;UI.sm36don=0;var b=document.createElement('span');b.setAttribute('data-a','sehreDon');document.body.appendChild(b);b.click();b.remove();return;}
 if(a==='g'){men=null;beklet=false;ara='';var Y=CITIES[v]||YER[v];dene(function(){var g=window.__glHarita,z=Math.max(g.cam.z,20);g.cam.z=z;g.cam.x=g.host.clientWidth/2-Y.x*z;g.cam.y=g.host.clientHeight*.36-Y.y*z;});
  if(S.aktif)return ciz();if(CITIES[v]&&v===S.sehir&&!S.poz218)return ciz();if(CITIES[v]){S.hedef=v;S.hedefYer=null;}else{S.hedefYer=v;S.hedef=null;}onz=v;UI.sm36=null;return render();}
 if(a==='m'){if(v==='ana'||v==='ara'){men=v;ara='';ciz();return;}
  if(v==='ben'){menuKapat();dene(function(){window.__glHarita.takipEt();});return;}
  if(v==='eski'){menuKapat();window.__th102.ac();return;}
  men=null;beklet=false;if(v==='gorev'){var q=$('gd213');ciz();if(q)q.click();return;}
  if(v==='ayar'){ciz();var z=document.querySelector('#topbar [data-a="menu"]');if(z)z.click();return;}
  UI.sm36=null;UI.sekme=v;ciz();return render();}}
var yut=0;
/* kart açıkken başka bir şehre ya da kaleye dokunmak kartı yenisiyle değiştirir; boş yere dokunmak yalnız kapatır */
function yerde(e){return dene(function(){var g=window.__glHarita,q=g.host.getBoundingClientRect(),L=Object.keys(CITIES).map(function(x){return CITIES[x];});if(g.cam.z>16)Object.keys(YER).forEach(function(y){if(YER[y].tur==='koy')L.push(YER[y]);});return L.some(function(c){var s=g.ekran(c.x,c.y);return Math.hypot(s[0]+q.left-e.clientX,s[1]+q.top-8-e.clientY)<32;});},false);}
['pointerdown','pointerup','click'].forEach(function(ad){window.addEventListener(ad,function(e){var t=e.target;if(!t||!t.closest||typeof S==='undefined'||!S)return;
 if(ad==='click'){var b=t.closest('.hk103 [data-hk]');if(b){e.stopImmediatePropagation();e.preventDefault();if(!b.disabled)dene(function(){tik(b.dataset.hk);return 1;});return;}
  if(sade()&&t.closest('#h3mn,#h3st')){e.stopImmediatePropagation();e.preventDefault();if(men)menuKapat();else menuAc('ana');return;}}
 if(t.closest('#glm')){if(ad==='pointerup')harT=performance.now();if(ad==='pointerdown')yon=!!(S.aktif&&S.aktif.tur==='yol');if(ad==='pointerdown'&&sade()&&(men||(onz||$('sm36'))&&!yerde(e))){yut=1;if(men)menuKapat();else{if(onz)onzKapat();else kap2();render();}}if(yut){e.stopPropagation();e.preventDefault();}if(ad==='click')yut=0;else if(ad==='pointerup')setTimeout(function(){yut=0;},60);}},true);});
document.addEventListener('input',function(e){if(e.target&&e.target.id==='hk103q'){ara=e.target.value;var l=$('hk103l');if(l)l.innerHTML=araHTML();}});
var _r=render;render=function(){var x=_r.apply(this,arguments);try{ciz();}catch(e){if(window.console)console.error('hk103',e);}return x;};
setInterval(function(){try{if(sade())sus();else if(document.body.classList.contains('hk103a')||$('hk103'))ciz();}catch(e){}},500);
window.__hk103={ciz:ciz,ac:menuAc,oda:function(v){oda=v;ciz();},yon:function(v){yon=!!v;},get durum(){return {onz:onz,oda:oda,men:men};}};
})();
