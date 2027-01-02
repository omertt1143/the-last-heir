/* DÜELLO DENGESİ (window.__dn101; Ömer, 2 Ocak 2027: "zar değil dengeye bağlı; sayı olarak o üstünse düello istemiyor, ben üstünsem kabul ediyor").
   Kural tek yerdedir: kabul(n) → sen ve askerin en az onlar kadarsanız kabul eder. Zar yoktur.
   Haydut reisi (duelloBaslat tip 'reis') reddederse meydan savaşı açılır; askerin yoksa S.savas.tek100 ile tek başına girersin ve doğrudan saflara dalarsın (oyun_100_onsaf).
   Meydan savaşında, savaş başlamadan reis de lord da düelloya çağrılabilir: kazanırsan ordusu dağılır, kaybedersen savaş sensiz ve düşük moralle sürer. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__dn101||typeof duelloBaslat!=='function')return;
const biz=()=>Math.floor(orduSay())+1,ogr=()=>!!(S.rp229z&&!S.rp229serbest),kabul=n=>ogr()||biz()>=Math.round(n||0);
/* canlı savaş ve 3 boyutlu dövüş açılamıyorsa tek başına savaş olmaz, eski düello kalır */
const canli=()=>{try{return !!(window.__sv44&&window.__os100&&!window.__eskiSavas&&window.__d3b&&window.__d3b.var());}catch(e){return false;}};
const _d=duelloBaslat;duelloBaslat=function(o){
 if(o&&o.tip==='reis'&&o.sayi>1&&!kabul(o.sayi)){const t=orduSay()<1;if(!t||canli()){savasBaslat({ad:o.ad,sayi:o.sayi});if(S.savas){S.savas.red101=1;if(t){S.savas.tek100=1;S.savas.faz='konus';}return;}}}
 return _d.apply(this,arguments);};
const ad=sv=>String(sv.dusman.ad||'').split(' · ')[0].replace(/ (çetesi|ve dostları|ordusu)$/,''),HAY=/haydut|eşkıya|çete|kaçak|korsan|soyguncu|yağmacı|paralı/i;
const api={kabul,biz,
 /* savaştan önce çağrılabilir mi */olur(sv){return !!(sv&&!sv.bitti&&!sv.ogr&&!sv.kus&&!sv.ic41&&!sv.is70&&!sv.kd99&&!sv.tek100&&!sv.red101&&!sv.du101&&orduSay()>0);},
 alt:n=>kabul(n)?'kabul eder':'senden kalabalık',
 /* ret yazısı: bir kez okunur, tek başına savaşta dalana kadar durur */red(sv){if(!sv||!sv.red101||sv.red101>1&&!sv.tek100)return '';const n=Math.round(sv.dusman.sayi);return sv.tek100?`${n} kişiler, sen teksin. Teke tek çıkmıyor, hepsi birden üstüne geliyor. Gücün yeterse hepsini indirebilirsin.`:`Onlar ${n} kişi, siz ${biz()}. Sayısına güveniyor, teke tek çıkmıyor.`;},
 cagir(){const sv=S.savas;if(!api.olur(sv))return;const n=sv.dusman.sayi;if(!kabul(n)){sv.red101=1;window.__sv44.redYaz();try{kaydet();}catch(e){}return;}
  const lord=!!sv.bl207o||/ · | Bey$| Paşa$/.test(sv.dusman.ad);sv.du101='v';
  _d({tip:'meydan',r101:1,ad:ad(sv)||sv.dusman.ad,hay:!lord&&(HAY.test(sv.dusman.ad)||sv.dmed==='hay'||!!S.encCete)?1:0,kul:sv.dmed&&!/^(hay|yok)$/.test(sv.dmed)?sv.dmed:undefined,hasar:16+Math.min(8,Math.round(n/12)),sure:lord?2.8:3.4,ek:Math.min(4,Math.floor(n/15))});kaydet();render();}};
window.__dn101=api;
/* sonuç: ödül ve kayıp savaşın kendi yolundan geçer */
const _m=meydanSonuc;meydanSonuc=function(z,d){if(!d||!d.r101)return _m.apply(this,arguments);const sv=S.savas,k=Math.round((d.canMax-Math.max(0,d.can))/d.canMax*40);S.can=clamp((S.can??100)-k,5,100);kazan('dovus',z?18:6);if(!sv)return '';
 if(!z)S.asker.moral=clamp(S.asker.moral-12,0,100);const m=z?`${d.ad} toza düştü. Başsız kalan adamları silah bırakıp dağıldı.`:`${d.ad} seni yere serdi. Adamların seni geriye taşıdı, savaş sensiz başlayacak. Moral −12.`;sv.kayit.push(m);return m;};
const _k=duelloKapat;duelloKapat=function(){const d=S.duello,r=d&&d.r101,sv=S.savas,z=d&&d.zafer;if(r&&sv&&!z)sv.du101='y';/* içerideki render savaşı hemen açar: komutansız kurulsun */const x=_k.apply(this,arguments);if(!r||!sv||sv.bitti)return x;S.son=null;sv.rapor=null;
 if(z){sv.du101='k';sv.faz='sonuc';sv.ist={iyi:0,kotu:0,en:null,canli:1,d:0,b:0};sv.raporAcik=false;savasBitir('zafer');}else sv.faz='konus';
 try{kaydet();}catch(e){}render();return x;};
})();
