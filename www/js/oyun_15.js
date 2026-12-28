/* ================= ADIM 159s: İKİNCİ EL (KALKAN), SIRT (YAY), DÜELLODA BLOK KIRILMASI VE RAKİP BLOĞU ================= */
const KALKANLAR={
 tahtakal:{ad:'Tahta kalkan',slot:'sol',z:10,b:30,kes:2,del:3,ag:2,f:150},
 derikal:{ad:'Deri kaplı kalkan',slot:'sol',z:15,b:70,kes:3,del:5,ag:2,f:420},
 yuvkal:{ad:'Osmanlı yuvarlak kalkanı',slot:'sol',z:20,b:160,kes:4,del:7,ag:3,f:1100},
 umbokal:{ad:'Demir umbolu kalkan',slot:'sol',z:25,b:300,kes:6,del:9,ag:4,f:2400},
 siperkal:{ad:'Çelik siperli kalkan',slot:'sol',z:30,b:600,kes:8,del:12,ag:5,f:5200,buyuk:1},
 pavez:{ad:'Pavez (büyük kalkan)',slot:'sol',z:36,b:900,kes:9,del:18,ag:8,f:7000,buyuk:1}};
Object.keys(KALKANLAR).forEach(k=>{if(!ZIRHLAR[k])ZIRHLAR[k]=KALKANLAR[k];});
SLOTAD.sol='Kalkan (sol el)';SLOTAD.sirt='Sırt (yay)';
const IKI_EL=['cifte','balta'];const YAYLAR=['yay','arbalet'];
function yayMi(w){return !!(w&&YAYLAR.includes(w.t));}
function kalkan(){const k=S.donanim&&S.donanim.sol;return k&&ZIRHLAR[k]&&ZIRHLAR[k].slot==='sol'?ZIRHLAR[k]:null;}
function kalkanVar(){const w=S.donanim&&S.donanim.silah;return !!kalkan()&&!(w&&IKI_EL.includes(w.t));}
/* bloğun tuttuğu süre oranı (zar değil, duelloGec ile karşılaştırılır): kalkan + güç (dövüş becerisi) − rakibin zorluğu */
/* 162: blok kırılması dengelendi — kusursuz oynayan normal rakibi ~%85, güçlü finalisti ~%60 yener. Üst üste iki kez kırılmaz, bir düelloda en çok 4 kez kırılır */
function blokTutar(d){if(d&&(d.sonKir||(d.blokKir||0)>=4))return 1;const K=kalkanVar()?kalkan():null,dv=(S.beceri&&S.beceri.dovus)||0;let p=(K?0.78+K.z/250:0.68)+Math.min(0.08,dv/1000*0.08)-((d&&d.ek)||0)*0.015-((d&&d.hasar||10)>18?0.03:0);return clamp(p,0.6,0.97);}
/* rakibin senin vuruşunu bloklama şansı: ezici silah (gürz, balta) kalkanı daha kolay deler */
function rakipBlok(d){let p=0.16+((d&&d.ek)||0)*0.03+(d&&d.tip==='arena'?0.04:0);const w=S.donanim&&S.donanim.silah;if(w){try{p-=silahStat(w)[2]/600;}catch(e){}}p-=((S.beceri&&S.beceri.dovus)||0)/5000;return clamp(p,0.04,0.4);}
function silahYerles(w){if(yayMi(w)){if(S.donanim.sirt)S.kiliclar.push(S.donanim.sirt);S.donanim.sirt=w;return 'sirt';}if(S.donanim.silah)S.kiliclar.push(S.donanim.silah);S.donanim.silah=w;if(IKI_EL.includes(w.t)&&kalkan())toast('🛡 Bu silah iki elle tutulur; kalkan düelloda işe yaramaz.');return 'silah';}
/* yay sırtta da sayılır */
yayVar=function(){const w=S.donanim&&S.donanim.silah;return !!(yayMi(w)||yayMi(S.donanim&&S.donanim.sirt)||S.kiliclar.some(yayMi));};
yayGuc=function(){const L=[S.donanim&&S.donanim.silah,S.donanim&&S.donanim.sirt,...S.kiliclar].filter(yayMi);return L.length?Math.max(...L.map(x=>x.q||30)):0;};
/* güç: kalkan da katkı verir */
{const _kg=kisiselGuc;kisiselGuc=function(){return _kg.apply(this,arguments)+(kalkanVar()?Math.round(kalkan().z*1.5):0);};}
/* ikon */
{const _zi=zirhIkon;zirhIkon=function(Z){if(Z&&Z.slot==='sol'){const m=Z.z>=30?'#c8ced6':Z.z>=20?'#9a7a4a':'#8a6a44',k=Z.z>=25?'#e8c25a':'#5a3e1e';return `<svg viewBox="0 0 32 32" width="30" height="30"><circle cx="16" cy="16" r="13" fill="${m}" stroke="${k}" stroke-width="2.4"/><circle cx="16" cy="16" r="4" fill="${k}"/><circle cx="16" cy="16" r="8.5" fill="none" stroke="${k}" stroke-width="1.2" opacity=".7"/></svg>`;}return _zi.apply(this,arguments);};}
/* envanter: yuvalar, giyme, çıkarma */
{const _gb=giyiliBilgi;giyiliBilgi=function(s){if(s==='sirt'){const v=S.donanim.sirt;if(!v)return null;return {ad:silahAd(v),ik:`<span class="eemo">${silahIkon(v.t)}</span>`,kd:v.q>=80?'k4':v.q>=65?'k3':v.q>=50?'k2':v.q>=35?'k1':'k0'};}return _gb.apply(this,arguments);};}
{const _ey=esyalar;esyalar=function(){const L=_ey.apply(this,arguments);L.forEach(e=>{if(e.tur==='silah'&&e.id[0]==='w'){const w=S.kiliclar[+e.id.slice(1)];if(yayMi(w))e.slot='sirt';}});return L;};}
{const _ed=esyaDetay;esyaDetay=function(id){if(id==='s_sirt'){const v=S.donanim.sirt;if(!v)return `<div class="edetay"><b>${SLOTAD.sirt}</b><p class="note">Sırtın boş. Bir yay kuşanırsan buraya geçer; kılıcın elinde kalır, savaşta okçu olarak da dövüşebilirsin.</p></div>`;const st=silahStat(v);return `<div class="edetay"><b>${silahIkon(v.t)} ${silahAd(v)}</b><small>Sırtında · yay gücü ${v.q||30}</small>${['Kesme','Delme','Ezme','Hız','Erişim'].map((a,i)=>statSatir(a,st[i],100)).join('')}<div class="ebt"><button class="mini" data-a="envCikar" data-s="sirt" ${S.aktif?'disabled':''}>Çıkar</button></div></div>`;}
 let h=_ed.apply(this,arguments);if(id==='s_sol'&&kalkan()){const K=kalkan();h=h.replace(/<small>[^<]*<\/small>[\s\S]*?<div class="ebt">/,`<small>Sol elinde · blok süresi %${Math.round(blokTutar({})*100)}</small>${statSatir('Blok gücü',K.z,40)}${statSatir('Oka karşı',K.del,20)}${statSatir('Ağırlık',K.ag,10,'#b3261e')}<p class="note">${IKI_EL.includes((S.donanim.silah||{}).t)?'⚠ Elindeki silah iki elle tutuluyor; kalkan şu an düelloda işe yaramıyor.':'Düelloda çubuk kızardıktan sonra bloklarsan blok kırılır; kalkan ve dövüş becerisi sana daha çok süre verir.'}</p><div class="ebt">`);}
 if(/^w\d+$/.test(id)){const w=S.kiliclar[+id.slice(1)];if(yayMi(w))h=h.replace('⚔ Kuşan','🏹 Sırtına as');}
 return h;};}
{const _eg=envGiy;envGiy=function(id){if(id&&id[0]==='w'){const i=+id.slice(1),w=S.kiliclar[i];if(!w)return null;S.kiliclar.splice(i,1);const yer=silahYerles(w);UI.envSec='s_'+yer;return yer==='sirt'?`${silahAd(w)} sırtına astın; kılıcın elinde kaldı.`:`${silahAd(w)} kuşandın.`;}return _eg.apply(this,arguments);};}
{const _ec=envCikar;envCikar=function(s){if(s==='sirt'){const v=S.donanim.sirt;if(!v)return null;S.kiliclar.push(v);S.donanim.sirt=null;return `${silahAd(v)} çantana koydun.`;}return _ec.apply(this,arguments);};}
{const _kt=krlTik;krlTik=function(a,b){
 if(a==='kusan'){yap(()=>{const i=+b.dataset.i,w=S.kiliclar[i];if(!w)return null;S.kiliclar.splice(i,1);const yer=silahYerles(w);return yer==='sirt'?`${silahAd(w)} sırtına astın.`:`${silahAd(w)} kuşandın.`;});return true;}
 if(a==='silahKusanYeni'&&S.yeniSilah){const w=S.yeniSilah;S.yeniSilah=null;const yer=silahYerles(w);S.son={metin:silahAd(w)+(yer==='sirt'?' sırtına astın.':' kuşandın.'),chg:[]};kaydet();render();return true;}
 return _kt.apply(this,arguments);};}
try{const st=document.createElement('style');st.textContent='.ysilah{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start}.ysilah>.yuva{flex:0 0 auto;min-width:70px}.ysilah>p{flex:1 1 100%}';document.head.appendChild(st);}catch(e){}

/* ================= ADIM 159u: KONUŞMA SAHNESİ — bir konuşma sonucu artık köşede yazı olarak değil, tam ekran sohbet olarak gelir ================= */
(function(){
const LORD_T=['k154','h152','b155','y152','sf143','vs143'];
const ARKA={lord:'divan',banka:'divan',m_hamam:'hamam',han:'meyhane',arka:'meyhane',tuccar:'liman',pazar:'pazar',demirci:'demirhane',arena:'arena',kapi:'kapi',mulk:'koy',atolye:'pazar',m_ibadet:'cami'};
function arka(){if(S.mod==='dunya'||S.aktif)return 'cadir';return ARKA[S.panel]||'eglence';}
function ayir(m){/* "Kişi «konu» konusunu açtı: “söz”" → anlatım + söz */
 m=String(m).replace(/"([^"]{4,})"/g,'“$1”');
 const i=m.indexOf('“');if(i<0){const k=m.match(/^(.{2,80}?(?:anlattı|dedi|sordu|fısıldadı|söyledi|konuşuyor|anlatıyor|söylüyordu|anlatıyordu|diyordu)):\s*(.+)$/);if(k)return {anlat:k[1],soz:k[2]};return {anlat:'',soz:m};}const j=m.lastIndexOf('”');const soz=m.slice(i+1,j>i?j:undefined).trim();let anlat=(m.slice(0,i)+(j>i?m.slice(j+1):'')).replace(/[:\s]+$/,'').trim();return {anlat,soz};}
function konusan(t,anlat){const c=S.sehir;let RA='';try{const R=window.__t152&&window.__t152.rulerOf(c);RA=R?R.ad:CITY_EK[c].lord;}catch(e){}
 if(S.panel==='lord'||LORD_T.includes(t)||(RA&&(anlat||'').indexOf(RA)>=0)){let ad='',kim='';try{const R=window.__t152&&window.__t152.rulerOf(c);ad=R?R.ad:CITY_EK[c].lord;kim=R?(R.unvan||CITY_EK[c].unvan||''):CITY_EK[c].unvan;}catch(e){}return {ad,kim,por:o=>portre(Object.assign({tip:'lord',kul:SEHIR_KULTUR(c),seed:c+'lord'},o))};}
 if(S.panel==='han')return {ad:'Hancı',kim:CITIES[c].ad+' hanı',por:o=>portre(Object.assign({tip:'hanci',kul:SEHIR_KULTUR(c),seed:c+'hanci'},o))};
 const m=(anlat||'').replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü]+/,'').match(/^([A-ZÇĞİÖŞÜ][^«:,.]{1,34}?)(?: «| seni| sana| sordu| anlattı| dedi| fısıldadı| konusunu| söyl| \d|[:;,]|$)/);const ad=m?m[1].trim():'Muhatabın';
 const tip=S.panel==='tuccar'||/tüccar/i.test(ad)?'tuccar':S.panel==='arka'?'haydut':'delikanli';return {ad,kim:'',por:o=>portre(Object.assign({tip,kul:SEHIR_KULTUR(c),seed:'ks'+ad},o))};}
function kart(){const K=S.konusma;if(!K)return '';const k=K.ad?{ad:K.ad,kim:K.kim||'',por:o=>portre(Object.assign({},K.p||{tip:'delikanli',seed:K.ad},o))}:konusan(K.t,K.anlat);let por='';try{por=k.por({ruh:'notr',konusuyor:true,uid:'ks'});}catch(e){}
 const chg=(K.chg||[]).map(([t,iyi])=>`<span class="kschg ${iyi?'iyi':'kotu'}">${esc(String(t))}</span>`).join('');
 return `<div class="duelfs iknafs sohbetfs ksfs tam68">${window.__fon68?window.__fon68.html(K):fsArka(arka())}<div class="boy68">${window.__boy68?window.__boy68.tam(por):por}</div><div class="dust"><div class="dad2">${esc(k.ad)}</div>${k.kim?`<span class="iktur">${esc(k.kim)}</span>`:''}</div><div class="sfic">${window.__fon68?window.__fon68.gecen():''}${K.anlat?`<p class="sfinfo">${esc(K.anlat)}</p>`:''}<p class="soz68">${/^\(/.test(K.soz||'')?esc(K.soz):'“'+esc(K.soz)+'”'}</p>${chg?`<div class="kschgs">${chg}</div>`:''}<button class="go" data-a="krl" data-t="ks159" data-k="tamam">Devam</button></div></div>`;}
window.__ks159={kart};
const _eo=ekranOyun;ekranOyun=function(){const h=_eo.apply(this,arguments);try{if(S.konusma&&!S.savas&&!S.duello)return h+kart();}catch(e){if(window.console)console.error('ks159',e);}return h;};
const _kt=krlTik;krlTik=function(a,b){
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='ks159'){S.konusma=null;kaydet();render();return true;}
 return _kt.apply(this,arguments);};
/* tüm eylemler: sonuç bir konuşmaysa (tırnaklı söz ya da "X anlattı: …") tam ekran konuşma sahnesine çevir */
const KON_RE=/(?:anlattı|dedi|sordu|fısıldadı|söyledi|konuşuyor|anlatıyor|söylüyordu|anlatıyordu|diyordu):\s|[.!]\s*"[^"]{8,}"\s*$|[:,]\s*"[^"]{8,}"|"[^"]{8,}"\s*(?:dedi|diye)/;
const _r=render;render=function(){try{const s=S&&S.son;if(s&&!s._ks&&S.ekran==='oyun'&&typeof s.metin==='string'&&!S.konusma&&!S.savas&&!S.duello&&!S.huzur&&!S.tanis&&!S.sohbet&&!S.hanciKonus&&!S.dugun&&!S.hikayeKart&&!S.parsomen&&!S.ruya&&(/“[^”]{8,}/.test(s.metin)||KON_RE.test(s.metin))){s._ks=1;const p=ayir(s.metin);if(p.soz.length>15&&p.anlat.length<140){S.konusma={t:S.panel||'',anlat:p.anlat,soz:p.soz,chg:s.chg||[]};S.son=null;}}}catch(e){if(window.console)console.error('ks159 r',e);}return _r.apply(this,arguments);};
try{const st=document.createElement('style');st.textContent='.ksfs{z-index:120}.ksfs .sfic{justify-content:center}.kschgs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.kschg{padding:4px 10px;border-radius:999px;background:rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.15);font-size:13px}.kschg.iyi{color:#8fe0a0;border-color:#4a8a5a}.kschg.kotu{color:#f09080;border-color:#8a4a3a}.ksfs .balon p{font-size:15px;line-height:1.45}';document.head.appendChild(st);}catch(e){}
})();

/* ================= ADIM 159y: EV ve ODALAR, ELÇİYLE MEKTUP, GECE BULUŞMASI, GİZLİ İŞLER KALKTI (lordun salonuna taşındı) ================= */
(function(){
const EVS=[{ad:'Küçük ev',oda:3,f:3000},{ad:'Ahşap konak',oda:5,f:9000},{ad:'Taş konak',oda:7,f:22000},{ad:'Köşk',oda:10,f:50000}];
const HAREMLIK_F=12000,CALISMA_F=4000,KIRA_G=4,KIRA_ODA=4;/* 162: kiralık ev — evlenmek ve çocuk için yeter; tadilat için satın alınmalı */
const evAd=e=>e.kira?'Kiralık ev':EVS[e.sv].ad;const TADAD={oda:'yeni oda',buyut:'büyütme',harem:'haremlik',calisma:'çalışma odası'};
const fm=n=>Math.round(n).toLocaleString('tr-TR');
function EV(){return S.ev2||null;}
function odaKap(){const e=EV(),h=window.__a52&&window.__a52.hukum()?20:0;/* sarayda oda derdi yok */if(!e)return h;return Math.max(h,e.oda-2);} /* yatak odası + selamlık dışındaki odalar çocuklara */
function odaDolu(){return (S.cocuklar||[]).length;}
function odaMaks(){const e=EV();return e?(e.kira?e.oda:EVS[e.sv].oda+2):0;}
window.__ev159={EVS,EV,odaKap,odaDolu};
const A9=()=>window.__as9&&window.__as9.A9?window.__as9.A9():null;
function gunOnce(g){const d=S.gun-g;return d<=0?'bugün':d===1?'dün':d+' gün önce';}
/* eski kayıt: evli ama evi yok → eşin şehrinde küçük ev */
function gocEt(){try{if(S&&S.es&&!S.ev2){const k=S.kisiler.find(x=>x.id===S.es);S.ev2={c:(k&&k.sehir)||S.sehir,sv:0,oda:KIRA_ODA,harem:false,kira:true,gecik:0};}}catch(e){}}

/* ---------- EV: mülk ekranında ---------- */
function evHTML(c){const e=EV(),dis=S.aktif?'disabled':'';let h='<div class="sec evsec"><h4>🏠 Evin</h4>';
 if(!e){const L=EVS[0];h+=`<p class="note">Bir evin yok. Evlenmek için bir şehirde evin olmalı; çocuklar için de oda gerekir.</p><div class="chips"><button class="chip" data-a="krl" data-t="ev159" data-k="kira" ${dis||S.para<KIRA_G*7?'disabled':''}>🔑 Ev kirala<small>günlük ${KIRA_G} akçe · ${KIRA_ODA} oda · evlenmeye yeter</small></button><button class="chip" data-a="krl" data-t="ev159" data-k="al" ${dis||S.para<L.f?'disabled':''}>🏠 ${ekTR(esc(CITIES[c].ad),'de')} ${L.ad} al<small>${fm(L.f)} akçe · ${L.oda} oda</small></button></div>`;return h+'</div>';}
 const E=EVS[e.sv];
 if(e.c!==c&&e.kira){h+=`<p class="note">Kiraladığın ev <b>${esc(CITIES[e.c].ad)}</b>'da (günlük ${KIRA_G} akçe). Ailen orada yaşıyor.</p><div class="chips"><button class="chip" data-a="krl" data-t="ev159" data-k="tasin" ${dis||(e.tadilat?'disabled':'')}>🔑 Buraya taşın, burada kirala<small>günlük ${KIRA_G} akçe</small></button></div>`;return h+'</div>';}
 if(e.c!==c){h+=`<p class="note">Evin <b>${esc(CITIES[e.c].ad)}</b>'da: ${E.ad}, ${e.oda} oda${e.harem?' + haremlik':''}. Ailen orada yaşıyor.</p><div class="chips"><button class="chip" data-a="krl" data-t="ev159" data-k="tasin" ${dis||S.para<EVS[e.sv].f*0.6?'disabled':''}>🚚 Buraya taşın<small>eski ev satılır (yarı fiyat) · burada aynı ev ${fm(EVS[e.sv].f*0.6)} akçe fark</small></button></div>`;return h+'</div>';}
 if(e.kira){const gec=e.gecik?` · <b style="color:#f09080">${e.gecik} gündür kira ödenmedi</b>`:'';h+=`<p class="note"><b>Kiralık ev</b> · ${e.oda} oda · günlük ${KIRA_G} akçe kira · çocuk odası ${odaDolu()}/${odaKap()}${gec}</p><p class="note">Kiralık evde tadilat yapılmaz; büyütmek, oda eklemek ve haremlik için evi satın al.</p><div class="chips tilegrid"><button class="chip" data-a="krl" data-t="ev159" data-k="satinal" ${dis||S.para<EVS[0].f?'disabled':''}>🏠 Evi satın al<small>${fm(EVS[0].f)} akçe · kira biter</small></button>${S.es?'':`<button class="chip" data-a="krl" data-t="ev159" data-k="birak" ${dis}>🗝 Kirayı bırak<small>evi boşalt</small></button>`}</div>`;return h+'</div>';}
 const sonraki=EVS[e.sv+1],odaF=1200*(e.sv+1),td=e.tadilat;
 h+=`<p class="note"><b>${E.ad}</b> · ${e.oda} oda${e.harem?' · haremlik':''}${e.calisma?' · çalışma odası':''} · çocuk odası ${odaDolu()}/${odaKap()}</p>`;
 if(td){const top=Math.max(1,td.bit-td.bas),kal=Math.max(0,td.bit-S.gun);h+=`<div class="tadilat">🔨 Tadilat: ${TADAD[td.k]} · ${kal} gün kaldı<span class="bar"><i style="width:${Math.round((1-kal/top)*100)}%"></i></span></div>`;return h+'</div>';}
 h+=`<div class="chips tilegrid">`;
 if(!e.calisma)h+=`<button class="chip" data-a="krl" data-t="ev159" data-k="calisma" ${dis||S.para<CALISMA_F||e.sv<1?'disabled':''}>📜 Çalışma odası<small>${e.sv<1?'Ahşap konak gerek':fm(CALISMA_F)+' akçe · 7 gün'}</small></button>`;
 if(e.oda<odaMaks())h+=`<button class="chip" data-a="krl" data-t="ev159" data-k="oda" ${dis||S.para<odaF?'disabled':''}>🚪 Oda ekle<small>${fm(odaF)} akçe</small></button>`;
 if(sonraki)h+=`<button class="chip" data-a="krl" data-t="ev159" data-k="buyut" ${dis||S.para<sonraki.f?'disabled':''}>🏗 Büyüt → ${sonraki.ad}<small>${fm(sonraki.f)} akçe · ${sonraki.oda} oda</small></button>`;
 if(!e.harem)h+=`<button class="chip" data-a="krl" data-t="ev159" data-k="harem" ${dis||S.para<HAREMLIK_F||e.sv<2||nam()<2?'disabled':''}>🏰 Haremlik kur<small>${e.sv<2?'Taş konak gerek':nam()<2?'nam Saygın gerek':fm(HAREMLIK_F)+' akçe'} · ikinci eş için</small></button>`;
 return h+'</div></div>';}
PANEL_EK.push({k:'mulk',yer:'bas',f:()=>UI.mulkSek==='vakif'?'':evHTML(S.sehir)});
{const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='ev159'){const k=b.dataset.k,c=S.sehir,e=EV(),p=snap();let m=null;
  if(k==='kira'&&!e&&S.para>=KIRA_G*7){S.ev2={c,sv:0,oda:KIRA_ODA,harem:false,kira:true,gecik:0};m=`${ekTR(CITIES[c].ad,'de')} küçük bir ev kiraladın (günlük ${KIRA_G} akçe). Artık bir yuvan var; evlenebilir, aile kurabilirsin. Şehir menüsündeki “Evin” düğmesinden girersin.`;}
  else if(k==='satinal'&&e&&e.kira&&e.c===c&&S.para>=EVS[0].f){S.para-=EVS[0].f;e.kira=false;e.gecik=0;e.sv=0;e.oda=Math.max(e.oda,EVS[0].oda);m=`Ev sahibiyle anlaştın: kiraladığın ev artık senin. Tapusu sandığında.`;itibarEkle(5);}
  else if(k==='birak'&&e&&e.kira&&!S.es){S.ev2=null;m='Kiraladığın evi boşalttın.';}
  else if(e&&e.kira&&['oda','buyut','harem','calisma'].includes(k)){toast('🔑 Kiralık evde tadilat yapılmaz; önce evi satın al.');}
  else if(k==='al'&&!e&&S.para>=EVS[0].f){S.para-=EVS[0].f;S.ev2={c,sv:0,oda:EVS[0].oda,harem:false};m=`${ekTR(CITIES[c].ad,'de')} bir ev aldın. Artık burada yaşıyorsun; evlenebilir, aile kurabilirsin. Şehir menüsündeki “Evin” düğmesinden girersin.`;}
  else if(e&&e.tadilat&&['oda','buyut','harem','calisma'].includes(k)){toast('🔨 Evde zaten tadilat var.');}
  else if(k==='oda'&&e&&e.c===c&&e.oda<odaMaks()){const f=1200*(e.sv+1);if(S.para>=f){S.para-=f;e.tadilat={k:'oda',bit:S.gun+5,bas:S.gun};m=`Ustalar işe koyuldu: yeni oda 5 gün içinde hazır olacak.`;}}
  else if(k==='buyut'&&e&&e.c===c&&EVS[e.sv+1]&&S.para>=EVS[e.sv+1].f){S.para-=EVS[e.sv+1].f;const g=8+e.sv*5;e.tadilat={k:'buyut',bit:S.gun+g,bas:S.gun};m=`Büyük tadilat başladı: ev ${g} gün içinde ${EVS[e.sv+1].ad}na dönüşecek. O zamana kadar eski hâliyle kullanılıyor.`;}
  else if(k==='harem'&&e&&e.c===c&&!e.harem&&e.sv>=2&&nam()>=2&&S.para>=HAREMLIK_F){S.para-=HAREMLIK_F;e.tadilat={k:'harem',bit:S.gun+15,bas:S.gun};m='Haremlik bölümünün inşası başladı; 15 gün sürecek.';}
  else if(k==='calisma'&&e&&e.c===c&&!e.calisma&&e.sv>=1&&S.para>=CALISMA_F){S.para-=CALISMA_F;e.tadilat={k:'calisma',bit:S.gun+7,bas:S.gun};m='Çalışma odası için marangozlar geldi: raflar, yazı masası, sandık… 7 gün sürecek.';}
  else if(k==='tasin'&&e&&e.c!==c&&e.tadilat){toast('🔨 Tadilat bitmeden taşınamazsın.');}
  else if(k==='tasin'&&e&&e.c!==c&&e.kira){const es=S.es&&S.kisiler.find(x=>x.id===S.es);e.c=c;e.gecik=0;if(es)es.sehir=c;m=`Eski evi bırakıp ${ekTR(CITIES[c].ad,'de')} yeni bir ev kiraladın.`;}
  else if(k==='tasin'&&e&&e.c!==c){const f=Math.round(EVS[e.sv].f*0.6);if(S.para>=f){S.para-=f;const es=S.es&&S.kisiler.find(x=>x.id===S.es);e.c=c;if(es)es.sehir=c;m=`Ailenle birlikte ${ekTR(CITIES[c].ad,'ye')} taşındın.`;}}
  if(m){S.son={metin:m,chg:fark(p)};kaydet();}render();return true;}
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='evd159'){const n=+b.dataset.n||1;if(S.aktif||!EV()||EV().c!==S.sehir)return true;isBaslat({tur:'evdinlen',gun:n,sure:1.1*n});return true;}
 return _kt.apply(this,arguments);};}
