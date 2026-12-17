/* ================= ADIM 194: ORTAK ORDU VE SEFER (Bannerlord'daki "ordu topla" gibi) =================
   Savaştaki devletlerin beyleri bir şehirde ordu toplar, başka beyler katılır, birlikte düşman şehrine yürür ve kuşatır.
   · Bir beyin hizmetindeysen ulak gelir: "Ordu toplanıyor, katıl." Katılırsan sefer şehrine gidersin, ordu yola çıkınca
     sen de hedefe yürürsün; surların önünde hücumun bir kanadını sen yönetirsin. Zafer: ganimet, nüfuz, beyle ilişki.
     Alınan şehir için divanda tımar oylaması açılır (ADIM 193).
   · Seferler haritada büyük sancaklı ordu olarak görünür.
   · Kendi şehir kuşatmanda müttefik ya da vasal devletlerinden nüfuzla yardım ordusu çağırabilirsin. */
(function(){
if(typeof window==='undefined'||window.__sf194)return;window.__sf194=1;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const rn=Math.random,sec=a=>a[Math.floor(rn()*a.length)];
const gun=()=>S.gun||0;
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const E=(x,e)=>{try{return ekle(x,e);}catch(z){return x;}};
const shAd=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const kAd=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const lAd=c=>{try{return lordAd(c);}catch(e){try{return CITY_EK[c].lord;}catch(x){return c;}}};
const sah=c=>{try{return sahipOf(c);}catch(e){return '';}};
const dist=(a,b)=>Math.hypot(CITIES[a].x-CITIES[b].x,CITIES[a].y-CITIES[b].y);
const gs=(a,b)=>{try{return Math.max(2,gunSayisi(a,b));}catch(e){return Math.max(2,Math.round(dist(a,b)/6));}};
const garn=c=>{try{return sehirGarnizon(c);}catch(e){return 300;}};
function SF(){const s=S.sf194=S.sf194||{L:[],say:0,son:0,ben:null,gec:[]};return s;}
const nf=()=>window.__nf193;
function vasalDev(){try{if(S.hizmet&&S.hizmet.tur!=='parali'&&S.hizmet.lord){const k=sah(S.hizmet.lord);if(k&&k!=='oyuncu')return k;}}catch(e){}return null;}
/* savaştaki çiftler: divan savaşları + tarihi düşmanlıklar (dünya motoru zaten bunlarla saldırıyor) */
function savaslar(){const L=[];try{Object.keys(S.sv193||{}).forEach(x=>{if(S.sv193[x]>gun()){const[a,b]=x.split('|');L.push([a,b]);}});}catch(e){}
 try{DUSMANLAR.forEach(([a,b])=>{if(!L.some(p=>p[0]===a&&p[1]===b))L.push([a,b]);});}catch(e){}return L;}
function seferKur(zorK){const D=SF();const ciftler=savaslar().filter(([a,b])=>(!zorK||a===zorK)&&D.L.every(s=>s.k!==a||s.durum==='bitti'));
 for(let i=0;i<10&&ciftler.length;i++){const [k,x]=sec(ciftler);const bizim=Object.keys(CITIES).filter(c=>sah(c)===k),onlar=Object.keys(CITIES).filter(c=>sah(c)===x&&!(S.mulk&&S.mulk[c]));
  if(bizim.length<2||!onlar.length)continue;
  let best=null;onlar.forEach(h=>{bizim.forEach(t=>{const d=dist(t,h);if(d<=48&&(!best||d<best.d))best={t,h,d};});});if(!best)continue;
  const kom=best.t;const katilan=bizim.filter(c=>c!==kom).sort((a,b)=>dist(a,kom)-dist(b,kom)).slice(0,3+Math.floor(rn()*3));
  const s={id:'sf'+(++D.say),k,x,kom,top:kom,hedef:best.h,katilan,gelen:[],durum:'toplaniyor',bas:gun(),yola:gun()+6+Math.floor(rn()*4),guc:180+Math.floor(rn()*120)};
  s.var=gun()+ (s.yola-gun()) + gs(s.top,s.hedef)+1;D.L.push(s);
  try{akisEkle(`🚩 ${lAd(kom)}, ${E(shAd(kom),'de')} ${kAd(k)} ordusunu topluyor; hedef ${shAd(best.h)} olabilir.`,'savas');}catch(e){}
  return s;}return null;}
const seferGuc=s=>Math.round(s.guc+s.gelen.length*150);
function gunluk(){const D=SF();
 /* yeni sefer: ayda bir civarı */
 if(gun()-D.son>=12&&rn()<0.12){const vk=vasalDev();const s=seferKur(vk&&rn()<0.6?vk:null);if(s){D.son=gun();if(vk&&s.k===vk)s.davet=1;}}
 D.L.forEach(s=>{if(s.durum==='bitti')return;
  if(s.durum==='toplaniyor'){const bekleyen=s.katilan.filter(c=>s.gelen.indexOf(c)<0&&sah(c)===s.k);if(bekleyen.length&&rn()<0.45)s.gelen.push(sec(bekleyen));
   if(gun()>=s.yola){s.durum='yuruyor';try{akisEkle(`🥁 ${kAd(s.k)} ordusu (${seferGuc(s)} kişi, ${s.gelen.length+1} bey) ${E(shAd(s.top),'den')} ${E(shAd(s.hedef),'ye')} yürüyor!`,'savas');}catch(e){}
    if(D.ben===s.id&&S.sehir===s.top&&!S.aktif){s.cagri='yuru';}}}
  else if(s.durum==='yuruyor'){if(sah(s.hedef)!==s.x){s.durum='bitti';s.sonuc='dagildi';return;}
   if(gun()>=s.var){if(D.ben===s.id&&!s.benVar&&gun()<s.var+4)return; /* katıldıysan seni biraz bekler */
    if(D.ben===s.id&&s.benVar)return; /* hücum sende */
    coz(s,0);}}});
 D.L=D.L.filter(s=>s.durum!=='bitti'||gun()-s.bas<60);}
function coz(s,benGuc){const D=SF();const g=garn(s.hedef)*1.25,a=seferGuc(s)+benGuc;const p=cl(0.15+0.7*(a/(a+g)),0.1,0.92);const z=rn()<p;
 s.durum='bitti';s.sonuc=z?'zafer':'yenilgi';
 if(z){try{window.__dn156.aktar(s.k,s.x,s.hedef);}catch(e){try{S.sahip[s.hedef]=s.k;lordUygula();}catch(x){}}try{window.__sh192&&window.__sh192.etki(s.hedef,'refah',-8);}catch(e){}}
 else try{akisEkle(`🛡 ${shAd(s.hedef)} surları ${kAd(s.k)} ordusuna dayandı; kuşatma dağıldı.`,'savas');}catch(e){}
 D.gec.unshift({g:gun(),m:`${kAd(s.k)} → ${shAd(s.hedef)}: ${z?'alındı':'püskürtüldü'}`});D.gec=D.gec.slice(0,6);if(D.ben===s.id)D.ben=null;return z;}

/* ---- oyuncunun katılımı ---- */
function katil(s){const D=SF();D.ben=s.id;s.katildi=1;try{S.lordIliski[s.kom]=cl((S.lordIliski[s.kom]||0)+3,0,100);}catch(e){}}
function yuru(s){s.cagri=null;S.hedef=s.hedef;S.hedefYer=null;try{yolaBasla(true);}catch(e){}}
function hucumBaslat(s){s.benVar=1;s.hucum=1;const benim=(typeof orduSay==='function'?orduSay():0);const pay=cl(benim/(benim+seferGuc(s)),0.15,0.6);
 const n=Math.max(30,Math.round(garn(s.hedef)*pay));try{savasBaslat({ad:`${shAd(s.hedef)} surları (${kAd(s.x)} garnizonu)`,sayi:n});S.savas.sf194=s.id;S.savas.bg179='kusatma';}catch(e){}
 try{render();}catch(e){}}
function hucumSonuc(sv){const D=SF(),s=D.L.find(x=>x.id===sv.sf194);if(!s||s.durum==='bitti')return;
 const kazandim=sv.sonuc==='zafer';const benGuc=kazandim?Math.round((typeof orduSay==='function'?orduSay():0)*2.2):0;
 if(!kazandim)s.guc=Math.round(s.guc*0.85);
 const z=coz(s,benGuc);let m;
 if(z){const gan=Math.round((CITY_EK[s.hedef]?CITY_EK[s.hedef].b:1)*(kazandim?380:150));S.para+=gan;try{nf()&&nf().nEkle(kazandim?14:5);}catch(e){}try{S.lordIliski[s.kom]=cl((S.lordIliski[s.kom]||0)+(kazandim?10:3),0,100);itibarEkle(kazandim?40:10);}catch(e){}
  m=`🏰 ${shAd(s.hedef)} düştü! ${kazandim?'Senin kanadın surları ilk aşan oldu. ':''}${lAd(s.kom)} seni övüyor. Ganimetten payın: ${gan} akçe${kazandim?', nüfuz +14':''}. Divanda şehrin tımarı oylanacak.`;}
 else m=`🛡 ${shAd(s.hedef)} surları dayandı; ordu çekildi.${kazandim?' Senin kanadın iyi dövüştü ama yetmedi.':''}`;
 try{gunlukYaz(m);toast(m.slice(0,80));}catch(e){}SF().sonMesaj=m;}

/* ---- müttefik yardımı (kendi kuşatmanda) ---- */
function yardimci(){try{return Object.keys(S.diplo||{}).filter(k=>S.diplo[k].ittifak||S.diplo[k].vasal);}catch(e){return [];}}
function yardimCagir(){const K=S.kusatma;if(!K||K.bitti||K.yardim194)return;const L=yardimci();if(!L.length)return;const n=nf();if(!n||n.nufuz()<20)return;n.NF().n-=20;
 const g=L.length*90+Math.floor(rn()*60);K.yardim194=g;K.garnizon=Math.max(10,Math.round(K.garnizon-g*0.35));try{K.kayit.unshift(`🚩 ${L.map(kAd).join(', ')} yardım ordusu geldi (${g} kişi); surlara baskı arttı.`);}catch(e){}
 try{toast(`🚩 Müttefik ordusu geldi: ${g} asker`);}catch(e){}}

/* ---- ekranlar ---- */
function kart(s,tip){const g=seferGuc(s),gl=s.gelen.length+1;
 if(tip==='davet')return `<div class="nf-cagri"><div class="nf-cres" style="background-image:url(kart/mekan/ordugah.jpg)"></div><small>Ulak geldi</small><b>🚩 ${esc2(lAd(s.kom))} ordu topluyor</b>
  <p>${kAd(s.k)} ordusu ${E(shAd(s.top),'de')} toplanıyor. Hedef: <b>${esc2(shAd(s.hedef))}</b> (${kAd(s.x)}). Şu an ${gl} bey, ${g} asker. ${Math.max(0,s.yola-gun())} gün sonra yola çıkacak.</p>
  <p class="sf-not">Katılırsan ${esc2(E(shAd(s.top),'ye'))} git; ordu yola çıkınca birlikte yürürsünüz. Ganimet, nüfuz ve beyin gönlü.</p>
  <div class="sy-btn2"><button data-sf="katil" data-id="${s.id}">⚔ Katılırım</button><button data-sf="red" data-id="${s.id}">✋ Bu sefer değil</button></div></div>`;
 if(tip==='yuru')return `<div class="nf-cagri"><div class="nf-cres" style="background-image:url(kart/savas/biz_piyade.webp),url(kart/mekan/ordugah.jpg);background-size:contain,cover;background-repeat:no-repeat;background-position:center bottom,center"></div><small>Davullar çalıyor</small><b>🥁 Ordu yola çıkıyor</b>
  <p>${gl} bey, ${g} asker ${E(shAd(s.hedef),'ye')} yürüyor. Yerin ordunun ön kanadında.</p>
  <div class="sy-btn2"><button data-sf="yuru" data-id="${s.id}">🚩 Orduyla yürü</button><button data-sf="red" data-id="${s.id}">✋ Ayrıl</button></div></div>`;
 if(tip==='hucum')return `<div class="nf-cagri"><div class="nf-cres" style="background-image:url(kart/savas/arazi_kusatma.jpg)"></div><small>Surların önü</small><b>⚔ ${esc2(shAd(s.hedef))} kuşatması</b>
  <p>${gl} beyin ordusu (${g} asker) ve sen surların önündesin. Garnizon yaklaşık ${garn(s.hedef)} kişi. ${esc2(lAd(s.kom))}: "Gediğe ilk sen gir; senin kanadın hücumu açsın!"</p>
  <div class="sy-btn2"><button data-sf="hucum" data-id="${s.id}">⚔ Hücuma kalk</button><button data-sf="geri" data-id="${s.id}">🏕 Geride kal</button></div></div>`;
 return '';}
function ac(html){if(!html)return;let el=document.getElementById('sf194');if(!el){el=document.createElement('div');el.id='sf194';document.body.appendChild(el);}el.innerHTML=html;}
function kapatEl(){const el=document.getElementById('sf194');if(el)el.remove();try{render();}catch(e){}}
function sonGoster(){const D=SF();if(!D.sonMesaj)return;const m=D.sonMesaj;D.sonMesaj=null;ac(`<div class="nf-cagri"><div class="nf-cres" style="background-image:url(kart/mekan/${/düştü/.test(m)?'sonuc_zafer':'sonuc_yenilgi'}.jpg)"></div><small>Sefer bitti</small><b>${/düştü/.test(m)?'🏰 Zafer':'🛡 Çekiliş'}</b><p>${esc2(m)}</p><div class="sy-btn2"><button data-sf="kapat">Tamam</button><span></span></div></div>`);}
const mesgul=()=>S.aktif||S.duello||S.savas||S.sohbet||S.hikayeKart||S.kusatma&&!S.kusatma.bitti||document.querySelector('#sy185,#sz186,#sr187,#gi188,#tk191,#sh192,#nf193,#sf194,#lh175ov');
setInterval(()=>{try{if(typeof S==='undefined'||!S||S.ekran!=='oyun')return;const D=SF();
 if(!S.savas&&D.sonMesaj&&!mesgul())return sonGoster();
 if(mesgul())return;
 const s=D.L.find(x=>x.durum!=='bitti'&&(x.davet&&!x.gordu||x.cagri||(D.ben===x.id&&x.durum==='yuruyor'&&!x.hucum&&S.sehir===x.hedef)));if(!s)return;
 if(s.davet&&!s.gordu){s.gordu=1;return ac(kart(s,'davet'));}
 if(s.cagri==='yuru'){s.cagri=null;return ac(kart(s,'yuru'));}
 if(D.ben===s.id&&S.sehir===s.hedef){s.benVar=1;return ac(kart(s,'hucum'));}}catch(e){}},1300);
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sf]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();
 const a=b.dataset.sf,D=SF(),s=D.L.find(x=>x.id===b.dataset.id);
 if(a==='kapat')return kapatEl();
 if(a==='yardim'){yardimCagir();return kapatEl();}
 if(!s)return kapatEl();
 if(a==='katil'){katil(s);try{toast(`⚔ Sefere katıldın. ${E(shAd(s.top),'ye')} git; ordu ${Math.max(0,s.yola-gun())} gün sonra yola çıkıyor.`);}catch(e){}return kapatEl();}
 if(a==='red'){if(D.ben===s.id){D.ben=null;try{S.lordIliski[s.kom]=cl((S.lordIliski[s.kom]||0)-4,0,100);}catch(e){}}return kapatEl();}
 if(a==='yuru'){kapatEl();return yuru(s);}
 if(a==='hucum'){const el=document.getElementById('sf194');if(el)el.remove();return hucumBaslat(s);}
 if(a==='geri'){s.benVar=0;coz(s,Math.round((typeof orduSay==='function'?orduSay():0)*0.8));D.sonMesaj=`${shAd(s.hedef)} kuşatması sen geride beklerken ${s.sonuc==='zafer'?'kazanıldı; ganimetten küçük bir pay aldın.':'başarısız oldu.'}`;if(s.sonuc==='zafer')S.para+=60;return kapatEl();}},true);
