/* LİMAN (window.__lm87, durum S.lm87 {t tehdit {id,ad,guc,bit,c}, son, esl}): denizi oyunun öteki işlerine bağlar.
   · Haritadaki "Limana git" artık küçük bir liman penceresi açar: deniz kervanı, filo ve tersane, korsan haberi.
   · Deniz kervanı kara kervanının 2,5 katıdır (iskelen varsa ucuzu eski emlak düğmesindedir), kârı daha iyidir. Kayıt eski gemi kervanıdır (S.kervanlar, gemi:true).
   · Korsan gizli bir yüzde değildir: reisi, gücü ve günü yazar. Filonu yollarsın, haraç verirsin, yolu uzatırsın ya da denize açılıp korsanı kendin batırırsın (oyun_60 savas). Süre dolunca güçlü olan kazanır, zar yoktur.
   · Şehrindeki tersane anıtı (anit.donanma) filonun gücünü artırır, deniz kervanını ucuzlatır.
   · Liman şehri kuşatılınca filon denizi kapatır: ambar çabuk biter. Filon yoksa kaleye denizden erzak gelir. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__lm87)return;
var DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body;
var LIM=['istanbul','izmir','selanik','trabzon','kefe','venedik','zara','kandiye','cenova','napoli','marsilya'],AGR={kalyata:10,kadirga:23,kalyon:48};
var D=function(){return S.lm87=S.lm87||{};},cl=function(v,a,b){return Math.max(a,Math.min(b,v));},cAd=function(c){return (CITIES[c]||{}).ad||'';},fm=function(n){return Math.round(n).toLocaleString('tr-TR');},es=function(x){return String(x==null?'':x).replace(/[&<>"]/g,'');};
var bil=function(m){gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m:m});S.raporlar=S.raporlar.slice(0,14);if(window.__sy79&&!(DOM&&document.getElementById('lm87')))window.__sy79.bil(m);/* pencere açıksa orada yazar */};
var tersane=function(){var M=S.mulk||{};return Object.keys(M).filter(function(c){return M[c].anit&&M[c].anit.donanma;}).length;};
var gemiler=function(){return ((S.dnz&&S.dnz.l&&S.dnz.l.L)||[]).filter(function(g){return g.f;});};
/* filonun gücü: gemi boyu × sağlamlık × geliştirme; denizcilik ve tersane artırır */
function guc(){var g=gemiler().reduce(function(a,x){var v=x.sev||{},n=Object.keys(v).reduce(function(t,k){return t+(v[k]||0);},0);return a+(AGR[x.tip]||10)*(.3+.7*(x.gov==null?1:x.gov))*(1+n*.05);},0);return Math.round(g*(1+((S.beceri||{}).denizcilik||0)/600)*(1+.25*Math.min(2,tersane())));}
var BEDEL=function(){return Math.round(KERVAN_BEDEL*2.5*(tersane()?.8:1)/100)*100;};
var denizK=function(){return (S.kervanlar||[]).filter(function(k){return k.gemi;});},bul=function(id){return (S.kervanlar||[]).filter(function(k){return k.id===id;})[0];};
/* ---------------- deniz kervanı ---------------- */
function neden(){if(S.aktif)return 'Yoldayken olmaz';if(nam()<1)return 'Önce biraz nam kazan';if((S.kervanlar||[]).length>=kervanMax())return 'Namınla en çok '+kervanMax()+' kervan';if(S.para<BEDEL())return fm(BEDEL()-S.para)+' akçe eksik';return '';}
function kur(){var c=S.sehir;if(LIM.indexOf(c)<0||neden())return null;var b=BEDEL();S.para-=b;S.kervanlar=S.kervanlar||[];var ad=rnd(kulIsim(c).t),kv={id:'gm'+S.gun+'_'+Math.floor(Math.random()*1e5),ad:ad,ev:c,muh:15,from:c,top:0,sefer:0,bas:S.gun,gemi:true};kervanHedef(kv);S.kervanlar.push(kv);kazan('denizcilik',4);gunlukYaz(cAd(c)+' limanından bir deniz kervanı çıkardın; kaptanı '+ad+'.');
  return '⛵ '+ad+' kaptanın gemisi '+fm(b)+' akçeye donandı. İlk yük '+MALLAR[kv.g].ad.toLocaleLowerCase('tr')+', ilk liman '+cAd(kv.to)+', '+kv.toplamGun+' gün.';}
{var _kh=kervanHedef;kervanHedef=function(kv){var r=_kh.apply(this,arguments);if(kv&&kv.gemi)kv.kar=Math.round(kv.kar*1.35*(D().uz===kv.id?.6:1));return r;};}
var KOR=['Kızıl Yani','Tek Kürek Matteo','Deli Mercan','Sarı Dragut','Şahin Niko','Kör Lorenzo'];
/* süre, oyuncunun en yakın limana varabileceği kadardır: Kazan'dan liman 17 gün, on gün yetmiyordu (28 Aralık) */
function yolSure(){try{var a=S.aktif&&S.aktif.tur==='yol'?S.aktif:null,c=a&&CITIES[a.to]?a.to:S.sehir,kal=a?Math.ceil((a.gun||0)*(1-(a.p||0))):0;if(!CITIES[c])return 14;return Math.min(40,kal+Math.min.apply(null,LIM.map(function(l){return l===c?0:hamGun(c,l);})));}catch(e){return 10;}}
function tehditGun(){var d=D(),t=d.t;if(t){var k0=bul(t.id);if(!k0){d.t=null;return;}if(S.gun>=t.bit)coz();
  else if(!t.h&&t.bit-S.gun<=3&&k0.muh<t.guc){t.h=1;bil('🏴‍☠️ '+t.ad+' yaklaştı: '+(t.bit-S.gun)+' gün sonra '+window.ekle(k0.ad,'in')+' gemisini alacak. Bir limana uğra.');}return;}
  if(S.gun-(d.son||-99)<28)return;var L=denizK().filter(function(k){return k.sefer>=1;});if(!L.length)return;if(d.bas==null){d.bas=S.gun;return;}if(S.gun-d.bas<12)return;
  var k=L[Math.floor(S.gun/28)%L.length],i=(d.n||0);d.n=i+1;d.son=S.gun;d.bas=null;d.t={id:k.id,ad:KOR[i%KOR.length],guc:Math.round(16+Math.min(90,i*7)+nam()*3),bit:S.gun+Math.max(10,yolSure()+4)};
  bil('🏴‍☠️ '+d.t.ad+' adlı korsan, '+window.ekle(k.ad,'in')+' gemisinin peşinde. '+(d.t.bit-S.gun)+' günün var, bir limana uğra.'+(k.muh<d.t.guc&&d.t.guc<=40?' Gemide '+k.muh+' muhafız var, '+Math.ceil(d.t.guc/5)*5+' olursa korsanı püskürtür.':''));}