/* evlenmek için ev şart */
{const _et=evlilikTeklif;evlilikTeklif=function(k){if(!EV()&&!S.es){const m='Evlenmek için önce bir evin olmalı. Bir şehrin Mülkler bölümünden ev al; sonra gel.';if(S.sohbet)S.sohbet.sonuc={m,d:0};S.son={metin:m,chg:[]};return m;}return _et.apply(this,arguments);};}
/* çocuk için boş oda şart */
{const _cg=cocukGun;cocukGun=function(){gocEt();const e=EV();if(S.es&&e&&odaDolu()>=odaKap()){const sahte={ad:'__',cins:'e',dogum:S.gun};S.cocuklar=(S.cocuklar||[]).concat([sahte]);try{return _cg.apply(this,arguments);}finally{S.cocuklar=S.cocuklar.filter(x=>x!==sahte);if(S.gun%90===0&&!S.odaUyari){S.odaUyari=S.gun;toast('🏠 Evde boş oda yok; yeni çocuk için eve oda ekle.');}}}return _cg.apply(this,arguments);};}
/* ikinci eş için haremlik */
if(window.__as9&&window.__as9.islem){const X=window.__as9,_is=X.islem;X.islem=function(d){
  if(d.k==='ac'||d.k==='geri'||d.k==='kapat'){S.aw=null;if(S.panel==='lord')UI.lordSek='kisi';kaydet();render();try{window.scrollTo(0,0);}catch(e){}return;}
  if(d.k==='haremAl'){const e=EV();if(!(window.__a52&&window.__a52.hukum())&&(!e||!e.harem)){toast('🏰 İkinci eş için evinde haremlik olmalı (Mülk → Evin).');return;}}
  const r=_is.apply(this,arguments);
  try{if(d.k==='eylem'&&d.key){const A=A9(),s=A&&A.sv[d.key];if(s)s.sonE={e:d.e,g:S.gun};}}catch(e){}return r;};}
/* gizli işler şehir düğmesi kalksın */
for(let i=SEHIR_EK.length-1;i>=0;i--){try{if(/data-a="as9"/.test(SEHIR_EK[i]('istanbul')||'')||String(SEHIR_EK[i]).indexOf('as9')>=0)SEHIR_EK.splice(i,1);}catch(e){}}

/* ---------- LORDUN SALONU: hanımlar burada, kiminle ne yaptığın belli ---------- */
const EAD={tanis:'selamlaştınız',mektup:'mektup',hediye:'hediye',bulus:'gece buluşması',kes:'ayrıldınız'};
PANEL_EK.push({k:'lord',yer:'son',f:()=>{const A=A9();if(!A||!window.__as9.hedefler)return '';let L=[];try{L=window.__as9.hedefler(S.sehir)||[];if(!window.__y152.hanimAcik(S.sehir))L=L.filter(t=>A.sv[t.key]&&A.sv[t.key].tanis);}catch(e){}if(!L.length)return '';
 return `<div class="chips">${L.map(t=>{const s=A.sv[t.key];const ad=s&&s.tanis?s.ad:'Bir hanım';const dur=!s||!s.tanis?'henüz tanışmadınız':`❤ ${s.gonul}${s.risk?' · risk %'+s.risk:''}${s.sonE?' · son: '+EAD[s.sonE.e]+', '+gunOnce(s.sonE.g):''}`;return `<button class="chip" data-a="as9" data-k="sev" data-key="${t.key}">🌹 ${esc(ad)}<small>${esc(t.kim)} · ${dur}</small></button>`;}).join('')}</div>`;}});
/* evlenilebilir kişilerin düğmesi: adı, gönül, son görüşme */
{const _kh=kisilerHTML;kisilerHTML=function(){let h=_kh.apply(this,arguments);try{h=h.replace(/(<button class="chip" data-a="sohbetAc" data-id="([^"]+)"[^>]*>)([\s\S]*?)<\/button>/g,(m,ac,id,ic)=>{const k=S.kisiler.find(x=>x.id===id);if(!k||!k.tanis)return m;const sm=ic.match(/<small>[\s\S]*<\/small>/);const ek=`❤ ${k.gonul}${k.son!=null&&k.son>0?' · son: '+gunOnce(k.son):''}`;return `${ac}💬 ${esc(k.ad)} · ${esc(k.kim)}<small>${ek}${sm&&/zaten|gerek/.test(sm[0])?' · '+sm[0].replace(/<\/?small>/g,''):''}</small></button>`;});}catch(e){}return h;};}

/* ---------- GECE BULUŞMASI (evlenilebilir kişilerle) ---------- */
{const _ss=sohbetSec;sohbetSec=function(sec){const sh=S.sohbet,k=sh&&S.kisiler.find(x=>x.id===sh.id);
 if(sec==='gece'&&k){if(k.gonul<60||(k.gece||0)>S.gun)return null;k.gece=S.gun+30;const p=snap();const yakalan=Math.random()<(k.tur==='lord'?0.25:0.12)-Math.min(0.08,(S.beceri.izsurme||0)/5000);let m,soz;
  if(yakalan){k.gonul=clamp(k.gonul-4,0,100);itibarEkle(-6);if(k.tur==='lord'){S.lordIliski[k.sehir]=clamp((S.lordIliski[k.sehir]||0)-10,-100,100);}m='Bahçe kapısında bir bekçi sizi gördü; dedikodu yayılacak.';soz='Gitmelisin, çabuk! Biri bizi gördü…';}
  else{k.gonul=clamp(k.gonul+10,0,100);m='Ay ışığında, çeşmenin başında buluştunuz. Kimse görmedi.';soz=rnd(['Seni beklerken her ses ürküttü beni… ama geldin.','Böyle gizli gizli daha ne kadar? Bir gün babamın kapısını çalacak mısın?','Ay bu gece senin için doğmuş gibi.']);}
  kazan('hitabet',3);S.konusma={anlat:m,soz,chg:fark(p).concat([[`💗 Gönül ${yakalan?'−4':'+10'} (${k.gonul}/100)`,!yakalan]]),ad:k.ad,kim:k.kim,p:{tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:yakalan?'kizgin':'mutlu'}};S.sohbet=null;return null;}
 return _ss.apply(this,arguments);};}
{const _sh=sohbetHTML;sohbetHTML=function(){let h=_sh.apply(this,arguments);try{const sh=S.sohbet;if(!sh||sh.tur!=null||sh.sonuc)return h;const k=S.kisiler.find(x=>x.id===sh.id);if(!k||!k.tanis||k.evli||k.cins!=='k'&&S.cins!=='kadin')return h;
  const bek=(k.gece||0)>S.gun,kap=k.gonul<60||bek;const bt=`<button class="chip" data-a="sohbetSec" data-k="gece" ${kap?'disabled':''}>🌙 Gece buluşması<small>${k.gonul<60?'gönül 60 gerek':bek?'yakında tekrar':'gönül +10 · görülürsen dedikodu'}</small></button>`;
  const i=h.lastIndexOf('</div>',h.lastIndexOf('<button class="go"'));if(h.indexOf('class="chips tilegrid"')>=0)h=h.replace(/(<div class="chips tilegrid">[\s\S]*?)(<\/div>)/,'$1'+bt+'$2');}catch(e){}return h;};}

/* ---------- ELÇİYLE MEKTUP ---------- */
function kadinlar(){const L=[];if(!resit())return L;(S.kisiler||[]).forEach(k=>{if(k.tanis&&(k.cins==='k'||S.cins==='kadin'&&k.cins==='e'))L.push({tip:'k',id:k.id,ad:k.ad,kim:k.kim,c:k.sehir,gonul:k.gonul,es:S.es===k.id});});
 const A=A9();if(A&&A.sv)Object.keys(A.sv).forEach(key=>{const s=A.sv[key];if(s&&s.tanis&&!s.kes)L.push({tip:'sv',id:key,ad:s.ad,kim:s.kim||'saray hanımı',c:s.c,gonul:s.gonul,gizli:1});});return L;}
function mesafe(c){if(!c||c===S.sehir)return 1;try{return Math.max(1,yolBilgi(c).g||3);}catch(e){return 4;}}
function ucret(c){return 15+mesafe(c)*6;}
function MK(){S.mek159=S.mek159||[];return S.mek159;}
function mektupHTML(){const L=kadinlar(),M=MK(),dis=S.aktif?'disabled':'';const hed=Object.keys(MALLAR).filter(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);const siir=Object.keys(((S.oz133||{}).bil)||{}).length;
 if(!L.length)return '<p class="note">Henüz mektup yazabileceğin kimseyi tanımıyorsun. Lordun salonunda, handa, tüccarda tanıştıkların burada görünür.</p>';
 return `<p class="note">✉ Elçin mektubu nerede olursa olsun ulaştırır; cevaplar <b>evine</b> gelir, evine gidip okursun.${okunmamis()?` <b>📨 ${okunmamis()} okunmamış</b>`:''}</p>`+L.map(x=>{const yolda=M.find(m=>m.id===x.id);const u=ucret(x.c);
  return `<div class="mkkart"><div class="mkbas"><b>${x.es?'💍 ':x.gizli?'🌹 ':'💬 '}${esc(x.ad)}</b><small>${esc(x.kim)} · ${esc((CITIES[x.c]||{}).ad||'?')} · ❤ ${x.gonul}</small></div>${yolda?`<p class="note">📨 Mektubun yolda · cevap ~${Math.max(0,yolda.g-S.gun)} gün sonra</p>`:`<div class="chips tilegrid"><button class="chip" data-a="krl" data-t="mk159" data-k="selam" data-n="${x.tip}|${x.id}" ${dis||S.para<u?'disabled':''}>✉ Hâl hatır<small>${u} akçe</small></button><button class="chip" data-a="krl" data-t="mk159" data-k="siir" data-n="${x.tip}|${x.id}" ${dis||S.para<u||!siir?'disabled':''}>📜 Şiirli<small>${siir?u+' akçe':'şiir bilmiyorsun'}</small></button><button class="chip" data-a="krl" data-t="mk159" data-k="hediye" data-n="${x.tip}|${x.id}" ${dis||S.para<u||!hed.length?'disabled':''}>🎁 Armağanlı<small>${hed.length?MALLAR[hed[0]].ad:'hediye eşyan yok'}</small></button></div>`}</div>`;}).join('');}
{const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='mk159'){const [tip,id]=String(b.dataset.n).split('|'),k=b.dataset.k;const x=kadinlar().find(z=>z.tip===tip&&z.id===id);if(!x||MK().some(m=>m.id===id))return true;const u=ucret(x.c);if(S.para<u)return true;
  let hed=null;if(k==='hediye'){hed=Object.keys(MALLAR).find(g=>MALLAR[g].kat==='hediye'&&(S.stok[g]||0)>0);if(!hed)return true;S.stok[hed]--;}
  S.para-=u;const g=S.gun+mesafe(x.c)*2+1;MK().push({tip,id,k,hed,g,c:x.c});toast(`✉ Elçin ${x.ad} için yola çıktı; cevap ~${g-S.gun} gün sonra.`);kaydet();render();return true;}
 return _kt.apply(this,arguments);};}
const CEV={selam:['Mektubunu aldım, defalarca okudum. Sen de kendine iyi bak; yollar tehlikeli.','Hâlini hatırını sorman ne güzel. Burada her şey yolunda, ama seni merak ediyorum.','Elçin kapıya gelince kalbim duracak sandım. Yine yaz, olur mu?'],
 siir:['Yazdığın beyitleri yastığımın altına koydum. Kim öğretti sana böyle konuşmayı?','Şiirini annem görmesin diye sakladım… Ama ezberledim bile.'],
 hediye:['Gönderdiğin armağan elime ulaştı. Her baktığımda seni hatırlayacağım.','Böyle güzel bir hediyeyi hak ettim mi bilmem. Teşekkür ederim, çok teşekkür ederim.'],
 soguk:['Mektubunu aldım. Ama böyle sık yazma; dedikodu olur.','Kısa bir not: iyiyim. Şimdilik bu kadar.']};
function mektupGun(){const M=MK();if(!M.length)return;const gel=M.filter(m=>S.gun>=m.g);if(!gel.length)return;S.mek159=M.filter(m=>S.gun<m.g);
 gel.forEach(m=>{let ad='',kim='',p=null,d=0;const sans=0.75+Math.min(0.2,(S.beceri.hitabet||0)/2000);const iyi=Math.random()<sans;d=iyi?{selam:4,siir:8,hediye:9}[m.k]||4:0;
  if(m.tip==='k'){const k=S.kisiler.find(z=>z.id===m.id);if(!k)return;k.gonul=clamp(k.gonul+d,0,100);ad=k.ad;kim=k.kim;p={tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:iyi?'mutlu':'notr'};}
  else{const A=A9(),s=A&&A.sv[m.id];if(!s)return;s.gonul=clamp((s.gonul||0)+d,0,100);s.risk=clamp((s.risk||0)+3,0,100);s.sonE={e:'mektup',g:S.gun};ad=s.ad;kim=s.kim||'saray hanımı';p={tip:'kiz',seed:'sv'+m.id,ruh:iyi?'mutlu':'notr'};}
  gelenEkle({tip:m.tip,id:m.id,ad,kim,c:m.c,metin:rnd(iyi?CEV[m.k]:CEV.soguk),d,p,cevapGerek:false,tur:'cevap'});});}
function GL(){S.gelen=S.gelen||[];return S.gelen;}
function gelenEkle(o){o.no=(S.gelenNo=(S.gelenNo||0)+1);o.gun=S.gun;o.okundu=false;GL().push(o);if(GL().length>40)S.gelen=GL().slice(-40);S.mekHaber=S.gun;}
function okunmamis(){return GL().filter(x=>!x.okundu).length;}
function kisiBul(tip,id){if(tip==='k')return S.kisiler.find(z=>z.id===id);const A=A9();return A&&A.sv[id];}
const OZLEM=['Uzun zamandır haber alamadım senden. Yollar seni unutturdu mu bana?','Bu sabah pencereden yolu izledim; belki bir atlı gelir diye. Gelmedi.','Annem soruyor, kimden mektup bekliyorsun diye. Ne diyeyim?','Rüyamda seni gördüm; bir pazar yerinde, kalabalığın içinde. Bir satır da olsa yaz.'];
const SITEM=['Mektubuma bir aydır cevap yok. Demek ki benim için bir satır bile yazmaya değmez.','Elçin başkalarına gidip geliyormuş, duydum. Bana gelen yol kapanmış galiba.','Kırgınım. Yazmayacaksan söyle, ben de beklemeyi bırakayım.'];
function mektupGun2(){/* kendiliğinden gelen mektuplar, cevapsız kalanlar, sitem */
 const L=kadinlar();L.forEach(x=>{if(x.gonul<50||x.es)return;if(GL().some(g=>g.id===x.id&&g.cevapGerek&&!g.cevaplandi))return;if(Math.random()<1/35){const k=kisiBul(x.tip,x.id);gelenEkle({tip:x.tip,id:x.id,ad:x.ad,kim:x.kim,c:x.c,metin:rnd(OZLEM),d:2,p:x.tip==='k'&&k?{tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:'notr'}:{tip:'kiz',seed:'sv'+x.id},cevapGerek:true,tur:'ozlem'});}});
 GL().forEach(g=>{if(g.cevapGerek&&!g.cevaplandi&&!g.cezali&&S.gun-g.gun>=30){g.cezali=true;const k=kisiBul(g.tip,g.id);if(!k)return;const yuksek=(k.gonul||0)>=60;k.gonul=clamp((k.gonul||0)-8,0,100);if(yuksek&&g.tur!=='sitem')gelenEkle({tip:g.tip,id:g.id,ad:g.ad,kim:g.kim,c:g.c,metin:rnd(SITEM),d:0,p:g.p,cevapGerek:true,tur:'sitem'});}});
 const e=EV(),n=okunmamis();if(n&&e&&S.sehir!==e.c&&(S.gun%5===0||S.mekHaber===S.gun))toast(`📨 ${ekTR(CITIES[e.c].ad,'de')}ki evinde ${n} okunmamış mektup var.`);}
window.__gl159={GL,okunmamis,gelenEkle};
{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'){gocEt();kiraGun();mektupGun();mektupGun2();tadilatGun();}}catch(e){if(window.console)console.error('mk159',e);}return r;};}
{const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&!S.konusma&&S.mekKuyruk&&S.mekKuyruk.length&&!S.savas&&!S.duello&&!S.sohbet&&!S.tanis&&!S.huzur&&!S.dugun&&!S.aktif)S.konusma=S.mekKuyruk.shift();}catch(e){}return _r.apply(this,arguments);};}
function kiraGun(){const e=EV();if(!e||!e.kira)return;if(S.para>=KIRA_G){S.para-=KIRA_G;e.gecik=0;S.kiraTop=(S.kiraTop||0)+KIRA_G;return;}
 e.gecik=(e.gecik||0)+1;if(e.gecik===3)toast('🔑 Ev sahibi kirayı soruyor; kesen boş.');
 if(e.gecik>=10){if(S.es){const es=S.kisiler.find(x=>x.id===S.es);if(es)es.gonul=clamp(es.gonul-15,0,100);e.gecik=0;const t='🔑 Ev sahibi kapıya dayandı, komşular duydu; eşin utandı (gönül −15). Kira borcu silindi ama adın çıktı.';itibarEkle(-10);gunlukYaz(t);toast(t);}else{S.ev2=null;const t='🔑 Kirayı ödeyemedin; ev sahibi seni evden çıkardı.';gunlukYaz(t);toast(t);}}}
