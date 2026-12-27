/* CASUSLUK (window.__cs91, durum S.cs91 {şehir: 1 = kapı nöbetçisi satın alındı}). Handaki muhbir (oyun_23, S.is235.m[şehir] = tutulduğu gün) artık kuşatmaya da yarar:
   HABER gün sonra ambarı ve yardım ordusunu bildirir (kuşatma keşif yapılmış başlar), KAPI gün sonra kapı nöbetçisi satın alınabilir; ablukada "Adamın kapıyı açsın" düğmesi çıkar.
   Muhbirin ne kadar saklanacağı zar değildir: gizlilik ve izsürme becerisi belirler, gün sayısı yazar. Yakalanırsa beyle ilişki −10. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__cs91)return;
var HABER=6,KAPI=18,DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body;
var D=function(){return S.cs91=S.cs91||{};},M=function(){var i=S.is235=S.is235||{m:{},s:null};i.m=i.m||{};return i.m;},bec=function(k){return Math.floor((S.beceri||{})[k]||0);},cAd=function(c){return (CITIES[c]||{}).ad||'';},b=function(c){return (CITY_EK[c]||{}).b||1;},fm=function(n){return Math.round(n).toLocaleString('tr-TR');},es=function(x){return String(x==null?'':x).replace(/[&<>"]/g,'');};
var GIZ=function(){return bec('gizlilik')+bec('izsurme');},saklan=function(c){return Math.round(24+GIZ()*.8-b(c)*3);},gunu=function(c){var g=M()[c];return g==null?-1:S.gun-g;},gerek=function(c){return 20+b(c)*20;},bedel=function(c){return 200+b(c)*150;};
var duser=function(c){return !kimin(c)&&gunu(c)>saklan(c);/* kendi şehrinde seni soracak bey yok */},var_=function(c){return M()[c]!=null;};
var kimin=function(c){try{return sahipOf(c)==='oyuncu';}catch(e){return false;}};
function kapiEngel(c){if(!var_(c))return 'önce muhbir tut';if(gunu(c)<KAPI)return (KAPI-gunu(c))+' gün sonra';if(GIZ()<gerek(c))return 'gizlilik ve izsürme toplamı '+gerek(c)+' olmalı, sende '+GIZ();if(S.para<bedel(c))return fm(bedel(c)-S.para)+' akçe eksik';return '';}
function kapiAl(c){if(D()[c]||kapiEngel(c))return null;S.para-=bedel(c);D()[c]=1;kazan('gizlilik',14);return '🗝 Kapı nöbetçisi keseyi saymadı. “Üç kere öksürürsün” dedi, “ben de uyumuş olurum.”';}
/* kuşatma başlarken içerideki adam konuşur */
function basla(){var K=S.kusatma,c=K&&K.sehir;if(!c||K.cs91!=null||!var_(c)||gunu(c)<HABER)return;K.cs91=D()[c]?1:0;K.kesif=true;K.gorYemek=true;K.kayit.unshift('🕵 Muhbirin içeriden yazdı: ambarın ve yardım yolunun hâlini biliyorsun.'+(K.cs91?' Kapıdaki nöbetçi de senin.':''));}
{var _sk=sehirKusatBas;sehirKusatBas=function(){var r=_sk.apply(this,arguments);try{basla();}catch(e){if(window.console)console.error('cs91',e);}return r;};}
/* kInit keşfi ilk gün sıfırlar: muhbirin bilgisi kalır */
{var _kg=kusGun;kusGun=function(){var r=_kg.apply(this,arguments);var K=S.kusatma;if(K&&K.cs91!=null)K.kesif=true;return r;};}
var hazir=function(K){return !!(K&&K.cs91===1&&K.gun>=1&&!K.bitti);};
function kapiAc(K){if(!hazir(K))return '';K.cs91=2;delete D()[K.sehir];delete M()[K.sehir];var c=window.__kc216f.C(K);c.kapi=0;K.sur=window.__kc216f.hesapSur(c);K.moral=Math.max(5,Math.round(K.moral-15));kazan('gizlilik',20);K.kayit.unshift('🗝 Gece yarısı üç öksürük. Kapı içeriden aralandı.');return 'Kapı içeriden açıldı. Şehre girebilirsin.';}
{var _gi=gunIsle;gunIsle=function(){var r=_gi.apply(this,arguments);try{var d=S&&S.cs91;if(d)Object.keys(d).forEach(function(c){if(!var_(c)||kimin(c))delete d[c];});}catch(e){}return r;};}
window.__cs91={D:D,saklan:saklan,duser:duser,kapiEngel:kapiEngel,kapiAl:kapiAl,basla:basla,hazir:hazir,kapiAc:kapiAc,gerek:gerek,HABER:HABER,KAPI:KAPI};
if(!DOM)return;
var msj='';
function ciz(){var o=document.getElementById('cs91');if(!o)return;var c=S.sehir,v=var_(c),g=gunu(c),d=function(k,i,a,s,x){return '<button type="button" data-cs91="'+k+'"'+(x?' disabled':'')+'><i>'+i+'</i><span><b>'+a+'</b><small>'+s+'</small></span></button>';},t=function(ok,m){return '<p>'+(ok?'✅ ':'▫️ ')+m+'</p>';};
  var h='<div class="k"><header><b>🕵 '+es(cAd(c))+' muhbiri</b><button type="button" data-cs91="kapat" aria-label="Kapat">✕</button></header><div style="height:118px;border-radius:12px;background:url(kart/arka/muhbir_gece.jpg) 50% 53%/cover"></div>'+(msj?'<p class="m">'+es(msj)+'</p>':'');
  if(!v)h+='<p>Hancının yeğeni kulağını kiraya veriyor. Buradan gelen haberler kesinleşir. Şehri bir gün kuşatırsan içeride adamın olur.</p>'+d('tut','🪙','Muhbir tut','15 akçe, sonra haftada 15',S.para<15);
  else{var sk=saklan(c)-g,en=kapiEngel(c),al=!!D()[c];h+='<p>'+(g?g+' gündür':'Bugünden beri')+' içeride. '+(kimin(c)?'Şehir senin, saklanmasına gerek yok.':sk>0?'Becerinle en çok <b>'+sk+' gün</b> daha saklanır.':'Her an yakalanabilir.')+'</p>'+t(true,'Şehrin haberleri kesin')+t(g>=HABER,g>=HABER?'Kuşatırsan ambarı ve yardım ordusunu bilirsin':HABER-g+' gün sonra ambarı ve yardım yolunu öğrenir');
    h+=al?t(true,'Kapı nöbetçisi senin: kuşatmada kapıyı açar'):kimin(c)?'':d('kapi','🗝','Kapı nöbetçisini satın al · '+fm(bedel(c))+' akçe',en||'kuşatmada kapıyı içeriden açar',!!en);h+=d('birak','🚪','Muhbiri geri çek','yakalanmadan çıksın');}
  o.innerHTML=h+'</div>';}
