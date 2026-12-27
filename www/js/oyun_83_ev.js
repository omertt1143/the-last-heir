/* EV: tek oda (Ömer, 25 Aralık: "hem kendi odan var hem ana ekranı var, aynı işi yapıyorsun"; "yazılar bayağı ufaktı").
   Eskiden dinlenme ve kitaplık "Kendi odan"da, yazışma hem orada hem ana ekranda, elçi kabulündeydi. Artık hepsi evin ilk ekranındadır, her iş tek düğmededir.
   Evi satın alma, kira, oda ekleme ve büyütme "Evin tapusu" sayfasındadır (UI.evSek 'bina'). Kurallar oyun_15'te, kitaplık oyun_16'da, yazışma oyun_54'tedir; burası yalnız düzen ve yazı boyudur. 'oda' artık ana ekrandır. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__ev83||typeof PANEL_YAP==='undefined'||!PANEL_YAP.evim)return;
var d=function(t,ek,ic,ad,alt,kap){return '<button class="evb" data-a="krl" data-t="'+t+'" '+ek+(kap?' disabled':'')+'><i>'+ic+'</i><b>'+ad+'</b><small>'+alt+'</small></button>';};
var KAYIT=/<button class="ekayit"[\s\S]*?<\/button>/;
var geri=function(t){return '<div class="lordalt"><button class="chip" data-a="krl" data-t="evs159" data-k="">←</button><b>'+t+'</b></div>';};
var sayi=function(f,y){try{return f()||0;}catch(e){return y||0;}};
function ana(e){var dis=!!S.aktif,GL=window.__gl159,yeni=sayi(function(){return GL.okunmamis();}),bek=sayi(function(){return GL.GL().filter(function(g){return g.cevapGerek&&!g.cevaplandi;}).length;}),
  mek=sayi(function(){return Object.keys(S.yz54.th).filter(function(k){return S.yz54.th[k].mek;}).length;}),kt=sayi(function(){return (S.kitaplar||[]).filter(function(x){return (S.okunan||[]).indexOf(x)<0;}).length;}),C=(S.cocuklar||[]).length,td=e.tadilat;
  var tapu=td?'tadilat · '+Math.max(0,td.bit-S.gun)+' gün kaldı':e.kira?(e.gecik?e.gecik+' gündür kira borcun var':'kiralık'):'oda ekle, büyüt';
  return (window.__evh99?window.__evh99.kars():'')+'<div class="ev83">'+d('evd159','data-n="1"','🛏','Dinlen','1 gün, iyileş',dis)+d('evd159','data-n="3"','🏠','Evde kal','3 gün'+(S.es?' · eşinle':''),dis)+
   d('fl54','','💌','Yazışmalar',mek?mek+' mektup bekliyor':'mektup yaz, oku')+d('evt160','data-k="harem"','💍','Aile',(S.es?'eşin':'evlen, yuva kur')+(C?' · '+C+' çocuk':''))+
   d('evs159','data-k="kabul"','🕊','Ulaklar',yeni?yeni+' yeni haber':bek?bek+' cevap bekliyor':'lordlara haber')+d('kt170','data-k="raf"','📚','Kitaplık',kt?kt+' okunacak kitap':'raflarına bak')+
   d('evt160','data-k="defter"','📜','Defter','gelir ve gider')+d('evs159','data-k="bina"','🔑','Evin tapusu',tapu)+
   (e.calisma?d('evs159','data-k="calisma"','🗄','Çalışma odası','para, tapular, bilgiler'):'')+'</div>';}
var _p=PANEL_YAP.evim;PANEL_YAP.evim=function(){var e=S.ev2;if(!e||e.c!==S.sehir)return String(_p.apply(this,arguments)||'').replace(KAYIT,'');
  if(UI.evSek==='oda')UI.evSek=null;var sek=UI.evSek;if(!sek)return ana(e);
  if(sek==='bina')return geri('🔑 Evin tapusu')+'<div class="bina83">'+window.__mk159.evHTML(S.sehir)+'</div>';
  var h=String(_p.apply(this,arguments)||'').replace(KAYIT,'');
  if(sek==='kabul')h=h.replace('🕊 Elçi kabulü','🕊 Ulak ve elçiler')+'<div class="chips tilegrid"><button class="chip" data-ekayit="1">📚 Eski haberler<small>son kırk haber</small></button></div>';
  return h;};
window.__ev83={ana:ana};
if(typeof document==='undefined'||!document.head||!document.createElement)return;
var st=document.createElement('style');st.textContent=
'#app#app .ev83{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:10px 4px 4px}#app#app .ev83 .evb{display:grid;grid-template-columns:30px 1fr;grid-template-rows:auto auto;align-content:center;column-gap:8px;row-gap:1px;text-align:left;min-height:68px;padding:9px 11px;margin:0;border-radius:13px;border:1px solid var(--accent,#e6bd62);background:var(--card,#12305f);color:var(--fg,#f4efe2);font:inherit}'+
'#app#app .ev83 .evb i{grid-row:1/3;font-style:normal;font-size:25px;align-self:center;justify-self:center;line-height:1}#app#app .ev83 .evb b{font-size:16.5px;font-weight:600;line-height:1.2;align-self:end}#app#app .ev83 .evb small{display:block!important;font-size:13.5px;line-height:1.25;color:var(--muted,#b9c4dc);font-weight:400;align-self:start}#app#app .ev83 .evb:last-child:nth-child(odd){grid-column:1/3}#app#app .ev83 .evb:disabled{opacity:.5}'+
'#app#app .bina83 .note{font-size:15.5px!important;line-height:1.45}#app#app .bina83 .chip,#app#app .win .lordalt~.chips .chip{font-size:15.5px!important;min-height:58px!important}#app#app .bina83 .chip small,#app#app .win .lordalt~.chips .chip small{font-size:13.5px!important}'+
/* aile ekranı: yazılar okunur boyda */
'#app#app .a52{font-size:16px}#app#app .a52 small{font-size:14px}#app#app .a52s b{font-size:14.5px}#app#app .a52d p>b{font-size:19px}#app#app .a52 .a52n,#app#app .a52 .a52p,#app#app .a52c{font-size:15px}#app#app .a52k li{font-size:15.5px}#app#app .a52b b{font-size:15.5px}#app#app .a52b em{font-size:13.5px}#app#app .a52l .a52b b{font-size:17px}#app#app .a52l .a52b em{font-size:14.5px}#app#app .a52 .a52b5{font-size:16px}#app#app .a52t li{font-size:16px}#app#app .a52ad em,#app#app .a52e em{font-size:15px}#app#app .a52i dt{font-size:16px}#app#app .a52i dd{font-size:15px}';
document.head.appendChild(st);
})();