function tadilatGun(){const e=EV();if(!e||!e.tadilat||S.gun<e.tadilat.bit)return;const k=e.tadilat.k;e.tadilat=null;let m='';
 if(k==='oda'){e.oda++;m=`Yeni oda hazır: evin artık ${e.oda} oda.`;}else if(k==='buyut'){e.sv++;e.oda=Math.max(e.oda,EVS[e.sv].oda);itibarEkle(10*e.sv);m=`Tadilat bitti! Evin artık bir ${EVS[e.sv].ad} (${e.oda} oda).`;}else if(k==='harem'){e.harem=true;m='Haremlik bölümü tamamlandı; ikinci bir eş alabilirsin.';}else if(k==='calisma'){e.calisma=true;m='Çalışma odan hazır: yazı masası, raflar, kilitli sandık.';}
 gunlukYaz('🏠 '+m);toast('🏠 '+m);}
{const _b=bitir;bitir=function(){const a=S.aktif;if(a&&a.tur==='evdinlen'){S.aktif=null;enerjiYenile(100);S.can=Math.min(100,(S.can??100)+20*a.gun);let m=`${a.gun} gün evinde kaldın; sobanın başında dinlendin.`;const es=S.es&&S.kisiler.find(x=>x.id===S.es);if(es){es.gonul=clamp(es.gonul+2*a.gun,0,100);m+=` ${es.ad} seni evde gördüğüne sevindi.`;}if(S.asker&&S.asker.moral!=null)S.asker.moral=clamp(S.asker.moral+2*a.gun,0,100);{const rm=uykuSonu('Kendi yatağında');if(rm)m+=' '+rm;}S.son={metin:m,chg:fark(a.prev)};kaydet();render();return;}return _b.apply(this,arguments);};}
/* evin (şehirdeki) ekranı: ev, dinlenme, gelen mektuplar, çalışma odası */
function gelenHTML(){const G=GL().slice().reverse().sort((a,b)=>((a.okundu?1:0)+(a.cevapGerek&&!a.cevaplandi?0:1))-((b.okundu?1:0)+(b.cevapGerek&&!b.cevaplandi?0:1)));if(!G.length)return '<p class="note">📭 Gelen mektup yok.</p>';
 return G.slice(0,4).map(g=>{const u=ucret(g.c);const bek=g.cevapGerek&&!g.cevaplandi;return `<div class="mkkart ${g.okundu?'':'yeni'}"><div class="mkbas"><b>${g.okundu?'📄':'📨'} ${esc(g.ad)}${g.tur==='sitem'?' · <span style="color:#f09080">sitem</span>':''}</b><small>${esc(g.kim)} · ${esc((CITIES[g.c]||{}).ad||'')} · ${gunOnce(g.gun)}${bek?` · cevap bekliyor (${Math.max(0,30-(S.gun-g.gun))} gün)`:g.cevaplandi?' · cevaplandı':''}</small></div><div class="chips tilegrid">${g.okundu?'':`<button class="chip" data-a="krl" data-t="gl159" data-k="oku" data-n="${g.no}">📖 Oku</button>`}${bek?`<button class="chip" data-a="krl" data-t="gl159" data-k="cevap" data-n="${g.no}" ${S.para<u||!g.okundu?'disabled':''}>✉ Cevap yaz<small>${g.okundu?u+' akçe':'önce oku'}</small></button>`:''}</div></div>`;}).join('');}
function paraHTML(){let h='';try{const B=typeof BK==='function'?BK():null;const mev=B&&B.mev?Object.keys(B.mev).filter(c=>B.mev[c]&&B.mev[c].t).map(c=>`${CITIES[c].ad}: ${fm(B.mev[c].t)} akçe`):[];h+=`<p class="note">💰 Kesende ${fm(S.para)} akçe${mev.length?' · sarraflarda: '+mev.join(', '):''}</p>`;}catch(e){}
 try{const B=BK();const borc=Object.keys(B.borc||{}).length;if(B.bank)h+=`<p class="note">🏦 Sarraf dükkânların: ${Object.keys(B.bank).map(c=>CITIES[c].ad).join(', ')||'yok'}</p>`;}catch(e){}try{if(typeof gelirGiderHTML==='function')h+=gelirGiderHTML();}catch(e){}return h;}
function tapuHTML(){const e=EV();const L=[];if(e&&!e.kira)L.push(`🏠 ${EVS[e.sv].ad} · ${CITIES[e.c].ad}`);if(e&&e.kira)L.push(`🔑 Kiralık ev · ${CITIES[e.c].ad} (tapusu ev sahibinde)`);try{(S.emlak||[]).forEach(x=>{const T=(typeof EMLAK_TUR!=='undefined'&&EMLAK_TUR[x.tur])||{};L.push(`${T.i||'🏡'} ${esc(T.ad||x.tur||'mülk')} (sv ${x.lvl||1}) · ${esc((CITIES[x.sehir]||{}).ad||'')}`);});}catch(x){}try{Object.keys(S.mulk||{}).forEach(c=>L.push(`🏰 ${CITIES[c].ad} (şehir)`));}catch(x){}
 return L.length?L.map(x=>`<p class="note">📜 ${x}</p>`).join(''):'<p class="note">Tapun yok.</p>';}
PANEL_YAP.evim=()=>{const e=EV();if(!e)return '<p class="note">Bir evin yok. Mülk bölümünden ev alabilirsin.</p>';if(e.c!==S.sehir)return evHTML(S.sehir);const sek=UI.evSek||null;const dis=S.aktif?'disabled':'';
 const geri=`<div class="lordalt"><button class="chip" data-a="krl" data-t="evs159" data-k="${sek==='gelen'&&e.calisma?'calisma':''}">←</button><b>${{gelen:'📨 Gelen mektuplar',calisma:'📜 Çalışma odası'}[sek]||''}</b></div>`;
 if(sek==='gelen')return geri+gelenHTML();
 const geri2=`<div class="lordalt"><button class="chip" data-a="krl" data-t="evs159" data-k="calisma">←</button><b>${{elci:'✉ Elçi işleri',para:'💰 Para işleri',tapu:'📜 Tapular'}[sek]||''}</b></div>`;
 if(e.calisma){if(sek==='elci')return geri2+mektupHTML();if(sek==='para')return geri2+paraHTML();if(sek==='tapu')return geri2+tapuHTML();
 if(sek==='calisma'){const n=okunmamis(),bk=GL().filter(g=>g.cevapGerek&&!g.cevaplandi).length;return geri+`<p class="note">Yazı masası, mühür, divit ve kilitli sandık. Elçilerin buraya gelir.</p><div class="chips tilegrid k2"><button class="chip" data-a="krl" data-t="evs159" data-k="gelen">📨 Gelen mektuplar<small>${n?n+' okunmamış':bk?bk+' cevap bekliyor':'kutu boş'}</small></button><button class="chip" data-a="krl" data-t="evs159" data-k="elci">✉ Elçi işleri<small>mektup yolla</small></button><button class="chip" data-a="krl" data-t="evs159" data-k="para">💰 Para işleri<small>kese, sarraflar</small></button><button class="chip" data-a="krl" data-t="evs159" data-k="tapu">📜 Tapular<small>ev ve mülkler</small></button><button class="chip" data-a="krl" data-t="ans159" data-k="ac">📖 Kütüphane<small>ansiklopedi, rehber</small></button></div>`;}}
 let h=evHTML(S.sehir);if(S.es){try{h+=`<div class="sec">${aileHTML()}</div>`;}catch(x){}}
 const n=okunmamis();
 h+=`<div class="chips tilegrid"><button class="chip" data-a="krl" data-t="evd159" data-n="1" ${dis}>🛏 Evde dinlen<small>1 gün · can, enerji</small></button><button class="chip" data-a="krl" data-t="evd159" data-n="3" ${dis}>🏠 Evde vakit geçir<small>3 gün${S.es?' · eşin sevinir':''}</small></button><button class="chip" data-a="krl" data-t="evs159" data-k="gelen">📨 Mektuplar<small>${n?n+' okunmamış':'gelen kutusu'}</small></button>${e.calisma?`<button class="chip" data-a="krl" data-t="evs159" data-k="calisma">📜 Çalışma odası<small>elçi, para, tapular</small></button>`:''}</div>`;return h;};
{const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='evs159'){UI.evSek=d.k||null;render();try{window.scrollTo(0,0);}catch(e){}return true;}
 if(a==='krl'&&d&&d.t==='gl159'){const g=GL().find(x=>x.no===+d.n);if(!g)return true;const k=kisiBul(g.tip,g.id);
  if(d.k==='oku'&&!g.okundu){g.okundu=true;if(k&&g.d)k.gonul=clamp((k.gonul||0)+g.d,0,100);S.konusma={anlat:`${g.tur==='sitem'?'💢 Sitem mektubu':'📨 Mektup'} · ${g.ad} (${(CITIES[g.c]||{}).ad||''})`,soz:g.metin,chg:g.d?[[`💗 Gönül +${g.d}`,true]]:[],ad:g.ad,kim:g.kim,p:g.p||{tip:'kiz',seed:'m'+g.id}};}
  if(d.k==='cevap'&&g.okundu&&g.cevapGerek&&!g.cevaplandi){const u=ucret(g.c);if(S.para<u)return true;S.para-=u;g.cevaplandi=true;if(k)k.gonul=clamp((k.gonul||0)+(g.tur==='sitem'?6:3),0,100);if(!MK().some(m=>m.id===g.id))MK().push({tip:g.tip,id:g.id,k:'selam',g:S.gun+mesafe(g.c)*2+1,c:g.c});toast(`✉ Cevabın ${g.ad} için yola çıktı.`);}
  kaydet();render();return true;}
 return _kt.apply(this,arguments);};}
{const _pi=PANEL_ON;PANEL_ON.push(k=>{if(k!=='evim')UI.evSek=null;});}
window.__mk159={kadinlar,mektupHTML,evHTML,gocEt};window.__gl159.gelenHTML=gelenHTML;
try{const st=document.createElement('style');st.textContent='.mkkart{margin:6px 0;padding:7px 9px;border-radius:12px;background:rgba(0,0,0,.25);border:1px solid rgba(201,162,74,.3)}.mkbas b{display:block;font-size:15px}.mkbas small{font-size:11px;opacity:.8}.mkkart .chips{margin:5px 0 0!important}.mkkart .chip{min-height:52px!important}.evsec .chips{margin-top:4px}.tadilat{margin:6px 0;padding:7px 10px;border-radius:10px;background:rgba(200,140,40,.15);border:1px dashed #c9a24a;font-size:13px}.tadilat .bar{display:block;height:7px;margin-top:5px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden}.tadilat .bar i{display:block;height:100%;background:#c9a24a}.mkkart.yeni{border-color:#e8c25a;box-shadow:0 0 0 1px #e8c25a55}body #app .win .lordalt2 .chip small,body #app .win .lordalt2 .chip small[data-uzun]{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}body #app .mkkart .chip small,body #app .evsec .chip small,body #app .mkkart small[data-uzun],body #app .evsec small[data-uzun]{display:block!important;font-size:11px!important;opacity:.85}';document.head.appendChild(st);}catch(e){}
})();
/* şehir haritasında "Evin" düğmesi (evin bu şehirdeyse) */
(function(){try{
 if(!BINALAR.find(b=>b.k==='evim'))BINALAR.push({k:'evim',ad:'Evin',i:'🏠',sahne:'harem'});
 SEHIR_EK.push(c=>{const e=S.ev2;if(!e||e.c!==c)return '';const E=window.__ev159.EVS[e.sv];return `<button class="tile" data-b="evim" ${S.aktif?'disabled':''}><span class="ti">🏠</span><b>Evin</b><small>${e.tadilat?'🔨 tadilat':(window.__gl159&&window.__gl159.okunmamis()?'📨 '+window.__gl159.okunmamis()+' mektup':(e.kira?'Kiralık · ':E.ad+' · ')+e.oda+' oda')}</small></button>`;});


}catch(e){if(window.console)console.error('evim',e);}})();
/* ---- 159ev: ev içi sahneleri (oda, çalışma odası), ansiklopedi evde ---- */
(function(){
const kitap=(x,y,n)=>Array.from({length:n},(_,i)=>{const w=4+(i*7)%4,h=14+(i*5)%6,c=['#7a2a20','#2f4a6a','#5a6a2a','#8a6a2a','#4a2a5a','#2a5a4a'][i%6];return `<rect x='${x+i*6.2}' y='${y-h}' width='${w}' height='${h}' fill='${c}' stroke='#1a0e08' stroke-width='.4'/><rect x='${x+i*6.2}' y='${y-h+3}' width='${w}' height='1' fill='#d4a84b' opacity='.7'/>`;}).join('');
const duvar=(id)=>`<defs><linearGradient id='${id}w' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#5a3a22'/><stop offset='1' stop-color='#2e1b10'/></linearGradient><linearGradient id='${id}g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#14203a'/><stop offset='1' stop-color='#2c3c5c'/></linearGradient><radialGradient id='${id}l'><stop offset='0' stop-color='#ffcf7a' stop-opacity='.55'/><stop offset='1' stop-color='#ffcf7a' stop-opacity='0'/></radialGradient><pattern id='${id}h' width='10' height='10' patternUnits='userSpaceOnUse'><rect width='10' height='10' fill='#7a1f1a'/><path d='M5 1L9 5L5 9L1 5z' fill='#c9a24a' opacity='.55'/><circle cx='5' cy='5' r='1.2' fill='#1f3a5a'/></pattern></defs><rect width='320' height='140' fill='url(#${id}w)'/>${Array.from({length:17},(_,i)=>`<rect x='${i*20}' y='78' width='19' height='34' fill='#3a2312' stroke='#1e1009' stroke-width='.8'/><rect x='${i*20+4}' y='83' width='11' height='24' fill='none' stroke='#5e3c20' stroke-width='.7'/>`).join('')}<rect y='76' width='320' height='3' fill='#7a5230'/><rect y='112' width='320' height='28' fill='#2a170c'/>${Array.from({length:9},(_,i)=>`<path d='M${i*40} 112L${i*40-30} 140' stroke='#1a0d06' stroke-width='.8'/>`).join('')}`;
const pencere=(id,x)=>`<path d='M${x} 72V30Q${x+28} 6 ${x+56} 30V72z' fill='url(#${id}g)' stroke='#7a5230' stroke-width='3'/><circle cx='${x+40}' cy='30' r='6' fill='#f4ecd0'/>${Array.from({length:6},(_,i)=>`<path d='M${x+8*i+4} 72V22' stroke='#3a2312' stroke-width='1.3'/>`).join('')}${Array.from({length:5},(_,i)=>`<path d='M${x} ${36+i*8}H${x+56}' stroke='#3a2312' stroke-width='1.3'/>`).join('')}<rect x='${x-4}' y='72' width='64' height='4' fill='#7a5230'/>`;
SAHNE2.ev=()=>{const id='evo';return duvar(id)+pencere(id,26)+
 /* kandil */`<path d='M150 0V20' stroke='#c9a24a' stroke-width='.8'/><path d='M142 20h16l-3 8h-10z' fill='#c9a24a'/><circle cx='150' cy='30' r='26' fill='url(#${id}l)'/>`+
 /* yüklük nişi */`<path d='M110 72V40Q126 28 142 40V72z' fill='#24150b' stroke='#7a5230' stroke-width='2'/><path d='M118 72q0-9 6-11q6 2 6 11z' fill='#2f6a6a'/><path d='M131 72q0-6 4-8q4 2 4 8z' fill='#b0602a'/><rect x='112' y='56' width='28' height='1.6' fill='#7a5230'/><circle cx='122' cy='52' r='3.5' fill='#d8c8a0'/><rect x='130' y='47' width='6' height='9' fill='#8a3a2a'/>`+
 /* ocak */`<path d='M236 112V66L250 30H276L290 66V112z' fill='#cdb894' stroke='#8a7454' stroke-width='1.5'/><path d='M248 112V82Q263 70 278 82V112z' fill='#1a0c06'/><circle cx='263' cy='100' r='22' fill='url(#${id}l)'/><path d='M252 112Q256 96 262 102Q264 90 270 100Q274 94 276 112z' fill='#ff9a2a'/><path d='M257 112Q261 102 264 106Q267 98 271 112z' fill='#ffd76a'/><rect x='232' y='64' width='62' height='4' fill='#8a7454'/><rect x='252' y='22' width='22' height='9' fill='#a8936e'/>`+
 /* sedir */`<rect x='0' y='96' width='214' height='16' fill='#6a1a16'/><rect x='0' y='94' width='214' height='4' fill='#c9a24a' opacity='.7'/>${Array.from({length:6},(_,i)=>`<rect x='${6+i*34}' y='80' width='28' height='16' rx='5' fill='${i%2?'#8a2a20':'#2f4a6a'}' stroke='#c9a24a' stroke-width='.6'/><path d='M${12+i*34} 88h16' stroke='#c9a24a' stroke-width='.6' opacity='.7'/>`).join('')}`+
 /* halı + sini */`<path d='M40 140L66 116H234L270 140z' fill='url(#${id}h)' stroke='#c9a24a' stroke-width='1'/><ellipse cx='160' cy='126' rx='22' ry='5' fill='#b8862a' stroke='#6a4a1a'/><path d='M150 124q2-6 5 0M163 124q2-5 4 0' fill='#e8e0d0'/><rect x='170' y='118' width='3' height='6' fill='#e8e0d0'/>`+
 `<rect width='320' height='140' fill='#ffb060' opacity='.06'/>`;};
SAHNE2.evcal=()=>{const id='evc';return duvar(id)+pencere(id,238)+
 /* kitaplık */`<rect x='14' y='14' width='86' height='98' fill='#2a170c' stroke='#7a5230' stroke-width='2.5'/>${[38,62,86,108].map(y=>`<rect x='16' y='${y}' width='82' height='2.5' fill='#7a5230'/>`).join('')}${kitap(19,38,12)}${kitap(19,62,9)}<path d='M76 62q4-10 14-8l-2 8z' fill='#d8c8a0'/>${kitap(19,86,7)}<path d='M66 86h26v-6h-26z' fill='#c9b28a'/><path d='M66 80q13-4 26 0' stroke='#8a6a3a' fill='none'/>${kitap(19,108,11)}`+
 /* duvarda harita */`<rect x='122' y='18' width='84' height='52' fill='#d8c39a' stroke='#6a4a1a' stroke-width='2'/><path d='M130 40q10-14 24-6t22 0q10-6 22 4q-6 14-20 10t-20 6q-14 2-28-14z' fill='#a8b48a' opacity='.8'/><path d='M140 54q14-4 30 2' stroke='#4a6a8a' fill='none' stroke-width='1.2'/><circle cx='160' cy='40' r='2' fill='#8a1a1a'/><circle cx='186' cy='34' r='2' fill='#8a1a1a'/><path d='M160 40L186 34' stroke='#8a1a1a' stroke-dasharray='2 2' stroke-width='.8'/>`+
 /* yazı masası */`<circle cx='164' cy='96' r='36' fill='url(#${id}l)'/><rect x='112' y='98' width='108' height='7' fill='#5a3418' stroke='#2a170c'/><rect x='118' y='105' width='6' height='22' fill='#4a2a14'/><rect x='208' y='105' width='6' height='22' fill='#4a2a14'/><path d='M130 98l4-6h40l4 6z' fill='#efe2c0'/><path d='M138 95h28M138 93.5h22' stroke='#6a5030' stroke-width='.5'/><rect x='186' y='90' width='7' height='8' fill='#1a1a2a'/><path d='M190 90L198 74' stroke='#e8e0d0' stroke-width='1'/><rect x='200' y='86' width='5' height='12' fill='#efe2c0'/><path d='M202.5 86q-3-5 0-9q3 4 0 9z' fill='#ffcf5a'/><circle cx='126' cy='95' r='3.5' fill='#8a1a1a'/><rect x='142' y='92' width='10' height='3' fill='#c9a24a'/>`+
 /* sandık + minder */`<rect x='252' y='96' width='54' height='22' fill='#5a2e14' stroke='#c9a24a' stroke-width='1.2'/><path d='M252 96q27-12 54 0' fill='#6a3a1a' stroke='#c9a24a' stroke-width='1.2'/><rect x='275' y='100' width='8' height='8' fill='#c9a24a'/><path d='M262 96V118M296 96V118' stroke='#c9a24a' stroke-width='1'/><ellipse cx='164' cy='130' rx='24' ry='6' fill='#7a1f1a' stroke='#c9a24a' stroke-width='.8'/>`+
 `<rect width='320' height='140' fill='#ffb060' opacity='.05'/>`;};
try{ANIM_OV.ev=`<i class="ov mum" style="left:46.8%;top:19%"></i><i class="ov mum" style="left:80.5%;top:73%;animation-delay:-.3s"></i><i class="ov mum" style="left:83.5%;top:76%;animation-delay:-.8s"></i>${Array.from({length:4},(_,i)=>`<i class="ov toz" style="left:${30+i*12}%;animation-delay:-${i*1.7}s"></i>`).join('')}`;
 ANIM_OV.evcal=`<i class="ov mum" style="left:63.2%;top:54%"></i>${Array.from({length:4},(_,i)=>`<i class="ov toz" style="left:${40+i*12}%;animation-delay:-${i*1.7}s"></i>`).join('')}`;}catch(e){}
const B=BINALAR.find(b=>b.k==='evim');if(B){delete B.sahne;Object.defineProperty(B,'sahne',{get(){return UI&&UI.evSek&&UI.evSek!=='gelen'?'evcal':(UI&&UI.evSek==='gelen'&&S.ev2&&S.ev2.calisma?'evcal':'ev');},configurable:true});}
/* ansiklopedi: Defter'den kaldırıldı, evin çalışma odasında (kütüphane). Ev yoksa Defter'de kalır. */
const evdeAns=()=>S.ev2&&S.ev2.calisma;
const _df=defterHTML;defterHTML=function(){let h=_df.apply(this,arguments);if(evdeAns())h=h.replace(/<button class="chip" data-a="sekme" data-v="ansik">[^<]*<\/button>/,'<p class="note">📖 Ansiklopedi artık evinin çalışma odasında.</p>');return h;};
const _an=ansikHTML;ansikHTML=function(){let h=_an.apply(this,arguments);if(UI.sekme==='ansik'&&UI.ansikEv)h=h.replace('<h3>❖ Ansiklopedi</h3>',`<h3 class="sabit"><button class="geri" data-a="krl" data-t="ans159">←</button>❖ Ansiklopedi · Kütüphanen</h3>`);return h;};
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='ans159'){if(d.k==='ac'){UI.ansikEv=true;UI.sekme='ansik';}else{UI.ansikEv=false;UI.sekme='harita';S.panel='evim';UI.evSek='calisma';}render();try{window.scrollTo(0,0);}catch(e){}return true;}return _kt.apply(this,arguments);};
})();

/* 160: Defter + Harem (evlilik) + Ansiklopedi yalnızca evde; alt menüden kalktı. Çocuk için evde vakit geçirmek şart. */
(function(){
const EVSEK=['defter','harem','ansik'];
const evdeMi=()=>!!(S&&S.ev2&&S.ev2.c===S.sehir&&S.mod!=='dunya'&&S.ekran==='oyun');
window.__evdeMi=evdeMi;
/* alt menü: Defter ve Harem düğmeleri yok */
const _eo=ekranOyun;ekranOyun=function(){let h=_eo.apply(this,arguments);try{if(typeof h==='string')h=h.replace(/<button class="(on)?" data-a="sekme" data-v="(defter|harem)">[\s\S]*?<\/button>/g,'');}catch(e){}return h;};
/* bu ekranlara yalnızca evden girilir */
const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&EVSEK.includes(UI.sekme)&&!evdeMi()){UI.sekme='harita';UI.evGeri=false;if(!S.__evUyari||S.__evUyari!==S.gun){S.__evUyari=S.gun;toast(S.ev2?`📜 Defterin, ailen ve kitapların ${ekTR(CITIES[S.ev2.c].ad,'de')}ki evinde.`:'📜 Defterin, ailen ve kitapların için önce bir evin olmalı (Mülk).');}}}catch(e){}
 const r=_r.apply(this,arguments);
 try{if(EVSEK.includes(UI.sekme)&&evdeMi()){const h3=document.querySelector('#app .win h3');if(h3&&!h3.querySelector('.geri')){h3.classList.add('sabit');h3.insertAdjacentHTML('afterbegin','<button class="geri" data-a="krl" data-t="evg160" aria-label="Eve dön">←</button>');}document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v==='harita'));}}catch(e){}
 return r;};
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d){
 if(d.t==='evg160'){const s=UI.sekme;UI.sekme='harita';S.panel='evim';UI.evSek=(s==='ansik'&&S.ev2&&S.ev2.calisma)?'calisma':null;UI.haremSek=null;render();try{window.scrollTo(0,0);}catch(e){}return true;}
 if(d.t==='evt160'){if(!evdeMi())return true;UI.sekme=d.k;if(d.k==='harem')UI.haremSek=null;render();try{window.scrollTo(0,0);}catch(e){}return true;}}
 return _kt.apply(this,arguments);};
