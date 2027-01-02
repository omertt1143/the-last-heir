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
 metin:v=>`Ahşap evler arasında başlayan yangın rüzgârla çarşıya yürüyor. Baltacılar yetişemiyor.`,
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
  ['🦅 Bekle, sonra yağmala','haydutlar gidince kalanı topla · korku +',()=>{const p=30+v.n*5;S.para+=p;S.korku=(S.korku||0)+6;try{itibarEkle(-15);}catch(e){}return `Haydutlar gidince kalanları topladın (+${p} akçe). Kimse görmedi… sanırsın.`;}]]};
KR.isyan={sure:15,vars:2,baslik:v=>`🔥 ${CDE(v.c)} ekmek isyanı`,metin:()=>'Aç kalabalık fırınları basıyor, subaşının konağına taş atılıyor. Ne emredersin?',
 sec:v=>{const F=window.__nr225f;return [['🌾 Ambarları aç','akçe · isyan söner, sadakat +',()=>F.isyanSec(v.c,'ambar')],['⚔ Askerleri sal','korku + · sadakat −12',()=>F.isyanSec(v.c,'asker')],['⏳ Bekle, kendi söner','garnizon ve refah zarar görür',()=>F.isyanSec(v.c,'bekle')]];}};
KR.yara={sure:18,vars:0,baslik:v=>`${window.__yr224f.T[v.t].ik} Ağır yara`,metin:v=>`${window.__yr224f.OLAY[v.t]} Cerrah bekliyor: "Ya sararız, iz kalır; ya da şansımızı deneriz. Çabuk karar ver, kan kaybediyorsun."`,
 sec:v=>{const F=window.__yr224f,t=F.T[v.t];return [['🩹 Bırak, sarsınlar',`${t.ad}: ${t.not}`,()=>{F.ekle(v.t);return `${t.ik} Yaran sarıldı; ${t.ad.toLocaleLowerCase('tr')} artık senin bir parçan.`;}],['⚕ Riskli tedavi',`şans ≈%${F.sansY()} · tutmazsa yara kalır, travma +10`,()=>F.tedavi(v.t)]];}};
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
function hafta(){if(S.kr226||window.__yt78&&!window.__yt78.izin(15)||R()>.22)return;const L=benim();const r=R();
 if(r<.35&&L.length){const lim=L.filter(c=>{try{return LIMANLI(c);}catch(e){return false;}});if(lim.length){ac('veba',{c:lim[Math.floor(R()*lim.length)]});return;}}
 if(r<.7&&L.length){ac('yangin',{c:L[Math.floor(R()*L.length)]});return;}
 if(S.aktif&&S.aktif.tur==='yol'&&!S.savas&&orduSay()>=10)ac('pusu',{n:8+Math.floor(R()*25)});}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S.gun%10===7)hafta();}catch(e){}return r;};}catch(e){}
if(typeof document==='undefined'||!document.body)return;
/* ---------- arayüz ---------- */
const css=document.createElement('style');css.textContent=`#kr226{position:fixed;inset:0;z-index:9750;background:rgba(14,4,2,.86);display:flex;align-items:center;justify-content:center;padding:14px}
#kr226 .k{width:100%;max-width:420px;background:#2a120c;border:1.5px solid #e0603a;border-radius:14px;padding:12px 14px 14px;color:#fbe6d8;text-align:center;box-shadow:0 0 40px rgba(224,96,58,.35)}
#kr226 .t{height:7px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden;margin-bottom:8px}#kr226 .t u{display:block;height:100%;background:linear-gradient(90deg,#ff5a3a,#ffb04a);transition:width .25s linear}
#kr226 h3{margin:0 0 4px;font-size:19px}#kr226 p{font-size:15px;line-height:1.42;margin:4px 0 10px}
#kr226 .b{display:flex;flex-direction:column;gap:7px}#kr226 .b button{min-height:50px;border-radius:11px;border:1px solid rgba(224,96,58,.55);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}#kr226 .b button small{display:block;font-weight:600;font-size:11px;opacity:.78}
#kr226 .s{display:flex;justify-content:space-between;align-items:center;font-size:13px;opacity:.8;margin-top:8px}#kr226 .s button{background:none;border:none;color:inherit;font:inherit;text-decoration:underline;padding:4px}`;document.head.appendChild(css);
function ov(h){let o=document.getElementById('kr226');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='kr226';document.body.appendChild(o);}o.innerHTML=h;}
let SON=0,ID=null;
/* savaşta, düelloda, kuşatmada, savunmada açılmaz: süresi de işlemez, iş bitince gelir */
const mesgul226=()=>!!(S.savas||S.duello||S.kusatma||(window.__sv50&&window.__sv50.acik)||(window.__dnz&&S.dnz&&S.dnz.yolda&&document.getElementById('dnz')));
function ciz(){const K=S.kr226,D=KR[K.tip];if(!D){S.kr226=null;return;}const L=D.sec(K.v);const kap=CFGK();
 ov(`<div class="k kt-${K.tip}">${kap?'':`<div class="t"><u style="width:${(K.kalan/K.toplam*100).toFixed(1)}%"></u></div>`}<h3>${D.baslik(K.v)}</h3><p>${D.metin(K.v)}</p><div class="b">${L.map((x,i)=>`<button data-kr="${i}">${x[0]}<small>${x[1]}</small></button>`).join('')}</div>
 <div class="s"><span>${kap?'⏸ Süresiz':`⏳ <b class="kr2n">${Math.ceil(K.kalan)}</b> sn`}</span><button data-kr="ayar">${kap?'⏱ Süreyi aç':'⏸ Süresiz yap'}</button></div></div>`);}
function tik(){const K=S&&S.kr226;if(!K){clearInterval(ID);ID=null;return;}if(mesgul226()){ov(null);SON=0;return;}if(!document.getElementById('kr226'))ciz();if(CFGK()||document.hidden)return;const now=Date.now();const dt=SON?(now-SON)/1000:0;SON=now;K.kalan=Math.max(0,K.kalan-dt);
 const u=document.querySelector('#kr226 .t u'),n=document.querySelector('#kr226 .kr2n');if(u)u.style.width=(K.kalan/K.toplam*100).toFixed(1)+'%';if(n)n.textContent=Math.ceil(K.kalan);
 if(K.kalan<=0){clearInterval(ID);ID=null;kapat('zaman');}}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{const K=S&&S.kr226;if(K&&S.ekran==='oyun'){if(mesgul226())ov(null);else if(!document.getElementById('kr226'))ciz();if(!ID){SON=Date.now();ID=setInterval(tik,250);}}else if(!K){ov(null);}}catch(e){}return x;};
document.addEventListener('visibilitychange',()=>{SON=Date.now();});
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-kr]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 if(b.dataset.kr==='ayar'){try{CFG.kriz226Kapali=!CFGK();cfgKaydet();}catch(e){}SON=Date.now();ciz();return;}
 clearInterval(ID);ID=null;kapat(+b.dataset.kr);},true);
})();

/* ================= ADIM 227: VASALLIK DERİNLEŞTİ + DOST ŞEHRİ SAVUNMA =================
   Oyunun ilk büyük dönemi vasallık: bir beyin sancağı altında güçlenir, lordlarla aranı düzeltirsin.
   1) 📜 Hizmet defteri (efendinin huzurunda): hizmet puanı ve rütbe.
      Sipahi → Alaybeyi (100 puan, efendiyle ilişki 40) → Sancakbeyi (250, 60) → Beylerbeyi (500, 80).
      Her rütbe: ordu sınırı +, haftalık tımar geliri +, haftalık nüfuz. İlişki düşerse rütbe de düşer.
   2) Efendinin emirleri (~3 haftada bir ferman): sınır kalesinde nöbet tut · divana gel · asker gönder ·
      hazineye akçe. Kabul edip yaparsan puan, ilişki, nüfuz; reddedersen ya da süreyi kaçırırsan bedeli var.
   3) Dost şehri kuşatması: efendinin devletinin düşmanı onun bir şehrini kuşatabilir. Ulak gelir:
      🐎 Yola çık · 📦 Asker gönder · ✋ Gidemem. Şehre varınca: ⚔ Kuşatmayı kır (meydan savaşı) ·
      🏃 Hattı yarıp içeri gir (biraz kayıp; içerdeysen son hücumda surlarda sen savaşırsın) · uzakta bekle.
      Gün dolunca savunma (garnizon + gönderdiğin askerler + sen) kuşatanla tartılır; düşerse şehir el değiştirir.
      Kurtardığın şehrin lordu da sana minnet duyar (ilişki +20).
   4) Haftalık sadakat: hizmette geçen her hafta puan; paralı askerler de puan toplar (daha az). */
(function(){
if(typeof window==='undefined'||window.__vs227)return;window.__vs227=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};const KA=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const LA=c=>{try{return lordAd(c);}catch(e){try{return CITY_EK[c].lord;}catch(x){return 'Bey';}}};
const E=(x,e)=>{try{return ekle(x,e);}catch(z){return x;}};
const node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
const nf=(x,m)=>{try{window.__nf193&&window.__nf193.nEkle(x,m);}catch(e){}};
const il=c=>{try{return (S.lordIliski&&S.lordIliski[c])||0;}catch(e){return 0;}};
const ilEkle=(c,n)=>{try{S.lordIliski[c]=cl(il(c)+n,-100,100);}catch(e){}};
const RUT=[{ad:'Sipahi',ik:'🐎',p:0,il:0,cap:0,gel:0,nf:0},{ad:'Alaybeyi',ik:'🚩',p:100,il:40,cap:10,gel:40,nf:1},{ad:'Sancakbeyi',ik:'🏳',p:250,il:60,cap:25,gel:120,nf:2},{ad:'Beylerbeyi',ik:'👑',p:500,il:80,cap:50,gel:300,nf:3}];
const V=()=>{const v=S.vs227=S.vs227||{p:{},r:0,emir:null,sonEmir:0,ks:null};v.p=v.p||{};return v;};
const vasal=()=>!!(S&&S.hizmet&&S.hizmet.tur!=='parali'&&S.hizmet.lord);
const efendi=()=>S.hizmet&&S.hizmet.lord;
const devlet=()=>{try{return sahipOf(efendi());}catch(e){return null;}};
const puan=()=>{const l=efendi();return l?(V().p[l]||0):0;};
function pEkle(n,neden){const l=efendi();if(!l)return;const v=V();v.p[l]=Math.max(0,(v.p[l]||0)+n);if(n>=10&&neden){try{toast(`📜 Hizmet +${n} · ${neden}`);}catch(e){}}rutbeKontrol();}
function rutbe(){if(!vasal())return 0;const p=puan(),i=il(efendi());let r=0;RUT.forEach((x,k)=>{if(p>=x.p&&i>=x.il)r=k;});return r;}
function rutbeKontrol(){const v=V(),r=rutbe();if(!vasal()){v.r=0;return;}if(r>v.r){try{gunlukYaz(`${RUT[r].ik} ${E(LA(efendi()),'in')} divanında ${RUT[r].ad} oldun!`);}catch(e){}if(v.enr==null)v.enr=v.r||0;if(r>v.enr){v.enr=r;try{itibarEkle(30*r);}catch(e){}}v.terfi=r;}
 else if(r<v.r){try{gunlukYaz(`${E(LA(efendi()),'in')} gözünden düştün; rütben ${RUT[r].ad} oldu.`);toast('Rütben düştü: '+RUT[r].ad);}catch(e){}}v.r=r;}
/* rütbe getirileri: HIZMET'e canlı ek */
try{['timar','zeamet'].forEach(t=>{const H=HIZMET[t];const c0=H.capEk,g0=H.gelir;
 Object.defineProperty(H,'capEk',{get(){try{return c0+(S&&S.hizmet&&S.hizmet.tur===t?RUT[rutbe()].cap:0);}catch(e){return c0;}},configurable:true});
 Object.defineProperty(H,'gelir',{get(){try{return g0+(S&&S.hizmet&&S.hizmet.tur===t?RUT[rutbe()].gel:0);}catch(e){return g0;}},configurable:true});});}catch(e){}
/* ---------- emirler ---------- */
function sehirlerOf(k){try{return Object.keys(CITIES).filter(c=>sahipOf(c)===k);}catch(e){return [];}}
function dusmanlar(k){let L=[];try{L=DUSMANLAR.filter(x=>x.includes(k)).map(x=>x[0]===k?x[1]:x[0]);}catch(e){}try{Object.keys(S.diplo||{}).forEach(x=>{if(S.diplo[x].d==='savas'&&x!==k&&k==='oyuncu')L.push(x);});}catch(e){}
 L=[...new Set(L)].filter(x=>x!==k&&x!=='oyuncu'&&sehirlerOf(x).length);
 if(!L.length){try{L=[...new Set(Object.keys(CITIES).map(c=>sahipOf(c)))].filter(x=>x&&x!==k&&x!=='oyuncu');}catch(e){}}return L;}
function sinirSehri(k){const B=sehirlerOf(k),D=dusmanlar(k).flatMap(sehirlerOf);if(!B.length)return null;if(!D.length)return B[Math.floor(R()*B.length)];
 return B.map(c=>[c,Math.min(...D.map(d=>Math.hypot(CITIES[c].x-CITIES[d].x,CITIES[c].y-CITIES[d].y)))]).sort((a,b)=>a[1]-b[1])[0][0];}
function emirUret(){const l=efendi(),k=devlet();if(!l||!k)return null;/* savaş çağrısı: oyun_78 */if(window.__sf78&&R()<.35){const sf=window.__sf78.uret();if(sf)return sf;}const r=R();
 if(r<.3){const c=sinirSehri(k)||l;return {t:'nobet',c,gun:4,say:0,son:S.gun+25};}
 if(r<.5)return {t:'divan',c:l,son:S.gun+15};
 if(r<.75&&orduSay()>=10)return {t:'asker',n:Math.max(5,Math.round(orduSay()*.12))};
 return {t:'akce',n:Math.round(150+(HIZMET[S.hizmet.tur].gelir||60)*1.5)};}
function emirMetin(e){if(!e)return '';if(e.t==='nobet')return `${CA(e.c)} kalesinde ${e.gun} gün nöbet tut (${e.say||0}/${e.gun})`;if(e.t==='divan')return `${E(CA(e.c),'ye')} gel, divanda bulun`;
 if(e.t==='asker')return `Efendine ${e.n} asker gönder`;if(e.t==='akce')return `Hazineye ${e.n} akçe yardım et`;if(e.t==='savun')return `${CA(e.c)} kuşatmasını kır`;if(e.t==='sefer')return `${CA(e.c)} önünde ${KA(e.k)} ordusuyla savaş (${e.guc} kişi)`;return '';}
const EIL={nobet:5,divan:2,asker:4,akce:3,savun:5,sefer:5};/* hükümdarın işi +2 ile +5 arası ilişki getirir */
function emirBitti(e,ok){const v=V(),l=efendi();v.emir=null;v.sonEmir=S.gun;
 if(ok){const p=e.t==='nobet'?30:e.t==='divan'?20:e.t==='asker'?25:20;pEkle(p,'emir yerine geldi');const y=EIL[e.t]||4;if(l)ilEkle(l,y);nf(3,'efendinin emri');return `📜 Emir yerine geldi: ${emirMetin(e)}. ${LA(l)} memnun (hizmet +${p}, ilişki +${y}).`;}
 pEkle(-15);if(l)ilEkle(l,-4);try{gunlukYaz(`📜 Efendinin emrini yerine getirmedin: ${emirMetin(e)} (ilişki −4).`);toast('📜 Emir kaçtı: ilişki −4');}catch(x){}return '';}
function emirKabul(e){const v=V();if(e.t==='asker'){if(orduSay()<e.n)return '';const n=e.n;try{askerKayip(n,1);}catch(x){}return emirBitti(e,true);}
 if(e.t==='akce'){if(S.para<e.n)return 'Kesende o kadar akçe yok.';S.para-=e.n;return emirBitti(e,true);}
 v.emir=e;return `📜 Emri kabul ettin: ${emirMetin(e)}. Son gün: ${e.son}. (📋 Görevler'de)`;}
function emirRet(e){const v=V(),l=efendi();v.sonEmir=S.gun;pEkle(-10);if(l)ilEkle(l,-6);return `Ulağa "Şimdi olmaz" dedin. ${LA(l)} bunu not etti (ilişki −6).`;}
/* ---------- dost şehri kuşatması ---------- */
function ksBaslat(){const k=devlet();if(!k||V().ks)return;const D=dusmanlar(k);if(!D.length)return;const c=sinirSehri(k);if(!c||c===S.sehir&&S.aktif)return;
 let a=D[0];try{a=D.map(x=>[x,Math.min(...sehirlerOf(x).map(d=>Math.hypot(CITIES[c].x-CITIES[d].x,CITIES[c].y-CITIES[d].y)))]).sort((p,q)=>p[1]-q[1])[0][0];}catch(e){}
 const b=(CITY_EK[c]||{}).b||2;V().ks={c,k:a,guc:Math.round(180+b*70+R()*120),bas:S.gun,bit:S.gun+10+Math.floor(R()*5),yardim:0,ic:false,ulak:1};
 try{akisEkle(`🏰 ${KA(a)} ordusu ${E(CA(c),'yi')} kuşattı!`,'dunya');}catch(e){}}
function savunma(q){const b=(CITY_EK[q.c]||{}).b||2;return 90+b*80+q.yardim*1.6+(q.ic&&S.sehir===q.c?(()=>{try{return orduGucHam()*1.1;}catch(e){return 0;}})():0);}
function ksBitir(kazandi,neden){const q=V().ks;if(!q)return '';V().ks=null;const k0=sahipOf(q.c);
 if(kazandi){const l=efendi();pEkle(q.ic||neden==='kir'?40:15,'şehir kurtuldu');if(l)ilEkle(l,10);ilEkle(q.c,20);nf(8,'kuşatma kırıldı');try{itibarEkle(q.ic||neden==='kir'?60:10);}catch(e){}
  if(V().emir&&V().emir.t==='savun')V().emir=null;try{akisEkle(`🛡 ${CA(q.c)} kuşatması kırıldı; ${KA(q.k)} ordusu çekildi.`,q.ic||neden==='kir'?'oyuncu':'dunya');}catch(e){}
  return `🛡 ${CA(q.c)} kurtuldu! ${LA(q.c)} ellerine sarıldı (ilişki +20); efendin de memnun.`;}
 if(!q.ic&&!q.yardim&&window.__th99&&window.__th99.acik()){/* sen karışmadın: şehir tarihteki sahibinde kalır, ama efendin yokluğunu unutmaz */const l=efendi();pEkle(-15);if(l)ilEkle(l,-6);if(V().emir&&V().emir.t==='savun')V().emir=null;try{akisEkle(`🔥 ${KA(q.k)} ordusu ${E(CA(q.c),'in')} çevresini yakıp çekildi.`,'dunya');}catch(e){}return `🔥 ${CA(q.c)} dayandı ama çevresi yandı. ${l?LA(l):'Efendin'} seni surlarda göremedi (ilişki −6).`;}
 S.sahip=S.sahip||{};S.sahip[q.c]=q.k;try{akisEkle(`⚔ ${CA(q.c)} düştü: ${KA(q.k)} şehri ${E(KA(k0),'den')} aldı.`,'dunya');}catch(e){}
 if(S.hizmet&&S.hizmet.lord===q.c){try{gunlukYaz('Hizmetindeki lordun şehri düştü; hizmetin sona erdi.');}catch(e){}S.hizmet=null;}
 if(V().emir&&V().emir.t==='savun'){const e=V().emir;V().emir=null;if(!q.ic)emirBitti(e,false);}
 try{lordUygula();}catch(e){}return `⚔ ${CA(q.c)} düştü. Kuşatanlar sancaklarını burçlara dikti.`;}
function ksGun(){const q=V().ks;if(!q)return;if(sahipOf(q.c)!==devlet()&&devlet()){V().ks=null;return;}
 if(S.gun<q.bit)return;
 if(q.ic&&S.sehir===q.c&&!S.aktif&&!node()&&!S.savas){sonHucum(q);return;}
 const s=savunma(q),ok=R()<cl(s/(s+q.guc),.08,.92);const m=ksBitir(ok);if(m&&(q.ic||q.yardim))S.son={metin:m,chg:[]};}
function sonHucum(q){/* savunma ekranı varsa son hücum orada oynanır (oyun_50) */if(window.__sv50&&window.__sv50.dostSon(q))return;try{savasBaslat({ad:`${KA(q.k)} hücum kolları`,sayi:Math.max(30,Math.round(q.guc*.55-q.yardim*.6))});if(S.savas){S.savas.ks227={c:q.c,t:'son'};S.savas.arazi='gecit';S.savas.kayit&&S.savas.kayit.push('🧱 Surlardasın: dar burçlar savunana yarar.');}}catch(e){const m=ksBitir(R()<.5);S.son={metin:m,chg:[]};}}
function kir(){const q=V().ks;if(!q||S.sehir!==q.c)return null;try{savasBaslat({ad:`${KA(q.k)} kuşatma ordusu`,sayi:Math.max(30,q.guc)});if(S.savas)S.savas.ks227={c:q.c,t:'kir'};}catch(e){return null;}render();return true;}
function gir(){const q=V().ks;if(!q||S.sehir!==q.c||q.ic)return null;const n=orduSay();const k=n?(()=>{try{return askerKayip(Math.max(1,Math.round(n*(.05+R()*.06))));}catch(e){return 0;}})():0;q.ic=true;pEkle(10);
 return `Gece karanlığında kuşatma hattını yardın${k?`; ${k} asker düştü`:''}. Kapılar ardından kapandı: artık ${CA(q.c)} savunucularındansın. Son hücum ${Math.max(0,q.bit-S.gun)} gün sonra.`;}
function yolla(n){const q=V().ks;if(!q)return '';n=Math.min(n,orduSay());if(n<1)return 'Gönderecek askerin yok.';try{askerKayip(n,1);}catch(e){}q.yardim+=n;pEkle(Math.min(25,5+Math.round(n/3)),'yardım gönderdin');ilEkle(q.c,5);
 return `${n} asker ${E(CA(q.c),'ye')} yola çıktı; garnizon güçlenecek.`;}
try{const _sb=savasBitir;savasBitir=function(s){const sv=S.savas,K=sv&&sv.ks227;const r=_sb.apply(this,arguments);try{if(K){const q=V().ks;if(q&&q.c===K.c){
 if(s==='zafer'){S.kv227=ksBitir(true,K.t==='kir'?'kir':'ic');}
 else if(K.t==='son'){S.kv227=ksBitir(false);}else{const dus=Math.max(0,(sv.ilk||q.guc)-((sv.dusman&&sv.dusman.sayi)||0));q.guc=Math.max(40,q.guc-dus);S.kv227=`Kuşatma ordusunu kıramadın ama ${dus} adamını yere serdin; kuşatanlar zayıfladı.`;}}}}catch(e){}return r;};}catch(e){}
/* ---------- günlük / haftalık ---------- */
let KART=null;
function gunluk(){if(!S.hizmet){/* hizmet bitince efendinin kuşatması da oyuncunun işi olmaktan çıkar */if(S.vs227)S.vs227.ks=null;KART=null;return;}const v=V(),e=v.emir;
 if(e){if(e.t==='nobet'&&S.sehir===e.c&&!S.aktif&&S.mod==='sehir'){e.say=(e.say||0)+1;if(e.say>=e.gun){const m=emirBitti(e,true);if(m&&!node())S.son={metin:m,chg:[]};}}
  else if(e.t==='divan'&&S.sehir===e.c&&!S.aktif){const m=emirBitti(e,true);if(m&&!node())S.son={metin:m,chg:[]};}
  else if(e.son&&S.gun>e.son)emirBitti(e,false);}
 ksGun();const q=v.ks;if(q&&q.ulak&&vasal()){q.ulak=0;if(!node()&&S.sehir!==q.c&&!KART)KART={t:'ks'};else if(node()&&orduSay()>20)yolla(Math.round(orduSay()*.1));}}
function haftalik(){if(!S.hizmet)return;const v=V();pEkle(vasal()?2:1);
 if(vasal()){const r=rutbe();if(RUT[r].nf)nf(RUT[r].nf);
  if(!v.emir&&S.gun-(v.sonEmir||0)>=35&&!node()&&!KART&&R()<.6){const e=emirUret();if(e)KART={t:'emir',e};}
  if(!v.ks&&R()<.08)ksBaslat();}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{gunluk();if(S.gun%7===4)haftalik();}catch(e){}return r;};}catch(e){}
