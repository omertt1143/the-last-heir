/* ===== ADIM 156c: başlangıç dengesi — Osmanlı 20 şehirden 12'ye iner, komşular güçlenir ===== */
(function(){
const DEVIR={alm:['budin','belgrad'],saf:['bagdat','erzurum'],kir:['kefe','azak'],ven:['selanik']};
const SUF={saf:'Han',kir:'Mirza',alm:'von ',ven:'Contarini'};
function dengele(){if(!S||S.denge156)return;S.denge156=1;S.sahip=S.sahip||{};S.lordAd=S.lordAd||{};
 Object.keys(DEVIR).forEach(k=>DEVIR[k].forEach(c=>{if(!CITIES[c]||CITY_EK[c].kul!=='osm')return;if(c===S.dogum||c===S.sehir)return;if(S.sahip[c]&&S.sahip[c]!=='osm')return;
  S.sahip[c]=k;try{S.lordAd[c]=erkekAd(k)+' '+(k==='alm'?SUF[k]+CITIES[c].ad:SUF[k]);}catch(e){}}));}
const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&S.gun===0&&!S.denge156)dengele();}catch(e){if(window.console)console.error('denge156',e);}return _r.apply(this,arguments);};
window.__dg156={dengele,DEVIR};
})();