/* harem ekranı evin içinde: ev sahnesi, mektup/evin karoları yok (evde zaten var) */
const _an=ansikHTML;ansikHTML=function(){let h=_an.apply(this,arguments);if(UI.sekme==='harem'){try{h=h.replace(/<button class="chip" data-a="krl" data-t="hrm159" data-k="(mektup|ev)">[\s\S]*?<\/button>/g,'');h=h.replace('<h3>❖ Harem</h3>'+scene('eglence'),'<h3>❖ Aile · Harem</h3>'+scene('ev'));h=h.replace('<div class="chips tilegrid"></div>','');}catch(e){}}return h;};
/* ansiklopedi: Defter evde olduğu için oradaki düğme kalabilir; kütüphaneden de açılır */
/* evin ana ekranı: Defter ve Aile düğmeleri; boş menüler gizli */
const _py=PANEL_YAP.evim;PANEL_YAP.evim=function(){let h=_py.apply(this,arguments);const e=S.ev2;if(!e||e.c!==S.sehir||UI.evSek)return h;
 try{const n=window.__gl159?window.__gl159.okunmamis():0,G=window.__gl159?window.__gl159.GL():[];
  if(!G.length)h=h.replace(/<button class="chip" data-a="krl" data-t="evs159" data-k="gelen">[\s\S]*?<\/button>/,'');
  let hr=0;try{hr=window.__as9.A9().hr.length;}catch(x){}const C=(S.cocuklar||[]).length;
  if(S.es)h=h.replace(/<div class="sec"><h4>👨‍👩‍👧 Aile<\/h4>[\s\S]*?<\/div>(?=<div class="chips tilegrid">)/,'');
  const ek=`<button class="chip" data-a="krl" data-t="evt160" data-k="defter">📜 Defter<small>hedefler, kayıtlar, gelir-gider</small></button>`+`<button class="chip" data-a="krl" data-t="evt160" data-k="harem">💍 Aile<small>${S.es?'eşin':'evlen, yuva kur'}${C?' · '+C+' çocuk':''}${hr>1?' · '+hr+' hanım':''}</small></button>`;
  const i=h.lastIndexOf('</div>');h=h.slice(0,i)+ek+h.slice(i);
  if(S.es)h=h.replace('3 gün · eşin sevinir','3 gün · eşinle (çocuk için)');}catch(x){}
 return h;};
/* çalışma odası: boş alt menüler gizli */
PANEL_EK.push({k:'evim',yer:'donustur',f:(k,h)=>{if(UI.evSek!=='calisma')return h;try{const G=window.__gl159.GL();if(!G.length)h=h.replace(/<button class="chip" data-a="krl" data-t="evs159" data-k="gelen">[\s\S]*?<\/button>/,'');if(!window.__mk159.kadinlar().length&&!(S.mek159||[]).length)h=h.replace(/<button class="chip" data-a="krl" data-t="evs159" data-k="elci">[\s\S]*?<\/button>/,'');}catch(x){}return h;}});
/* evde vakit geçirmek = eşinle birlik; çocuk ancak bundan sonraki 30 gün içinde olabilir */
const _b=bitir;bitir=function(){const a=S.aktif;const ev=a&&a.tur==='evdinlen';const r=_b.apply(this,arguments);if(ev&&S.es){S.evBirlik=S.gun;}return r;};
})();
/* hedef şeridi: evde değilsen dokununca hedefin ipucunu söyler */
(function(){const _h=hedefSeritHTML;hedefSeritHTML=function(){let h=_h.apply(this,arguments);try{if(h&&!window.__evdeMi())h=h.replace('data-a="sekme" data-v="defter"','data-a="krl" data-t="hdf160"');}catch(e){}return h;};
 const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='hdf160'){try{const H=aktifHedef();toast(H?`${H.i} ${H.m}${H.ip?' — '+H.ip:''}`:'Hedefin yok.');}catch(e){}return true;}return _kt.apply(this,arguments);};})();
/* 160d: evi olmayan için handaki kiralık oda = geçici ev (yalnız Defter ve kitaplar; evlilik/aile yok) */
(function(){
const hanOdaMi=()=>!!(S&&(!S.ev2||S.ev2.__gecici)&&UI.hanOda&&S.mod!=='dunya'&&S.ekran==='oyun');
const _ev=window.__evdeMi;window.__evdeMi=()=>_ev()||hanOdaMi();
/* render bekçisini genişlet: handaki odadan defter/ansik açık, harem kapalı */
const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&(UI.sekme==='defter'||UI.sekme==='ansik')&&hanOdaMi()){/* izinli */const sv=UI.sekme;const sv2=S.ev2;S.ev2={c:S.sehir,__gecici:1};try{return _r.apply(this,arguments);}finally{if(S.ev2&&S.ev2.__gecici)S.ev2=sv2;}}
 if(UI.hanOda&&!['defter','ansik'].includes(UI.sekme))UI.hanOda=false;}catch(e){}return _r.apply(this,arguments);};
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d){
 if(d.t==='hno160'){if(S.ev2)return true;UI.hanOda=true;UI.sekme=d.k==='ansik'?'ansik':'defter';UI.ansikEv=false;render();try{window.scrollTo(0,0);}catch(e){}return true;}
 if(d.t==='evg160'&&UI.hanOda){UI.hanOda=false;UI.sekme='harita';S.panel='han';UI.hanSek=null;render();try{window.scrollTo(0,0);}catch(e){}return true;}}
 return _kt.apply(this,arguments);};
/* 160e: han odası kiralanır (günlük 2 akçe). Kiralamadan gece kalınmaz. Odada: elçi işleri; evin yoksa mektup kutun ve Defter. */
const KIRA=[[1,2],[7,12],[30,45]];
const odaVar=()=>!!(S.kira&&S.kira.c===S.sehir&&S.gun<S.kira.bit);window.__hanOdaVar=odaVar;
function odaHTML(){const geri='<div class="chips"><button class="chip" data-a="krl" data-t="han159" data-k="geri">← Hana dön</button></div>';
 if(!odaVar())return geri+`<div class="tx"><p>Hancı anahtarı sallıyor: "Temiz döşek, bir mangal, kapıda sürgü. Günü iki akçe."</p></div><div class="chips tilegrid">${KIRA.map(([g,f])=>`<button class="chip" data-a="krl" data-t="kira160" data-n="${g}" ${S.para<f?'disabled':''}>🗝 ${g} gün<small>${f} akçe</small></button>`).join('')}</div>`;
 const kal=S.kira.bit-S.gun,G=window.__gl159?window.__gl159.GL():[],n=window.__gl159?window.__gl159.okunmamis():0,sek=UI.hanOdaSek||null;
 const geri2='<div class="lordalt"><button class="chip" data-a="krl" data-t="hos160" data-k="">←</button><b>'+({elci:'✉ Elçi işleri',gelen:'📨 Mektupların'}[sek]||'')+'</b></div>';
 if(sek==='elci')return geri2+(window.__mk159?window.__mk159.mektupHTML():'');
 if(sek==='gelen'&&!S.ev2)return geri2+window.__gl159.gelenHTML();
 const T=[];const kad=window.__mk159?window.__mk159.kadinlar().length:0;
 if(kad||(S.mek159||[]).length)T.push(`<button class="chip" data-a="krl" data-t="hos160" data-k="elci">✉ Elçi işleri<small>mektup yolla</small></button>`);
 if(!S.ev2&&G.length)T.push(`<button class="chip" data-a="krl" data-t="hos160" data-k="gelen">📨 Mektupların<small>${n?n+' okunmamış':'okundu'}</small></button>`);
 if(!S.ev2)T.push(`<button class="chip" data-a="krl" data-t="hno160">📜 Defter<small>hedefler, kayıtlar</small></button>`);
 T.push(`<button class="chip" data-a="krl" data-t="kira160" data-n="7" ${S.para<12?'disabled':''}>🗝 Kirayı uzat<small>7 gün · 12 akçe</small></button>`);
 return geri+`<p class="note">🗝 Handaki odan · ${kal} gün kaldı${S.ev2?'':' · evin olmadığı için mektupların buraya gelir'}</p><div class="chips tilegrid">${T.join('')}</div>`;}
const _hh=hanHTML;hanHTML=function(){if(UI.hanSek==='oda')return odaHTML();let h=_hh.apply(this,arguments);try{if(!UI.hanSek&&h.indexOf('class="chips hanhub"')>=0){const n=!S.ev2&&window.__gl159?window.__gl159.okunmamis():0;
 const b=odaVar()?`<button class="chip" data-a="krl" data-t="han159" data-k="oda">🗝 Odan<small>${S.kira.bit-S.gun} gün${n?' · 📨 '+n:''}</small></button>`:`<button class="chip" data-a="krl" data-t="han159" data-k="oda">🗝 Oda kirala<small>günü 2 akçe</small></button>`;
 h=h.replace(/(<div class="chips hanhub">[\s\S]*?)(<button class="chip" data-a="krl" data-t="han159" data-k="inz">)/,'$1'+b+'$2');
 if(!odaVar())h=h.replace(/<button class="chip" data-a="dinlen"([^>]*)>([\s\S]*?)<small>[\s\S]*?<\/small><\/button>/,'<button class="chip" data-a="dinlen"$1>$2<small>önce oda kirala</small></button>');}}catch(e){}return h;};
{const _kt2=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='dinlen'&&S.panel==='han'&&!odaVar()&&!S.aktif){toast('🗝 Oda kiralamadan handa gece kalamazsın.');UI.hanSek='oda';render();return true;}
 if(a==='krl'&&d){
  if(d.t==='kira160'){const g=+d.n,f=(KIRA.find(x=>x[0]===g)||[g,g*2])[1];if(S.para<f)return true;const p=snap();S.para-=f;const bas=odaVar()?S.kira.bit:S.gun;S.kira={c:S.sehir,bit:bas+g,uy:0};UI.hanSek='oda';S.son={metin:`🗝 Handa ${g} günlüğüne oda tuttun.`,chg:fark(p)};kaydet();render();return true;}
  if(d.t==='hos160'){UI.hanOdaSek=d.k||null;render();try{window.scrollTo(0,0);}catch(e){}return true;}
  if(d.t==='hno160'&&!odaVar())return true;
  if(d.t==='evg160'&&UI.hanOda){UI.hanOda=false;UI.sekme='harita';S.panel='han';UI.hanSek='oda';render();try{window.scrollTo(0,0);}catch(e){}return true;}
  if(d.t==='han159')UI.hanOdaSek=null;}
 return _kt2.apply(this,arguments);};}
{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'){if(S.kira&&S.gun>=S.kira.bit&&!S.kira.uy){S.kira.uy=1;toast('🗝 Han odanın kirası bitti.');}
 const n=window.__gl159?window.__gl159.okunmamis():0;if(!S.ev2&&n&&(S.gun%5===0))toast(`📨 ${n} mektubun var; handa bir oda tutarsan okursun.`);}}catch(e){}return r;};}
/* handaki odada defterin başlığı */
const _df=defterHTML;defterHTML=function(){let h=_df.apply(this,arguments);if(hanOdaMi())h=h.replace('<h3>❖ Defter</h3>','<h3>❖ Defter · Handaki odan</h3><p class="note">🛏 Kiralık odadasın. Burada evlenilmez, aile kurulmaz; bunun için Mülk\'ten bir ev al.</p>');return h;};
})();

/* 161: evde yaşam (kendi odan, elçi kabulü, eşinle vakit/gece), eşle cilveli sohbet, sonuç ekranı (alttaki yazı kalktı), bahis sonucu */
(function(){
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const es=()=>S.es?S.kisiler.find(x=>x.id===S.es):null;
const EVL=()=>S.evl=S.evl||{cd:{}};
const bek=(n,c)=>Math.max(0,((EVL().cd[n]??-99)+c)-S.gun);
const esP=k=>({tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:'mutlu'});
function esKonus(k,anlat,soz,d){const p=snap();k.gonul=clamp((k.gonul||0)+d,0,100);S.konusma={anlat,soz,chg:fark(p).concat([[`💗 Gönül ${d>=0?'+':''}${d} (${k.gonul}/100)`,d>=0]]),ad:k.ad,kim:'Eşin',p:esP(k)};S.son=null;}
/* ---- eşle sohbet: tarih anlatmaz; cilveli, sevgi dolu ---- */
const SOZ={yuk:['Yine mi yollara düşeceksin? Kalbimi de heybene koy bari, yanında taşı.','Bugün aynaya üç kere baktım; sen geleceksin diye. Fark ettin mi bari?','Gözlerin yorgun ama bana bakınca gülüyor. Bu bana yeter.','Sen yokken ev büyür, ben küçülürüm. Gelince her şey yerine oturuyor.','Kahveni pişirdim; şekerini ben koydum. Senin tadını benden iyi kim bilir?','Biri seni sorsa “benim” derim, başka bir şey demem.','Şu kaşını kaldırışın yok mu… Yine bir şey saklıyorsun benden, söyle bakalım.'],
 orta:['Bugün bahçedeki gül açtı. İlk sana göstermek istedim.','Yine mi işler? Biraz da bana anlat; bütün gün aklından ne geçti?','Saçlarımı başka türlü ördüm; görmeyecek misin yoksa?','Akşam erken gel, olur mu? Sana sürprizim var… ama şimdi sorma.','Pazarda biri sana benzeyen birini gördüm, kalbim yerinden oynadı. Sen olmadığını anlayınca kızdım kendime.'],
 dus:['Hatırladın demek beni. Geç kaldın ama… yine de iyi ki geldin.','Konuşmak mı istiyorsun? Önce gönlümü al, sonra konuşuruz.','Günlerdir yüzünü görmedim. Bu ev bir handan farksız oldu.']};
const ANL={yuk:['{ad} yanına sokuldu; gözlerinde muzip bir parıltı vardı.','{ad} omzuna yaslandı, parmaklarıyla kaftanının düğmesiyle oynadı.','{ad} gülümseyip başörtüsünün ucunu dudaklarına götürdü.'],orta:['{ad} işini bırakıp karşına oturdu.','{ad} seni görünce yüzü aydınlandı.'],dus:['{ad} kollarını kavuşturmuş, seni süzüyor.','{ad} biraz kırgın ama yine de yanına oturdu.']};
const sev=k=>k.gonul>=70?'yuk':k.gonul>=40?'orta':'dus';
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='zs158'&&d.k==='esg'){const k=es();if(!k||S.aktif||k.son===S.gun)return true;k.son=S.gun;const s=sev(k);kazan('hitabet',2);esKonus(k,rnd(ANL[s]).replace('{ad}',k.ad),rnd(SOZ[s]),s==='dus'?3:s==='orta'?4:5);kaydet();render();return true;}
 if(a==='krl'&&d&&d.t==='es161'){const k=es();if(!k||S.aktif||!(window.__evdeMi&&window.__evdeMi()))return true;
  if(d.k==='vakit'&&!bek('vakit',2)){isBaslat({tur:'esvakit',gun:1,sure:1.2});return true;}
  if(d.k==='gece'&&!bek('gece',3)){isBaslat({tur:'esgece',gun:1,sure:1.2});return true;}
  return true;}
 return _kt.apply(this,arguments);};
const VAKIT=[['Bütün günü {ad} ile geçirdin: bahçede yürüdünüz, şerbet içtiniz, akşam mangalın başında güldünüz.','Böyle bir gün daha olsun diye dua edeceğim. Söz ver, yine kalacaksın.'],['{ad} ile çarşıya indiniz; ona bir kumaş seçtin, o sana bir gül iliştirdi.','Herkes bize baktı, gördün mü? Kıskandılar. Hakları da var.'],['Kayığa binip kıyıda gezdiniz; {ad} suya elini daldırıp sana serpti.','Islandın mı? Oh olsun! Bu da beni bir ay yalnız bırakmanın cezası.']];
const GECE=[['Mumlar söndü; gece ikinizindi. Sabah {ad} başını omzuna yaslamış uyuyordu.','Gitme bu sabah… Biraz daha kal. Dünya bekleyebilir.'],['Pencereden ay vuruyordu; {ad} sana eski bir türkü mırıldandı, sonra sessizlik.','Senin kalbinin sesini dinleyerek uyudum. En güzel ninni buymuş.'],['Gece boyu fısıldaştınız; gün ağarırken {ad} gülerek yorganı başına çekti.','Bu gece kimseye anlatmayacağım. Sadece bizim olsun.']];
const _b=bitir;bitir=function(){const a=S.aktif;if(a&&(a.tur==='esvakit'||a.tur==='esgece')){S.aktif=null;const k=es();if(k){
  if(a.tur==='esvakit'){EVL().cd.vakit=S.gun;enerjiYenile(30);const v=rnd(VAKIT);esKonus(k,v[0].replace('{ad}',k.ad),v[1],8);}
  else{EVL().cd.gece=S.gun;S.evBirlik=S.gun;enerjiYenile(60);S.can=Math.min(100,(S.can??100)+15);const v=rnd(GECE);esKonus(k,v[0].replace('{ad}',k.ad),v[1],6);S.konusma.chg.push(['👶 Çocuk için bereketli bir gece',true]);}}
  kaydet();render();return;}
 return _b.apply(this,arguments);};
/* Aile ekranına iki yeni düğme */
const _ah=aileHTML;aileHTML=function(){let h=_ah.apply(this,arguments);const k=es();if(!k||!(window.__evdeMi&&window.__evdeMi())||UI.sekme!=='harem')return h;const dis=S.aktif?'disabled':'';
 const bv=bek('vakit',2),bg=bek('gece',3);
 const ek=`<button class="chip" data-a="krl" data-t="es161" data-k="vakit" ${dis||bv?'disabled':''}>🌹 Onunla vakit geçir<small>${bv?bv+' gün sonra':'1 gün · gönül +8'}</small></button><button class="chip" data-a="krl" data-t="es161" data-k="gece" ${dis||bg?'disabled':''}>🌙 Bir gece beraber uyu<small>${bg?bg+' gün sonra':'1 gün · çocuk için'}</small></button>`;
 const i=h.indexOf('data-k="esh"');if(i<0)return h;const j=h.lastIndexOf('<button',i);return h.slice(0,j)+ek+h.slice(j);};
/* ---- evin ana ekranı: Kendi odan · Elçi kabulü · Aile · Defter · Çalışma odası ---- */
const _py=PANEL_YAP.evim;PANEL_YAP.evim=function(){const e=S.ev2;if(!e||e.c!==S.sehir)return _py.apply(this,arguments);const sek=UI.evSek||null,dis=S.aktif?'disabled':'';
 const GL=window.__gl159,n=GL?GL.okunmamis():0,bekl=GL?GL.GL().filter(g=>g.cevapGerek&&!g.cevaplandi).length:0;
 const geri=(k,t)=>`<div class="lordalt"><button class="chip" data-a="krl" data-t="evs159" data-k="${k}">←</button><b>${t}</b></div>`;
 if(sek==='oda'){const K=(S.kitaplar||[]).filter(x=>!(S.okunan||[]).includes(x));
  return geri('','🛋 Kendi odan')+`<p class="note">Sedirin, kandilin, sandığın. Kapıyı kapatınca dünya dışarıda kalıyor.</p><div class="chips tilegrid"><button class="chip" data-a="krl" data-t="evd159" data-n="1" ${dis}>🛏 Dinlen<small>1 gün · can, enerji</small></button><button class="chip" data-a="krl" data-t="evd159" data-n="3" ${dis}>🏠 Evde vakit geçir<small>3 gün${S.es?' · eşinle':''}</small></button>${K.slice(0,4).map(x=>`<button class="chip" data-a="kitapOku" data-k="${x}" ${dis}>📖 ${esc(KITAPLAR[x].ad)}<small>${KITAPLAR[x].gun} günde okunur</small></button>`).join('')}</div>${K.length?'':'<p class="note">📚 Okunacak kitabın yok; sahaftan alabilirsin.</p>'}`;}
 if(sek==='kabul'){const G=GL?GL.GL():[];return geri('','🕊 Elçi kabulü')+(G.length?GL.gelenHTML():'<p class="note">📭 Kapında bekleyen elçi yok.</p>')+`<div class="chips tilegrid"><button class="chip" data-a="krl" data-t="evs159" data-k="yolla">🕊 Ulak gönder<small>lordlara ve tanıdıklara</small></button></div>`;}
 if(sek==='yolla')return geri('kabul','✉ Elçi yolla')+(window.__mk159?window.__mk159.mektupHTML():'');
 if(sek)return _py.apply(this,arguments);
 let h=window.__mk159.evHTML(S.sehir);let hr=0;try{hr=window.__as9.A9().hr.length;}catch(x){}const C=(S.cocuklar||[]).length;
 h+=`<div class="chips tilegrid"><button class="chip" data-a="krl" data-t="evs159" data-k="oda">🛋 Kendi odan<small>dinlen, vakit geçir, oku</small></button><button class="chip" data-a="krl" data-t="evs159" data-k="kabul">🕊 Elçi kabulü<small>${n?'📨 '+n+' yeni mektup':bekl?bekl+' cevap bekliyor':'mektuplar, elçiler'}</small></button><button class="chip" data-a="krl" data-t="evt160" data-k="harem">💍 Aile<small>${S.es?'eşin':'evlen, yuva kur'}${C?' · '+C+' çocuk':''}</small></button><button class="chip" data-a="krl" data-t="evt160" data-k="defter">📜 Defter<small>hedefler, gelir-gider</small></button>${e.calisma?`<button class="chip" data-a="krl" data-t="evs159" data-k="calisma">🗄 Çalışma odası<small>para, tapular, kütüphane</small></button>`:''}</div>`;
 return h;};
/* çalışma odasında mektup/elçi düğmeleri yok (Elçi kabulü'nde) */
PANEL_EK.push({k:'evim',yer:'donustur',f:(k,h)=>{if(UI.evSek!=='calisma')return h;return h.replace(/<button class="chip" data-a="krl" data-t="evs159" data-k="(gelen|elci)">[\s\S]*?<\/button>/g,'').replace('Elçilerin buraya gelir.','Hesaplar, tapular ve kitaplar burada.');}});
/* sahne: kabul/yolla → çalışma sahnesi; oda → ev */
try{const B=BINALAR.find(b=>b.k==='evim');Object.defineProperty(B,'sahne',{get(){const s=UI&&UI.evSek;return ['calisma','para','tapu','elci','gelen','kabul','yolla'].includes(s)?'evcal':'ev';},configurable:true});}catch(e){}
/* ---- yasak dövüş bahsi: kazanç/kayıp açıkça ve sonuç ekranında ---- */
try{const _dk=duelloKapat;duelloKapat=function(){const d=S.duello;let st=0;try{const y=S.yeralti||{};if(d&&d.trn&&d.tip==='sokak'&&d.bitti&&y.trn113&&y.trn113.bahis)st=y.trn113.bahis;}catch(e){}
 const r=_dk.apply(this,arguments);
 try{if(st&&S.son){const fin=d.zafer&&d.rd>=2;S.son.chg=S.son.chg||[];
  if(fin){const m=(S.son.metin.match(/Bahisçi (\d+) akçe saydı/)||[])[1];if(m){S.son.metin=S.son.metin.replace(/ 🎲 Bahisçi \d+ akçe saydı\./,` 🎲 Bahsin tuttu! ${st} akçe yatırmıştın, bahisçi ${m} akçe saydı (net +${m-st}).`);S.son.chg.push([`🎲 Bahis +${m}`,true]);}}
  else if(!d.zafer){S.son.metin=S.son.metin.replace(/ 🎲 Yatırdığın \d+ akçe bahisçiye kaldı\./,` 🎲 Bahsi kaybettin: yatırdığın ${st} akçe bahisçide kaldı.`);S.son.chg.push([`🎲 Bahis −${st}`,false]);}
  else S.son.metin+=` 🎲 Bahsin (${st} akçe) finale kadar sürüyor.`;if(window.__sonkart&&S.panel!=='pazar')window.__sonkart.goster(S.son);}}catch(e){}return r;};}catch(e){}
