/* ================= ADIM 218: SERBEST DOLAŞMA · ZAMAN KONTROLÜ · KOVALAMACA (Bannerlord) =================
   1) Haritada boş bir yere dokun → "📍 Buraya git": ordun oraya yürür ve orada ⛺ ordugâh kurar (S.poz218).
      Ordugâhtan istediğin şehre/yere/noktaya yola çıkarsın; yol, gün ve gider ordugâhtan hesaplanır.
   2) Yolculukta sağ altta ⏸/▶ (durdur-sürdür), ⏩ (hızlandır) ve ⛺ (burada dur, ordugâh kur).
      Yoldayken başka bir şehre ya da yere dokunursan ordu durur ve yeni hedef seçilir (yön değiştirme).
   3) Savaştığın krallığın ordusu yakınından geçersen seni görür ve peşine düşer: ⚔ savaş · 🐎 kaç · 🏳 teslim ol.
      Senden çok zayıf ordular kaçar. Aynı ordu bir kez gördükten sonra birkaç gün seni rahat bırakır. */
(function(){
if(typeof window==='undefined'||window.__sd218)return;window.__sd218=1;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const yazG=m=>{try{gunlukYaz(m);}catch(e){}};
const tst=m=>{try{toast(m);}catch(e){}};
function enYakin(x,y){let b=null,d=1e9;for(const c in CITIES){const C=CITIES[c],e=Math.hypot(C.x-x,C.y-y);if(e<d){d=e;b=c;}}return b;}
/* ---------- konum çekirdeği ---------- */
try{const _h=hedefXY;hedefXY=function(a){if(a&&a.nokta)return a.nokta;return _h.apply(this,arguments);};}catch(e){}
try{const _y=yolXY;yolXY=function(a){if(a&&a.fromXY){const A=a.fromXY,B=hedefXY(a);return {x:A.x+(B.x-A.x)*a.p,y:A.y+(B.y-A.y)*a.p,sol:B.x<A.x};}return _y.apply(this,arguments);};}catch(e){}
try{const _yb=yolBilgi;yolBilgi=function(hedef){const P=S&&S.poz218;if(!P)return _yb.apply(this,arguments);
 const yer=YER[hedef]&&!CITIES[hedef]?YER[hedef]:null,B=yer||CITIES[hedef];let g=Math.max(1,Math.round(gunNokta(P,B)));let deniz=false;try{deniz=denizOran(P,B)>=0.25;}catch(e){}if(deniz)g=Math.max(1,Math.round(g*0.75));
 const navlun=deniz?Math.ceil((3+partiSayi()*0.35)*g):0;return {g,deniz,navlun,sinir:false,gider:Math.ceil(g*gunlukGider())+navlun};};}catch(e){}
try{const _yo=yolaBasla;yolaBasla=function(){const P=S.poz218;const r=_yo.apply(this,arguments);try{if(P&&S.aktif&&S.aktif.tur==='yol'&&!S.aktif.fromXY){S.aktif.fromXY={x:P.x,y:P.y};S.poz218=null;}}catch(e){}return r;};}catch(e){}
function noktayaGit(x,y){try{if(denizde(x,y)){tst('🌊 Denizin ortasına ordugâh kurulmaz.');return;}}catch(e){}
 const A=S.poz218||CITIES[S.sehir];let g=Math.max(1,Math.round(gunNokta(A,{x,y})));const gider=Math.ceil(g*gunlukGider());
 if(S.para<gider){tst('💰 Yol giderine paran yetmiyor.');return;}
 const c=enYakin(x,y);S.mod='dunya';S.hedef=null;S.hedefYer=null;UI.nokta218=null;
 const o={tur:'yol',from:S.sehir,fromXY:{x:A.x,y:A.y},to:c,nokta:{x,y},gun:g,sure:cl(3+g*0.9,3,45),encAt:0.3+Math.random()*0.4,duraklar:[],durakI:0};S.poz218=null;
 if((UI.harZoom||1)<2){UI.harZoom=2;UI.harOto=true;}isBaslat(o);}
try{const _b=bitir;bitir=function(){const a=S.aktif;if(a&&a.tur==='yol'&&a.nokta){S.aktif=null;S.poz218={x:a.nokta.x,y:a.nokta.y};S.mod='dunya';S.hedef=null;S.say=S.say||{};S.say.yol=(S.say.yol||0)+1;
  try{kazan('binicilik',Math.ceil(a.gun/2)*3);}catch(e){}yazG(`⛺ ${CA(enYakin(a.nokta.x,a.nokta.y))} yakınlarında ordugâh kurdun.`);tst('⛺ Ordugâh kuruldu');try{kaydet();}catch(e){}render();return;}
 return _b.apply(this,arguments);};}catch(e){}
function dur(){const a=S.aktif;if(!a||a.tur!=='yol')return false;let P;try{P=yolXY(a);}catch(e){return false;}S.aktif=null;try{zamanla();}catch(e){}
 S.poz218={x:P.x,y:P.y};S.mod='dunya';S.hedef=null;S.hedefYer=null;yazG(`⛺ Yolu yarıda bıraktın; ${CA(enYakin(P.x,P.y))} yakınlarında ordugâh kurdun.`);return true;}
/* oyuncu işareti ordugâhta */
try{const _oi=oyuncuIsaret;oyuncuIsaret=function(c){const P=S&&S.poz218;if(!P)return _oi.apply(this,arguments);
 return `<g class="oyuncu durgun" transform="translate(${P.x.toFixed(2)} ${P.y.toFixed(2)}) scale(.9)">${birlikSVG({from:S.sehir,to:S.sehir,p:0}).replace('id="birlik"','')}<path d="M-2.6 1.6 L-1.2 -1 L.2 1.6z" fill="#e2d3ac" stroke="#5a4628" stroke-width=".2"/></g>`;};}catch(e){}
try{const _d=dunyaHTML;dunyaHTML=function(){let h=_d.apply(this,arguments);try{const P=S.poz218;if(P&&!S.aktif){const C=CITIES[S.sehir];h=h.replace(`<circle class="here" cx="${C.x}" cy="${C.y}"`,`<circle class="here" cx="${P.x.toFixed(2)}" cy="${P.y.toFixed(2)}"`);}}catch(e){}return h;};}catch(e){}
window.__sd218={noktayaGit,dur,enYakin};
/* ---------- kovalamaca ---------- */
function kovKontrol(){const a=S.aktif;if(!a||a.tur!=='yol'||a.durdu||S.savas||S.enc||S.kov218||S.esir207)return;const D=S.npc169;if(!D||!D.or)return;let P;try{P=yolXY(a);}catch(e){return;}
 D.gor218=D.gor218||{};
 for(const p of D.or){let hasim=false;try{hasim=p.kul!=='oyuncu'&&diplo(p.kul).d==='savas';}catch(e){}if(!hasim)continue;
  const A=CITIES[p.from],B=CITIES[p.to];if(!A||!B)continue;const x=A.x+(B.x-A.x)*p.t,y=A.y+(B.y-A.y)*p.t;if(Math.hypot(x-P.x,y-P.y)>7)continue;
  if(S.gun-(D.gor218[p.id]||-99)<6)continue;D.gor218[p.id]=S.gun;
  const ad=(p.lord?p.lord+' · ':'')+((typeof KUL_AD!=='undefined'&&KUL_AD[p.kul])||'Düşman')+' ordusu';
  if(p.sayi<orduSay()*0.6){tst(`🏃 ${ad} seni görünce kaçtı.`);yazG(`🏃 ${ad} seni görünce geri çekildi.`);continue;}
  a.durdu=true;S.kov218={id:p.id,ad,sayi:p.sayi};if(typeof document==='undefined'||!document.body){kovSec(orduSay()>=p.sayi*.7?'savas':'kac');return;}try{render();}catch(e){}return;}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{kovKontrol();}catch(e){}return r;};}catch(e){}
function kovSec(k){const K=S.kov218;if(!K)return;const a=S.aktif;S.kov218=null;
 if(k==='savas'){try{if(window.__bl207o&&orduSay()>=20)window.__bl207o(K.id);else{savasBaslat({ad:K.ad,sayi:K.sayi});}}catch(e){}S.kovSavas218=1;render();return;}
 if(k==='kac'){const b=(S.beceri&&S.beceri.binicilik)||0;const sans=cl(.35+b/1000*.4+((S.stok&&S.stok.binek)?.1:0)+(orduSay()<K.sayi*.5?.15:0)-(orduSay()>150?.15:0),.1,.9);
  if(Math.random()<sans){if(a){a.durdu=false;try{zamanla();}catch(e){}}S.son={metin:`🐎 Atları kamçıladın; ${K.ad} izini kaybetti.`,chg:[]};try{kazan('binicilik',6);}catch(e){}render();return;}
  try{savasBaslat({ad:K.ad,sayi:K.sayi});if(S.savas){S.savas.dmoral=Math.min(100,(S.savas.dmoral||60)+10);S.savas.kayit.push('Kaçamadın; yakalandın!');if(window.__bl207o)S.savas.bl207o={or:K.id};}}catch(e){}S.kovSavas218=1;render();return;}
 if(k==='teslim'){const kayip=Math.round((S.para||0)*.3);S.para-=kayip;try{const O=S.ordu;for(const t in O)O[t]=Math.floor(O[t]*.7);orduSay();}catch(e){}
  let P=null;try{if(a)P=yolXY(a);}catch(e){}S.aktif=null;try{zamanla();}catch(e){}if(P)S.poz218={x:P.x,y:P.y};S.mod='dunya';
  S.esir207={kim:K.ad,gun:S.gun,kayip,deneme:0};yazG(`🏳 ${K.ad} karşısında teslim oldun.`);render();return;}}
window.__kov218=kovSec;
if(typeof document==='undefined'||!document.body)return;
/* ---------- arayüz ---------- */
const css=document.createElement('style');css.textContent=`
#sd218h{position:fixed;right:10px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:61;display:flex;flex-direction:column;gap:8px}
#sd218h button{width:48px;height:48px;border-radius:50%;border:1.5px solid rgba(232,194,90,.85);background:rgba(14,10,6,.86);color:#f3dfa6;font-size:21px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,.5)}
#sd218h button.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006}
#sd218k{position:fixed;left:8px;right:8px;bottom:calc(70px + env(safe-area-inset-bottom,0px));z-index:62;background:rgba(20,13,6,.95);border:1px solid #c9a227;border-radius:14px;padding:10px 12px;color:#f3e2b8;box-shadow:0 6px 18px rgba(0,0,0,.55)}
#sd218k b{font-size:15px}#sd218k p{margin:3px 0 8px;font-size:13px;opacity:.85}#sd218k .bb{display:flex;gap:8px}#sd218k .bb button{flex:1;min-height:44px;border-radius:11px;border:1px solid rgba(224,179,84,.5);background:rgba(255,255,255,.06);color:#f3e2b8;font:inherit;font-weight:800;font-size:14.5px}
#sd218k .bb button.ana{background:linear-gradient(160deg,#b3261e,#6a120c);border-color:#f0d37a;color:#fff}
#sd218p{position:fixed;z-index:60;width:22px;height:22px;margin:-22px 0 0 -11px;font-size:22px;pointer-events:none;filter:drop-shadow(0 2px 3px #000)}
body.harPoz .harsheet [data-a="sehreDon"],body.harPoz .harsheet [data-a="sehirKusat"]{display:none!important}
#kv218{position:fixed;inset:0;z-index:9750;background:rgba(8,4,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#kv218 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c0281e;border-radius:14px;padding:14px;color:#f3e2b8;text-align:center}
#kv218 h3{margin:0 0 6px;font-size:20px;color:#ffb4a0}#kv218 p{font-size:14.5px;margin:4px 0 12px}#kv218 .b{display:flex;flex-direction:column;gap:7px}
#kv218 .b button{min-height:48px;border-radius:11px;border:1px solid rgba(224,179,84,.5);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:800;font-size:15.5px}#kv218 .b button small{display:block;font-weight:600;font-size:11.5px;opacity:.75}`;document.head.appendChild(css);
function harita(){return S&&S.ekran==='oyun'&&S.mod==='dunya'&&(UI.sekme||'harita')==='harita'&&!S.panel&&!S.savas&&!S.duello&&!S.kusatma;}
function el(id,h){let o=document.getElementById(id);if(h==null){if(o)o.remove();return null;}if(!o){o=document.createElement('div');o.id=id;document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;return o;}
function arayuz(){try{
 const yol=S&&S.aktif&&S.aktif.tur==='yol';if(yol&&S.aktif.bekle218&&!S.aktif.durdu)S.aktif.bekle218=false;document.body.classList.toggle('harPoz',!!(S&&S.poz218)&&harita());
 if(S&&S.poz218&&harita()){const hh=document.querySelector('.harsheet .harhandle');if(hh&&/kapısı dışında/.test(hh.textContent)){hh.innerHTML=hh.innerHTML.replace(/📍[^·<]*kapısı dışında/,'⛺ Ordugâh · '+CA(enYakin(S.poz218.x,S.poz218.y))+' yakınları');}}
 /* zaman düğmeleri */
 if(harita()&&yol&&!S.enc&&!S.kov218)el('sd218h',`<button data-sd="dur" class="${S.aktif.bekle218?'on':''}" title="Durdur / sürdür">${S.aktif.bekle218?'▶':'⏸'}</button><button data-sd="hiz" class="${(UI.hiz||1)>1?'on':''}" title="Hızlandır">⏩</button><button data-sd="kamp" title="Burada dur, ordugâh kur">⛺</button>`);else el('sd218h',null);
 /* nokta kartı */
 const N=UI.nokta218;if(harita()&&!yol&&N){const A=S.poz218||CITIES[S.sehir];const g=Math.max(1,Math.round(gunNokta(A,N)));const gd=Math.ceil(g*gunlukGider());const c=enYakin(N.x,N.y);
  el('sd218k',`<b>📍 Buraya git</b><p>${CA(c)} yakınları · ${g} gün · ≈${gd} akçe. Varınca orada ⛺ ordugâh kurarsın.</p><div class="bb"><button data-sd="git" class="ana">🚶 Yola çık</button><button data-sd="iptal">✕</button></div>`);}
 else if(harita()&&!yol&&S.poz218&&!S.hedef&&!S.hedefYer){const c=enYakin(S.poz218.x,S.poz218.y);
  el('sd218k',`<b>⛺ Ordugâhtasın</b><p>${CA(c)} yakınlarında. Haritada bir şehre, yere ya da boş bir noktaya dokun.</p><div class="bb"><button data-sd="bekle">⏳ 1 gün bekle</button><button data-sd="sehir" class="ana">🏙 ${ekTR(CA(c),'ye')} git</button></div>`);}
 else el('sd218k',null);
 if(!(harita()&&!yol&&N))el('sd218p',null);
 /* kovalamaca kartı */
 const K=S&&S.kov218;if(K&&S.ekran==='oyun')el('kv218',`<div class="k"><h3>⚔ Peşine düştüler!</h3><p><b>${K.ad}</b> (${K.sayi} kişi) seni gördü ve üstüne sürüyor.</p><div class="b"><button data-kv="savas">⚔ Savaş<small>meydan savaşı</small></button><button data-kv="kac">🐎 Kaç<small>binicilik ve hafif ordu işe yarar</small></button><button data-kv="teslim">🏳 Teslim ol<small>keseden ve ordudan kayıp, esir düşersin</small></button></div></div>`);else el('kv218',null);
 /* kovalamaca savaşı bitti: yola devam */
 if(S&&S.kovSavas218&&!S.savas){S.kovSavas218=0;if(S.aktif&&S.aktif.tur==='yol'&&S.aktif.durdu&&!S.enc){S.aktif.durdu=false;try{zamanla();}catch(e){}}}
 /* ordugâhtayken şehir ekranına ışınlanma olmasın */
 if(S&&S.poz218&&S.mod==='sehir'&&!S.aktif){S.mod='dunya';S.panel=null;S.hedef=S.sehir;tst('⛺ Önce şehre gitmelisin.');}
}catch(e){if(window.console)console.error('sd218',e);}}
const _r=render;render=function(){const x=_r.apply(this,arguments);arayuz();return x;};
document.addEventListener('click',ev=>{
 const b=ev.target.closest&&ev.target.closest('[data-sd],[data-kv]');
 if(b){ev.preventDefault();ev.stopPropagation();const k=b.dataset.sd,v=b.dataset.kv;if(v)return kovSec(v);const a=S.aktif;
  if(k==='dur'&&a){if(a.bekle218){a.bekle218=false;a.durdu=false;}else{a.bekle218=true;a.durdu=true;}try{zamanla();}catch(e){}render();return;}
  if(k==='hiz'){UI.hiz=(UI.hiz||1)>1?1:3;render();return;}
  if(k==='kamp'){if(dur()){try{kaydet();}catch(e){}render();}return;}
  if(k==='git'&&UI.nokta218){const N=UI.nokta218;el('sd218p',null);noktayaGit(N.x,N.y);return;}
  if(k==='iptal'){UI.nokta218=null;el('sd218p',null);render();return;}
  if(k==='bekle'){try{gunIsle();}catch(e){}tst('⏳ Bir gün ordugâhta bekledin.');try{kaydet();}catch(e){}render();return;}
  if(k==='sehir'&&S.poz218){S.hedef=enYakin(S.poz218.x,S.poz218.y);render();return;}
  return;}
 /* yoldayken başka hedefe dokun: dur ve yön değiştir */
 try{if(S&&S.ekran==='oyun'&&S.mod==='dunya'&&S.aktif&&S.aktif.tur==='yol'&&!S.enc&&!S.savas){const h=ev.target.closest&&ev.target.closest('.harkap [data-c],.harkap [data-y]');if(h){dur();}}}catch(e){}
},true);
/* boş yere dokunma: 212 en yakın yeri seçemezse nokta seç */
document.addEventListener('click',ev=>{try{if(!S||S.ekran!=='oyun'||S.mod!=='dunya'||S.aktif||S.enc||S.savas)return;const sv=ev.target.closest&&ev.target.closest('.harkap svg');if(!sv)return;
 if(ev.target.closest('[data-c],[data-y],[data-a],[data-np],button'))return;if(ev.defaultPrevented)return;
 const pt=sv.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const m=sv.getScreenCTM();if(!m)return;const p=pt.matrixTransform(m.inverse());
 S.hedef=null;S.hedefYer=null;UI.nokta218={x:p.x,y:p.y};const pin=el('sd218p','📍');if(pin){pin.style.left=ev.clientX+'px';pin.style.top=ev.clientY+'px';}render();}catch(e){}},false);
})();