/* sefer yola çıktıysa ve sen toplanma yerinde değilsen: varınca hücum kartı yine çıkar (hedefe kendin gidersen) */
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__sfTmp=fab(f);try{(0,eval)(ad+'=window.__sfTmp');}catch(e){}}
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun')gunluk();}catch(e){}return r;});
bagla('render',f=>function(){try{const sv=S.savas;if(sv&&sv.sf194&&sv.bitti&&!sv.sf194c){sv.sf194c=1;hucumSonuc(sv);}}catch(e){}return f.apply(this,arguments);});
/* haritada sefer ordusu */
bagla('dunyaHTML',f=>function(){let h=f.apply(this,arguments);try{const D=SF();let g='';D.L.filter(s=>s.durum!=='bitti').forEach(s=>{const A=CITIES[s.top],B=CITIES[s.hedef];if(!A||!B)return;
  const t=s.durum==='yuruyor'?cl(1-(s.var-gun())/Math.max(1,s.var-s.yola),0,1):0,x=A.x+(B.x-A.x)*t,y=A.y+(B.y-A.y)*t,r=(typeof KUL_RENK!=='undefined'&&KUL_RENK[s.k])||'#c0281e';
  g+=`<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(2.1)" class="sf194m"><ellipse cy="1.4" rx="3.4" ry=".8" fill="#000" opacity=".35"/><line x1="0" y1="1.3" x2="0" y2="-3.4" stroke="#2a1a10" stroke-width=".35"/><path d="M0 -3.4 L2.6 -2.7 L0 -1.9Z" fill="${r}" stroke="#1a0e04" stroke-width=".15"/>${[-1.8,-.6,.6,1.8].map(d=>`<circle cx="${d}" cy=".6" r=".55" fill="#2a1a10"/>`).join('')}${s.durum==='yuruyor'?`<line x1="0" y1="0" x2="${((B.x-x)/2.1).toFixed(2)}" y2="${((B.y-y)/2.1).toFixed(2)}" stroke="${r}" stroke-width=".25" stroke-dasharray=".8 .6" opacity=".7"/>`:''}</g>`;});
 if(g&&h.indexOf('<!--S1-->')>=0)h=h.replace('<!--S1-->',`<g class="sf194k">${g}</g><!--S1-->`);}catch(e){}return h;});
