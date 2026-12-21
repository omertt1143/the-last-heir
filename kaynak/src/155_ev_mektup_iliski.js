/* ================= ADIM 159y: EV ve ODALAR, ELÇİYLE MEKTUP, GECE BULUŞMASI, GİZLİ İŞLER KALKTI (lordun salonuna taşındı) ================= */
(function(){
const EVS=[{ad:'Küçük ev',oda:3,f:3000},{ad:'Ahşap konak',oda:5,f:9000},{ad:'Taş konak',oda:7,f:22000},{ad:'Köşk',oda:10,f:50000}];
const HAREMLIK_F=12000,CALISMA_F=4000,KIRA_G=4,KIRA_ODA=4;/* 162: kiralık ev — evlenmek ve çocuk için yeter; tadilat için satın alınmalı */
const evAd=e=>e.kira?'Kiralık ev':EVS[e.sv].ad;const TADAD={oda:'yeni oda',buyut:'büyütme',harem:'haremlik',calisma:'çalışma odası'};
const fm=n=>Math.round(n).toLocaleString('tr-TR');
function EV(){return S.ev2||null;}
function odaKap(){const e=EV();if(!e)return 0;return Math.max(0,e.oda-2);} /* yatak odası + selamlık dışındaki odalar çocuklara */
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
  if(k==='kira'&&!e&&S.para>=KIRA_G*7){S.ev2={c,sv:0,oda:KIRA_ODA,harem:false,kira:true,gecik:0};m=`${ekTR(CITIES[c].ad,'de')} küçük bir ev kiraladın (günlük ${KIRA_G} akçe). Artık bir yuvan var; evlenebilir, aile kurabilirsin.`;}
  else if(k==='satinal'&&e&&e.kira&&e.c===c&&S.para>=EVS[0].f){S.para-=EVS[0].f;e.kira=false;e.gecik=0;e.sv=0;e.oda=Math.max(e.oda,EVS[0].oda);m=`Ev sahibiyle anlaştın: kiraladığın ev artık senin. Tapusu sandığında.`;itibarEkle(5);}
  else if(k==='birak'&&e&&e.kira&&!S.es){S.ev2=null;m='Kiraladığın evi boşalttın.';}
  else if(e&&e.kira&&['oda','buyut','harem','calisma'].includes(k)){toast('🔑 Kiralık evde tadilat yapılmaz; önce evi satın al.');}
  else if(k==='al'&&!e&&S.para>=EVS[0].f){S.para-=EVS[0].f;S.ev2={c,sv:0,oda:EVS[0].oda,harem:false};m=`${ekTR(CITIES[c].ad,'de')} bir ev aldın. Artık burada yaşıyorsun; evlenebilir, aile kurabilirsin.`;}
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
{const _et=evlilikTeklif;evlilikTeklif=function(k){if(!EV()&&!S.es){return 'Evlenmek için önce bir evin olmalı. Bir şehrin Mülk bölümünden ev al; sonra gel.';}return _et.apply(this,arguments);};}
/* çocuk için boş oda şart */
{const _cg=cocukGun;cocukGun=function(){gocEt();const e=EV();if(S.es&&e&&odaDolu()>=odaKap()){const sahte={ad:'__',cins:'e',dogum:S.gun};S.cocuklar=(S.cocuklar||[]).concat([sahte]);try{return _cg.apply(this,arguments);}finally{S.cocuklar=S.cocuklar.filter(x=>x!==sahte);if(S.gun%90===0&&!S.odaUyari){S.odaUyari=S.gun;toast('🏠 Evde boş oda yok; yeni çocuk için eve oda ekle.');}}}return _cg.apply(this,arguments);};}
/* ikinci eş için haremlik */
if(window.__as9&&window.__as9.islem){const X=window.__as9,_is=X.islem;X.islem=function(d){
  if(d.k==='ac'||d.k==='geri'||d.k==='kapat'){S.aw=null;if(S.panel==='lord')UI.lordSek='kisi';kaydet();render();try{window.scrollTo(0,0);}catch(e){}return;}
  if(d.k==='haremAl'){const e=EV();if(!e||!e.harem){toast('🏰 İkinci eş için evinde haremlik olmalı (Mülk → Evin).');return;}}
  const r=_is.apply(this,arguments);
  try{if(d.k==='eylem'&&d.key){const A=A9(),s=A&&A.sv[d.key];if(s)s.sonE={e:d.e,g:S.gun};}}catch(e){}return r;};}
/* gizli işler şehir düğmesi kalksın */
for(let i=SEHIR_EK.length-1;i>=0;i--){try{if(/data-a="as9"/.test(SEHIR_EK[i]('istanbul')||'')||String(SEHIR_EK[i]).indexOf('as9')>=0)SEHIR_EK.splice(i,1);}catch(e){}}

/* ---------- LORDUN SALONU: hanımlar burada, kiminle ne yaptığın belli ---------- */
const EAD={tanis:'selamlaştınız',mektup:'mektup',hediye:'hediye',bulus:'gece buluşması',kes:'ayrıldınız'};
PANEL_EK.push({k:'lord',yer:'son',f:()=>{const A=A9();if(!A||!window.__as9.hedefler)return '';let L=[];try{L=window.__as9.hedefler(S.sehir)||[];}catch(e){}if(!L.length)return '';
 return `<div class="chips">${L.map(t=>{const s=A.sv[t.key];const ad=s&&s.tanis?s.ad:'Bir hanım';const dur=!s||!s.tanis?'henüz tanışmadınız':`❤ ${s.gonul}${s.risk?' · risk %'+s.risk:''}${s.sonE?' · son: '+EAD[s.sonE.e]+', '+gunOnce(s.sonE.g):''}`;return `<button class="chip" data-a="as9" data-k="sev" data-key="${t.key}">🌹 ${esc(ad)}<small>${esc(t.kim)} · ${dur}</small></button>`;}).join('')}</div>`;}});
/* evlenilebilir kişilerin düğmesi: adı, gönül, son görüşme */
{const _kh=kisilerHTML;kisilerHTML=function(){let h=_kh.apply(this,arguments);try{h=h.replace(/(<button class="chip" data-a="sohbetAc" data-id="([^"]+)"[^>]*>)([\s\S]*?)<\/button>/g,(m,ac,id,ic)=>{const k=S.kisiler.find(x=>x.id===id);if(!k||!k.tanis)return m;const sm=ic.match(/<small>[\s\S]*<\/small>/);const ek=`❤ ${k.gonul}${k.son!=null&&k.son>0?' · son: '+gunOnce(k.son):''}`;return `${ac}💬 ${esc(k.ad)} · ${esc(k.kim)}<small>${ek}${sm&&/zaten|gerek/.test(sm[0])?' · '+sm[0].replace(/<\/?small>/g,''):''}</small></button>`;});}catch(e){}return h;};}

/* ---------- GECE BULUŞMASI (evlenilebilir kişilerle) ---------- */
{const _ss=sohbetSec;sohbetSec=function(sec){const sh=S.sohbet,k=sh&&S.kisiler.find(x=>x.id===sh.id);
 if(sec==='gece'&&k){if(k.gonul<60||(k.gece||0)>S.gun)return null;k.gece=S.gun+30;const p=snap();const yakalan=Math.random()<(k.tur==='lord'?0.25:0.12)-Math.min(0.08,(S.beceri.izsurme||0)/5000);let m,soz;
  if(yakalan){k.gonul=clamp(k.gonul-4,0,100);itibarEkle(-6);if(k.tur==='lord'){S.lordIliski[k.sehir]=clamp((S.lordIliski[k.sehir]||0)-10,0,100);}m='Bahçe kapısında bir bekçi sizi gördü; dedikodu yayılacak.';soz='Gitmelisin, çabuk! Biri bizi gördü…';}
  else{k.gonul=clamp(k.gonul+10,0,100);m='Ay ışığında, çeşmenin başında buluştunuz. Kimse görmedi.';soz=rnd(['Seni beklerken her ses ürküttü beni… ama geldin.','Böyle gizli gizli daha ne kadar? Bir gün babamın kapısını çalacak mısın?','Ay bu gece senin için doğmuş gibi.']);}
  kazan('hitabet',3);S.konusma={anlat:m,soz,chg:fark(p).concat([[`💗 Gönül ${yakalan?'−4':'+10'} (${k.gonul}/100)`,!yakalan]]),ad:k.ad,kim:k.kim,p:{tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:yakalan?'kizgin':'mutlu'}};S.sohbet=null;return null;}
 return _ss.apply(this,arguments);};}
{const _sh=sohbetHTML;sohbetHTML=function(){let h=_sh.apply(this,arguments);try{const sh=S.sohbet;if(!sh||sh.tur!=null||sh.sonuc)return h;const k=S.kisiler.find(x=>x.id===sh.id);if(!k||!k.tanis||k.evli||k.cins!=='k'&&S.cins!=='kadin')return h;
  const bek=(k.gece||0)>S.gun,kap=k.gonul<60||bek;const bt=`<button class="chip" data-a="sohbetSec" data-k="gece" ${kap?'disabled':''}>🌙 Gece buluşması<small>${k.gonul<60?'gönül 60 gerek':bek?'yakında tekrar':'gönül +10 · görülürsen dedikodu'}</small></button>`;
  const i=h.lastIndexOf('</div>',h.lastIndexOf('<button class="go"'));if(h.indexOf('class="chips tilegrid"')>=0)h=h.replace(/(<div class="chips tilegrid">[\s\S]*?)(<\/div>)/,'$1'+bt+'$2');}catch(e){}return h;};}

/* ---------- ELÇİYLE MEKTUP ---------- */
function kadinlar(){const L=[];(S.kisiler||[]).forEach(k=>{if(k.tanis&&(k.cins==='k'||S.cins==='kadin'&&k.cins==='e'))L.push({tip:'k',id:k.id,ad:k.ad,kim:k.kim,c:k.sehir,gonul:k.gonul,es:S.es===k.id});});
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
 const e=EV(),n=okunmamis();if(n&&e&&S.sehir!==e.c&&(S.gun%5===0||S.mekHaber===S.gun))toast(`📨 ${CITIES[e.c].ad}'daki evinde ${n} okunmamış mektup var.`);}
window.__gl159={GL,okunmamis,gelenEkle};
{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'){gocEt();kiraGun();mektupGun();mektupGun2();tadilatGun();}}catch(e){if(window.console)console.error('mk159',e);}return r;};}
{const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&!S.konusma&&S.mekKuyruk&&S.mekKuyruk.length&&!S.savas&&!S.duello&&!S.sohbet&&!S.tanis&&!S.huzur&&!S.dugun&&!S.aktif)S.konusma=S.mekKuyruk.shift();}catch(e){}return _r.apply(this,arguments);};}
function kiraGun(){const e=EV();if(!e||!e.kira)return;if(S.para>=KIRA_G){S.para-=KIRA_G;e.gecik=0;S.kiraTop=(S.kiraTop||0)+KIRA_G;return;}
 e.gecik=(e.gecik||0)+1;if(e.gecik===3)toast('🔑 Ev sahibi kirayı soruyor; kesen boş.');
 if(e.gecik>=10){if(S.es){const es=S.kisiler.find(x=>x.id===S.es);if(es)es.gonul=clamp(es.gonul-15,0,100);e.gecik=0;const t='🔑 Ev sahibi kapıya dayandı, komşular duydu; eşin utandı (gönül −15). Kira borcu silindi ama adın çıktı.';itibarEkle(-10);gunlukYaz(t);toast(t);}else{S.ev2=null;const t='🔑 Kirayı ödeyemedin; ev sahibi seni evden çıkardı.';gunlukYaz(t);toast(t);}}}
function tadilatGun(){const e=EV();if(!e||!e.tadilat||S.gun<e.tadilat.bit)return;const k=e.tadilat.k;e.tadilat=null;let m='';
 if(k==='oda'){e.oda++;m=`Yeni oda hazır: evin artık ${e.oda} oda.`;}else if(k==='buyut'){e.sv++;e.oda=Math.max(e.oda,EVS[e.sv].oda);itibarEkle(10*e.sv);m=`Tadilat bitti! Evin artık bir ${EVS[e.sv].ad} (${e.oda} oda).`;}else if(k==='harem'){e.harem=true;m='Haremlik bölümü tamamlandı; ikinci bir eş alabilirsin.';}else if(k==='calisma'){e.calisma=true;m='Çalışma odan hazır: yazı masası, raflar, kilitli sandık.';}
 gunlukYaz('🏠 '+m);toast('🏠 '+m);}
{const _b=bitir;bitir=function(){const a=S.aktif;if(a&&a.tur==='evdinlen'){S.aktif=null;enerjiYenile(100);S.can=Math.min(100,(S.can??100)+20*a.gun);let m=`${a.gun} gün evinde kaldın; sobanın başında dinlendin.`;const es=S.es&&S.kisiler.find(x=>x.id===S.es);if(es){es.gonul=clamp(es.gonul+2*a.gun,0,100);m+=` ${es.ad} seni evde gördüğüne sevindi.`;}if(S.asker&&S.asker.moral!=null)S.asker.moral=clamp(S.asker.moral+2*a.gun,0,100);S.son={metin:m,chg:fark(a.prev)};kaydet();render();return;}return _b.apply(this,arguments);};}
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
try{const st=document.createElement('style');st.textContent='.mkkart{margin:6px 0;padding:7px 9px;border-radius:12px;background:rgba(0,0,0,.25);border:1px solid rgba(201,162,74,.3)}.mkbas b{display:block;font-size:14px}.mkbas small{font-size:11.5px;opacity:.8}.mkkart .chips{margin:5px 0 0!important}.mkkart .chip{min-height:52px!important}.evsec .chips{margin-top:4px}.tadilat{margin:6px 0;padding:7px 10px;border-radius:10px;background:rgba(200,140,40,.15);border:1px dashed #c9a24a;font-size:13px}.tadilat .bar{display:block;height:7px;margin-top:5px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden}.tadilat .bar i{display:block;height:100%;background:#c9a24a}.mkkart.yeni{border-color:#e8c25a;box-shadow:0 0 0 1px #e8c25a55}body #app .win .lordalt2 .chip small,body #app .win .lordalt2 .chip small[data-uzun]{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}body #app .mkkart .chip small,body #app .evsec .chip small,body #app .mkkart small[data-uzun],body #app .evsec small[data-uzun]{display:block!important;font-size:10.5px!important;opacity:.85}';document.head.appendChild(st);}catch(e){}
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