function ekOy(){const r=rutbe();return r>=3?2:r>=2?1:0;}
function ayril(yol){const l=efendi(),k=devlet();if(!l||!k)return '';const n=(()=>{try{return S.nf193&&S.nf193.timar||{};}catch(e){return {};}})();
 if(yol==='baris'){if(il(l)<80)return `${LA(l)} seni bırakmak istemiyor (ilişki 80 gerekir).`;
  let c=Object.keys(n).find(x=>sahipOf(x)===k&&x!==l)||sehirlerOf(k).filter(x=>x!==l&&!/Padişah|Sultan|Kral|Çar|Şah|Doj/.test(LA(x))).sort((a,b)=>((CITY_EK[a]||{}).b||2)-((CITY_EK[b]||{}).b||2))[0];
  if(!c)return 'Sana verilecek bir sancak kalmamış.';S.sahip=S.sahip||{};S.sahip[c]='oyuncu';S.mulk=S.mulk||{};S.mulk[c]={garnizon:90+((CITY_EK[c]||{}).b||2)*30,vergi:'orta',huzur:70,vali:null,alinan:S.gun};S.lordIliski[c]=100;
  S.hizmet=null;V().ks=null;try{const D=diplo(k);D.d='baris';D.il=Math.min(100,(D.il||0)+15);D.ittifak=true;}catch(e){}try{itibarEkle(200);lordUygula();}catch(e){}
  try{akisEkle(`👑 ${E(LA(l),'in')} rızasıyla ${CA(c)} artık bağımsız bir beyliğin merkezi.`,'oyuncu');}catch(e){}
  return `${LA(l)} seni kucakladı: "Sancağını kendin taşı artık." ${CA(c)} senin; efendinle dost ve müttefik kaldın. 3 şehre ulaşınca kendi devletini kurabilirsin.`;}
 /* isyan */
 S.hizmet=null;V().ks=null;let gelen=[];try{const D=diplo(k);D.d='savas';D.bas=S.gun;D.skor=0;D.il=-60;}catch(e){}ilEkle(l,-60);
 for(const c of sehirlerOf(k)){if(c===l||/Padişah|Sultan|Kral|Çar|Şah|Doj/.test(LA(c)))continue;if(il(c)>=50&&(!window.__kd99k||window.__kd99k.destek(c)<50)){try{if(window.__sy220f)window.__sy220f.devredil(c,'isyana katıldı');else{S.sahip[c]='oyuncu';}gelen.push(CA(c));}catch(e){}}}
 try{akisEkle(`⚔ ${S.ad} ${E(KA(k),'ye')} karşı isyan bayrağı açtı!`,'oyuncu');}catch(e){}
 return `İsyan bayrağını açtın! ${KA(k)} artık düşmanın.${gelen.length?` Sana katılan beyler: ${gelen.join(', ')}.`:' Hiçbir bey henüz sana katılmadı.'}`;}
window.__vs227f={ekOy,ayril,kart:()=>KART,dusmanlar,sinirSehri,devlet,RUT,rutbe,puan,pEkle,emirUret,emirMetin,emirKabul,emirRet,ksBaslat,ksBitir,savunma,kir,gir,yolla,V};
window.__vs227g=function(){const L=[];try{const v=S.vs227;if(!v)return L;if(v.emir){const e=v.emir;L.push({ik:'📜',b:`Efendinin emri${e.son?' · '+Math.max(0,e.son-S.gun)+' gün':''}`,m:emirMetin(e),ip:LA(efendi())+' bekliyor.'});}
 if(v.ks&&vasal()){const q=v.ks;L.push({ik:'🏰',b:`Kuşatma · hücuma ${Math.max(0,q.bit-S.gun)} gün`,m:`${CA(q.c)} kuşatma altında (${KA(q.k)})`,ip:q.ic?'İçerdesin: son hücumda surlarda olacaksın.':'Git: kuşatmayı kır ya da hattı yarıp içeri gir.'});}}catch(e){}return L;};
if(typeof document==='undefined'||!document.body)return;
/* ---------- arayüz ---------- */
const css=document.createElement('style');css.textContent=`
.vs2d{margin:6px 0;padding:8px 10px;border-radius:11px;background:rgba(201,162,39,.1);border:1px solid rgba(201,162,39,.45);font-size:13px}
.vs2d b{font-size:15px}.vs2d .bar{display:block;height:7px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden;margin:5px 0}.vs2d .bar u{display:block;height:100%;background:linear-gradient(90deg,#c9a227,#ffe08a)}
.vs2d small{display:block;opacity:.8}.vs2d button{margin-top:6px;min-height:38px;width:100%;border-radius:9px;border:1px solid #e8c25a;background:#4a3210;color:#ffe6a8;font:inherit;font-weight:800}
.vs2y{position:relative;height:0;margin:0!important;z-index:3}.vs2y .vs2k{position:absolute;left:10px;right:10px;bottom:12px;margin:0}.vs2k{display:block;margin:0 0 6px;padding:8px;border-radius:11px;border:1.5px solid #e0604a;background:linear-gradient(160deg,#5a160e,#2a0a06);color:#fff;font-size:13px;text-align:center}
.vs2k .r{display:flex;gap:6px;margin-top:6px}.vs2k button{flex:1;min-height:42px;border-radius:9px;border:1px solid rgba(255,180,150,.6);background:rgba(255,255,255,.08);color:#fff;font:inherit;font-weight:800;font-size:13px}
#vs227{position:fixed;inset:0;z-index:9743;background:rgba(8,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#vs227 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:14px;color:#f3e2b8;text-align:center}#vs227 h3{margin:0 0 6px;font-size:19px}#vs227 p{font-size:15px;line-height:1.45;margin:6px 0 12px}
#vs227 .b{display:flex;flex-direction:column;gap:7px}#vs227 .b button{min-height:48px;border-radius:11px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:800;font-size:15px}#vs227 .b button small{display:block;font-weight:600;font-size:11px;opacity:.75}#vs227 .b button:disabled{opacity:.4}`;document.head.appendChild(css);
const mesgul=()=>!!(S.savas||S.duello||S.olum||S.konusma||S.hikayeKart||S.esirSecim||S.kusatma||S.kov218||S.son||S.yk224||(window.__sv50&&window.__sv50.acik)||S.kr226||document.getElementById('bl208')||document.getElementById('sy220')||document.getElementById('nr225'));
function ov(h){let o=document.getElementById('vs227');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='vs227';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
/* emri yerine getirecek asker ya da akçe yok mu */
const yetmez=e=>e.t==='asker'?orduSay()<e.n:e.t==='akce'?S.para<e.n:false;
function kartHTML(K){const l=efendi();
 if(K.t==='emir'){const e=K.e;const imm=e.t==='asker'||e.t==='akce';return `<div class="k" data-g94="emir:${SEHIR_KULTUR(l)}:${l}"><h3>📜 ${E(LA(l),'in')} fermanı</h3><p>Ulak mühürlü kâğıdı uzattı: "${emirMetin(e)}." ${e.son?`Süre: ${e.son-S.gun} gün.`:''}</p><div class="b">
 <button data-vs="kabul" ${yetmez(e)?'disabled':''}>✅ ${imm?'Hemen yerine getir':'Emri kabul et'}<small>${yetmez(e)?(e.t==='asker'?`${e.n} askerin yok`:'kesende o kadar akçe yok'):'hizmet puanı, ilişki ve nüfuz'}</small></button><button data-vs="ret">✋ Şimdi olmaz<small>ilişki −6 · hizmet −10</small></button></div></div>`;}
 const q=V().ks;if(!q)return '';const n=Math.max(5,Math.round(orduSay()*.3));
 return `<div class="k" data-g94="kusatma"><h3>📯 ${CA(q.c)} kuşatıldı!</h3><p>${E(LA(l),'in')} ulağı nefes nefese: "${KA(q.k)} ordusu (${q.guc} kişi) ${E(CA(q.c),'yi')} sardı. Son hücuma ${q.bit-S.gun} gün var. Efendimiz yardım bekliyor!"</p><div class="b">
 <button data-vs="git">🐎 Yola çık<small>şehre varınca kuşatmayı kır ya da içeri gir</small></button><button data-vs="yolla" ${orduSay()<5?'disabled':''}>📦 ${n} asker gönder<small>garnizon güçlenir · sen yerinde kalırsın</small></button><button data-vs="gidemem">✋ Gidemem<small>ilişki −6</small></button></div></div>`;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return x;
 let tek=false;if(S.kv227&&!S.savas){S.son={metin:S.kv227,chg:[]};S.kv227=null;tek=true;}
 const v=S.vs227;if(v&&v.terfi!=null&&!S.son&&!S.savas){const r=v.terfi;v.terfi=null;S.son={metin:`${RUT[r].ik} ${E(LA(efendi()),'in')} divanında kaftan giydirildi: artık ${RUT[r].ad}sın! Ordu sınırı +${RUT[r].cap}, tımar geliri +${RUT[r].gel}/hafta, haftada ${RUT[r].nf} nüfuz.`,chg:[]};tek=true;}
 if(tek){setTimeout(()=>{try{render();}catch(e){}},0);return x;}
 if(KART&&!mesgul())ov(kartHTML(KART));else if(!KART)ov(null);
 const app=document.getElementById('app');
 /* hizmet defteri */
 if(app&&S.panel==='lord'&&S.hizmet&&S.hizmet.lord===S.sehir&&!app.querySelector('.vs2d')){const w=app.querySelector('.win');const h=w&&w.querySelector('h3');if(h){const r=rutbe(),p=puan(),N=RUT[r+1];
  const e=V().emir;const bar=N?Math.min(100,p/N.p*100):100;
  h.insertAdjacentHTML('afterend',`<div class="vs2d"><b>${RUT[r].ik} ${vasal()?RUT[r].ad:'Paralı asker'}</b> · hizmet ${p}${N&&vasal()?` / ${N.p}`:''}<span class="bar"><u style="width:${bar}%"></u></span>${vasal()?(N?`<small>Sıradaki: ${N.ik} ${N.ad} — ${N.p} puan ve ilişki ${N.il} (sende ${il(S.sehir)})</small>`:'<small>En yüksek rütbedesin.</small>'):'<small>Sadakat yemini edince (tımar) rütbe yolu açılır.</small>'}
  ${vasal()&&ekOy()?`<small>🗳 Divanda oyun ${1+ekOy()} sayılır.</small>`:''}${vasal()&&r>=3?`<button data-vs="ayr_baris">🤝 Barışla ayrıl: kendi sancağını iste (ilişki 80)</button>`:''}${vasal()&&window.__kd99k?'<button data-kd99="ac" style="background:#5a160e;border-color:#e0604a">🤫 '+window.__kd99k.tr(devlet(),'Kralı devir')+'</button>':''}${e?`<small>📜 Emir: ${emirMetin(e)}${e.son?' · '+Math.max(0,e.son-S.gun)+' gün':''}</small>`:vasal()&&S.gun-(V().sonEmir||0)>=7?'<button data-vs="iste">📜 Efendiden emir iste</button>':''}</div>`);}}
 /* kuşatılmış dost şehirde */
 const q=v&&v.ks;if(app&&q&&S.sehir===q.c&&S.mod==='sehir'&&!S.panel&&!S.aktif&&!S.savas&&!app.querySelector('.vs2k')){const w=app.querySelector('.win');if(w){const rs=[...w.children].find(e=>e.tagName==='svg'||e.tagName==='IMG');/* şehir adı üstüne binmesin diye resmin altında durur */
  (rs||w).insertAdjacentHTML(rs?'afterend':'afterbegin',`<div class="vs2y"><div class="vs2k">🏰 <b>${CA(q.c)}</b> kuşatma altında · ${KA(q.k)} ~${q.guc} kişi · hücuma ${Math.max(0,q.bit-S.gun)} gün${q.ic?' · 🛡 içerdesin':''}<div class="r"><button data-vs="kir">⚔ Kuşatmayı kır</button>${q.ic?'':'<button data-vs="gir">🏃 Hattı yarıp gir</button>'}</div></div></div>`);}}
 /* haritada kuşatma işareti */
 const sv=document.querySelector('.harkap svg');if(sv){let g=sv.querySelector('g.vs2m');if(q&&CITIES[q.c]){const C=CITIES[q.c];const hh=`<circle cx="${C.x}" cy="${C.y}" r="4.2" fill="none" stroke="#ff4a2a" stroke-width=".9" stroke-dasharray="1.6 1"/><text x="${C.x+4}" y="${C.y-3}" font-size="4">🏰</text>`;
  if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','vs2m');g.setAttribute('pointer-events','none');}if(g.dataset.h!==hh){g.innerHTML=hh;g.dataset.h=hh;}if(sv.lastChild!==g)sv.appendChild(g);}else if(g)g.remove();}
}catch(e){if(window.console)console.error('vs227',e);}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-vs]');if(!b)return;ev.preventDefault();ev.stopPropagation();const a=b.dataset.vs;let m=null;
 if(a==='iste'){const e=emirUret();if(e){KART={t:'emir',e};}render();return;}
 if(a==='kir'){kir();return;}
 if(a==='ayr_baris'||a==='ayr_isyan'){m=ayril(a==='ayr_baris'?'baris':'isyan');S.panel=null;if(m)S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();return;}
 if(a==='gir'){m=gir();}
 else{const K=KART;if(a==='kabul'&&K&&K.t==='emir'&&yetmez(K.e)){render();return;}/* emir kaybolmasın, kart açık kalsın */
  KART=null;ov(null);if(!K){render();return;}
  if(a==='kabul')m=emirKabul(K.e);else if(a==='ret')m=emirRet(K.e);
  else if(a==='yolla')m=yolla(Math.max(5,Math.round(orduSay()*.3)));
  else if(a==='gidemem'){const l=efendi();if(l)ilEkle(l,-6);pEkle(-5);m=`Ulağı eli boş gönderdin. ${LA(l)} bunu unutmayacak (ilişki −6).`;}
  else if(a==='git'){const q=V().ks;if(q&&!S.aktif&&!S.savas){S.hedef=q.c;S.hedefYer=null;try{if(S.mod==='sehir')S.mod='dunya';yolaBasla(true);}catch(e){}if(!S.aktif)m=`Yol hazır değil; haritadan ${CA(q.c)} şehrine git.`;}}}
 if(m)S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();},true);
})();

/* ================= ADIM 228: YENİ OYUNCU İÇİN BÜYÜK SADELEŞTİRME =================
   Kullanıcı: "Arkadaşım girdi, hiçbir şey anlamadı, çıktı." Yeni başlayana yük olan her şey sadeleşti:
   1) Hızlı karakter: Yeni hayat → medeniyet → aile/yol → OYUN. Ad, görünüm, çocukluk, hikâye ve özet kendiliğinden
      seçilir. İsteyen köken ekranındaki "✏ Ad, görünüm ve çocukluğu kendim seçeyim" ile eski ayrıntılı yola döner.
   2) Görevlerde tek rehber: yol görevi varken "İlk hedef" ve "Rehber" tekrarları gizli; uzun vadeli rüya hedefi
      Tanınan olunca görünür.
   3) Binalara ilk girişte otomatik "Nasıl oynanır" kartı yok (❔ düğmesi sağ altta, istenince açar).
   4) Şehir ekranı: "Burada kimler var" sırası kalktı; refah/sadakat/güvenlik tek ince satır; küçük düğmeler
      tek sıra simge (🗺 Harita ilk sırada).
   5) Ordu sekmesi: ordun ve yoldaşın yokken ordugâh görevleri ve devriye kutusu görünmez. */
