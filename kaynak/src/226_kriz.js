/* ================= ADIM 226: KRİZDE ZAMAN BASKILI "KÖTÜNÜN İYİSİ" =================
   Kriz anında kart, üstünde eriyen bir süre çubuğuyla gelir (12–18 sn). Her seçeneğin bir artısı bir eksisi var;
   "doğru" seçenek yok. Süre biterse kararsızlık kendi bedelini öder (genelde en kötüsü).
   Kart açıkken oyun zamanı durur. Kart üstündeki "⏸ süresiz" ile zaman baskısı kapatılabilir (ayar kalıcı).
   Krizler:
   · ☠ Veba gemisi (senin liman şehrinde): yak · karantina · içeri al
   · 🔥 Yangın (senin şehrinde): mahalleyi yıktır · kova zincirine sen de gir · hazineyi kurtar
   · 🗡 Yolda pusuya düşmüş kervan: yardıma koş · yoluna devam · bekle, sonra yağmala
   · 🔥 Ekmek isyanı ve 🩸 ağır yara kartları da artık süreli (225, 224).
   Diğer modüller: window.__kriz226(tip, veri) · window.__kriz226.kayit(tip, tanım). */
(function(){
if(typeof window==='undefined'||window.__kriz226)return;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};const CDE=c=>{try{return ekle(CA(c),'de');}catch(e){return CA(c);}};
const H=(c,k,n)=>{try{window.__sh192&&window.__sh192.etki(c,k,n);}catch(e){}};
const node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
const benim=()=>{try{return Object.keys(S.mulk||{}).filter(c=>sahipOf(c)==='oyuncu');}catch(e){return [];}};
const KR={};
/* ---------- krizler ---------- */
KR.veba={sure:15,vars:2,baslik:v=>`☠ ${CA(v.c)} limanında veba gemisi`,
 metin:v=>`Bir kadırga limana yanaştı; güvertede ateşler içinde yatanlar var. Kaptan yalvarıyor, liman reisi senden emir bekliyor.`,
 sec:v=>[['🔥 Gemiyi yak','salgın girmez · tüccarlar küser, refah −3',()=>{H(v.c,'refah',-3);H(v.c,'guvenlik',4);try{S.korku=(S.korku||0)+3;}catch(e){}return 'Kadırga alevler içinde battı. Liman temiz kaldı ama denizciler arkandan lanet okuyor.';}],
  ['⚓ Karantina','40 gün limanda iş durur · küçük sızma riski',()=>{H(v.c,'refah',-6);if(R()<.15){H(v.c,'sadakat',-8);H(v.c,'refah',-8);return 'Karantinaya rağmen birkaç fare kıyıya çıktı; mahallelerde öksürük başladı.';}return 'Gemi kırk gün açıkta bekletildi. Salgın içeri girmedi.';}],
  ['🤲 İçeri al','merhamet; yük ve tayfa kurtulur · %35 salgın',()=>{if(R()<.35){H(v.c,'refah',-20);H(v.c,'sadakat',-15);try{S.sok.push({c:v.c,g:'bugday',tip:'talep',son:S.gun+25,bas:S.gun,metin:`${CDE(v.c)} veba; pazarda ekmek kıt.`});}catch(e){}try{akisEkle(`☠ ${CDE(v.c)} veba çıktı.`,'oyuncu');}catch(e){}return 'Merhametin pahalıya patladı: veba şehre yayıldı.';}H(v.c,'refah',4);try{itibarEkle(15);}catch(e){}return 'Tayfanın çoğu iyileşti; yükleri pazara indi. Adın merhametle anılıyor.';}]]};
KR.yangin={sure:12,vars:-1,baslik:v=>`🔥 ${CDE(v.c)} yangın`,
 metin:v=>`Ahşap evler arasında başlayan yangın rüzgârla çarşıya yürüyor. Tulumbacılar yetişemiyor.`,
 sec:v=>[['🪓 Mahalleyi yıktır','yangın durur · evleri yıkılan halk küser',()=>{H(v.c,'refah',-8);H(v.c,'sadakat',-5);return 'Baltacılar bir sokağı yerle bir etti; ateş boşlukta söndü.';}],
  ['🪣 Kova zincirine sen de gir','enerji −30 · başarı Dövüş ve şansa bağlı',()=>{S.enerji=Math.max(0,(S.enerji??100)-30);if(R()<.5+((S.beceri.dovus||0)/3000)){H(v.c,'sadakat',8);try{itibarEkle(25);}catch(e){}return 'Kolları sıvayıp halkla omuz omuza su taşıdın; yangın sabaha karşı söndü. Bunu unutmayacaklar.';}H(v.c,'refah',-18);return 'Çabana rağmen çarşının yarısı kül oldu.';}],
  ['💰 Hazineyi ve defterleri kurtar','paran güvende · çarşı yanar, halk kırgın',()=>{H(v.c,'refah',-20);H(v.c,'sadakat',-8);return 'Sandıklar ve defterler kurtuldu. Çarşı yanarken efendinin kendi malını taşıdığını herkes gördü.';}]],
 zaman:v=>{H(v.c,'refah',-25);H(v.c,'sadakat',-6);return 'Karar veremedin; yangın üç mahalleyi ve çarşıyı yuttu.';}};
KR.pusu={sure:14,vars:1,baslik:()=>`🗡 Yolda pusu`,
 metin:v=>`İleride bir kervan pusuya düşmüş: ${v.n} haydut develeri sarmış, kervancılar çığlık atıyor. Senin askerlerin henüz görülmedi.`,
 sec:v=>[['⚔ Yardıma koş','kervanı kurtar · kayıp verebilirsin',()=>{const g=(()=>{try{return orduGucHam();}catch(e){return 50;}})();const p=cl(g/(g+v.n*6),.15,.9);
   if(R()<p){const od=40+v.n*4;S.para+=od;try{itibarEkle(15);}catch(e){}try{askerKayip(Math.max(0,Math.round(v.n*.15)));}catch(e){}return `Haydutlar dağıldı. Kervanbaşı ellerine sarıldı: ${od} akçe hediye.`;}
   const k=(()=>{try{return askerKayip(Math.max(1,Math.round(v.n*.4)));}catch(e){return 0;}})();return `Haydutlar sandığından çoktu; ${k} asker kaybedip geri çekildin.`;}],
  ['➡ Yoluna devam','risk yok · nam biraz düşer',()=>{try{itibarEkle(-5);}catch(e){}return 'Başını çevirip yoluna devam ettin. Çığlıklar arkanda kaldı.';}],
  ['🦅 Bekle, sonra yağmala','haydutlar gidince kalanı topla · korku +, nam −',()=>{const p=30+v.n*5;S.para+=p;S.korku=(S.korku||0)+6;try{itibarEkle(-15);}catch(e){}return `Haydutlar gidince kalanları topladın (+${p} akçe). Kimse görmedi… sanırsın.`;}]]};
KR.isyan={sure:15,vars:2,baslik:v=>`🔥 ${CDE(v.c)} ekmek isyanı`,metin:()=>'Aç kalabalık fırınları basıyor, subaşının konağına taş atılıyor. Ne emredersin?',
 sec:v=>{const F=window.__nr225f;return [['🌾 Ambarları aç','akçe · isyan söner, sadakat +',()=>F.isyanSec(v.c,'ambar')],['⚔ Askerleri sal','korku + · sadakat −12 · nam −',()=>F.isyanSec(v.c,'asker')],['⏳ Bekle, kendi söner','garnizon ve refah zarar görür',()=>F.isyanSec(v.c,'bekle')]];}};
KR.yara={sure:18,vars:0,baslik:v=>`${window.__yr224f.T[v.t].ik} Ağır yara`,metin:v=>`${window.__yr224f.OLAY[v.t]} Cerrah bekliyor: "Ya sararız, iz kalır; ya da şansımızı deneriz. Çabuk karar ver, kan kaybediyorsun."`,
 sec:v=>{const F=window.__yr224f,t=F.T[v.t];return [['🩹 Bırak, sarsınlar',`${t.ad}: ${t.not}`,()=>{F.ekle(v.t);return `${t.ik} Yaran sarıldı; ${t.ad.toLowerCase()} artık senin bir parçan.`;}],['⚕ Riskli tedavi',`şans ≈%${F.sansY()} · tutmazsa yara kalır, travma +10`,()=>F.tedavi(v.t)]];}};
/* ---------- motor ---------- */
const CFGK=()=>{try{return !!(CFG&&CFG.kriz226Kapali);}catch(e){return false;}};
function ac(tip,veri,def){if(def)KR[tip]=def;const D=KR[tip];if(!D||!S)return false;if(S.kr226)return false;
 if(node()){uygula(tip,veri,0);return true;}
 S.kr226={tip,v:veri||{},kalan:D.sure||15,toplam:D.sure||15};const a=S.aktif;if(a&&!a.durdu){a.durdu=true;S.kr226.durdurdu=1;}try{clearInterval(TICK);}catch(e){}
 try{render();}catch(e){}return true;}
function uygula(tip,v,ne){const D=KR[tip];if(!D)return;let m='';
 try{if(ne==='zaman'){if(D.zaman)m=D.zaman(v);else{const L=D.sec(v);const i=D.vars>=0?D.vars:L.length-1;m=(node()?'':'⌛ Süre doldu. ')+L[i][2]();}}else{const L=D.sec(v);m=L[ne][2]();}}catch(e){m='';}
 return m;}
function kapat(ne){const K=S.kr226;if(!K)return;S.kr226=null;ov(null);const m=uygula(K.tip,K.v,ne);if(K.durdurdu&&S.aktif){S.aktif.durdu=false;try{zamanla();}catch(e){}}
 if(m)S.son={metin:m,chg:[]};try{gunlukYaz(m);}catch(e){}try{kaydet();}catch(e){}try{render();}catch(e){}}
window.__kriz226=ac;window.__kriz226.kayit=(t,d)=>{KR[t]=d;};window.__kriz226.KR=KR;window.__kriz226.kapat=kapat;
/* ---------- tetikleyiciler ---------- */
function hafta(){if(S.kr226||R()>.22)return;const L=benim();const r=R();
 if(r<.35&&L.length){const lim=L.filter(c=>{try{return LIMANLI(c);}catch(e){return false;}});if(lim.length){ac('veba',{c:lim[Math.floor(R()*lim.length)]});return;}}
 if(r<.7&&L.length){ac('yangin',{c:L[Math.floor(R()*L.length)]});return;}
 if(S.aktif&&S.aktif.tur==='yol'&&!S.savas&&orduSay()>=10)ac('pusu',{n:8+Math.floor(R()*25)});}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S.gun%10===7)hafta();}catch(e){}return r;};}catch(e){}