function ac(){msj='';var o=document.getElementById('cs91');if(!o){o=document.createElement('div');o.id='cs91';o.className='pn88';document.body.appendChild(o);}ciz();}
function kapa(){var o=document.getElementById('cs91');if(o)o.remove();}
window.addEventListener('click',function(ev){var x=ev.target.closest&&ev.target.closest('[data-cs91]');if(!x){if(ev.target.id==='cs91'){ev.stopImmediatePropagation();kapa();}return;}ev.preventDefault();ev.stopImmediatePropagation();if(x.disabled||!S)return;var k=x.dataset.cs91,c=S.sehir,r=null;
  if(k==='ac')return S.aktif?null:ac();if(k==='kapat')return kapa();
  if(k==='tut'&&!var_(c)&&S.para>=15){S.para-=15;M()[c]=S.gun;r='Hancının yeğeni başını salladı: “Ben zaten herkesi dinlerim, bari biri para versin.”';}else if(k==='birak'){delete M()[c];delete D()[c];r='Muhbirin bohçasını alıp sessizce çıktı.';}else if(k==='kapi')r=kapiAl(c);
  if(r){msj=r;gunlukYaz('🕵 '+cAd(c)+': '+r);}kaydet();render();ciz();},true);
{var _r=render;render=function(){var x=_r.apply(this,arguments);try{if(document.getElementById('cs91')&&(!S||S.ekran!=='oyun'||S.panel!=='han'))kapa();}catch(e){}return x;};}
})();
