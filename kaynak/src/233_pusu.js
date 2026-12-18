/* ================= ADIM 233: PUSU VE SAHTE GERİ ÇEKİLME =================
   · Haritada pusu: ordugâh kartında "🌲 Pusu kur". Pusudayken geçen günlerde 6 birim yakınından geçen
     savaştığın bir devletin ordusu ya da haydut çetesi pusuna düşer: savaş kendiliğinden başlar,
     düşman şaşkın (moral −15), ilk iki dalgada vuruşların +%40. Pusu 7 gün sürer; şehre gidersen bozulur.
   · Savaşta "🦊 Sahte çekil" (süvarin varsa ya da Taktik 300+): merkez geri çekilir.
     Düşman yemlenirse (Taktik ve süvari oranı şansı artırır) düzeni bozulur: moral −20, bir sonraki
     emrin +%35. Yemlenmezse kendi moralin −10.
   · Düşman da yapar: arada bir "🦊 düşman çekiliyor… tuzak olabilir" der. O tur hücum ya da kanat emri
     verirsen pusuya koşarsın (kayıp +%30); kalkan duvarı ya da ok yağmuruyla beklersen tuzak boşa çıkar. */
(function(){
if(typeof window==='undefined'||window.__pu233)return;window.__pu233=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
/* ---------- haritada pusu ---------- */
function pusuKontrol(){const P=S.pusu233;if(!P)return;if(S.aktif||!S.poz218||S.savas||S.enc){if(S.aktif||!S.poz218)S.pusu233=null;return;}
 if(S.gun>P.bit){S.pusu233=null;try{gunlukYaz('🌲 Pusu bozuldu: kimse gelmedi.');}catch(e){}return;}const p0=S.poz218;
 /* ordular */
 try{for(const p of (S.npc169&&S.npc169.or)||[]){let hasim=false;try{hasim=p.kul!=='oyuncu'&&diplo(p.kul).d==='savas';}catch(e){}if(!hasim)continue;
  const A=CITIES[p.from],B=CITIES[p.to];if(!A||!B)continue;const x=A.x+(B.x-A.x)*p.t,y=A.y+(B.y-A.y)*p.t;if(Math.hypot(x-p0.x,y-p0.y)>6)continue;
  S.pusu233=null;const ad=(p.lord?p.lord+' · ':'')+((KUL_AD&&KUL_AD[p.kul])||'Düşman')+' ordusu';
  try{if(window.__bl207o&&orduSay()>=20)window.__bl207o(p.id);else savasBaslat({ad,sayi:p.sayi});}catch(e){}if(S.savas)isaretle(ad);return;}}catch(e){}
 /* haydut çeteleri */
 try{for(const C of (S.ceteler||[])){if(C.olu)continue;if(Math.hypot(C.x-p0.x,C.y-p0.y)>6)continue;S.pusu233=null;
  try{savasBaslat({ad:C.ad+' çetesi',sayi:C.sayi});}catch(e){}if(S.savas){S.savas.cete233=C.id;isaretle(C.ad+' çetesi');}return;}}catch(e){}}
function isaretle(ad){const sv=S.savas;sv.pusu233=2;sv.dmoral=cl((sv.dmoral||60)-15,5,100);(sv.kayit=sv.kayit||[]).push(`🌲 PUSU! ${ad} yolun ortasında yakalandı; saflar bile kurulamadı.`);try{kazan('taktik',10);}catch(e){}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{pusuKontrol();}catch(e){}return r;};}catch(e){}
try{const _sb=savasBitir;savasBitir=function(s){const sv=S.savas;const r=_sb.apply(this,arguments);try{if(sv&&sv.cete233&&s==='zafer'){const C=(S.ceteler||[]).find(x=>x.id===sv.cete233);if(C){S.para+=(C.sayi||10)*4;}ceteSil(sv.cete233);}}catch(e){}return r;};}catch(e){}
/* ---------- savaş gücü ---------- */
const AK={p:0,s:0};
try{const _g=orduGucHam;orduGucHam=function(){let v=_g.apply(this,arguments);try{const sv=S&&S.savas;if(sv&&!sv.bitti){if(AK.p)v*=1.4;if(AK.s)v*=1.35;}}catch(e){}return v;};}catch(e){}
try{const _k=askerKayipSv;askerKayipSv=function(n){try{if(S.savas&&S.savas.tuzakVur233&&n>0)n=Math.round(n*1.3);}catch(e){}return _k.call(this,n);};}catch(e){}
function suvariPay(){try{return (orduOran().suvari)||0;}catch(e){return 0;}}
function sahteAcik(){const sv=S.savas;if(!sv||sv.bitti||sv.faz==='konus')return false;return suvariPay()>=.15||((S.beceri&&S.beceri.taktik)||0)>=300;}
function sahteCekil(){const sv=S.savas;const key='k'+(sv.son?sv.son.id:0);if(!sahteAcik()||sv.sc233t===key)return;sv.sc233t=key;
 const p=cl(.3+suvariPay()*.6+((S.beceri.taktik||0)/2000)-(sv.dmoral>80?.1:0),.15,.85);try{kazan('taktik',6);}catch(e){}
 if(R()<p){sv.dmoral=cl((sv.dmoral||60)-20,0,100);sv.sc233=1;sv.kayit.push('🦊 Merkez geri çekildi, düşman yemi yuttu! Saflarını bozarak peşine düştü: şimdi vur (sonraki emrin +%35).');}
 else{try{S.asker.moral=cl(S.asker.moral-10,0,100);}catch(e){}sv.kayit.push('🦊 Sahte çekilme tutmadı: düşman yerinden kıpırdamadı, askerlerin gerçekten kaçıyoruz sandı (moral −10).');}
 try{kaydet();}catch(e){}render();}
/* ---------- düşmanın tuzağı ---------- */
const SALDIR=/merkez|kanat|hucum|yarma|suvari/;const BEKLE=/kalkan|siper|ok|yedek|bekle/;
try{const _e=savasEmir2;savasEmir2=function(k){const sv=S.savas;const id0=sv&&sv.son?sv.son.id:0;let tz=false;
 try{if(sv&&sv.tuzak233!=null&&sv.tuzak233===sv.tur){tz=true;if(SALDIR.test(String(k)))sv.tuzakVur233=1;}}catch(e){}
 AK.p=sv&&sv.pusu233>0?1:0;AK.s=sv&&sv.sc233?1:0;let r;try{r=_e.apply(this,arguments);}finally{AK.p=0;AK.s=0;}
 try{const s2=S.savas;if(s2&&s2.son&&s2.son.id!==id0){if(s2.pusu233>0)s2.pusu233--;s2.sc233=0;}if(s2){if(tz){if(s2.tuzakVur233)s2.kayit.push('🦊 Çekilen düşmanın peşine düştün; pusuya koştun! Yan taraflardan ok ve kılıç yağdı.');else if(BEKLE.test(String(k))){s2.dmoral=cl((s2.dmoral||60)-10,0,100);s2.kayit.push('🦊 Yemi yutmadın; düşmanın tuzağı boşa çıktı, kendi askerleri bozuldu.');}s2.tuzakVur233=0;s2.tuzak233=null;}
  if(!s2.bitti&&s2.son&&s2.son.id!==id0&&s2.tuzak233==null&&(s2.tur||0)>=1&&R()<.07){s2.tuzak233=s2.tur;s2.kayit.push('🦊 Düşman geri çekiliyor… Tuzak olabilir! (Hücum etmeden önce düşün)');}}}catch(e){}
 return r;};}catch(e){}
window.__pu233f={pusuKontrol,sahteCekil,sahteAcik};
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`.pu233b{flex:none;min-height:28px;padding:0 9px;border-radius:8px;border:1px solid #9ad0ff;background:#14324a;color:#e8f4ff;font:inherit;font-weight:800;font-size:12px}
#sd218k .pu233p{margin-top:6px;width:100%;min-height:40px;border-radius:11px;border:1px solid #6fbf6a;background:linear-gradient(160deg,#1f4a1c,#0f2a0c);color:#e8ffe0;font:inherit;font-weight:800}`;document.head.appendChild(css);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{
 const k=document.getElementById('sd218k');if(k&&S.poz218&&!S.aktif&&!k.querySelector('.pu233p')){const P=S.pusu233;
  k.insertAdjacentHTML('beforeend',P?`<button class="pu233p" data-pu233="boz">🌲 Pusudasın · ${Math.max(0,P.bit-S.gun)} gün kaldı (bekledikçe gelen düşer) · bozmak için dokun</button>`:`<button class="pu233p" data-pu233="kur">🌲 Pusu kur: yakından geçen düşmanı baskınla vur</button>`);}
 const sv=S&&S.savas;const st=document.querySelector('#app .pn2st')||document.querySelector('#app .kn2st');
 if(sv&&st&&sahteAcik()&&sv.sc233t!==('k'+(sv.son?sv.son.id:0))&&!st.querySelector('.pu233b'))st.insertAdjacentHTML('beforeend','<button class="pu233b" data-pu233="sahte">🦊 Sahte çekil</button>');
}catch(e){}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-pu233]');if(!b)return;ev.preventDefault();ev.stopPropagation();const a=b.dataset.pu233;
 if(a==='kur'){S.pusu233={bas:S.gun,bit:S.gun+7};S.son={metin:'🌲 Askerlerini ağaçların ve kayaların ardına gizledin. Bekledikçe yakından geçen düşman ordusu ya da haydut çetesi pusuna düşer. (⏳ 1 gün bekle ile zamanı ilerlet)',chg:[]};}
 else if(a==='boz'){S.pusu233=null;}
 else if(a==='sahte'){sahteCekil();return;}
 try{kaydet();}catch(e){}render();},true);
})();
