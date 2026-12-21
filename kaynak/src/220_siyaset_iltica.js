/* ================= ADIM 220: SİYASET — LORDLARI SAFINA ÇEK, İLTİCA, SAF DEĞİŞTİREN BEYLER =================
   Bannerlord'daki klan kopmaları ve lord kazanma:
   · Kendi devletin varken başka bir krallığın lordunun huzurunda "👑 Sancağıma katıl": ilişki, nam, devletinin gücü,
     hitabet ve teklif ettiğin kese ikna şansını belirler. Kabul ederse şehriyle birlikte sana geçer.
     Reddederse küser; efendisi de duyar.
   · İltica teklifleri: sana yakın duran (ilişki 50+) lordlar, efendileri zayıflayınca ya da seninle savaştayken
     kendiliğinden kapını çalabilir.
   · Yaşayan siyaset: savaştaki krallıklar arasında sınır beyleri zaman zaman saf değiştirir (haber akışına düşer).
   · Vasallık: sana küsen vasal krallıklar bağımsızlığını ilan edebilir. */
(function(){
if(typeof window==='undefined'||window.__sy220)return;window.__sy220=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};const KA=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const LA=c=>{try{return lordAd(c);}catch(e){try{return CITY_EK[c].lord;}catch(x){return 'Lord';}}};
const il=c=>{try{return (S.lordIliski&&S.lordIliski[c])||0;}catch(e){return 0;}};
const fk=n=>{try{return fmt(n);}catch(e){return String(n);}};
const haber=m=>{try{krlHaber(m);}catch(e){try{akisEkle(m);}catch(x){}}};
const HUKUMDAR=c=>/Padişah|Sultan|Şah\b|Kral|Çar\b|Doj|Doge|İmparator|Kaiser|Roi|Re\b|Han\b/i.test(LA(c)+' '+((CITY_EK[c]||{}).unvan||''));
function benimSehir(){try{return mulkler().length;}catch(e){return 0;}}
function sans(c,kese){const k=sahipOf(c);let D={};try{D=diplo(k);}catch(e){}const kral=(()=>{try{return Object.keys(CITIES).filter(x=>sahipOf(x)===k).length;}catch(e){return 5;}})();
 let p=.05+cl((il(c)-30)/140,0,.45)+cl(benimSehir()/40,0,.18)+cl((S.itibar||0)/20000,0,.12)+cl(((S.beceri&&S.beceri.hitabet)||0)/3000,0,.15);
 if(D.d==='savas')p+=.08;if(kral<=3)p+=.1;if(kese>=3000)p+=.18;else if(kese>=1000)p+=.09;if(HUKUMDAR(c))p=0;try{if(CITY_EK[c].b>=4)p*=.6;}catch(e){}
 return cl(p,0,.85);}
function devredil(c,neden){const eski=sahipOf(c);let b=2;try{b=CITY_EK[c].b||2;}catch(e){}S.sahip=S.sahip||{};S.mulk=S.mulk||{};
 S.sahip[c]='oyuncu';S.mulk[c]={garnizon:60+b*35,vergi:'orta',huzur:65,vali:null,alinan:S.gun,eski,eskiLord:(CITY_EK[c]||{}).lord,iltica:1};S.lordIliski[c]=100;
 if(S.hizmet&&S.hizmet.lord===c)S.hizmet=null;try{const D=diplo(eski);D.il=Math.max(-100,D.il-25);if(D.d!=='savas'&&R()<.5){D.d='savas';D.bas=S.gun;D.skor=0;haber(`⚔ ${KA(eski)}, ${ekTR(LA(c),'in')} ihanetine öfkelendi ve sana savaş açtı!`);}}catch(e){}
 try{itibarEkle(60+b*30);}catch(e){}try{lordUygula();}catch(e){}
 haber(`👑 ${LA(c)}, ${CA(c)} ile birlikte ${ekTR(KA(eski),'den')} ayrılıp ${(S.devlet&&S.devlet.ad)||S.ad} sancağına katıldı${neden?' ('+neden+')':''}.`);}
/* ---------- haftalık siyaset ---------- */
function haftalik(){
 /* AI krallıklar arası saf değiştirme */
 try{if(R()<.05){const savas=[];const K=krlKrallar();K.forEach(a=>K.forEach(b=>{if(a<b){try{if(window.__dn156&&window.__dn156.savas&&window.__dn156.savas(a,b))savas.push([a,b]);}catch(e){}}}));
  if(!savas.length&&K.length>1){const a=K[Math.floor(R()*K.length)],b=K.filter(x=>x!==a)[Math.floor(R()*(K.length-1))];savas.push([a,b]);}
  const [a,b]=savas[Math.floor(R()*savas.length)];const La=Object.keys(CITIES).filter(c=>sahipOf(c)===a&&!HUKUMDAR(c));const Lb=Object.keys(CITIES).filter(c=>sahipOf(c)===b);
  if(La.length>=3&&Lb.length){const sinir=La.map(c=>[c,Math.min(...Lb.map(d=>Math.hypot(CITIES[c].x-CITIES[d].x,CITIES[c].y-CITIES[d].y)))]).sort((x,y)=>x[1]-y[1])[0];
   if(sinir&&sinir[1]<25){const c=sinir[0];S.sahip=S.sahip||{};S.sahip[c]=b;haber(`🔀 ${LA(c)}, ${CA(c)} ile ${ekTR(KA(a),'den')} koptu ve ${ekTR(KA(b),'ye')} bağlılık yemini etti.`);}}}}catch(e){}
 /* iltica teklifleri (oyuncunun devleti varken) */
 try{if(S.devlet&&!S.ilt220){const L=Object.keys(CITIES).filter(c=>{const k=sahipOf(c);return k!=='oyuncu'&&il(c)>=50&&!HUKUMDAR(c);});
  for(const c of L){if(S.gun-((S.ilt220son||{})[c]||-999)<120)continue;if(R()<sans(c,0)*.25){S.ilt220={c};S.ilt220son=S.ilt220son||{};S.ilt220son[c]=S.gun;break;}}}}catch(e){}
 /* küsen vasallar bağımsızlık ilan eder */
 try{Object.keys(S.diplo||{}).forEach(k=>{const D=S.diplo[k];if(D.vasal&&D.il<-20&&R()<.12){D.vasal=false;D.d='baris';D.il=Math.max(-100,D.il-10);haber(`🏳 ${KA(k)} vasallığını bozdu ve bağımsızlığını ilan etti!`);}});}catch(e){}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S.gun%7===3)haftalik();}catch(e){}return r;};}catch(e){}