function kapat(m,iyi){D().t=null;D().son=S.gun;bil(m);if(iyi)try{itibarEkle(4);kazan('denizcilik',8);}catch(e){}return m;}
function coz(){var t=D().t,k=bul(t.id);if(k.muh>=t.guc)return kapat('⛵ '+t.ad+' saldırdı ama geminin '+k.muh+' muhafızı onu püskürttü.',1);S.kervanlar.splice(S.kervanlar.indexOf(k),1);return kapat('🔥 '+t.ad+' '+window.ekle(k.ad,'in')+' gemisini ele geçirdi. Gemi de yük de gitti.');}
function filoYolla(){var t=D().t;if(!t)return null;var g=guc();if(g<t.guc)return 'Filonun gücü '+g+', korsanınki '+t.guc+'. Kaptanların başını salladı: bu iş için ya gemi gerek ya tamir.';
  var pay=t.guc/Math.max(g,1);gemiler().forEach(function(x){x.gov=Math.max(.15,(x.gov==null?1:x.gov)-.3*pay);});var o=Math.round(t.guc*14);S.para+=o;return kapat('⚓ Filon '+t.ad+' korsanını buldu ve dağıttı. '+fm(o)+' akçelik ganimet geldi, gemiler biraz yara aldı.',1);}
var harac=function(){var t=D().t;return t?Math.round(t.guc*32/10)*10:0;};
function oduyor(){var t=D().t,h=harac();if(!t||S.para<h)return null;S.para-=h;return kapat('🪙 '+t.ad+' '+fm(h)+' akçeyi aldı, yelkenini çevirdi. Bu suları bir süre unutur.');}
function uzat(){var t=D().t,k=t&&bul(t.id);if(!k)return null;k.kalan+=8;k.toplamGun+=8;k.kar=Math.round(k.kar*.5);return kapat('🧭 '+k.ad+' kaptan açıktan dolaşacak: sekiz gün daha uzun yol, yarı kâr, korsansız deniz.');}
/* denizde korsan yenince peşindeki tehdit de biter */
if(window.__dnz&&window.__dnz.api){var _ds=window.__dnz.api.savas;window.__dnz.api.savas=function(o){var r=_ds.apply(this,arguments);try{if(o&&o.s==='zafer'&&o.kul==='kor'&&D().t)kapat('⚓ '+D().t.ad+' senin batırdığın filonun içindeydi. Deniz kervanın artık rahat.',1);}catch(e){if(window.console)console.error('lm87',e);}return r;};}
/* ---------------- kuşatma: liman ablukası ---------------- */
var gerek=function(c){return 14+((CITY_EK[c]||{}).b||1)*9;};
function kusLiman(K,n){var c=K.sehir;if(!c||LIM.indexOf(c)<0||K.bitti||K.yemek==null)return;var g=guc(),kap=g>=gerek(c);K.dn87=(K.dn87||0)+n;var a=Math.floor(K.dn87/2);K.dn87-=a*2;if(kap)K.yemek-=a;else if(K.yemek>0)K.yemek+=a;
  if(K.dl87!==(kap?1:2)){K.dl87=kap?1:2;K.kayit.unshift(kap?'⚓ Filon limanın ağzını kapattı: kaleye denizden erzak girmiyor.':'🌊 Liman açık: kaleye geceleri denizden erzak giriyor. Filonun gücü '+g+', kapatmak için '+gerek(c)+' gerek.');K.kayit=K.kayit.slice(0,8);}}
{var _kz=kusGun;kusGun=function(){var K=S.kusatma,g0=K&&K.gun||0,r=_kz.apply(this,arguments);try{if(K&&S.kusatma===K&&K.gun>g0)kusLiman(K,K.gun-g0);}catch(e){if(window.console)console.error('lm87 kus',e);}return r;};}
{var _gi=gunIsle;gunIsle=function(){var r=_gi.apply(this,arguments);try{if(S&&S.ekran==='oyun')tehditGun();}catch(e){if(window.console)console.error('lm87',e);}return r;};}
/* Görevler: süresi olan haber yeriyle ve günüyle durur */
if(window.__sade228){var _sd=window.__sade228;window.__sade228=function(L){try{var t=D().t,k=t&&bul(t.id);if(k)L=L.concat([{ik:'🏴‍☠️',b:'Korsan · '+Math.max(0,t.bit-S.gun)+' gün',m:t.ad+' gemini kovalıyor',ip:'Bir limana git: filonu yolla ya da haraç ver',k:Math.max(0,t.bit-S.gun)}]);}catch(e){}return _sd.call(this,L);};}
window.__lm87={D:D,guc:guc,kur:kur,BEDEL:BEDEL,gerek:gerek,filoYolla:filoYolla,oduyor:oduyor,uzat:uzat,harac:harac,tehditGun:tehditGun,ac:ac,neden:neden,LIM:LIM};
/* ---------------- liman penceresi ---------------- */
var msj='';
function ciz(){var o=document.getElementById('lm87');if(!o)return;var t=D().t,k=t&&bul(t.id),c=S.sehir,g=guc(),n=neden(),L=denizK(),b=function(v,i,a,s,d){return '<button type="button" data-lm87="'+v+'"'+(d?' disabled':'')+'><i>'+i+'</i><span><b>'+a+'</b><small>'+s+'</small></span></button>';};
  var h='<div class="k"><header><b>⚓ '+es(cAd(c))+' limanı</b><button type="button" data-lm87="kapat" aria-label="Kapat">✕</button></header>';
  if(msj)h+='<p class="m">'+es(msj)+'</p>';
  if(k)h+='<div class="kr"><p><b>'+es(t.ad)+'</b> '+es(window.ekle(k.ad,'in'))+' gemisini kovalıyor. Gücü '+t.guc+', '+Math.max(0,t.bit-S.gun)+' gün kaldı. Gemide '+k.muh+' muhafız var.</p>'+b('filo','⚔','Filonu yolla','senin gücün '+g+(g<t.guc?', yetmez':''),g<t.guc)+'<div class="iki">'+b('harac','🪙','Haraç ver',fm(harac())+' akçe',S.para<harac())+b('uzat','🧭','Yolu uzat','sekiz gün geç, yarı kâr')+'</div></div>';
  if(window.__mv92){var mn=window.__mv92.not('liman');if(mn)h+='<p>'+es(mn)+'</p>';}
  /* korsan varken yeni gemi düğmesi saklanır: küçük telefonda pencere taşıyordu */if(!k)h+=b('kur','⛵','Deniz kervanı kur · '+fm(BEDEL())+' akçe',n||'kara kervanından pahalı, kârı daha iyi',!!n);
  h+=L.slice(0,3).map(function(x){return '<p class="kv">⛵ <b>'+es(x.ad)+'</b> '+es(cAd(x.from))+' → '+es(cAd(x.to))+' · '+x.kalan+' gün · toplam '+fm(x.top||0)+' akçe</p>';}).join('');
  h+=b('deniz','🚢',gemiler().length?'Filon ve tersane':'Gemi al, tersaneye gir',gemiler().length?gemiler().length+' gemi · güç '+g+' · denize açıl':'korsan avla, kervanını koru, liman kapat');
  o.innerHTML=h+'</div>';}