/* ---- sonuç ekranı: alttaki yüzen yazı yerine ortada kart ---- */
const css=(document.createElement?document.createElement('style'):{});css.textContent=`#sonbar{display:none!important}
#sonkart{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;background:rgba(6,4,2,.62);padding:18px;opacity:0;transition:opacity .2s}
#sonkart.on{opacity:1}
#sonkart .k{width:100%;max-width:380px;max-height:80vh;overflow:auto;background:linear-gradient(180deg,#3a2a18,#1c120a);border:1.5px solid #c9a24a;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.7);padding:14px 16px 12px;color:#f3e6c8;text-align:center}
#sonkart .bs{font-family:inherit;letter-spacing:.12em;font-size:13px;color:#e8c25a;text-transform:uppercase;margin-bottom:6px}
#sonkart .ik{font-size:34px;line-height:1;margin:2px 0 8px}
#sonkart .t{font-size:15px;line-height:1.45;text-align:left}
#sonkart .t p{margin:0 0 6px}
#sonkart .c{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:10px 0 4px}
#sonkart .c span{font-size:13px;padding:2px 10px;border-radius:12px;border:1px solid #6a5434;background:rgba(0,0,0,.25)}
#sonkart .c .up{color:#7fd18a;border-color:#3f7a4a}#sonkart .c .dn{color:#ff9d8e;border-color:#8a3a30}
#sonkart button{margin-top:10px;width:100%;padding:11px;border-radius:12px;border:0;background:#e8c25a;color:#2a1a08;font-weight:700;font-size:17px;font-family:inherit}`;if(document.head)document.head.appendChild(css);
let gos=null,ilk=true;const escH=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function kapat(){const b=document.getElementById('sonkart');if(b)b.remove();}
function goster(m){kapat();const txt=String(m.metin||'').trim();if(!txt)return;
 const ik=(txt.match(/^(\p{Extended_Pictographic}️?)/u)||[])[1]||'✦';const govde=txt.replace(/^(\p{Extended_Pictographic}️?)\s*/u,'');
 const par=govde.split(/\s+(?=\p{Extended_Pictographic})/u).map(p=>`<p>${escH(p)}</p>`).join('');
 const b=document.createElement('div');b.id='sonkart';b.innerHTML=`<div class="k"><div class="bs">❖ Sonuç</div><div class="ik">${ik}</div><div class="t">${par}</div>${(m.chg&&m.chg.length)?`<div class="c">${m.chg.map(([t,u])=>`<span class="${u?'up':'dn'}">${escH(t)}</span>`).join('')}</div>`:''}<button type="button">Tamam</button></div>`;
 b.querySelector('button').addEventListener('click',e=>{e.stopPropagation();kapat();});b.addEventListener('click',e=>{if(e.target===b)kapat();});
 document.body.appendChild(b);requestAnimationFrame(()=>b.classList.add('on'));}
const _r=render;render=function(){try{if(window.__sonSus&&S&&S.son&&S.son.metin===window.__sonSus)S.son=null;}catch(e){}const r=_r.apply(this,arguments);try{if(S&&S.konusma)kapat();if(ilk&&S&&S.ekran==='oyun'){ilk=false;gos=S.son;}if(S&&S.ekran==='oyun'&&!S.konusma&&S.son&&S.son!==gos){gos=S.son;
  const _t=String(S.son.metin||'').replace(/<[^>]+>/g,'').trim();
  const _onem=/evlen|düğün|öldü|ölüm|vefat|savaş|kuşatma|yenil|zafer|şampiyon|turnuvayı kazan|ihanet|yakalan|zindan|esir|yaralan|intikam|doğdu|bebek|terfi|vasal|fetih|ele geçir|ferman|sürgün|idam|kral|taht|miras|yemin|söylüyordu|anlattı|haber|duydun|dedikodu|fısıld|rivayet|konuşuyor|diyorlar|söylüyor|anlatıyor/i.test(_t);
  if(S.panel==='pazar'||(_t.length<=160&&!_onem)){toast(_t.length>130?_t.slice(0,128)+'…':_t);}else goster(S.son);}
 else if(!S||S.ekran!=='oyun')kapat();}catch(e){}return r;};
window.__sonkart={goster,kapat};
})();
/* 161c: ansiklopedi tek ekran — konu düğmeleri; uzun listeler kutucuk, dokununca ayrıntı */
(function(){
const IK=[[/Ekonomi/,'💰'],[/Şehir/,'🏙'],[/Mallar/,'📦'],[/Zırh/,'🛡'],[/Tarih \(/,'📜'],[/Tarihî/,'👑'],[/Dönemin/,'⭐'],[/Asker/,'⚔'],[/Lord/,'🏰'],[/Nam/,'🎖'],[/Medeniyet/,'🌍']];
const temiz=t=>t.replace(/^[\p{Extended_Pictographic}️\s]+/u,'').trim();
function bol(html){const d=document.createElement('div');d.innerHTML=html;const win=d.querySelector('.win');if(!win)return null;const h3=win.querySelector('h3');
 const kaynak=[...win.querySelectorAll('.sec')];const S_=[];let cur=null;
 kaynak.forEach(sec=>[...sec.children].forEach(el=>{if(el.tagName==='H4'){cur={bas:el.textContent.trim(),els:[]};S_.push(cur);}else if(cur)cur.els.push(el);}));
 return {h3:h3?h3.outerHTML:'<h3>❖ Ansiklopedi</h3>',S:S_};}
function ogeler(sec){const L=[];const pB=sec.els.filter(el=>el.tagName==='P'&&el.firstElementChild&&el.firstElementChild.tagName==='B');const pBok=pB.length>=6;sec.els.forEach(el=>{
 if(pBok&&pB.includes(el)){L.push({ad:el.firstElementChild.textContent.trim().slice(0,28),alt:'',det:el.outerHTML});return;}
 if(el.tagName==='DETAILS'){const s=el.querySelector('summary');const k=el.cloneNode(true);k.querySelector('summary').remove();L.push({ad:s?s.textContent.trim():'?',alt:'',det:k.innerHTML});}
 else if(el.tagName==='TABLE'&&el.style.display==='none'){}
 else if(el.tagName!=='TABLE'&&el.children.length>=8&&[...el.children].every(x=>x.tagName===el.children[0].tagName&&x.tagName!=='P')){[...el.children].forEach(x=>{const b=x.querySelector('b,strong');const ad=(b?b.textContent:x.textContent).trim().slice(0,28);L.push({ad,alt:'',det:x.outerHTML});});}
 else if(el.tagName==='TABLE'){const rows=[...el.querySelectorAll('tr')];const th=rows[0]&&rows[0].querySelector('th')?[...rows[0].children].map(x=>x.textContent.trim()):null;
  rows.slice(th?1:0).forEach(r=>{const c=[...r.children];if(!c.length)return;const ad=c[0].childNodes[0]?c[0].childNodes[0].textContent.trim():c[0].textContent.trim();
   L.push({ad,alt:c[1]?c[1].textContent.trim().slice(0,22):'',det:'<p class="note"><b>'+c[0].innerHTML+'</b></p>'+c.slice(1).map((x,i)=>`<p class="note">${th&&th[i+1]?'<b>'+th[i+1]+':</b> ':''}${x.innerHTML}</p>`).join('')});});}
 else L.push({duz:el.outerHTML});});return L;}
const _an=ansikHTML;ansikHTML=function(){const h=_an.apply(this,arguments);if(UI.sekme!=='ansik')return h;try{const B=bol(h);if(!B||!B.S.length)return h;
 const i=UI.ansSek;let o=`<div class="win ans161">${B.h3}`;
 if(i==null||!B.S[i]){o+=`<p class="note" style="margin:8px 10px">Ne öğrenmek istersin?</p><div class="chips tilegrid">${B.S.map((s,k)=>{const ik=(IK.find(([r])=>r.test(s.bas))||[0,'📖'])[1];return `<button class="chip" data-a="krl" data-t="an161" data-k="sek" data-n="${k}"><span class="ti">${ik}</span><b>${temiz(s.bas).replace(/\s*\(.*\)$/,'')}</b></button>`;}).join('')}</div>`;return o+'</div>';}
 const s=B.S[i],L=ogeler(s),duz=L.filter(x=>x.duz),og=L.filter(x=>!x.duz);
 o+=`<div class="lordalt"><button class="chip" data-a="krl" data-t="an161" data-k="sek" data-n="">←</button><b>${temiz(s.bas)}</b></div>`;
 if(og.length<=4){o+=`<div class="sec">${s.els.map(e=>e.outerHTML).join('')}</div>`;return o+'</div>';}
 const j=UI.ansDet;if(j!=null&&og[j]){o=o.replace(/<div class="lordalt">[\s\S]*<\/div>$/,'')+`<div class="lordalt"><button class="chip" data-a="krl" data-t="an161" data-k="det" data-n="${j}">←</button><b>${og[j].ad}</b></div><div class="sec ansdet">${og[j].det}</div>`;return o+'</div>';}
 if(duz.length)o+=`<div class="sec">${duz.map(x=>x.duz).join('')}</div>`;
 let idx=og.map((x,k)=>k);if(og.length>40){idx.sort((p,q)=>og[p].ad.localeCompare(og[q].ad,'tr'));const yar=Math.ceil(idx.length/2),G=[idx.slice(0,yar),idx.slice(yar)],g=UI.ansGrp?1:0;const har=L=>og[L[0]].ad[0]+'–'+og[L[L.length-1]].ad[0];
  o+=`<div class="chips tilegrid k2 ansgrp">${G.map((L,n)=>`<button class="chip ${n===g?'on':''}" data-a="krl" data-t="an161" data-k="grp" data-n="${n}">${har(L)}<small>${L.length} kayıt</small></button>`).join('')}</div>`;idx=G[g];}
 o+=`<div class="ansgrid ${idx.length>45?'g4':''}">${idx.map(k=>[og[k],k]).map(([x,k])=>`<button class="chip" data-a="krl" data-t="an161" data-k="det" data-n="${k}">${x.ad}${x.alt?`<small>${x.alt}</small>`:''}</button>`).join('')}</div>`;
 return o+'</div>';}catch(e){return h;}};
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='an161'){if(d.k==='grp'){UI.ansGrp=+d.n;render();return true;}if(d.k==='sek'){UI.ansGrp=0;UI.ansSek=d.n===''?null:+d.n;UI.ansDet=null;}else UI.ansDet=(UI.ansDet===+d.n)?null:+d.n;render();if(d.k==='sek')try{window.scrollTo(0,0);}catch(e){}return true;}return _kt.apply(this,arguments);};
{const _r=render;render=function(){if(UI&&UI.sekme!=='ansik'){UI.ansSek=null;UI.ansDet=null;}return _r.apply(this,arguments);};}
const c=(document.createElement?document.createElement('style'):{});c.textContent=`.ans161 .ansgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:4px 8px}.ans161 .ansgrid .chip{margin:0;padding:5px 4px;font-size:13px;line-height:1.15;min-height:0;text-align:center;display:block}.ans161 .ansgrid .chip small{display:block;font-size:11px;opacity:.75}.ans161 .ansgrid.g4{grid-template-columns:repeat(4,1fr);gap:3px}.ans161 .ansgrid.g4 .chip{font-size:11px;padding:4px 2px}.ans161 .ansdet{margin:6px 8px}.ans161 .ansgrp{margin:2px 8px!important}.ans161 .ansgrp .chip{min-height:0!important;padding:5px!important}body.tekuzun #app .ans161 .sec[data-uzun],body.tekuzun #app .ans161 .sec [data-uzun]{display:revert!important}.ans161 .ansdet p{margin:2px 0}`;if(document.head)document.head.appendChild(c);
})();
/* 161d: geri/çıkış düğmeleri büyük ve parmakla rahat basılır */
(function(){const c=(document.createElement?document.createElement('style'):{});c.textContent=`body #app .win h3 .geri,body #app .geri,html body .geri{width:42px!important;height:42px!important;min-width:42px!important;font-size:22px!important;font-weight:700!important;border-width:1.5px!important;margin-right:6px!important}
body #app .win h3.sabit,body #app .win h3:has(.geri){display:flex!important;align-items:center!important;min-height:52px!important}
body #app .lordalt .chip{display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;line-height:1!important;min-height:42px!important;font-size:22px!important;font-weight:700!important;flex:0 0 56px!important;width:56px!important;max-width:56px!important}
body #app .chip.exit{min-height:44px!important;font-size:15px!important}`;if(document.head)document.head.appendChild(c);})();
/* 161e: kıskançlık — eşin başka kadınların mektuplarını görebilir, elçi/gece buluşması/harem yakalanması duyulur */
(function(){
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const es=()=>S.es?S.kisiler.find(x=>x.id===S.es):null;
const Q=()=>S.kis161=S.kis161||[];
const KIS={mektup:[['{ad} elinde açılmış bir mektupla seni karşıladı; yüzü bembeyaz.','Bu mektup kimden? “Seni özledim” diyor… Kim özlüyor seni, söyle bana!'],['{ad} sandığın üstüne bir mektup bırakmış, yanına da senin yüzüğünü.','Kâğıdın kokusu bile yabancı. Ben bu evde seni beklerken sen kimlere yazıyorsun?']],
 elci:[['{ad} kapıda bekliyordu; kollarını kavuşturmuş.','Elçin bu evden çıkıp başka kapılara gidiyormuş. Bütün mahalle biliyor da bir ben mi bilmiyorum?'],['{ad} sana bakmadan konuştu.','Mektup yazmayı ne çok seviyorsun… Bana tek satır yazmadığın yıllar oldu.']],
 gece:[['{ad} sabaha kadar uyumamış; mumun dibi erimiş.','Gece nerede olduğunu soran yok sanıyorsun, değil mi? Dedikodu benden önce eve geldi.'],['{ad} gözleri ağlamaktan şişmiş hâlde karşına dikildi.','Bir bekçi seni bir kadının bahçe kapısında görmüş. Yalan söyleme, yüzünden okunuyor!']],
 harem:[['{ad} sesini titreterek konuştu.','Sarayın kadınlarıyla mı? Başımızı keserler! Bu evi, beni, hiç mi düşünmedin?']]};
function kiskan(tur,d,ek){const k=es();if(!k)return;k.gonul=clamp((k.gonul||0)-d,0,100);const v=rnd(KIS[tur]);Q().push({anlat:v[0].replace('{ad}',k.ad)+(ek?' '+ek:''),soz:v[1],d,gun:S.gun});if(Q().length>3)S.kis161=Q().slice(-3);
 if(!(window.__evdeMi&&window.__evdeMi()&&S.ev2&&S.ev2.c===S.sehir))toast(`💔 ${k.ad} bir şeyler duymuş; eve gidince hesap soracak.`);}
window.__kis161=kiskan;
/* evde: bekleyen kıskançlık sahnesi */
const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&S.panel==='evim'&&!S.konusma&&!S.aktif&&Q().length&&S.ev2&&S.ev2.c===S.sehir){const k=es();const o=Q().shift();if(k&&o){S.konusma={anlat:o.anlat,soz:o.soz,chg:[[`💔 Gönül −${o.d} (${k.gonul}/100)`,false]],ad:k.ad,kim:'Eşin',p:{tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:'kizgin'}};S.son=null;}}}catch(e){}return _r.apply(this,arguments);};
/* 1) eve gelen mektuplar: eşin görebilir (sen evde değilken daha kolay) */
const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.es&&S.ev2){const G=(window.__gl159?window.__gl159.GL():[]);const son=S.kisNo||0;
 G.forEach(g=>{if(g.no<=son||g.id===S.es||(g.tip!=='k'&&g.tip!=='sv'))return;/* lordun cevabı ve haberler aşk mektubu değildir */const evde=S.sehir===S.ev2.c;const sans=(evde?0.06:0.15)*(g.tur==='sitem'?1.5:1);/* 163: yumuşatıldı; 10 günde en çok bir kez */if(S.gun-(S.kisMek||-99)>=10&&Math.random()<sans){S.kisMek=S.gun;g.esGordu=true;kiskan('mektup',g.tur==='sitem'?7:4,`Mektup ${g.ad} imzalıydı.`);}});
 S.kisNo=G.reduce((m,g)=>Math.max(m,g.no||0),son);}}catch(e){}return r;};
/* 2) başka kadına elçi yollamak duyulabilir */
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='mk159'&&S.es){const n0=(S.mek159||[]).length;const r=_kt.apply(this,arguments);try{const L=S.mek159||[];if(L.length>n0){const m=L[L.length-1];if(m.id!==S.es&&Math.random()<0.1)kiskan('elci',4);}}catch(e){}return r;}return _kt.apply(this,arguments);};
/* 3) gece buluşması: yakalanırsan kesin, yakalanmasan da dedikodu çıkabilir */
const _ss=sohbetSec;sohbetSec=function(sec){const sh=S.sohbet;const k=sec==='gece'&&sh&&S.kisiler.find(x=>x.id===sh.id);const g0=k?k.gece:null;const r=_ss.apply(this,arguments);
 try{if(k&&S.es&&k.id!==S.es&&k.gece!==g0){const yak=S.konusma&&S.konusma.p&&S.konusma.p.ruh==='kizgin';if(yak)kiskan('gece',15);else if(Math.random()<0.15)kiskan('gece',10);}}catch(e){}return r;};
