/* ================= ADIM 244: TONYUKUK RÜYA SAHNESİ, SESLENDİRME VE ORTAM SESLERİ =================
 Rüya pencerelerine sis, yıldız, kuzey ışığı, dikili taş, kurt başlı sancak ve kılıç ışıltısı ekler (yalnız CSS opacity/transform).
 Her rüya için ses/ruya/<anahtar>.mp3 seslendirmesini ve ses/ruya/ortam_*.mp3 ortam seslerini çalar.
 Ses dosyası yoksa ya da açılamazsa sessizce geçer; 🔊 düğmesi rüyanın tüm seslerini kapatır (ta_ruyases). */
(function(){
if(typeof window==='undefined'||window.__ty244||typeof document==='undefined'||!document.head)return;window.__ty244=1;
const YOL='ses/ruya/';
const SESLI={ilk:1,ilk2:1,teklif:1,ucparca:1,birlesti:1,son:1,baris:1,hikaye1:1,hikaye2:1,hikaye3:1,hikaye4:1,hikaye5:1,hazine:1,zindan:1,ayna:1};
/* her rüyanın ortam katmanı: [dosya, ses düzeyi, döngü mü, gecikme sn] */
const ORTAM={
 _hep:[['ortam_giris',.45,false,0],['ortam_ruzgar',.22,true,.4]],
 teklif:[['ortam_kurt',.32,false,1.6]],ucparca:[['ortam_kilic',.4,false,1.2]],
 birlesti:[['ortam_ors',.42,false,1],['ortam_kilic',.4,false,3.2]],son:[['ortam_kilic',.38,false,1.2]],baris:[['ortam_kilic',.32,false,1.2]],
 hikaye1:[['ortam_ates',.2,true,.6]],hikaye3:[['ortam_ates',.24,true,.6]],kurt:[['ortam_kurt',.32,false,1.4]],ruzgar:[['ortam_kurt',.25,false,2.4]],
 dost:[['ortam_ates',.2,true,.6]],baba:[['ortam_ors',.3,false,1]],yangin:[['ortam_ates',.22,true,.4]]};
const MKEY='ta_ruyases';
const genelSessiz=()=>{try{return (typeof CFG!=='undefined'&&CFG&&CFG.ses===false)||!!(window.AudioManager&&AudioManager.durum().ayar.sessiz);}catch(e){return false;}};
const ayarSes=k=>{try{return window.sesVol?Math.max(0,Math.min(1,window.sesVol(k))):1;}catch(e){return 1;}};
const kapali=()=>{try{return localStorage.getItem(MKEY)==='0';}catch(e){return false;}};
const hikIdx=K=>{try{if(typeof HIKAYE==='undefined'||!K||!K.satir)return -1;return HIKAYE.findIndex(H=>H&&H.kart&&H.kart[0]===K.satir[0]);}catch(e){return -1;}};
/* hangi rüya ekranda: anahtar */
function kartAnahtar(K){if(!K)return null;
 if(K.varis==='teklif')return 'teklif';
 if(K.varis==='son')return /Barışçıl/.test(K.baslik||'')?'baris':'son';
 if(K.varis==='bilgi')return /bir oldu/.test(K.baslik||'')?'birlesti':'ucparca';
 if(K.varis||K.zk||K.tanit||K.anl154)return null;
 const i=hikIdx(K);return i>=0?'hikaye'+(i+1):null;}
/* ---------- sahne çizimi ---------- */
const f=n=>(+n).toFixed(1);
function yildiz(n,h){let s='';for(let i=0;i<n;i++)s+=`<circle class="tyy" style="animation-delay:-${(i%9)*.45}s" cx="${(i*67+11)%320}" cy="${(i*29+5)%h}" r="${i%5?.6:1.1}" fill="#fff"/>`;return s;}
function tas(x,y){let r='';for(let i=0;i<7;i++){const yy=y+10+i*9;r+=`<path d="M${x+5} ${yy}l3-4l3 4M${x+13} ${yy-3}v6M${x+17} ${yy}l2-3l2 3" stroke="#ffe7a8" stroke-width=".9" fill="none"/>`;}
 return `<g class="tytas"><ellipse cx="${x+13}" cy="${y+78}" rx="26" ry="4" fill="#000" opacity=".4"/><path d="M${x} ${y+78}V${y+8}Q${x+13} ${y-4} ${x+26} ${y+8}V${y+78}Z" fill="#2b2a3a" stroke="#4b4a66"/><g class="tyrun">${r}</g></g>`;}
function sancak(x,y){return `<g class="tysan"><path d="M${x} ${y+70}V${y}" stroke="#6b4a2a" stroke-width="2"/><path class="tyalev" d="M${x+1} ${y+2}q16 4 26 0q-6 8 0 14q-12 4-26-2z" fill="#8a1f2e" opacity=".85"/><path d="M${x-6} ${y-2}l4-7l3 4l3-1l6 4l-5 3l-9 1z" fill="#e2b04a"/><circle class="typar" cx="${x}" cy="${y-3}" r="10" fill="url(#tyglw)"/></g>`;}
function kilic(x,y,cls,st){return `<g class="${cls||''}" style="${st||''}"><path d="M${x} ${y}l46-4l4 4l-4 4z" fill="#d8dde6"/><path d="M${x} ${y}l46-4l4 4z" fill="#fff" opacity=".35"/><rect x="${x-4}" y="${y-7}" width="4" height="14" rx="1.5" fill="#c9a24a"/><rect x="${x-18}" y="${y-2}" width="14" height="4" rx="2" fill="#5a3a1e"/><path d="M${x-24} ${y-3}l3-4l2 3l3 0l-1 5z" fill="#e2b04a"/><rect class="typarla" x="${x}" y="${y-5}" width="12" height="10" fill="url(#tyblk)"/></g>`;}
function parca(x,y,i){return `<g class="typarca" style="animation-delay:-${i*.8}s"><circle cx="${x}" cy="${y}" r="16" fill="url(#tyglw)" class="typar"/><path d="M${x-9} ${y+3}l16-7l3 3l-15 6z" fill="#e8ecf2"/></g>`;}
function sahne(mod){
 const defs=`<defs><linearGradient id="tygk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070818"/><stop offset=".7" stop-color="#1a2050"/><stop offset="1" stop-color="#2a2040"/></linearGradient><linearGradient id="tyaur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4fe0c0" stop-opacity="0"/><stop offset=".5" stop-color="#7ab4ec" stop-opacity=".35"/><stop offset="1" stop-color="#b07aec" stop-opacity="0"/></linearGradient><radialGradient id="tyglw"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient><linearGradient id="tyblk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
 let o=`<rect width="320" height="120" fill="url(#tygk)"/>${yildiz(34,70)}<path class="tyaurp" d="M-40 34q60-22 120 0t120 0t120 0v14q-60 14-120 0t-120 0t-120 0z" fill="url(#tyaur)"/><path d="M0 92q60-18 120-6t110-10t90 6V120H0z" fill="#0d0d1c"/>`;
 if(mod==='kilic3')o+=parca(70,62,0)+parca(160,48,1)+parca(250,62,2);
 else if(mod==='birlesti')o+=`<g class="tybir1">${parca(70,62,0)}</g><g class="tybir2">${parca(250,62,2)}</g>${parca(160,56,1)}<g class="tybirk">${kilic(140,56,'','')}</g><circle class="tyflas" cx="160" cy="56" r="60" fill="url(#tyglw)"/>`;
 else if(mod==='kilic1')o+=`<circle class="typar" cx="160" cy="60" r="44" fill="url(#tyglw)"/>${kilic(138,60,'tyyuz','')}`+tas(250,22);
 else o+=tas(214,20)+sancak(84,26);
 o+=`<ellipse class="tysis" cx="80" cy="104" rx="150" ry="12" fill="#cfd8ff" opacity=".14"/><ellipse class="tysis2" cx="250" cy="112" rx="160" ry="10" fill="#cfd8ff" opacity=".12"/>`;
 return `<div class="tyshn"><svg viewBox="0 0 320 120" preserveAspectRatio="xMidYMid slice">${defs}${o}</svg></div>`;}
/* ilk rüya ve rastgele rüyaların kendi çizimine katman */
function katman(tonyukuk){return `<path class="tyaurp" d="M-40 30q60-20 120 0t120 0t120 0v12q-60 12-120 0t-120 0t-120 0z" fill="#7ab4ec" opacity=".18"/>${tonyukuk?tas(238,64):''}`;}
const btnHTML=()=>genelSessiz()?'':`<button type="button" class="tyses" aria-label="Rüya sesleri">${kapali()?'🔇':'🔊'}</button>`;
let bas={k:null,t:0};
/* aynı rüya yeniden çizilirse yazılar baştan başlamasın: geçen süre gecikmeden düşülür */
function surdur(h,k){const id=k+'|'+(S&&S.gun),n=Date.now();if(bas.k!==id||!document.querySelector('.win.ruya')){bas={k:id,t:n};return h;}const g=(n-bas.t)/1000;return h.replace(/animation-delay:(\d*\.?\d+)s("[^>]*data-a=|">)/g,(m,d,s)=>`animation-delay:${(d-g).toFixed(2)}s${s}`);}
function isaretle(h,k,ek){if(!k||typeof h!=='string')return h;h=surdur(h,k);let i=h.indexOf('<div class="win ruya"');if(i<0)return h;
 h=h.slice(0,i)+`<div class="win ruya" data-rs="${k}"`+h.slice(i+'<div class="win ruya"'.length);
 const j=h.indexOf('</h3>',i);if(j<0)return h;return h.slice(0,j)+btnHTML()+'</h3>'+(ek||'')+h.slice(j+5);}
/* ---------- sarmalayıcılar ---------- */
try{const _r=ruyaHTML;ruyaHTML=function(){let h=_r.apply(this,arguments);try{const k=S.ruya&&S.ruya.asama?'ilk2':'ilk';h=h.replace('<rect width="320" height="170" fill="url(#rgk)"/>','<rect width="320" height="170" fill="url(#rgk)"/>'+katman(true));h=isaretle(h,k);}catch(e){}return h;};}catch(e){}
try{const _rr=ruyaRastHTML;ruyaRastHTML=function(){let h=_rr.apply(this,arguments);try{const t=S.ruya&&S.ruya.tip;const ty=t==='hazine'||t==='zindan'||t==='ayna';h=h.replace('<rect width="320" height="170" fill="url(#rgk2)"/>','<rect width="320" height="170" fill="url(#rgk2)"/>'+katman(ty));h=isaretle(h,t);}catch(e){}return h;};}catch(e){}
try{const _hk=hikayeKartHTML;hikayeKartHTML=function(){let h=_hk.apply(this,arguments);try{const K=S.hikayeKart,k=kartAnahtar(K);if(k){const mod=k==='ucparca'?'kilic3':k==='birlesti'?'birlesti':(k==='son'||k==='baris')?'kilic1':'tas';h=isaretle(h,k,sahne(mod));}}catch(e){}return h;};}catch(e){}
/* ---------- ses ---------- */
let anahtar=null,sesler=[],zaman=[];
function durdur(){zaman.forEach(clearTimeout);zaman=[];sesler.forEach(a=>{try{a.pause();a.removeAttribute('src');a.load();}catch(e){}});sesler=[];}
function dugme(d){const b=document.querySelector('.win.ruya[data-rs] .tyses');if(!b)return;if(d==='yok'){b.style.display='none';return;}b.textContent=d==='bekle'?'▶ Dinle':(kapali()?'🔇':'🔊');}
function yeni(ad,vol,dongu){const a=new Audio(YOL+ad+'.mp3');a.preload='auto';a.loop=!!dongu;a.volume=Math.max(0,Math.min(1,vol*ayarSes(ad.indexOf('ortam_')===0?'vSfx':'vMas')));sesler.push(a);return a;}
function oynat(k){durdur();if(!k||kapali()||genelSessiz())return;let izinYok=false;
 const dene=a=>{try{const p=a.play();if(p&&p.catch)p.catch(()=>{if(!izinYok){izinYok=true;dugme('bekle');}});}catch(e){}};
 [...ORTAM._hep,...(ORTAM[k]||[])].forEach(([ad,vol,dongu,gec])=>{zaman.push(setTimeout(()=>{if(anahtar!==k)return;const a=yeni(ad,vol,dongu);a.onerror=()=>{};dene(a);},gec*1000));});
 if(SESLI[k])zaman.push(setTimeout(()=>{if(anahtar!==k)return;const a=yeni(k,.95,false);a.onerror=()=>{if(sesler.indexOf(a)>=0)dugme('yok');};dene(a);
  /* konuşma sürerken ortam sesini kıs */
  a.onplay=()=>sesler.forEach(x=>{if(x!==a&&x.loop)x.volume=Math.min(x.volume,.12);});},900));}
function kontrol(){const el=document.querySelector('.win.ruya[data-rs]');const k=el?el.getAttribute('data-rs'):null;if(k===anahtar)return;anahtar=k;if(!k){durdur();return;}oynat(k);}
try{new MutationObserver(kontrol).observe(document.body,{childList:true,subtree:true});}catch(e){}
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('.tyses');if(!b)return;e.preventDefault();e.stopPropagation();
 try{if(b.textContent.indexOf('Dinle')>=0||kapali()){localStorage.setItem(MKEY,'1');oynat(anahtar);dugme('acik');}else{localStorage.setItem(MKEY,'0');durdur();dugme('acik');}}catch(x){}},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)durdur();else if(anahtar){const k=anahtar;anahtar=null;kontrol();}});
window.__ty244={oynat,durdur,sahne};
/* ---------- görünüm ---------- */
const cs=document.createElement('style');cs.textContent=`
.win.ruya[data-rs]{animation:tyac 1.4s ease both;position:relative;overflow:hidden}
@keyframes tyac{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:none}}
.win.ruya[data-rs]>h3{position:relative}
.win.ruya .tyses{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:rgba(10,12,30,.55);color:#e8c25a;border:1px solid rgba(217,164,65,.55);border-radius:14px;padding:2px 10px;font-size:14px;line-height:1.5;cursor:pointer}
.tyshn{margin:6px 0 4px;border-radius:10px;overflow:hidden;border:1px solid #3a4486;animation:tyac 1.8s ease both}
.tyshn svg{display:block;width:100%;height:auto;max-height:24vh}
.tyy{animation:tyy 2.8s ease-in-out infinite}@keyframes tyy{50%{opacity:.2}}
.tyaurp{animation:tyaur 14s ease-in-out infinite alternate;transform-box:view-box}@keyframes tyaur{from{transform:translateX(-30px);opacity:.55}to{transform:translateX(30px);opacity:1}}
.tysis{animation:tysis 13s ease-in-out infinite alternate}.tysis2{animation:tysis 17s ease-in-out infinite alternate-reverse}@keyframes tysis{to{transform:translateX(42px)}}
.tyrun{animation:tyrun 4.5s ease-in-out infinite}@keyframes tyrun{0%,100%{opacity:.25}50%{opacity:1}}
.tytas{animation:tyac 2.4s ease both}
.typar{animation:typar 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes typar{50%{opacity:.45;transform:scale(.85)}}
.tyalev{animation:tyalev 1.8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:0 50%}@keyframes tyalev{from{transform:skewY(-5deg)}to{transform:skewY(5deg)}}
.typarca{animation:tyfl 3.2s ease-in-out infinite;transform-box:fill-box}@keyframes tyfl{50%{transform:translateY(-6px)}}
.typarla{animation:typarla 2.6s ease-in-out infinite;transform-box:view-box}@keyframes typarla{0%{transform:translateX(-10px);opacity:0}30%{opacity:1}100%{transform:translateX(52px);opacity:0}}
.tyyuz{animation:tyfl 3.6s ease-in-out infinite;transform-box:fill-box}
.tybir1{animation:tybir1 3s ease-in forwards;transform-box:view-box}@keyframes tybir1{to{transform:translateX(90px) translateY(-6px);opacity:0}}
.tybir2{animation:tybir2 3s ease-in forwards;transform-box:view-box}@keyframes tybir2{to{transform:translateX(-90px) translateY(-6px);opacity:0}}
.tybirk{opacity:0;animation:tybirk 1.2s ease-out 3s forwards}@keyframes tybirk{to{opacity:1}}
.tyflas{opacity:0;animation:tyflas 1.4s ease-out 2.9s forwards;transform-box:fill-box;transform-origin:center}@keyframes tyflas{0%{opacity:0;transform:scale(.3)}30%{opacity:1}100%{opacity:0;transform:scale(1.6)}}
@media (prefers-reduced-motion:reduce){.win.ruya[data-rs],.tyshn,.tyshn *,.ruyasvg .tyaurp,.ruyasvg .tyrun{animation:none!important}.tybirk{opacity:1}.tybir1,.tybir2,.tyflas{display:none}}`;
document.head.appendChild(cs);
})();

/* ================= ADIM 245: GERÇEK SES EFEKTLERİ (ElevenLabs ile üretildi) =================
 Oyunun SFX çağrıları (savaş, divan, demirci, para, kuşatma, düello…) ADIM 67'de kapatılmıştı; burada ses/efekt/*.mp3
 dosyalarıyla yeniden açılır. tik/tok dokunma sesleri olduğu gibi kalır. Ayarlardaki ses kapalıysa (CFG.ses) hiçbiri çalmaz,
 düzey Ayarlar'daki efekt sesiyle (sesVol('vSfx')) çarpılır. Dosya yoksa ya da açılmazsa o efekt sessizce atlanır. */
(function(){
if(typeof window==='undefined'||window.__ef245||!window.SFX)return;window.__ef245=1;
const YOL='ses/efekt/';
const TAB={boru:['boru',.4],davul:['../davul',.45],kilic:['kilic',.38],kilicCek:['kilic_cek',.38],kalkan:['kalkan',.42],hasar:['hasar',.32],coin:['para',.32],can:['can',.32],zafer:['zafer',.45],yenilgi:['yenilgi',.42],cekic:['cekic',.32],sizma:['sizma',.32],sayfa:['sayfa',.28],ok:['ok',.42],at:['at',.38],top:['top',.5],mancinik:['mancinik',.42],koc:['koc',.45],ruzgar:['ruzgar',.22],hata:['hata',.28]};
const kapali=()=>{try{return typeof CFG!=='undefined'&&CFG&&CFG.ses===false;}catch(e){return false;}};
const vol=()=>{try{return window.sesVol?Math.max(0,Math.min(1,window.sesVol('vSfx'))):1;}catch(e){return 1;}};
/* Hız: eskiden her çalışta <audio> kopyalanıyordu; iPhone her kopyada dosyayı baştan açtığı için savaşta kare hızı çöküyordu.
   Şimdi her dosya bir kez çözülür, bellekten çalınır. Çözülemezse (dosyadan açılan sürüm) ses başına tek <audio> kullanılır, kopya yok. */
const havuz={},son={},bozuk={},TMP={},ARA={ok:260,kilic:300,kalkan:260};let ac=null,dosyadan=false,acikSes=0;
function uyan(){try{if(kapali())return;if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C){dosyadan=true;return;}ac=window.__ef245ac||(window.__ef245ac=new C());}if(ac.state!=='running'&&ac.resume){const p=ac.resume();if(p&&p.catch)p.catch(()=>{});}}catch(e){dosyadan=true;}}
['pointerdown','touchend','click'].forEach(o=>document.addEventListener(o,uyan,{passive:true,capture:true}));
function coz(ad){if(TMP[ad]!==undefined)return;TMP[ad]=null;try{fetch(YOL+ad+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>new Promise((t,h)=>{const p=ac.decodeAudioData(b,t,h);if(p&&p.catch)p.catch(h);})).then(b=>{TMP[ad]=b;}).catch(()=>{TMP[ad]=false;});}catch(e){TMP[ad]=false;}}
function dosyaCal(ad,v){let a=havuz[ad];if(!a){a=havuz[ad]=new Audio(YOL+ad+'.mp3');a.preload='auto';a.onerror=()=>{bozuk[ad]=1;};}if(!a.paused&&!a.ended)return;a.volume=v;const p=a.play();if(p&&p.catch)p.catch(()=>{});}
function cal(ad,v){if(kapali()||bozuk[ad])return;const t=Date.now();if(t-(son[ad]||0)<(ARA[ad]||120))return;v=Math.max(0,Math.min(1,v*vol()));if(!v)return;
 try{if(!ac&&!dosyadan)return;if(!dosyadan&&TMP[ad]!==false){coz(ad);const b=TMP[ad];if(!b||ac.state!=='running'||acikSes>=6)return;son[ad]=t;window.__tikCal=1;let s;try{s=ac.createBufferSource();}finally{window.__tikCal=0;}
   const g=ac.createGain();g.gain.value=v;s.buffer=b;s.connect(g);g.connect(ac.destination);acikSes++;s.onended=()=>{acikSes--;try{s.disconnect();g.disconnect();}catch(e){}};s.start();return;}
  if(t-(son._d||0)<350)return;son._d=son[ad]=t;dosyaCal(ad,v);}catch(e){}}
/* savaş sesleri ilk dokunuştan sonra boş anda sırayla hazırlanır */
document.addEventListener('pointerdown',()=>setTimeout(()=>{if(ac)['ok','kilic','kalkan','koc','mancinik','top','hasar','boru','kalabalik_hucum','kalabalik_zafer'].forEach((a,i)=>setTimeout(()=>coz(a),i*150));},400),{once:true,passive:true});
Object.keys(TAB).forEach(k=>{const [ad,v]=TAB[k];SFX[k]=function(g){cal(ad,v*((k==='kilic'&&typeof g==='number')?Math.max(.3,Math.min(1,g)):1));};});
SFX.kalabalik=function(tip){cal(tip==='zafer'?'kalabalik_zafer':'kalabalik_hucum',tip==='zafer'?.38:.42);};
/* görev tamamlandı ezgisi: ses/efekt/gorev.mp3; dosya yoksa kısa bir Web Audio ezgisi çalar */
function ezgi(){if(kapali())return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=window.__ef245ac||(window.__ef245ac=new C());if(c.state==='suspended'&&c.resume)c.resume();
 const v=.16*vol(),t0=c.currentTime+.02;[[392,0,.16],[523,.15,.16],[659,.3,.16],[784,.45,.55]].forEach(([f,d,u])=>{[1,2].forEach((m,j)=>{const o=c.createOscillator(),g=c.createGain();o.type=j?'sine':'triangle';o.frequency.value=f*m;g.gain.setValueAtTime(0,t0+d);g.gain.linearRampToValueAtTime(v/(j+1),t0+d+.02);g.gain.exponentialRampToValueAtTime(.0005,t0+d+u);o.connect(g);g.connect(c.destination);o.start(t0+d);o.stop(t0+d+u+.05);});});}catch(e){}}
function gorevSesi(){if(bozuk.gorev)return ezgi();cal('gorev',.5);}
try{if(typeof gorevBitir==='function'){const _gb=gorevBitir;gorevBitir=function(g){const r=_gb.apply(this,arguments);try{if(g&&g.odul!=null)gorevSesi();}catch(e){}return r;};}}catch(e){}
window.__ef245={cal,TAB,gorevSesi};
})();