if(typeof document==='undefined'||!document.body)return;
/* ---------- arayüz ---------- */
const css=document.createElement('style');css.textContent=`#kr226{position:fixed;inset:0;z-index:9750;background:rgba(14,4,2,.86);display:flex;align-items:center;justify-content:center;padding:14px}
#kr226 .k{width:100%;max-width:420px;background:#2a120c;border:1.5px solid #e0603a;border-radius:14px;padding:12px 14px 14px;color:#fbe6d8;text-align:center;box-shadow:0 0 40px rgba(224,96,58,.35)}
#kr226 .t{height:7px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden;margin-bottom:8px}#kr226 .t u{display:block;height:100%;background:linear-gradient(90deg,#ff5a3a,#ffb04a);transition:width .25s linear}
#kr226 h3{margin:0 0 4px;font-size:19px}#kr226 p{font-size:14.5px;line-height:1.42;margin:4px 0 10px}
#kr226 .b{display:flex;flex-direction:column;gap:7px}#kr226 .b button{min-height:50px;border-radius:11px;border:1px solid rgba(224,96,58,.55);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}#kr226 .b button small{display:block;font-weight:600;font-size:11.5px;opacity:.78}
#kr226 .s{display:flex;justify-content:space-between;align-items:center;font-size:12px;opacity:.8;margin-top:8px}#kr226 .s button{background:none;border:none;color:inherit;font:inherit;text-decoration:underline;padding:4px}`;document.head.appendChild(css);
function ov(h){let o=document.getElementById('kr226');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='kr226';document.body.appendChild(o);}o.innerHTML=h;}
let SON=0,ID=null;
function ciz(){const K=S.kr226,D=KR[K.tip];if(!D){S.kr226=null;return;}const L=D.sec(K.v);const kap=CFGK();
 ov(`<div class="k">${kap?'':`<div class="t"><u style="width:${(K.kalan/K.toplam*100).toFixed(1)}%"></u></div>`}<h3>${D.baslik(K.v)}</h3><p>${D.metin(K.v)}</p><div class="b">${L.map((x,i)=>`<button data-kr="${i}">${x[0]}<small>${x[1]}</small></button>`).join('')}</div>
 <div class="s"><span>${kap?'⏸ Süresiz':`⏳ <b class="kr2n">${Math.ceil(K.kalan)}</b> sn`}</span><button data-kr="ayar">${kap?'⏱ Süreyi aç':'⏸ Süresiz yap'}</button></div></div>`);}
function tik(){const K=S&&S.kr226;if(!K){clearInterval(ID);ID=null;return;}if(CFGK()||document.hidden)return;const now=Date.now();const dt=SON?(now-SON)/1000:0;SON=now;K.kalan=Math.max(0,K.kalan-dt);
 const u=document.querySelector('#kr226 .t u'),n=document.querySelector('#kr226 .kr2n');if(u)u.style.width=(K.kalan/K.toplam*100).toFixed(1)+'%';if(n)n.textContent=Math.ceil(K.kalan);
 if(K.kalan<=0){clearInterval(ID);ID=null;kapat('zaman');}}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{const K=S&&S.kr226;if(K&&S.ekran==='oyun'){if(!document.getElementById('kr226'))ciz();if(!ID){SON=Date.now();ID=setInterval(tik,250);}}else if(!K){ov(null);}}catch(e){}return x;};
document.addEventListener('visibilitychange',()=>{SON=Date.now();});
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-kr]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 if(b.dataset.kr==='ayar'){try{CFG.kriz226Kapali=!CFGK();cfgKaydet();}catch(e){}SON=Date.now();ciz();return;}
 clearInterval(ID);ID=null;kapat(+b.dataset.kr);},true);
})();