/* 4) saray hareminde yakalanmak eşinin kulağına gider */
{const _r2=render;render=function(){try{if(S&&S.es&&S.aw&&S.aw.sahne==='yakala'&&!S.aw.kis161){S.aw.kis161=1;kiskan('harem',12);}}catch(e){}return _r2.apply(this,arguments);};}
})();
/* 161f: huzurda yeni konular — seferler, hatıra, methiye, fıkra, görüş */
(function(){
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const T=()=>window.__t152;const Hz=()=>S.huz161=S.huz161||{};
const kal=(R,k,b)=>{const g=Hz()[R.id+':'+k];return g==null?0:Math.max(0,b-(S.gun-g));};
const CD={sefer:5,hatira:5,methiye:10,fikra:7,gorus:7};
const SEFER=['Sınır boylarından haber var: düşman kalelerini tahkim ediyor. Bahar gelince atlar çayıra, ordular yola çıkar.','Bir sefer, ambarı dolu olanın seferidir. Sen bana kılıç anlatma; un, arpa ve barut anlat.','Akıncılar karşı yakadan dil getirdi; düşman beyleri birbirine düşmüş. Fırsat kollayan kazanır.','Kale kuşatmak sabır ister. Ben hiçbir surun kendiliğinden yıkıldığını görmedim.','Bu yaz donanma denize çıkacak. Rüzgâr kimden yanaysa deniz de ondan yanadır.'];
const HATIRA=['Gençliğimde babam beni bir sancağa yollamıştı; ilk gece hiç uyumadım. Bir şehri yönetmek, bir orduyu yönetmekten zordur.','İlk savaşımda atım altımda vuruldu. O gün öğrendim: korkmayan yiğit yoktur, korkusunu saklayan vardır.','Hocam bana “Hükümdar en son yiyen, en son uyuyandır” derdi. Hâlâ kulağımda.','Bir zamanlar senin gibi yollarda dolaşmak isterdim. Taht bir kafes, evlat; altından da olsa kafes.'];
const METH_OK=['Sözlerin bal gibi; ama ölçülü. Dalkavuk değil, ehil birine benziyorsun.','Divan şairlerim bile böyle söyleyemezdi. Yazıcıya söyleyin, bu sözler kaydolsun.','Övgüyü severim, ama hak edildiğinde. Bugün hak ettiğimi düşünüyorum.'];
const METH_NO=['Bu kadar övgü… Benden ne istiyorsun? Dalkavukları sevmem.','Her gün yüz kişi bana bunu söylüyor. Yeni bir şey söyle ya da sus.'];
const FIK=[['Nasreddin Hoca’ya sormuşlar: “Dünyanın ortası neresi?” Eşeğinin ayağını göstermiş: “Tam burası; inanmazsan ölç.”','(Hükümdar kahkahayı bastı.) Divanda bunu anlatacağım; vezirlerim de ölçsün bakalım!'],['Bir köylü kadıya gitmiş: “Komşumun öküzü benim öküzümü süstü.” Kadı “Öküze ceza mı keselim?” demiş.','(Gülümsedi.) Benim kadılarım da bazen böyle hükümler veriyor, inan.'],['Bir yeniçeri çorba kazanını devirmiş; ağa sormuş “Ne oldu?” Yeniçeri: “Kazan değil ağam, kader devrildi.”','(Hükümdar güldü.) Kader devrilir, kazan yeniden kurulur. İyi anlattın.']];
const FIK_NO=['(Hükümdarın kaşları çatıldı.) Bu fıkrayı huzurumda bir daha anlatma.','(Kimse gülmedi.) Saray soytarısı mı oldun şimdi?'];
const GORUS=[['Bir sancakbeyi vergiyi zamanında yollamıyor ama sınırı iyi koruyor. Azledeyim mi?','Azletmeyin; vergiyi bir kâhyaya toplatın. Sınır bekçisi kolay bulunmaz.'],['Tüccarlar gümrüğün indirilmesini istiyor. Hazine ne der?','Gümrüğü biraz indirin; kervan çoğalır, hazine yine dolar.'],['Komşu hükümdar barış teklif ediyor ama sözüne güvenmiyorum.','Barışı kabul edin ama kaleleri tahkim edin. Söz kâğıtta, kale taştadır.'],['Kıtlık var; ambarları açayım mı, ordu için mi saklayayım?','Yarısını açın. Aç halk ordudan daha tehlikelidir.']];
const GOR_OK=['Doğru söyledin. Vezirlerim üç gündür bunu söyleyemedi.','Akıllıca. Seni bir gün divana çağırırım.'];const GOR_NO=['Hayır… Bu iş öyle olmaz. Ama fikrini söylemekten çekinmedin, bu iyi.','Bunu düşündüm, olmaz. Sen işini bil, ben işimi.'];
/* 163: hükümdarın sözleri kültürüne göre (Avrupa kralı “sancak” demesin) */
const KG=c=>{const k=SEHIR_KULTUR(c);return k==='osm'||k==='kir'?(k==='kir'?'kir':'osm'):k==='mos'?'mos':k==='saf'?'saf':'avr';};
const SEFER_K={avr:['Sınırdaki kontlar asker topluyor; bahar gelince paralı askerlerin ücretini kim öderse savaş onun olur.','Bir savaş, hazinesi dolu olanın savaşıdır. Bana kılıç anlatma; banker, barut ve ekmek anlat.','Casuslarım karşı tarafın soyluları arasında kavga olduğunu yazıyor. Fırsatı kollayan kazanır.','Kale kuşatmak sabır ister. Hiçbir surun kendiliğinden yıkıldığını görmedim.','Bu yaz kadırgalar denize çıkacak. Rüzgâr kimden yanaysa deniz de ondan yanadır.'],
 mos:['Bozkırdan Tatar akını haberi geldi; boyarlar sınır hatlarına adam yolluyor.','Kış uzun sürerse savaş da uzar. Ambarlar dolu olmadan sefere çıkılmaz.','Streltsi alayları talimde; tüfekleri iyi ama ücretleri geç kalıyor.','Batıdaki krallar topraklarımıza göz dikti. Kalelerin duvarı sağlam olmalı.'],
 saf:['Batı sınırında Osmanlı akıncıları görüldü; Kızılbaş süvarisi hazır bekliyor.','Bir sefer, ambarı dolu olanın seferidir. Atlarımızın arpası bol olsun.','Kuzeyden Özbek haberleri var; iki cephede birden savaşılmaz.','Tüfekli kullarımızı çoğaltıyoruz; süvari tek başına yetmiyor artık.'],
 kir:['Akına çıkmanın vakti yaklaşıyor; atlar besili, okçular hazır.','Moskof sınırında yeni palangalar yapılmış. Hızlı vurup geri çekilen kazanır.','Bozkırda savaş ambarla değil atla kazanılır; ama atın da yemi olmalı.','Padişah sefer emri gönderirse, kırk bin atlı ile yola çıkarız.'],
 osm:null};
const HATIRA_K={avr:['Gençliğimde babam beni bir kontluğa yollamıştı; ilk gece hiç uyumadım. Bir şehri yönetmek, bir orduyu yönetmekten zordur.','İlk turnuvamda mızrağım kırıldı, atım altımdan kaydı. O gün öğrendim: korkmayan şövalye yoktur, korkusunu saklayan vardır.','Hocam bana “Kral en son yiyen, en son uyuyandır” derdi. Hâlâ kulağımda.','Bir zamanlar senin gibi yollarda dolaşmak isterdim. Taç ağırdır, evlat; altından da olsa ağırdır.'],
 mos:['Gençliğimde babam beni sınır kalesine yolladı; kış öyle sertti ki nöbetçilerin sakalı donardı.','İlk savaşımda atım buzda kaydı. O gün öğrendim: bozkırda acele eden düşer.','Rahibim bana “Hükümdar en son yiyen, en son uyuyandır” derdi. Hâlâ kulağımda.','Taht bir kafes, evlat; altından da olsa kafes.'],
 saf:['Gençliğimde babam beni Herat’a vali yolladı; ilk gece hiç uyumadım. Bir şehri yönetmek, bir orduyu yönetmekten zordur.','İlk savaşımda atım altımda vuruldu. O gün öğrendim: korkmayan yiğit yoktur, korkusunu saklayan vardır.','Hocam bana Sadi’den beyitler okuturdu: “Âdem’in oğulları birbirinin uzvudur.” Hâlâ kulağımda.','Taht bir kafes, evlat; altından da olsa kafes.'],
 kir:['Gençliğimde ilk akınıma on beş yaşında çıktım; dönüşte atımı kaybettim, yayan geldim.','Babam derdi ki: “Han çadırdan çıkınca halkı gibi yaşar.” Hâlâ öyle yaşamaya çalışırım.','Bir zamanlar senin gibi bozkırda başıboş gezmek isterdim. Hanlık ağır bir yük, evlat.'],
 osm:null};
const FIK_K={avr:[['Till Eulenspiegel’e sormuşlar: “Şehre varmak ne kadar sürer?” “Yürü” demiş. Biraz yürüyünce bağırmış: “İki saat!” “Neden önce söylemedin?” “Ne hızla yürüdüğünü görmeden nasıl bilirim?”','(Kral güldü.) Bunu sarayımdaki teşrifatçılara anlatmalı; her şeyi önceden bildiklerini sanırlar!']],
 mos:[['Aptal İvan’a sormuşlar: “Neden sobanın üstünden hiç inmiyorsun?” “İnersem kim ısınacak?” demiş.','(Çar güldü.) Boyarlarımın yarısı da öyle; sobadan inmezler!']],saf:null,kir:null,osm:null};
const GSIZ={avr:'Bir kont',mos:'Bir voyvoda',saf:'Bir beylerbeyi',kir:'Bir mirza',osm:'Bir sancakbeyi'};
const kulSec=(K,c,def)=>{const L=K[KG(c)];return (L&&L.length)?L:def;};
function sahne(R,c,anlat,soz,chg,ruh){S.konusma={anlat,soz,chg,ad:R.ad,kim:R.unvan,p:{tip:'lord',kul:SEHIR_KULTUR(c),seed:c+'lord',ruh}};S.son=null;}
PANEL_EK.push({k:'lord',yer:'son',f:()=>{try{const c=S.sehir,R=T()&&T().rulerOf(c);if(!R||(UI.sarSek||'huzur')!=='huzur'||nam()<R.nam)return '';const gir=nam()>=1||(S.kabulIzin&&S.kabulIzin[c]===S.gun);if(!gir)return '';const m=!!S.aktif;
 const B=[['sefer','⚔','Seferleri sor','bilgi + ilişki'],['hatira','📖','Gençliğini sor','hatıra dinle'],['methiye','🌹','Methiye söyle','hitabet; ya beğenir ya kızar'],['fikra','😄','Fıkra anlat','güldürürsen ilişki artar'],['gorus','🗣','Görüşünü söyle','siyaset; divan meselesi']];
 return `<div class="chips tilegrid huzek">${B.map(([k,i,a,s])=>{const w=kal(R,k,CD[k]);return `<button class="chip" data-a="krl" data-t="hz161" data-k="${k}" ${m||w?'disabled':''}>${i} ${a}<small>${w?w+' gün sonra':s}</small></button>`;}).join('')}</div>`;}catch(e){return '';}}});
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='hz161'))return _kt.apply(this,arguments);
 const c=S.sehir,R=T()&&T().rulerOf(c),k=d.k;if(!R||S.aktif||nam()<R.nam||kal(R,k,CD[k]))return true;const L=S.lordIliski=S.lordIliski||{};const p=snap();Hz()[R.id+':'+k]=S.gun;
 const il=n=>{L[c]=clamp((L[c]||0)+n,-100,100);return [`🤝 İlişki ${n>=0?'+':''}${n} (${L[c]})`,n>=0];};
 const hit=(S.beceri.hitabet||0),sy=(S.beceri.siyaset||0);
 if(k==='sefer'){kazan('bilgi',3);const x=il(2);sahne(R,c,`${R.ad} haritanın başına geçip seferlerden söz açtı.`,rnd(kulSec(SEFER_K,c,SEFER)),fark(p).concat([x]),'notr');}
 else if(k==='hatira'){const x=il(3);sahne(R,c,`${R.ad} bir an sustu, sonra eski günlere daldı.`,rnd(kulSec(HATIRA_K,c,HATIRA)),fark(p).concat([x]),'mutlu');}
 else if(k==='methiye'){const ok=Math.random()<Math.min(.9,.4+hit/400);kazan('hitabet',ok?4:2);if(ok)itibarEkle(10);const x=il(ok?6:-3);sahne(R,c,ok?'Sözlerini ölçüp biçerek hükümdarı övdün; divanda bir fısıltı dolaştı.':'Övgülerin biraz fazla kaçtı; vezirler birbirine baktı.',rnd(ok?METH_OK:METH_NO),fark(p).concat([x]),ok?'mutlu':'kizgin');}
 else if(k==='fikra'){const ok=Math.random()<Math.min(.85,.35+hit/500);const f=rnd(kulSec(FIK_K,c,FIK));kazan('hitabet',ok?3:1);const x=il(ok?5:-2);sahne(R,c,'Bir fıkra anlattın: '+f[0],ok?f[1]:rnd(FIK_NO),fark(p).concat([x]),ok?'mutlu':'kizgin');}
 else if(k==='gorus'){const g=rnd(GORUS).slice();g[0]=g[0].replace('Bir sancakbeyi',GSIZ[KG(c)]);const ok=Math.random()<Math.min(.9,.3+sy/300);kazan('siyaset',ok?5:2);const x=il(ok?7:-2);sahne(R,c,`${R.ad} sordu: “${g[0]}” Sen dedin ki: “${g[1]}”`,rnd(ok?GOR_OK:GOR_NO).replace('Vezirlerim',{avr:'Danışmanlarım',mos:'Boyarlarım',saf:'Vezirlerim',kir:'Beylerim',osm:'Vezirlerim'}[KG(c)]).replace('divana',{avr:'meclisime',mos:'dumaya',saf:'divana',kir:'kurultaya',osm:'divana'}[KG(c)]),fark(p).concat([x]),ok?'mutlu':'notr');}
 kaydet();render();return true;};
})();
/* 161g: büyümüş vâris yoksa küçük çocuk tahta geçer; 16 yaşına kadar naib (vekil) yönetir — soy sırf çocuklar küçük diye tükenmesin */
(function(){
const _v=varisler;varisler=function(){const r=_v.apply(this,arguments);if(r.length||!S||!S.olum)return r;
 return (S.cocuklar||[]).filter(c=>c&&c.dogum!=null).slice().sort((a,b)=>a.dogum-b.dogum).map(c=>Object.assign({},c,{kucuk:true}));};
const _vs=varisSec;varisSec=function(i){const V=varisler(),c=V[i];const kucuk=c&&c.kucuk;const y=c?Math.floor((S.gun-c.dogum)/365):0;
 const r=_vs.apply(this,arguments);
 if(r&&kucuk&&y<16){const n=Math.max(1,(16-y)*365-((S.gun-c.dogum)%365));S.naib161={bas:S.gun,y};gunlukYaz(`${S.ad} ${y} yaşında tahta geçti; ${16-y} yıl boyunca naib yönetecek.`);
  setTimeout(()=>{try{if(!S.aktif)isBaslat({tur:'naib',gun:n,sure:Math.min(8,2+n/1500)});}catch(e){}},0);
  return r+` Henüz ${y} yaşında; 16 yaşına gelene dek sadık bir naib işleri yürütecek.`;}
 return r;};
const _b=bitir;bitir=function(){const a=S.aktif;if(a&&a.tur==='naib'){S.aktif=null;const N=S.naib161||{};S.naib161=null;
  S.son={metin:`👶 Naiplik yılları bitti. ${S.ad} artık 16 yaşında; sancağı kendi eline aldı. Naib, ${Math.round((S.gun-(N.bas||S.gun))/365)} yıl boyunca işleri yürüttü.`,chg:fark(a.prev)};kaydet();render();return;}
 return _b.apply(this,arguments);};
/* ölüm ekranında küçük vârisler için not */
try{const _oh=olumHTML;olumHTML=function(){let h=_oh.apply(this,arguments);try{if(!_v().length&&(S.cocuklar||[]).length)h=h.replace(/(mirası devralsın<small>)(\d+) yaşında\./g,'$1$2 yaşında · 16 yaşına dek naib yönetir.');}catch(e){}return h;};}catch(e){}
})();
/* 162b: hikâye zinciri — sıradaki kişi nerede bekliyorsa hedef şeridi orayı söyler; her şey handa tetiklenmesin */
(function(){const Z0=window.__z149;if(!Z0)return;const ZN=Z0.ZINCIR,ZY=()=>S&&S.zincir;const pn=()=>S.panel||'';
 const bul=id=>ZN.find(s=>s.id===id)||{};
 const dinlenYeri=()=>{try{const L=mekanlar(S.sehir);return L.find(m=>m.tur!=='ibadet')||L[0];}catch(e){return {ad:'Mekân',tur:'hamam'};}};
 const trnKatildi=()=>Object.keys(S.turnuvaKatil||{}).length>0||!!(S.turnuva&&S.turnuva.c);
 /* yerler */
 bul('han0').yer=()=> 'Han';bul('pazar').yer=()=>'Han';bul('arena').yer=()=>'Pazar';
 const T=bul('tuccar');T.baslik='Meydanda · Tuzlu bir tanıdık';T.loc=()=>pn()==='pazar'||pn()==='arena';T.yer=()=>'Pazar';
 bul('demirci').yer=()=>'Tüccar';bul('arka').yer=()=>'Demirci';bul('hamam').yer=()=>'Arka sokaklar';bul('hoca').yer=()=>dinlenYeri().ad;bul('lonca').yer=()=>'Tüccar';
 const H=bul('harita');H.baslik='Pazarda · Şehrin dışı';H.loc=()=>pn()==='pazar'||pn()==='han';H.yer=()=>'Pazar';
 const Sr=bul('saray');Sr.baslik='Pazarda · Saraydan davet';Sr.loc=()=>pn()==='pazar'||pn()==='arena';Sr.yer=()=>'Pazar';
 /* bu adımın işi bitti mi? bittiyse ne beklenir */
 bul('han0').tamam=()=>(S.gorevler||[]).length>0;
 bul('pazar').tamam=()=>((S.say||{}).sat||0)>0||((S.say||{}).al||0)>0;
 const A=bul('arena');A.tamam=trnKatildi;A.bekle='Turnuvaya adını yazdırdın; turnuvayı sonuna kadar götür.';
 bul('arka').tamam=()=>(ZY().duel||0)>=1;
 bul('lonca').tamam=()=>(S.kervanlar||[]).length>0||(S.atolyeler||[]).length>0;
 bul('harita').tamam=()=>!!ZY().dunya;
 const Hc=bul('hoca');Hc.tamam=()=>!!ZY().sahaf;Hc.bekle='Sahafa göz attın; kitapların cebinde.';
 bul('lonca').bekle='Atölyen ya da kervanın işliyor.';bul('harita').bekle=()=>nam()>=1?'Dünyayı gördün. Birkaç gün içinde saraydan haber gelecek.':'Dünyayı gördün. Şimdi adını duyur: Nam “Tanınan” ol.';bul('arka').bekle='Arka sokakta kan döktün; biraz soluklan.';
 const _r=render;render=function(){try{const Z=ZY();if(Z&&S.mod==='dunya')Z.dunya=1;if(Z&&S.panel==='tuccar'&&UI.tucSek==='sahaf')Z.sahaf=1;}catch(e){}return _r.apply(this,arguments);};
 const _ah=aktifHedef;aktifHedef=function(){const Z=ZY();if(!Z||Z.adim<1||Z.adim>ZN.length)return _ah.apply(this,arguments);
  const s=ZN[Z.adim-1],N=ZN[Z.adim];
  try{if(N){let nc=false;try{nc=N.cond();}catch(e){}if(nc&&!N.loc()){const k=N.kisi();return {i:'📍',m:`Uğra: ${N.yer?N.yer():'Han'}`,ip:`${k.ad} (${k.rol}) seni orada bekliyor.`};}}
   if(s&&s.tamam&&s.tamam()){const k=N?N.kisi():null;return {i:'⏳',m:(typeof s.bekle==='function'?s.bekle():s.bekle)||'Bu iş tamam.',ip:N?`Sonra ${N.yer?N.yer():'handa'} tarafında ${k.rol.toLowerCase()} biri seni arayacak.`:''};}}catch(e){}
  return _ah.apply(this,arguments);};
})();
/* 163: aile işleri yalnız evde — karakter ekranında aile yalnız bilgi olarak görünür */
(function(){const _a=aileHTML;aileHTML=function(){let h=_a.apply(this,arguments);if(UI.sekme==='harem')return h;
 const once=h;h=h.replace(/<button class="chip" data-a="krl" data-t="(zs158|es161)"[^>]*>[\s\S]*?<\/button>/g,'');
 if(h!==once){h=h.replace(/<div class="chips[^"]*">\s*<\/div>/g,'');h+=`<p class="note">🏠 Eşinle ve çocuklarınla ilgili işler evinde: Şehir › 🏠 Evin › 💍 Aile.</p>`;}
 return h;};})();

/* ===== 164: YAŞAYAN ŞEHİR · rastgele olaylar, yol olayları, kayıp çocuk arayışı, lordlara ulak ===== */
(function(){
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const R_=()=>Math.random();
const erkekMi=()=>S.cins!=='kadin';
const karsi=()=>erkekMi()?'k':'e';
const kul=c=>{try{return SEHIR_KULTUR(c||S.sehir);}catch(e){return 'osm';}};
const bec=k=>(S.beceri&&S.beceri[k])||0;
const sans=(taban,bk,bol)=>Math.random()<Math.min(0.92,taban+bec(bk)/bol);
const yerAd=()=>(CITIES[S.sehir]||{}).ad||'';
const kisiP=(tip,seed,ruh,c)=>({tip,kul:kul(c),seed:String(seed),ruh:ruh||'notr'});
const SAHNE={han:'meyhane',arka:'meyhane',pazar:'pazar',arena:'arena',m_hamam:'hamam',m_ibadet:'cami',yol:'cadir',tuccar:'liman',demirci:'demirhane'};
const OL=()=>S.ol161=S.ol161||{son:{},gun:-99};

/* ---------- yeni tanış kişi ---------- */
window.kisiEkle=kisiEkle; function kisiEkle(o){const cins=o.cins||karsi();const k=Object.assign({id:'k161_'+S.gun+'_'+Math.floor(R_()*1e6),ad:o.ad||adSec(kul(o.sehir),cins),cins,kul:kul(o.sehir),sehir:o.sehir||S.sehir,yer:'han',tur:o.tur||'han',kim:o.kim||'',yas:o.yas||(19+Math.floor(R_()*8)),kis:rnd(Object.keys(KISILIK)),hediye:rnd(['kolye','kumas','ipek']),gonul:o.gonul||0,tanis:true,son:-1,konus:0},o.ek||{});S.kisiler.push(k);return k;}

/* ---------- olaylar ----------
   kur(): ilk ekran {ad,kim,p,anlat,soz,sec:[[metin,anahtar,engel?]]}
   sec(anahtar,o): sonuç → {anlat,soz,chg} | {devam:{...}} | {kavga:{...}} | {cik:true}            */
const OLAY=[];
const ekle=o=>OLAY.push(o);

/* HAN · yan gözle bakan adam */
ekle({id:'bakan',yer:['han'],w:3,kur:()=>{const ad=adSec(kul(),'e');return {ad:'Yabancı',kim:'köşedeki masada',v:{ad},p:kisiP('haydut','bk'+ad,'kizgin'),anlat:'Köşedeki masada oturan iri yarı bir adam seni yan gözle süzüyor; eli hançerinin kabzasından ayrılmıyor.',soz:'(Adam gözünü senden ayırmadan yere tükürdü.)',
  sec:[['🚪 Handan çık','cik'],['🙈 Görmezden gel','gor'],['💬 Yanına gidip konuş','kon'],['⚔ “Ne bakıyorsun?”','ust']]};},
 sec:(k,o)=>{const ad=o.v.ad;
  if(k==='cik')return {cik:true};
  if(k==='gor'){if(R_()<.55)return {anlat:'Bir süre sonra adam sıkıldı, parasını masaya atıp çıktı gitti.',soz:'(Kapı arkasından gıcırdayarak kapandı.)'};
   return {devam:{anlat:`Adam kalkıp masana dayandı. Adı ${ad}'mış; nefesi şarap kokuyor.`,soz:'Sen şu tefecinin adamı değil misin? Kardeşimin evini sizin yüzünüzden kaybettik!',sec:[['🍷 Bir içki ısmarla (5 akçe)','ic',S.para<5?'paran yok':''],['💬 Yanıldığını anlat','anlat'],['⚔ Kavgaya gir','kavga'],['🚪 Handan çık','cik']]}};}
  if(k==='kon'||k==='anlat'){if(sans(.35,'hitabet',900)){kazan('hitabet',4);const ip=haberIpucu();return {anlat:`Sakin sesin adamı yumuşattı. ${ad} eskiden sipahiymiş; savaşta yaralanınca tımarını kaybetmiş.`,soz:'Seni başkasına benzettim, kusura bakma. Al sana bir haber, karşılığı olsun: '+ip,ruh:'notr'};}
   kazan('hitabet',2);return {devam:{anlat:'Sözlerin adamı daha da kızdırdı. Masayı devirip ayağa kalktı.',soz:'Bana akıl mı veriyorsun? Çık dışarı, erkekçe konuşalım!',sec:[['⚔ Kavgaya gir','kavga'],['🚪 Handan çık','cik']]}};}
  if(k==='ic'){S.para-=5;if(R_()<.7){const ip=haberIpucu();return {anlat:'Bir kadeh şarap adamın öfkesini aldı; birkaç kadeh sonra dertleşmeye başladınız.',soz:'Haklısın, sen o heriflere benzemezsin. Bak sana bir şey söyleyeyim: '+ip};}
   return {devam:{anlat:'Adam kadehi yüzüne fırlattı.',soz:'Benim gururum bir kadeh şaraba satılmaz!',sec:[['⚔ Kavgaya gir','kavga'],['🚪 Handan çık','cik']]}};}
  if(k==='ust'||k==='kavga')return {kavga:{ad,hasar:9,can:80,ek:0}};
 }});

/* HAN · gizli hayran */
ekle({id:'hayran',yer:['han','pazar','arena'],w:2,sart:()=>resit()&&S.itibar>=30&&!(OL().hayranGun>S.gun-120),kur:()=>{const c=karsi();return {ad:'Hancının çırağı',kim:yerAd(),p:kisiP('delikanli','cirak'+S.gun,'mutlu'),v:{c},anlat:'Bir çırak çocuk koşarak yanına geldi, eline katlanmış bir pusula sıkıştırdı.',soz:c==='k'?'Bir hanım verdi efendim, adını söylemedi. ‘Arenada seni gördüm; yarın akşam çeşme başında olacağım’ dedi.':'Bir efendi verdi hanımım, adını söylemedi. “Seni pazarda gördüm; yarın akşam çeşme başında olacağım” dedi.',
  sec:[['🌹 Buluşmaya git','git'],['🪙 Çırağa bahşiş ver, kim olduğunu sor (2 akçe)','sor',S.para<2?'paran yok':''],['🙈 Pusulayı at','at']]};},
 sec:(k,o)=>{OL().hayranGun=S.gun;const c=o.v.c;
  if(k==='at')return {anlat:'Pusulayı ocağa attın. Belki de birinin kalbi kırıldı.',soz:'(Kâğıt alevler içinde kıvrıldı.)'};
  const yeni=kisiEkle({cins:c,tur:'han',kim:c==='k'?'Gizli hayranın':'Gizli hayranın',gonul:k==='git'?38:22});
  if(k==='sor'){S.para-=2;return {anlat:`Çırak sırıttı: hayranının adı ${yeni.ad}’mış. Artık onu tanıyorsun; lordun salonunda, handa ve mektuplarda karşına çıkacak.`,soz:'Size yan yan bakıyordu, herkes fark etti!',ad:'Hancının çırağı',p:o.p};}
  return {anlat:`Akşam çeşme başında ${yeni.ad} seni bekliyordu. Uzun uzun konuştunuz; ayrılırken elini bir an fazla tuttu.`,soz:'Geleceğini bilmiyordum… Geldiğine sevindim. Bir dahaki sefere sen yaz bana.',ad:yeni.ad,kim:'Gizli hayranın',p:kisiP(c==='k'?'kiz':'delikanli',yeni.id+yeni.ad,'mutlu'),chg:[[`💗 ${yeni.ad} ile tanıştın · gönül ${yeni.gonul}`,true]]};
 }});

/* HAN · bilek güreşi */
ekle({id:'bilek',yer:['han','arena'],w:2,kur:()=>{const ad=adSec(kul(),'e');return {ad,kim:'Yeniçeri neferi',v:{ad},p:kisiP('delikanli','bl'+ad,'mutlu'),anlat:'Masaların birinde bilek güreşi yapılıyor; kalabalık bağırıyor. Kazanan nefer seni gösterdi.',soz:'Sen! Şu kolunda kuvvet var mı, yoksa sadece kılıç mı sallarsın? 10 akçesine!',
  sec:[['💪 Kabul et (10 akçe)','evet',S.para<10?'paran yok':''],['🙅 Gülüp geç','hayir']]};},
 sec:(k,o)=>{if(k==='hayir')return {anlat:'Kalabalık biraz yuhaladı ama çabuk unuttu.',soz:'Korktu korktu!'};
  if(o.v.mk!=null?o.v.mk:sans(.3,'dovus',1100)){S.para+=10;kazan('dovus',4);itibarEkle(2);return {anlat:`Uzun bir çekişmeden sonra ${ekTR(o.v.ad,'in')} bileği masaya yapıştı. Kalabalık seni omuzladı.`,soz:'Vay be! Bir dahakine sana kafa tutmam.'};}
  S.para-=10;kazan('dovus',2);return {anlat:'Bileğin masaya yapıştı. Kalabalık güldü ama kimse sana kötü bakmadı.',soz:'Fena değildin! Biraz daha talim et, gel yine dene.'};
 }});

/* HAN · sarhoş asker */
ekle({id:'sarhos',yer:['han'],w:2,kur:()=>{const ad=adSec(kul(),'e');return {ad,kim:'Sarhoş bir asker',v:{ad},p:kisiP('delikanli','sr'+ad,'kizgin'),anlat:'Sendeleyen bir asker kadehini masana vurdu; şarap üstüne sıçradı.',soz:'Bak şu yetime! Annen baban yok, terbiyen de yok herhalde!',
  sec:[['⚔ Hesabını sor','kavga'],['💬 Sakinleştir','sak'],['🚪 Handan çık','cik']]};},
 sec:(k,o)=>{if(k==='cik')return {cik:true};if(k==='kavga')return {kavga:{ad:o.v.ad,hasar:8,can:70,ek:0}};
  if(sans(.4,'hitabet',900)){kazan('hitabet',3);itibarEkle(1);return {anlat:'Omzuna elini koyup birkaç söz söyledin; asker birden ağlamaya başladı. Meğer oğlunu savaşta kaybetmiş.',soz:'Affet beni evlat… Şarap dilimi bağladı.'};}
  return {devam:{anlat:'Asker seni itti.',soz:'Bana nasihat mi veriyorsun?',sec:[['⚔ Kavgaya gir','kavga'],['🚪 Handan çık','cik']]}};
 }});

/* HAN/MEKÂN · derviş */
ekle({id:'dervis',yer:['han','m_hamam','m_ibadet'],w:1,kur:()=>({ad:'Gezgin derviş',kim:'Yolcu',p:kisiP('tuccar','dv'+S.gun,'notr'),anlat:'Yaşlı bir derviş yanına oturdu, avucuna uzun uzun baktı.',soz:'Senin yolun uzun evlat; ama sonunda bir taç gölgesi görüyorum. Bir lokma ekmek verirsen sana dua ederim.',
  sec:[['🪙 Sadaka ver (5 akçe)','ver',S.para<5?'paran yok':''],['🙏 Ne gördüğünü sor','sor'],['🙅 Uzaklaş','git']]}),
 sec:(k)=>{if(k==='git')return {anlat:'Derviş arkandan gülümsedi.',soz:'Yol senin, nasip Allah’ın.'};
  if(k==='ver'){S.para-=5;itibarEkle(2);return {anlat:'Derviş sadakanı aldı, ellerini açıp dua etti. Handakiler bunu gördü.',soz:'Cömert ol; cömertlik insanın kalesidir.'};}
  return {anlat:'Derviş gözlerini kapadı.',soz:'Bir yolda bir kadın göreceksin, başı dertte. Yardım edersen kaderin değişir. Edersen…',ruh:'notr'};}});

/* PAZAR · yankesici */
ekle({id:'yankesici',yer:['pazar'],w:3,sart:()=>S.para>=20,kur:()=>({ad:'Yankesici',kim:'Kalabalıkta',p:kisiP('delikanli','yk'+S.gun,'korkmus'),anlat:'Kalabalıkta biri omzuna çarptı; aynı anda bir el kesene uzandı!',soz:'(Çocuk yaşta bir delikanlı keseni çekiştiriyor.)',
  sec:[['✋ Bileğini yakala','yakala'],['📣 “Hırsız var!” diye bağır','bagir'],['🙈 Bırak gitsin','birak']]}),
 sec:(k)=>{const kayip=Math.min(60,Math.max(5,Math.round(S.para*0.08)));
  if(k==='yakala'){if(sans(.35,'dovus',1000)){kazan('dovus',3);itibarEkle(2);return {anlat:'Bileğini havada yakaladın. Delikanlı yalvarmaya başladı; kesen yerinde.',soz:'Aman ağam, açım, kardeşlerim aç… Bir daha yapmam!'};}
   S.para-=kayip;return {anlat:`Elinden kaydı; kalabalığın içinde kayboldu. Kesenden ${kayip} akçe gitti.`,soz:'(Arkasından bakakaldın.)'};}
  if(k==='bagir'){if(R_()<.5){itibarEkle(1);return {anlat:'Esnaf hırsızı yakaladı; keseni geri getirdiler.',soz:'Al efendi, kesen. Bu çarşıda hırsıza yer yok!'};}S.para-=kayip;return {anlat:`Kalabalık döndü ama hırsız çoktan gitmişti. ${kayip} akçe gitti.`,soz:'Kaçtı mel’un!'};}
  S.para-=kayip;halkGonul161(1);return {anlat:`Delikanlıya acıdın; ${kayip} akçeyi kendi rızanla bırakmış oldun.`,soz:'(Çocuk dönüp bir an sana baktı, sonra koşarak gitti.)'};}});

/* PAZAR · ekmek çalan çocuk */
ekle({id:'cocuk',yer:['pazar'],w:2,kur:()=>({ad:'Fırıncı',kim:'Tezgâhın sahibi',p:kisiP('tuccar','fr'+S.gun,'kizgin'),anlat:'Küçük bir çocuk tezgâhtan bir somun kaptı; fırıncı elinde sopayla peşinde.',soz:'Tutun şu hırsızı! Bugün ikinci oldu bu!',
  sec:[['🪙 Ekmeğin parasını öde (2 akçe)','ode',S.para<2?'paran yok':''],['🛑 Fırıncıyı durdur','dur'],['🙈 Karışma','karisma']]}),
 sec:(k)=>{if(k==='ode'){S.para-=2;itibarEkle(3);halkGonul161(2);return {anlat:'Parayı fırıncıya uzattın. Çocuk somunu göğsüne bastırıp sana baktı; çarşı esnafı başını salladı.',soz:'Sen iyi adamsın efendi. Allah razı olsun.'};}
  if(k==='dur'){if(sans(.4,'hitabet',800)){kazan('hitabet',2);return {anlat:'Fırıncıyı sakinleştirdin; çocuk bir dahaki sefere çalışıp ödeyecekmiş.',soz:'Peki, senin hatırın için. Ama bir daha görmeyeyim!'};}return {anlat:'Fırıncı seni dinlemedi; çocuğu kulağından tutup götürdü.',soz:'Sen karışma efendi, bu benim işim!'};}
  return {anlat:'Çocuğun ağlaması uzun süre kulağından gitmedi.',soz:'(Çarşı kendi telaşına döndü.)'};}});

/* PAZAR · nadir yüzük */
ekle({id:'nadir',yer:['pazar'],w:1,sart:()=>S.para>=200,kur:()=>({ad:'Seyyar satıcı',kim:'Uzak diyarlardan',p:kisiP('delikanli','ns'+S.gun,'mutlu'),anlat:'Pelerinli bir satıcı seni kenara çekti, avucunda parlayan bir yüzük gösterdi.',soz:'Sarayın hazinesinden çıkma, yakut taşlı! Kuyumcu 600 verir; sana 200. Acele et, ikinci müşteri bekliyor!',
  sec:[['💰 Al (200 akçe)','al'],['🔍 Taşı dikkatle incele','bak'],['🙅 Geç','gec']]}),
 sec:(k)=>{if(k==='gec')return {anlat:'Satıcı omuz silkip kalabalığa karıştı.',soz:'Sen bilirsin; kısmet değilmiş.'};
  if(k==='bak'){if(bec('ticaret')>=180||sans(.2,'ticaret',800)){kazan('ticaret',4);return {anlat:'Taşın içinde hava kabarcığı gördün: renkli cam! Satıcıyı yüzüne vurdun, sıvıştı.',soz:'Yanlışlık olmuş efendi, yanlışlık…'};}
   kazan('ticaret',2);return {devam:{anlat:'Taşa baktın ama bir şey anlayamadın.',soz:'Gördün mü? Hakiki yakut! 200 akçe, son söz.',sec:[['💰 Al (200 akçe)','al'],['🙅 Geç','gec']]}};}
  S.para-=200;if(R_()<.35){S.para+=520;kazan('ticaret',3);return {anlat:'Yüzüğü kuyumcuya götürdün: gerçekten yakutmuş! 520 akçeye sattın.',soz:'Bunu nereden buldun? Böylesi her gün gelmez.'};}
  kazan('ticaret',3);return {anlat:'Kuyumcu güldü: renkli cammış. 200 akçe gitti, ders kaldı.',soz:'Bu çarşıda böyle “yakut” her gün satılır, evlat.'};}});

/* ARENA · toy delikanlı */
ekle({id:'toy',yer:['arena'],w:2,kur:()=>{const ad=adSec(kul(),'e');return {ad,kim:'Toy bir delikanlı',v:{ad},p:kisiP('delikanli','ty'+ad,'mutlu'),anlat:'On beşinde ancak var, elinde tahta bir kılıç; yüzü heyecandan kıpkırmızı.',soz:'Seni dövüşürken gördüm! Bana da kılıç tutmayı öğretir misin? Param yok ama çok çalışırım!',
  sec:[['🗡 Birkaç hamle göster','ogret'],['🙅 Vaktim yok','hayir']]};},
 sec:(k,o)=>{if(k==='hayir')return {anlat:'Delikanlı boynunu büküp gitti.',soz:'Peki… Bir gün ben de senin gibi olacağım.'};
  kazan('dovus',3);itibarEkle(3);return {anlat:`${ekTR(o.v.ad,'ye')} saatlerce gard ve hamle gösterdin. Arenada herkes izledi.`,soz:'Sağ ol usta! Adını herkese anlatacağım!',chg:[['🎖 Gençler adını anıyor',true]]};}});

/* MEKÂN · dedikodu */
ekle({id:'dedikodu',yer:['m_hamam','han'],w:2,kur:()=>({ad:'Geveze yolcu',kim:yerAd(),p:kisiP('tuccar','tl'+S.gun,'mutlu'),anlat:'Yanındaki adam sesini alçaltıp sana doğru eğildi.',soz:'Sana bir şey diyeceğim ama benden duymadın, tamam mı?',
  sec:[['👂 Dinle','dinle'],['🙅 Dedikodu dinlemem','hayir']]}),
 sec:(k)=>{if(k==='hayir')return {anlat:'Adam omuz silkti.',soz:'Sen bilirsin, kazanacağın parayı kaçırıyorsun.'};return {anlat:'Adam etrafa bakınıp fısıldadı.',soz:haberIpucu()};}});

/* ARKA SOKAK · haraç */
ekle({id:'harac',yer:['arka'],w:3,kur:()=>{const ad=adSec(kul(),'e');return {ad,kim:'Mahallenin kabadayısı',v:{ad},p:kisiP('haydut','hr'+ad,'kizgin'),anlat:'Dar sokakta önünü iki adam kesti. Ortadaki kabadayı parmağını göğsüne dayadı.',soz:'Bu sokaktan geçen haracını öder. Kesen dolu görünüyor, yiğidim.',
  sec:[['💰 Öde','ode'],['⚔ Dövüş','kavga'],['😠 Gözdağı ver','goz']]};},
 sec:(k,o)=>{const h=Math.min(60,Math.max(5,Math.round(S.para*0.1)));
  if(k==='ode'){const v=Math.min(h,Math.max(0,S.para));S.para-=v;if(!v)return {anlat:'Kesen boştu. Kabadayı içine bakıp yüzünü buruşturdu.',soz:'Bir dahaki sefere boş gelme.'};return {anlat:`${v} akçeyi uzattın. Kabadayı sırıttı.`,soz:'Akıllı adamsın. Bu sokakta sana kimse dokunmaz… bu hafta.'};}
  if(k==='kavga')return {kavga:{ad:o.v.ad,hasar:11,can:90,ek:1}};
  if((S.korku||0)>=30||nam()>=2||(window.__bcV?window.__bcV('Sert bakış'):0)){korkuEkle(1);return {anlat:'Adını söyleyince kabadayının yüzü bembeyaz oldu.',soz:'Bilemedik ağam, bilemedik… Buyur, yol senin.'};}
  return {devam:{anlat:'Kabadayı kahkahayı bastı.',soz:'Sen kim oluyorsun da bana gözdağı veriyorsun?',sec:[['⚔ Dövüş','kavga'],['💰 Öde','ode']]}};}});

/* ---------- YOL OLAYLARI ---------- */
const YOL=[];
YOL.push({id:'kadin',sart:()=>resit()&&erkekMi()&&!(OL().kadinGun>S.gun-200),w:2,kur:()=>{const ad=adSec(kul(S.sehir),'k');return {ad,kim:'Yol kenarında',v:{ad},p:kisiP('kiz','yk'+ad,'korkmus'),anlat:'Yol kenarında devrilmiş bir araba; yanında genç bir kadın el sallıyor. Elbisesi yırtık, yüzü toz içinde.',soz:'Ne olur dur! Peşimde adamlar var; kocamın borcu yüzünden beni kaçırmak istiyorlar!',
  sec:[['🤝 Yardım et','yardim'],['🚶 Yoluna devam et','gec']]};},
 sec:(k,o)=>{const ad=o.v.ad;
  if(k==='gec')return {anlat:'Atını sürdün. Arkandan bir süre kadının sesi geldi, sonra kesildi.',soz:'(Yol sessizleşti.)'};
  if(k==='yardim')return {devam:{anlat:'Atını durdurdun. Az sonra tepede üç atlı göründü.',soz:'İşte geliyorlar! Kılıcın varsa şimdi lazım!',sec:[['⚔ Karşılarına çık','kavga'],['🐎 Kadını atına alıp kaç','kac']]}};
  if(k==='kac'){if(sans(.45,'binicilik',900)){kazan('binicilik',4);return {devam:gece(ad)};}return {kavga:{ad:'Alacaklının adamı',hasar:10,can:85,ek:0,sonra:'kadinGece',v:{ad}}};}
  if(k==='kavga')return {kavga:{ad:'Alacaklının adamı',hasar:10,can:85,ek:0,sonra:'kadinGece',v:{ad}}};
  if(k==='geceKal'){OL().kadinGun=S.gun;const kd=kisiEkle({ad,cins:'k',tur:'dul',kim:'Yolda kurtardığın kadın',gonul:60});if(R_()<0.6){S.pic161=S.pic161||[];S.pic161.push({kid:kd.id,ad,c:enYakinSehir(),gun:S.gun,dogum:S.gun+270,haber:S.gun+600+Math.floor(R_()*800),cins:R_()<.5?'e':'k',durum:'gebe'});}
   return {anlat:'Mum söndü; gece ikinizindi. Sabah uyandığında yanında kimse yoktu; yastıkta işlemeli bir mendil duruyordu.',soz:'(Mendilin köşesinde iğneyle işlenmiş bir ad var: '+ad+'.)',ad,kim:'Yolda kurtardığın kadın',p:kisiP('kiz','yk'+ad,'mutlu'),chg:[[`💗 ${ad} seni unutmayacak`,true]]};}
  if(k==='ayril'){OL().kadinGun=S.gun;itibarEkle(2);kisiEkle({ad,cins:'k',tur:'dul',kim:'Yolda kurtardığın kadın',gonul:40});return {anlat:'Kadını köydeki akrabalarına bıraktın. Kapıda sana uzun uzun baktı.',soz:'Seni hiç unutmayacağım. Bir gün yolun düşerse… kapım açık.',ad,kim:'Yolda kurtardığın kadın',p:kisiP('kiz','yk'+ad,'mutlu')};}
 }});
function gece(ad){return {anlat:`Akşam bir köy hanına sığındınız. ${ad} titreyen elleriyle yarana sargı sardı; ocak çatırdıyordu.`,soz:'Bu gece yalnız kalmak istemiyorum… Kalır mısın?',ad,kim:'Yolda kurtardığın kadın',p:kisiP('kiz','yk'+ad,'mutlu'),sec:[['🌙 Geceyi onunla geçir','geceKal'],['🙏 Nazikçe ayrıl, akrabalarına bırak','ayril']]};}
YOL.push({id:'ulak',w:2,kur:()=>{const cs=Object.keys(CITIES);const c=rnd(cs);const R=lordBilgi(c);return {ad:'Yaralı ulak',kim:(CITIES[c]||{}).ad+' ulağı',v:{c},p:kisiP('delikanli','ul'+c,'korkmus',c),anlat:'Yolun kenarında atı ölmüş, omzundan ok yemiş bir ulak yatıyor; göğsünde mühürlü bir kese.',soz:`Bu mektup ${R?window.ekle(R.ad,'ye'):'efendime'} gidecek… Yetiştiremezsem kellem gider. Ne olur…`,
  sec:[['🩹 Yarasını sar, mektubu teslim etmeyi üstlen','al'],['🚶 Geç','gec']]};},
 sec:(k,o)=>{if(k==='gec')return {anlat:'Ulak arkandan inledi.',soz:'Allah seni bildiği gibi yapsın…'};const c=o.v.c;S.lordIliski[c]=clamp((S.lordIliski[c]||0)+8,-100,100);itibarEkle(3);kazan('hitabet',2);
  return {anlat:`Ulağın yarasını sardın, mektubu ${(CITIES[c]||{}).ad} sarayına bir kervanla yolladın. Haber hükümdara ulaştı.`,soz:'Adını söyle de efendime söyleyeyim; bu iyilik unutulmaz!',chg:[[`🤝 ${(CITIES[c]||{}).ad} hükümdarı ile ilişki +8`,true]]};}});
YOL.push({id:'kervan',w:2,kur:()=>({ad:'Tüccar',kim:'Yolda kalmış',p:kisiP('tuccar','kv'+S.gun,'korkmus'),anlat:'Bir kervanın arabası çamura saplanmış; dingili kırılmış.',soz:'Yiğidim, bir el atsan şu dingili kaldırsak… Karşılığını veririm!',
  sec:[['🔧 Yardım et','yardim'],['🚶 Geç','gec']]}),
 sec:(k)=>{if(k==='gec')return {anlat:'Kervan arkanda kaldı.',soz:'(Tüccar söylene söylene çamura gömüldü.)'};S.para+=30;kazan('ticaret',3);return {anlat:'Dingili kaldırıp kamaya bağladınız; kervan yoluna devam etti. Tüccar eline 30 akçe sıkıştırdı.',soz:'Sağ ol! Bir şehirde karşılaşırsak çarşıda sana iyi fiyat veririm.'};}});

/* ---------- yardımcılar ---------- */
function halkGonul161(n){try{if(typeof halkGonulEkle==='function')halkGonulEkle(S.sehir,n);}catch(e){}}
function enYakinSehir(){return S.sehir&&CITIES[S.sehir]?S.sehir:Object.keys(CITIES)[0];}
function haberIpucu(){try{const G=Object.keys(MALLAR).filter(g=>MALLAR[g].kat!=='hediye');for(let d=0;d<20;d++){const g=rnd(G);const cs=Object.keys(CITIES);let ucuz=null,pahali=null;
  cs.forEach(c=>{const st=(S.pazar[c]||{})[g];if(st==null)return;const r=st/Math.max(1,hedef(c,g));if(!ucuz||r>ucuz.r)ucuz={c,r};if(!pahali||r<pahali.r)pahali={c,r};});
  if(ucuz&&pahali&&ucuz.c!==pahali.c&&ucuz.r>1.3&&pahali.r<0.7)return `${window.ekle(CITIES[ucuz.c].ad,'de')} ${MALLAR[g].ad.toLocaleLowerCase('tr')} bolluğu var; ${window.ekle(CITIES[pahali.c].ad,'de')} ise kıtlık çekiliyor.`;}}catch(e){}
 return rnd(['Kuzey yollarında eşkıya çoğalmış; kervanlar yalnız gitmesin.','Sarayda vezirler arası kavga varmış; yakında kelle düşer.','Limana Venedik gemisi yanaşmış; ipek fiyatı düşecek.']);}

/* ---------- ekran ---------- */
function olayHTML(){const o=S.olay161;if(!o)return '';let por='';try{por=portre(Object.assign({},o.p||{tip:'delikanli',seed:o.ad},{konusuyor:true,uid:'ol'}));}catch(e){}
 const sec=(o.sec||[]).map(([t,k,eng],i)=>`<button class="chip" data-a="krl" data-t="ol161" data-k="${k}" ${eng?'disabled':''}>${t}${eng?`<small>${esc(eng)}</small>`:''}</button>`).join('');
 return `<div class="duelfs iknafs sohbetfs ksfs olfs tam68">${window.__fon68?window.__fon68.html(o):fsArka(o.sahne||'meyhane')}<div class="boy68">${window.__boy68?window.__boy68.tam(por):por}</div><div class="dust"><div class="dad2">${esc(o.ad||'')}</div><span class="iktur">${esc([o.kim,o.yerAd].filter(Boolean).join(' · '))}</span></div><div class="sfic">${window.__fon68?window.__fon68.gecen(o):''}<p class="sfinfo">${esc(o.anlat||'')}</p><p class="soz68">${/^\(/.test(o.soz||'')?esc(o.soz):'“'+esc(o.soz||'')+'”'}</p><div class="chips olsec">${sec}</div></div></div>`;}
/* aynı karşılaşma her görülüşten sonra daha geç döner; E.tek olan bir oyunda bir kez çıkar */
function araGun(E,n){const k=(OL().say||{})[E.id]||(OL().son[E.id]!=null?1:0);return E.tek&&k?1e9:n+k*200;}
function olayBaslat(E,yol){const o=E.kur();const pn=S.panel||'';Object.assign(o,{id:E.id,yol:!!yol,sahne:yol?'cadir':(SAHNE[pn]||(pn.startsWith('m_')?SAHNE[pn]||'meyhane':'meyhane')),yerAd:yol?'Yolda':yerAd(),baslik:yol?'Yolda bir karşılaşma':'Şehirde bir an'});
 S.olay161=o;OL().gun=S.gun;OL().son[E.id]=S.gun;const sy=OL().say=OL().say||{};sy[E.id]=(sy[E.id]||0)+1;}
function olayBitir(r,o){const E=(o.yol?YOL:OLAY).find(x=>x.id===o.id)||{};
 if(r.cik){S.olay161=null;S.panel=null;yolDevam(o);kaydet();render();return;}
 if(r.devam){Object.assign(o,{anlat:r.devam.anlat,soz:r.devam.soz,sec:r.devam.sec});if(r.devam.ad){o.ad=r.devam.ad;o.kim=r.devam.kim||o.kim;o.p=r.devam.p||o.p;}kaydet();render();return;}
 if(r.kavga){S.olay161=null;const K=r.kavga;duelloBaslat({ad:K.ad,tip:'kavga',hasar:K.hasar,can:K.can,ek:K.ek||0,odul:0,sure:3.6,yol161:o.yol,sonra161:K.sonra||null,v161:K.v||o.v||null,an154:1});kaydet();render();return;}
 S.olay161=null;S.konusma={fon:o.fon,yer68:o.yer68,yol:o.yol,yerAd:o.yerAd,anlat:r.anlat,soz:r.soz,chg:(r._chg||[]).concat(r.chg||[]),ad:r.ad||o.ad,kim:r.kim||o.kim,p:Object.assign({},r.p||o.p,{ruh:r.ruh||(r.p&&r.p.ruh)||'notr'})};yolDevam(o);kaydet();render();}
function yolDevam(o){if(o&&o.yol&&S.aktif&&S.aktif.durdu){S.aktif.durdu=false;try{zamanla();}catch(e){}}}

/* tıklama */
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='ol161'){const o=S.olay161;if(!o)return true;const E=(o.yol?YOL:OLAY).find(x=>x.id===o.id);if(!E){S.olay161=null;render();return true;}
  const p=snap();let r;try{r=E.sec(d.k,o)||{anlat:'',soz:''};}catch(e){r={anlat:'',soz:'…'};if(window.console)console.error('ol161',e);}
  if(!r.cik&&!r.devam&&!r.kavga)r._chg=fark(p);olayBitir(r,o);return true;}
 return _kt.apply(this,arguments);};
/* ekrana bas */
const _eo=ekranOyun;ekranOyun=function(){const h=_eo.apply(this,arguments);try{if(S.olay161&&!S.duello&&!S.savas&&!S.konusma)return h+olayHTML();}catch(e){}return h;};

/* tetik: bir mekâna her girişte küçük bir ihtimal */
let sonPanel=null;
const engel=()=>!S||S.ekran!=='oyun'||S.mod!=='sehir'||S.aktif||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.huzur||S.tanis||S.hanciKonus||S.dugun||S.ruya||S.parsomen||S.olay161||S.ogretici||S.olum||S.yerOlay||S.mola||S.enc||S.dv67;
const _r=render;render=function(){const rr=_r.apply(this,arguments);let yeni=false;try{if(S&&S.ekran==='oyun'){const pn=S.panel||null;if(pn!==sonPanel){sonPanel=pn;if(pn&&!engel()){
   const ar=aramaOlayi(pn);if(ar){S.olay161=ar;yeni=true;}
   else if(S.gun>=4&&S.gun-OL().gun>=15&&(!window.__yt78||window.__yt78.izin(15))&&Math.random()<0.12){const L=OLAY.filter(E=>E.yer.some(y=>y===pn||(y.startsWith('m_')&&pn===y))&&S.gun-(OL().son[E.id]??-9999)>=araGun(E,40)&&(!E.sart||E.sart()));
    if(L.length){const top=L.reduce((t,E)=>t+(E.w||1),0);let x=Math.random()*top;const E=L.find(E=>(x-=(E.w||1))<0)||L[0];(window.__ol161.cagir||olayBaslat)(E,false);yeni=true;}}}}}}catch(e){if(window.console)console.error('ol161 tetik',e);}
 if(yeni){kaydet();return _r.apply(this,arguments);}return rr;};

/* yolda: eşkıya karşılaşması yoksa ara sıra bir yol olayı */
const _ks=karsilasma;karsilasma=function(){const r=_ks.apply(this,arguments);if(r)return r;
 try{if(S.aktif&&S.aktif.tur==='yol'&&S.gun>=6&&S.gun-OL().gun>=10&&Math.random()<0.09){const L=YOL.filter(E=>S.gun-(OL().son[E.id]??-9999)>=araGun(E,30)&&(!E.sart||E.sart()));if(L.length){const top=L.reduce((t,E)=>t+(E.w||1),0);let x=Math.random()*top;const E=L.find(E=>(x-=(E.w||1))<0)||L[0];(window.__ol161.cagir||olayBaslat)(E,true);return true;}}}catch(e){}
 return false;};

/* kavga sonucu */
const _db=duelloBitir;duelloBitir=function(z){const d=S.duello;if(!d||d.tip!=='kavga')return _db.apply(this,arguments);const p=snap();d.bitti=true;d.zafer=z;let m;
 if(z){kazan('dovus',10);itibarEkle(3);korkuEkle(1);const g=5+Math.floor(Math.random()*20);S.para+=g;m=`${d.ad} yere serildi. Kalabalık bir an sustu, sonra alkışladı. Yerde kalan kesesinden ${g} akçe çıktı.`;}
 else{const k=Math.min(40,Math.round(S.para*0.1));S.para=Math.max(0,S.para-k);kazan('dovus',5);m=`${d.ad} seni yere indirdi. Kalkıp toparlandığında kesenden ${k} akçe eksikti.`;}
 d.sonMetin=m;d.chg=fark(p);};
const _dk=duelloKapat;duelloKapat=function(){const d=S.duello;const r=_dk.apply(this,arguments);
 try{if(d&&d.tip==='kavga'){if(d.sonra161==='kadinGece'&&d.zafer&&d.v161){S.son=null;olayBaslat({id:'kadin',kur:()=>Object.assign({v:d.v161},gece(d.v161.ad))},true);const o=S.olay161;Object.assign(o,gece(d.v161.ad),{v:d.v161,yol:true});kaydet();render();}
  else if(d.sonra161==='kadinGece'&&!d.zafer){/* yenildin: kadın kaçırıldı */S.son={metin:'Adamlar seni yere serip kadını atlarına aldılar. Tozun içinde yalnız kaldın.',chg:d.chg||[]};render();}
  if(d.yol161&&S.aktif&&!S.olay161){S.aktif.durdu=false;try{zamanla();}catch(e){}}}}catch(e){}
 return r;};

/* ---------- kayıp çocuk: haber ve arayış ---------- */
function picGun(){const L=S.pic161;if(!L||!L.length)return;L.forEach(x=>{
 if(x.durum==='gebe'&&S.gun>=x.haber){x.durum='haber';x.cocukAd=adSec(kul(x.c),x.cins);const yas=Math.max(0,Math.floor((S.gun-x.dogum)/365));
  const metin=`Ben ${x.ad}. Hatırlar mısın, yol kenarındaki devrik arabayı, o geceyi? Sana söylemeye cesaret edemedim: senden bir ${x.cins==='e'?'oğlum':'kızım'} oldu. Adını ${x.cocukAd} koydum; ${yas?yas+' yaşında':'daha kundakta'}. ${CITIES[x.c].ad}’dayız. Aramak istersen handa sor; hancı bizi bilir.`;
  try{window.__gl159.gelenEkle({tip:'olay',id:x.kid,ad:x.ad,kim:'Yolda kurtardığın kadın',c:x.c,metin,d:0,p:kisiP('kiz','yk'+x.ad,'notr',x.c),cevapGerek:false,tur:'haber'});}catch(e){}
  toast(`📨 Bir ulak sana mühürsüz bir mektup getirdi. ${S.ev2?'Evinde':'Handaki odanda'} okuyabilirsin.`);gunlukYaz(`Bir kadından haber geldi: ${ekTR(CITIES[x.c].ad,'de')} bir çocuğun varmış.`);}});}
function aramaOlayi(pn){const L=S.pic161;if(!L||pn!=='han')return null;const x=L.find(x=>x.durum==='haber'&&x.c===S.sehir&&(S.gelen||[]).some(g=>g.id===x.kid&&g.okundu));if(!x)return null;
 const yas=Math.floor((S.gun-x.dogum)/365);const evVar=!!(S.ev2);const oda=window.__ev159?window.__ev159.odaDolu()<window.__ev159.odaKap():evVar;
 return {id:'arama',arama:x.kid,yol:false,sahne:'meyhane',yerAd:yerAd(),baslik:'Kayıp bir iz',ad:x.cocukAd,kim:`${yas>0?yas+' yaşında':'kundakta'} · annesi ${x.ad}`,p:kisiP(x.cins==='e'?'delikanli':'kiz','cc'+x.cocukAd,'notr',x.c),
  anlat:`Hancıya ${ekTR(x.ad,'yi')} sordun. Seni şehrin kenarında, çeşmenin yanındaki küçük bir eve götürdü. ${yas<4?`Kapıyı ${x.ad} açtı; kucağında gözleri tıpkı seninkiler gibi bir çocuk vardı.`:`Kapıyı ${yas} yaşlarında bir çocuk açtı; gözleri tıpkı seninkiler.`}`,soz:yas<4?`(${x.ad}) Geldin… Gelmezsin sanmıştım. Bak, bu ${x.cocukAd}.`:x.cins==='e'?'Sen kimsin? Annem içeride… Anne! Kapıda bir yabancı var!':'Sen kimsin? Annem içeride… Anne! Kapıda bir yabancı var!',
  sec:[['🏠 Yanına al: soyunu taşısın','al',!evVar?'önce bir ev gerekir':!oda?'evde boş oda yok':''],['💰 Annesine para bırak, uzaktan kolla (100 akçe)','para',S.para<100?'paran yok':''],['🚶 Uzaktan bak ve git','git']]};}
OLAY.push({id:'arama',yer:[],w:0,kur:()=>({}),sec:(k,o)=>{const x=(S.pic161||[]).find(x=>x.kid===o.arama);if(!x)return {anlat:'',soz:''};
 if(k==='git'){x.durum='haber';return {anlat:'Kapının önünde bir süre durdun, sonra döndün. Belki bir gün…',soz:'(Arkandan kapı kapandı.)'};}
 const A=window.__as9&&window.__as9.A9&&window.__as9.A9();
 if(k==='para'){S.para-=100;x.durum='bulundu';try{A.gc=A.gc||[];A.gc.push({id:'gc'+x.kid,ad:x.cocukAd,cins:x.cins,dogum:x.dogum,anne:x.ad,c:x.c,durum:'uzakta'});}catch(e){}
  return {anlat:`${x.ad} parayı ağlayarak aldı. ${x.cocukAd} artık senin gizli çocukların arasında; ara sıra haber alacaksın.`,soz:'Bize kızmadın… Bu yeter. Onu sana layık büyüteceğim.',ad:x.ad,kim:'Çocuğunun annesi',p:kisiP('kiz','yk'+x.ad,'mutlu',x.c)};}
 x.durum='bulundu';S.cocuklar=S.cocuklar||[];S.cocuklar.push({ad:x.cocukAd,cins:x.cins,dogum:x.dogum,anne:x.ad,disari161:true});const kucuk=S.gun-x.dogum<4*365;
 return {anlat:`${ekTR(x.cocukAd,'yi')} evine götürdün. Artık soyunu taşıyor; bir gün vârisin olabilir. Şehirde dedikodusu yapılacak elbet.`,soz:kucuk?'(Annesi) Ona iyi bak. Adını ben koydum, değiştirme.':'Baba… Sana böyle diyebilir miyim?',chg:[['👶 Çocukların arasına katıldı',true]]};}});

/* hedef şeridinde arayış */
const _ah=aktifHedef;aktifHedef=function(){try{const x=(S.pic161||[]).find(x=>x.durum==='haber'&&(S.gelen||[]).some(g=>g.id===x.kid&&g.okundu));if(x&&S.mod==='sehir'&&S.sehir!==x.c||x&&S.mod!=='sehir')return {i:'👶',m:`${CITIES[x.c].ad}: çocuğunu ara`,ip:`${x.ad} handa sorulursa bulunur.`};if(x)return {i:'👶',m:'Handa çocuğunu sor',ip:`${x.ad} bu şehirde.`};}catch(e){}return _ah.apply(this,arguments);};

/* ---------- ULAK: tanıştığın lordlara mektup ---------- */
const UQ=()=>S.ulak161=S.ulak161||[];
window.lordBilgi=lordBilgi; function lordBilgi(c){let R=null;try{R=window.__t152&&window.__t152.rulerOf(c);}catch(e){}if(R)return R;const E=CITY_EK[c]||{};return E.lord?{id:'l_'+c,ad:E.lord,unvan:(E.unvan||'Bey')+' · '+((CITIES[c]||{}).ad||'')}:null;}
const lordlar=()=>{const K=new Set([...Object.keys(S.kabulGun||{}),...Object.keys(S.lordIliski||{}).filter(c=>S.lordIliski[c]),]);
 return [...K].filter(c=>CITIES[c]).map(c=>{const R=lordBilgi(c);return R?{c,R,il:S.lordIliski[c]||0}:null;}).filter(Boolean).sort((a,b)=>b.il-a.il);};
const ULT={hurmet:{ad:'✉ Hürmet mektubu',ek:0,il:2,s:'selam ve saygı'},hediye:{ad:'🎁 Armağanla',ek:150,il:6,s:'+150 akçelik armağan'},haber:{ad:'📰 Haber iste',ek:0,il:0,s:'çarşı ve savaş haberi'},hizmet:{ad:'🛡 Hizmet teklif et',ek:0,il:3,s:'kılıcını sun'},tehdit:{ad:'⚠ Gözdağı ver',ek:0,get il(){return -8+4*(window.__bcV?window.__bcV('Kara mektup'):0);},s:'korku artar, ilişki düşer'}};
function ucretL(c){try{return window.__mk159&&typeof ucret==='function'?ucret(c):15+mesafe161(c)*6;}catch(e){return 15+mesafe161(c)*6;}}
function mesafe161(c){if(!c||c===S.sehir)return 1;try{return Math.max(1,yolBilgi(c).g||3);}catch(e){return 4;}}
function lordHTML(){const L=lordlar(),dis=S.aktif?'disabled':'';const sec=UI.ulakLord;
 if(sec&&CITIES[sec]){const x=L.find(x=>x.c===sec)||(lordBilgi(sec)?{c:sec,R:lordBilgi(sec),il:S.lordIliski[sec]||0}:null);if(!x)return '';const u=15+mesafe161(sec)*6;const yolda=UQ().find(m=>m.c===sec);
  return `<div class="lordalt"><button class="chip" data-a="krl" data-t="ul161" data-k="liste">←</button><b>👑 ${esc(x.R.ad)}</b></div><p class="note">${esc(x.R.unvan||'')} · ${esc(CITIES[sec].ad)} · 🤝 ilişki ${x.il}</p>`+
   (yolda?`<p class="note">🕊 Ulağın yolda · cevap ~${Math.max(0,yolda.g-S.gun)} gün sonra</p>`:`<div class="chips tilegrid">${Object.entries(ULT).map(([k,t])=>{const top=u+t.ek;const eng=S.para<top?'paran yetmez':k==='hizmet'&&nam()<1?'Nam: Tanınan gerek':'';return `<button class="chip" data-a="krl" data-t="ul161" data-k="yaz" data-n="${sec}|${k}" ${dis||eng?'disabled':''}>${t.ad}<small>${eng||top+' akçe · '+t.s}</small></button>`;}).join('')}</div>${window.__ak99?window.__ak99.siyasiNot(sec):''}`);}
 if(!L.length)return '<p class="note">👑 Henüz huzuruna çıktığın bir hükümdar yok. Lordun salonunda huzura çıktıkların burada görünür.</p>';
 return `<p class="note">🕊 Ulağın mektubunu hükümdara ulaştırır; cevap yol süresinin iki katı kadar sonra ${S.ev2?'evine':'handaki odana'} gelir.</p><div class="chips tilegrid">${L.slice(0,9).map(x=>{const yolda=UQ().some(m=>m.c===x.c);return `<button class="chip" data-a="krl" data-t="ul161" data-k="sec" data-n="${x.c}">👑 ${esc(x.R.ad)}<small>${esc(CITIES[x.c].ad)} · 🤝 ${x.il}${yolda?' · 🕊 yolda':''}</small></button>`;}).join('')}</div>`;}
/* mektup menüsünün başına: Hanımlar / Lordlar */
const _mh=mektupHTML_al();function mektupHTML_al(){try{return window.__mk159.mektupHTML;}catch(e){return null;}}
function ulakHTML(){const t=UI.ulak161||'lord';const bas=`<div class="chips tilegrid k2 ulsek"><button class="chip ${t==='lord'?'on':''}" data-a="krl" data-t="ul161" data-k="tab" data-n="lord">👑 Lordlar</button><button class="chip ${t==='k'?'on':''}" data-a="krl" data-t="ul161" data-k="tab" data-n="k">🌹 Tanıdıklar</button></div>`;
 return bas+(t==='lord'?lordHTML():(window.__mk159?window.__mk159.mektupHTML():''));}
window.__ul161={ulakHTML,lordlar};
/* evdeki "Elçi yolla" ve han odasındaki "Elçi işleri" artık Ulak menüsü */
const _py=PANEL_YAP.evim;PANEL_YAP.evim=function(){let h=_py.apply(this,arguments);try{if(UI.evSek==='yolla'||UI.evSek==='elci'){const i=h.indexOf('</div>')+6;h=h.slice(0,i).replace(/✉ Elçi yolla|✉ Elçi işleri/,'🕊 Ulak')+ulakHTML();}}catch(e){}return h;};
try{const _hh=hanHTML;hanHTML=function(){let h=_hh.apply(this,arguments);try{if(UI.hanSek==='oda'&&UI.hanOdaSek==='elci'){const i=h.indexOf('</div>')+6;h=h.slice(0,i).replace('✉ Elçi işleri','🕊 Ulak')+ulakHTML();}}catch(e){}return h;};}catch(e){}
const _kt2=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='ul161'){
  if(d.k==='tab'){UI.ulak161=d.n;UI.ulakLord=null;}
  else if(d.k==='sec')UI.ulakLord=d.n;else if(d.k==='liste')UI.ulakLord=null;
  else if(d.k==='yaz'){const [c,k]=String(d.n).split('|');const t=ULT[k];if(!t||UQ().some(m=>m.c===c))return true;const top=15+mesafe161(c)*6+t.ek;if(S.para<top)return true;S.para-=top;if(k==='tehdit')korkuEkle(2);
   const q={c,k,g:S.gun+mesafe161(c)*2+1};UQ().push(q);if(window.__ak99)window.__ak99.siyasi(q);toast(`🕊 Ulağın ${CITIES[c].ad} yoluna çıktı.`);kaydet();}
  render();return true;}
 /* lord mektubu okununca ilişki değişimini göster */
 if(a==='krl'&&d&&d.t==='gl159'&&d.k==='oku'){const g=(S.gelen||[]).find(x=>x.no===+d.n);const r=_kt2.apply(this,arguments);try{if(g&&g.tur==='lord'&&S.konusma&&g.il){S.konusma.chg=(S.konusma.chg||[]).concat([[`🤝 İlişki ${g.il>0?'+':''}${g.il} (${S.lordIliski[g.id]||0})`,g.il>0]]);render();}}catch(e){}return r;}
 return _kt2.apply(this,arguments);};