function teklif(c,kese){if(!S.devlet)return 'Önce kendi devletini kurmalısın.';if(sahipOf(c)==='oyuncu')return null;if(HUKUMDAR(c))return `${LA(c)} bir hükümdar; sancağını kimseye vermez.`;
 S.yk220=S.yk220||{};if(S.gun-(S.yk220[c]||-99)<30)return `${LA(c)} bu konuyu ${30-(S.gun-S.yk220[c])} gün daha konuşmak istemiyor.`;S.yk220[c]=S.gun;
 if(kese>S.para)return 'Kesen bu teklife yetmiyor.';const p=sans(c,kese);try{kazan('hitabet',6);}catch(e){}
 if(R()<p){S.para-=kese;devredil(c,kese?`${fk(kese)} akçe`:'');return `“${S.devlet.ad} sancağı altında daha güçlü olacağız.” ${LA(c)} elini öptü: ${CA(c)} artık senin!`;}
 S.lordIliski[c]=Math.max(-100,il(c)-10);try{const D=diplo(sahipOf(c));D.il=Math.max(-100,D.il-8);}catch(e){}
 return `${LA(c)} başını iki yana salladı: “Efendime verdiğim sözü bozamam.” Küstü (ilişki −10); efendisi de bu teklifi duyacak.`;}
