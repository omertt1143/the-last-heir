/* MEVSİMLER (window.__mv92): sefer zamanı düşünülsün. Etki, işe girmeden önce yazar.
   · Erzak kışın pahalı (×1,35), sonbaharda hasattan sonra ucuzdur (×0,85): kışlık alınır.
   · Kışın kuşatmada her gün moral 1 düşer, hastalık hızlanır; kaledekiler ambarı idareli kullanır (3 günde 1 gün kazanırlar).
   · Kışın denizde fırtına vardır: deniz kervanı bir buçuk kat uzun sürer, filon yavaşlar. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__mv92||typeof mevsim!=='function')return;
var mv=function(){try{return mevsim();}catch(e){return 'yaz';}},kis=function(){return mv()==='kis';},SICAK=['kahire','kudus','sam','bagdat'];
var CARP={kis:1.35,sonbahar:.85,yaz:1,ilkbahar:1};
{var _f=fiyat;fiyat=function(c,g){var v=_f.apply(this,arguments);try{var m=MALLAR[g];if(m&&m.kat==='yemek'&&SICAK.indexOf(c)<0&&!(S.rp229z&&!S.rp229serbest))v*=CARP[mv()]||1;}catch(e){}return v;};}
/* kışa ya da bahara kaç gün var (en çok bir yıl ileri bakar) */
function gunVar(m){var g=S.gun,n=0;try{while(n<366){S.gun=g+n;if(mv()===m)return n;n++;}}finally{S.gun=g;}return null;}
/* ---- kuşatma ---- */
{var _k=kusGun;kusGun=function(){var K=S.kusatma,g0=K&&K.gun||0,r=_k.apply(this,arguments);try{if(K&&S.kusatma===K&&!K.bitti&&kis()&&SICAK.indexOf(K.sehir)<0){var n=K.gun-g0;if(n>0){S.asker.moral=Math.max(0,S.asker.moral-n);K.hast=(K.hast||0)+n*.8*(K.tahkim?.5:1);K.mv92=(K.mv92||0)+n;var a=Math.floor(K.mv92/3);K.mv92-=a*3;if(K.yemek>0)K.yemek+=a;
    if(!K.kis92){K.kis92=1;K.kayit.unshift('❄ Kış bastırdı: çadırlarda her gün moral düşüyor, hastalık hızlanıyor. Bahara '+gunVar('ilkbahar')+' gün var.');K.kayit=K.kayit.slice(0,8);}}}}catch(e){if(window.console)console.error('mv92',e);}return r;};}
if(typeof kusatmaSartHTML==='function'){var _s=kusatmaSartHTML;kusatmaSartHTML=function(c){var h=_s.apply(this,arguments);try{if(typeof h==='string'&&SICAK.indexOf(c)<0){var g=kis()?null:gunVar('kis'),m=kis()?'❄ Kış kuşatması: moral her gün düşer, hastalık artar. Bahara '+gunVar('ilkbahar')+' gün.':g!=null&&g<=25?'🍂 Kışa '+g+' gün kaldı, uzun kuşatma kışa sarkar.':'';if(m)h=h.replace('<small>','<small>'+m+' ');}}catch(e){}return h;};}
/* ---- deniz ---- */
{var _h=kervanHedef;kervanHedef=function(kv){var r=_h.apply(this,arguments);try{if(kv&&kv.gemi&&kis()){var y=Math.ceil(kv.toplamGun*1.5);kv.kalan=kv.toplamGun=y;}}catch(e){}return r;};}
if(window.__dnz&&window.__dnz.api){var _v=window.__dnz.api.veri;window.__dnz.api.veri=function(){var o=_v.apply(this,arguments);try{if(kis())o.hizC=(o.hizC||1)*.8;}catch(e){}return o;};}
/* limandaki ve pazardaki tek satır */
var not=function(yer){if(yer==='liman')return kis()?'❄ Kış denizi fırtınalı: yollar bir buçuk kat uzun, bahara '+gunVar('ilkbahar')+' gün.':'';if(SICAK.indexOf(S.sehir)>=0)return '';return kis()?'❄ Kış: yiyecek üçte bir pahalı, bahara '+gunVar('ilkbahar')+' gün.':mv()==='sonbahar'?'🍂 Hasat vakti: yiyecek ucuz, kışa '+gunVar('kis')+' gün.':'';};
window.__mv92={kis:kis,gunVar:gunVar,not:not,CARP:CARP};
if(typeof document==='undefined'||!document.body||typeof process!=='undefined'&&process.versions&&process.versions.node)return;
var st=document.createElement('style');st.textContent='#app .win .mv92{margin:6px 10px 2px!important;padding:7px 12px!important;border-radius:11px;background:#0003;font-size:14.5px!important;line-height:1.35!important}';document.head.appendChild(st);
{var _pi=panelIcerik;panelIcerik=function(k){var h=_pi.apply(this,arguments);try{if(k==='pazar'&&typeof h==='string'&&!UI.pz51/* yalnız girişte: içeride yazıları küçültmesin */&&!(S.rp229z&&!S.rp229serbest)){var m=not('pazar');if(m)h='<div class="mv92">'+m+'</div>'+h;}}catch(e){}return h;};}
})();