/* lord sarayında ve kuşatmada şerit */
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='lord')return h;try{const D=SF(),vk=vasalDev();const L=D.L.filter(s=>s.durum!=='bitti'&&(s.k===vk||D.ben===s.id));if(!L.length)return h;
 const s=L[0],ben=D.ben===s.id;const st=`<div class="sf-serit">🚩 <b>${kAd(s.k)} seferi</b> · ${s.durum==='toplaniyor'?`${esc2(E(shAd(s.top),'de'))} toplanıyor (${Math.max(0,s.yola-gun())} gün)`:`${esc2(E(shAd(s.hedef),'ye'))} yürüyor`} · ${seferGuc(s)} asker${ben?' · <i>sen de varsın</i>':s.durum==='toplaniyor'?` <button data-sf="katil" data-id="${s.id}">⚔ Katıl</button>`:''}</div>`;
 const i=h.indexOf('<div class="tx">');return i>=0?h.slice(0,i)+st+h.slice(i):st+h;}catch(e){return h;}}});}catch(e){}
bagla('kusatmaHTML',f=>function(){let h=f.apply(this,arguments);try{const K=S.kusatma;if(K&&!K.bitti&&K.sehir&&!K.yardim194&&yardimci().length){const n=nf();const ok=n&&n.nufuz()>=20;
 h=h.replace('</h3>',`</h3><div class="sf-serit">🚩 Müttefiklerin var: ${yardimci().map(kAd).join(', ')}. <button data-sf="yardim" ${ok?'':'disabled'}>Yardım çağır · 🎖20</button></div>`);}}catch(e){}return h;});
window.__sf194={SF,seferKur,gunluk,katil,coz,hucumBaslat,seferGuc};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sf194css';st.textContent=`
#sf194{position:fixed;inset:0;z-index:9650;display:flex;justify-content:center;align-items:center;background:rgba(8,5,3,.78)}
#sf194 .nf-cres{background-size:cover;background-position:center}
.sf-not{font-size:12.5px!important;opacity:.8}
.sf-serit{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0;padding:7px 10px;border-radius:10px;border:1.5px solid #c0281e;background:rgba(90,20,14,.55);color:#f6e7c4;font-size:13px}
.sf-serit button{margin-left:auto;border-radius:9px;border:1.5px solid #ffd98a;background:#7a1c12;color:#fff;font-size:13px;padding:4px 10px}.sf-serit button:disabled{opacity:.4}
.sf194m{pointer-events:none}`;document.head.appendChild(st);}
})();