window.__sy220f={sans,teklif,haftalik,devredil};
if(typeof document==='undefined'||!document.body)return;
/* ---------- lord paneline düğme ---------- */
const css=document.createElement('style');css.textContent=`
.sy2b{display:block;width:100%;min-height:48px;margin:6px 0;border-radius:11px;border:1.5px solid #e8c25a;background:linear-gradient(160deg,#5a3a10,#2a1a06);color:#ffe6a8;font:inherit;font-weight:800;font-size:14.5px;text-align:left;padding:6px 12px}.sy2b small{display:block;font-weight:600;font-size:11.5px;opacity:.8}
#sy220{position:fixed;inset:0;z-index:9745;background:rgba(8,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#sy220 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:14px;color:#f3e2b8;text-align:center}
#sy220 h3{margin:0 0 6px;font-size:19px}#sy220 p{font-size:14.5px;line-height:1.45;margin:6px 0 12px}#sy220 .b{display:flex;flex-direction:column;gap:7px}
#sy220 .b button{min-height:46px;border-radius:11px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:800;font-size:15px}#sy220 .b button small{display:block;font-weight:600;font-size:11.5px;opacity:.75}#sy220 .b button:disabled{opacity:.4}`;document.head.appendChild(css);
function ov(h){let o=document.getElementById('sy220');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='sy220';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
let PANEL=null;
function teklifHTML(c){const s0=Math.round(sans(c,0)*100),s1=Math.round(sans(c,1000)*100),s3=Math.round(sans(c,3000)*100);
 return `<div class="k"><h3>👑 ${ekTR(LA(c),'yi')} sancağına çağır</h3><p>${CA(c)} şehriyle birlikte ${ekTR(KA(sahipOf(c)),'den')} ayrılıp ${S.devlet.ad} sancağına geçmesini istiyorsun. Gönlünü ne çelecek?</p><div class="b">
 <button data-sy="0">🗣 Sadece sözle<small>şans ≈%${s0}</small></button><button data-sy="1000" ${S.para<1000?'disabled':''}>💰 1.000 akçe hediye<small>şans ≈%${s1}</small></button><button data-sy="3000" ${S.para<3000?'disabled':''}>💰 3.000 akçe ve tımar sözü<small>şans ≈%${s3}</small></button><button data-sy="vazgec">Vazgeç</button></div></div>`;}
function ilticaHTML(c){return `<div class="k"><h3>📜 Gizli bir mektup</h3><p>${CA(c)} beyi ${LA(c)} yazıyor: “${KA(sahipOf(c))} bizi kendi kaderimize bıraktı. ${S.devlet.ad} sancağı altında yer verirsen, şehrimle birlikte sana katılırım.”</p><div class="b"><button data-syi="kabul">🤝 Kabul et<small>${CA(c)} senin olur · ${KA(sahipOf(c))} öfkelenir</small></button><button data-syi="ret">✋ Reddet<small>ilişki −5</small></button></div></div>`;}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-sy],[data-syi],[data-sy2]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 if(b.dataset.sy2){PANEL=S.sehir;ov(teklifHTML(S.sehir));return;}
 if(b.dataset.sy){const v=b.dataset.sy;const c=PANEL;ov(null);PANEL=null;if(v==='vazgec'||!c)return;const m=teklif(c,+v);if(m)S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();return;}
 if(b.dataset.syi){const I=S.ilt220;S.ilt220=null;ov(null);if(!I)return;const c=I.c;if(sahipOf(c)==='oyuncu'){render();return;}
  if(b.dataset.syi==='kabul'){devredil(c,'iltica');S.son={metin:`${LA(c)} ${CA(c)} kapılarını sancağına açtı.`,chg:[]};}else{S.lordIliski[c]=Math.max(-100,il(c)-5);}
  try{kaydet();}catch(e){}render();}},true);
const mesgul=()=>!!(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.son||S.olay161||S.esir207||S.yerOlay||S.kusatma||S.esirSecim||S.kov218||S.svn219||document.getElementById('bl208')||document.getElementById('sr210'));
const _r=render;render=function(){const x=_r.apply(this,arguments);try{
 if(S&&S.ekran==='oyun'&&S.panel==='lord'&&S.devlet&&sahipOf(S.sehir)!=='oyuncu'&&!HUKUMDAR(S.sehir)){const w=document.querySelector('#app .win');if(w&&!w.querySelector('[data-sy2]')){const h=w.querySelector('h3');const s=Math.round(sans(S.sehir,0)*100);
  (h||w.firstChild)&&(h?h.insertAdjacentHTML('afterend',`<button class="sy2b" data-sy2="1">👑 Sancağıma katıl<small>${CA(S.sehir)} şehriyle birlikte · şans ≈%${s} (keseyle artar)</small></button>`):0);}}
 if(S&&S.ilt220&&S.ekran==='oyun'&&!mesgul())ov(ilticaHTML(S.ilt220.c));else if(!PANEL&&document.getElementById('sy220')&&!(S&&S.ilt220))ov(null);
}catch(e){if(window.console)console.error('sy220',e);}return x;};
})();