(function(){
if(typeof window==='undefined'||window.__sd228)return;window.__sd228=1;
/* ---------- 2) tek rehber ---------- */
window.__sade228=function(L){const b=x=>String(x.b||'');const yol=L.some(x=>/^Yol\b/.test(b(x))),ilk=L.some(x=>/^İlk hedef/.test(b(x)));let n=0;try{n=nam();}catch(e){}
 return L.filter(x=>{const t=b(x);if(yol&&/^(İlk hedef|Rehber)/.test(t))return false;if(ilk&&/^Rehber/.test(t))return false;if(n<1&&/^Rüya/.test(t))return false;return true;});};
if(typeof document==='undefined'||!document.body)return;
/* ---------- 1) hızlı karakter ---------- */
const hizli=()=>false;/* kullanıcı isteği: karakter ve çocukluk ekranları geri geldi */
function bekleTikla(adim,sinir){let n=0;const f=()=>{n++;if(n>sinir||!S){perde(false);return;}const r=adim();if(r==='bitti'){perde(false);return;}setTimeout(f,r==='bekle'?140:60);};setTimeout(f,30);}
function perde(ac){let o=document.getElementById('sd228p');if(!ac){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='sd228p';o.innerHTML='<div><b>⚜</b><span>Çocukluğun geçiyor…</span></div>';document.body.appendChild(o);}}
const gor=sel=>[...document.querySelectorAll(sel)].filter(e=>e.offsetParent!==null&&!e.disabled);
window.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a],[data-sd228]');if(!b||!S)return;
 if(b.dataset.sd228==='ayr'){ev.preventDefault();ev.stopPropagation();S.ayr228=true;S.ekran='kimlik';render();try{window.scrollTo(0,0);}catch(e){}return;}
 const a=b.dataset.a;
 if(a==='yeni'||a==='yeniOyun'){S.ayr228=false;return;}
 if(a==='medIleri'&&hizli()){/* asıl işleyici kimlik ekranını açar; biz adı seçip köken ekranına geçeriz */
  setTimeout(()=>{if(!S||S.ekran!=='kimlik'||!hizli())return;if(!S.ad){const r=gor('[data-a="rastAd"]')[0];if(r)r.click();}const i=document.getElementById('ad');if(i&&!i.value&&S.ad){i.value=S.ad;}
   const k=gor('[data-a="kimlikIleri"]')[0];if(k)k.click();},40);return;}
 if(a==='kokenIleri'&&hizli()){perde(true);
  bekleTikla(()=>{const e=S.ekran;if(e==='oyun')return 'bitti';
   if(e==='cocuk'){const L=gor('[data-a="ksecim"]');if(!L.length)return 'bekle';L[Math.floor(Math.random()*L.length)].click();return 'bekle';}
   if(e==='hikaye'){const L=gor('[data-a="yer"]');const h=L.find(x=>/Kervansaray|han/i.test(x.textContent))||L[0];if(!h)return 'bekle';h.click();return 'bekle';}
   if(e==='ozet'){const s=gor('[data-a="basla"]')[0];if(!s)return 'bekle';s.click();return 'bekle';}
   return 'bekle';},120);}
},true);
/* köken ekranına kısa kimlik satırı + ayrıntılı yol bağlantısı */
try{const _k=window.ekranKoken;if(typeof _k==='function'){window.ekranKoken=function(){let h=_k.apply(this,arguments);try{if(hizli()){const ad=S.ad||'—',civ=(S.civ&&S.civ.ad)||'',sh=S.dogum&&CITIES[S.dogum]?CITIES[S.dogum].ad:'';
 const satir=`<div class="sd228k"><span>👤 <b>${esc(ad)}</b> · ${esc(civ)}${sh?' · '+esc(sh):''}</span><button data-sd228="ayr">✏ Ad, görünüm ve çocukluğu kendim seçeyim</button></div>`;
 h=h.replace(/(<button[^>]*data-a="kokenIleri")/,satir+'$1');
 h=h.replace(/İleri → çocukluğun/,'⚔ Oyuna başla');}}catch(e){}return h;};}}catch(e){}
/* ---------- 4-5) şehir ve ordu ---------- */
const css=document.createElement('style');css.textContent=`

.sd228a{grid-column:1/-1;padding:8px 10px;border-radius:10px;border:1px dashed rgba(224,179,84,.45);font-size:13px;opacity:.85;line-height:1.35}

.sd228t{position:absolute;z-index:6;display:flex;justify-content:center;flex-wrap:nowrap;gap:3px;padding:0 5px;box-sizing:border-box;pointer-events:none}
.sd228t button{pointer-events:auto;flex:1 1 auto;min-width:0;justify-content:center;overflow:hidden;display:flex;align-items:center;gap:1px;height:24px;padding:0 2px;border-radius:7px;border:1px solid rgba(242,230,200,.35);background:rgba(26,18,10,.72);color:#f2e6c8;font:inherit;font-size:11px;font-weight:700;white-space:nowrap;backdrop-filter:blur(2px)}.sd228t button span{overflow:hidden;text-overflow:ellipsis}
body.sd228 #app svg.sh200sv g.etiket{display:none}
#sd228p{position:fixed;inset:0;z-index:99990;background:#0b0806;display:flex;align-items:center;justify-content:center;color:#e8c25a;font-size:17px}
#sd228p div{display:flex;flex-direction:column;align-items:center;gap:10px}#sd228p b{font-size:44px;animation:sd228d 1.2s ease-in-out infinite}@keyframes sd228d{50%{opacity:.35;transform:scale(.9)}}
.sd228k{display:flex;flex-direction:column;gap:6px;margin:4px 0 10px;padding:8px 10px;border-radius:11px;border:1px solid rgba(224,179,84,.4);background:rgba(255,255,255,.04);font-size:15px}
.sd228k button{background:none;border:none;color:#e8c25a;font:inherit;font-size:13px;text-decoration:underline;text-align:left;padding:2px 0}
body.sd228 #app .ks-kim .ks-kis{display:none!important}
body.sd228 #app .ks-kim>p{margin:2px 0!important;font-size:13px;justify-content:flex-end!important}body.sd228 #app .ks-kim>p>span{display:none!important}
body.sd228 #app .sh-serit{margin:2px 0 4px!important;padding:3px 6px!important;font-size:11px!important;min-height:0!important}
body.sd228 #app .sh-serit *{font-size:11px!important}
body.sd228 #app .sh200k{display:none!important}
body.sd228 #app .sh200k button{flex-direction:column!important;justify-content:center!important;gap:1px!important;min-height:46px!important;padding:3px 1px!important;text-align:center!important}
body.sd228 #app .sh200k i{font-size:17px!important}body.sd228 #app .sh200k span{font-size:11px!important;font-weight:700;max-width:100%}
body.sd228 #app .sh200k [data-a="dunyayaCik"]{order:-1;border-color:#e8c25a!important;background:linear-gradient(160deg,#5a3c14,#2a1a08)!important}
body.sd228 #app .sh200 .sh200b{height:clamp(86px,15vh,130px)!important}body.sd228 #app .sh200 .sh200b b{font-size:17px!important}body.sd228 #app .sh200 .sh200b small{font-size:11px!important}
body.sd228.sh200on #app .win:has(.sh200k)>svg.sh200sv{height:var(--shr,clamp(130px,24vh,200px))!important}
#tk191q{display:none!important}
body.sd228 #app .chip.exit[data-a="panelKapat"]{display:none!important}
body.sd228 #app [data-pz205="ayr"].sd228x,body.sd228 #app [data-k="inz"][data-t="han159"],body.sd228 #app .sd228x{display:none!important}
.sd228z{grid-column:1/-1;font-size:11px;opacity:.75;padding:4px 2px}
body.sd228bos #app .o173h,body.sd228bos #app .o173r,body.sd228yol #app .w207d{display:none!important}`;document.head.appendChild(css);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{const B=document.body;B.classList.add('sd228');
 let bos=false,yol=false;try{bos=orduSay()===0&&!(S.yoldas||[]).length;yol=!(S.yoldas||[]).length;}catch(e){}B.classList.toggle('sd228bos',bos);B.classList.toggle('sd228yol',yol);
 if(yol){document.querySelectorAll('#app button').forEach(b=>{if(/Yoldaşı devriyeye gönder/.test(b.textContent||''))b.classList.add('w207d');});}
 try{const A=[...document.querySelectorAll('#app [data-a="atolyeAc"]')];if(A.length&&S.para<ATOLYE_BEDEL*.5&&!document.querySelector('#app .sd228a')){A.forEach(b=>b.style.display='none');const p=A[0].parentNode;if(p)p.insertAdjacentHTML('beforeend',`<div class="sd228a">🔒 ${A.length} çeşit atölye açılabilir · her biri ${fmt(ATOLYE_BEDEL)} akçe (sende ${fmt(S.para)}). Önce gündelik çalış, ticaretle sermaye biriktir.</div>`);}}catch(e){}
 try{const sv=document.querySelector('#app .win svg.sh200sv');const w=sv&&sv.parentNode;if(sv&&w){const K=[...w.querySelectorAll('.sh200k [data-b]')].map(b=>[b.dataset.b,(b.querySelector('i')||{}).textContent||'',(b.querySelector('span')||{}).textContent||b.dataset.b]);
  let t=w.querySelector('.sd228t');if(!t&&K.length){if(getComputedStyle(w).position==='static')w.style.position='relative';t=document.createElement('div');t.className='sd228t';t.innerHTML=K.map(([k,i,a])=>`<button data-b="${k}">${i}<span>${esc(a.replace('Ulu Cami','Cami'))}</span></button>`).join('');w.appendChild(t);}
  if(t){const a=sv.getBoundingClientRect(),b=w.getBoundingClientRect();t.style.top=(a.bottom-b.top-30)+'px';t.style.left=(a.left-b.left)+'px';t.style.width=a.width+'px';}}}catch(e){}
 try{const ay=document.querySelector('#app [data-pz205="ayr"]');if(ay&&/Ayrıntı/.test(ay.textContent))ay.classList.add('sd228x');
  document.querySelectorAll('#app [data-t="han159"][data-k="oda"]').forEach(b=>{if(/Oda kirala/.test(b.textContent))b.classList.add('sd228x');});
  if(S.panel==='demirci'){const lim=Math.max(1200,(S.para||0)*4);const L=[...document.querySelectorAll('#app .win button')].filter(b=>!b.closest('.seg')&&!/ders/i.test(b.textContent)&&!b.classList.contains('sd228x'));let gz=0,ana=null;
   L.forEach(b=>{const m=(b.textContent||'').replace(/\./g,'').match(/(\d{3,6})\s*akçe/);if(m&&+m[1]>lim){b.classList.add('sd228x');gz++;ana=b.parentNode;}});
   if(gz&&ana&&!ana.querySelector('.sd228z'))ana.insertAdjacentHTML('beforeend',`<div class="sd228z">+${gz} pahalı parça gizli · paran arttıkça burada görünür</div>`);}}catch(e){}
 const g=document.querySelector('#app .sh200');if(g&&!g.querySelector('[data-sd228c]')){g.insertAdjacentHTML('beforeend',`<button class="sh200b" data-a="dunyayaCik" data-sd228c="1" style="background-image:linear-gradient(180deg,rgba(10,6,3,.05) 25%,rgba(10,6,3,.88)),url(kart/mekan/sehir_kapisi.jpg)"><i>🗺</i><b>Şehirden çık</b><small>haritaya, yola</small></button>`);}
}catch(e){}return x;};
})();

/* ================= ADIM 229: REHBER PARMAĞI (yeni başlayan için resimli yol gösterme) =================
   Yolun (kökene göre görev zinciri) şu anki adımı için ekranda neye dokunacağını gösterir:
   dokunulacak düğmenin etrafında parlayan halka + 👆 parmak + kısa bir balon ("Pazara gir", "Al'a bas"...).
   Ekran değiştikçe parmak bir sonraki dokunuşa geçer: şehir → bina → sekme → düğme; harita → şehir → yola çık.
   Balondaki ✕ ile kapatılır (Karakter › Senin yolun'dan ya da yeni oyunda yeniden açılır).
   Başka bir pencere (kart, konuşma, savaş) açıkken görünmez. */