function ac(){if(!DOM)return;msj='';var o=document.getElementById('lm87');if(!o){o=document.createElement('div');o.id='lm87';document.body.appendChild(o);}ciz();}
function kapa(){var o=document.getElementById('lm87');if(o)o.remove();}
if(!DOM)return;
window.addEventListener('click',function(ev){var e=ev.target.closest&&ev.target.closest('[data-sm36="deniz"]');if(e&&S&&!S.aktif){ev.preventDefault();ev.stopImmediatePropagation();ac();return;}
  var b=ev.target.closest&&ev.target.closest('[data-lm87]');if(!b){if(ev.target.id==='lm87'){ev.stopImmediatePropagation();kapa();}return;}ev.preventDefault();ev.stopImmediatePropagation();if(b.disabled)return;var v=b.dataset.lm87,r=null;
  if(v==='kapat')return kapa();if(v==='deniz'){kapa();window.__dnz.ac();return;}
  r=v==='kur'?kur():v==='filo'?filoYolla():v==='harac'?oduyor():v==='uzat'?uzat():null;if(r)msj=r;kaydet();render();ciz();},true);
{var _r=render;render=function(){var x=_r.apply(this,arguments);try{if(document.getElementById('lm87')&&(!S||S.ekran!=='oyun'||S.aktif||S.mod!=='dunya'))kapa();}catch(e){}return x;};}
var st=document.createElement('style');st.textContent='#lm87 .iki{display:grid;grid-template-columns:1fr 1fr;gap:8px}#lm87 .iki [data-lm87]:not(header button){padding:8px 9px;gap:8px}#lm87{position:fixed;inset:0;z-index:8200;display:flex;align-items:flex-end;justify-content:center;background:rgba(4,12,24,.72);padding:12px 12px calc(16px + env(safe-area-inset-bottom,0px))}#lm87 .k{width:100%;max-width:440px;background:var(--card,#12305f);border:2px solid var(--accent,#e6bd62);border-radius:18px;padding:14px;color:var(--fg,#f4efe2);display:grid;gap:9px;box-shadow:0 14px 40px #000a}#lm87 header{display:flex;justify-content:space-between;align-items:center}#lm87 header b{font-size:21px;color:var(--accent,#e6bd62)}#lm87 header button{width:44px;height:44px;min-height:0;font-size:18px;background:none;border:0;color:inherit}#lm87 p{margin:0;font-size:15.5px;line-height:1.4}#lm87 .m{padding:10px 12px;border-radius:12px;background:#0005}#lm87 .kr{display:grid;gap:8px;padding:12px;border-radius:14px;border:1px solid #c9574a;background:#5a14102e}#lm87 [data-lm87]:not(header button){display:flex;align-items:center;gap:12px;width:100%;min-height:60px;margin:0;padding:8px 14px;text-align:left;font:inherit;color:inherit;border-radius:14px;border:1px solid var(--accent,#e6bd62);background:#0003}#lm87 [data-lm87]:disabled{opacity:.55}#lm87 i{font-style:normal;font-size:24px}#lm87 span b{display:block;font-size:17px}#lm87 span small{display:block;font-size:14px;opacity:.85;margin-top:2px}';document.head.appendChild(st);
})();
