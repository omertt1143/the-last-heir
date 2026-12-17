/* ================= ADIM 174: CANLI EKONOMİ — haritada gördüğün şey fiyatı değiştirir =================
   • Haritadaki kervanlar gerçek mal taşır: bol olan şehirden alır, kıt olan şehre götürür. Varınca o mal ucuzlar.
   • Çete yakınından geçen kervan yağmalanabilir; mal gitmez, fiyat yükselir.
   • Ordular geçtiği şehrin ambarını boşaltır (buğday, et). Şehir el değiştirirse ambarlar boşalır, sınır şehirlerinde kılıç/at aranır.
   • Pazarda "Çarşı haberleri" şeridi: ne oldu, hangi mal ▲/▼. Fırsatı sen kollarsın. */
(function(){
if(typeof window==='undefined'||window.__ce174||typeof pazarGun!=='function')return;window.__ce174=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__ceTmp=fab(f);try{(0,eval)(ad+'=window.__ceTmp');}catch(e){}}
let _sd=7777;const R=()=>{_sd=(_sd+0x6D2B79F5)>>>0;let t=_sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const Q=()=>{S.ce174=S.ce174||{f:{},g:{},m:{},of:{},h:[],log:0};const D=S.ce174;D.h=D.h||[];return D;};
const malAd=g=>MALLAR[g].ad.toLowerCase();
const TASIN=()=>Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel);
function haber(c,g,yon,metin){const D=Q();if(D.h.some(x=>x.c===c&&x.g===g&&x.gun>=S.gun-2))return;D.h.unshift({gun:S.gun,c,g,yon,metin});D.h=D.h.slice(0,14);
 try{if(S.ekran==='oyun'&&S.sehir===c&&!S.aktif)gunlukYaz('Çarşıda duyuldu: '+metin);}catch(e){}}
/* kervan yük seçimi: çıkış şehrinde bol, varış şehrinde kıt olan mal */
function yukSec(p){const P=S.pazar[p.from],Pd=S.pazar[p.to];if(!P||!Pd)return;let en=null,es=-1e9;
 TASIN().forEach(g=>{const ho=hedef(p.from,g),hd=hedef(p.to,g),ro=P[g]/ho,rd=Pd[g]/hd;if(ro<1.05)return;const s=ro-rd+R()*0.25;if(s>es){es=s;en=g;}});
 const D=Q();if(!en){D.g[p.id]=null;D.m[p.id]=0;return;}
 const ho=hedef(p.from,en),m=Math.max(0,Math.min((P[en]-ho)*0.35,ho*0.35));P[en]-=m;D.g[p.id]=en;D.m[p.id]=m;p.yuk=malAd(en);}
function kervanlar(){const N=S.npc169;if(!N||!N.kv)return;const D=Q();
 N.kv.forEach(p=>{const eski=D.f[p.id];
  if(eski===undefined){D.f[p.id]=p.from;yukSec(p);return;}
  if(eski!==p.from){/* vardı: p.from yeni şehir */const g=D.g[p.id],m=D.m[p.id]||0,c=p.from;
   if(g&&m>0&&S.pazar[c]){const r0=fiyat(c,g);S.pazar[c][g]+=m;const r1=fiyat(c,g);if(r0-r1>=MALLAR[g].b*0.08)haber(c,g,-1,`${ekle(CITIES[c].ad,'ye')} ${malAd(g)} kervanı vardı; ${malAd(g)} ucuzladı.`);}
   D.f[p.id]=p.from;yukSec(p);return;}
  /* yolda: çete yakınsa yağma */
  const g=D.g[p.id];if(!g||!(D.m[p.id]>0)||!S.ceteler)return;const A=CITIES[p.from],B=CITIES[p.to];if(!A||!B)return;const x=A.x+(B.x-A.x)*p.t,y=A.y+(B.y-A.y)*p.t;
  const C=S.ceteler.find(c=>!c.olu&&Math.hypot(c.x-x,c.y-y)<3.5&&c.sayi>p.sayi*0.8);
  if(C&&R()<0.35){D.m[p.id]=0;p.yuk='(yağmalandı) '+malAd(g);haber(p.to,g,1,`${C.ad} çetesi ${malAd(g)} kervanını yağmaladı; ${ekle(CITIES[p.to].ad,'ye')} ${malAd(g)} gitmiyor.`);}});}
/* ordular geçtiği yerin ambarını boşaltır */
function ordular(){const N=S.npc169;if(!N||!N.or)return;const D=Q();
 N.or.forEach(p=>{const eski=D.of[p.id];D.of[p.id]=p.from;if(eski===undefined||eski===p.from)return;const c=p.from,P=S.pazar[c];if(!P)return;
  ['bugday','et'].forEach(g=>{if(P[g]==null)return;const once=fiyat(c,g);P[g]=Math.max(0,P[g]-Math.min(P[g]*0.45,p.sayi*0.04));if(g==='bugday'&&fiyat(c,g)-once>=MALLAR[g].b*0.1){let kim='Bir ordu';try{kim=(KUL_AD[p.kul]||'Bir')+' ordusu';}catch(e){}haber(c,'bugday',1,`${kim} ${ekle(CITIES[c].ad,'den')} geçti, ambarları boşalttı; buğday pahalandı.`);}});});}
/* şehir el değiştirince: ambarlar boş, sınırda silah aranır */
function savaslar(){const L=S.dunyaLog156||[];const D=Q();if(!L.length)return;const mx=Math.max(...L.map(x=>x.gun));if(!D.logK){D.logK=1;D.log=mx;return;}const yeni=L.filter(x=>x.gun>(D.log||0));D.log=Math.max(D.log||0,mx);if(!yeni.length)return;
 yeni.slice(0,3).forEach(x=>{const c=x.c;if(!S.pazar[c])return;['bugday','et','zeytinyagi'].forEach(g=>{if(S.pazar[c][g]!=null)S.pazar[c][g]*=0.3;});
  if(!sokBul(c,'bugday'))S.sok.push({c,g:'bugday',tip:'kitlik',son:S.gun+14,bas:S.gun,metin:`${CITIES[c].ad} kuşatmadan yeni çıktı; ambarlar boş, buğday kıt.`});
  haber(c,'bugday',1,`${CITIES[c].ad} el değiştirdi; ambarlar boş, buğday çok pahalı.`);
  const kom=Object.keys(CITIES).filter(k=>k!==c&&Math.hypot(CITIES[k].x-CITIES[c].x,CITIES[k].y-CITIES[c].y)<22).slice(0,3);
  kom.forEach((k,i)=>{const g=['kilic','at','demir'][i%3];if(MALLAR[g]&&!sokBul(k,g)){S.sok.push({c:k,g,tip:'talep',son:S.gun+18,bas:S.gun,metin:`${CITIES[c].ad} düştü, sınır tetikte: ${ekle(CITIES[k].ad,'de')} ${malAd(g)} aranıyor.`});haber(k,g,1,`Sınırda savaş: ${ekle(CITIES[k].ad,'de')} ${malAd(g)} aranıyor, fiyatı yükseliyor.`);}});});}
/* eski şok olayları da haber şeridine düşsün */
function soklar(){const D=Q();(S.sok||[]).forEach(s=>{if(s.bas===S.gun)haber(s.c,s.g,s.tip==='bolluk'?-1:1,s.metin);});}
bagla('pazarGun',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.pazar){kervanlar();ordular();savaslar();soklar();}}catch(e){if(window.console)console.error('ce174',e);}return r;});
/* ---- pazarda çarşı haberleri ---- */
function seritHTML(){const D=Q(),c=S.sehir;const yakin=k=>k===c||(typeof komsular==='function'&&komsular(c).includes(k));
 const L=D.h.filter(x=>S.gun-x.gun<=12&&yakin(x.c)).slice(0,3);if(!L.length)return '';
 return `<div class="ce174"><b>📰 Çarşı haberleri</b>${L.map(x=>`<div class="ce174h"><span class="${x.yon>0?'up':'dn'}">${x.yon>0?'▲':'▼'} ${ik(x.g)}</span><span>${esc(x.metin)}${x.c!==c?` <small>(${CITIES[x.c].ad})</small>`:''}${S.gun-x.gun?` <small>${S.gun-x.gun} gün önce</small>`:''}</span></div>`).join('')}</div>`;}