(function(){
if(typeof window==='undefined'||window.__rp229)return;window.__rp229=1;
if(typeof document==='undefined'||!document.body)return;
const $=s=>document.querySelector(s);
const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;};
const yaz=(re,kap)=>{const L=[...document.querySelectorAll((kap||'#app')+' button')].filter(b=>vis(b)&&!b.disabled&&!b.classList.contains('dr-e')/* derin resmin yazısı asıl düğmeye basar, öğretici o basışı engellerdi */&&re.test((b.textContent||'').replace(/\s+/g,' ')));return L[0]||null;};
const sehirde=()=>S.mod==='sehir'&&!S.panel&&!S.aktif;
const haritada=()=>S.mod==='dunya';
const bina=b=>$(`#app .sh200 [data-b="${b}"]`)||$(`#app .sd228t [data-b="${b}"]`);
const geri=()=>$('#app .win h3 .geri')||$('#app [data-a="panelKapat"]');
function cik(){if(S.panel)return [geri(),'Geri dön'];if(sehirde())return [$('#app [data-sd228c]')||$('#app [data-a="dunyayaCik"]'),'Şehirden çık'];return [null];}
/* pazar, demirci, atölye ve tüccar Ticaret'in içindedir */
const TIC=['pazar','demirci','atolye','tuccar'];
function binaya(b,ad){if(S.panel===b)return null;if(S.panel==='ticaret'&&TIC.includes(b))return [$(`#app .tic61 [data-b="${b}"]`),ad];if(TIC.includes(b)&&sehirde()&&!S.panel)return [bina('ticaret'),'Ticarete gir'];if(S.panel)return [geri(),'Geri dön, sonra '+ad];if(haritada()&&!S.aktif)return [sehirEl(S.sehir)||$('.harsheet [data-a="sehreDon"]'),'Şehre gir'];if(sehirde())return [bina(b),ad];return [null];}
/* harita WebGL'dir, şehirlerin düğmesi yoktur: şehrin ekrandaki yerine görünmez bir işaret konur, parmak onu gösterir */
function sehirEl(c){const y=$(`#app text.lbl[data-c="${c}"]`)||$(`#app g.tb211[data-c="${c}"]`);if(y&&vis(y))return y;const G=window.__glHarita,k=G&&G.sehirler&&G.sehirler.find(x=>x.id===c),cv=G&&G.host||$('#glharita canvas')||$('.harkap canvas')||$('canvas');if(!k||!cv)return null;const r=cv.getBoundingClientRect(),q29=G.ekran?G.ekran(k.x,k.y):[k.x*G.cam.z+G.cam.x,k.y*G.cam.z+G.cam.y],x=r.left+q29[0],y2=r.top+q29[1];
 let e=document.getElementById('rp229c');if(!e){e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.id='rp229c';document.body.appendChild(e);}e.setAttribute('style',`position:fixed;pointer-events:none;width:52px;height:52px;left:${x-26}px;top:${y2-26}px;z-index:1`);const ic=x>30&&x<innerWidth-30&&y2>r.top+20&&y2<Math.min(r.bottom,innerHeight-90),ak=S.sehir+'|'+c+'|'+S.gun;if(!ic&&G.goster&&gosterdi!==ak){gosterdi=ak;setTimeout(()=>{try{G.goster(c);}catch(e){}},700);}return ic?e:null;}
let gosterdi='';
function komsu(){try{const c=S.sehir,L=(komsular(c)||[]).filter(x=>CITIES[x]);if(L.length)return L.sort((a,b)=>Math.hypot(CITIES[a].x-CITIES[c].x,CITIES[a].y-CITIES[c].y)-Math.hypot(CITIES[b].x-CITIES[c].x,CITIES[b].y-CITIES[c].y))[0];}catch(e){}return null;}
function yolculuk(hedefSec){/* haritada bir şehre git */
 if(S.aktif)return [null];if(!haritada())return cik();
 const y=$('.harsheet [data-a="yolaCik"]');if(y&&vis(y))return [y,'Yola çık'];
 const c=hedefSec();if(c){const t=sehirEl(c);return t?[t,`${CITIES[c].ad} şehrine dokun`]:[null,'',`Haritada ${ekTR(CITIES[c].ad,'yi')} bul, dokun: yola çıkarsın`];}return [null];}
function enKar(){try{const c=S.sehir,K=(komsular(c)||[]).filter(x=>CITIES[x]);let en=null;for(const g in MALLAR){if(MALLAR[g].ozel||!(S.pazar[c]&&S.pazar[c][g]>0))continue;const a=alis1(c,g);if(a>(S.para||0)*.4)continue;for(const d of K){const k=Math.floor(satis1(d,g)*(1-(window.__gm234f?window.__gm234f.oran(d):0)))-a;if(!en||k>en.k)en={g,c:d,k};}}return en&&en.k>0?en:null;}catch(e){return null;}}
function satYeri(g){try{const c=S.sehir,K=(komsular(c)||[]).filter(x=>CITIES[x]);return K.sort((a,b)=>satis1(b,g)-satis1(a,g))[0]||null;}catch(e){return komsu();}}
function pazarAl(ucuz){const r=binaya('pazar','Pazara gir');if(r)return r;/* pazarın giriş ekranı (oyun_51): önce bir bölüme girilir */if(!ucuz&&!$('#app [data-a="pzsec"]')){const y=$('#app [data-pz51="yemek"]');if(y)return [y,'Yiyecek bölümüne gir'];}if(ucuz){const E=enKar();if(E){const kart=$(`#app [data-a="pzsec"][data-g="${E.g}"]`);if(kart&&!kart.classList.contains('on'))return [kart,`Bunu al: ${ekTR(CITIES[E.c].ad,'de')} tanesi ~${E.k} akçe kârlı`];if(!kart){const tab=$(`#app [data-pz51="${MALLAR[E.g].kat}"]`)||$(`#app .pzkat [data-k="${MALLAR[E.g].kat}"]`)||$('#app [data-pz51=""]');if(tab)return [tab,`Kârlı mal burada: ${MALLAR[E.g].ad}`];}}else{const L=[...document.querySelectorAll('#app [data-a="pzsec"]')];if(!L.length){const y=$('#app [data-pz51="yemek"]');if(y)return [y,'Yiyecek bölümüne gir'];}const bol=L.find(b=>/Bol|▼/.test(b.textContent));if(bol&&!bol.classList.contains('on'))return [bol,'Bol (ucuz) mala dokun'];}}const al=$('#app [data-a="al"]:not([disabled])');if(ucuz&&al&&vis(al)&&(+al.dataset.n||1)<5&&(()=>{try{return alis1(S.sehir,al.dataset.t)*((+al.dataset.n||1)+5)<=(S.para||0)*.7;}catch(e){return false;}})()){const p5=yaz(/^\s*\+5\s*$/);if(p5)return [p5,'Miktarı artır: +5'];}if(al&&vis(al))return [al,'“Hepsini al”a bas'];const g=$('#app [data-a="pzsec"]');return [g,'Bir mala dokun'];}
function pazarSat(karli){const r=binaya('pazar','Pazara gir, malını sat');if(r)return r;const sat=$('#app [data-a="sat"]:not([disabled])');if(sat&&vis(sat)){if(karli&&/\(−\d+\)/.test(sat.textContent)){S.rp229zarar=S.sehir;return [geri(),'Burada zararına! Başka şehre götür'];}return [sat,'“Hepsini sat”a bas'];}
 {const sm=$('#app [data-pz51m="sat"]:not(.on)');if(sm&&vis(sm))return [sm,'Sat\'a geç, sonra malına dokun'];}
 let g=null;try{const L=[...document.querySelectorAll('#app [data-a="pzsec"]')];g=L.find(b=>(S.stok[b.dataset.g]||0)>0&&!b.classList.contains('on'));}catch(e){}if(g)return [g,'Aldığın mala dokun'];
 const k=$('#app [data-pz51="el"]')||$('#app [data-pz51=""]')||[...document.querySelectorAll('#app .pzkat button,#app [data-pz205]')].find(b=>vis(b));return [k,k&&k.dataset.pz51==='el'?'Elimdekiler: malını buradan sat':'Malının bölümünü bul'];}
function lk79(w,ad){const b=window.__sl79&&window.__sl79.acik()&&window.__sl79.dugme(w);return b&&vis(b)?[b,ad]:null;}
function sekmeDugme(panel,ad,sekRe,dugRe,dugAd){const r=binaya(panel,ad);if(r)return r;const d=dugRe&&yaz(dugRe);if(d)return [d,dugAd];const s=sekRe&&yaz(sekRe);if(s)return [s,'Bu sekmeye dokun'];
 /* arenanın resimli bölüm menüsü (Turnuva · Asker al · Eğitim · Dövüş): düğmenin adı <b> içinde */
 if(sekRe){const g=[...document.querySelectorAll('#app [data-a="arenaGit284"]')].find(b=>vis(b)&&sekRe.test(((b.querySelector('b')||b).textContent||'').trim()));if(g)return [g,'Bu bölüme dokun'];}return arenaDon();}
/* arenanın başka bölümündeyken: önce arena menüsüne dön */
function arenaDon(){const g=S.panel==='arena'&&$('#app [data-a="arenaAna284"]');return g&&vis(g)?[g,'Arena menüsüne dön']:[null];}
const Y=()=>S.yol199;
const ZN={kervan:3,kilic:2,sokak:2,saray:1};
function zorunlu(){const y=Y();if(!y||y.bitti||!S.rp229z||S.rp229serbest)return false;if(y.adim>=(ZN[y.k]||2)){S.rp229serbest=1;try{const dk=window.__uf84?window.__uf84.denkle(y.k):'';S.son={metin:(dk?dk+' ':'')+'🎓 Öğretici bitti! Artık serbestsin: dilediğin yere git, dilediğini yap. Kabul ettiğin işler 📋 listesine düşer; en altta ufkundaki hedef durur.',chg:[]};kaydet();setTimeout(()=>{try{render();}catch(e){}},50);}catch(e){}return false;}return true;}
function hedef(){const y=Y();if(!y||y.bitti||S.rp229off)return [null];if(S.huzur&&S.panel==='lord'){const H=S.huzur;if(H.cevap){const kb=$('#app [data-a="huzurKapat"]');if(kb&&vis(kb))return [kb,'Huzurdan çekil'];}else{const xi=(H.sec||[]).findIndex(z=>z.d);const cb=xi>=0&&$(`#app [data-a="huzurCevap"][data-i="${xi}"]`);if(cb&&vis(cb))return [cb,'İpucu: lordun derdine uygun söz bu'];}}if(y.son){if(S.panel)return [geri(),'✅ Görev tamam! Geri dön'];return [null];}const k=y.k,a=y.adim,B=y.baz||{};if(S.enc&&!(k==='kilic'&&a===3)){const sira=(k==='kilic'||k==='sokak')?['reis','savas','kac','ode']:['ode','kac','reis','savas'];let eb=null;for(const q of sira){const e=$(`#app [data-a="encSec"][data-k="${q}"]:not([disabled])`);if(e&&vis(e)){eb=e;break;}}if(eb)return [eb,{ode:'Haracı ver, yoluna devam et',kac:'Geri çekil, yoluna bak',reis:'Reisi teke tek dövüşe çağır',savas:'Savaşa gir'}[eb.dataset.k]];}if(UI.erzakUyari){const eb=$('#app [data-a="erzakYol"]');if(eb&&vis(eb))return [eb,'Erzakın yok! Önce yol erzağı al'];}
 if(k==='kervan'){
  if(a===0)return pazarAl();
  if(a===1)return sekmeDugme('arena','Yol tehlikeli: arenadan asker tut',/^\s*Asker al\s*$/,/^\s*1 al\s*$/,'Dokun, asker yazılsın: yolda yükünü korurlar');
  if(a===2){if(S.sehir===B.sehir){if(S.panel==='pazar'||sehirde()||S.panel)return cik();return yolculuk(komsu);}if(haritada()&&!S.aktif){const g=$('.harsheet [data-a="sehreDon"]');return [g||sehirEl(S.sehir),'Şehre gir'];}return pazarSat();}
  if(a===3||a===6){const elde=Object.entries(S.stok||{}).some(([g,v])=>v>0&&!!MALLAR[g]&&(S.rp229al||{})[g]);
   if(!elde)return pazarAl(true);
   if(S.rp229alc===S.sehir||S.rp229zarar===S.sehir){if(S.panel||sehirde())return cik();const g0=Object.keys(S.rp229al||{}).find(g=>S.stok[g]>0);return yolculuk(()=>g0?satYeri(g0):komsu());}
   if(haritada()&&!S.aktif){const g=$('.harsheet [data-a="sehreDon"]');return [g||sehirEl(S.sehir),'Şehre gir'];}return pazarSat(true);}
  if(a===4)return sekmeDugme('atolye','Atölyeye gir',null,/Atölye|atölye|dükkânı|tezgâhı|ocağı/,'Bir atölye aç');
  if(a===5)return sekmeDugme('tuccar','Tüccara gir',/Kervanlar/,/kervan kur/i,'Kervanını kur');}
 if(k==='kilic'){
  if(a===0){/* ilk adım: 5 akçelik pehlivan dövüşü de beceri kazandırır; parayı derse harcatma (ders yalnız dövüş açılmazsa) */
   const r=sekmeDugme('arena','Arenaya gir',/^\s*(?:🥊)?\s*Dövüş\s*$/,/pehlivan|ödül \d+ akçe/i,'Pehlivanla dövüş: kazansan da yenilsen de dövüşün gelişir');if(r&&r[0]&&!(S.panel==='arena'&&r[1]==='Bu sekmeye dokun'&&yaz(/Dövüş dersi/)))return r;
   return sekmeDugme('arena','Arenaya gir',/^\s*(?:🥊)?\s*Dövüş\s*$/,/Dövüş dersi/,'Dövüş dersi al');}
  if(a===1)return sekmeDugme('arena','Arenaya gir',/^\s*(?:🥊)?\s*Dövüş\s*$/,/pehlivan|ödül \d+ akçe/i,'Bir rakip seç');
  if(a===2)return sekmeDugme('arena','Arenaya gir',/^\s*Asker al\s*$/,/^\s*1 al\s*$/,'Dokun, asker yazılsın; basılı tutarsan hızlanır');
  if(a===3){if(S.enc){const eb=$('#app [data-a="encSec"][data-k="reis"]:not([disabled])')||$('#app [data-a="encSec"][data-k="savas"]:not([disabled])');if(eb&&vis(eb))return [eb,eb.dataset.k==='reis'?'Reisi teke tek dövüşe çağır':'Savaşa gir'];}if(S.yerOlay){const sb=$('#app [data-a="yerSec"][data-k="saldir"]:not([disabled])');if(sb&&vis(sb))return [sb,'Saldır! Haydutlara dal'];}if(S.aktif)return [null];if(!haritada())return cik();let e=null,yk='';try{/* yakında (3 gün) çete yoksa şehrin yanına bir tane çıkar */if(!Object.keys(YER).some(i=>YER[i]&&YER[i].tur==='cete'&&!YER[i].olu&&gunNokta(S.poz218||CITIES[S.sehir],YER[i])<=3)&&typeof ceteYeni==='function'){const C=ceteYeni(S.sehir,true);if(C){S.ceteler=S.ceteler||[];S.ceteler.push(C);try{ceteSenkron();}catch(x){}setTimeout(()=>{try{render();}catch(x){}},30);}}const P=S.poz218||CITIES[S.sehir];const L=Object.keys(YER).filter(i=>YER[i]&&YER[i].tur==='cete'&&!YER[i].olu).sort((a,b)=>Math.hypot(YER[a].x-P.x,YER[a].y-P.y)-Math.hypot(YER[b].x-P.x,YER[b].y-P.y));const id=L[0];e=id&&$(`#app [data-y="${id}"]`);yk=id&&YER[id].c&&CITIES[YER[id].c]?CITIES[YER[id].c].ad:'';}catch(x){}const y=$('.harsheet [data-a="yolaCik"]');if(y&&vis(y))return [y,'Yola çık, çeteye saldır'];return [e,'🏴 Haydut çetesine dokun',yk?`🏴 En yakın haydut çetesi ${yk} yakınında: haritayı oraya kaydır, 🏴 işaretine dokun`:null];}
  if(a===4){const r=binaya('arena','Arenaya gir');if(r)return r;const tr=$('#app [data-gt239="tur"]:not([disabled])')||$('#app [data-gt239="ac"][data-t="tek"]:not([disabled])');if(tr&&vis(tr))return [tr,tr.dataset.gt239==='tur'?'Sıradaki tur: dövüşe çık':'Günlük turnuva: Teke tek'];const gt=yaz(/Günlük turnuva/);if(gt)return [gt,'Günlük turnuvaya gir'];const tl=$('#app [data-a="arenaGit284"][data-k="turnuva"]');if(tl&&vis(tl))return [tl,'Turnuva bölümüne gir'];const ge=yaz(/^\s*‹\s*Geri\s*$/);if(ge&&UI.arenaSek==='turnuva')return [ge,'Geri dön, günlük turnuvayı seç'];return arenaDon();}
  if(a===5)return lk79('parali','Paralı asker ol')||lk79('hizmet','Hizmetine girmek istediğini söyle')||lk79('bahsis','Kâtibe bahşiş ver')||sekmeDugme('lord','Lorda git',null,/Konuş/,'Lordla konuş');}
 if(k==='saray'){
  if((a<3||a===4)&&window.__sl79&&window.__sl79.acik()){const u=lk79('bahsis','Kâtibe bahşiş ver')||lk79('siyaset','Şehrin hâlini konuş')||lk79('hediye','Bir armağan ver')||lk79('armagan','Armağanın olduğunu söyle');if(u)return u;return [document.querySelector('#sl79 [data-f="kapat"]'),'Salona dön'];}
  const yedek=r=>{const c=S.sehir,kg=(S.kabulGun||{})[c],kalan=kg!=null&&S.gun-kg<7?7-(S.gun-kg):0,hb=(S.lh203||{})[c],hed=(S.para||0)>=100&&!(hb!=null&&S.gun-hb<7),blok=kalan&&!hed;
  if(S.panel==='lord'){const pg=$('#pg203:not([hidden]) [data-d="1"]:not([disabled])');if(pg&&vis(pg)&&!(r&&r[0]&&vis(r[0])))return [pg,'Sonraki sayfaya geç'];if(kalan&&hed){const h=$('#app .m285g [data-t="sl79"]');if(h&&vis(h))return [h,'Huzura '+kalan+' gün var; konuş, armağan ver'];}}
  const bitik=S.rp229lg===S.gun;if(r&&r[0]&&!r[0].disabled&&!blok&&!(bitik&&S.panel!=='lord'))return r;if(S.panel==='lord')S.rp229lg=S.gun;if(!sehirde()&&!S.panel)return r||[null];if(S.panel&&S.panel!=='han')return [geri(),kalan?'Lord seni '+kalan+' gün sonra dinler; geri dön':'Lord bugün başka iş görmez; geri dön'];const d=$('#app [data-a="dinlen"]:not([disabled])');if(S.panel==='han'&&d&&vis(d))return [d,kalan>1?'Bir gece dinlen; huzura '+kalan+' gün var':'Bir gece dinlen, yarın yine huzura çık'];return [bina('han'),kalan>1?'Lord '+kalan+' gün sonra dinler; hana git':'Hana git, bir gece kal'];};
  if(a===0||a===2)return yedek(sekmeDugme('lord','Lordun salonuna gir',null,/Konuş|Kâtibe bahşiş|Huzura çık/,'Lordla konuş'));
  if(a===1||a===4)return yedek(sekmeDugme('lord','Lordun salonuna gir',null,/Konuş|Kâtibe bahşiş|Huzura çık/,'Gönlünü kazan: huzura çık, doğru sözü söyle'));
  if(a===3||a===5)return lk79('parali','Paralı asker ol')||lk79('hizmet','Hizmetine girmek istediğini söyle')||lk79('bahsis','Kâtibe bahşiş ver')||sekmeDugme('lord','Lordun salonuna gir',null,/Konuş/,'Lordla konuş');}
 if(k==='sokak'){
  if(a>=1&&a<=3&&S.panel==='arka'&&UI.ak201&&UI.ak201!=='is'&&!document.getElementById('gz52')){const g=$('#app [data-ak201=""]');if(g&&vis(g))return [g,'Arka sokağa dön'];}
  if(a===0)return binaya('arka','Arka sokaklara gir')||[null];
  if(a===1||a===2||a===3){const gi=document.getElementById('gz52');if(gi){const q=x=>gi.querySelector(x),son=q('.gz-haz.son');if(son){const b=q('[data-g="kapat"]');return b?[b,'Arka sokağa dön']:[null];}const b=q('[data-g="is"][data-k="kese"]')||q('[data-g="basla"]');return b?[b,b.dataset.g==='is'?'Kese kapma: ilk işin':'Başla: basılı tut, altın bantta bırak']:[null];}if(window.__tk238f&&window.__tk238f.yorgun())return sekmeDugme('han','Yorgunsun: hana git',null,/dinlen/i,'Bir gece kal, dinlen');const r=sekmeDugme('arka','Arka sokaklara gir',null,/İşler.*kese/i,'Gizli işler: kese kap');if(r&&r[0])return r;return sekmeDugme('arka','Arka sokaklara gir',null,/^\s*(?:🕶)?\s*Gizli işler\s*›?\s*$/,'Gizli işler');}
  if(a===5)return sekmeDugme('arka','Arka sokaklara gir',null,/Dövüş|Gizli işler/,'Dövüş ya da gizli iş');
  if(a===4)return sekmeDugme('arka','Arka sokaklara gir',null,/Tayfa/,'Tayfana adam al');}
 return [null];}
/* engel: üstte bir pencere varsa gösterme */
const ENGEL='#yl199,#bl208,#sr210,#nr225,#kr226,#vs227,#sy220,#yr224,#cg222,#bl221,#tk191,#sh192,#sd228p,.sd203p,#kv218';
function duelloIp(){try{const d=S.duello;if(!d||d.bitti||d.faz!=='sec'||(S.rp229d||0)>=3)return null;const H=HAMLE2[d.hamle];if(!H)return null;const k=H.dogru||H.acik||(H.k==='acik'?'vsag':null);if(!k)return null;const b=document.querySelector(`[data-a="duello"][data-k="${k}"]`);if(!b||b.disabled)return null;
 const ad={bsol:'Soldan geliyor: Sol blok',bsag:'Sağdan geliyor: Sağ blok',egil:'Tepeden iniyor: Eğil'}[k]||(H.k==='kor'?`Kapalı tarafa değil, ${k==='vsag'?'sağdan':'soldan'} vur`:'Açık verdi: VUR!');return [b,ad];}catch(e){return null;}}
function engel(){if(!S||S.ekran!=='oyun'||S.konusma||S.savas||S.duello||S.hikayeKart||S.enc||S.olay161||S.kusatma||S.esirSecim||S.yerOlay)return true;{const ov=document.getElementById('ov');if(ov&&!ov.hidden)return true;}/* ☰ menü açıkken parmak menünün üstüne çizilmez *//* sıra: önce sinematik, sonra yol kartı, sonra mekân tanıtımı, en son parmak */if(document.getElementById('sinema')||document.getElementById('kapigec')||(S.yol199&&!S.yol199.bitti&&(!S.yol199.giris||S.yol199.son)))return true;try{const T=window.__tk191,k=T&&T.aktif();if(k&&T.K[k]&&!S.ogretici&&(k==='duello'||!(S.rp229z&&!S.rp229serbest))&&(!S.tanit||S.tanit['x191_'+k]==null))return true;}catch(e){}return [...document.querySelectorAll(ENGEL)].some(e=>{const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&e.getBoundingClientRect().height>0;});}
let el=null;
function ciz(){let o=document.getElementById('rp229');let t=null,yazi='';try{const dI=!document.querySelector('#tk191')&&duelloIp();if(dI){t=dI[0];yazi=dI[1];}else if(!engel()){zorunlu();/* son adım bittiyse öğreticiyi kapatır */const r=hedef();t=r&&r[0];yazi=r&&r[1]||'';}}catch(e){t=null;}
 if(!t||!vis(t)){const ser=(()=>{try{if(engel())return null;/* yol şeridi yalnız harita ve şehir sekmesinde: karakter, envanter gibi sayfalarda üstünü örtüyordu (eleştirmen, 30 Aralık) */if(typeof UI!=='undefined'&&UI.sekme&&UI.sekme!=='harita')return null;const r=hedef();return r&&r[2];}catch(e){return null;}})();if(ser){if(!o){o=document.createElement('div');o.id='rp229';o.innerHTML='<div class="h"></div><div class="p">👆</div><div class="b"><span></span><button data-rp229="x">✕</button></div>';document.body.appendChild(o);}o.style.display='block';o.classList.remove('zr');o.querySelector('.h').style.cssText='display:none';o.querySelector('.p').style.cssText='display:none';const b=o.querySelector('.b');b.querySelector('span').textContent=ser;b.style.cssText=`left:12px;right:12px;top:${innerHeight*.16}px`;return;}if(o)o.style.display='none';return;}
 const R=t.getBoundingClientRect();const cx=R.left+R.width/2,cy=R.top+R.height/2;
 const ust=document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,cx)),Math.min(innerHeight-1,Math.max(0,cy)));if(!(t instanceof SVGElement)&&ust&&!(t.contains(ust)||ust.contains(t)||ust===t)&&!ust.closest('#rp229')){if(o)o.style.display='none';return;}
 if(!o){o=document.createElement('div');o.id='rp229';o.innerHTML='<div class="h"></div><div class="p">👆</div><div class="b"><span></span><button data-rp229="x">✕</button></div>';document.body.appendChild(o);}
 o.style.display='block';o.classList.toggle('zr',zorunlu());const pad=4,h=o.querySelector('.h'),p=o.querySelector('.p'),b=o.querySelector('.b');p.style.display='';
 h.style.cssText=`left:${R.left-pad}px;top:${R.top-pad}px;width:${R.width+pad*2}px;height:${R.height+pad*2}px`;
 const asagi=cy<innerHeight*.55;p.style.left=(cx-14)+'px';p.style.top=(asagi?R.bottom+2:R.top-40)+'px';p.classList.toggle('ters',!asagi);
 b.querySelector('span').textContent=yazi;const bw=Math.min(240,innerWidth-20);let bl=Math.max(10,Math.min(innerWidth-bw-10,cx-bw/2));
 b.style.cssText=`left:${bl}px;width:${bw}px;top:${asagi?R.bottom+40:R.top-82}px`;
 /* 30 Aralık (eleştirmen: balon gösterdiği düğmenin ya da yanındakilerin üstüne biniyordu): balon, düğmelerle en az çakışan yere konur; parmak hedefin dibinde kalır */
 try{const bh=b.offsetHeight||40,al=x=>x!==t&&!t.contains(x)&&!x.contains(t)&&vis(x),D=[...document.querySelectorAll('#app button,#app [data-a],.duelfs button')].filter(al).map(x=>x.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0),
   /* yazı ve resim de örtülmesin (asker alırken askerin adı kapanıyordu); düğmeden az sayılır */DY=[...document.querySelectorAll('#app b,#app strong,#app h3,#app h4,#app p,#app small,#app img')].filter(x=>al(x)&&!x.closest('button')).map(x=>x.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0);
  const kes=(y)=>{const r={l:bl,r:bl+bw,t:y,b:y+bh};let a=0;if(r.t<R.bottom+2&&r.b>R.top-2&&r.l<R.right&&r.r>R.left)a+=1e6;for(const q of D){const w=Math.min(r.r,q.right)-Math.max(r.l,q.left),h=Math.min(r.b,q.bottom)-Math.max(r.t,q.top);if(w>0&&h>0)a+=w*h;}for(const q of DY){const w=Math.min(r.r,q.right)-Math.max(r.l,q.left),h=Math.min(r.b,q.bottom)-Math.max(r.t,q.top);if(w>0&&h>0)a+=w*h*.6;}return a;};
  const Y=[asagi?R.bottom+40:R.top-bh-40,asagi?R.top-bh-40:R.bottom+40,8,innerHeight-bh-8,R.bottom+6,R.top-bh-6].filter(y=>y>=4&&y+bh<=innerHeight-4);
  let en=null,ek=Infinity;Y.forEach((y,i)=>{const v=kes(y)+i;if(v<ek){ek=v;en=y;}});if(en!=null)b.style.top=en+'px';}catch(e){}
 /* düelloda balon düğmelerin ve can çubuklarının üstünde durur */
 if(S.duello)p.style.display='none';/* parmak alttaki düğmenin yazısını kapatıyordu; halka ve balon yeter */
 const nf=S.duello&&document.querySelector('[data-a="duello"][data-k="nefes"]');if(nf){b.style.top='auto';b.style.bottom=(innerHeight-nf.getBoundingClientRect().top+12)+'px';}}