const CEVAP={hurmet:['Mektubunu aldık; hürmetine hürmetle karşılık veririz. Yolun açık olsun.','Sözlerin hoşumuza gitti. Divanımızda adın iyilikle anılıyor.'],hediye:['Armağanın hazinemize girdi; böyle cömert dostlar az bulunur.','Gönderdiğin hediye için teşekkür ederiz. Bir gün bu iyiliği öderiz.'],hizmet:['Kılıcını bize sunman makbule geçti. Huzuruma gel, konuşalım.','Teklifini divanda okuttum. Sana uygun bir iş bulunursa haber gönderirim.'],tehdit:['Bize gözdağı vermek ha? Ulağını sağ bıraktık; bir dahakine bırakmayız.','Mektubunu okuyunca güldük. Adın artık defterimizde kara mürekkeple yazılı.']};
function ulakGun(){const Q=UQ();if(!Q.length)return;for(let i=Q.length-1;i>=0;i--){const m=Q[i];if(S.gun<m.g)continue;Q.splice(i,1);const R=lordBilgi(m.c);if(!R)continue;if(m.yak&&window.__ak99){window.__ak99.yakSiyasi(m);continue;}/* yolda yakalandı (oyun_99) */
 const t=ULT[m.k]||ULT.hurmet;let il=t.il;if(m.k==='hizmet'&&(S.lordIliski[m.c]||0)<20)il=1;S.lordIliski[m.c]=clamp((S.lordIliski[m.c]||0)+il,-100,100);
 const metin=m.k==='haber'?'İstediğin haberi yazıyorum: '+haberIpucu():rnd(CEVAP[m.k]||CEVAP.hurmet);
 try{window.__gl159.gelenEkle({tip:'lord',id:m.c,ad:R.ad,kim:R.unvan||'Hükümdar',c:m.c,metin,d:0,p:{tip:'lord',kul:kul(m.c),seed:m.c+'lord',ruh:il<0?'kizgin':'notr'},cevapGerek:false,tur:'lord',il});}catch(e){}}
 toast('🕊 Bir hükümdardan cevap geldi.');}