bagla('pazarHTML',f=>function(){let h=f.apply(this,arguments);try{const s=seritHTML();if(s){const j=h.indexOf('Tüccar tavsiyesi');let i=j>=0?h.lastIndexOf('<div',j):-1;if(i<0)i=h.indexOf('<button class="mal');h=i>=0?h.slice(0,i)+s+h.slice(i):h;}}catch(e){}return h;});
/* şehre varınca o şehrin taze haberi kısa bildirim */
bagla('bitir',f=>function(){const r=f.apply(this,arguments);try{const D=Q(),x=D.h.find(x=>x.c===S.sehir&&S.gun-x.gun<=5);if(x&&!S.aktif)setTimeout(()=>{try{toast('📰 '+x.metin);}catch(e){}},1200);}catch(e){}return r;});
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='ce174css';st.textContent=`
.ce174{margin:6px 0 8px;padding:7px 9px;border-radius:10px;background:rgba(242,199,92,.09);border:1px solid rgba(201,154,60,.45);font-size:12.5px;line-height:1.3}
.ce174>b{display:block;color:#f2c75c;font-size:12.5px;margin-bottom:3px}
.ce174h{display:grid;grid-template-columns:44px 1fr;gap:4px;padding:2px 0}.ce174h small{color:#a8957a}
.ce174 .up{color:#e0614f;font-weight:bold}.ce174 .dn{color:#6fbf73;font-weight:bold}`;document.head.appendChild(st);}
window.__ce174={Q,kervanlar,ordular,savaslar,seritHTML};
})();