const css=document.createElement('style');css.textContent=`
#rp229{position:fixed;inset:0;pointer-events:none;z-index:9700}
#rp229 .h{position:fixed;border-radius:12px;border:3px solid #ffd54a;box-shadow:0 0 0 3px rgba(255,213,74,.25),0 0 18px 4px rgba(255,200,60,.65);animation:rp2n 1.1s ease-in-out infinite}
@keyframes rp2n{50%{box-shadow:0 0 0 7px rgba(255,213,74,.12),0 0 26px 8px rgba(255,200,60,.85)}}
#rp229 .p{position:fixed;font-size:28px;filter:drop-shadow(0 2px 3px #000);animation:rp2p .9s ease-in-out infinite}#rp229 .p.ters{transform:rotate(180deg)}
@keyframes rp2p{50%{translate:0 -7px}}
#rp229 .b{position:fixed;display:flex;align-items:center;gap:6px;padding:6px 6px 6px 12px;border-radius:12px;background:#fff6dc;color:#2a1a08;font-weight:800;font-size:15px;box-shadow:0 4px 14px rgba(0,0,0,.6);border:2px solid #e8b84a}
#rp229.zr .h{outline:9999px solid rgba(0,0,0,.58)}#rp229.zr .b button{display:none}
#rp229 .b.sall{animation:rp2s .4s}@keyframes rp2s{25%{translate:-8px 0}75%{translate:8px 0}}
#rp229 .b span{flex:1}#rp229 .b button{pointer-events:auto;width:26px;height:26px;border-radius:50%;border:none;background:rgba(0,0,0,.12);color:#2a1a08;font-weight:900;font-size:13px;padding:0}`;document.head.appendChild(css);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.rp229z==null){S.rp229z=(S.gun||0)<=2&&S.yol199&&!S.yol199.bitti&&(S.yol199.adim||0)===0?1:0;}clearTimeout(ciz._t);ciz._t=setTimeout(ciz,60);}catch(e){}return x;};
setInterval(()=>{try{ciz();}catch(e){}},600);
addEventListener('resize',()=>{try{ciz();}catch(e){}});
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-rp229]');if(!b)return;ev.preventDefault();ev.stopPropagation();if(b.dataset.rp229==='ac'){S.rp229off=0;try{kaydet();}catch(e){}render();return;}S.rp229off=1;try{kaydet();}catch(e){}ciz();try{toast('Rehber parmağı kapandı. Karakter › Senin yolun\'dan açabilirsin.');}catch(e){}},true);
try{const _kh=karakterHTML;karakterHTML=function(){let h=_kh.apply(this,arguments);try{if(S.rp229off&&S.yol199&&!S.yol199.bitti)h=h.replace('</h3>','</h3><button class="chip" data-rp229="ac" style="margin:4px 0">👆 Rehber parmağını yeniden aç</button>');}catch(e){}return h;};}catch(e){}
document.addEventListener('click',ev=>{try{const b=ev.target.closest&&ev.target.closest('[data-a="al"],[data-a="sat"]');if(!b||!S)return;const g=b.dataset.t;if(!g)return;
 if(b.dataset.a==='al'){S.rp229al=S.rp229al||{};S.rp229al[g]=1;S.rp229alc=S.sehir;}else{setTimeout(()=>{try{if(!(S.stok[g]>0)&&S.rp229al)delete S.rp229al[g];}catch(e){}},0);}}catch(e){}},true);
try{const _db=duelloBitir;duelloBitir=function(){const r=_db.apply(this,arguments);try{S.rp229d=(S.rp229d||0)+1;}catch(e){}return r;};}catch(e){}
window.addEventListener('click',ev=>{try{if(!S||!zorunlu())return;if(document.getElementById('sinema'))return;if(!(ev.target.closest&&ev.target.closest('#app,#nav,#topbar')))return;if(ev.target.closest('[data-a="menu"],[data-a="kayitAc"],[data-sl79g]'))return;/* ☰ menü (kayıt, ayarlar) öğreticide de açılır */
 /* parmak o an çizili olmasa da öğreticide dövüş ve tefeci kapıları açılmaz */{const kp=ev.target.closest('[data-ak201="dovus"],[data-ak201="cete"],[data-k="borcAl"]');if(kp){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();try{ciz();}catch(e){}return;}}
 const o=document.getElementById('rp229');if(!o||o.style.display==='none')return;const dI=duelloIp();const r=dI||hedef();const t=r&&r[0];if(!t)return;
 if(t.id==='rp229c'||t.contains(ev.target)||ev.target===t||!ev.isTrusted&&ev.target.hidden/* __dk.tikla'nın gizli düğmesi */)return;ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();const b=o.querySelector('.b');if(b){b.classList.remove('sall');void b.offsetWidth;b.classList.add('sall');}}catch(e){}},true);
try{const _dB=duelloBaslat;duelloBaslat=function(o){const r=_dB.apply(this,arguments);try{const d=S.duello;if(d&&S.rp229z&&(S.rp229d||0)<3&&!/^(ogretici|ogrreis)$/.test(d.tip||'')){
 d.canMax=Math.round(d.canMax*1.4);d.can=Math.round(d.can*1.4);d.kalan=d.gerek=Math.max(2,Math.round(d.kalan*.65));d.sure=Math.round((d.sure||3.5)*10+12)/10;d.kolay229=1;(d.kayit=d.kayit||[]).push('🔰 Acemi dövüşü: rakip seni yoklamak istiyor, daha yavaş ve daha çabuk pes eder.');}}catch(e){}return r;};}catch(e){}
window.__rp229f={hedef,ciz,duelloIp,zorunlu};
})();

/* ================= ADIM 230: SAVAŞ ALANI GÖRSELLERİ (kullanıcının 20 kuş bakışı arazi resmi) =================
   kart/savas/alanlar.webp tek atlas (4×5, her kare 480×320):
    0 karlı geçit · 1 çöl · 2 kıyı · 3 kayalık tepe · 4 nehir geçidi · 5 bataklık · 6 karlı orman · 7 karlı ova
    8-10 geçit/boğaz · 11-13 orman kenarı · 14-16 tepe · 17-19 ekin tarlalı ova
   Seçim: arazi (ova/tepe/orman/geçit) + mevsim (kışın karlı) + yer (çöl şehirleri, liman kıyısı, nehir/bataklık).
   Hem konuşlandırma ekranında (zemin) hem savaş ekranında (arka plan) kullanılır. Kuşatma savaşları kendi görselinde kalır. */
(function(){
if(typeof window==='undefined'||window.__sa230)return;window.__sa230=1;
const W=480,H=320,AT='kart/savas/alanlar.webp';
const VAR={ova:[17,18,19],tepe:[3,14,15,16],orman:[11,12,13],gecit:[8,9,10]};
const KIS={ova:[7],tepe:[7],orman:[6],gecit:[0]};
function col(c){try{const C=CITIES[c];return C&&C.lat<34.2&&C.lon>29;}catch(e){return false;}}
function sec(sv){if(sv.al230!=null)return sv.al230;const A=sv.arazi||'ova',R=Math.random;let k;
 const kis=(()=>{try{return mevsim()==='kis';}catch(e){return false;}})();const yer=S.sehir;
 if(sv.bg179==='nehir')k=4;else if(sv.bg179==='bataklik')k=5;
 else if(kis&&!col(yer))k=KIS[A]?KIS[A][0]:7;
 else if(col(yer)&&(A==='ova'||A==='tepe'))k=1;
 else if(A==='ova'&&(()=>{try{return LIMANLI(yer);}catch(e){return false;}})()&&R()<.4)k=2;
 else{const L=VAR[A]||VAR.ova;k=L[Math.floor(R()*L.length)];}
 sv.al230=k;return k;}
function kesit(k,x,y,w,h,ek){const cx=(k%4)*W,cy=Math.floor(k/4)*H;return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${cx} ${cy} ${W} ${H}" preserveAspectRatio="xMidYMid slice"${ek||''}><image href="${AT}" width="${W*4}" height="${H*8}"/></svg>`;}
window.__sa230f={sec,kesit};
function isle(h){try{const sv=S&&S.savas;if(!sv||sv.kusatma||sv.kus||/^kusatma/.test(sv.bg179||''))return h;const k=sec(sv);
 /* savaş ekranı arka planı */
 h=h.replace(/<image href="kart\/savas\/arazi_[a-z0-9]+\.jpg" x="0" y="-15" width="320" height="180" preserveAspectRatio="xMidYMid slice"\/>/,kesit(k,0,-15,320,180));
 /* konuşlandırma zemini */
 if(h.indexOf('class="kn2s"')>=0){h=h.replace(/(<svg class="kn2s" viewBox="0 0 360 250">)<rect width="360" height="250" fill="[^"]*"\/>/,'$1');
  h=h.replace(/<circle cx="[\d.]+" cy="[\d.]+" r="[\d.]+" fill="#2f4a22" opacity="\.9"\/>/g,'').replace(/<ellipse cx="180" cy="23[60]" rx="\d+" ry="\d+" fill="#(8f8656|a39a66)"\/>/g,'').replace(/<path d="M0 120 L120 130 L130 250 L0 250Z M360 120 L240 130 L230 250 L360 250Z" fill="#5a5240"\/>/,'');}
 }catch(e){}return h;}
try{const _a=savasAlaniSVG;savasAlaniSVG=function(){return isle(_a.apply(this,arguments));};}catch(e){}
try{const _t=savasTamHTML;savasTamHTML=function(){return isle(_t.apply(this,arguments));};}catch(e){}
try{const _s=savasHTML;savasHTML=function(){return isle(_s.apply(this,arguments));};}catch(e){}
})();

/* ================= ADIM 231: TAM EKRAN SAVAŞ ALANI =================
   Kullanıcı: "Ekranın tamamı görsel olsun; dokununca askerler görselin üstüne yerleşsin; normal savaş ekranı da öyle."
   · Konuşlandırma: savaş alanı resmi bütün ekranı kaplar; bölgeler resmin üstünde yarı saydam alanlardır.
     Bir birliği bölgeye koyunca o bölgede asker figürleri (piyade, okçu, süvari) belirir; keşfettiğin düşman
     birlikleri de karşıda figür olarak durur. Paneller resmin üstünde yarı saydam.
   · Savaş ekranı: aynı resim tam ekran arka plan; askerler ve vuruş animasyonları doğrudan resmin üstünde.
   · Kuşatma savaşları (surlara hücum, gece baskını) kendi kuşatma resmini tam ekran kullanır. */
(function(){
if(typeof window==='undefined'||window.__te231)return;window.__te231=1;
if(typeof document==='undefined'||!document.body)return;
const SP={piyade:['biz_piyade',335],okcu:['biz_okcu',279],suvari:['biz_suvari',232]};
const DS={'🛡':['dusman_piyade',322],'🐎':['dusman_suvari',199],'🏹':['dusman_okcu',307]};
function kusatmaMi(sv){return !!(sv.kusatma||sv.kus||/^kusatma/.test(sv.bg179||'')||sv.ks227);}
function bgHTML(sv){if(kusatmaMi(sv)){const b=/kusatma2/.test(sv.bg179||'')?'arazi_kusatma2':'arazi_kusatma';return `<svg class="te231" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><image href="kart/savas/${b}.jpg" width="640" height="400" preserveAspectRatio="xMidYMid slice"/></svg>`;}
 const F=window.__sa230f;if(!F)return '';const k=F.sec(sv);const cx=(k%4)*480,cy=Math.floor(k/4)*320;
 return `<svg class="te231" viewBox="${cx} ${cy} 480 320" preserveAspectRatio="xMidYMid slice"><image href="kart/savas/alanlar.webp" width="1920" height="2560"/></svg>`;}
const NS='http://www.w3.org/2000/svg';
function img(svg,ad,h0,x,y,w){const hh=w*h0/420;const e=document.createElementNS(NS,'image');e.setAttribute('href',`kart/savas/${ad}.webp`);e.setAttribute('x',x);e.setAttribute('y',y-hh);e.setAttribute('width',w);e.setAttribute('height',hh);e.setAttribute('class','te2s');svg.appendChild(e);return e;}
function figurler(){const sv=S.savas;const svg=document.querySelector('#app svg.kn2s');if(!svg||svg.dataset.te===JSON.stringify(sv.diz217||{}))return;svg.dataset.te=JSON.stringify(sv.diz217||{});
 svg.querySelectorAll('.te2s').forEach(e=>e.remove());const D=sv.diz217||{};
 try{const W=svg.clientWidth,HH=svg.clientHeight;if(W&&HH&&!svg.dataset.ger){svg.dataset.ger=1;const Hv=Math.max(250,360*HH/W),k=Hv/250;svg.setAttribute('viewBox',`0 0 360 ${Hv.toFixed(1)}`);svg.setAttribute('preserveAspectRatio','xMidYMid meet');
  [...svg.children].forEach(el=>{const tg=el.tagName.toLowerCase();if(tg==='g'){const r=el.querySelector('rect');if(!r)return;const y=+r.getAttribute('y'),h=+r.getAttribute('height');const nh=el.classList.contains('kn2z')?h*Math.min(k,1.9):h*Math.min(k,1.3);r.setAttribute('height',nh.toFixed(1));
    el.querySelectorAll('text').forEach(t=>{const ty=+t.getAttribute('y');if(ty>y+h/2)t.setAttribute('y',(ty+(nh-h)/(el.classList.contains('kn2z')?1:2)).toFixed(1));});el.setAttribute('transform',`translate(0 ${(y*(k-1)).toFixed(1)})`);}
   else if(tg==='line'){['y1','y2'].forEach(a=>el.setAttribute(a,(+el.getAttribute(a)*k).toFixed(1)));}else if(tg==='text'){el.setAttribute('y',(+el.getAttribute('y')*k).toFixed(1));}});}}catch(e){}
 svg.querySelectorAll('g.kn2z').forEach(g=>{const z=g.dataset.kz,r=g.querySelector('rect');if(!r)return;const x=+r.getAttribute('x'),y=+r.getAttribute('y'),w=+r.getAttribute('width'),h=+r.getAttribute('height');
  const L=Object.keys(SP).filter(u=>D[u]===z);const t=g.querySelectorAll('text');if(L.length&&t.length>1)t[t.length-1].style.display='none';
  L.forEach((u,i)=>{const ww=Math.min(w*.95/L.length,h*1.1);img(g,SP[u][0],SP[u][1],x+(w-ww*L.length)/2+i*ww,y+h-4,ww);});});
 /* düşman figürleri */
 [...svg.children].forEach(g=>{if(g.tagName!=='g'||g.classList.contains('kn2z'))return;const r=g.querySelector('rect'),t=g.querySelector('text');if(!r||!t)return;const em=t.textContent||'';if(/❔/.test(em))return;
  const L=[...em].filter(c=>DS[c]).slice(0,3);if(!L.length)return;const x=+r.getAttribute('x'),y=+r.getAttribute('y'),w=+r.getAttribute('width'),h=+r.getAttribute('height');t.style.display='none';
  const ww=Math.min(w*1.1/L.length,h*1.6,48);L.forEach((c,i)=>img(g,DS[c][0],DS[c][1],x+(w-ww*L.length)/2+i*ww,y+h+2,ww));});}
const css=document.createElement('style');css.textContent=`
svg.te231{position:fixed!important;inset:0!important;left:0!important;top:0!important;width:100vw!important;height:100dvh!important;max-width:none!important;margin:0!important;z-index:0!important;pointer-events:none;border:none!important}
.te231on{background:transparent!important}
.te231on::after{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background:linear-gradient(180deg,rgba(8,5,2,.55),rgba(8,5,2,.05) 30%,rgba(8,5,2,.05) 55%,rgba(8,5,2,.6))}
.te231on>*:not(svg.te231){position:relative;z-index:1}
.kn217.te231on .kn2u,.kn217.te231on .kn2n,.kn217.te231on .kn2i,.kn217.te231on .kn2e{background:rgba(14,9,4,.6)!important;backdrop-filter:blur(2px);border-radius:10px}
.kn217.te231on{display:flex!important;flex-direction:column!important;min-height:100dvh}.kn217.te231on svg.kn2s{flex:1 1 auto!important;height:auto!important;min-height:250px}
.kn217.te231on .kn2k{background:rgba(20,13,6,.72)!important}
.kn217.te231on svg.kn2s{background:transparent!important;border-color:rgba(232,194,90,.35)!important}
.kn217.te231on svg.kn2s g.kn2z rect{fill-opacity:.45}
.ss176.te231on .svsahne{border-color:transparent!important;background:transparent!important;box-shadow:none!important;outline:none!important}
.ss176.te231on .svsahne::before,.ss176.te231on .svsahne::after{display:none!important}
.ss176.te231on .sb179>svg:first-of-type{opacity:0!important}
.ss176.te231on .sb179>rect{opacity:0!important}.ss176.te231on .sb179>image:first-of-type{opacity:0!important}
.ss176.te231on [class*="ss176"]:not(.sb179):not(button){background-color:rgba(14,9,4,.55)}
image.te2s{filter:drop-shadow(0 2px 2px rgba(0,0,0,.6))}`;document.head.appendChild(css);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{const sv=S&&S.savas;
 const kok=sv&&!sv.bitti&&!S.duello&&(document.querySelector('#app .kn217')||document.querySelector('#app .ss176:not(.ss176son):not(.ss176r)'));
 document.querySelectorAll('#app .te231on').forEach(e=>{if(e!==kok)e.classList.remove('te231on');});
 if(kok){const h=bgHTML(sv);let b=kok.querySelector(':scope>svg.te231');if(h&&(!b||b.dataset.h!==h)){if(b)b.remove();kok.insertAdjacentHTML('afterbegin',h);b=kok.querySelector(':scope>svg.te231');if(b)b.dataset.h=h;}kok.classList.add('te231on');
  if(kok.classList.contains('kn217'))figurler();}
}catch(e){if(window.console)console.error('te231',e);}return x;};
})();