const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'){picGun();ulakGun();}}catch(e){if(window.console)console.error('ol161 gün',e);}return r;};

/* stil */
try{const st=document.createElement?document.createElement('style'):null;if(st){st.textContent=`.olfs .olsec{display:grid;grid-template-columns:1fr;gap:6px;margin:10px 4px 4px}.olfs .olsec .chip{min-height:44px;font-size:15px;justify-content:flex-start;text-align:left;padding:8px 12px}.olfs .olsec .chip small{display:block;font-size:11px;opacity:.75}.ulsek{margin:4px 0 6px!important}`;document.head&&document.head.appendChild(st);}}catch(e){}
/* 164: Mülk ekranı tek sayfa: vakıf eserleri ayrı bir alt ekranda */
PANEL_YAP.mulk=()=>{const c=S.sehir;try{if(UI.mulkSek==='vakif')return `<div class="lordalt"><button class="chip" data-a="krl" data-t="mk164" data-k="">←</button><b>🏛 Vakıf eserleri</b></div><div class="sec">${vakifHTML(c)}</div>`;
 const n=((S.vakif&&S.vakif[c])||[]).length;return `<div class="sec">${emlakSehirHTML(c)}</div><div class="chips tilegrid k2"><button class="chip" data-a="krl" data-t="mk164" data-k="vakif">🏛 Vakıf eserleri<small>${n?n+' eserin var':'çeşme, cami, külliye…'}</small></button></div>`;}catch(e){return '<p class="note">Mülk bilgisi yok.</p>';}};
PANEL_ON.push(k=>{if(k!=='mulk')UI.mulkSek=null;});
{const _k3=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='mk164'){UI.mulkSek=b.dataset.k||null;render();try{window.scrollTo(0,0);}catch(e){}return true;}return _k3.apply(this,arguments);};}
window.__ol161={OLAY,YOL,olayBaslat,aramaOlayi,picGun,ulakGun};
})();