/* ================= ADIM 232: BOŞTA KALAN GÖRSELLER OYUNA GİRDİ =================
   kart/savas/alanlar.webp atlasının yeni satırları (her kare 480×320):
    20-26 gemiler ve deniz (fırtına, korsan, filo, gün batımı) · 27 ordugâh · 28 Avrupa çarşı meydanı · 29 kapalı çarşı
   · Pazar sahnesi: Doğu şehirlerinde kapalı çarşı, Avrupa şehirlerinde çarşı meydanı da sırayla görünür.
   · Ordugâh sahnesi: ikinci ordugâh resmi.
   · Deniz yolculuğu: gemin denizdeyken haritanın altında gemi resmi ("⛵ Denizdesin"); kışın fırtınalı deniz. */
(function(){
if(typeof window==='undefined'||window.__eg232)return;window.__eg232=1;
const W=480,H=320,AT='kart/savas/alanlar.webp';
const kes=(k,cls,st)=>{const cx=(k%4)*W,cy=Math.floor(k/4)*H;return `<svg class="${cls||''}" viewBox="${cx} ${cy} ${W} ${H}" preserveAspectRatio="xMidYMid slice"${st?` style="${st}"`:''}><image href="${AT}" width="${W*4}" height="${H*8}"/></svg>`;};
window.__eg232f={kes};
const DOGU=['osm','saf','kir'];
function hs(){let h=0;try{for(const ch of String(S.sehir)+String(Math.floor((S.gun||0)/30)))h=(h*31+ch.charCodeAt(0))>>>0;}catch(e){}return h;}
try{const _sc=scene;scene=function(k){try{const h=hs();
 if(k==='pazar'&&h%2===0){let kul='osm';try{kul=SEHIR_KULTUR(S.sehir);}catch(e){}return `<div class="asahne s-pazar m181 eg232">${kes(DOGU.indexOf(kul)>=0?29:28,'m181img','width:100%;height:100%;display:block')}<i class="m181toz"></i></div>`;}
 if(k==='ordugah'&&h%2===1)return `<div class="asahne s-ordugah m181 eg232">${kes(27,'m181img','width:100%;height:100%;display:block')}<i class="m181toz"></i></div>`;
}catch(e){}return _sc.apply(this,arguments);};}catch(e){}
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`#eg232d{position:fixed;left:10px;right:64px;bottom:calc(70px + env(safe-area-inset-bottom));max-width:340px;height:96px;border-radius:12px;overflow:hidden;border:1px solid rgba(232,194,90,.6);box-shadow:0 6px 18px rgba(0,0,0,.6);z-index:60;pointer-events:none}
#eg232d svg{width:100%;height:100%;display:block}#eg232d b{position:absolute;left:10px;bottom:8px;color:#fff3d8;font-size:15px;text-shadow:0 1px 4px #000}`;document.head.appendChild(css);
let SEC=null;
/* bu sahneler açıkken şerit üstlerine binmesin (esir kararı düğmelerini kapatıyordu) */
const SAHNE=['esirSecim','esir207','enc','duello','kusatma','konusma','sohbet','tanis','hanciKonus','hikayeKart','olay161','parsomen','dugun','ruya','olum','kov218','yeniSilah'];
const _r=render;render=function(){const x=_r.apply(this,arguments);return serit(x);};
/* yolda sayfa her adımda yeniden çizilmez: karaya çıkınca şerit kendisi kalkar */
setInterval(()=>{try{if(S&&!document.hidden&&(document.getElementById('eg232d')||(S.aktif&&S.aktif.tur==='yol')))serit();}catch(e){}},600);
function serit(x){try{let d=document.getElementById('eg232d');const a=S&&S.aktif;let deniz=false;
 if(a&&a.tur==='yol'&&S.mod==='dunya'&&!S.savas&&!S.yerOlay&&!S.mola&&(UI.sekme||'harita')==='harita'&&!SAHNE.some(k=>S[k])){try{const p=yolXY(a);deniz=!!(p&&denizde(p.x,p.y));}catch(e){}}
 if(!deniz){if(d)d.remove();SEC=null;return x;}
 if(SEC==null){let kis=false;try{kis=mevsim()==='kis';}catch(e){}const L=kis?[20,21,22,23,26]:[24,25,22,21];SEC=L[Math.floor(Math.random()*L.length)];}
 if(!d){d=document.createElement('div');d.id='eg232d';d.innerHTML=kes(SEC)+'<b>⛵ Denizdesin</b>';document.body.appendChild(d);}
}catch(e){}return x;}
})();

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
const css=document.createElement('style');css.textContent=`.pu233b{flex:none;min-height:28px;padding:0 9px;border-radius:8px;border:1px solid #9ad0ff;background:#14324a;color:#e8f4ff;font:inherit;font-weight:800;font-size:13px}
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

/* ================= ADIM 234: GÜMRÜK VE GEÇİŞ İZNİ =================
   · Başka bir devletin şehrinde mal satarken satıştan gümrük kesilir: normalde %5, o devletle aranda
     savaş varsa %15. Kendi şehirlerinde ve hizmet ettiğin devletin şehirlerinde gümrük yok.
   · Geçiş izni: yabancı bir lordun huzurunda "📜 Geçiş izni al" (ilişki 10+, 120 akçe + şehrin büyüklüğü):
     o devlette 90 gün gümrüksüz ticaret.
   · Pazarda o şehrin gümrük oranı tek satırda yazar. */
(function(){
if(typeof window==='undefined'||window.__gm234)return;window.__gm234=1;
const G=()=>{const g=S.gm234=S.gm234||{izin:{},top:0};g.izin=g.izin||{};return g;};
const KA=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
function benimDevlet(k){if(k==='oyuncu')return true;try{if(S.hizmet&&S.hizmet.lord&&sahipOf(S.hizmet.lord)===k)return true;}catch(e){}try{const D=S.diplo&&S.diplo[k];if(D&&(D.vasal||D.ittifak))return true;}catch(e){}return false;}
function oran(c){let k;try{k=sahipOf(c);}catch(e){return 0;}if(benimDevlet(k))return 0;if((G().izin[k]||0)>S.gun)return 0;let o=.05;try{if(diplo(k).d==='savas')o=.15;}catch(e){}return o;}
try{const _s=sat;sat=function(g,n){const p0=S.para||0,c=S.sehir;const r=_s.apply(this,arguments);try{const kaz=(S.para||0)-p0;const o=oran(c)*(window.__bcM?window.__bcM('gumruk'):1);if(kaz>0&&o>0){const v=Math.max(1,Math.round(kaz*o));S.para-=v;G().top+=v;
 if(S.son&&S.son.metin)S.son.metin+=` · 🛃 Gümrük −${v} akçe (%${Math.round(o*100)})`;else{try{toast(`🛃 Gümrük −${v} akçe`);}catch(e){}}}}catch(e){}return r;};}catch(e){}
/* sözü güçlü olan ucuza alır: hitabet 300'de üçte bir iner */
function bedel(c){return Math.round((120+(((CITY_EK[c]||{}).b)||2)*40)*(1-Math.min(.33,((S.beceri||{}).hitabet||0)/900)));}
function izinAl(c){const k=sahipOf(c);const il=(S.lordIliski&&S.lordIliski[c])||0;const b=bedel(c);
 if(il<10)return `${(()=>{try{return lordAd(c);}catch(e){return 'Lord';}})()} seni tanımıyor; önce ilişkini 10'a çıkar.`;if(S.para<b)return `Geçiş izni ${b} akçe; kesen yetmiyor.`;
 S.para-=b;G().izin[k]=S.gun+90;try{gunlukYaz(`📜 ${KA(k)} topraklarında 90 günlük geçiş izni aldın.`);}catch(e){}return `📜 Mühürlü berat elinde: ${KA(k)} şehirlerinde 90 gün gümrük ödemeden ticaret yapabilirsin (−${b} akçe).`;}
window.__gm234f={oran,izinAl,bedel,benim:benimDevlet};
if(typeof document==='undefined'||!document.body)return;
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return x;
 const pd=document.querySelector('#app .pzdur');if(pd&&S.panel==='pazar'&&!pd.querySelector('.gm234')){const o=oran(S.sehir);const k=sahipOf(S.sehir);const iz=(G().izin[k]||0)>S.gun;
  pd.insertAdjacentHTML('beforeend',` <span class="gm234" style="opacity:.8">· 🛃 ${o>0?`gümrük %${Math.round(o*100)}`:iz?'izin var':'gümrük yok'}</span>`);}
 if(S.panel==='lord'&&!document.querySelector('#app [data-gm234]')&&!(window.__ogr240&&window.__ogr240())&&!S.huzur){const k=sahipOf(S.sehir);if(!benimDevlet(k)){const w=document.querySelector('#app .win');const h=w&&w.querySelector('h3');const iz=(G().izin[k]||0)>S.gun;
  if(h&&!UI.yasak)h.insertAdjacentHTML('afterend',iz?`<p class="note" data-gm234="1">📜 ${KA(k)} geçiş iznin var: ${G().izin[k]-S.gun} gün</p>`:'');}}
}catch(e){}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-gm234="al"]');if(!b)return;ev.preventDefault();ev.stopPropagation();S.son={metin:izinAl(S.sehir),chg:[]};try{kaydet();}catch(e){}render();},true);
})();

/* ================= ADIM 235: İSTİHBARAT AĞI VE SAHTE SANCAK =================
   · Handa "🕵 Muhbir tut" (haftalık 15 akçe): o şehirden ve o devletten gelen haberler 🟢 kesin sayılır;
     muhbir her hafta şehrin çevresindeki orduları sana yazar. Her hafta %3 yakalanma riski var
     (muhbir gider, o şehrin lordu küser).
   · Sahte sancak: yolculukta ⏸ düğmelerinin yanında "🏳". 7 gün başka bir devletin sancağını taşırsın:
     peşine düşen düşman orduları seni çoğu zaman kendi adamları sanıp geçer (İz sürmesi yüksek beyler fark
     edebilir; fark edilirse hile duyulur). */
(function(){
if(typeof window==='undefined'||window.__is235)return;window.__is235=1;
const R=Math.random;const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};const KA=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const I=()=>{const i=S.is235=S.is235||{m:{},s:null};i.m=i.m||{};return i;};
/* 221'e: muhbirli şehir ya da devlet haberleri kesin */
try{if(window.__bil221)window.__bil221.ek((e,m,t,L)=>{try{const M=I().m;const ks=Object.keys(M).map(c=>sahipOf(c));if(L.some(c=>M[c]||ks.indexOf(sahipOf(c))>=0))return Math.max(e,3);}catch(x){}return e;});}catch(e){}
function haftalik(){const M=I().m;for(const c of Object.keys(M)){if(S.para>=15){S.para-=15;}else{delete M[c];try{gunlukYaz(`🕵 ${CA(c)} muhbirine para ödeyemedin; işi bıraktı.`);}catch(e){}continue;}
  if(window.__cs91?window.__cs91.duser(c):R()<.03){delete M[c];/* zar değil: gizlilik ve izsürme ne kadar saklanacağını belirler (oyun_91) */try{S.lordIliski[c]=Math.max(-100,((S.lordIliski||{})[c]||0)-10);}catch(e){}try{akisEkle(`🕵 ${ekTR(CA(c),'de')}ki muhbirin yakalandı! Lord seni sordu (ilişki −10).`,'oyuncu');}catch(e){}continue;}
  try{const C=CITIES[c];const L=((S.npc169&&S.npc169.or)||[]).filter(p=>{const A=CITIES[p.from],B=CITIES[p.to];if(!A||!B)return false;const x=A.x+(B.x-A.x)*p.t,y=A.y+(B.y-A.y)*p.t;return Math.hypot(x-C.x,y-C.y)<15;});
   if(L.length){const p=L[0];try{akisEkle(`🕵 ${CA(c)} muhbirin yazdı: ${KA(p.kul)} ordusu (${p.sayi} kişi) ${CA(p.to)} yönüne gidiyor.`,'oyuncu');}catch(e){}}}catch(e){}}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S.gun%7===6)haftalik();
 const s=I().s;if(s&&S.gun>s.bit)I().s=null;
 if(S.kov218&&I().s){const iz=.25+R()*.1;if(R()>iz){const K=S.kov218;S.kov218=null;const a=S.aktif;if(a){a.durdu=false;try{zamanla();}catch(e){}}try{toast(`🏳 ${K.ad} sahte sancağına aldandı, yanından geçip gitti.`);}catch(e){}}
  else{try{itibarEkle(-20);}catch(e){}I().s=null;try{gunlukYaz('🏳 Sahte sancağın fark edildi! Hilen diğer sancaklara duyuldu.');}catch(e){}}}}catch(e){}return r;};}catch(e){}
window.__is235f={I,haftalik};
if(typeof document==='undefined'||!document.body)return;
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return x;
 if(!window.__cs91/* tutma ve bırakma Muhbir penceresinde (oyun_91); burada ikinci düğme hanın resmini ekrandan atıyordu */&&S.panel==='han'&&!UI.hanSek&&!document.querySelector('#app [data-is235]')&&!S.ruya&&!S.hikayeKart&&!S.konusma&&!S.sohbet&&!S.tanis&&!S.duello&&!S.savas&&!S.kusatma&&!S.dugun&&!S.olum){const w=document.querySelector('#app .win');const ch=w&&(w.querySelector('.chips')||w.querySelector('h3'));const var_=I().m[S.sehir];
  if(ch)ch.insertAdjacentHTML('afterend',var_?`<p class="note" data-is235="1">🕵 Bu şehirde muhbirin var (haftalık 15 akçe) · <button class="chip" data-is235="birak">Bırak</button></p>`:`<button class="chip" data-is235="tut" style="margin:4px 0">🕵 Muhbir tut · haftalık 15 akçe (haberler kesinleşir)</button>`);}
 const h=document.getElementById('sd218h');if(h&&!h.querySelector('[data-is235]')){const s=I().s;h.insertAdjacentHTML('beforeend',`<button data-is235="sancak" class="${s?'on':''}" title="Sahte sancak">🏳</button>`);}
}catch(e){}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-is235]');if(!b||!b.dataset.is235||b.dataset.is235==='1')return;ev.preventDefault();ev.stopPropagation();const a=b.dataset.is235;
 if(a==='tut'){if(I().m[S.sehir]!=null)return;if(S.para<15){try{toast('15 akçen yok');}catch(e){}return;}S.para-=15;I().m[S.sehir]=S.gun;S.son={metin:`🕵 Hancının yeğeni artık senin gözün kulağın: ${ekTR(CA(S.sehir),'den')} ve ${KA(sahipOf(S.sehir))} topraklarından gelen haberler kesinleşecek.`,chg:[]};}
 else if(a==='birak'){delete I().m[S.sehir];}
 else if(a==='sancak'){if(I().s){I().s=null;try{toast('🏳 Kendi sancağını geri astın');}catch(e){}}else{I().s={bit:S.gun+7};try{toast('🏳 Yabancı sancak 7 gün: peşine düşenler seni kendinden sanabilir');}catch(e){}}}
 try{kaydet();}catch(e){}render();},true);
})();

/* ================= ADIM 237: YOLDAŞ KİMYASI VE KAN DAVASI =================
   YOLDAŞLAR ARASI KİMYA
   · Her yoldaşın bir mizacı var (adından gelir): Onurlu, Hilekâr, Şakacı, Kibirli, Dindar, Gaddar, Merhametli, Cömert.
     Zıt mizaçlar (Onurlu–Hilekâr, Şakacı–Kibirli, Gaddar–Merhametli, Dindar–Hilekâr) her hafta birbirini sinir eder;
     birlikte kazanılan savaşlar herkesi yakınlaştırır.
   · İkili −60'a düşünce kavga kartı: birinin tarafını tut ya da barıştırmaya çalış (Hitabet).
     −90'da biri kafayı vurup ayrılır ve sana kin besleyebilir. +60 olanlar can dostu: ordunun gücü +%5.
   · Ordu sekmesinde dostluklar ve gerginlikler tek satırda yazar.
   KAN DAVASI (NEMESİS)
   · Esir idam edince, çete reisini yenince ya da küskün bir yoldaş ayrılınca birinin akrabası intikam yemini edebilir.
   · Kan davalıları her ay güçlenir; yolculukta seni bulabilir: savaş kendiliğinden başlar.
     Yenersen davası biter (ama bazen başka bir akraba yemin eder); yenilirsen daha da güçlenir.
   · 📋 Görevler'de "🩸 Kan davaları" olarak görünür. */
(function(){
if(typeof window==='undefined'||window.__yk237)return;window.__yk237=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));const node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
const MZ=['Onurlu','Hilekâr','Şakacı','Kibirli','Dindar','Gaddar','Merhametli','Cömert'];
const ZIT=[['Onurlu','Hilekâr'],['Şakacı','Kibirli'],['Gaddar','Merhametli'],['Dindar','Hilekâr']];
const mz=y=>{if(y.mz237)return y.mz237;let h=7;for(const c of String(y.ad||''))h=(h*31+c.charCodeAt(0))>>>0;y.mz237=MZ[h%MZ.length];return y.mz237;};
const K=()=>{const k=S.kim237=S.kim237||{};return k;};
const anah=(a,b)=>[a.ad,b.ad].sort().join('|');
const zit=(a,b)=>ZIT.some(([x,y])=>(mz(a)===x&&mz(b)===y)||(mz(a)===y&&mz(b)===x));
function ciftler(){const L=(S.yoldas||[]).filter(y=>y&&y.ad&&!y.cocuk&&!y.ozel);const o=[];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)o.push([L[i],L[j]]);return o;}
let KART=null;
/* kavga kartı seyrektir (Ömer, 25 Aralık: "beş dakikada bir çıkıyor"): iki kavga arası en az ARA237 gün ve 20 dakika.
   Çözülen kavga SAKIN237 gün yeniden alevlenmez; yalnız barıştırma tutmazsa (Q.f) biri −90'da ayrılır */
const ARA237=90,SAKIN237=150;
const kav=()=>S.kav237||(S.kav237={son:Object.keys(K()).length?S.gun:-999,p:{},f:{}});
function haftalik(){const k=K(),Q=kav();for(const [a,b] of ciftler()){const s=anah(a,b);let v=k[s]||0;v+=zit(a,b)?-8:2;v+=Math.round((R()-.5)*6);if(mz(a)===mz(b))v+=2;if(Q.p[s]>S.gun)v=Math.max(v,-50);if(!Q.f[s]&&!node())v=Math.max(v,-85);k[s]=cl(v,-100,100);
 if(k[s]<=-90){ayril(a,b);continue;}
 if(k[s]<=-60&&!KART){if(node())barisir(a,b);else if(S.gun-Q.son>=ARA237&&(!window.__yt78||window.__yt78.izin(20))){Q.son=S.gun;KART={a:a.ad,b:b.ad};}}}}
function bul(ad){return (S.yoldas||[]).find(y=>y.ad===ad);}
function ayril(a,b){const k=K();const giden=(a.lvl||1)<=(b.lvl||1)?a:b;const kalan=giden===a?b:a;S.yoldas=(S.yoldas||[]).filter(y=>y!==giden);delete k[anah(a,b)];
 try{akisEkle(`💢 ${giden.ad}, ${kalan.ad} ile kavgadan sonra eşyalarını toplayıp ordudan ayrıldı.`,'oyuncu');}catch(e){}
 if(R()<.4)nemEkle(giden.ad,'seni ve ordunu terk etti; şimdi sana kin besliyor',Math.round(20+(giden.lvl||3)*6));}
function barisir(a,b){K()[anah(a,b)]=-20;}
/* birlikte zafer */
try{const _sb=savasBitir;savasBitir=function(s){const sv=S.savas;const r=_sb.apply(this,arguments);try{if(s==='zafer'){const k=K();for(const [a,b] of ciftler()){const x=anah(a,b);k[x]=cl((k[x]||0)+4,-100,100);}}
 /* kan davası savaşı sonucu */
 if(sv&&sv.nem238){const N=(S.nem238||[]).find(n=>n.id===sv.nem238);if(N){if(s==='zafer'){N.durum='bitti';try{akisEkle(`🩸 ${N.ad} ile kan davan kapandı: yere serildi.`,'oyuncu');}catch(e){}if(R()<.3)nemEkle(N.ad.split(' ')[0]+' oğlu','babasını öldürdün',Math.round(N.guc*.8));}
  else{N.guc=Math.max(N.guc,Math.min(nemTavan(),Math.round(N.guc*1.25)));try{window.__yr224f&&window.__yr224f.travma(8);}catch(e){}}}}
 /* çete reisi akrabası */
 if(sv&&s==='zafer'&&(sv.cete233||/çetesi/.test((sv.dusman&&sv.dusman.ad)||''))&&R()<.12){const ad=((sv.dusman&&sv.dusman.ad)||'Haydut').replace(/ çetesi.*/,'');nemEkle(ekTR(ad,'in')+' kardeşi','çetesini dağıttın',Math.round(25+R()*30));}
}catch(e){}return r;};}catch(e){}
/* güç */
try{const _g=orduGucHam;orduGucHam=function(){let v=_g.apply(this,arguments);try{if(S&&S.kim237&&S.savas){const k=S.kim237;if(ciftler().some(([a,b])=>(k[anah(a,b)]||0)>=60))v*=1.05;}}catch(e){}return v;};}catch(e){}
/* ---------- kan davası ---------- */
function nemEkle(ad,sebep,guc){const L=S.nem238=S.nem238||[];if(L.filter(n=>n.durum!=='bitti').length>=5)return;const n={id:'n'+S.gun+Math.floor(R()*999),ad,sebep,guc:Math.max(15,guc||30),gun:S.gun,durum:'aktif'};L.push(n);
 try{akisEkle(`🩸 ${ad} intikam yemini etti: "${sebep}." Bir gün karşına çıkacak.`,'oyuncu');}catch(e){}}
/* ayda bir güçlenir; üst sınırı senin ordunla orantılı (eski kayıtlarda aşırı büyümüş olan bir kez indirilir) */
const nemTavan=()=>Math.max(60,Math.round(orduSay()*0.9));
function aylik(){const t=nemTavan();for(const n of (S.nem238||[]))if(n.durum==='aktif'){if(!n.tv){n.tv=1;n.guc=Math.min(n.guc,t);}if(n.guc<t)n.guc=Math.min(t,Math.round(n.guc*1.08+3));}}
function pusu(){if(window.__yt78&&!window.__yt78.izin(15))return;for(const n of (S.nem238||[])){if(n.durum!=='aktif')continue;
 const a=S.aktif;if(a&&a.tur==='yol'&&!S.savas&&!S.kov218&&S.gun-n.gun>20&&R()<.07){n.gun=S.gun;try{savasBaslat({ad:`${n.ad} (kan davası)`,sayi:n.guc});if(S.savas){S.savas.nem238=n.id;(S.savas.kayit=S.savas.kayit||[]).push(`🩸 ${n.ad} yolunu kesti: "${n.sebep}! Bugün hesabı kapatacağız!"`);}}catch(e){}break;}}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(window.__ogr240&&window.__ogr240())return r;if(S.gun%7===1)haftalik();if(S.gun%30===4)aylik();pusu();}catch(e){}return r;};}catch(e){}
window.__nem238g=function(){const L=[];try{(S.nem238||[]).filter(n=>n.durum==='aktif').forEach(n=>L.push({ik:'🩸',b:'Kan davası · güç '+n.guc,m:n.ad,ip:n.sebep}));}catch(e){}return L;};
window.__yk237f={mz,haftalik,aylik,pusu,nemEkle,K,anah};
if(typeof document==='undefined'||!document.body)return;
/* esir idamı */
document.addEventListener('click',ev=>{try{const b=ev.target.closest&&ev.target.closest('[data-a="esir"][data-k="idam"]');if(!b||!S)return;const E=S.esirSecim||{};const ad=E.kaynak||(S.savas&&S.savas.dusman&&S.savas.dusman.ad)||'Esir';if(R()<.3)setTimeout(()=>nemEkle(ekTR(String(ad).replace(/ çetesi.*| ordusu.*/,''),'in')+' kardeşi','kardeşini idam ettin',Math.round(20+R()*30)),0);}catch(e){}},true);
const css=document.createElement('style');css.textContent=`#ki237{position:fixed;inset:0;z-index:9742;background:rgba(8,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#ki237 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:14px;color:#f3e2b8;text-align:center}#ki237 h3{margin:0 0 6px;font-size:19px}#ki237 p{font-size:15px;line-height:1.45;margin:6px 0 12px}
#ki237 .b{display:flex;flex-direction:column;gap:7px}#ki237 .b button{min-height:46px;border-radius:11px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:800;font-size:15px}#ki237 .b button small{display:block;font-weight:600;font-size:11px;opacity:.75}
.yk237{font-size:13px;opacity:.85;margin:4px 0}`;document.head.appendChild(css);
const mesgul=()=>!!(S.savas||S.duello||S.olum||S.konusma||S.hikayeKart||S.esirSecim||S.kusatma||S.kov218||S.kr226||S.yk224||document.querySelector('#bl208,#sy220,#nr225,#vs227,#yl199 .yl-k'));
function ov(h){let o=document.getElementById('ki237');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='ki237';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return x;
 if(KART&&!mesgul()){const a=bul(KART.a),b=bul(KART.b);if(!a||!b){KART=null;ov(null);}else ov(`<div class="k" data-g94="kavga::${a.ad}|${b.ad}"><h3>💢 Ordugâhta kavga</h3><p>${a.ad} (${mz(a)}) ile ${b.ad} (${mz(b)}) yine birbirine girdi. Askerler etraflarında toplandı; senden bir söz bekliyorlar.</p><div class="b">
 <button data-ki="a">🤝 ${ekTR(a.ad,'in')} tarafını tut<small>${b.ad} kırılır</small></button><button data-ki="b">🤝 ${ekTR(b.ad,'in')} tarafını tut<small>${a.ad} kırılır</small></button><button data-ki="baris">🕊 İkisini barıştır<small>Hitabet şansı · tutmazsa daha da kötüleşir</small></button></div></div>`);}
 else if(!KART)ov(null);
 if(UI.sekme==='ordu'&&!document.querySelector('#app .yk237')&&(S.yoldas||[]).length>1){const k=K();const L=ciftler().map(([a,b])=>[a,b,k[anah(a,b)]||0]).filter(z=>Math.abs(z[2])>=30).sort((p,q)=>Math.abs(q[2])-Math.abs(p[2])).slice(0,3);
  const w=document.querySelector('#app .win');if(w&&L.length)w.insertAdjacentHTML('beforeend',`<p class="yk237">${L.map(([a,b,v])=>`${v>0?'❤':'⚡'} ${a.ad}–${b.ad}`).join(' · ')}</p>`);}
}catch(e){}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-ki]');if(!b)return;ev.preventDefault();ev.stopPropagation();const Kk=KART;KART=null;ov(null);if(!Kk)return;
 const a=bul(Kk.a),c=bul(Kk.b);if(!a||!c){render();return;}const k=K(),s=anah(a,c);let m;const Q=kav();Q.p[s]=S.gun+SAKIN237;delete Q.f[s];
 if(b.dataset.ki==='baris'){const p=cl(.3+((S.beceri.hitabet||0)/1500),.2,.8);try{kazan('hitabet',6);}catch(e){}if(R()<p){k[s]=0;m=`Ateşin başında ikisini konuşturdun; sonunda el sıkıştılar.`;}else{k[s]=-80;Q.p[s]=S.gun;Q.f[s]=1;m=`Barıştırmaya çalıştın ama daha çok alevlendi. Biri yakında gidebilir.`;}}
 else{const kazanan=b.dataset.ki==='a'?a:c,kirgin=kazanan===a?c:a;k[s]=-45;kirgin.kirgin237=S.gun;m=`${kazanan.ad} haklı dedin. ${kirgin.ad} sessizce çadırına çekildi; kırgın.`;}
 S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();},true);
})();

/* ================= ADIM 238: "TIKLIYORUM AMA OLMUYOR" DÜZELTMESİ =================
   Sorun: üst bildirim (toast) kullanıcı isteğiyle gizlendi. Bir düğme "olmaz" deyince (yorgunsun, paran yetmiyor, önce oda kirala…)
   oyuncu hiçbir şey görmüyordu; özellikle Gizli işler ekranında işler yorgunken sessizce reddediliyordu.
   · Reddetme/uyarı cümleleri artık ekranın altında küçük, sakin bir balonda 2,5 sn görünür (kırmızı üst bildirim geri gelmez).
   · Gizli işte yorgunsan "Hana git, dinlen" kartı açılır (oyun_56 çağırır).
   · Handa odasız dinlen: tek gecelik oda (2 akçe) kendiliğinden tutulur, oyuncu takılmaz.
   · Rehber parmağı yorgunken yankesiciliğe değil, hana dinlenmeye götürür. */
(function(){
if(typeof window==='undefined'||window.__tk238)return;window.__tk238=1;
const RED=/yetm|iş verme|yorgun|bitmiş|tükendi|önce |olmadan|olmalı|kalamaz|ayrılamaz|bitmeden|gerek|lazım|yasak|kapalı|alamazsın|giremezsin|yapamazsın|edemezsin|olmaz|yok[.;! ]|yok$|dinlen|ister\.|18 yaş|bekle|🔒|zaten|tanımıyor|gün sonra|yarın yine|bakmıyor|konuşacak kimse|söz bitti|olunca açılır|en çok|kurulmaz|okunamadı|dolu|işaretlendi|varınca bak|yaraların/i;
let son='',sonT=0;
/* eleştirmen 2. tur: büyük kayıp ve kazançlar (kervan yağması, tımar, doğum, darbe, kuşatma…) yalnız günlüğe gidiyordu.
   Artık aynı balonda, biraz daha uzun (4,5 sn) ve altın çerçeveli "haber" olarak görünür; üst üste gelirse sırayla. Dokununca kapanır. */
const ONEM=/yağma|elinden alındı|bayıldın|başarısız|doğdu|doğurdu|darbe|komplo|yuvasında duruyor|saklandı|kuşatıldı|saldırıya|pusu|basıldı|kaybettin|kaybı|rütben düştü|öldü|ölümden döndün|tayfadan ayrıldı|tayfana katıldı|küsüp|küskün|hesap soracak|borcunu öde|cevap geldi|kirası bitti|kirayı soruyor|müttefik ordusu|zindandan çıktı|katillerin|yeminini|veliaht|hasat|inşaatı başladı|seviye \d+ oldu|yeni yetenek|efsane silah|divanda bir talep|onarıldı|savundun|okunmamış mektup|mektubun var|mühürsüz bir mektup/i;
const Q=[];
function balon(m,haber){if(typeof document==='undefined'||!document.body)return;const t=Date.now();if(m===son&&t-sonT<1500)return;
 let b=document.getElementById('tk238');if(!b){b=document.createElement('div');b.id='tk238';document.body.appendChild(b);}
 if(b.classList.contains('g')&&b.classList.contains('h')&&t<(b._bit||0)){if(Q.length<4&&Q.indexOf(m)<0)Q.push([m,haber]);return;}
 son=m;sonT=t;b.textContent=String(m).replace(/<[^>]+>/g,'');b.classList.toggle('dl',!!(S&&S.duello&&!S.duello.bitti));b.classList.toggle('h',!!haber);b.classList.remove('g');void b.offsetWidth;b.classList.add('g');clearTimeout(b._t);
 const sure=haber?4500:2600;b._bit=t+sure;b._t=setTimeout(()=>{b.classList.remove('g');b._bit=0;if(Q.length)setTimeout(()=>{const x=Q.shift();if(x)balon(x[0],x[1]);},250);},sure);}
try{const _t=toast;toast=function(m){const r=_t.apply(this,arguments);try{if(m){const y=String(m);if(RED.test(y))balon(m);else if(ONEM.test(y))balon(m,1);}}catch(e){}return r;};}catch(e){}
/* handa odasız dinlen → tek gece oda */
try{const _k=krlTik;krlTik=function(a,b){try{if(a==='dinlen'&&S.panel==='han'&&!S.aktif&&!(S.kira&&S.kira.bit>S.gun&&S.kira.c===S.sehir)&&S.para>=2){S.para-=2;S.kira={c:S.sehir,bit:S.gun+1,uy:0};}}catch(e){}return _k.apply(this,arguments);};}catch(e){}
const yorgun=()=>{try{return enerji()<10;}catch(e){return false;}};
/* üstteki haber yazısına dokununca kapanır; dokunuş alttaki düğmeye geçmez */
window.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('#tk238,#bl79');if(!b)return;ev.preventDefault();ev.stopImmediatePropagation();if(b.id==='bl79')b.remove();else{clearTimeout(b._t);b.classList.remove('g');b._bit=0;if(Q.length)setTimeout(()=>{const x=Q.shift();if(x)balon(x[0],x[1]);},250);}},true);
window.__tk238f={balon,yorgun,kart:(a,b)=>kart(a,b)};
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`#tk238{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 92px);width:max-content;box-sizing:border-box;cursor:pointer;transform:translate(-50%,-20px);z-index:99990;max-width:88%;background:rgba(20,13,8,.95);color:#f6e7c2;border:1px solid #c99a3c;border-radius:14px;padding:9px 14px;font-size:15px;line-height:1.35;text-align:center;box-shadow:0 6px 18px rgba(0,0,0,.6);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
#tk238.g{opacity:1;pointer-events:auto;transform:translate(-50%,0)}#tk238.h{border:2px solid #e6b858;background:rgba(48,28,10,.97);font-weight:600}#tk238.dl{top:calc(env(safe-area-inset-top,0px) + 172px)}
.tk238y{position:absolute;top:8px;right:8px;z-index:3;background:rgba(120,30,20,.9);color:#fff;border-radius:9px;padding:2px 7px;font-size:13px;font-weight:800}
#tk238k{position:fixed;inset:0;z-index:99980;background:rgba(8,5,2,.82);display:flex;align-items:center;justify-content:center;padding:16px}
#tk238k .k{max-width:400px;width:100%;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:16px;color:#f3e2b8;text-align:center}
#tk238k h3{margin:0 0 6px;font-size:19px}#tk238k p{font-size:15px;line-height:1.45;margin:6px 0 12px}
#tk238k button{display:block;width:100%;min-height:46px;margin-top:7px;border-radius:11px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}
#tk238k button.a{background:linear-gradient(160deg,#7a5a1c,#3e2a0c)}`;document.head.appendChild(css);
function kart(ne,en){if(document.getElementById('tk238k'))return;let e=0;try{e=Math.round(enerji());}catch(x){}const d=document.createElement('div');d.id='tk238k';
 d.innerHTML=`<div class="k"><h3>😮‍💨 Çok yorgunsun</h3><p>Enerjin ${e}/100. ${ne||'Bu iş'} için en az ${en||10} gerekir. Handa bir gece kal, sabah dinç uyanırsın.</p><button class="a" data-tk238="han">🛏 Hana git, dinlen</button><button data-tk238="x">Kapat</button></div>`;document.body.appendChild(d);}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-tk238]');if(!b)return;ev.preventDefault();ev.stopPropagation();const k=document.getElementById('tk238k');if(k)k.remove();
 if(b.dataset.tk238==='han'){try{if(window.__gz52)window.__gz52.kapat();}catch(e){}try{const o=document.getElementById('sy185');if(o){UI.sy185=null;o.remove();}}catch(e){}try{UI.hanSek=null;S.panel='han';S.mod='sehir';render();window.scrollTo(0,0);}catch(e){}}},true);
})();

/* ================= ADIM 239: DÖVÜŞÇÜ YOLU — 20 NAMLI DÖVÜŞÇÜ + GÜNLÜK TURNUVALAR =================
   Kullanıcı isteği (savaşçı yolu):
   · Dünyada 20 namlı dövüşçü var, her biri bir şehirde oturur. #20 yakındaki bir şehirde (ör. Bursa), #19 başka bir şehirde (ör. Halep)…
     Sırayla gidersin: yalnızca bir üstündekine meydan okuyabilirsin.
   · Meydan okumak için önce O ŞEHİRDE bir turnuva kazanman gerekir.
   · Günlük turnuvalar (her şehir, her tür günde 1 kez):
       Arena (yasal):  ⚔ Teke tek — 3 tur eleme.  🛡 Meydan kavgası — 5 kişi aynı anda; her an "öne dal" ya da "geride bekle".
       Arka sokak:     🎲 Sokak turnuvası — 3 tur ama her turda şans: sarhoş rakip, saklı bıçak, bahisçi hilesi, baskın…
   · Nam iki yerde aynı ve kazanmak zor. Aylık büyük arena turnuvası eskisi gibi sürer.
   · #1 olunca rastgele meydan okuyanlar çıkar; reddedersen birincilik gider.
   · İlk 12'deki namlılar temiz dövüşmeyebilir (saklı bıçak). */
(function(){
if(typeof window==='undefined'||window.__gt239)return;window.__gt239=1;
const R=Math.random,node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
const N=20,T_NAM=10;
const LAK=['Demir Yumruk','Kara Pehlivan','Kemik Kıran','Aslan','Tek Göz','Boğa','Çelik Bilek','Şimşek','Kurt','Deli','Yenilmez','Altın Kılıç','Kızıl','Topal','Sağır','Uzun','Kel','Bıçkın','Arslan Yürek','Gölge'];
const B=c=>{try{return CITY_EK[c].b||1;}catch(e){return 1;}};
const CAD=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
function adlar(c,t){let A=[];try{const K=kulIsim(c);A=t==='sokak'?(K.h||[]).concat(K.s||[]):(K.a||[]).concat(K.s||[]);}catch(e){}return A.length?A:['Yiğit','Pehlivan','Hasan','Ali'];}
function G(){const g=S.gt239=S.gt239||{};if(!Array.isArray(g.D)){const bas=S.sehir;let L=Object.keys(CITIES).filter(c=>B(c)>=2);
  const uz=c=>{if(c===bas)return 0;try{return yolBilgi(c).g||99;}catch(e){return 99;}};L.sort((a,b)=>uz(a)-uz(b)||(hsh(a)%7)-(hsh(b)%7));
  g.D=[];for(let i=0;i<N;i++){const c=L[i%L.length]||bas,h=hsh('nd'+c+i),A=adlar(c,'arena');g.D.push({c,ad:`${A[h%A.length]} "${LAK[(h>>>6)%LAK.length]}"`});}
  g.D.reverse();          /* D[0]=#1 (en uzak), D[19]=#20 (en yakın) */
  g.p=N+1;g.tk={};g.gun={};g.dg=-1;g.c=undefined;}
 g.tk=g.tk||{};g.gun=g.gun||{};return g;}
const nm=r=>{const g=G();return r<g.p?g.D[r-1]:g.D[r-2];};
const hedefR=()=>{const g=G();return g.p>N?N:g.p-1;};
const NAMR=r=>Math.round(3+(N+1-r)*0.6);
function nam(n){try{ITIBAR_SERBEST=true;}catch(e){}try{itibarEkle(n);}finally{try{ITIBAR_SERBEST=false;}catch(e){}}}
function duel(o){duelloBaslat(Object.assign({tip:'trn239',odul:0,sg:0},o));return S.duello;}
/* ---------- günlük turnuvalar ---------- */
const anah=(c,t)=>c+'_'+t;
function trnAc(t){const g=G(),c=S.sehir,k=anah(c,t);if(g.gun[k]===S.gun)return 'Bu turnuvaya bugün girdin; yarın yine gel.';if(S.gt239a&&!S.gt239a.bitti&&S.gt239a.c===c)return `Önce buradaki ${S.gt239a.t==='sokak'?'sokak turnuvasını (arka sokak)':S.gt239a.t==='mel'?'meydan kavgasını (arena)':'teke tek turnuvasını (arena)'} bitir.`;/* başka şehirde yarım kalan turnuva: yenisine yazılınca hükmen düşer */
 const f=6*B(c);if(S.para<f)return `Giriş ${f} akçe; paran yetmiyor.`;S.para-=f;g.gun[k]=S.gun;const A=adlar(c,t==='sokak'?'sokak':'arena');
 const rk=i=>A[(hsh(c+t+i+S.gun)>>>3)%A.length];
 S.gt239a=t==='mel'?{t,c,kalan:5,dal:0,bitti:false,son:''}:{t,c,tur:0,bitti:false,rakip:[rk(0),rk(1),rk(2)],sans:null};return null;}
const SANS=[['sarhos','🍶 Rakip sarhoş geldi; ayakta zor duruyor.'],['bicak','🔪 Rakip kemerinde bıçak saklıyor!'],['hile','🎲 Bahisçiler rakibe para bastı; hakem onu kolluyor.'],['baskin','🚨 Subaşı adamları baskın yaptı! Turnuva dağıldı.'],['temiz',''],['temiz','']];
function trnTur(){const A=S.gt239a;if(!A||A.bitti||A.t==='mel')return;const b=B(A.c);
 const P=[{h:13+b,e:1,s:3.3},{h:18+b,e:2,s:3.0},{h:24+b*2,e:3,s:2.7}][A.tur];let h=P.h,e=P.e,s=P.s;A.sans=null;
 if(A.t==='sokak'){const x=SANS[Math.floor(R()*SANS.length)];A.sans=x[0];
  if(x[0]==='baskin'){A.bitti=true;S.son={metin:x[1]+' Giriş paran gitti; yarın yine gel.',chg:[]};return;}
  if(x[0]==='sarhos'){h=Math.round(h*.7);s+=.5;}if(x[0]==='bicak'){h=Math.round(h*1.2);e++;}if(x[0]==='hile'){s=Math.max(1.6,s-.5);}
  if(x[1])setTimeout(()=>{try{window.__tk238f&&window.__tk238f.balon(x[1]);}catch(z){}},350);}
 const d=duel({ad:A.rakip[A.tur],hasar:h,sure:s,ek:e,kul:SEHIR_KULTUR(A.c)});if(d)d.t239={m:'trn'};}
function melHamle(k){const A=S.gt239a;if(!A||A.bitti||A.t!=='mel')return;const b=B(A.c);
 if(k==='dal'){A.dal++;const d=duel({ad:`Meydan kavgası · ${A.kalan} kişi ayakta`,hasar:12+b+A.kalan,sure:2.9,ek:1,kul:SEHIR_KULTUR(A.c)});if(d)d.t239={m:'mel'};return;}
 if(R()<.6){A.kalan--;A.son=`Geride bekledin; iki kişi birbirini yere serdi.`;if(A.kalan<=0)S.son={metin:melBitti(true),chg:[]};}
 else{A.son='Geride beklerken biri arkandan saldırdı!';const d=duel({ad:'Arkadan saldıran',hasar:16+b+A.kalan,sure:2.5,ek:2,kul:SEHIR_KULTUR(A.c)});if(d)d.t239={m:'mel'};}}
function trnKazan(c,t){const g=G();g.tk[c]=1;const n=T_NAM,p=20*B(c);nam(n);S.para+=p;kazan('dovus',16);let m=` Nam +${n}, ${p} akçe.`;
 const r=hedefR(),x=nm(r);if(x&&g.p>1)m+=x.c===c?` 🔥 Artık ${ekle(CAD(c),'in')} namlısı #${r} ${x.ad} meydan okumanı kabul ediyor!`:` Sıradaki namlı #${r} ${x.ad} — ${ekle(CAD(x.c),'de')}.`;
 try{gunlukYaz(`${CAD(c)} ${t==='sokak'?'sokak':'arena'} turnuvasını kazandın.`);}catch(e){}return m;}
function melBitti(z){const A=S.gt239a;A.bitti=true;if(z){let m='🛡 Meydanda ayakta kalan tek kişi sensin!'+trnKazan(A.c,'mel');if(A.dal>=3){nam(4);m+=' Hep öne daldın: kalabalık adını haykırıyor (nam +4).';}return m;}
 return 'Meydan kavgasında yere düştün. Yarın yine gel.';}
/* ---------- namlıya meydan okuma ---------- */
function namliOku(){const g=G(),r=hedefR(),x=nm(r);if(!x||g.p===1)return 'Zaten birincisin.';if(x.c!==S.sehir)return `${x.ad} ${ekle(CAD(x.c),'de')}.`;if(!g.tk[S.sehir])return 'Önce bu şehirde bir turnuva kazanmalısın.';
 if(g.ng===S.gun)return 'Bugün bir namlıyla dövüştün; yarın gel.';g.ng=S.gun;basla(r,null);return null;}
function basla(r,ek){const x=nm(r),b=B(x.c),k=N+1-r;const kb=ek!=='savun'&&r<=12&&R()<.2;
 const d=duel({ad:x.ad,hasar:Math.round((14+k*0.9+b)*(kb?1.15:1)),sure:+(3.4-k*0.055).toFixed(2),ek:Math.min(4,1+Math.floor(k/6))+(kb?1:0),kul:SEHIR_KULTUR(x.c)});
 if(d){d.t239={m:'namli',r,ek:ek||null,kb,ad:x.ad};if(kb)setTimeout(()=>{try{window.__tk238f&&window.__tk238f.balon(`🔪 ${x.ad} kemerinden bir bıçak çekti!`);}catch(e){}},400);}}
function basaAl(r){const g=G();const x=g.D.splice(r-2,1)[0];g.D.unshift(x);g.p=2;}
function namliSonuc(z,T){const g=G(),x=nm(T.r)||{ad:T.ad,c:S.sehir};let m;
 if(T.ek==='savun'){if(z){nam(6);const p=40*B(x.c);S.para+=p;kazan('dovus',14);m=`🛡 ${T.ad} toza düştü. Birinci hâlâ sensin! Nam +6, ${p} akçe.`;}
  else{basaAl(T.r);kazan('dovus',8);m=`${T.ad} seni yendi ve birinciliği aldı. Artık #2'sin.`;try{akisEkle(`${T.ad}, dünya birinciliğini ${S.ad} karşısında kazandı.`,'oyuncu');}catch(e){}}}
 else if(z){const n=NAMR(T.r);g.p=T.r;const p=Math.round(20+6*B(x.c)*(N+1-T.r));nam(n);S.para+=p;kazan('dovus',12+Math.round((N+1-T.r)/2));
  m=`🥊 ${T.ad} yere serildi! Dünya sıralamasında sıran #${g.p}. Nam +${n}, ${p} akçe.`;
  if(g.p===1){nam(40);m+=' 👑 DÜNYANIN EN NAMLI DÖVÜŞÇÜSÜ SENSİN! Nam +40. Artık meydan okuyanlar seni arayacak.';try{akisEkle(`${S.ad} dünya sıralamasında birinci oldu.`,'oyuncu');}catch(e){}}
  else{const y=nm(g.p-1);m+=` Sıradaki: #${g.p-1} ${y.ad} — ${CAD(y.c)}. Orada önce bir turnuva kazan.`;}
  try{gunlukYaz(`Namlı dövüşçü ${T.ad} yere serildi.`);}catch(e){}}
 else{kazan('dovus',6);m=`${T.ad} seni yere serdi. "Bir dahakine," dedi. Yarın tekrar meydan okuyabilirsin.`;}
 if(T.kb){if(z){nam(3);m+=' 🔪 Bıçağını elinden alıp kalabalığa gösterdin (nam +3).';}else if(R()<.4){try{window.__yr224f&&window.__yr224f.yaraAl('Saklı bıçak');m+=' 🔪 Bıçak izini taşıyacaksın.';}catch(e){}}}
 return m;}
/* ---------- düello sonucu ---------- */
function sonuc(z,d){const T=d.t239,A=S.gt239a;
 if(T.m==='namli')return namliSonuc(z,T);
 if(T.m==='mel'){if(!z)return melBitti(false);A.kalan--;kazan('dovus',6);if(A.kalan<=0)return melBitti(true);A.son='Bir rakibi yere serdin.';return `Bir rakibi yere serdin. Ayakta ${A.kalan} kişi kaldı. Öne mi dalacaksın, geride mi bekleyeceksin?`;}
 if(!z){A.bitti=true;let m=`${A.rakip[A.tur]} seni turnuvadan eledi. Yarın yine gel.`;if(A.sans==='bicak'&&R()<.35){try{window.__yr224f&&window.__yr224f.yaraAl('Sokak turnuvasında bıçak');m+=' 🔪 Bıçak izi kaldı.';}catch(e){}}kazan('dovus',6);return m;}
 if(A.tur<2){A.tur++;kazan('dovus',8);return `${A.rakip[A.tur-1]} yere serildi! Sıradaki: ${['','yarı final','final'][A.tur]}.`;}
 A.bitti=true;return `🏆 ${A.t==='sokak'?'Sokak':'Arena'} turnuvasını kazandın!`+trnKazan(A.c,A.t);}
try{const _db=duelloBitir;duelloBitir=function(z){const d=S.duello;if(d&&d.tip==='trn239'&&d.t239){const p=snap();d.bitti=true;d.zafer=z;d.sonMetin=sonuc(z,d);d.chg=fark(p);S.rp229d=(S.rp229d||0)+1;return;}return _db.apply(this,arguments);};}catch(e){}
/* ---------- birinciye meydan okuyanlar ---------- */
let MO=null;
function meydanOkuyan(){if(window.__ogr240&&window.__ogr240())return;const g=G();if(g.p!==1||MO||S.savas||S.duello||g.dg===S.gun||R()>.08)return;g.dg=S.gun;const r=2+Math.floor(R()*3);
 if(node()){basla(r,'savun');if(S.duello){try{duelloBitir(R()<.5);duelloKapat();}catch(e){S.duello=null;}}return;}MO={r};}
try{const _g=gunIsle;gunIsle=function(){const x=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.gt239)meydanOkuyan();}catch(e){}return x;};}catch(e){}
window.__gt239f={G,nm,hedefR,trnAc,trnTur,melHamle,namliOku,basla,sonuc,meydanOkuyan,NAMR,mo:()=>MO,moSet:v=>{MO=v;}};
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`.gt239{margin:6px 0 8px;border:1px solid #c99a3c;border-radius:14px;padding:9px 10px;background:linear-gradient(160deg,rgba(60,38,14,.94),rgba(22,14,7,.96));color:#f3e2b8}
.gt239 h4{margin:0 0 5px;font-size:15px;display:flex;justify-content:space-between;gap:6px}.gt239 h4 em{font-style:normal;color:#9fe39a;font-size:13px}
.gt239 .r2{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.gt239 p{margin:4px 0;font-size:13px;line-height:1.35}
.gt239 .nd{margin-top:7px;padding:7px 9px;border-radius:10px;background:rgba(0,0,0,.28);font-size:13px;line-height:1.35}
html body #app .win .gt239 button{display:block;width:100%;min-height:44px;margin-top:4px;border-radius:11px;border:1px solid rgba(224,179,84,.55);background:linear-gradient(160deg,#7a5a1c,#3e2a0c);color:#fff3d0;font:inherit;font-weight:800;font-size:15px;line-height:1.2}
html body #app .win .gt239 button small{display:block!important;font-weight:600;font-size:11px;opacity:.8}html body #app .win .gt239 button:disabled{opacity:.45}html body #app .win .gt239 button.k{background:linear-gradient(160deg,#8a1f1f,#3e0a0a)}
#mo239{position:fixed;inset:0;z-index:9745;background:rgba(8,5,2,.82);display:flex;align-items:center;justify-content:center;padding:14px}
#mo239 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:14px;color:#f3e2b8;text-align:center}#mo239 h3{margin:0 0 6px;font-size:19px}#mo239 p{font-size:15px;line-height:1.45;margin:6px 0 12px}
#mo239 button{display:block;width:100%;min-height:46px;margin-top:7px;border-radius:11px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}#mo239 button.a{background:linear-gradient(160deg,#8a1f1f,#3e0a0a)}#mo239 button small{display:block;font-weight:600;font-size:11px;opacity:.75}`;document.head.appendChild(css);
function namliKutu(){const g=G(),c=S.sehir;if(g.p===1)return `<div class="nd">👑 Dünya sıralamasında birincisin. Meydan okuyanlar zaman zaman karşına çıkar.</div>`;
 const r=hedefR(),x=nm(r),ben=g.p>N?'listede değilsin':'#'+g.p;
 if(x.c!==c)return `<button data-a="turnuvaHedef" data-c="${x.c}">📍 Sıradaki: #${r} ${x.ad} · ${CAD(x.c)}<small>sen ${ben} · haritada hedefle</small></button>`;
 const ok=g.tk[c],bugun=g.ng===S.gun;
 return `<div class="nd">🌍 Dünya sıralaması: sen <b>${ben}</b>. <b>#${r} ${x.ad}</b> burada!</div><button class="k" data-gt239="namli" ${!ok||bugun||S.aktif?'disabled':''}>🔥 Meydan oku: #${r} ${x.ad}<small>${!ok?'🔒 önce bu şehirde bir turnuva kazan':bugun?'bugün dövüştün · yarın':'kazanırsan nam +'+NAMR(r)+(r<=12?' · ⚠ temiz olmayabilir':'')}</small></button>`;}
function html(yer){const g=G(),c=S.sehir,A=S.gt239a,f=6*B(c),mes=!!S.aktif;
 let h=`<div class="gt239" data-gt239k="${yer}"><h4><span>${yer==='sokak'?'🎲 Sokak turnuvası':'🏆 Günlük turnuva'} · ${CAD(c)}</span><em>${g.tk[c]?'✅ kazandın':''}</em></h4>`;
 if(A&&!A.bitti&&A.c===c&&((yer==='sokak')===(A.t==='sokak'))){
  if(A.t==='mel')h+=`<p>${A.son||'Beş kişi meydana atıldı; toz duman.'} <b>Ayakta ${A.kalan} rakip.</b></p><div class="r2"><button class="k" data-gt239="dal" ${mes?'disabled':''}>⚔ Öne dal<small>bir rakiple kapış</small></button><button data-gt239="bekle" ${mes?'disabled':''}>🛡 Geride bekle<small>şans: birbirlerini yerler</small></button></div>`;
  else h+=`<p>Sıradaki rakibin: <b>${A.rakip[A.tur]}</b></p><button data-gt239="tur" ${mes?'disabled':''}>⚔ ${['Çeyrek final','Yarı final','Final'][A.tur]} dövüşüne çık<small>${A.t==='sokak'?'🎲 her tur şansa açık':'teke tek'}</small></button>`;}
 else if(yer==='sokak'){const bg=g.gun[anah(c,'sokak')]===S.gun;h+=`<button data-gt239="ac" data-t="sokak" ${bg||mes||S.para<f?'disabled':''}>🎲 Sokak turnuvasına yazıl<small>${bg?'bugün girdin · yarın':`${f} akçe · 3 tur · sarhoş rakip, saklı bıçak, baskın…`}</small></button>`;}
 else{const b1=g.gun[anah(c,'tek')]===S.gun,b2=g.gun[anah(c,'mel')]===S.gun;
  h+=`<div class="r2"><button data-gt239="ac" data-t="tek" ${b1||mes||S.para<f?'disabled':''}>⚔ Teke tek<small>${b1?'bugün girdin':`${f} akçe · 3 tur`}</small></button><button data-gt239="ac" data-t="mel" ${b2||mes||S.para<f?'disabled':''}>🛡 Meydan kavgası<small>${b2?'bugün girdin':`${f} akçe · 5 kişi`}</small></button></div>`;}
 return h+namliKutu()+'</div>';}
function yerlestir(){try{if(!S||S.ekran!=='oyun'||!S.sehir)return;const w=document.querySelector('#app .win');if(!w)return;let t=null,ref=null;const aon=document.querySelector('#app .arenasek button.on');
 if(S.panel==='arka'&&UI.ak201==='dovus'){t='sokak';ref=w.querySelector('.seg.segtile');}
 else if(S.panel==='arena'&&aon&&aon.dataset.k==='turnuva'){t='arena';ref=w.querySelector('.arenasek');}
 const eski=w.querySelector('.gt239');if(!t){if(eski)eski.remove();return;}const yeni=html(t);if(eski&&eski.outerHTML===yeni)return;if(eski)eski.remove();if(ref)ref.insertAdjacentHTML('afterend',yeni);else w.insertAdjacentHTML('afterbegin',yeni);}catch(e){}}
const mesgul=()=>!!(S.savas||S.duello||S.olum||S.konusma||S.hikayeKart||S.esirSecim||S.kusatma||S.kr226||document.querySelector('#bl208,#sy220,#nr225,#vs227,#ki237,#tk238k'));
function moCiz(){let o=document.getElementById('mo239');if(!MO||mesgul()){if(o)o.remove();return;}const x=nm(MO.r);
 const h=`<div class="k" data-g94="meydan"><h3>⚔ Meydan okuma!</h3><p><b>${x.ad}</b> (#${MO.r}) karşına dikildi: "Dünyanın en namlı dövüşçüsü sen misin? Göster bakalım!"</p><button class="a" data-mo239="evet">⚔ Kabul et<small>kazanırsan nam +6 · kaybedersen birincilik onun</small></button><button data-mo239="hayir">🏃 Reddet<small>korkak derler · birincilik onun olur</small></button></div>`;
 if(!o){o=document.createElement('div');o.id='mo239';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{yerlestir();moCiz();}catch(e){}return x;};
try{new MutationObserver(()=>{if(!S||(S.panel!=='arka'&&S.panel!=='arena'))return;const g=document.querySelector('#app .gt239');const want=S.panel==='arka'?'sokak':'arena';if(!g||g.dataset.gt239k!==want)yerlestir();}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});}catch(e){}
function bildir(m){if(!m)return;try{if(window.__tk238f)window.__tk238f.balon(m);else toast(m);}catch(e){}}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-gt239],[data-mo239]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();const k=b.dataset.gt239;
 if(k==='ac'){const m=trnAc(b.dataset.t);if(m){bildir(m);return;}try{kaydet();}catch(e){}if(b.dataset.t!=='mel')trnTur();render();return;}
 if(k==='tur'){trnTur();render();return;}
 if(k==='dal'||k==='bekle'){melHamle(k);try{kaydet();}catch(e){}render();return;}
 if(k==='namli'){const m=namliOku();if(m){bildir(m);return;}render();return;}
 const M=MO;MO=null;const o=document.getElementById('mo239');if(o)o.remove();if(!M)return;
 if(b.dataset.mo239==='evet'){basla(M.r,'savun');render();}
 else{const x=nm(M.r);basaAl(M.r);S.son={metin:`Meydan okumayı reddettin. ${x.ad} birinciliği aldı; sen #2'sin.`,chg:[]};try{kaydet();}catch(e){}render();}},true);
})();

