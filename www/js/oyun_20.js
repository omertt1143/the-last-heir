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
  if(bizim.length<2||onlar.length<3)continue; /* dünya motorundaki gibi: 2 şehre inen devlete sefer açılmaz */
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
  else if(s.durum==='yuruyor'){if(sah(s.hedef)!==s.x||(D.ben!==s.id&&Object.keys(CITIES).filter(c=>sah(c)===s.x).length<3)){s.durum='bitti';s.sonuc='dagildi';return;}
   if(gun()>=s.var){if(D.ben===s.id&&!s.benVar&&gun()<s.var+4)return; /* katıldıysan seni biraz bekler */
    if(D.ben===s.id&&s.benVar)return; /* hücum sende */
    coz(s,0);}}});
 D.L=D.L.filter(s=>s.durum!=='bitti'||gun()-s.bas<60);}
function coz(s,benGuc){const D=SF();const g=garn(s.hedef)*1.25,a=seferGuc(s)+benGuc;/* büyüyen devletin seferi yavaşlar; oyuncu ordudaysa dokunulmaz */const nk=Object.keys(CITIES).filter(c=>sah(c)===s.k).length;const p=cl(0.15+0.7*(a/(a+g)),0.1,0.92)*(benGuc?1:cl(1.4-2.8*nk/47,0.15,1));let z=rn()<p;
 /* tarih akışı: oyuncunun katılmadığı sefer haritayı değiştirmez, yalnız yağma olur (oyun_99_tarih.js) */
 if(z&&!benGuc&&D.ben!==s.id&&window.__th99&&window.__th99.acik()){s.durum='bitti';s.sonuc='yagma';try{akisEkle(`🔥 ${kAd(s.k)} ordusu ${E(shAd(s.hedef),'in')} köylerini yağmalayıp çekildi.`,'savas');}catch(e){}try{window.__sh192&&window.__sh192.etki(s.hedef,'refah',-8);}catch(e){}D.gec.unshift({g:gun(),m:`${kAd(s.k)} → ${shAd(s.hedef)}: yağma`});D.gec=D.gec.slice(0,6);return false;}
 s.durum='bitti';s.sonuc=z?'zafer':'yenilgi';
 if(z){try{window.__dn156.aktar(s.k,s.x,s.hedef);}catch(e){try{S.sahip[s.hedef]=s.k;lordUygula();}catch(x){}}try{window.__sh192&&window.__sh192.etki(s.hedef,'refah',-8);}catch(e){}}
 else try{akisEkle(`🛡 ${shAd(s.hedef)} surları ${kAd(s.k)} ordusuna dayandı; kuşatma dağıldı.`,'savas');}catch(e){}
 D.gec.unshift({g:gun(),m:`${kAd(s.k)} → ${shAd(s.hedef)}: ${z?'alındı':'püskürtüldü'}`});D.gec=D.gec.slice(0,6);if(D.ben===s.id)D.ben=null;return z;}

/* ---- oyuncunun katılımı ---- */
function katil(s){const D=SF();D.ben=s.id;s.katildi=1;try{S.lordIliski[s.kom]=cl((S.lordIliski[s.kom]||0)+3,-100,100);}catch(e){}}
function yuru(s){s.cagri=null;S.hedef=s.hedef;S.hedefYer=null;try{yolaBasla(true);}catch(e){}}
function hucumBaslat(s){s.benVar=1;s.hucum=1;const benim=(typeof orduSay==='function'?orduSay():0);const pay=cl(benim/(benim+seferGuc(s)),0.15,0.6);
 const n=Math.max(30,Math.round(garn(s.hedef)*pay));try{savasBaslat({ad:`${shAd(s.hedef)} surları (${kAd(s.x)} garnizonu)`,sayi:n});S.savas.sf194=s.id;S.savas.bg179='kusatma';}catch(e){}
 try{render();}catch(e){}}
function hucumSonuc(sv){const D=SF(),s=D.L.find(x=>x.id===sv.sf194);if(!s||s.durum==='bitti')return;
 const kazandim=sv.sonuc==='zafer';const benGuc=kazandim?Math.round((typeof orduSay==='function'?orduSay():0)*2.2):0;
 if(!kazandim)s.guc=Math.round(s.guc*0.85);
 const z=coz(s,benGuc);let m;
 if(z){const gan=Math.round((CITY_EK[s.hedef]?CITY_EK[s.hedef].b:1)*(kazandim?380:150));S.para+=gan;try{nf()&&nf().nEkle(kazandim?14:5);}catch(e){}try{S.lordIliski[s.kom]=cl((S.lordIliski[s.kom]||0)+(kazandim?10:3),-100,100);itibarEkle(kazandim?40:10);}catch(e){}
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
const mesgul=()=>S.aktif||S.duello||S.savas||S.sohbet||S.hikayeKart||S.kusatma&&!S.kusatma.bitti||document.querySelector('#sy185,#sr187,#gz52,#tk191,#sh192,#nf193,#sf194,#lh175ov');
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
 if(a==='red'){if(D.ben===s.id){D.ben=null;try{S.lordIliski[s.kom]=cl((S.lordIliski[s.kom]||0)-4,-100,100);}catch(e){}}return kapatEl();}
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
/* müttefik yardımı: düğmesi kuşatmanın "Kamp işleri" penceresindedir (oyun_45) */
window.__mutYardim={var:()=>{const K=S.kusatma;return !!(K&&!K.bitti&&K.sehir&&!K.yardim194&&yardimci().length);},yeter:()=>{const n=nf();return !!(n&&n.nufuz()>=20);},ad:()=>yardimci().map(kAd).join(', '),cagir:yardimCagir};
window.__sf194={SF,seferKur,gunluk,katil,coz,hucumBaslat,seferGuc};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sf194css';st.textContent=`
#sf194{position:fixed;inset:0;z-index:9650;display:flex;justify-content:center;align-items:center;background:rgba(8,5,3,.78)}
#sf194 .nf-cres{background-size:cover;background-position:center}
.sf-not{font-size:13px!important;opacity:.8}
.sf-serit{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0;padding:7px 10px;border-radius:10px;border:1.5px solid #c0281e;background:rgba(90,20,14,.55);color:#f6e7c4;font-size:13px}
.sf-serit button{margin-left:auto;border-radius:9px;border:1.5px solid #ffd98a;background:#7a1c12;color:#fff;font-size:13px;padding:4px 10px}.sf-serit button:disabled{opacity:.4}
.sf194m{pointer-events:none}`;document.head.appendChild(st);}
})();

/* ================= ADIM 195: EŞKIYA İNLERİ (Bannerlord'daki "hideout" gibi) =================
   Haritadaki haydut kampları artık birer EŞKIYA İNİ. İn yaşadıkça:
     · yakındaki şehrin güvenliği ve refahı her hafta düşer, çevreye yeni çeteler salar.
   İne gelince:
     🌙 Gece baskını: seçme adamlarınla sessizce girersin. Nöbetçilerle teke tek dövüşürsün, sonunda reis çıkar.
        Yanına aldığın her 4 asker bir nöbetçiyi sessizce halleder (en çok 3); en az bir nöbetçi ve reis sana kalır.
     ⚔ Ordunla saldır: eski meydan savaşı.
   İn temizlenince: yağma, kurtarılan esirler (acemi asker olur), itibar, lordun gönlü, şehrin güvenliği.
   İn 50 gün boş kalır, sonra başka bir reis yerleşir. */
(function(){
if(typeof window==='undefined'||window.__in195||typeof YER==='undefined')return;window.__in195=1;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shAd=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const BOS=50;
try{YER_TUR_AD.kamp='Eşkıya ini';YER_IK.kamp=YER_IK.kamp||'🏕';}catch(e){}
function IN(){return S.in195=S.in195||{};}
function reisAd(Y,o){const b=String(Y.ad||'').split(' kampı')[0];const r=b.replace(/['’]?n?[ıiuü]n$/,'');return o&&o.nesil?((kulIsim(Y.c).h[(hsh('rs'+Y.id+o.nesil))%kulIsim(Y.c).h.length])||r):r;}
function bilgi(Y){const I=IN();let o=I[Y.id];if(!o)o=I[Y.id]={sayi:Y.sayi,temiz:null,nesil:0,yen:0};
 if(o.temiz!=null&&(S.gun||0)-o.temiz>=BOS){o.temiz=null;o.nesil++;o.sayi=Math.round(Y.sayi*0.8);const p=yeniYer(Y);if(p){o.x=p[0];o.y=p[1];}}yerlestir(Y,o);return o;}
/* yeni kamp eskisinin yerine değil, aynı şehrin çevresinde başka bir yere kurulur (yeri in195 kaydındadır) */
function yeniYer(Y,ilk){const A=CITIES[Y.c],gn=ilk?0:(S.gun||0);for(let i=0;i<90;i++){const a=((hsh(Y.id+'|'+gn+'|'+i)%628)/100),d=7+(hsh('u'+Y.id+i+gn)%60)/10,x=cl(A.x+Math.cos(a)*d,8,312),y=cl(A.y+Math.sin(a)*d*.85,22,184);
  if(typeof denizde==='function'&&denizde(x,y))continue;if(!ilk&&Math.hypot(x-Y.x,y-Y.y)<4)continue;if(Object.values(CITIES).some(C=>Math.hypot(C.x-x,C.y-y)<6.3))continue;if(Object.values(YER).some(Q=>Q!==Y&&Q.tur!=='cete'&&Q.tur!=='koy'&&Math.hypot(Q.x-x,Q.y-y)<4))continue;return [+x.toFixed(2),+y.toFixed(2)];}return null;}
function yerlestir(Y,o){if(!Y.ilk){/* harita büyüyünce inler şehirlerden çok uzakta kalıyordu: ilk yeri de şehrin yakını */const p=yeniYer(Y,1);Y.ilk={x:p?p[0]:Y.x,y:p?p[1]:Y.y,ad:Y.ad};}Y.x=o.x!=null?o.x:Y.ilk.x;Y.y=o.y!=null?o.y:Y.ilk.y;Y.ad=o.nesil?ekle(reisAd(Y,o),'in')+' kampı':Y.ilk.ad;}
const aktifMi=Y=>bilgi(Y).temiz==null;
/* en kalabalık beş in haritada haydutların ele geçirdiği kale olarak çizilir (yalnız görünüm; Ömer'in çizimi) */
let KL=null;const kaleMi=Y=>{if(!KL)KL=inler().sort((a,b)=>b.sayi-a.sayi||(a.id<b.id?-1:1)).slice(0,5).map(x=>x.id);return KL.includes(Y.id);};
const inler=()=>Object.values(YER).filter(Y=>Y.tur==='kamp');
function sh(){return window.__sh192;}
/* ---- haftalık etki ---- */
function haftalik(){inler().forEach(Y=>{if(!aktifMi(Y))return;const o=bilgi(Y);
  try{const H=sh();if(H){H.etki(Y.c,'guvenlik',-2);H.etki(Y.c,'refah',-1);}}catch(e){}
  if(o.sayi<Y.sayi*1.6&&Math.random()<0.5)o.sayi+=1+Math.floor(Math.random()*3);
  try{if(Math.random()<0.3&&typeof ceteYeni==='function'){const C=ceteYeni(Y.c,true);if(C){S.ceteler=S.ceteler||[];C.x=+(Y.x+(Math.random()-.5)*3).toFixed(2);C.y=+(Y.y+(Math.random()-.5)*3).toFixed(2);S.ceteler.push(C);ceteSenkron();}}}catch(e){}});}
/* ---- in ekranı ---- */
function adamSay(){return Math.min(12,(S.asker&&S.asker.sayi)||0);}
function nobetSay(Y){const o=bilgi(Y);const n=o.sayi<=15?2:o.sayi<=30?3:4;return Math.max(1,n-Math.min(3,Math.floor(adamSay()/4)));}
function inHTML(Y){const o=bilgi(Y),c=Y.c,reis=reisAd(Y,o);let g=null;try{g=sh()&&sh().H(c).guvenlik;}catch(e){}
 const bg=`background-image:linear-gradient(180deg,rgba(0,0,0,.05),rgba(10,6,3,.85)),url(kart/savas/arazi_orman.jpg)`;
 if(!aktifMi(Y)){const kal=BOS-((S.gun||0)-o.temiz);
  return `<div class="win in195"><div class="in-res" style="${bg}"><small>📍 ${esc2(shAd(c))} yakınları · Eşkıya ini</small><b>🏕 Boş in</b></div>
  <div class="tx"><p>Kül olmuş ocaklar, devrik çadır direkleri. Burayı sen temizledin; yollar şimdilik güvende. Yaklaşık ${Math.max(1,kal)} gün sonra başka bir reis yerleşebilir.</p></div>
  <div class="chips"><button class="chip exit" data-a="yerSec" data-k="devam">↩ Yoluna devam</button></div></div>`;}
 const adam=adamSay(),nb=nobetSay(Y),canAz=(S.can??100)<30;
 return `<div class="win in195"><div class="in-res" style="${bg}"><small>📍 ${esc2(shAd(c))} yakınları · ${kaleMi(Y)?'Haydutların elindeki kale':'Eşkıya ini'}</small><b>${kaleMi(Y)?'🏰':'🏕'} ${esc2(Y.ad)}</b></div>
 <div class="in-bil"><span>👥 ~${o.sayi} eşkıya</span><span>👑 Reis: <b>${esc2(reis)}</b></span>${g!=null?`<span>🛡 ${esc2(shAd(c))} güvenliği ${Math.round(g)}</span>`:''}</div>
 <p class="in-not">Çeteler bu inden çıkıyor; durdukça şehrin güvenliği düşer.</p>
 <div class="chips">
 <button class="chip" data-in195="baskin" data-id="${Y.id}" ${canAz?'disabled':''}>🌙 Gece baskını<small>${canAz?'Canın çok az; önce iyileş.':`${adam?`Yanına ${adam} seçme adam alırsın; nöbetçileri onlar susturur. `:'Tek başına girersin. '}Sana ${nb} nöbetçi ve reis kalır.`}</small></button>
 <button class="chip" data-a="yerSec" data-k="saldir">⚔ Ordunla saldır<small>${S.asker&&S.asker.sayi?`Ordun ${Math.floor(S.asker.sayi)} kişi; meydan savaşı.`:'Ordun yok.'}</small></button>
 <button class="chip" data-a="yerSec" data-k="gozetle">👁 Gözetle, uzaklaş<small>İz sürme becerin artar.</small></button>
 <button class="chip exit" data-a="yerSec" data-k="devam">↩ Yoluna devam</button></div></div>`;}
function baskin(id){const Y=YER[id];if(!Y||!aktifMi(Y)||!window.__sd180)return;const o=bilgi(Y);const nb=nobetSay(Y);
 const T=['kalkan','mizrak','kalkan','mizrak'].slice(0,nb).concat(['komutan']);
 const AD=['Uyuklayan nöbetçi','Bıçaklı gözcü','Kapı bekçisi','Mızraklı haydut'];const IM=['cp_c_bekci','cp_c_kolcu','cp_c_bekci','cp_c_tufekli'];
 S.yerOlay=null;
 window.__sd180.basla({mod:'in195',c:id,reis:reisAd(Y,o),dizi:T,adlar:T.map((t,i)=>t==='komutan'?'Reis '+reisAd(Y,o):AD[i]),img:T.map((t,i)=>t==='komutan'?'cp_c_sagkol':IM[i]),set:'kabadayi',bg:'kart/savas/arazi_orman.jpg'});}
function temizle(Y,ordu){const o=bilgi(Y),c=Y.c;o.temiz=S.gun||0;
 const para=Math.round(o.sayi*6+70+Math.random()*60);S.para+=para;let m=` Yağma sandıklarından ${para} akçe çıktı.`;
 if(Math.random()<0.4){S.stok=S.stok||{};S.stok.mucevher=(S.stok.mucevher||0)+1;m+=' Bir kesede mücevher buldun.';}
 const esir=3+Math.floor(Math.random()*5);let kap=0;try{kap=Math.max(0,cap()-S.asker.sayi);}catch(e){}const al=Math.min(esir,kap);
 if(al>0){try{askerEkle('acemi',al);m+=` Zincirdeki ${esir} esiri çözdün; ${al} tanesi sana katıldı.`;}catch(e){}}else m+=` Zincirdeki ${esir} esiri çözdün; köylerine döndüler.`;
 try{itibarEkle(ordu?8:15);}catch(e){}try{S.lordIliski[c]=cl((S.lordIliski[c]||0)+8,-100,100);}catch(e){}
 try{const H=sh();if(H){H.etki(c,'guvenlik',15);H.etki(c,'refah',4);}}catch(e){}
 try{window.__nf193&&window.__nf193.nEkle(3);}catch(e){}
 try{akisEkle(`🏕 ${shAd(c)} yakınlarındaki eşkıya ini temizlendi; yollar rahatladı.`,'olay');}catch(e){}
 return m;}
window.__dalBitir_in195=function(D,neden,p){const Y=YER[D.c];try{S.can=cl(Math.round(D.can*100),5,100);kazan('dovus',4+D.olu*3);}catch(e){}
 let m,res;
 if(neden==='hepsi'&&Y){m=`Reis ${D.reis} dizlerinin üstüne çöktü; adamları karanlığa kaçıştı. İn senin.`+temizle(Y,false);res='zafer';}
 else if(neden==='cekil'){m=`Karanlıkta geri çekildin; ${D.olu} kişiyi yere sermiştin. Reis bu gece tetikte olacak.`;res='cekil';if(Y)bilgi(Y).sayi+=1;}
 else{const k=Math.min(S.para||0,Math.round((S.para||0)*0.2));S.para=(S.para||0)-k;m=`Reisin adamları seni yere serdi; kesene el koyup ormana attılar. ${D.olu} kişiyi düşürmüştün.${k?` −${k} akçe.`:''}`;res='yenilgi';if(Y)bilgi(Y).sayi+=3;}
 S.son=null;window.__in195son={m,res,id:D.c};
 try{if(S.aktif){S.aktif.durdu=true;}}catch(e){}
 try{kaydet();}catch(e){}render();};
function sonucHTML(R){return `<div id="in195s"><div class="nf-cagri"><div class="nf-cres" style="background-image:url(kart/mekan/${R.res==='zafer'?'sonuc_zafer':'sonuc_yenilgi'}.jpg);background-size:cover;background-position:center"></div><small>Eşkıya ini</small><b>${R.res==='zafer'?'🏕 İn temizlendi':R.res==='cekil'?'↩ Geri çekildin':'☠ Yenildin'}</b><p>${esc2(R.m)}</p><div class="sy-btn2"><button data-in195="tamam">Tamam</button><span></span></div></div></div>`;}
/* ordu savaşı ile alınırsa da in temizlenir */
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__inTmp=fab(f);try{(0,eval)(ad+'=window.__inTmp');}catch(e){}}
bagla('kampGanimet',f=>function(){const a=S.aktif,id=a&&a.kampSaldiri,Y=id&&YER[id];const r=f.apply(this,arguments);try{if(Y&&Y.tur==='kamp'&&aktifMi(Y))return r+temizle(Y,true);}catch(e){}return r;});
bagla('yerHTML',f=>function(){try{const O=S.yerOlay,Y=O&&YER[O.id];if(Y&&Y.tur==='kamp'&&!O.cevap)return inHTML(Y);}catch(e){}return f.apply(this,arguments);});
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&(S.gun||0)%7===0)haftalik();}catch(e){}return r;});
bagla('render',f=>function(){const r=f.apply(this,arguments);try{const R=window.__in195son;let el=document.getElementById('in195s');if(R&&!S.dal&&!S.duello){if(!el){document.body.insertAdjacentHTML('beforeend',sonucHTML(R));}}else if(el&&!R)el.remove();}catch(e){}return r;});
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-in195]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();
 const k=b.dataset.in195;
 if(k==='baskin')return baskin(b.dataset.id);
 if(k==='tamam'){window.__in195son=null;const el=document.getElementById('in195s');if(el)el.remove();try{if(S.aktif){if(window.__sd218&&S.aktif.tur==='yol'){window.__sd218.dur('⛺ Eşkıya ininin önünde ordugâh kurdun.');kaydet();}else{S.aktif.durdu=false;zamanla();}}}catch(e){}try{render();}catch(e){}}},true);
window.__in195={IN,bilgi,aktifMi,kaleMi,inler,haftalik,baskin,temizle,nobetSay};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent=`
.in195 .in-res{height:19vh;border-radius:12px;background-size:cover,cover,cover;background-position:center;display:flex;flex-direction:column;justify-content:flex-end;padding:10px 12px;margin-bottom:6px}
.in195 .in-res b{font-size:19px;color:#f6e7c4;text-shadow:0 2px 6px #000}.in195 .in-res small{color:#e8c25a;font-size:13px;text-shadow:0 1px 4px #000}
.in195 .chips{margin-top:4px}.in195 .in-not{font-size:13px;margin:4px 2px;opacity:.85}.in195 .in-bil{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}.in195 .in-bil span{background:rgba(0,0,0,.35);border:1px solid rgba(232,194,90,.4);border-radius:9px;padding:3px 8px;font-size:13px;color:#f1dfb4}
#in195s{position:fixed;inset:0;z-index:9650;display:flex;justify-content:center;align-items:center;background:rgba(8,5,3,.78)}`;document.head.appendChild(st);}
})();

/* ================= ADIM 196: DÜZEN — TEK TİP YAZI VE DÜĞME =================
   Kullanıcı isteği: "bi yazılar büyük bi küçük, butonlar bi oturuyor bi oturmuyor" bir daha olmasın.
   1) Yazı boyları derleyicide (src/derle.py) 7 basamaklı ölçeğe oturtulur: 11 · 13 · 15 · 17 · 19 · 22 · 28.
   2) Düğme yazısı hiçbir ekranda 13 px'in altına inmez; açıklama (small) 11 px. Sıkışık ekran modu da bunu küçültemez.
   3) Kare düğme ızgaraları (.tilegrid) düğme sayısına göre kendini dizer, satır hep dolu olur:
        1 düğme → tam genişlik · 2 ve 4 → ikili · 3, 5, 6+ → üçlü; son satırda artan düğmeler satırı paylaşır.
   4) Aynı satırdaki düğmeler aynı yüksekliktedir.
   test/bekci.py her ekranda bunları ölçer (taşan yazı, eşit olmayan satır, 11 px altı yazı). */
(function(){
if(typeof document==='undefined'||!document.head||window.__dz196)return;window.__dz196=1;
const st=document.createElement('style');st.id='dz196';st.textContent=`
body .chips.tilegrid{display:grid!important;grid-template-columns:repeat(6,1fr)!important;gap:7px!important;align-items:stretch!important}
body .chips.tilegrid>.chip{grid-column:span 2;min-width:0!important;margin:0!important;font-size:13px!important;line-height:1.2!important;height:auto!important}
body .chips.tilegrid>.chip.exit{grid-column:1/-1!important}
body .chips.tilegrid>.chip small{font-size:11px!important}
body .chips.tilegrid>.chip .ti{width:34px!important;height:34px!important;font-size:19px!important;flex:none!important}
body.panelkomp #app .win .chips.tilegrid .chip,body.sehirkomp .win .chips.tilegrid .chip,.harsheet .chips.tilegrid .chip{font-size:13px!important;min-height:58px!important}
body.panelkomp #app .win .chips.tilegrid .chip .ti,body.sehirkomp .tilegrid .chip .ti,.harsheet .chips.tilegrid .chip .ti{width:30px!important;height:30px!important;font-size:17px!important}
body .chip{font-size:max(13px,1em)}
html body .seg button,html body #app .win .seg button,html body #app .win .seg.wrap button,html body #app .win .seg.segtile button,html body.panelkomp #app .win .seg button,html body.sehirkomp #app .win .seg button{font-size:13px!important}
html body #app .win .chips.tilegrid>.chip,html body.panelkomp #app .win .chips.tilegrid>.chip,html body.sehirkomp #app .win .chips.tilegrid>.chip,html body .kbt .chip,html body #app .win .kbt .chip,html body.tekuzun #app .kmal .kbt .chip,html body #app .win .chips>.chip{font-size:13px!important}
html body .chip small,html body #app .win .chip small,html body .seg button small{font-size:11px!important}
/* sığmayan ekranda önce açıklamalar gizlenir, kareler kısalır (yazı boyu değişmez) */
html body.dzkisa #app .win .chips.tilegrid>.chip small:not(.fy){display:none!important}
html body.dzkisa #app .win .chips.tilegrid>.chip{min-height:50px!important;padding:6px 3px!important;gap:2px!important}
html body.dzkisa #app .win .chips.tilegrid>.chip .ti{width:28px!important;height:28px!important;font-size:17px!important}
/* sığmayan ekranda sahne resmi GİZLENMEZ: ince şerit olur (görsel kalsın) */
html body.teksahne #app .win .asahne,html body.teksahne.panelkomp #app .win .asahne,html body.teksahne #app .win .sfscene,html body.teksahne.panelkomp #app .win .sfscene{display:block!important;height:74px!important;min-height:0!important;max-height:74px!important;overflow:hidden!important;background-size:cover!important;background-position:center 45%!important;margin:2px 0 4px!important}
html body.teksahne #app .win .asahne>*,html body.teksahne #app .win .sfscene>*{height:100%!important;max-height:74px!important;object-fit:cover}
html body #app .win .asahne.m181{max-height:180px;overflow:hidden}
html body #app .win .asahne.m181>img.m181img{width:100%;height:100%;object-fit:cover;display:block}
html body.dzdiyalog #app .win .diyalog{display:none!important}
.kr196{height:110px;margin:0 0 6px;border-radius:10px;background:linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(20,12,6,.85)),url(kart/mekan/divan.jpg) center 35%/cover;border:1px solid rgba(232,194,90,.35)}
html body.teksahne .kr196{height:70px}
`;document.head.appendChild(st);
/* ızgarayı düğme sayısına göre diz */
function diz(){try{document.querySelectorAll('.chips.tilegrid').forEach(g=>{const L=[...g.children].filter(c=>c.classList&&c.classList.contains('chip')&&!c.classList.contains('exit')&&c.offsetParent!==null&&getComputedStyle(c).display!=='none');
  const n=L.length;if(!n)return;const kol=n===1?1:(n===2||n===4)?2:3;const tam=Math.floor(n/kol)*kol,art=n-tam;
  if(g.style.getPropertyValue('grid-template-columns')!=='repeat(6, 1fr)')g.style.setProperty('grid-template-columns','repeat(6, 1fr)','important');
  L.forEach((c,i)=>{let sp=6/kol;if(i>=tam&&art)sp=6/art;const v='span '+sp;if(c.style.getPropertyValue('grid-column')!==v+' / '+v&&c.style.getPropertyValue('grid-column')!==v)c.style.setProperty('grid-column',v,'important');});});}catch(e){}}
/* krallık sekmesi: üstte taht odası resmi */
function krallikResim(){try{if(typeof UI==='undefined'||UI.sekme!=='krallik')return;const w=document.querySelector('#app .win');if(!w||w.querySelector('.kr196'))return;const h=w.querySelector('h3');if(!h)return;
 const d=document.createElement('div');d.className='kr196';h.insertAdjacentElement('afterend',d);}catch(e){}}
let bek=false;const planla=()=>{if(bek)return;bek=true;requestAnimationFrame(()=>{bek=false;diz();krallikResim();});};
try{new MutationObserver(planla).observe(document.body,{childList:true,subtree:true});}catch(e){}
window.__dz196={diz};
})();
/* giriş ekranı: "Devam et" portresi görünsün, yazı kaymasın; "Yeni hayat" sıkışmasın */
(function(){if(typeof document==='undefined'||!document.head)return;const st=document.createElement('style');st.textContent=`
html body .giris.g2.kt .g2btn.devam{min-height:76px!important;height:auto!important;padding:8px 26px 8px 86px!important;justify-content:flex-start!important}
html body .giris.g2.kt .g2btn.devam .g2por{display:block!important;position:absolute!important;left:30px!important;top:50%!important;transform:translateY(-50%)!important;width:46px!important;height:56px!important;flex:none!important;z-index:3}
html body .giris.g2.kt .g2btn.devam .g2por svg{width:100%!important;height:100%!important}
html body .giris.g2.kt .g2btn.devam .g2m{align-items:flex-start!important;text-align:left!important;min-width:0;flex:1;gap:1px!important}
html body .giris.g2.kt .g2btn.devam .g2m b{font-size:19px!important;white-space:nowrap}
html body .giris.g2.kt .g2btn.devam .g2m em,html body .giris.g2.kt .g2btn.devam .g2m small{font-size:13px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;display:block}
html body .giris.g2.kt .g2btn.yeni:not(.bas){min-height:56px!important;height:auto!important;padding:7px 30px!important}
html body .giris.g2.kt .g2btn.yeni:not(.bas) .g2m{gap:2px!important}
`;document.head.appendChild(st);})();
/* ---- düello resmi: iPhone büyük resimleri bellekten atabiliyor; düello başlarken rakibin resim şeridi çözülüp elde tutulur ---- */

/* ================= ADIM 197b: HER ŞEY BAŞTAN AÇIK =================
   Hazır kayıtlar kaldırılınca bu kısım da yanlışlıkla gitmişti; geri geldi: hikâye zinciri, kademeli açılma ve öğretici yok. */
(function(){
if(typeof window==='undefined'||window.__ha197b)return;window.__ha197b=1;
/* Bannerlord gibi: her şey baştan açık, kademeli açılan hikâye zinciri yok (Ayarlar › Özellikler'den geri alınabilir) */
/* Kullanıcı isteği: kademeli açılma, hikâye zinciri ve başlangıç öğreticisi TAMAMEN kalktı; oyunun başından her şey açık. */
try{if(typeof CFG!=='undefined'){if(CFG.hepsiAcik!==true||!CFG.bl197){CFG.hepsiAcik=true;CFG.bl197=1;cfgKaydet();}}}catch(e){}
function zincirTemizle(){try{if(typeof S==='undefined'||!S||S.ekran!=='oyun')return;let deg=false;
 if(S.zincir){const zk=S.hikayeKart&&S.hikayeKart.zk;S.zincir=null;if(zk)S.hikayeKart=null;deg=true;}
 if(S.ogretici&&!S.duello&&!S.ikna&&!S.savas){S.ogretici=null;deg=true;}
 if(S.acik&&typeof KILIT!=='undefined'){try{KILIT.forEach(K=>{if(S.acik[K.id]==null){S.acik[K.id]=S.gun||0;deg=true;}});}catch(e){}}
 if(deg){try{kaydet();}catch(e){}}}catch(e){}}
try{const _rz=render;render=function(){zincirTemizle();try{if(typeof CFG!=='undefined')CFG.hepsiAcik=true;}catch(e){}return _rz.apply(this,arguments);};}catch(e){}
if(document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="hepsiAcik"]');if(b){ev.stopImmediatePropagation();ev.preventDefault();}},true);
if(document.head){const s2=document.createElement('style');s2.textContent='.seg:has([data-a="hepsiAcik"]),label:has(+ .seg [data-a="hepsiAcik"]){display:none!important}';document.head.appendChild(s2);}
})();

/* ================= ADIM 198: SADE HARİTA =================
   Kullanıcı isteği: haritada bir şehre (ya da yere) dokunmadıkça hiçbir alt pencere yok; en üstte yalnız 🔍.
   · Şehir/yer seçilince alt kart açılır: yalnız yola çık, şehre gir, kuşat gibi işler. Renk açıklaması, uzun yazı,
     "yakındaki özel yerler" listesi ve arama kutusu karttan kalktı (yerler yakınlaşınca haritada zaten görünüyor).
   · Kartın sağ üstündeki ✕ seçimi kaldırır, kart kapanır.
   · 🔍: küçük arama penceresi; şehir seçince kart o şehir için açılır. */
(function(){
if(typeof document==='undefined'||!document.body||window.__hs198)return;window.__hs198=1;
const st=document.createElement('style');st.textContent=`
body.harTam:not(.harSec) .harsheet{display:none!important}
body.harTam.harSec .harsheet{transform:none!important}
body.harTam .harsheet .lejant2,body.harTam .harsheet>.tx,body.harTam .harsheet .hargrup,body.harTam .harsheet .harara{display:none!important}
body.harTam #harFab{display:none!important}
#hs198b{position:fixed;z-index:60;top:calc(var(--tbh,96px) + 10px);left:50%;transform:translateX(-50%);width:46px;height:46px;border-radius:50%;border:1.5px solid rgba(232,194,90,.8);background:rgba(14,10,6,.82);color:#f3dfa6;font-size:22px;display:none;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,.5)}
body.harTam:not(.harHareket) #hs198b{display:flex}
#hs198{position:fixed;inset:0;z-index:9500;background:rgba(8,5,3,.72);display:flex;flex-direction:column;align-items:stretch;padding:calc(var(--tbh,96px) + 8px) 12px 90px}
#hs198 .hs-k{background:linear-gradient(#2c1d10,#1a1109);border:1.5px solid #b88a3a;border-radius:14px;padding:10px;max-height:100%;display:flex;flex-direction:column;gap:8px;overflow:hidden}
#hs198 .hs-u{display:flex;align-items:center;gap:8px}#hs198 .hs-u b{flex:1;color:#f3dfa6;font-size:15px}
#hs198 .hs-x{width:34px;height:34px;border-radius:50%;border:1px solid rgba(232,194,90,.6);background:rgba(0,0,0,.3);color:#f3dfa6;font-size:15px}
#hs198 .harara{display:flex!important;flex-direction:column;gap:6px;min-height:0;overflow:hidden}
#hs198 #hs198a{width:100%;font-size:17px;padding:10px 12px;border-radius:10px;border:1px solid #b88a3a;background:#120c07;color:#f6e8c8}
#hs198 #hs198s{overflow-y:auto;display:flex;flex-direction:column;gap:5px;max-height:55vh}
.hs198k{position:absolute;top:6px;right:8px;z-index:5;width:32px;height:32px;border-radius:50%;border:1px solid rgba(232,194,90,.6);background:rgba(0,0,0,.35);color:#f3dfa6;font-size:15px;line-height:1}
body.harTam.harSec .harsheet{position:fixed}
#hs198 #hs198s .chip{width:100%;text-align:left}`;document.head.appendChild(st);
const vis=()=>document.body.classList.contains('harTam');
function secili(){try{return !!(S&&(S.hedef||S.hedefYer));}catch(e){return false;}}
function uygula(){const b=document.body;b.classList.toggle('harSec',vis()&&secili());
 try{const sh=document.getElementById('harSheet');if(sh&&!sh.querySelector('.hs198k')){const x=document.createElement('button');x.className='hs198k';x.setAttribute('data-hs','kapat');x.setAttribute('aria-label','Kapat');x.textContent='✕';sh.insertBefore(x,sh.firstChild);}}catch(e){}
 let k=document.getElementById('hs198b');if(!k){k=document.createElement('button');k.id='hs198b';k.setAttribute('aria-label','Şehir ara');k.textContent='🔍';document.body.appendChild(k);}}
function araAc(){let o=document.getElementById('hs198');if(o)return;o=document.createElement('div');o.id='hs198';
 UI.harAra='';let ic='<div class="harara"><input type="search" id="hs198a" placeholder="Şehir adı… (örn. Bursa)" autocomplete="off" autocapitalize="off"><div id="hs198s"></div></div>';
 o.innerHTML=`<div class="hs-k"><div class="hs-u"><b>🔍 Şehir ara</b><button class="hs-x" data-hs="x">✕</button></div>${ic}</div>`;document.body.appendChild(o);
 setTimeout(()=>{const i=document.getElementById('hs198a');if(i)try{i.focus();}catch(e){}},60);sonuc();}
function sonuc(){const e=document.getElementById('hs198s');if(!e)return;let h='';try{h=harAraSonuc();}catch(x){}e.innerHTML=h;}
document.addEventListener('input',ev=>{const t=ev.target;if(t&&t.id==='hs198a'){UI.harAra=t.value;sonuc();}});
function araKapat(){const o=document.getElementById('hs198');if(o)o.remove();}
try{const _r=render;render=function(){const r=_r.apply(this,arguments);try{uygula();if(!vis())araKapat();}catch(e){}return r;};}catch(e){}
document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;
 if(t.closest('#hs198b')){ev.preventDefault();ev.stopImmediatePropagation();araAc();return;}
 if(t.closest('[data-hs="x"]')||(t.id==='hs198')){ev.preventDefault();ev.stopImmediatePropagation();araKapat();return;}
 const hc=t.closest('#hs198 [data-c]');if(hc){const c=hc.dataset.c;setTimeout(()=>{araKapat();window.__git25(c);},30);return;}
 const h=t.closest('[data-hs="kapat"]');if(h&&vis()){ev.preventDefault();ev.stopImmediatePropagation();S.hedef=null;S.hedefYer=null;try{render();}catch(e){}}},true);
window.__hs198={uygula,araAc,araKapat};
})();
/* ---- harita hafifletme: uzakta köyler tek nokta, yakınlaşınca tam çizim (kasma azalır) ---- */
(function(){try{if(typeof koylerSVG!=='function')return;const _k=koylerSVG;
 koylerSVG=function(){try{const z=(typeof UI!=='undefined'&&UI.harZoom)||1;if(z<4.5){let s='';Object.values(YER).forEach(Y=>{if(Y.tur!=='koy')return;const sec=S.hedefYer===Y.id;
   s+=`<g class="koy" data-y="${Y.id}"><circle cx="${(+Y.x).toFixed(2)}" cy="${(+Y.y).toFixed(2)}" r="${sec?1.1:.75}" fill="#cbbb9a" stroke="#4a3a24" stroke-width=".18"/></g>`;});return s;}}catch(e){}return _k.apply(this,arguments);};}catch(e){}})();

/* ================= ADIM 199: YOLUN — kökene göre görev zinciri =================
   Kullanıcı isteği: oyun baştan çok serbest bırakmasın; kökenine ve çocukluğuna göre görev versin, en az 1. nam kademesine
   (Tanınan, itibar 60) kadar oyuncuyu yönlendirsin.
   4 yol: 🕯 Sokak · ⚔ Kılıç · ⚖ Kervan · 🏛 Saray. Her yol 6 adım; her adım küçük ödül verir (akçe + itibar).
   · Üstteki hedef şeridi yolun adımını gösterir; dokununca doğrudan oraya götürür.
   · Adım bitince kart: ödül + sıradaki görev. Oyunun başında yolu anlatan giriş kartı.
   · Karakter sekmesinde "Senin yolun" kartı: adımlar, ilerleme, yolu değiştirme.
   · Hazır kayıtlarda ve zaten tanınmış (itibar ≥ 60) eski oyunlarda kendiliğinden başlamaz; karakter sekmesinden açılabilir.
   Hiçbir sistemi kilitlemez; yalnız yön gösterir. */
(function(){
if(typeof window==='undefined'||window.__yl199)return;window.__yl199=1;
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const say=k=>((S.say||{})[k]||0);
const ordu=()=>{try{return Math.floor(orduSay());}catch(e){return 0;}};
const stokTop=()=>{try{return Object.entries(S.stok||{}).filter(([k])=>!!(typeof MALLAR!=='undefined'&&MALLAR[k])).reduce((a,[,v])=>a+(+v||0),0);}catch(e){return 0;}};
const sr=()=>S.sr187||{sp:0,r:0,adam:[]};
const lordMax=()=>{try{return Math.max(0,...Object.values(S.lordIliski||{}));}catch(e){return 0;}};
const kupa=()=>(S.kupalar||[]).length+Object.keys(S.turnuvaKatil||{}).length+Object.keys((S.gt239&&S.gt239.gun)||{}).length;
const git=(o)=>()=>{try{S.olay161=null;S.hikayeKart=null;if(o.dunya){S.mod='dunya';S.panel=null;UI.sekme='harita';}else if(S.mod==='dunya'&&(S.aktif||S.poz218)&&o.panel){/* yoldayken şehir mekânı açılmaz */S.panel=null;UI.sekme='harita';try{toast('Yoldasın. Önce bir şehre var, görev seni orada bekler.');}catch(e){}}
 else{if(S.mod==='dunya'&&!S.aktif){S.mod='sehir';}UI.sekme=o.sekme||'harita';S.panel=o.panel||null;}
 if(o.ui)Object.assign(UI,o.ui);render();}catch(e){}};
/* görev kartındaki durum satırları: [tamam mı, yazı] */
const iler=(ad,v,h)=>{v=Math.max(0,Math.floor(v||0));return [v>=h,`${ad} ${Math.min(v,h).toLocaleString('tr-TR')}/${h.toLocaleString('tr-TR')}`];};
const timarSart=()=>{const T=HIZMET.timar,c=S.hizmet&&S.hizmet.lord,L=S.lordIliski||{},b=c||Object.keys(L).filter(x=>CITY_EK[x]&&CITY_EK[x].lord).sort((x,z)=>(L[z]||0)-(L[x]||0))[0],n=nam();
 return [[n>=T.nam,`Nam ${NAM[T.nam].ad}${n>=T.nam?'':' (sende '+NAM[n].ad+')'}`],iler(b?`${CITY_EK[b].lord} ile ilişki`:'Lordla ilişki',b?L[b]:0,T.iliski)];};
/* baz: adım başlarken anlık değerler */
const BAZ=()=>({arena:(S.yol199&&S.yol199.ev.arena)||0,haydut:say('haydut'),sat:say('sat'),sehir:S.sehir,stok:stokTop(),sp:sr().sp||0,dovus:(S.beceri||{}).dovus||0,
 kupa:kupa(),atolye:(S.atolyeler||[]).length,kervan:(S.kervanlar||[]).length,kabul:Object.keys(S.kabulGun||{}).length,soz:((S.beceri||{}).siyaset||0)+((S.beceri||{}).hitabet||0)});
const YOL={
 sokak:{ik:'🕯',ad:'Sokak yolu',giris:'Sokakta büyüdün. Kimse sana bir şey vermedi; ne aldıysan kendin aldın. Bu şehrin arka sokakları seni tanır, sen de onları. Önce bir kese kes, adını duyur; sonra sokaklara hükmet.',
  A:[{m:'Arka sokaklara git',ip:'Şehir › Han ve sokaklar › Arka sokaklar',ok:B=>S.panel==='arka',go:git({panel:'arka'}),o:{para:20,itibar:5}},
     {m:'Çarşıda ilk keseni kap',ip:'Arka sokaklar › Gizli işler › Kese kapma: basılı tut, altın bantta bırak',ok:B=>(sr().sp||0)>B.sp,go:git({panel:'arka',ui:{ak201:'is'}}),o:{para:30,itibar:10}},
     {m:'Sokakta 6 puan daha topla',ip:'Gizli işler ve yasak dövüş puan verir',st:B=>[iler('Puan',(sr().sp||0)-B.sp,6)],ok:B=>(sr().sp||0)>=B.sp+6,go:git({panel:'arka'}),o:{para:40,itibar:12}},
     {m:'Yankesici rütbesine yüksel',ip:'Sokak puanı 18 olunca rütbe gelir',st:()=>[iler('Sokak puanı',sr().sp,18)],ok:B=>(sr().r||0)>=1||(sr().sp||0)>=18,go:git({panel:'arka'}),o:{para:60,itibar:15}},
     {m:'Tayfana ilk adamı al',ip:'Arka sokaklar › 👥 Tayfa',ok:B=>(sr().adam||[]).length>=1,go:git({panel:'arka',ui:{sr187:'tayfa'}}),o:{para:80,itibar:15}},
     {m:'Kabadayı rütbesine yüksel',ip:'Sokak puanı 130',st:()=>[iler('Sokak puanı',sr().sp,130)],ok:B=>(sr().r||0)>=2||(sr().sp||0)>=130,go:git({panel:'arka'}),o:{para:150,itibar:25}}]},
 kilic:{ik:'⚔',ad:'Kılıç yolu',giris:'Avluda talim sesiyle büyüdün. Kılıç senin dilin. Önce arenada adını duyur, sonra adam topla ve yolları kesen haydutları kovala. Bir lord seni fark edene kadar durma.',
  A:[{m:'Arenada dövüş dersi al ya da dövüş',ip:'Dış mahalle › Arena',ok:B=>((S.beceri||{}).dovus||0)>=B.dovus+5,go:git({panel:'arena'}),o:{para:20,itibar:5}},
     {m:'Arenada bir rakibi yen',ip:'Arena › Dövüş: rakibin hamlesini oku',ok:B=>(S.yol199.ev.arena||0)>B.arena,go:git({panel:'arena'}),o:{para:40,itibar:10}},
     {m:'10 asker topla',ip:'Arena › Asker al (ya da köylerden)',st:()=>[iler('Asker',ordu(),10)],ok:B=>ordu()>=10,go:git({panel:'arena'}),o:{para:60,itibar:10}},
     {m:'Haritada bir haydut çetesini yen',ip:'Harita › 🏴 işaretine dokun, git, saldır',ok:B=>say('haydut')>B.haydut,go:git({dunya:1}),o:{para:80,itibar:15}},
     {m:'Bir turnuvaya katıl',ip:'Arena › Turnuva',ok:B=>kupa()>B.kupa,go:git({panel:'arena'}),o:{para:60,itibar:12}},
     {m:'Bir lordun hizmetine gir',ip:'Saray › Lordun salonu › Hizmet ve asker',ok:B=>!!S.hizmet,go:git({panel:'lord'}),o:{para:120,itibar:20}}]},
 kervan:{ik:'⚖',ad:'Kervan yolu',giris:'Evde terazi, defter ve yabancı diller vardı. Sen akçenin dilini bilirsin: ucuz al, pahalı sat. Önce bir mal al, başka şehirde kârla sat; sonra atölyeler, kervanlar.',
  A:[{m:'Pazardan bir mal al',ip:'Ticaret › Pazar › bir mala dokun › Al',ok:B=>stokTop()>B.stok,go:git({panel:'pazar'}),o:{para:20,itibar:5}},
     {m:'Yol için 3 asker tut',ip:'Yollar haydut dolu. Dış mahalle › Arena › Asker al',st:()=>[iler('Asker',ordu(),3)],ok:B=>ordu()>=3,go:git({panel:'arena'}),o:{para:0,itibar:5}},
     {m:'Malı başka bir şehirde sat',ip:'Haritadan başka şehre git, Ticaret › Pazar › Sat',ok:B=>say('sat')>B.sat&&S.sehir!==B.sehir,go:git({dunya:1}),o:{para:40,itibar:10}},
     {m:'500 akçe biriktir',ip:'Ucuz aldığını pahalı sat',st:()=>[iler('Akçe',S.para,500)],ok:B=>(S.para||0)>=500,go:git({panel:'pazar'}),o:{para:0,itibar:12}},
     {m:'Bir atölye aç',ip:'Ticaret › Atölye',ok:B=>(S.atolyeler||[]).length>B.atolye,go:git({panel:'atolye'}),o:{para:80,itibar:15}},
     {m:'İlk kervanını yola çıkar',ip:'Ticaret › Tüccar › 🐪 Kervanlar',ok:B=>(S.kervanlar||[]).length>B.kervan,go:git({panel:'tuccar',ui:{tucSek:'kervan'}}),o:{para:100,itibar:15}},
     {m:'3.000 akçe biriktir',ip:'Atölye ve kervan geliri birikir',st:()=>[iler('Akçe',S.para,3000)],ok:B=>(S.para||0)>=3000,go:git({panel:'pazar'}),o:{para:0,itibar:25}}]},
 saray:{ik:'🏛',ad:'Saray yolu',giris:'Eski bir adın, tanıdık kapıların var; ama cebin boş. Saray dili senin dilin. Önce lordun huzuruna çık, gönlünü kazan, hizmetine gir; sonra kendi tımarını al.',
  A:[{m:'Lordun huzuruna çık',ip:'Saray › Lordun salonu › Huzur',ok:B=>Object.keys(S.kabulGun||{}).length>B.kabul||S.panel==='lord'&&!!S.huzur,go:git({panel:'lord'}),o:{para:20,itibar:5}},
     {m:'Bir lordla ilişkini 15\'e çıkar',ip:'Huzurda sohbet, methiye, hediye. Bugün konuştuysan yarın yeniden dene; hediye ve han sohbeti de puan kazandırır',st:()=>[iler('İlişki',lordMax(),15)],ok:B=>lordMax()>=15,go:git({panel:'lord'}),o:{para:40,itibar:10}},
     {m:'Siyaset ve hitabetini 10 puan artır',ip:'Huzur konuşmaları, han sohbetleri, kitaplar',st:B=>[iler('Puan',((S.beceri||{}).siyaset||0)+((S.beceri||{}).hitabet||0)-B.soz,10)],ok:B=>(((S.beceri||{}).siyaset||0)+((S.beceri||{}).hitabet||0))>=B.soz+10,go:git({panel:'lord'}),o:{para:40,itibar:12}},
     {m:'Bir lordun hizmetine gir',ip:'Lordun salonu › Hizmet ve asker',ok:B=>!!S.hizmet,go:git({panel:'lord'}),o:{para:80,itibar:15}},
     {m:'Bir lordla ilişkini 40\'a çıkar',ip:'Hizmet et, görev yap, hediye ver',st:()=>[iler('İlişki',lordMax(),40)],ok:B=>lordMax()>=40,go:git({panel:'lord'}),o:{para:100,itibar:15}},
     {m:'Tımar al',ip:'Lordun salonu › Hizmet › Tımar',st:timarSart,ok:B=>!!(S.hizmet&&/timar|zeamet/.test(S.hizmet.tur)),go:git({panel:'lord'}),o:{para:150,itibar:25}}]}};
function yolSec(){const k=S.koken||'';if(k==='oksuz')return 'sokak';if(k==='asker')return 'kilic';if(k==='tuccar'||k==='esnaf')return 'kervan';if(k==='dusmus'||k==='alim')return 'saray';
 const b=S.beceri||{};const p={kilic:(b.dovus||0)+(b.binicilik||0)/2+(b.taktik||0),kervan:(b.ticaret||0)+(b.zanaat||0)/2,saray:(b.siyaset||0)+(b.hitabet||0),sokak:(b.izsurme||0)};
 if(k==='koylu')p.kilic+=6;return Object.keys(p).sort((a,c)=>p[c]-p[a])[0];}
function Y(){return S.yol199;}
function baslat(k,sessiz){S.yol199={k,adim:0,baz:BAZ(),ev:{arena:0},bitti:false,giris:sessiz?1:0,son:null,t0:S.gun||0};}
function adimObj(){const y=Y();if(!y||y.bitti)return null;return YOL[y.k].A[y.adim]||null;}
function kontrol(){if(typeof S==='undefined'||!S||S.ekran!=='oyun')return;
 if(S.yol199===undefined){const yeni=(S.itibar||0)<60&&!S._hazir;if(yeni)baslat(yolSec(),false);else S.yol199=null;}
 const y=Y();if(!y||y.bitti)return;y.ev=y.ev||{arena:0};
 if(S.duello||S.savas||S.dal||y.son)return;
 const A=adimObj();if(!A)return;let ok=false;try{ok=A.ok(y.baz||BAZ());}catch(e){}
 if(ok){S.para=(S.para||0)+(A.o.para||0);try{itibarEkle(A.o.itibar||0);}catch(e){S.itibar=(S.itibar||0)+(A.o.itibar||0);}
  try{gunlukYaz(`🧭 ${YOL[y.k].ad}: "${A.m}" tamam.`);}catch(e){}
  y.son={m:A.m,o:A.o,i:y.adim};y.adim++;y.baz=BAZ();if(y.adim>=YOL[y.k].A.length)y.bitti=true;try{kaydet();}catch(e){}}}
/* ---- kartlar ---- */
function kart(ic){let o=document.getElementById('yl199');if(!o){o=document.createElement('div');o.id='yl199';document.body.appendChild(o);}o.innerHTML=`<div class="yl-k">${ic}</div>`;}
function kartKapat(){const o=document.getElementById('yl199');if(o)o.remove();}
function girisKart(){const y=Y(),T=YOL[y.k],A=adimObj();let kk='';try{const K=(window.KOKEN||[]).find(x=>x.k===S.koken);if(K)kk=K.ik+' '+K.ad;}catch(e){}
 kart(`<div class="yl-res yl-${y.k}"><span>${T.ik}</span></div><small>${kk?esc2(kk)+' · ':''}Senin yolun</small><b>${T.ik} ${T.ad}</b><p>${esc2(T.giris)}</p>
 <div class="yl-ilk">İlk görev: <b>${esc2(A.m)}</b><em>${esc2(A.ip)}</em></div><p class="yl-not">Oyunu öğrenene kadar bir iki küçük iş. Sonrası senin.</p>
 <div class="yl-b"><button data-yl="git">${T.ik} Yola koyul</button></div>`);}
function tamamKart(){const y=Y(),T=YOL[y.k],s=y.son,A=adimObj();
 kart(`<div class="yl-res yl-${y.k} ok"><span>✔</span></div><small>${T.ik} ${T.ad} · görev ${s.i+1}/${T.A.length}</small><b>Görev tamam</b><p>${esc2(s.m)}</p>
 <div class="yl-od">${s.o.para?`<span>🪙 +${s.o.para} akçe</span>`:''}${s.o.itibar?`<span>⭐ +${s.o.itibar} itibar</span>`:''}</div>
 ${A?`<div class="yl-ilk">Sıradaki: <b>${esc2(A.m)}</b><em>${esc2(A.ip)}</em></div>`:`<div class="yl-ilk"><b>Yolu tamamladın!</b><em>Artık dünya senin; dilediğin gibi oyna.</em></div>`}
 <div class="yl-b">${A?`<button data-yl="git">➜ Görevin yerine git</button><button class="ikinci" data-yl="kapat">Sonra</button>`:`<button data-yl="kapat">Tamam</button>`}</div>`);}
const mesgul=()=>!document.body||S.duello||S.savas||S.dal||S.sohbet||S.konusma||S.hikayeKart||S.olum||S.dugun||S.parsomen||S.enc||S.yerOlay||(S.aktif&&!S.aktif.durdu)||[...document.querySelectorAll('#sy185,#sr187,#gz52,#tk191,#sh192,#nf193,#sf194,#in195s,#hs198,#pk171,#nm170,#sinema')].some(e=>getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden');
function kartBak(){try{if(typeof S==='undefined'||!S||S.ekran!=='oyun'||document.getElementById('yl199'))return;const y=Y();if(!y)return;if(mesgul())return;
 if(!y.giris){y.giris=1;try{kaydet();}catch(e){}girisKart();return;}
 if(y.son){tamamKart();y.son=null;try{kaydet();}catch(e){}}}catch(e){}}
/* ---- hedef şeridi: yol önce gelir ---- */
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__ylTmp=fab(f);try{(0,eval)(ad+'=window.__ylTmp');}catch(e){}}
bagla('aktifHedef',f=>function(){try{const A=adimObj();if(A){const y=Y();return {i:YOL[y.k].ik,m:`Yolun ${y.adim+1}/${YOL[y.k].A.length}: ${A.m}`,ip:A.ip,yol:1};}}catch(e){}return f.apply(this,arguments);});
bagla('hedefSeritHTML',f=>function(){let h=f.apply(this,arguments);try{if(adimObj()&&h)h=h.replace('class="hedefserit" data-a="sekme" data-v="defter"','class="hedefserit yl199s'+((S.itibar||0)<60?' yl-on':'')+'" data-yl="git"');}catch(e){}return h;});
/* arena galibiyeti duello sonucundan sayılır (yazıdan sayınca aynı rakibe ikinci galibiyet sayılmıyordu) */
bagla('duelloBitir',f=>function(z){const t=S.duello&&S.duello.tip;const r=f.apply(this,arguments);try{const y=Y();if(z&&y&&!y.bitti&&/^(arena|turnuva|trn239)$/.test(t||'')){y.ev=y.ev||{arena:0};y.ev.arena=(y.ev.arena||0)+1;}}catch(e){}return r;});
bagla('render',f=>function(){try{kontrol();}catch(e){}const r=f.apply(this,arguments);try{karakterKart();}catch(e){}try{setTimeout(kartBak,40);}catch(e){}return r;});
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{kontrol();}catch(e){}return r;});
/* ---- karakter sekmesi kartı ---- */
function karakterKart(){if(typeof UI==='undefined'||UI.sekme!=='karakter'||S.panel||S.ekran!=='oyun')return;const w=document.querySelector('#app .win');if(!w||w.querySelector('.yl-kk'))return;const y=Y();
 let h='';if(!y){h=`<div class="yl-kk"><b>🧭 Yolun yok</b><p class="note">Kökenine göre görevler istersen bir yol seç.</p><div class="yl-sec">${Object.keys(YOL).map(k=>`<button data-yl="sec" data-k="${k}">${YOL[k].ik} ${YOL[k].ad}</button>`).join('')}</div></div>`;}
 else{const T=YOL[y.k];h=`<div class="yl-kk"><b>${T.ik} ${T.ad}${y.bitti?' · tamamlandı':` · ${y.adim}/${T.A.length}`}</b>
  <div class="yl-ad">${T.A.map((a,i)=>`<p class="${i<y.adim?'ok':i===y.adim&&!y.bitti?'su':''}">${i<y.adim?'✔':i===y.adim&&!y.bitti?'➜':'·'} ${esc2(a.m)}</p>`).join('')}</div>
  <details><summary>Yolu değiştir</summary><div class="yl-sec">${Object.keys(YOL).filter(k=>k!==y.k).map(k=>`<button data-yl="sec" data-k="${k}">${YOL[k].ik} ${YOL[k].ad}</button>`).join('')}<button data-yl="birak">Yolsuz, serbest oyna</button></div></details></div>`;}
 const h3=w.querySelector('h3');if(h3)h3.insertAdjacentHTML('afterend',h);}
if(typeof document!=='undefined'&&document.body&&document.addEventListener){
 setInterval(kartBak,300);
 document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-yl]');if(!b)return;ev.preventDefault();ev.stopImmediatePropagation();const a=b.dataset.yl;
  if(a==='git'){kartKapat();const A=adimObj();if(A)A.go();return;}
  if(a==='kapat'){kartKapat();return;}
  if(a==='sec'){baslat(b.dataset.k,false);try{kaydet();}catch(e){}render();return;}
  if(a==='birak'){S.yol199=null;S.rp229serbest=1;try{kaydet();}catch(e){}render();return;}},true);
 const st=document.createElement('style');st.textContent=`
#yl199{position:fixed;inset:0;z-index:9640;display:flex;align-items:center;justify-content:center;background:rgba(8,5,3,.8);padding:14px}
#yl199 .yl-k{width:100%;max-width:400px;max-height:92vh;overflow:hidden;background:linear-gradient(#2c1d10,#160e07);border:1.5px solid #c9a24a;border-radius:16px;padding:0 0 12px;display:flex;flex-direction:column;gap:6px;color:#f1e2c0;box-shadow:0 10px 30px rgba(0,0,0,.6)}
#yl199 .yl-k>*:not(.yl-res){margin-left:14px;margin-right:14px}
#yl199 .yl-res{height:120px;background-size:cover;background-position:center;display:flex;align-items:flex-end;justify-content:center;font-size:40px;border-bottom:1px solid rgba(201,162,74,.5)}
#yl199 .yl-res span{transform:translateY(22px);width:58px;height:58px;border-radius:50%;background:#1d1209;border:2px solid #e8c25a;display:flex;align-items:center;justify-content:center;font-size:28px}
.yl-sokak{background-image:linear-gradient(transparent,rgba(0,0,0,.4)),url(kart/arka/sokak.jpg)}.yl-kilic{background-image:linear-gradient(transparent,rgba(0,0,0,.4)),url(kart/arka/arena.jpg)}
.yl-kervan{background-image:linear-gradient(transparent,rgba(0,0,0,.4)),url(kart/mekan/pazar.jpg)}.yl-saray{background-image:linear-gradient(transparent,rgba(0,0,0,.4)),url(kart/mekan/divan.jpg)}
#yl199 small{margin-top:24px;color:#d9b866;font-size:11px;letter-spacing:.5px;text-transform:uppercase}
#yl199 b{font-size:19px;color:#f6e3b0}#yl199 p{font-size:13px;line-height:1.45;margin:0}
#yl199 .yl-ilk{background:rgba(232,194,90,.1);border:1px solid rgba(232,194,90,.45);border-radius:10px;padding:8px 10px;font-size:13px}
#yl199 .yl-ilk b{font-size:15px;display:block}#yl199 .yl-ilk em{display:block;font-style:normal;font-size:11px;opacity:.8;margin-top:2px}
#yl199 .yl-not{font-size:11px;opacity:.75}
#yl199 .yl-od{display:flex;gap:8px}#yl199 .yl-od span{background:rgba(0,0,0,.35);border:1px solid rgba(232,194,90,.4);border-radius:9px;padding:4px 10px;font-size:13px}
#yl199 .yl-b{display:flex;gap:8px;margin-top:4px}#yl199 .yl-b button{flex:1;min-height:46px;border-radius:12px;border:1.5px solid #ffd98a;background:linear-gradient(#8a2a1a,#5a1810);color:#fff3d6;font-size:15px;font-weight:700}
#yl199 .yl-b button.ikinci{flex:.6;background:rgba(0,0,0,.3);border-color:rgba(232,194,90,.5);font-weight:400}
.hedefserit.yl199s{cursor:pointer}.hedefserit.yl199s.yl-on{border-color:#e8c25a!important;box-shadow:0 0 0 1px rgba(232,194,90,.5),0 0 12px rgba(232,194,90,.35);animation:yl199p 2.4s ease-in-out infinite}
@keyframes yl199p{0%,100%{box-shadow:0 0 0 1px rgba(232,194,90,.4),0 0 6px rgba(232,194,90,.2)}50%{box-shadow:0 0 0 1px rgba(232,194,90,.8),0 0 16px rgba(232,194,90,.5)}}
.yl-kk{margin:6px 0 8px;padding:9px 10px;border-radius:12px;border:1.5px solid rgba(232,194,90,.55);background:rgba(232,194,90,.07)}
.yl-kk>b{font-size:15px;color:#f6e3b0}.yl-ad p{margin:3px 0;font-size:13px;opacity:.7}.yl-ad p.ok{opacity:.55;text-decoration:line-through}.yl-ad p.su{opacity:1;color:#ffd98a;font-weight:700}
.yl-sec{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}.yl-sec button{min-height:40px;border-radius:10px;border:1px solid rgba(232,194,90,.6);background:rgba(0,0,0,.3);color:#f1e2c0;font-size:13px}
.yl-kk summary{font-size:13px;margin-top:6px;color:#d9b866}`;document.head.appendChild(st);}
window.__yl199={YOL,yolSec,baslat,kontrol,adimObj,git,iler,BAZ};
})();
/* köken seçimi: her ailenin yolu düğmede */
(function(){if(typeof document==='undefined'||!document.head)return;const st=document.createElement('style');st.textContent='.chip.kd200 em{display:block;font-style:normal;font-size:13px;color:#e8c25a;margin:2px 0 1px;font-weight:700}.chip.kd200.on em{color:#5a2408}';document.head.appendChild(st);})();

/* ================= ADIM 200: SADE ŞEHİR — 6 BÜYÜK KAPI =================
   Kullanıcı isteği (sadeleştirme 1. madde): şehre girince semt → yapı → panel diye 3 dokunuş yerine
   doğrudan 6 büyük, resimli düğme: Pazar · Han · Arena · Lord · Arka sokak · Diğer.
   "Diğer" eski semt görünümünü açar (tüccar, demirci, atölye, sarraf, mülk, mekânlar…); oradan "‹ Şehir" geri getirir.
   Şehirde olmayan yapı gösterilmez, yerine sıradaki gelir. */
(function(){
if(typeof document==='undefined'||!document.body||window.__ss200)return;window.__ss200=1;
const ANA=[['ticaret','⚖','Ticaret','pazar, demirci','kart/mekan/pazar.jpg'],['han','🏚','Han','kal, sohbet, yoldaş','kart/mekan/han.jpg'],['arena','🏟','Arena','dövüş, asker, turnuva','kart/arka/arena.jpg'],
 ['lord','🏛','Lord','huzur, hizmet','kart/mekan/divan.jpg'],['arka','🕶','Arka sokak','yasak dövüş, gizli işler','kart/arka/sokak.jpg']];
const YEDEK=[['tuccar','🧳','Tüccar','terzi, kervan, sahaf','kart/mekan/pazar2.jpg'],['demirci','⚒','Demirci','silah, zırh','kart/mekan/demirhane.jpg'],['atolye','🏗','Atölye','üretim','kart/mekan/atolye.jpg']];
function anaMi(){try{return S&&S.ekran==='oyun'&&S.mod==='sehir'&&!S.panel&&(UI.sekme||'harita')==='harita'&&!UI.semt&&!UI.sh200d&&!S.hikayeKart&&!S.sohbet&&!S.konusma;}catch(e){return false;}}
function uygula(){try{
 const w=document.querySelector('#app .win');if(!w)return;const sm=w.querySelector('.ks-semt');if(!sm)return;
 if(!anaMi()){const g=w.querySelector('.sh200');if(g)g.remove();sm.style.display='';document.body.classList.remove('sh200on');
  if(UI.sh200d&&!UI.semt&&!sm.querySelector('.sh200g')){sm.insertAdjacentHTML('afterbegin','<button class="ks-geri sh200g" data-sh200="ana">‹ Şehir</button>');}return;}
 if(w.querySelector('.sh200'))return;
 const var_=new Set([...w.querySelectorAll('.sehirtiles [data-b]')].map(b=>b.dataset.b));const v=k=>!var_.size||var_.has(k);
 let L=ANA.slice(0,5);/* ana yapılar her zaman görünür (kilit yok) */
 let benimS=false;try{benimS=sahipOf(S.sehir)==='oyuncu';}catch(e){}if(benimS)L=L.map(x=>x[0]==='lord'?['lord','🏛','Sarayın','vergi, vali, garnizon',x[4]]:x);
 const h=`<div class="sh200">${L.map(([k,i,ad,alt,img])=>`<button class="sh200b" data-b="${k}" style="background-image:linear-gradient(180deg,rgba(10,6,3,.05) 25%,rgba(10,6,3,.88)),url(${img})"><i>${i}</i><b>${ad}</b><small>${alt}</small></button>`).join('')}
</div>${(()=>{const K00=[...w.querySelectorAll('.sehirtiles [data-b],.sehirtiles [data-a="dunyayaCik"]')].filter(e=>!L.some(z=>z[0]===e.dataset.b));const PR=e=>/atölye|atolye|sarraf|banka|mülk|mulk|emlak|tapu/i.test(((e.querySelector('b,strong')||{}).textContent||'')+' '+(e.dataset.b||''));const KP=K00.filter(PR),K=K00.filter(e=>!PR(e));const mp=e=>{const ik=(e.querySelector('i,.ik,span')||{}).textContent||'';const ad=(e.querySelector('b,strong')||{}).textContent||e.dataset.b;return `<button ${e.dataset.b?`data-b="${e.dataset.b}"`:`data-a="${e.dataset.a}"`}><i>${ik.trim().slice(0,2)}</i><span>${ad.trim().replace(/[<>&"]/g,'')}</span></button>`;};const hb=K.find(e=>e.dataset.a==='dunyayaCik');
  return `<div class="sh200k">${hb?'':'<button data-a="dunyayaCik"><i>🗺</i><span>Harita</span></button>'}${[...K,...(KP.length?[null]:[])].map(e=>e?mp(e):'<button data-sh200="mulk"><i>🏠</i><span>Mülk'+(UI.sh200m?' ▴':' ▾')+'</span></button>').join('')}</div>${UI.sh200m&&KP.length?'<div class="sh200k sh200p">'+KP.map(mp).join('')+'</div>':''}`;})()}`;
 sm.style.display='none';sm.insertAdjacentHTML('beforebegin',h);
 const sv=w.querySelector(':scope > svg');if(sv){sv.setAttribute('preserveAspectRatio','xMidYMid slice');if(sv.querySelector('image.sp182'))sv.setAttribute('viewBox','0 58 360 157');sv.classList.add('sh200sv');}}catch(e){}
 try{document.body.classList.toggle('sh200on',!!document.querySelector('#app .win .sh200'));}catch(e){}}
try{const _r=render;render=function(){const r=_r.apply(this,arguments);uygula();return r;};}catch(e){}
document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sh200]');if(b){ev.preventDefault();ev.stopImmediatePropagation();
  if(b.dataset.sh200==='mulk'){UI.sh200m=!UI.sh200m;}else if(b.dataset.sh200==='diger'){UI.sh200d=true;UI.semt=null;}else{UI.sh200d=false;UI.semt=null;}try{render();}catch(e){}return;}
 /* "‹ Şehir" semt listesinden: Diğer görünümüne döner; oradaki "‹ Şehir" de 6 kapıya */
 const g=ev.target&&ev.target.closest&&ev.target.closest('[data-ks="geri"]');if(g&&!UI.semt){UI.sh200d=false;}},true);
const st=document.createElement('style');st.textContent=`
.sh200{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0 4px}
.sh200b{position:relative;height:clamp(78px,11vh,104px);border-radius:14px;border:1.5px solid rgba(224,179,84,.75);background-size:cover;background-position:center;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:8px 10px;text-align:left;color:#f6e7c4;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.4),0 3px 8px rgba(0,0,0,.4)}
.sh200b i{position:absolute;top:7px;left:8px;font-style:normal;font-size:19px;width:32px;height:32px;border-radius:50%;background:rgba(20,12,6,.75);border:1px solid rgba(224,179,84,.7);display:flex;align-items:center;justify-content:center}
.sh200b b{white-space:nowrap;font-size:17px;line-height:1.1;text-shadow:0 2px 4px #000}.sh200b small{font-size:11px;opacity:.85;text-shadow:0 1px 3px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.sh200b:active{transform:scale(.98)}
body.sh200on #app .win>svg.sh200sv{height:118px!important;width:100%}
.ks-semt .sh200g{grid-column:1/-1!important;min-height:38px!important;height:38px!important;padding:4px 12px!important;justify-content:flex-start!important;width:auto!important}
.sh200:has(+.sh200k){grid-template-columns:repeat(3,1fr);gap:6px}.sh200:has(+.sh200k) .sh200b{height:clamp(66px,10vh,96px);padding:6px 7px}.sh200:has(+.sh200k) .sh200b b{font-size:15px}.sh200:has(+.sh200k) .sh200b small{font-size:11px}body.sh200on #app .win:has(.sh200k)>svg.sh200sv{height:clamp(84px,13vh,118px)!important}.sh200:has(+.sh200k) .sh200b i{width:25px;height:25px;font-size:15px;top:5px;left:6px}.sh200k{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:2px 0 6px}.sh200k button{display:flex;align-items:center;gap:6px;min-height:34px;padding:2px 8px;border-radius:10px;border:1px solid rgba(224,179,84,.45);background:linear-gradient(160deg,#3a2614,#1c120a);color:#f6e7c4;font:inherit;font-size:13px;font-weight:700;text-align:left;overflow:hidden}.sh200k i{font-style:normal;font-size:17px}.sh200k span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;document.head.appendChild(st);
window.__ss200={uygula};
})();

/* ================= ADIM 201: SADE ARKA SOKAK — 3 KAPI =================
   Kullanıcı isteği (sadeleştirme 2. madde): tek ekranda 7 sekme + Namlılar + Gizli işler + Tayfa yerine 3 büyük kapı:
     🥊 Dövüş           → yasak dövüş turnuvası + Namlılar
     🕶 Gizli işler     → işler (kese, konak, baskın…) + kaçak mal, atölye, kara borsa
     👥 Tayfa ve çete   → tayfa + çete ve tefeci, sokak isyanı, kiralık ocağı
   Hiçbir şey silinmedi; eski ekranın parçaları kapıya göre gösterilir. "‹ Arka sokak" ana kapılara döner. */
(function(){
if(typeof document==='undefined'||!document.body||window.__as201)return;window.__as201=1;
const KAPI={dovus:{ik:'🥊',ad:'Dövüş',alt:'yasak dövüş, Namlılar',img:'kart/cep/cukur.jpg',sek:['dovus']},
 is:{ik:'🕶',ad:'Gizli işler',alt:'kese, soygun, kaçak mal, kara borsa',img:'kart/cep/el_kes.jpg',sek:['mal','atolye','kbors']},
 cete:{ik:'👥',ad:'Tayfa ve çete',alt:'adamların, çete, isyan, ocak',img:'kart/arka/sokak.jpg',sek:['cete','isyan','ocak']}};
let tikliyor=false;
function uygula(){try{
 if(typeof S==='undefined'||!S||S.panel!=='arka'){document.body.classList.remove('ak201');return;}
 const w=document.querySelector('#app .win');if(!w)return;
 const seg=w.querySelector('.seg.segtile');if(!seg)return;
 const icerik=seg.nextElementSibling;const bant=w.querySelector('.sy-bant'),alt=w.querySelector('.sy-bantalt'),serit=w.querySelector('.sr-serit');
 const ener=[...w.querySelectorAll(':scope > .sec')].find(e=>/Enerji/.test(e.innerText||''));
 const txs=[...w.querySelectorAll(':scope > .tx')];
 w.querySelectorAll('.ak201,.ak201g').forEach(e=>e.remove());
 const k=UI.ak201;document.body.classList.add('ak201');
 const goster=(e,v)=>{if(e)e.classList.toggle('ak201yok',!v);};
 if(!k){/* ana: rütbe şeridi + 3 kapı */
  [bant,alt,seg,icerik,ener].forEach(e=>goster(e,false));txs.forEach(e=>goster(e,false));goster(serit,true);
  const h=`<div class="ak201">${Object.entries(KAPI).map(([id,K])=>`<button class="ak201b" data-ak201="${id}" style="background-image:linear-gradient(90deg,rgba(10,6,3,.92) 30%,rgba(10,6,3,.25)),url(${K.img})"><i>${K.ik}</i><span><b>${K.ad}</b><small>${K.alt}</small></span><em>›</em></button>`).join('')}${window.__rs85?window.__rs85.kapi():''}${window.__hz99&&window.__hz99.kapi?window.__hz99.kapi():''}${window.__br99?window.__br99.kapi():''}</div>`;
  (serit||seg).insertAdjacentHTML('afterend',h);}
 else{const K=KAPI[k];if(!K){UI.ak201=null;return;}
  const on=(seg.querySelector('button.on')||{}).dataset||{};
  if(!K.sek.includes(on.v)&&!tikliyor){const b=seg.querySelector(`button[data-v="${K.sek[0]}"]`);if(b){tikliyor=true;setTimeout(()=>{try{b.click();}catch(e){}tikliyor=false;},0);}}
  [...seg.querySelectorAll('button')].forEach(b=>goster(b,K.sek.includes(b.dataset.v)));
  goster(seg,K.sek.length>1);goster(icerik,true);goster(ener,k==='dovus');txs.forEach(e=>goster(e,false));
  goster(serit,k==='cete');goster(alt,k==='dovus');
  if(bant){goster(bant,k!=='cete');bant.querySelectorAll('.sy-kart').forEach(c=>goster(c,(k==='dovus'&&c.classList.contains('nm'))||(k==='is'&&c.classList.contains('gi'))));}
  if(k==='cete'&&!serit){let n=0,r='';try{const R=S.sr187||{};n=(R.adam||[]).length;r=(window.__sr187&&window.__sr187.rutbe)?window.__sr187.rutbe().ad:'';}catch(e){}
   seg.insertAdjacentHTML('beforebegin',`<div class="ak201"><button class="ak201b ak201is" data-sr="ac" style="background-image:linear-gradient(90deg,rgba(10,6,3,.92) 35%,rgba(10,6,3,.3)),url(kart/arka/sokak.jpg)"><i>👥</i><span><b>Tayfan${n?` · ${n} adam`:''}</b><small>${r?r+' · ':''}adam tut, işe gönder</small></span><em>›</em></button></div>`);}
  if(k==='is'){goster(bant,false);const isb=`<button class="ak201b ak201is" data-gi="hub" style="background-image:linear-gradient(90deg,rgba(10,6,3,.92) 35%,rgba(10,6,3,.3)),url(kart/cep/carsi_dogu.jpg)"><i>🃏</i><span><b>İşler</b><small>kese, konak, kayık, belge, baskın, konvoy, saray</small></span><em>›</em></button>`;seg.insertAdjacentHTML('beforebegin','<div class="ak201">'+isb+'</div>');}
  const g=`<button class="ak201g" data-ak201="">‹ Arka sokak <span>${K.ik} ${K.ad}</span></button>`;
  const sah=w.querySelector('.asahne');(sah||w.querySelector('h3')).insertAdjacentHTML('afterend',g);}
}catch(e){}}
try{const _r=render;render=function(){const r=_r.apply(this,arguments);uygula();return r;};}catch(e){}
document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-ak201]');if(!b)return;ev.preventDefault();ev.stopImmediatePropagation();
 UI.ak201=b.dataset.ak201||null;{const K=KAPI[UI.ak201];if(K&&K.sek.length&&!K.sek.includes(UI.arkaSek||'dovus')){UI.arkaSek=K.sek[0];UI.arkaAnim=1;}}try{render();}catch(e){}},true);
/* arka sokaktan çıkınca bir dahaki girişte ana kapılar */
try{const _r2=render;let son=null;render=function(){try{if(son==='arka'&&S.panel!=='arka')UI.ak201=null;son=S.panel;}catch(e){}return _r2.apply(this,arguments);};}catch(e){}
const st=document.createElement('style');st.textContent=`
html body #app .win .ak201yok.ak201yok,html body.panelkomp #app .win .ak201yok.ak201yok,html body.sehirkomp #app .win .ak201yok.ak201yok,html body.pgz #app .win .ak201yok.ak201yok,html body #app .win .seg.segtile.ak201yok.ak201yok{display:none!important}
.ak201{display:flex;flex-direction:column;gap:9px;margin:8px 0}
.ak201b.ak201is{display:flex;margin:6px 0 8px;min-height:78px}
.ak201b{position:relative;display:flex;align-items:center;gap:12px;min-height:clamp(86px,12vh,108px);border-radius:14px;border:1.5px solid rgba(224,179,84,.75);background-size:cover;background-position:center right;padding:10px 14px;text-align:left;color:#f6e7c4;box-shadow:0 3px 10px rgba(0,0,0,.45)}
.ak201b i{font-style:normal;font-size:22px;width:46px;height:46px;flex:none;border-radius:50%;background:rgba(20,12,6,.8);border:1.5px solid rgba(224,179,84,.8);display:flex;align-items:center;justify-content:center}
.ak201b span{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}.ak201b b{font-size:19px;text-shadow:0 2px 4px #000}.ak201b small{font-size:13px;opacity:.85;text-shadow:0 1px 3px #000}
.ak201b em{font-style:normal;font-size:28px;color:#e8c25a;text-shadow:0 2px 4px #000}
.ak201b:active{transform:scale(.985)}
.ak201g{display:flex;align-items:center;gap:8px;width:100%;margin:4px 0 6px;min-height:40px;padding:6px 12px;border-radius:11px;border:1px solid rgba(224,179,84,.6);background:rgba(0,0,0,.3);color:#f3dfa6;font-size:15px}
.ak201g span{margin-left:auto;opacity:.85;font-size:13px}`;document.head.appendChild(st);
window.__as201={uygula,KAPI};
})();

/* ================= ADIM 203: SADELEŞTİRME + DENGE =================
   • Üst bar: yalnız akçe, nam, ordu, erzak.
   • Pencere sırası: aynı anda tek pencere; ötekiler sırada bekler.
   • Açık bir olay penceresi varken başka sekmede kalınmaz (pencere görünmezde takılmasın).
   • Lord salonu: Konuş · Hediye · Hizmet önde, geri kalanı "Diğer".
   • Krallık sekmesi yalnız şehir sahibiyken.
   • Tek "Görevler" listesi: yol, rehber, intikam, hikâye/rüya, ulak işleri, mektuplar.
   • Asker sayıları tam sayı.
   • Ekonomi: hazine masrafı (kademeli) + çok emlakte azalan getiri.
   • Soy tükenince: evlatlık / uzak akraba / sadık yoldaş.
   • Oyuncunun atı: yol hızı, kaçış/kovalama, savaş-düello, itibar; haftalık bakım.
   • Uzun listeler kaydırma yerine sayfa sayfa (‹ 1/3 ›). */
(function(){
if(typeof window==='undefined'||window.__sd203)return;window.__sd203=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__sdTmp=fab(f);try{(0,eval)(ad+'=window.__sdTmp');}catch(e){}}
const DOM=typeof document!=='undefined'&&!!document.body&&!!document.createElement;
const fm=n=>{try{return fmt(n);}catch(e){return String(Math.round(n));}};
const yerAlti=()=>{try{return !!(window.__br99&&window.__baron138.ok());}catch(e){return false;}};
const sehrim=()=>{try{return mulkler().length>0;}catch(e){return false;}};

/* ---------- 1) ÜST BAR ---------- */
bagla('hudHTML',f=>function(){try{const e=erzakGun(),ym=yemekToplam();
 let h=`<span class="hi ${S.para<10?'bad':''}">💰 ${fmt(S.para)}</span><span class="hi">⭐ ${NAM[nam()].ad}</span>`;
 h+=`<span class="hi">🛡 ${Math.floor(S.asker.sayi||0)}${cap()>0?'/'+cap():''}</span>`;
 h+=`<span class="hi ${(e!==null&&e<=2)||(ym===0)?'bad':''}">🍞 ${ym}${e!==null?' · '+e+' gün':''}</span>`;
 return h;}catch(x){return f.apply(this,arguments);}});

/* ---------- 2) TAM SAYI ASKER ---------- */
function tamla(){try{if(!S||!S.ordu)return;let t=0;Object.keys(S.ordu).forEach(k=>{let v=+S.ordu[k]||0;if(v%1){const a=Math.floor(v);v=a+(Math.random()<v-a?1:0);}if(v<=0)delete S.ordu[k];else{S.ordu[k]=v;t+=v;}});
 if(S.asker)S.asker.sayi=t;}catch(e){}}
bagla('orduSay',f=>function(){tamla();return f.apply(this,arguments);});
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);tamla();return r;});
bagla('savasBitir',f=>function(){const r=f.apply(this,arguments);tamla();return r;});
window.__tamla203=tamla;

/* ---------- 3) SAVAŞ TAKILMASIN ---------- */
bagla('savasEmir2',f=>function(k){const sv=S.savas;
 if(sv&&!sv.bitti&&sv.rapor&&!sv.ogr){sv.rapor=null;sv.raporAcik=false;sv.faz='sec';}
 const r=f.apply(this,arguments);
 try{const s=S.savas;if(s&&!s.bitti){s.n203=(s.n203||0)+1;const lim=Math.max(s.max||5,5)+4;
  if(s.tur>=lim||s.n203>=lim*2){s.rapor=null;s.raporAcik=false;savasBitir(s.dmoral<S.asker.moral?'zafer':'cekildi');}}}catch(e){}
 return r;});

/* ---------- 4) EKONOMİ ---------- */
/* 30 Aralık son ayar (Ömer): 20 binin üstünde yılda ~%21 kesiliyordu, mevduat ~%6 getirdiği için yalnız biriktiren eriyordu.
   Eşik 40 bin; bir milyona kadar masraf mevduat faiziyle aşağı yukarı başa baş, onun üstü yine eritir */
const ESIK=40000;
function masraf(p){const x=Math.max(0,p-ESIK);if(!x)return 0;const a=Math.min(x,100000),b=Math.min(Math.max(0,x-100000),900000),c=Math.min(Math.max(0,x-1000000),4000000),d=Math.max(0,x-5000000);
 return Math.round(a*0.001+b*0.0015+c*0.004+d*0.008);}
window.__masraf203=masraf;
/* tefecilik sermayesi de sayılır: oraya konan para masraftan kaçıyordu */const mevTop=()=>Object.values((S.banka&&S.banka.mev)||{}).reduce((a,h)=>a+((h&&+h.t)||0),(S.tf156&&S.tf156.serm)||0);
bagla('haftalik',f=>function(){const r=f.apply(this,arguments);try{
 const m=masraf(S.para+mevTop());if(m>0){const p=Math.min(Math.max(0,S.para),m);S.para-=p;let kal=m-p;/* kese yetmezse kalanı en dolu hesaptan */
  if(kal>0)Object.values((S.banka&&S.banka.mev)||{}).sort((a,b)=>b.t-a.t).forEach(h=>{const x=Math.min(kal,h.t);h.t-=x;kal-=x;});S.m203=S.m203||{ay:0,top:0};S.m203.ay+=m;S.m203.top+=m;}
 const A=atBilgi();if(A.bakim){const b=Math.min(S.para,A.bakim);S.para-=b;}
 if(A.nam&&S.sehir&&S.lordIliski){const c=S.sehir;const v=S.lordIliski[c]||0;if(v<30)S.lordIliski[c]=Math.min(30,v+A.nam*0.5);}
 if(S.gun%28===0&&S.m203&&S.m203.ay>0){gunlukYaz(`🏦 Hazine masrafı: bu ay ${fm(S.m203.ay)} akçe (kâhyalar, muhafızlar, rüşvet ve bahşiş). Kasada ve bankada toplam ${fm(ESIK)} akçe üstü para masraf getirir.`);S.m203.ay=0;}
}catch(e){}return r;});
/* dörtten çok mülkün freni oyun_04 mulkFren'dedir: ekran da kese de onu okur */

/* ---------- 5) AT ---------- */
const AT={
 yabu:{ad:'Yaşlı beygir',ik:'🐴',b:0,hiz:1,kac:0,sav:0,nam:0,bakim:0,not:'Ayağının altında bir hayvan; o kadar.'},
 kir:{ad:'Kır at',ik:'🐎',b:450,hiz:0.9,kac:0.12,sav:0.04,nam:0,bakim:4,not:'Sağlam, yorulmaz. Yolları kısaltır.'},
 arap:{ad:'Arap atı',ik:'🐎',b:2600,hiz:0.8,kac:0.28,sav:0.07,nam:1,bakim:12,not:'Rüzgâr gibi; kaçan da kovalayan da sensin. Beyler gıptayla bakar.'},
 savas:{ad:'Küheylan savaş atı',ik:'🏇',b:6500,hiz:0.86,kac:0.18,sav:0.14,nam:2,bakim:25,not:'Zırhlı süvari atı: savaşta ve düelloda üstünlük, sarayda itibar.'}
};
window.AT203=AT;
function atBilgi(){const k=(S&&S.at203&&AT[S.at203])?S.at203:'yabu';return Object.assign({k},AT[k]);}
window.__at203=atBilgi;
bagla('gunNokta',f=>function(A,B){const g=f.apply(this,arguments);try{const a=atBilgi();if(a.hiz>=1)return g;const n=S.asker?S.asker.sayi||0:0;
 const hz=n<=20?a.hiz:1-(1-a.hiz)*0.35;return Math.max(1,Math.round(g*hz));}catch(e){return g;}});
bagla('kisiselGuc',f=>function(){const g=f.apply(this,arguments);try{return Math.round(g*(1+atBilgi().sav));}catch(e){return g;}});
bagla('duelloBaslat',f=>function(d){try{const a=atBilgi();if(d&&typeof d.hasar==='number'&&a.sav)d.hasar=Math.max(1,Math.round(d.hasar*(1-a.sav)));}catch(e){}return f.apply(this,arguments);});
bagla('itibarEkle',f=>function(n){try{if(n>0){const a=atBilgi();if(a.nam)n=n*(1+a.nam*0.03);}}catch(e){}return f.call(this,n);});
function kacSans(e){const a=atBilgi();return Math.max(0.1,Math.min(0.9,0.2+a.kac+.1*((window.__bcV?window.__bcV('At canbazı'):0)+(window.__bcV?window.__bcV('Gizli patika'):0))+(S.beceri.binicilik||0)/900-(e&&e.sayi?Math.min(0.15,e.sayi/400):0)));}
bagla('encHTML',f=>function(){let h=f.apply(this,arguments);try{const e=S.enc;if(e&&e.tip==='haydut'&&!e.intikam){const a=atBilgi(),p=Math.round(kacSans(e)*100);
 const ch=`<button class="chip" data-a="encSec" data-k="at203kac">${a.ik} Atını mahmuzla, kaç<small>${a.ad} · kurtulma ≈%${p}</small></button>`;
 h=h.replace(/<\/div><\/div>$/,ch+'</div></div>');}}catch(x){}return h;});
bagla('encSec',f=>function(k){const e=S.enc;if(k!=='at203kac'||!e)return f.apply(this,arguments);let m;const a=atBilgi();
 if(Math.random()<kacSans(e)){kazan('binicilik',8);m=`${a.ad} toz bulutunu ardında bıraktı; haydutlar el sallamaktan öteye geçemedi.`;}
 else{const k2=Math.max(5,Math.round(S.para*0.12));S.para=Math.max(0,S.para-k2);kazan('binicilik',3);m=`Atın yetişemedi; seni çevirip ${k2} akçeni aldılar.`;}
 S.enc=null;if(S.aktif)S.aktif.durdu=false;return m;});
bagla('savasBitir',f=>function(s){const sv=S.savas,once=S.para;const r=f.apply(this,arguments);try{if(s==='zafer'&&sv&&sv.ganimet){const a=atBilgi();const ek=Math.round(sv.ganimet*a.kac);
 if(ek>0){S.para+=ek;sv.ganimet+=ek;sv.kayit.push(`${a.ik} Kaçanları atınla kovaladın: +${ek} akçe ganimet.`);}}}catch(e){}return r;});
function atAl(k){const T=AT[k];if(!T||k==='yabu'||S.at203===k)return null;const eski=AT[S.at203]||null;const geri=eski?Math.round(eski.b*0.4):0;
 if(S.para+geri<T.b)return null;S.para=S.para+geri-T.b;S.at203=k;kazan('binicilik',5);gunlukYaz(`🐎 ${T.ad} aldın${geri?` (eski atını ${geri} akçeye sattın)`:''}.`);
 return `${T.ik} ${T.ad} artık senin. ${T.not}`;}
function atKart(){const a=atBilgi();
 return `<div class="at203k"><span class="at203i">${a.ik}</span><div><b>${a.ad}</b><small>${a.hiz<1?`Yol −%${Math.round((1-a.hiz)*100)} · `:''}${a.kac?`Kaçış/kovalama +%${Math.round(a.kac*100)} · `:''}${a.sav?`Savaş +%${Math.round(a.sav*100)}`:'Henüz iyi bir atın yok.'}${a.bakim?` · bakım ${a.bakim}/hafta`:''}</small></div></div>`;}
function atPazarHTML(){const a=atBilgi();const eski=AT[S.at203];const geri=eski?Math.round(eski.b*0.4):0;
 return `<div class="sd203p"><h3>🐎 At pazarı</h3>${atKart()}<div class="at203l">${['kir','arap','savas'].map(k=>{const T=AT[k],ben=a.k===k,yok=S.para+geri<T.b;
 return `<button class="at203b ${ben?'on':''}" data-sd203="atal" data-k="${k}" ${ben||yok?'disabled':''}><span class="at203i">${T.ik}</span><b>${T.ad}</b><small>${ben?'Senin atın':fm(T.b)+' akçe'}</small><em>Yol −%${Math.round((1-T.hiz)*100)} · Kaç +%${Math.round(T.kac*100)} · Savaş +%${Math.round(T.sav*100)}${T.nam?' · itibar':''}</em></button>`;}).join('')}</div>
 ${geri?`<p class="sd203n">Yenisini alırsan eski atın ${fm(geri)} akçeye gider.</p>`:''}<button class="go sd203x" data-sd203="kapat">Tamam</button></div>`;}

/* ---------- 6) SOY TÜKENİNCE ---------- */
const ADLAR={e:['Mehmed','Ahmed','Osman','Selim','Murad','Hasan','Yusuf','Kasım'],k:['Ayşe','Fatma','Hatice','Hümaşah','Gevher','Safiye']};
const rad=c=>{const L=ADLAR[c];return L[Math.floor(Math.random()*L.length)];};
function kurtarSecenek(){const L=[];
 L.push({k:'evlat',ik:'🧒',m:'Bir yetimi evlat edin',n:'18 yaşında bir yetim adını taşır. Para ve mülkün %80\'i kalır; nam ve beceriler epey düşer.'});
 L.push({k:'akraba',ik:'🧔',m:'Uzak bir akrabayı çağır',n:'Tecrübeli bir kuzen gelir. Mirasın yarısı paylaşılır; beceriler daha az düşer.'});
 const Y=(S.yoldas||[]).slice().sort((a,b)=>(b.lvl||b.xp||0)-(a.lvl||a.xp||0))[0];
 if(Y)L.push({k:'yoldas',ik:'🛡',m:`${Y.ad} sancağı devralsın`,n:'En sadık yoldaşın hanedanı kurtarır. Ordu ve şehirler ona bağlı kalır; paranın %70\'i kalır.'});
 return L;}
function kurtar(k){if(!S.olum)return null;const ad0=S.ad;let ad,cins,yas,pk,bk,ik;
 if(k==='evlat'){cins=Math.random()<0.5?'e':'k';ad=rad(cins);yas=18;pk=0.8;bk=0.4;ik=0.5;}
 else if(k==='akraba'){cins='e';ad=rad('e');yas=26+Math.floor(Math.random()*8);pk=0.5;bk=0.6;ik=0.6;
  if((S.emlak||[]).length>1)S.emlak=S.emlak.filter((e,i)=>i%2===0);}
 else if(k==='yoldas'){const Y=(S.yoldas||[]).slice().sort((a,b)=>(b.lvl||b.xp||0)-(a.lvl||a.xp||0))[0];if(!Y)return null;ad=Y.ad;cins=Y.cins==='k'?'k':'e';yas=30;pk=0.7;bk=0.55;ik=0.65;S.yoldas=S.yoldas.filter(x=>x!==Y);}
 else return null;
 S.para=Math.round(S.para*pk);S.ad=ad;S.cins=cins==='k'?'kadin':'erkek';S.yasBaz=yas;S.yasGun=S.gun;
 Object.keys(S.beceri).forEach(x=>S.beceri[x]=Math.round(S.beceri[x]*bk));S.itibar=Math.round(S.itibar*ik);
 S.es=null;S.esGun=null;S.yoldas=(S.yoldas||[]).filter(y=>!y.es);S.can=100;S.olum=null;S.ruyaGoruldu=true;try{lordUygula();}catch(e){}
 const m=k==='evlat'?`${ad0} toprağa verildi. Evlat edindiği ${ad} adını ve sancağını taşıyacak.`:k==='akraba'?`${ad0} toprağa verildi. Uzak akrabası ${ad} mirası devraldı.`:`${ad0} toprağa verildi. Sadık yoldaşı ${ad} hanedanı ayakta tuttu.`;
 gunlukYaz(m);try{akisEkle('✝ '+m,'oyuncu');}catch(e){}return m+' Hikâye sürüyor.';}
bagla('olumHTML',f=>function(){let h=f.apply(this,arguments);try{if(varisler().length)return h;
 const ch=kurtarSecenek().map(o=>`<button class="chip" data-sd203="kurtar" data-k="${o.k}">${o.ik} ${esc(o.m)}<small>${o.n}</small></button>`).join('');
 h=h.replace('Arkasında yolunu sürdürecek bir evlat kalmadı.','Arkasında evlat kalmadı. Ama hanedan burada bitmek zorunda değil.');
 h=h.replace(/<div class="chips">[\s\S]*<\/div><\/div>$/,`<div class="chips">${ch}<button class="chip" data-a="sifirla">↺ Yeni bir hayata başla<small>Bu soy burada biter.</small></button></div></div>`);}catch(e){}return h;});
window.__kurtar203=kurtar;

/* ---------- 7) GÖREVLER LİSTESİ ---------- */
function gorevler(){const L=[];
 try{const g=window.__ih209g&&window.__ih209g();if(g)L.push(g);}catch(e){}
 try{const Yl=window.__yl199;const A=Yl&&Yl.adimObj();if(A){const y=S.yol199;const T=Yl.YOL[y.k];L.push({ik:T.ik,b:`Yol · ${y.adim+1===T.A.length?`${y.adim+1}. adım (son)`:`${y.adim+1}. adım / ${T.A.length}`}`,m:A.m,ip:A.ip,st:A.st?A.st(y.baz||Yl.BAZ()):null,btn:'<button class="chip" data-sd203="yolgit">Git ›</button>'});}}catch(e){}
 try{const R=REHBER.find(r=>(S.rehber||{})[r.id]==null);if(R)L.push({ik:'📌',b:'Rehber',m:R.m,ip:R.ip});}catch(e){}
 try{const I=S.intikam;if(I&&!I.bitti)L.push({ik:'🗡',b:'İntikam',m:CETE.ad+' çetesini bul',ip:'Hancılara intikamı sor; izi sür.'});}catch(e){}
 try{const H=S.ruyaGoruldu?hikayeHedef():null;if(H){const d=window.__ruyaDurum?window.__ruyaDurum(H):null;L.push(Object.assign({ik:'🌙',b:'Rüya · hikâye',m:H.hedef},d||{}));}}catch(e){}
 try{(S.gorevler||[]).forEach(g=>{const kal=g.son-S.gun;L.push({ik:'📜',b:`İş · ${kal} gün`,m:(g.metin||'').replace(/<[^>]+>/g,''),ip:g.veren?('Veren: '+g.veren+(g.sehir&&CITIES[g.sehir]?' · '+CITIES[g.sehir].ad:'')):''  ,btn:(g.sehir&&CITIES[g.sehir])?`<button class="chip" data-sd203="sehirgit" data-c="${g.tur==='mektup'?g.hedef:g.sehir}">🗺 Haritada</button>`:''});});}catch(e){}
 try{(window.__kanca204?window.__kanca204():[]).forEach(x=>L.push(x));}catch(e){}
 try{(window.__ipucu206?window.__ipucu206():[]).forEach(x=>L.push(x));}catch(e){}
 try{(window.__sir210?window.__sir210():[]).forEach(x=>L.push(x));}catch(e){}
 try{(window.__vs227g?window.__vs227g():[]).forEach(x=>L.push(x));}catch(e){}
 try{(window.__nem238g?window.__nem238g():[]).forEach(x=>L.push(x));}catch(e){}
 try{const n=window.__gl159?window.__gl159.okunmamis():0;if(n)L.push({ik:'✉',b:'Ulak',m:`${n} okunmamış mektup`,btn:'<button class="chip" data-sd203="mektup">Oku ›</button>'});}catch(e){}
 try{if(window.__sade228)return window.__sade228(L);}catch(e){}
 return L;}
window.__gorev203=gorevler;
/* g.st: şartlar, g.ya: aynı hedefe giden öteki yollar, g.ipucu: öneri (altta ayrı durur, rozette sayılmaz) */
const durumHTML=(D,bas)=>D&&D.length?`<div class="gv203d">${bas?`<span class="gv203y">${bas}</span>`:''}${D.map(([ok,t])=>`<span class="gv203s${ok?' ok':''}">${ok?'✓ ':''}${esc(t)}</span>`).join('')}</div>`:'';
function gorevHTML(){const H=gorevler(),L=H.filter(g=>!g.ipucu),P=H.filter(g=>g.ipucu);
 const k=g=>`<div class="gv203${g.ipucu?' ip':''}"><span class="gv203i">${g.ik}</span><div>${g.ipucu?'':`<small>${esc(g.b)}</small>`}<b>${esc(g.m)}</b>${g.ip?`<em>${esc(g.ip)}</em>`:''}${durumHTML(g.st)}${durumHTML(g.ya,'ya da')}</div>${g.btn||''}</div>`;
 return `<div class="sd203p"><h3>📋 Görevler</h3>${L.length||P.length?`<div class="gv203l">${L.map(k).join('')}${P.length?`<h4 class="gv203h">İpuçları</h4>${P.map(k).join('')}`:''}</div>`:'<p class="sd203n">Şu an bekleyen bir görev yok. Şehirde iş ara ya da yola çık.</p>'}<button class="go sd203x" data-sd203="kapat">Kapat</button></div>`;}
bagla('hedefSeritHTML',f=>function(){let h=f.apply(this,arguments);try{const n=gorevler().filter(g=>!g.ufuk).length;if(!h&&!n)return h;
 if(!h){h=`<div class="hedefserit">📋 <b>Görevler</b></div>`;}
 h=h.replace(/<div class="hedefserit([^"]*)"[^>]*>/,`<div class="hedefserit$1" data-sd203="gorev">`).replace(/<\/div>$/,`${n>1?`<i class="gv203n">${n}</i>`:''}</div>`);}catch(e){}return h;});

/* ---------- 8) LORD HEDİYESİ ---------- */
const lordAd=c=>{try{const E=(typeof CITY_EK!=='undefined'&&CITY_EK[c])||{};if(E.lord)return E.lord;const b=lordBilgi(c);return b&&b.ad||'';}catch(e){return '';}};
function hediyeHTML(){const c=S.sehir;const son=(S.lh203||{})[c];const bek=son!=null&&S.gun-son<7;const L=lordAd(c);
 const opt=[[100,3],[300,7],[1000,15]];
 return `<div class="sd203p"><h3>🎁 Hediye</h3><p class="sd203n">${L?esc(L)+' için bir armağan.':'Lorda bir armağan.'} İlişki şimdi <b>${Math.round((S.lordIliski||{})[c]||0)}</b>.</p>
 <div class="at203l">${opt.map(([p,v])=>`<button class="at203b" data-sd203="hediye" data-p="${p}" data-v="${v}" ${bek||S.para<p?'disabled':''}><span class="at203i">${p>=1000?'💎':p>=300?'🏺':'🧺'}</span><b>${fm(p)} akçe</b><small>İlişki +${v}</small></button>`).join('')}</div>
 ${bek?`<p class="sd203n">Bu hafta zaten armağan gönderdin (${7-(S.gun-son)} gün sonra).</p>`:''}${UI.lh203ek?'<button class="chip" data-sd203="hediyeek">Ferman ve öteki armağanlar ›</button>':''}<button class="go sd203x" data-sd203="kapat">Kapat</button></div>`;}
function hediyeVer(p,v){const c=S.sehir;if(S.para<p)return null;S.lh203=S.lh203||{};if(S.lh203[c]!=null&&S.gun-S.lh203[c]<7)return null;
 S.para-=p;S.lh203[c]=S.gun;S.lordIliski=S.lordIliski||{};S.lordIliski[c]=Math.max(-100,Math.min(100,(S.lordIliski[c]||0)+v));kazan('hitabet',2);
 const L=lordAd(c)||'Lord';gunlukYaz(`🎁 ${L} için ${p} akçelik armağan gönderdin.`);return `${L} armağanını memnuniyetle kabul etti. İlişki +${v}.`;}

/* ---------- açık pencere varken sekmede kalma (her ortamda) ---------- */
function sekmeDuzelt(){try{if(S&&S.ekran==='oyun'){
  if(UI.sekme==='krallik'&&!sehrim()&&!yerAlti())UI.sekme='harita';
  if(UI.sekme!=='harita'&&(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.dugun||S.tanis||S.hanciKonus||S.ruya||S.kusatma||S.esirSecim||S.parsomen))UI.sekme='harita';}}catch(e){}}
if(!DOM){const _rn=render;render=function(){sekmeDuzelt();return _rn.apply(this,arguments);};return;}
const css=document.createElement('style');css.id='sd203css';css.textContent=`
html body .q203.q203.q203,html body [id].q203.q203{display:none!important}
#sd203{position:fixed;inset:0;z-index:9700;background:rgba(8,5,2,.72);display:flex;align-items:center;justify-content:center;padding:14px}
.sd203p{background:var(--card,#241a10);border:1px solid var(--accent,#c9a227);border-radius:14px;padding:12px;width:100%;max-width:420px;max-height:calc(100vh - 40px);overflow:auto;color:var(--ink,#f3e6c8)}
.sd203p h3{margin:0 0 8px;font-size:19px;text-align:center}
.sd203n{font-size:13px;opacity:.85;margin:6px 0;text-align:center}
.sd203x{width:100%;margin-top:8px}
.at203k{display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.05);border-radius:10px;padding:8px;margin:0 0 8px}
.at203k b{display:block;font-size:15px}.at203k small{font-size:13px;opacity:.8}
.at203i{font-size:28px;line-height:1;filter:drop-shadow(0 2px 2px #000)}
.at203l{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.at203b{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:10px;border:1px solid rgba(201,162,39,.4);background:rgba(255,255,255,.04);color:inherit;font:inherit;text-align:center}
.at203b.on{border-color:var(--accent,#c9a227);background:rgba(201,162,39,.18)}
.at203b b{font-size:13px}.at203b small{font-size:13px;color:var(--accent,#c9a227)}.at203b em{font-style:normal;font-size:11px;opacity:.75}
.at203b[disabled]{opacity:.5}
.gv203l{display:flex;flex-direction:column;gap:6px}
.gv203{display:flex;gap:8px;align-items:center;background:rgba(255,255,255,.05);border-radius:10px;padding:7px 8px}
.gv203>div{flex:1;min-width:0}.gv203 small{display:block;font-size:11px;color:var(--accent,#c9a227)}.gv203 b{display:block;font-size:15px;line-height:1.25}.gv203 em{display:block;font-style:normal;font-size:13px;opacity:.75}
.gv203d{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;align-items:center}.gv203s{font-size:12px;line-height:1.3;padding:2px 7px;border-radius:7px;background:rgba(0,0,0,.28)}.gv203s.ok{color:#a9d98a}.gv203y{font-size:12px;opacity:.75}
.sd203p.sik{padding:8px 10px}.sd203p.sik h3{margin-bottom:4px}.sik .gv203l{gap:4px}.sik .gv203{padding:4px 8px}.sik .gv203 b{font-size:14px}.sik .gv203 em{font-size:12px;line-height:1.3}.sik .gv203d{margin-top:2px;gap:3px}.sik .sd203x{min-height:40px!important;margin-top:5px!important}.sik2 .gv203:has(.gv203d) em{display:none}
.gv203h{margin:4px 2px 0;font-size:13px;font-weight:400;opacity:.8}.gv203.ip{background:none;border:1px solid rgba(255,255,255,.1);padding:5px 8px}.gv203.ip b{font-size:13px;font-weight:400}.gv203.ip em{font-size:12px}.gv203.ip .gv203i{font-size:18px}
.gv203i{font-size:22px}.sd203p .gv203 .chip{flex:none!important;width:auto!important;min-width:0!important;margin:0!important;min-height:34px;padding:4px 10px!important;display:inline-flex!important}
.gv203n{font-style:normal;background:var(--accent,#c9a227);color:#000;border-radius:9px;padding:0 6px;margin-left:6px;font-size:13px;font-weight:700}
.lr203{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}
.lr203 button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:66px;border-radius:12px;border:1px solid var(--accent,#c9a227);background:rgba(201,162,39,.14);color:inherit;font:inherit;font-weight:700;font-size:15px}
.lr203 button span{font-size:22px}
.lr203d{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0}.lr203d .chip{flex:1;min-height:34px!important;font-size:13px!important}.lr203d .chip small{display:none!important}
.lr203d::before{content:'Diğer';font-size:13px;opacity:.7;width:100%}
html body #app .pg203h.pg203h.pg203h:not(#z1):not(#z2):not(#z3),html body #app .win .pg203h.pg203h.pg203h:not(#z1):not(#z2):not(#z3){display:none!important}
#pg203{position:fixed;left:50%;transform:translateX(-50%);z-index:60;display:flex;gap:10px;align-items:center;background:var(--card,#241a10);border:1px solid var(--accent,#c9a227);border-radius:20px;padding:2px 6px;box-shadow:0 2px 8px rgba(0,0,0,.5)}
#pg203 button{min-width:44px;min-height:34px;border:0;background:none;color:var(--accent,#c9a227);font-size:22px;font-weight:700}
#pg203 b{font-size:15px;min-width:44px;text-align:center}
#pg203[hidden],body:has(#sd203) #pg203{display:none!important}
html body #app .win .sk291h.sk291h.sk291h{display:none!important}
html body #app .win.tek0 .asahne.asahne,html body #app .win.tek0 .sfscene.sfscene{display:block!important;height:74px!important;min-height:0!important;max-height:74px!important;overflow:hidden!important}html body #app .win.tek0 .asahne.asahne>*,html body #app .win.tek0 .sfscene.sfscene>*{height:100%!important;max-height:74px!important;object-fit:cover}html body #app .win.tek0>svg{height:110px!important;min-height:0!important}
html body #app .win.tek1 .asahne.asahne,html body #app .win.tek1 .sfscene.sfscene{display:none!important}html body #app .win.tek1>svg{height:84px!important;min-height:0!important}
html body #app .win.tek2 .chips.tilegrid{gap:5px!important}html body #app .win.tek2 .chips.tilegrid.k2,html body #app .win.tek2 .chips.tilegrid{grid-template-columns:repeat(3,1fr)!important}html body #app .win.tek2 .chips.tilegrid>.chip{min-height:52px!important;padding:5px 4px!important;grid-column:auto!important}html body #app .win.tek2 .chips.tilegrid>.chip.exit:is([data-a="yerSec"],[data-a="molaSec"],[data-t="y152"]){grid-column:1/-1!important;flex-direction:row!important;min-height:44px!important}html body #app .win.tek2 .chips.tilegrid>.chip .ti{width:26px!important;height:26px!important;font-size:15px!important}
html body #app .win.teko:has(>.win)>*:not(.win):not(h3):not(.m285b),html body #app .win.teko .mlist:has(>.mal.on~.detay)>.mal:not(.on),html body #app .win.teko:has(.mlist>.mal.on~.detay)>.chips,html body #app .win.teko:has(.mlist>.mal.on~.detay) .sec>p.note,html body #app .win.teko:has(.edetay) .at203c,html body #app .win.teko:has(.edetay) .sec>p.note,html body #app .win.teko .detay .mapt,html body #app .win.teky:not(.hikk)>.tx,html body #app .win.hikk:has(>.tx)>.gt239,html body #app .win.teky>.loc,html body #app .win.teky .detaybtn,html body #app .win.tekk [data-uzun]{display:none!important}
html body #app .win.teko .mal.on~.detay,html body #app .win.teko .edetay{display:grid!important;grid-template-columns:1fr 1fr;gap:3px 16px!important}html body #app .win.teko .mal.on~.detay>:not(.sk):not(.st),html body #app .win.teko .edetay>:not(.sk):not(.st){grid-column:1/-1;margin-top:3px!important;margin-bottom:3px!important}html body #app .win.teko .detay .sk .bar,html body #app .win.teko .edetay .sk .bar{display:none!important}html body #app .win.teko .detay .sk,html body #app .win.teko .edetay .sk{display:flex!important;justify-content:space-between;gap:6px;margin:0!important;white-space:nowrap}html body #app .win.teko .detay .sk>*,html body #app .win.teko .edetay .sk>*{width:auto!important;font-size:13px!important}
html body #app .win .tekgeri{align-self:center;justify-self:end;min-height:36px;padding:4px 14px;border-radius:9px;border:1px solid rgba(214,168,79,.55);background:rgba(20,12,6,.6);color:#f0d9a0;font:inherit;font-size:14px}html body #app .win.teko .envust{zoom:.76}html body #app .win.teko .ysilah{zoom:.85}
html body #app .win.hikk.tek2>.tx{line-height:1.32!important;font-size:15px!important}html body #app .win.hikk.tek2>.tx *{line-height:1.32!important;font-size:15px!important;margin-top:3px!important;margin-bottom:3px!important}
html body #app .win.tek2 .sec{margin-top:2px!important;margin-bottom:2px!important;padding-top:4px!important;padding-bottom:4px!important}html body #app .win.tek2 h4{margin:4px 0!important}html body #app .win.tek2 p.note:not(.acik),html body #app .win.tek2 p.muted{margin:2px 0!important;line-height:1.3!important;font-size:13px!important}
#app .win .sk291.gr9,#app .smb{display:flex!important;align-items:center;gap:12px;margin:6px 10px}#app .win .sk291.gr9 b,#app .smb b{color:#f0d48a;font-size:16px}#app .win .sk291.gr9 button,#app .smb button{flex:none;min-width:84px;padding:4px 14px;min-height:38px;border-radius:11px;border:1.5px solid rgba(224,179,84,.55);background:rgba(30,18,8,.85);color:#f2dfae;font:inherit;font-size:14px;font-weight:700}#app .win .sk291.mn9{grid-template-columns:1fr 1fr!important;gap:10px}#app .win .sk291.mn9 button{min-height:76px;font-size:16px}#app .win .sk291.al9{grid-template-columns:1fr!important}#app .win .sk291.al9 button{min-height:46px;font-size:15px}
#app .win .sk291{display:grid;grid-template-columns:repeat(var(--n,3),1fr);gap:6px;margin:6px 10px}#app .win .sk291 button{min-height:40px;border-radius:11px;border:1.5px solid rgba(224,179,84,.55);background:rgba(30,18,8,.85);color:#f2dfae;font:inherit;font-size:13px;font-weight:700;line-height:1.15;padding:3px 5px}#app .win .sk291 button.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006;border-color:#ffe08a}
html body.pg203s #app .win .asahne,html body.pg203s #app .win .sfscene{display:block!important;height:74px!important;min-height:0!important;max-height:74px!important;overflow:hidden!important}
html body.pg203s #app .win .asahne>*,html body.pg203s #app .win .sfscene>*{height:100%!important;max-height:74px!important;object-fit:cover}
.at203c{margin:0 0 8px}
html body #app .win.ruya:has([data-sd203="kurtar"]) .asahne{height:70px!important;min-height:0!important;max-height:70px!important;overflow:hidden!important}
html body #app .win.ruya:has([data-sd203="kurtar"]) .tx{min-height:0!important;padding-top:4px!important;padding-bottom:4px!important}
html body #app .win.ruya:has([data-sd203="kurtar"]) .tx p{margin:3px 0!important;font-size:15px!important}
html body #app .win.ruya:has([data-sd203="kurtar"]) .chips .chip{min-height:0!important;padding:6px 10px!important;margin:3px 0!important}
html body #app .win.ruya:has([data-sd203="kurtar"]) .chips .chip small{font-size:11px!important;line-height:1.25!important}
html body.dzdiyalog #app .win .detaybtn{display:none!important}
html body #app .win:has([data-k="at203kac"]) .asahne{display:none!important}
@media (max-height:770px){.sh200b{height:clamp(62px,8.6vh,80px)!important;padding:6px 9px!important}body.sh200on #app .win>svg.sh200sv{height:92px!important}}
`;document.head.appendChild(css);
let ov=null;
function ac(html){kapat();ov=document.createElement('div');ov.id='sd203';ov.innerHTML=html;document.body.appendChild(ov);siraKontrol();}
/* tek ekran: sığmazsa önce sıkışır, sonra ipuçları alttan eksilir, sonra şartı yazan kartın tarifi kalkar */
function gorevSig(){const p=ov&&ov.querySelector('.sd203p');if(!p)return;const tas=()=>p.scrollHeight>p.clientHeight+1;if(!tas())return;p.classList.add('sik');
 const I=[...p.querySelectorAll('.gv203.ip')];while(tas()&&I.length){I.pop().remove();if(!I.length){const h=p.querySelector('.gv203h');if(h)h.remove();}}
 if(tas())p.classList.add('sik2');}
function kapat(){const o=document.getElementById('sd203');if(o)o.remove();ov=null;}
function sonuc(m){if(m){S.son={metin:m,chg:[]};}try{kaydet();}catch(e){}render();}
document.addEventListener('click',function(ev){const b=ev.target.closest&&ev.target.closest('[data-sd203]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();
 const a=b.dataset.sd203;
 if(a==='kapat'){kapat();render();return;}
 if(a==='gorev'){ac(gorevHTML());gorevSig();return;}
 if(a==='yolgit'){kapat();try{const A=window.__yl199.adimObj();if(A)A.go();}catch(e){}render();return;}
 if(a==='ipgit'){const g=gorevler().find(x=>x.git&&x.k===b.dataset.k);kapat();if(g)g.git();else render();return;}
 if(a==='mektup'){kapat();UI.sekme='defter';render();return;}
 if(a==='atpazar'){ac(atPazarHTML());return;}
 if(a==='atal'){const m=atAl(b.dataset.k);kapat();sonuc(m);return;}
 if(a==='hediye'){const m=hediyeVer(+b.dataset.p,+b.dataset.v);kapat();sonuc(m);return;}
 if(a==='hediyeac'){ac(hediyeHTML());return;}
 if(a==='hediyeek'){kapat();UI.lordSek='hediye';if(UI.m285)UI.m285.lord='sec';render();return;}
 if(a==='konus'){UI.lordSek='huzur';if(window.__hafifCiz)window.__hafifCiz();else render();const k=document.querySelector('#app [data-a="kabul"]:not([disabled])');const n0=window.__cizSay;if(k)k.click();if(!k||window.__cizSay===n0)render();return;}
 if(a==='hizmet'){UI.lordSek='hizmet';render();return;}
 if(a==='kurtar'){const p=typeof snap==='function'?snap():null;const m=kurtar(b.dataset.k);if(m){S.son={metin:m,chg:p&&typeof fark==='function'?fark(p):[]};}try{kaydet();}catch(e){}render();try{zamanla();}catch(e){}return;}
 if(a==='pg'){const P=UI.pg203;if(P){P.i=Math.max(0,Math.min(P.n-1,P.i+(+b.dataset.d)));sayfala(true);try{window.scrollTo(0,0);}catch(e){}}return;}
},true);

/* --- tek pencere kuralı --- */
const PASIF=['bl208','nm170','pk171','tk191','yl199','nf193','sf194','lh175ov','o173ov'];
const AKTIF=['sd203','bl207','gz52','sr187','sy185','sh192','hs198'];
let sonTik=0;document.addEventListener('pointerdown',()=>{sonTik=Date.now();},true);document.addEventListener('click',()=>{sonTik=Date.now();},true);
const gorunur=e=>{if(!e||!e.isConnected||e.hidden)return false;const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05;};
const appModal=()=>{try{return !!(S&&S.ekran==='oyun'&&(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.mola||S.yerOlay||S.dugun||S.tanis||S.hanciKonus||S.ruya||S.kusatma||S.esirSecim||S.olay161||S.huzur&&S.huzur.c===S.sehir));}catch(e){return false;}};
const tamModal=()=>{try{return !!(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.dugun||S.tanis||S.hanciKonus||S.ruya||S.kusatma||S.esirSecim||S.parsomen||S.yeniSilah||(S.huzur&&S.huzur.c===S.sehir));}catch(e){return false;}};
let kuyruk=[];
function siraKontrol(){try{
 const all=PASIF.concat(AKTIF).map(id=>document.getElementById(id)).filter(Boolean);
 all.forEach(e=>{if(!e.isConnected)kuyruk=kuyruk.filter(x=>x!==e);});
 const acikA=AKTIF.map(id=>document.getElementById(id)).filter(e=>e&&!e.classList.contains('q203')&&gorunur(e));
 /* düellonun "duruşu oku" kartı düellonun kendisidir: kuyruğa girmez, düello sürerken hemen görünür; düello bitince kalmaz */
 const dk=document.getElementById('tk191');const dkDuel=!!(dk&&dk.querySelector('.dr195'));
 if(dkDuel){if(S&&S.duello&&!S.duello.bitti){dk.classList.remove('q203');kuyruk=kuyruk.filter(x=>x!==dk);}else{kuyruk=kuyruk.filter(x=>x!==dk);dk.remove();}}
 const pas=PASIF.map(id=>document.getElementById(id)).filter(e=>e&&!(dkDuel&&e===dk));
 const mod=appModal();
 let goster=null;
 if(!acikA.length&&!mod){goster=pas.find(e=>!e.classList.contains('q203')&&gorunur(e))||null;
  if(!goster){const q=kuyruk.find(e=>e.isConnected&&!e.hidden);if(q){q.classList.remove('q203');goster=q;kuyruk=kuyruk.filter(x=>x!==q);}}}
 pas.forEach(e=>{if(e===goster)return;if(!e.classList.contains('q203')){const s=getComputedStyle(e);if(s.display==='none'||e.hidden)return;e.classList.add('q203');if(!kuyruk.includes(e))kuyruk.push(e);}});
 if(acikA.length>1){acikA.slice(0,-1).forEach(e=>{if(e.id==='sd203')e.remove();});}
}catch(e){}}
window.__sira203=siraKontrol;
try{new MutationObserver(()=>{clearTimeout(siraKontrol._t);siraKontrol._t=setTimeout(siraKontrol,20);}).observe(document.body,{childList:true});}catch(e){}

/* --- sayfalama --- */
let pager=null;
function pagerEl(){if(!pager){pager=document.createElement('div');pager.id='pg203';pager.hidden=true;pager.innerHTML='<button data-sd203="pg" data-d="-1" aria-label="Önceki">‹</button><b></b><button data-sd203="pg" data-d="1" aria-label="Sonraki">›</button>';document.body.appendChild(pager);}return pager;}
function anahtar(){return [S.ekran,UI.sekme,S.panel,S.mod,UI.krlSek,UI.lordSek,UI.hanSek,UI.evSek,UI.ak201,UI.sh200d,UI.ksek,UI.karSek,UI.ansik,UI.defSek].join('|');}
const nav=()=>document.getElementById('nav');
const altSinir=()=>{const n=nav();let t=n&&getComputedStyle(n).display!=='none'?n.getBoundingClientRect().top:innerHeight;const u=document.querySelector('#sure .in');if(u){const r=u.getBoundingClientRect();if(r.height&&r.top>innerHeight/2)t=Math.min(t,r.top);}return t;};
window.__tek291={yap:(w,l)=>tekYap(w,l),sifir:w=>tekSifir(w)};
/* ===== TEK SAYFA: sığmayan ekran ‹1/2› diye bölünmez. Sırayla: süs resmi kalkar → sıkışır → biraz küçülür → bölümler adlı sekme olur. ===== */
const TK=['tek0','tek1','tek2','tekz','teks','teko','teky','tekk'];
/* odak: bir öğe seçiliyken yalnız onun ayrıntısı kalır, liste gizlenir */
function tekOdak(w){return [...w.children].some(c=>c.classList.contains('win'))||!!w.querySelector('.mlist>.mal.on+.detay')||!!w.querySelector('.edetay');}
function tekGeri(w){const m=w.querySelector('.mlist>.mal.on');if(!m||!w.querySelector('.mlist>.mal.on+.detay')||w.querySelector('.tekgeri'))return;const b=document.createElement('button');b.className='tekgeri';b.textContent='‹ Bütün liste';b.onclick=ev=>{ev.stopPropagation();w.__tek=null;m.click();};m.after(b);}
function tekSifir(w){TK.forEach(c=>w.classList.remove(c));w.style.removeProperty('zoom');w.querySelectorAll('.kutugrid').forEach(e=>e.style.removeProperty('--kk'));w.querySelectorAll('.sk291h').forEach(e=>e.classList.remove('sk291h'));w.querySelectorAll('.sk291,.sk291n,.tekgeri').forEach(e=>e.remove());}
function tekGrup(w){const ust=[],G=[],kap=[];let g=null;const ad=h=>{const c=h.cloneNode(true);c.querySelectorAll('em,small,.bs-ok').forEach(x=>x.remove());return (c.textContent||'').trim().split(/ · | \(/)[0].slice(0,30);};
 const yur=e=>{[...e.children].forEach(c=>{if(c.matches('h3,script,style,.asahne,.sfscene,.sk291'))return;
  if(S.ekran!=='oyun'&&c.matches('button.go,button.link,button.mini,.err')){ust.push(c);return;}
  if(c.tagName==='H4'){g={ad:ad(c),el:[],h:c};G.push(g);g.el.push(c);return;}
  const h4=!c.matches('button,.chip,svg,table,.m285g')&&c.querySelector('h4');
  if(h4){if(c.matches('.gt239')||h4.parentElement!==c&&c.matches('.chips')){g={ad:ad(h4),el:[c]};G.push(g);return;}kap.push(c);yur(c);return;}
  (g?g.el:ust).push(c);});};yur(w);return {ust,G:G.filter(x=>x.el.some(e=>e!==x.h&&e.getBoundingClientRect().height>0)),kap};}
function tekYap(w,lim){const sig=()=>w.getBoundingClientRect().bottom<=lim+2;const z=v=>{if(v===1)w.style.removeProperty('zoom');else w.style.setProperty('zoom',v,'important');};
 const merdiven=L=>{for(const v of L){z(v);if(sig())return true;}return false;};
 w.classList.add('tek0');if(sig())return true;w.classList.remove('tek0');w.classList.add('tek1');if(sig())return true;if(tekOdak(w)){w.classList.add('teko');tekGeri(w);if(sig())return true;}w.classList.add('tek2');if(sig())return true;if(merdiven([.95,.9]))return true;z(1);w.classList.add('teky');if(sig())return true;if(merdiven([.95,.9]))return true;z(1);w.classList.remove('tek2','teky');
 w.classList.remove('bs-on');w.querySelectorAll('.bs-kat').forEach(e=>e.classList.remove('bs-kat'));
 const T=tekGrup(w);
 if(T.G.length>1){const k=anahtar();UI.sek291=UI.sek291||{};const cok=T.G.length>2;let i=UI.sek291[k];if(i==null||i>=T.G.length)i=cok?-1:0;const ana=cok?-1:0;
  const bar=document.createElement('div');bar.className='sk291';bar.style.setProperty('--n',T.G.length===4?2:Math.min(3,T.G.length));bar.classList.add(i!==ana?'gr9':cok?'mn9':'al9');if(i!==ana){bar.innerHTML=`<button data-sk291="${ana}">‹ Geri</button><b></b>`;bar.lastChild.textContent=T.G[i].ad;}else{T.G.forEach((g,j)=>{if(j===i)return;const b=document.createElement('button');b.dataset.sk291=j;b.textContent=(/^gelecek ay/i.test(g.ad)?'📅 Gelecek ayın turnuvaları':g.ad)+(cok?'':' ›');bar.append(b);});}
  const son=T.ust.filter(e=>e.parentElement===w).pop();if(son)son.after(bar);else{const h3=w.querySelector(':scope>h3');if(h3)h3.after(bar);else w.prepend(bar);}
  if(i===0&&!cok)w.append(bar);
  T.G.forEach((g,j)=>g.el.forEach(e=>e.classList.toggle('sk291h',j!==i||e===g.h)));
  T.kap.slice().reverse().forEach(c=>{if(![...c.children].some(x=>!x.classList.contains('sk291h')))c.classList.add('sk291h');});
  if(sig())return true;w.classList.add('tek2');if(sig())return true;
  /* çanta: kutular kare olduğu için küçültmek yer açmaz; sütun artar, kutu küçülür */
  const kg=[...w.querySelectorAll('.kutugrid')].find(e=>e.offsetHeight>0);if(kg){w.querySelectorAll('.at203c,p.note').forEach(e=>e.classList.add('sk291h'));if(sig())return true;for(const n of [6,7,8,9,10]){kg.style.setProperty('--kk',n);if(sig())return true;}}
  /* yalnız yazıdan oluşan uzun günlükler: sığan kadarı */
  const g=T.G[i]||{el:[]},N=g.el.filter(e=>e!==g.h);if(N.length>6&&N.every(e=>e.matches('p'))){let n=0;while(N.length&&!sig()){N.pop().classList.add('sk291h');n++;}if(sig())return true;}}
 w.classList.add('tek2','teky');if(merdiven([1,.94,.88,.82]))return true;z(1);w.classList.add('tekk');if(merdiven([1,.94,.88,.82,.76,.7,.65,.6,.55]))return true;return false;}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-sk291]');if(!b)return;ev.preventDefault();ev.stopPropagation();UI.sek291=UI.sek291||{};UI.sek291[anahtar()]=+b.dataset.sk291;const w=b.closest('.win');if(w)w.__tek=null;if(S&&S.ekran!=='oyun'){render();return;}/* oluşturma ekranlarında bölümleri sayfala değil, yeniden çizim açar */sayfala(true);},true);
/* oyunun kendi sekme çubukları: 2 seçenek → içerik + düğme; 3 ve fazlası → düğmeli menü, içeride yalnız ‹ Geri */
const SMQ='.hansek3,.pzkat,.dukslot,.segtile:has(>[data-a="silahKat"]),.segtile.wrap:has(>[data-a="krl"])';
function sekmeBar(w){const yer=[S.sehir,S.panel,UI.sekme].join('|');if(UI.smy!==yer){UI.smy=yer;UI.smk=null;UI.sma=0;}
 const bar=[...w.querySelectorAll(SMQ)].find(e=>!e.closest('.detay')&&!e.closest('.g292')&&(e.classList.contains('smx')||e.offsetParent));if(!bar||bar.classList.contains('smx'))return;
 const B=[...bar.children].filter(b=>b.matches('button')&&b.getBoundingClientRect().height>0);if(B.length<2)return;
 const k=bar.className.split(' ')[0]+B.map(b=>JSON.stringify(b.dataset)).join();if(UI.smk!==k){UI.smk=k;UI.sma=0;}
 const on=B.find(b=>b.classList.contains('on'))||B[0],cok=B.length>2;bar.classList.add('smx');
 const ad=b=>b.innerText.replace(/\s+/g,' ').trim();
 if(cok?UI.sma:on!==B[0]){const g=document.createElement('div');g.className='smb';g.innerHTML='<button data-smg="1">‹ Geri</button><b></b>';g.lastChild.textContent=ad(on);if(!cok)g.firstChild.onclick=ev=>{ev.stopPropagation();B[0].click();};bar.after(g);bar.classList.add('smyok');w.classList.add('smic');return;}
 if(!cok){bar.classList.add('smalt');on.classList.add('smyok');w.append(bar);return;}
 bar.classList.add('smmenu');let e=bar;while(e&&e!==w){for(let n=e.nextElementSibling;n;n=n.nextElementSibling)n.classList.add('smyok');e=e.parentElement;}}
window.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;if(t.closest('.m285b,[data-ak201],[data-m285]')){UI.sma=0;return;}
 const g=t.closest('[data-smg]');if(g&&!g.onclick){ev.preventDefault();ev.stopImmediatePropagation();UI.sma=0;render();return;}
 const b=t.closest('.smmenu>button');if(b){UI.sma=1;if(b.classList.contains('on')){ev.preventDefault();ev.stopImmediatePropagation();render();}}},true);
{const st=document.createElement('style');st.textContent='#app .win .smyok.smyok.smyok{display:none!important}html body #app .win .smx.smmenu.smmenu{display:grid!important;grid-auto-flow:row!important;grid-template-columns:1fr 1fr!important;grid-auto-columns:unset!important;gap:10px!important;margin:12px 10px!important}html body #app .win .smx.smmenu.smmenu>button{min-height:88px!important;font-size:16px!important;font-weight:700;border-radius:14px!important;border:1.5px solid rgba(224,179,84,.65)!important;background:linear-gradient(160deg,rgba(60,38,14,.92),rgba(24,14,6,.95))!important;color:#f2dfae!important;flex-direction:column!important;display:flex!important;align-items:center;justify-content:center;gap:5px!important}html body #app .win .smx.smmenu.smmenu>button .ti{font-size:26px!important}html body #app .win .smx.smmenu.smmenu>button b{font-size:16px!important}html body #app .win .smx.smmenu>button:not(.smg).ak201yok{display:none!important}html body #app .win .smx.smalt{display:grid!important;grid-template-columns:1fr!important;grid-auto-flow:row!important;margin:6px 10px!important}html body #app .win.smic>.m285b,html body #app .win.smic .ak201g{display:none!important}';document.head.appendChild(st);}
/* yalnız yazı ve tek düğmeden oluşan ekranlar: hikâye, rüya, biten kuşatma. Sığdırılır, yoksa düğme alt menünün altında kalır */
const yaziEkrani=()=>!!(S.hikayeKart||S.ruya||S.kusatma&&S.kusatma.bitti);
/* büyütülen menü kutuları (oyun_27 __dol62) önce doğal boyuna iner, sığdırma ona göre yapılır, sonra yeniden büyür */
function sayfala(x){const d=window.__dol62;if(d&&d.sil)d.sil();sayfalaIc(x);if(d&&d.yap)d.yap();}
function sayfalaIc(sadeceGoster){try{
 if(S){const k0=anahtar();if(UI.sekson!==k0){UI.sekson=k0;UI.sek291={};}if(S.ekran==='oyun'){const w0=document.querySelector('#app .win');if(w0)sekmeBar(w0);}}
 const app=document.getElementById('app');const P=pagerEl();
 app.querySelectorAll('.pg203h').forEach(e=>e.classList.remove('pg203h'));
 const kapa=()=>{P.hidden=true;document.body.classList.remove('pg203on');};
 if(!S||S.ekran!=='oyun'||(UI.sekme==='harita'&&!S.panel))document.body.classList.remove('pg203s');
 if(!S||S.ekran!=='oyun'||(UI.sekme==='harita'&&(!(S.yerOlay||S.mola||S.enc||app.querySelector('.win>.sec.huzur')||yaziEkrani()&&app.querySelector('.win>.tx'))&&(tamModal()||!S.panel)))||document.getElementById('sd203')||document.querySelector('#app .duelfs')){kapa();UI.pg203=null;return;}
 if(document.querySelector('#app .pz205 .pzgrid')){kapa();UI.pg203=null;const w=app.querySelector('.win'),l=altSinir()-4;if(w){w.style.removeProperty('zoom');for(const v of [.95,.9,.85,.8,.75,.7,.65]){if(w.getBoundingClientRect().bottom<=l)break;w.style.setProperty('zoom',v,'important');}}return;}
 const w=app.querySelector('.win');if(!w){kapa();return;}w.classList.toggle('hikk',yaziEkrani());
 const lim=altSinir()-6;const B=document.body;
 const im=Math.round(lim)+'|'+innerWidth+'|'+w.textContent.length+'|'+w.querySelectorAll('*').length;if(w.__tek===im&&w.getBoundingClientRect().bottom<=lim+2){kapa();return;}tekSifir(w);
 B.classList.remove('pg203s');
 if(w.getBoundingClientRect().bottom<=lim+2){kapa();UI.pg203=null;return;}
 if(tekYap(w,lim)){kapa();UI.pg203=null;w.__tek=Math.round(lim)+'|'+innerWidth+'|'+w.textContent.length+'|'+w.querySelectorAll('*').length;return;}
 tekSifir(w);try{(window.__tekYok=window.__tekYok||{})[anahtar()]=1;}catch(e){}
 B.classList.add('pg203s');
 if(w.getBoundingClientRect().bottom<=lim+2){kapa();UI.pg203=null;return;}
 const pgH=46,top0=w.getBoundingClientRect().top;
 /* yaprak bloklar */
 const yap=[];const av=lim-pgH;
 const in_=(el,d)=>{[...el.children].forEach(c=>{if(c.matches('h3')&&c.parentElement===w)return;if(c.matches('script,style'))return;const r=c.getBoundingClientRect();if(!r.height)return;
  if(r.height>(av-top0)*0.6&&c.children.length>1&&d<3&&!c.matches('button,svg,.scene,.asahne,canvas,table,.chip'))in_(c,d+1);else yap.push([c,r.top,r.bottom]);});};
 in_(w,0);if(yap.length<2){kapa();return;}
 let yuk=av-yap[0][1],sayfa=[];const k=anahtar();
 for(let tur=0;tur<5;tur++){sayfa=[];let bas=null,cur=[];
  yap.forEach(([c,t,b])=>{if(bas===null)bas=t;if(cur.length&&b-bas>yuk){sayfa.push(cur);cur=[];bas=t;}cur.push(c);});if(cur.length)sayfa.push(cur);
  if(sayfa.length<2){kapa();return;}
  if(!UI.pg203||UI.pg203.k!==k)UI.pg203={k,i:0,n:sayfa.length};UI.pg203.n=sayfa.length;if(UI.pg203.i>=sayfa.length)UI.pg203.i=sayfa.length-1;
  app.querySelectorAll('.pg203h').forEach(e=>e.classList.remove('pg203h'));
  sayfa.forEach((L,i)=>{if(i!==UI.pg203.i)L.forEach(c=>c.classList.add('pg203h'));});
  let mx=0;sayfa[UI.pg203.i].forEach(c=>{const r=c.getBoundingClientRect();if(r.height)mx=Math.max(mx,r.bottom);});
  if(mx<=av+1)break;yuk-=Math.max(12,mx-av);}
 P.querySelector('b').textContent=(UI.pg203.i+1)+'/'+sayfa.length;P.style.top=(altSinir()-pgH+4)+'px';P.style.bottom='auto';
 P.querySelectorAll('button')[0].disabled=UI.pg203.i===0;P.querySelectorAll('button')[1].disabled=UI.pg203.i===sayfa.length-1;
 P.hidden=false;document.body.classList.add('pg203on');
}catch(e){if(window.console)console.error('pg203',e);}}
window.__sayfala203=sayfala;

/* --- render sonrası düzenlemeler --- */
function sonra(){try{if(!S||S.ekran!=='oyun')return;
 const app=document.getElementById('app');
 /* Krallık yalnız şehir sahibine; çetesi olana aynı yerde Yeraltı (oyun_99_baron) */
 const kb=document.querySelector('#nav [data-v="krallik"]');if(kb)kb.style.display=sehrim()||yerAlti()?'':'none';
 /* Lord: üç ana düğme */
 const lk=app.querySelector('.lordkat');
 if(lk&&!app.querySelector('.lr203')){const has=k=>!!lk.querySelector(`[data-k="${k}"]`);UI.lh203ek=has('hediye');
  const row=document.createElement('div');row.className='lr203';
  row.innerHTML=`<button data-sd203="konus"><span>🤝</span>Konuş</button><button data-sd203="hediyeac"><span>🎁</span>Hediye</button><button data-sd203="hizmet" ${has('hizmet')?'':'disabled'}><span>⚔</span>Hizmet</button>`;
  lk.parentNode.insertBefore(row,lk);lk.classList.add('lr203d');lk.classList.remove('lordgrid');
  lk.querySelectorAll('[data-k="huzur"],[data-k="hediye"],[data-k="hizmet"]').forEach(b=>b.remove());if(!lk.children.length)lk.remove();}
 /* At pazarı: pazarda bir düğme */
 if(S.panel==='pazar'&&!app.querySelector('[data-sd203="atpazar"]')){const ex=app.querySelector('.win .chip.exit');const btn=document.createElement('button');btn.className='chip';btn.dataset.sd203='atpazar';const a=atBilgi();btn.innerHTML=`${a.ik} At pazarı<small>${a.ad}</small>`;
  if(ex&&ex.parentNode)ex.parentNode.insertBefore(btn,ex);else{const w=app.querySelector('.win');if(w)w.appendChild(btn);}}
 /* Envanter ve karakterde at kartı */
 if((UI.sekme==='envanter'||(UI.sekme==='karakter'&&!S.panel))&&!app.querySelector('.at203c')){const s=app.querySelector('.win .sec')||app.querySelector('.win');if(s){const d=document.createElement('div');d.className='at203c';d.innerHTML=atKart();d.dataset.sd203='atpazar';d.style.cursor='pointer';
  if(UI.sekme==='envanter')s.insertBefore(d,s.firstChild);else{const h3=app.querySelector('.win h3');if(h3&&h3.nextSibling)h3.parentNode.insertBefore(d,h3.nextSibling);}}}
}catch(e){if(window.console)console.error('sd203 sonra',e);}}
let ZT=[];const _r=render;render=function(){
 sekmeDuzelt();
 const x=_r.apply(this,arguments);sonra();if(window.__hafif)return x;siraKontrol();sayfala();ZT.forEach(clearTimeout);{const rg=()=>{sayfala();try{window.__krallik.resimGeri();}catch(e){}};ZT=[setTimeout(()=>{rg();siraKontrol();},90),setTimeout(rg,260),setTimeout(rg,600)];};return x;};
window.addEventListener('resize',()=>setTimeout(sayfala,100));
document.addEventListener('click',ev=>{if(ev.target.closest&&ev.target.closest('#pg203'))return;setTimeout(sayfala,160);setTimeout(sayfala,420);});
document.addEventListener('toggle',()=>setTimeout(sayfala,30),true);
let imgT=0;document.addEventListener('load',ev=>{if(ev.target&&ev.target.tagName==='IMG'&&ev.target.closest&&ev.target.closest('#app')){clearTimeout(imgT);imgT=setTimeout(sayfala,40);}},true);
})();

/* ================= ADIM 204: RASTGELE HİKÂYELER + YAN GÖREVLER + EĞİLİM =================
   "Bir yere girdin, bir hikâyeye daldın": mekânlarda ve yolda kısa, seçimli hikâyeler.
   • Her hikâye: durum + 2-4 seçim + somut sonuç (akçe, nam, ilişki, aranma, yorgunluk, asker, bilgi)
   • Bazıları başka şehirde / yolda devam eden bir "kanca" bırakır → Görevler listesine düşer
   • Seçimler karakter eğilimini yazar: Hırs · Sertlik · Cömertlik · Kuşku; eğilimler sonraki hikâyelerde şansı değiştirir
   • Nam ve kıyafete göre insanlar sana farklı davranır */
(function(){
if(typeof window==='undefined'||window.__hk204)return;window.__hk204=1;
const O=window.__ol161;if(!O||!O.OLAY)return;
const R=()=>Math.random(),pick=a=>a[Math.floor(R()*a.length)];
const kul=()=>{try{return SEHIR_KULTUR(S.sehir);}catch(e){return 'osm';}};
const P=(tip,seed,ruh)=>({tip,kul:kul(),seed:String(seed),ruh:ruh||'notr'});
const ADE={osm:['Hasan','Murad','Yakub','Rıdvan','Davud','Kasım'],ven:['Marco','Piero','Zorzi','Alvise'],saf:['Bahram','Farhad','Rüstem'],mos:['Ivan','Fyodor','Grigori'],kir:['Canbek','Temir','Aydar'],fra:['Jean','Pierre','Louis'],alm:['Hans','Konrad','Jakob'],leh:['Jan','Piotr','Marek']};
const ADK={osm:['Zeynep','Gülşah','Mihrimah'],ven:['Lucia','Bianca','Chiara'],saf:['Parisa','Şirin'],mos:['Anna','Marfa'],kir:['Aybike','Canike'],fra:['Marie','Isabeau'],alm:['Greta','Anna'],leh:['Zofia','Halina']};
const ad=(c)=>pick((c==='k'?ADK:ADE)[kul()]||(c==='k'?ADK:ADE).osm);
const sehirAd=c=>(CITIES[c]||{}).ad||c;
const ye=n=>{try{return window.ekle(n,'ye');}catch(e){return n+"'e";}};
/* ---- eğilim ---- */
const EG={hirs:['🪙','Hırs'],sert:['🗡','Sertlik'],comert:['🤲','Cömertlik'],kusku:['👁','Kuşku']};
function eg(){S.eg204=S.eg204||{hirs:0,sert:0,comert:0,kusku:0};return S.eg204;}
function egEkle(k,n){const e=eg();e[k]=Math.min(20,(e[k]||0)+(n||1));}
const egB=k=>Math.min(0.25,(eg()[k]||0)*0.02);/* eğilim başına en çok +%25 */
window.__eg204=eg;
/* ---- sosyal tepki: nam + kıyafet ---- */
function gorunus(){let n=0,z=0;try{n=nam();}catch(e){}try{z=zirh();}catch(e){}return n*2+Math.min(6,z/8);}
const tanindi=()=>gorunus()>=6;
/* ---- yardımcılar ---- */
const para=n=>{S.para=Math.max(0,(S.para||0)+n);};
const ara=n=>{S.yeralti=S.yeralti||{};S.yeralti.heat=Math.max(0,Math.min(100,(S.yeralti.heat||0)+n));};
const yor=n=>{try{S.enerji=Math.max(0,Math.min(100,enerji()-n));}catch(e){}};
const lordIl=(c,n)=>{S.lordIliski=S.lordIliski||{};S.lordIliski[c]=Math.max(-100,Math.min(100,(S.lordIliski[c]||0)+n));};
const nm=n=>{try{if(n>0)itibarEkle(n);}catch(e){}};
const kz=(k,n)=>{try{kazan(k,n);}catch(e){}};
const sans=(p,bec,bol)=>R()<Math.min(0.92,p+((S.beceri&&S.beceri[bec])||0)/(bol||900));
const komsu=()=>{try{const L=komsular(S.sehir).filter(c=>CITIES[c]);if(L.length)return pick(L);}catch(e){}const cs=Object.keys(CITIES).filter(c=>c!==S.sehir);return pick(cs);};
/* ---- kancalar (devam eden yan görevler) ---- */
function K(){S.kanca204=S.kanca204||[];S.kanca204=S.kanca204.filter(k=>k.son>=S.gun);return S.kanca204;}
function kancaEkle(o){K().push(Object.assign({id:'k'+S.gun+'_'+Math.floor(R()*1e5),gun:S.gun},o));}
window.__kanca204=()=>K().map(k=>({ik:k.ik||'🪝',b:`Yan görev · ${k.son-S.gun} gün`,m:k.m,ip:k.ip||''}));
const ekle=o=>O.OLAY.push(o),yol=o=>O.YOL.push(o);
const R1=[['🚶 Uzak dur','uzak']];
const uzak=(t)=>({anlat:t||'Bulaşmamaya karar verdin; kalabalığın arasına karıştın.',soz:'(Kimse arkandan seslenmedi.)'});

/* ================= ŞEHİR HİKÂYELERİ ================= */
/* PAZAR · sahte ipek */
ekle({id:'h_sahte',yer:['pazar'],w:3,kur:()=>{const a=ad('e');return {ad:a,kim:'Kumaşçı',v:{a},p:P('tuccar','sh'+a,'mutlu'),
 anlat:`${a} adında bir kumaşçı tezgâhında "Bursa ipeği" diye bir top kumaşı yarı fiyatına satıyor. Elini sürünce anlıyorsun: boyanmış pamuk.`,
 soz:tanindi()?'Efendim, sizin gibi tanınmış birine özel fiyat! Kimseye söylemeyin…':'Kaçırma yiğidim, böylesi bir daha gelmez!',
 sec:[['📢 Halkın önünde ifşa et','ifsa'],['🤫 Sus payı iste','sus'],['💰 Ucuza kapat, başka şehirde sat','al',S.para<60?'60 akçe gerek':''],['🚶 Uzak dur','uzak']]};},
 sec:(k,o)=>{const a=o.v.a;
  if(k==='uzak')return uzak();
  if(k==='ifsa'){egEkle('sert');nm(3);kz('hitabet',3);try{halkGonulEkle&&halkGonulEkle(S.sehir,2);}catch(e){}return {anlat:`Bağırdın; kalabalık toplandı. Kumaşı yırtınca içinden pamuk çıktı. Muhtesip ${ekTR(a,'yi')} alıp götürdü.`,soz:'Bunu ödeyeceksin! Bu çarşıda bir daha yüzünü görmeyeyim!',ruh:'kizgin',chg:[['👥 Halk sana güveniyor',true]]};}
  if(k==='sus'){egEkle('hirs');const m=Math.round((25+R()*30)*(1+egB('hirs')));para(m);ara(4);return {anlat:`${a} etrafına bakındı, keseni doldurdu.`,soz:'Al şunu, ağzını kapalı tut. Biz aynı yolun yolcusuyuz.',ruh:'korkmus'};}
  if(k==='al'){egEkle('hirs');para(-60);const c=komsu();kancaEkle({ik:'🧵',m:`Sahte kumaşı ${sehirAd(c)} pazarında sat`,ip:'Pazara girince alıcı çıkar.',c,pn:'pazar',ev:'h_sahte2',son:S.gun+60});
   return {anlat:'Topu 60 akçeye kaptın. Şimdi bunu bilmeyen birine satmak lazım.',soz:`Hayırlı olsun! ${ekTR(sehirAd(c),'de')} böyle mala bayılırlar.`,chg:[[`🪝 Yan görev: ${sehirAd(c)} pazarı`,true]]};}
 }});
ekle({id:'h_sahte2',yer:[],w:0,sart:()=>false,kur:()=>({ad:'Telaşlı alıcı',kim:'Pazarda',p:P('tuccar','al'+S.gun,'mutlu'),
 anlat:'Bir konağın kâhyası kumaşına gözünü dikti. Hanımının düğün sandığı için "Bursa ipeği" arıyormuş.',soz:'Bu gerçek Bursa ipeği mi? Ödeyeceğim paraya değsin!',
 sec:[['🤥 "Halis Bursa ipeği"','yalan'],['🙂 Doğrusunu söyle, ucuz ver','dogru']]}),
 sec:(k)=>{if(k==='yalan'){if(eg().kusku<3&&R()<0.3){ara(8);nm(-3);return {anlat:'Kâhya kumaşı ışığa tuttu, yüzü karardı. Bağırınca muhtesip geldi; malı ve itibarını kaybettin.',soz:'Dolandırıcı! Herkes duysun!',ruh:'kizgin'};}
  para(180);egEkle('hirs');return {anlat:'Kâhya 180 akçeyi saydı, topu koltuğuna alıp gitti.',soz:'Hanımım çok sevinecek!'};}
  para(70);egEkle('comert');nm(2);return {anlat:'Doğrusunu söyledin. Kâhya güldü, yine de 70 akçeye aldı.',soz:'Dürüst tüccar az bulunur. Konağa yolun düşerse kapımız açık.'};}});

/* HAN · kayıp mektup */
ekle({id:'h_mektup',yer:['han'],w:3,kur:()=>{const c=komsu(),k=ad('k');return {ad:'Hancı',kim:'Tezgâhın ardında',v:{c,k},p:P('tuccar','hc'+S.sehir,'notr'),
 anlat:`Hancı sesini alçalttı: dün gece ölen bir yolcunun heybesinden mühürlü bir mektup çıkmış. Üstünde "${sehirAd(c)} hanındaki ${ye(k)}" yazıyor.`,
 soz:'Ölünün emaneti yerde kalmaz derler. Sen o yöne gidiyorsan…',
 sec:[['✉ Emaneti üstlen','al'],['🔍 Mührü kır, oku','oku'],['🚶 Uzak dur','uzak']]};},
 sec:(k,o)=>{const {c,k:kk}=o.v;
  if(k==='uzak')return uzak('Ölünün işine karışmadın.');
  if(k==='oku'){egEkle('kusku');kz('bilgi',4);const ip=pick(['bir tüccar kervanının hangi gün yola çıkacağı','bir beyin gizli borçları','bir cinayetin faili']);
   kancaEkle({ik:'✉',m:`Açılmış mektubu ${sehirAd(c)} hanındaki ${ye(kk)} götür`,ip:'Mühür kırık; ne diyeceğini düşün.',c,pn:'han',ev:'h_mektup2',v:{kk,kirik:1},son:S.gun+70});
   return {anlat:`Mumu ısıtıp mührü kaldırdın. Mektupta ${ip} yazıyor.`,soz:'(Hancı görmemiş gibi yaptı.)',chg:[[`🪝 Yan görev: ${sehirAd(c)}`,true]]};}
  egEkle('comert');kancaEkle({ik:'✉',m:`Mektubu ${sehirAd(c)} hanındaki ${ye(kk)} götür`,ip:'O şehrin hanına girince seni bulur.',c,pn:'han',ev:'h_mektup2',v:{kk},son:S.gun+70});
  return {anlat:'Mektubu koynuna koydun.',soz:'Allah razı olsun. Ölü de huzur bulsun.',chg:[[`🪝 Yan görev: ${sehirAd(c)}`,true]]};}});
ekle({id:'h_mektup2',yer:[],w:0,sart:()=>false,kur:()=>{const kk=(S.kanca204Akt&&S.kanca204Akt.v&&S.kanca204Akt.v.kk)||ad('k');const kr=!!(S.kanca204Akt&&S.kanca204Akt.v&&S.kanca204Akt.v.kirik);
 return {ad:kk,kim:'Handa bekleyen kadın',v:{kk,kr},p:P('kiz','mk'+kk,'korkmus'),anlat:`Siyah çarşaflı bir kadın yanına geldi. Adı ${kk}. Gözleri elindeki mektupta.`,
 soz:kr?'Mühür… kırık. Okudun mu yoksa?':'Onu bekliyordum… Ondan bir haber var mı?',
 sec:kr?[['🙏 Okudum, özür dilerim','itiraf'],['🤥 "Yolda öyle buldum"','yalan'],['🗝 Sırrı için para iste','santaj']]:[['✉ Mektubu ver, ölümünü söyle','ver']]};},
 sec:(k,o)=>{const kk=o.v.kk;
  if(k==='ver'||k==='itiraf'){nm(3);para(40);egEkle('comert');try{kisiEkle&&kisiEkle({ad:kk,cins:'k',tur:'dul',kim:'Emaneti getirdiğin kadın',gonul:45});}catch(e){}
   return {anlat:'Kadın mektubu bağrına bastı, sessizce ağladı. Sonra eline bir kese bıraktı.',soz:'Bu iyiliği unutmam. Bu şehirde bir dostun var artık.',ruh:'notr',chg:[[`💗 ${kk} seni unutmayacak`,true]]};}
  if(k==='yalan'){if(eg().kusku+((S.beceri.hitabet||0)/60)>4){para(25);return {anlat:'Kadın sana uzun uzun baktı, sonra mektubu aldı.',soz:'Öyle olsun. Yine de sağ ol.'};}nm(-2);return {anlat:'Kadın yalanı yüzünden okudu.',soz:'Bana yalan söyleme. Git buradan.',ruh:'kizgin'};}
  if(k==='santaj'){egEkle('hirs',2);egEkle('sert');para(Math.round(120*(1+egB('hirs'))));ara(10);nm(-4);return {anlat:'Kadının yüzü bembeyaz oldu. Bileziklerini çıkarıp avucuna koydu.',soz:'Al… al ve bir daha karşıma çıkma.',ruh:'korkmus'};}
 }});

/* ARKA SOKAK · kumar borcu */
ekle({id:'h_kumar',yer:['arka'],w:3,kur:()=>{const a=ad('e');return {ad:a,kim:'Borçlu genç',v:{a},p:P('delikanli','km'+a,'korkmus'),
 anlat:`Dar sokakta iki tefeci adamı ${a} adında bir genci duvara yapıştırmış. Zar borcu yüzünden parmaklarını kırmak üzereler.`,
 soz:'Yemin ederim yarın öderim! Biri yardım etsin!',
 sec:[['🤲 Borcunu öde (50 akçe)','ode',S.para<50?'paran yok':''],['🗡 Tefecinin adamlarını kov','kov'],['💼 Tefeciye "bende kalsın" de, borcu sen tahsil et','tahsil'],['🚶 Uzak dur','uzak']]};},
 sec:(k,o)=>{const a=o.v.a;
  if(k==='uzak')return uzak('Başını çevirdin. Arkandan bir çığlık duydun.');
  if(k==='ode'){para(-50);egEkle('comert');nm(2);kancaEkle({ik:'🎲',m:`${a} sana bir iyilik borçlu`,ip:'Arka sokağa tekrar uğra.',c:S.sehir,pn:'arka',ev:'h_kumar2',v:{a},son:S.gun+90});
   return {anlat:'Keseyi tefecinin adamına attın. Adamlar homurdanıp çekildi.',soz:`Hayatımı kurtardın! ${a} borcunu unutmaz; bu sokaklarda gözün kulağın olurum.`,chg:[['🪝 Muhbir kazandın',true]]};}
  if(k==='kov'){egEkle('sert');if(sans(0.35+egB('sert'),'dovus',600)){kz('dovus',5);nm(2);ara(5);return {anlat:'Birinin bileğini büktün, öteki kaçtı.',soz:'Bunu tefeci duyacak! Sen kim olduğunu sanıyorsun?',ruh:'kizgin'};}
   return {kavga:{ad:'Tefecinin adamı',hasar:9,can:75,ek:0}};}
  if(k==='tahsil'){egEkle('hirs');egEkle('sert');const m=Math.round(35*(1+egB('hirs')));para(m);ara(6);return {anlat:'Tefeciyle anlaştın: gencin borcunu sen tahsil edeceksin, yarısı senin. Genç anasının bileziğini getirdi.',soz:'Alın… alın hepsini…',ruh:'korkmus'};}
 }});
ekle({id:'h_kumar2',yer:[],w:0,sart:()=>false,kur:()=>{const a=(S.kanca204Akt&&S.kanca204Akt.v&&S.kanca204Akt.v.a)||ad('e');return {ad:a,kim:'Eski borçlu',v:{a},p:P('delikanli','km'+a,'mutlu'),
 anlat:`${a} köşede seni bekliyordu; nefes nefese.`,soz:'Sana bir şey öğrendim: yarın gece gümrükçüler limandaki ambarı boş bırakacak. Girene ganimet…',
 sec:[['🌙 Ambara gir','gir'],['📜 Haberi lorda sat','lord'],['🙂 Teşekkür et, karışma','tes']]};},
 sec:(k)=>{if(k==='gir'){yor(25);if(sans(0.45,'izsurme',700)){const m=120+Math.round(R()*120);para(m);ara(12);egEkle('hirs');return {anlat:`Gece ambara süzüldün. ${m} akçelik mal sırtında, şafaktan önce dışarıdaydın.`,soz:'(Bekçinin horultusu hâlâ duyuluyordu.)'};}
   ara(25);para(-30);return {anlat:'Bekçi uyanıktı. Kaçarken keseni düşürdün; adın muhafızların dilinde.',soz:'Hırsız! Tutun şunu!',ruh:'kizgin'};}
  if(k==='lord'){lordIl(S.sehir,6);nm(3);para(40);return {anlat:'Haberi saraya götürdün. Kâtip notunu aldı, bir kese verdi.',soz:'Efendim bu sadakati unutmaz.'};}
  nm(1);return {anlat:'Haberi duymamış gibi yaptın.',soz:'Sen bilirsin. Ben borcumu ödedim.'};}});

/* LORD SALONU · entrika */
ekle({id:'h_entrika',yer:['lord'],w:3,kur:()=>{const a=ad('e');return {ad:'Kâtip '+a,kim:'Divan kâtibi',v:{a},p:P('tuccar','kt'+a,'korkmus'),
 anlat:'Divan kâtibi seni koridorda durdurdu. Elinde, lordun rakibi bir beyin düşmana yazdığı gizli bir mektubun suretini tutuyor.',
 soz:'Bunu kime götüreceğimi bilemedim… Sende güvenilir bir yüz var. Belki sen…',
 sec:[['🏛 Lorda götür','lord'],['💰 Rakip beye sat','sat'],['🔥 Yak, kimse bilmesin','yak'],['🚶 Uzak dur','uzak']]};},
 sec:(k,o)=>{const c=S.sehir;
  if(k==='uzak')return uzak('Kâtibin elini geri ittin. Saray işine karışan başından olur.');
  if(k==='lord'){lordIl(c,10);nm(4);egEkle('sert');try{if(S.nf193&&typeof S.nf193.puan==='number')S.nf193.puan+=3;}catch(e){}return {anlat:'Lord mektubu okudu, yüzü taş kesildi. Rakip bey o gece şehirden kaçtı.',soz:'Sadakatini gördüm. Bu sarayda adın anılacak.',chg:[['🤝 Lord seni yakın buldu',true]]};}
  if(k==='sat'){egEkle('hirs',2);const m=Math.round(200*(1+egB('hirs')));para(m);ara(8);kancaEkle({ik:'⚠',m:'Rakip bey seni susturmak isteyebilir',ip:'Handa dikkatli ol.',c,pn:'han',ev:'h_entrika2',son:S.gun+60});
   return {anlat:`Rakip bey ${m} akçe saydı. Gözlerinde minnet yoktu, hesap vardı.`,soz:'Bu konuşma hiç olmadı. Anladın mı?',ruh:'kizgin',chg:[['⚠ Tehlikeli bir sır biliyorsun',false]]};}
  if(k==='yak'){egEkle('kusku');kz('bilgi',3);return {anlat:'Mektubu mangalda yaktın. Kâtip rahatladı.',soz:'Akıllıca. Bazen bilmemek en büyük kalkandır.'};}
 }});
ekle({id:'h_entrika2',yer:[],w:0,sart:()=>false,kur:()=>({ad:'Kapüşonlu adam',kim:'Handa',p:P('haydut','ks'+S.gun,'kizgin'),
 anlat:'Hanın arka kapısında iki kapüşonlu yolunu kesti. Birinin elinde kama parlıyor.',soz:'Bey selam söyledi. Sırlar mezarda güvende durur.',
 sec:[['⚔ Kılıcını çek','kavga'],['💰 Para teklif et (100)','ode',S.para<100?'paran yok':''],['👁 Önceden sezdim: arka kapıdan kaç','kac',eg().kusku<3?'kuşku 3 gerek':'']]}),
 sec:(k)=>{if(k==='ode'){para(-100);return {anlat:'Keseyi aldılar, karanlığa karıştılar.',soz:'Bu seferlik.'};}
  if(k==='kac'){kz('izsurme',4);return {anlat:'Zaten tetikteydin; mutfaktan çıkıp ara sokaklarda kayboldun.',soz:'(Arkanda küfürler kaldı.)'};}
  return {kavga:{ad:'Kiralık katil',hasar:12,can:90,ek:1}};}});

/* MÜLK / ATÖLYE · işçiler */
ekle({id:'h_grev',yer:['atolye','mulk'],w:2,sart:()=>((S.atolyeler||[]).length+(S.emlak||[]).length)>0,kur:()=>({ad:'Kalfa '+ad('e'),kim:'İşçilerin sözcüsü',p:P('delikanli','gv'+S.gun,'kizgin'),
 anlat:'İşçiler tezgâhları bırakmış, kapının önünde toplanmışlar. Ekmek pahalanmış; yevmiyeler yetmiyormuş.',soz:'Ağam, ya yevmiye artar ya bu kazanlar kaynamaz!',
 sec:[['🤲 Yevmiyeyi artır (60 akçe)','zam',S.para<60?'paran yok':''],['🗣 Pazarlık et','pazar'],['🗡 "İşinize dönün!"','sert']]}),
 sec:(k)=>{if(k==='zam'){para(-60);egEkle('comert');nm(2);return {anlat:'Ellerini sıktın. İşçiler türkü söyleyerek tezgâhlara döndü.',soz:'Sağ ol ağam, bunu unutmayız!',ruh:'mutlu'};}
  if(k==='pazar'){if(sans(0.4,'hitabet',600)){para(-20);kz('hitabet',4);return {anlat:'Uzun bir pazarlıktan sonra yarısında anlaştınız.',soz:'Peki ağam, bu seferlik.'};}para(-50);return {anlat:'Pazarlık uzadı; iki gün iş durdu.',soz:'Sözün eridi ağam.',ruh:'kizgin'};}
  egEkle('sert',2);if(R()<0.5+egB('sert')){kz('taktik',3);return {anlat:'Sesini yükselttin; işçiler homurdanarak işe döndü.',soz:'(Kimse göz göze gelmiyor.)',ruh:'korkmus'};}
  para(-90);nm(-2);return {anlat:'İşçiler gece tezgâhlara zarar verdi.',soz:'(Sabah kırık tezgâhlar ve sessizlik.)',ruh:'kizgin'};}});

/* HAN · firari asker */
ekle({id:'h_firari',yer:['han'],w:2,kur:()=>{const a=ad('e');return {ad:a,kim:'Yaralı yeniçeri',v:{a},p:P('delikanli','fr'+a,'korkmus'),
 anlat:`Ahırda samanların arasında biri saklanıyor: ${a}, seferden kaçmış yaralı bir asker. Kapıda subaşının adamları dolaşıyor.`,soz:'Ne olur ele verme! Kardeşlerim gözümün önünde öldü, dönemedim…',
 sec:[['🤫 Sakla, yarasını sar','sakla'],['🛡 Yanına al (asker olur)','al',S.asker.sayi>=cap()?'ordun dolu':''],['🏛 Subaşına teslim et','teslim']]};},
 sec:(k,o)=>{const a=o.v.a;
  if(k==='sakla'){egEkle('comert');ara(4);yor(10);return {anlat:'Gece boyunca yarasını sardın; şafakta kılık değiştirip şehirden çıktı.',soz:'Bir gün bu iyiliği öderim.'};}
  if(k==='al'){egEkle('comert');ara(6);try{if(S.asker.sayi<cap())askerEkle('acemi',1);}catch(e){}return {anlat:`${a} kılıcını sana uzattı. Artık senin sancağının altında.`,soz:'Canım senindir.',chg:[['🛡 Bir asker katıldı',true]]};}
  egEkle('sert');para(30);lordIl(S.sehir,3);nm(-1);return {anlat:'Subaşı adamı zincire vurdu, eline 30 akçe tutuşturdu.',soz:'Kanun kanundur.',ruh:'kizgin'};}});

/* PAZAR · falcı → yolda define kancası */
ekle({id:'h_falci',yer:['pazar','han'],w:2,kur:()=>({ad:'Çingene falcı',kim:'Köşede',p:P('kiz','fl'+S.gun,'mutlu'),
 anlat:'Rengârenk şallı yaşlı bir kadın avucunu yakaladı. Gözleri bir an buğulandı.',soz:'Yolunda yıkık bir yer görüyorum… taşın altında demir bir sandık. Gümüşünü ver, gerisini söyleyeyim.',
 sec:[['🪙 5 akçe ver, dinle','dinle',S.para<5?'paran yok':''],['😏 Güldür geç','gec'],['👁 Kandırıyorsun!','kusku']]}),
 sec:(k)=>{if(k==='dinle'){para(-5);kancaEkle({ik:'🗝',m:'Falcının sandığı: yolda yıkık bir han',ip:'Yolculukta karşına çıkabilir.',yol:1,ev:'h_define',son:S.gun+120});return {anlat:'Falcı kulağına bir yer tarif etti: iki yolun kesiştiği yıkık han.',soz:'Gümüş seni bulur, sen gümüşü değil.',chg:[['🪝 Yan görev: yolda',true]]};}
  if(k==='kusku'){egEkle('kusku');return {anlat:'Kadın dudak büktü.',soz:'Kuşkulu yüreğin seni hem korur hem yoksul bırakır.'};}
  return uzak('Güldün geçtin.');}});
yol({id:'h_define',w:40,sart:()=>K().some(k=>k.ev==='h_define'),kur:()=>({ad:'Yıkık han',kim:'Yol kavşağı',p:P('haydut','df'+S.gun,'notr'),
 anlat:'İki yolun kesiştiği yerde yıkık bir han… Falcının tarif ettiği yer bu! Bir duvar dibinde yerinden oynamış bir taş.',soz:'(Rüzgâr yıkık pencerelerden ıslık çalıyor.)',
 sec:[['⛏ Kaz (yorar)','kaz'],['👁 Önce etrafı kolla','kolla'],['🚶 Geç','gec']]}),
 sec:(k)=>{const kk=K().findIndex(x=>x.ev==='h_define');if(kk>=0)S.kanca204.splice(kk,1);
  if(k==='gec')return uzak('Atını sürdün; sandık yerinde kaldı.');
  if(k==='kolla'&&R()<0.6){kz('izsurme',4);return {kavga:{ad:'Define avcısı',hasar:8,can:70,ek:0}};}
  yor(20);const m=150+Math.round(R()*250);para(m);kz('bilgi',2);return {anlat:`Taşın altında paslı bir sandık: içinde ${m} akçelik eski sikke!`,soz:'(Falcı haklıymış.)',chg:[['🗝 Define bulundu',true]]};}});

/* ARKA SOKAK · kaçak tuz */
ekle({id:'h_kacak',yer:['arka'],w:2,kur:()=>({fon:'arka/mahzen.jpg',ad:'Kaçakçı '+ad('e'),kim:'Arka sokakta',p:P('haydut','kc'+S.gun,'notr'),
 anlat:'Bir kaçakçı, gümrüğe uğramamış tuz çuvallarını gizlice şehre sokmak için birini arıyor.',soz:tanindi()?'Senin gibi namlı biri yanımızda olursa nöbetçiler bakmaz bile.':'Gözün pekse kazancın büyük.',
 sec:[['🤝 Ortak ol','ortak'],['🏛 İhbar et','ihbar'],['🚶 Uzak dur','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak();
  if(k==='ortak'){egEkle('hirs');yor(15);const p=tanindi()?0.75:0.55;if(R()<p){const m=Math.round(90*(1+egB('hirs')));para(m);ara(10);return {anlat:`Gece kapıdan çuvalları geçirdiniz. Payın ${m} akçe.`,soz:'İşte böyle! Yine iş olursa ararım.'};}
   ara(22);para(-40);return {anlat:'Kapıda yakalandınız. Rüşvetle kurtuldun ama adın deftere geçti.',soz:'Kaç! Kaçın!',ruh:'korkmus'};}
  egEkle('sert');lordIl(S.sehir,5);nm(2);ara(-5);return {anlat:'Subaşına haber verdin. Kaçakçılar yakalandı.',soz:'(Arka sokaklarda adın artık "muhbir".)',chg:[['⚠ Arka sokak sana kin tutar',false]]};}});

/* HAN · yetim hırsız */
ekle({id:'h_yetim',yer:['han','pazar'],w:2,kur:()=>({ad:'Küçük hırsız',kim:'Yakaladığın çocuk',p:P('delikanli','yt'+S.gun,'korkmus'),
 anlat:'Kesene uzanan küçük bir eli bileğinden yakaladın. Sıska, yalınayak bir çocuk.',soz:'Bırak beni! Üç gündür bir lokma yemedim…',
 sec:[['🍞 Bir sofra ısmarla, bırak','sofra'],['🏛 Kadıya teslim et','kadi'],['🧰 Yanına çırak al','cirak']]}),
 sec:(k)=>{if(k==='sofra'){para(-5);egEkle('comert');kancaEkle({ik:'👦',m:'Yetim çocuk sana minnettar',ip:'Arka sokakta karşına çıkabilir.',c:S.sehir,pn:'arka',ev:'h_yetim2',son:S.gun+80});return {anlat:'Çocuk çorbayı bir solukta içti. Kapıdan çıkarken dönüp sana baktı.',soz:'Ben unutmam abi. Bu şehrin bütün damlarını bilirim.',ruh:'mutlu'};}
  if(k==='kadi'){egEkle('sert');nm(1);return {anlat:'Çocuğu kadının adamlarına teslim ettin.',soz:'(Çocuğun çığlığı uzun süre kulağında kaldı.)',ruh:'kizgin'};}
  egEkle('comert');kz('taktik',2);para(-10);return {anlat:'Çocuğu yanına aldın; seyisin yanında at tımar edecek.',soz:'Sana sadık kalacağım efendim!',ruh:'mutlu'};}});
ekle({id:'h_yetim2',yer:[],w:0,sart:()=>false,kur:()=>({ad:'Yetim çocuk',kim:'Damların üstünden',p:P('delikanli','yt2'+S.gun,'mutlu'),
 anlat:'Damdan bir çocuk atladı önüne. Seni tanıdı!',soz:'Abi! Bir şey duydum: tefecinin kasası bu gece açık kalacak. Bir de… şehre bir cellat geldi, birini arıyormuş.',
 sec:[['💰 Kasayı anlat','kasa'],['👁 Cellat kimi arıyor?','cellat']]}),
 sec:(k)=>{if(k==='kasa'){para(60);ara(8);return {anlat:'Çocuğun tarif ettiği pencereden girdin; kasa gerçekten açıktı.',soz:'Payımı unutma abi!'};}
  egEkle('kusku');ara(-10);kz('bilgi',3);return {anlat:'Cellat, şehirdeki eşkıya muhbirlerini arıyormuş. Bir süre arka sokaklardan uzak durdun.',soz:'Dikkat et abi.'};}});

/* LORD SALONU · saraylı meydan okuma */
ekle({id:'h_saray',yer:['lord'],w:2,sart:()=>(S.itibar||0)>=60,kur:()=>{const a=ad('e');return {ad:a+' Bey',kim:'Saraylı genç',v:{a},p:P('delikanli','sr'+a,'kizgin'),
 anlat:`Saraylı genç ${a} Bey herkesin önünde kıyafetini süzüp güldü.`,soz:gorunus()<4?'Bu dilenci kılıklı herif de mi lordun huzuruna çıkacak?':'Duydum ki kendini bir şey sanıyormuşsun. Göster bakalım!',
 sec:[['⚔ Meydan okumayı kabul et','kavga'],['😏 Sözle alt et','soz'],['🙏 Geri çekil','geri']]};},
 sec:(k,o)=>{if(k==='geri'){nm(-2);return {anlat:'Başını eğdin. Saraylılar kıs kıs güldü.',soz:'(Kahkahalar koridorda yankılandı.)'};}
  if(k==='soz'){if(sans(0.35,'hitabet',500)){nm(4);kz('hitabet',5);return {anlat:'Öyle bir cevap verdin ki salon kahkahaya boğuldu; bu sefer gülünen o oldu.',soz:'Sen… görürsün!',ruh:'kizgin'};}nm(-1);return {anlat:'Sözün havada kaldı.',soz:'Dili de kılıcı gibi kör.'};}
  egEkle('sert');return {kavga:{ad:o.v.a+' Bey',hasar:10,can:85,ek:0}};}});

/* ================= YOL HİKÂYELERİ ================= */
yol({id:'h_oba',w:2,kur:()=>({ad:'Obanın beyi',kim:'Yol kenarında',p:P('tuccar','ob'+S.gun,'mutlu'),
 anlat:'Yolun kenarında keçe çadırlar, at sürüleri. Obanın beyi elinde kımız tasıyla seni çağırıyor.',soz:'Misafir Tanrı misafiridir! İn atından, bir tas kımız iç.',
 sec:[['🏕 Konakla, dinlen','kal'],['🐎 At takası teklif et','at'],['🚶 Teşekkür et, geç','gec']]}),
 sec:(k)=>{if(k==='kal'){try{S.enerji=100;S.can=Math.min(100,(S.can||100)+15);}catch(e){}try{S.asker.moral=Math.min(100,S.asker.moral+5);}catch(e){}return {anlat:'Gece ateş başında destanlar dinledin; sabah dinç uyandın.',soz:'Yolun açık olsun!',chg:[['🏕 Dinlendin',true]]};}
  if(k==='at'){const A=window.__at203?window.__at203():{k:'yabu'};if(A.k==='yabu'&&S.para>=150){para(-150);S.at203='kir';kz('binicilik',4);return {anlat:'150 akçeye sağlam bir kır at aldın.',soz:'İyi bak ona; o da sana bakar.',chg:[['🐎 Kır at',true]]};}
   kz('binicilik',2);return {anlat:'Atlarını gezdirdi; senin hayvanına övgüler dizdi.',soz:'Böyle at ancak savaşta parlar!'};}
  return uzak('Selam verip geçtin.');}});
yol({id:'h_maden',w:2,kur:()=>({ad:'Kaçak madenci',kim:'Dağ yamacında',p:P('haydut','md'+S.gun,'korkmus'),
 anlat:'Bir dağ yamacında izinsiz gümüş damarı kazan bir avuç köylü. Seni görünce kazmalarına sarıldılar.',soz:'Bizi ele verme… Çocuklarımız aç.',
 sec:[['💰 Haraç al','harac'],['🤲 Görmezden gel, yolla','birak'],['⚔ Dağıt, damarı bey adına işaretle','sur']]}),
 sec:(k)=>{if(k==='harac'){egEkle('hirs');egEkle('sert');para(Math.round(50*(1+egB('hirs'))));ara(5);return {anlat:'Köylüler kesesini boşalttı.',soz:'(Gözlerinde nefret.)',ruh:'kizgin'};}
  if(k==='birak'){egEkle('comert');nm(1);return {anlat:'Başını salladın, yoluna devam ettin.',soz:'Allah razı olsun!',ruh:'mutlu'};}
  egEkle('sert');const c=S.aktif&&S.aktif.to;if(c)lordIl(c,6);nm(1);return {anlat:'Köylüler dağıldı; damarı bey adına işaretledin.',soz:'(Yamaçta yalnız kazmalar kaldı.)'};}});
yol({id:'h_esir',w:2,kur:()=>({ad:'Esir tüccarı',kim:'Kafile başında',p:P('tuccar','es'+S.gun,'notr'),
 anlat:'Zincire vurulmuş bir esir kafilesi; aralarında bir çocuk ağlıyor. Tüccar sırıtıyor.',soz:'Beğendiğin varsa ucuz veririm. Hepsi sağlam!',
 sec:[['🤲 Çocuğu satın al, özgür bırak (40)','al',S.para<40?'paran yok':''],['⚔ Kafileye saldır','kavga'],['🚶 Geç','gec']]}),
 sec:(k)=>{if(k==='al'){para(-40);egEkle('comert',2);nm(3);return {anlat:'Çocuğun zincirini kırdın, bir köye bıraktın.',soz:'(Çocuk elini öpüp koştu.)',chg:[['🤲 Bir hayat kurtardın',true]]};}
  if(k==='kavga'){egEkle('sert');return {kavga:{ad:'Esir tüccarının muhafızı',hasar:11,can:85,ek:1}};}
  return uzak('Başını çevirdin. Zincir sesleri arkanda kaldı.');}});
yol({id:'h_harabe',w:2,kur:()=>({ad:'Harabe',kim:'Eski bir kale',p:P('haydut','hr'+S.gun,'notr'),
 anlat:'Yolun kenarında eski bir kale harabesi. İçeride bir ateş ışığı titriyor.',soz:'(Duvarların ardından fısıltılar geliyor.)',
 sec:[['🔦 Gizlice yaklaş','yak'],['📣 Seslen','ses'],['🚶 Uzak dur','gec']]}),
 sec:(k)=>{if(k==='gec')return uzak('Uzaktan dolaştın.');
  if(k==='yak'){if(sans(0.4+egB('kusku'),'izsurme',600)){const m=60+Math.round(R()*80);para(m);kz('izsurme',4);return {anlat:`Eşkıyalar uyuyordu. Ganimet heybelerinden ${m} akçe aşırdın.`,soz:'(Hiçbiri uyanmadı.)'};}return {kavga:{ad:'Harabe eşkıyası',hasar:10,can:80,ek:0}};}
  if(tanindi()){nm(1);return {anlat:'Sesini duyanlar dışarı çıktı; namını duymuşlardı. Saygıyla yol verdiler.',soz:'Senin gibi birine bulaşmayız. Buyur, ateşimiz senin.'};}
  return {kavga:{ad:'Harabe eşkıyası',hasar:10,can:80,ek:0}};}});

/* ===== EK HİKÂYELER: kavga şahidi, hazine haritası, komik, acıklı ===== */
ekle({id:'h_kavga',yer:['pazar','han'],w:3,kur:()=>{const a=ad('e');let b=ad('e');for(let i=0;i<20&&b===a;i++)b=ad('e');return {ad:a,kim:'Kavga eden',v:{a,b},p:P('delikanli','kv'+a,'kizgin'),
 anlat:`${a} ile ${b} yumruk yumruğa birbirine girmiş. Etraf toplanmış ama kimse ayırmıyor.`,soz:`Bunu yanına bırakmam ${b}! Herkes duysun ne yaptığını!`,
 sec:[['🤚 Araya gir, ayır','ayir'],['❓ "Neden kavga ediyorsunuz?"','sor'],['🍿 Kenarda izle','izle']]};},
 sec:(k,o)=>{const {a,b}=o.v;
  if(k==='izle'){return {anlat:`${b} yere yıkıldı, ${a} küfrederek uzaklaştı. Kalabalık dağıldı; sebebini kimse söylemedi.`,soz:'(Yerde kırık bir tespih kaldı.)'};}
  if(k==='ayir'){if(R()<0.35){return {kavga:{ad:a,hasar:7,can:60,ek:0}};}kz('dovus',2);egEkle('sert');}
  kancaEkle({ik:'🔎',m:`${a} ile ${b} neden kavga etti? Arka sokakta sor`,ip:'Arka sokağa girince biri anlatır.',c:S.sehir,pn:'arka',ev:'h_kavga2',v:{a,b},son:S.gun+40});
  return {anlat:k==='sor'?'Sorunca ikisi de bir an durdu, sonra birbirini işaret etti. Gerçeği söyleyen yok.':'İkisini ayırdın. İkisi de birbirini suçladı, ikisi de bir şey saklıyor gibi.',soz:`Sor bakalım ona, ${b} ne halt etti!`,chg:[['🪝 Yan görev: kavganın sebebi',true]]};}});
ekle({id:'h_kavga2',yer:[],w:0,sart:()=>false,kur:()=>{const v=(S.kanca204Akt&&S.kanca204Akt.v)||{a:ad('e'),b:ad('e')};const neden=pick(['at','kiz','borc']);
 const T={at:`At meselesi: ${v.b} geçen ay ötekinin atını çalıp başka şehirde satmış. ${v.a} de bunu yeni öğrenmiş.`,kiz:`Gönül meselesi: ikisi de aynı kıza sevdalıymış. Kız ${v.b} ile nişanlanınca ${v.a} çıldırmış.`,borc:`Borç meselesi: ${v.a} yıllardır ötekine borçluymuş; ödemek yerine onu hırsızlıkla suçlamış.`};
 return {ad:'Kahveci',kim:'Arka sokakta',v:Object.assign({neden},v),p:P('tuccar','kh'+S.gun,'notr'),anlat:'Kahveci fincanı önüne koyup sesini alçalttı.',soz:T[neden],
 sec:[[`⚖ ${v.a} haklı`,'a'],[`⚖ ${v.b} haklı`,'b'],['🤝 İkisini barıştır','baris'],['🤐 Bu iş seni ilgilendirmez','gec']]};},
 sec:(k,o)=>{const v=o.v;const hakli=v.neden==='at'?'a':v.neden==='borc'?'b':null;
  if(k==='gec')return uzak('Kahveni içip kalktın.');
  if(k==='baris'){if(sans(0.35,'hitabet',600)){nm(3);kz('hitabet',4);egEkle('comert');return {anlat:'İkisini aynı sofraya oturttun. Sonunda kucaklaştılar.',soz:'Bu şehirde senin gibi biri lazımmış.',ruh:'mutlu'};}return {anlat:'Barış sofrası yine kavgayla bitti; tabaklar uçuştu.',soz:'(Kahveci başını iki yana salladı.)'};}
  if(hakli&&k===hakli){nm(3);para(40);egEkle('sert');return {anlat:'Hakkı yerine geldi; haklı olan sana minnetle bir kese verdi.',soz:'Adalet hâlâ varmış!',ruh:'mutlu'};}
  if(!hakli){nm(1);return {anlat:'Gönül işinde haklı aranmaz. Seçtiğin taraf sevindi, öteki sana düşman oldu.',soz:'(Arkandan bir küfür duydun.)'};}
  nm(-2);return {anlat:'Yanlış tarafı tuttun; çarşıda alay konusu oldun.',soz:'Haksızı savunan da haksızdır!',ruh:'kizgin'};}});
ekle({id:'h_harita',yer:['han'],w:3,kur:()=>{const gercek=R()<0.45;return {ad:'Tek gözlü yolcu',kim:'Hanın köşesinde',v:{gercek},p:P('haydut','hh'+S.gun,'notr'),
 anlat:'Tek gözlü bir yolcu masana yaklaştı, koynundan sararmış bir deri parçası çıkardı.',soz:'Barbaros\'un reislerinden kalma bir define haritası. Bana gerek yok, gözüm görmüyor… 80 akçe.',
 sec:[['💰 80 akçeye al','al',S.para<80?'paran yok':''],['🔎 Haritayı incele','incele'],['😂 Güldür geç','gec']]};},
 sec:(k,o)=>{const g=o.v.gercek;
  if(k==='gec')return uzak('Adam omuz silkip başka masaya geçti.');
  if(k==='incele'){egEkle('kusku');const bil=(eg().kusku>=3)||sans(0.25,'bilgi',500);if(bil)return {devam:{anlat:g?'Mürekkep eski, deri gerçekten eski. Yer adları doğru. Bu iş olabilir.':'Mürekkep taze; deriyi çay ile eskitmişler. Sahte!',soz:g?'Gördün mü? Halis!':'Ne bakıyorsun öyle?',sec:g?[['💰 80 akçeye al','al',S.para<80?'paran yok':''],['🚶 Yine de geç','gec']]:[['👊 "Sahtekâr!"','ifsa'],['🚶 Geç','gec']]}};
   return {devam:{anlat:'Haritaya baktın ama bir şey anlamadın; çizgiler, işaretler…',soz:'Vakit nakittir yiğidim.',sec:[['💰 80 akçeye al','al',S.para<80?'paran yok':''],['🚶 Geç','gec']]}};}
  if(k==='ifsa'){nm(2);para(10);return {anlat:'Bağırınca adam dolandırdığı başkalarının parasını masaya bırakıp kaçtı; 10 akçesi sende kaldı.',soz:'(Hancı kahkahayı bastı.)'};}
  para(-80);egEkle('hirs');kancaEkle({ik:'🗺',m:'Define haritasındaki yeri bul (yolda)',ip:'Yolculukta harita bir yeri gösterecek.',yol:1,ev:'h_harita2',v:{g},son:S.gun+150});
  return {anlat:'Deri parçasını koynuna koydun.',soz:'Bol şans. Bulursan beni de hatırla.',chg:[['🪝 Yan görev: define',true]]};}});
yol({id:'h_harita2',w:40,sart:()=>K().some(k=>k.ev==='h_harita2'),kur:()=>({ad:'Haritadaki yer',kim:'Yol kenarı',p:P('haydut','hy'+S.gun,'notr'),anlat:'Haritadaki üç kayalı tepe tam karşında! Çarpı işaretli yer burası olmalı.',soz:'(Kalbin hızlanıyor.)',
 sec:[['⛏ Kaz','kaz'],['🚶 Geç','gec']]}),
 sec:(k)=>{const i=K().findIndex(x=>x.ev==='h_harita2');const g=i>=0?S.kanca204[i].v.g:false;if(i>=0)S.kanca204.splice(i,1);
  if(k==='gec')return uzak('Haritayı katlayıp yoluna devam ettin.');yor(25);
  if(g){const m=250+Math.round(R()*350);para(m);nm(2);return {anlat:`Kazma demire çarptı! Paslı bir sandık: içinde ${m} akçelik Venedik dukası.`,soz:'(Tek gözlü yolcu doğru söylemiş!)',chg:[['🗺 Define bulundu',true]]};}
  return {anlat:'Saatlerce kazdın. Çukurun dibinden bir keçi kafatası ve "Enayi" yazan bir tahta çıktı.',soz:'(Uzaktan bir keçi meledi. Sanki gülüyordu.)'};}});
ekle({id:'h_keci',yer:['pazar'],w:2,kur:()=>({ad:'Sarıklı tüccar',kim:'Çok öfkeli',p:P('tuccar','kc'+S.gun,'kizgin'),
 anlat:'Bir keçi tüccarın sarığını kapıp yarısını yemiş. Tüccar keçiyi bırakıp sana dönüyor.',soz:'Bu keçi senin! Seni ona bakarken gördüm! Sarığımın parasını ödeyeceksin!',
 sec:[['🐐 "Ben keçiye sadece baktım!"','itiraz'],['💰 5 akçe ver, kurtul','ode',S.para<5?'paran yok':''],['🤝 Keçiyi 10 akçeye satın al','al',S.para<10?'paran yok':''],['🏃 Keçiyle birlikte kaç','kac']]}),
 sec:(k)=>{if(k==='itiraz'){if(sans(0.4,'hitabet',500)){kz('hitabet',3);return {anlat:'Uzun bir tartışmadan sonra kalabalık keçinin aslında tüccarın komşusuna ait olduğunu hatırladı.',soz:'…Komşu mu? O ZAMAN KOMŞU ÖDEYECEK!',ruh:'kizgin'};}para(-5);return {anlat:'Kimse sana inanmadı. Keçi bile.',soz:'Öde bakalım, keçi sahibi!'};}
  if(k==='ode'){para(-5);return {anlat:'5 akçeyi verdin. Keçi sarığın kalanını da yedi.',soz:'Bu da yetmez ama… neyse.'};}
  if(k==='al'){para(-10);egEkle('comert');return {anlat:'Keçiyi satın aldın. Tüccar şaşırdı, kalabalık alkışladı. Keçi seni sevmiş gibi.',soz:'Al ama sarık yediğini unutma, bu hayvan tehlikeli!',chg:[['🐐 Bir keçin oldu (kimse nedenini bilmiyor)',true]]};}
  nm(1);return {anlat:'Keçiyi kucaklayıp koştun. Pazarın yarısı arkanızdan gülerek koştu. Sonra keçi seni bırakıp geri döndü.',soz:'Hırsız! Keçi hırsızı! …Hayır dur, o benim keçim değildi zaten.'};}});
ekle({id:'h_sair',yer:['han'],w:2,kur:()=>({ad:'Gezgin şair',kim:'Kendinden çok emin',p:P('tuccar','sr'+S.gun,'mutlu'),
 anlat:'Bir şair masana çıktı, senin şerefine kaside okumaya başladı. Kafiyeler… pek tutmuyor.',soz:'"Ey yiğit, yüzün ay gibi parlar / Kılıcın da… şey… çok güzel kesrer!" Bir akçe olsun efendim?',
 sec:[['👏 Alkışla, 10 akçe ver','alkis',S.para<10?'paran yok':''],['🧐 Kafiyeyi düzelt','duzelt'],['🍷 Ona da bir kadeh ısmarla','ic',S.para<3?'paran yok':'']]}),
 sec:(k)=>{if(k==='alkis'){para(-10);nm(1);egEkle('comert');return {anlat:'Şair öyle sevindi ki kasideyi baştan bir daha okudu. Han ahalisi senden nefret etti.',soz:'Adınızı bütün şehirlere duyuracağım! Yanlış telaffuzla ama.'};}
  if(k==='duzelt'){kz('bilgi',3);return {anlat:'İki dizeyi düzelttin; şair donup kaldı, sonra seni kucakladı.',soz:'Üstadım! Bu kaside artık bizim! Telif yarı yarıya.'};}
  para(-3);return {anlat:'Bir kadeh sonra şair ağlamaya başladı: aslında kasap olmak istermiş.',soz:'Babam "şair ol" dedi… Ben et kesmek isterdim…',ruh:'notr'};}});
ekle({id:'h_ana',yer:['han','m_ibadet','pazar'],w:2,kur:()=>{const og=ad('e');return {ad:'Yaşlı kadın',kim:'Yol gözleyen ana',v:{og},p:P('kiz','an'+og,'korkmus'),
 anlat:`Kapıda yaşlı bir kadın her gelen askere ${og} adında bir delikanlıyı soruyor. Sen o adı tanıyorsun: Geçen seferde düşenlerin listesindeydi.`,soz:`Oğlum ${og}… Uzun boylu, kara kaşlı. Gördün mü onu? Bayrama gelecekti…`,
 sec:[['💔 Doğruyu söyle','dogru'],['🕯 "Görmedim, ama umut et"','umut'],['🤲 Kesesine para bırak, sessizce git','para',S.para<30?'30 akçe gerek':'']]};},
 sec:(k,o)=>{const og=o.v.og;
  if(k==='dogru'){nm(1);return {anlat:'Kadın bir süre hiçbir şey söylemedi. Sonra başörtüsünü düzeltti, elini öptü.',soz:`Allah razı olsun evladım. Bekletmedin beni. Oğlum ${og} şehit… Mezarına bir dua okursun, olur mu?`,ruh:'notr'};}
  if(k==='umut'){egEkle('comert');return {anlat:'Kadının yüzü aydınlandı. Yürüyüp gittin; içinde bir taş kaldı.',soz:'Gelir değil mi? Gelir… Ben kapıda beklerim.',ruh:'mutlu'};}
  para(-30);egEkle('comert',2);nm(2);return {anlat:'Kesesine 30 akçe sıkıştırdın, kimse görmeden uzaklaştın.',soz:'(Arkandan bir dua duydun.)'};}});
yol({id:'h_davulcu',w:2,kur:()=>({ad:'Küçük davulcu',kim:'Yolda yaralı',p:P('delikanli','dv'+S.gun,'korkmus'),
 anlat:'Bir savaş yerinin kenarında, davulunu bırakmayan on iki yaşında bir çocuk. Bacağı yaralı; ordusu onu geride bırakmış.',soz:'Davulumu bırakırsam ağam kızar… Ama yürüyemiyorum…',
 sec:[['🩹 Yarasını sar, yanına al','al'],['🏘 En yakın köye götür','koy'],['🪙 Biraz ekmek, biraz para bırak','birak']]}),
 sec:(k)=>{if(k==='al'){egEkle('comert');nm(2);try{S.asker.moral=Math.min(100,S.asker.moral+6);}catch(e){}return {anlat:'Çocuğu atına aldın. Akşam ateş başında davulunu çaldı; askerlerin yüzü güldü.',soz:'Ben artık senin davulcunum ağam!',chg:[['⚑ Ordunun morali yükseldi',true]]};}
  if(k==='koy'){yor(15);nm(1);egEkle('comert');return {anlat:'Yolunu uzatıp çocuğu bir köye bıraktın. Yaşlı bir kadın onu bağrına bastı.',soz:'Davulumu sana bırakayım mı? …Yok, bende kalsın. Seni hatırlarım.'};}
  para(-5);return {anlat:'Eline ekmekle beş akçe bıraktın. Dönüp baktığında davulunu sarılmış, ağlıyordu.',soz:'(Yol boyunca o davulun sesini duyar gibi oldun.)'};}});

/* ===== EK 2: tüccar, demirci, banka, kapı, arena, lord ===== */
ekle({id:'h_kervan',yer:['tuccar'],w:3,kur:()=>{const a=ad('e');return {ad:a,kim:'Kervanbaşı',v:{a},p:P('tuccar','kv'+a,'mutlu'),
 anlat:`${a} adında bir kervanbaşı uzak bir pazara yük götürecek; ortak arıyor.`,soz:'Sermayenin yarısı benden, yarısı senden. Kâr ikiye bölünür. Ama yollar… yollar belli olmaz.',
 sec:[['💰 200 akçe yatır','yatir',S.para<200?'paran yok':''],['🗣 Daha büyük pay iste','pazar',S.para<200?'paran yok':''],['🚶 Uzak dur','uzak']]};},
 sec:(k,o)=>{const a=o.v.a;if(k==='uzak')return uzak('Kervanbaşı omuz silkti.');
  if(k==='pazar'&&!sans(.35,'ticaret',600))return {anlat:'Pazarlık uzadı, adam kızdı.',soz:'Ben kervanımı başka ortakla da yürütürüm!',ruh:'kizgin'};
  para(-200);egEkle('hirs');const pay=k==='pazar'?.6:.5;kancaEkle({ik:'🐪',m:`${ekTR(a,'in')} kervanı dönünce payını al`,ip:'Bir ay sonra bu şehrin tüccarına uğra.',c:S.sehir,pn:'tuccar',ev:'h_kervan2',v:{a,pay},son:S.gun+120,erken:S.gun+30});
  return {anlat:'Senedi imzaladınız. Kervan şafakta yola çıktı.',soz:'Bir ay sonra gel. Allah yolumuzu açık etsin!',chg:[['🪝 Yan görev: kervanın dönüşü',true]]};}});
ekle({id:'h_kervan2',yer:[],w:0,sart:()=>false,kur:()=>{const v=(S.kanca204Akt&&S.kanca204Akt.v)||{a:ad('e'),pay:.5};return {ad:v.a,kim:'Kervanbaşı',v,p:P('tuccar','kv'+v.a,'notr'),
 anlat:`${v.a} tozlu elbiseleriyle karşında.`,soz:'Döndük… ama hepimiz değil.',sec:[['💰 Hesabı gör','hesap']]};},
 sec:(k,o)=>{const r=R();if(r<.2)return {anlat:'Kervan yolda soyulmuş; elinde kalan tek şey bir özür.',soz:'Haydutlar her şeyi aldı. Kusura bakma ortak.',ruh:'korkmus'};
  const m=Math.round((r<.6?320:520)*(o.v.pay/.5));para(m);kz('ticaret',5);return {anlat:`Mallar iyi fiyata gitmiş. Payın ${m} akçe.`,soz:'Yine ortak olalım mı? Gözün tuttu beni.',ruh:'mutlu'};}});
ekle({id:'h_gumruksuz',yer:['tuccar'],sart:()=>!!window.__dnz&&__dnz.var(S.sehir),w:2,kur:()=>({ad:'Liman tüccarı',kim:'Gemiden inen',p:P('tuccar','gm'+S.gun,'notr'),
 anlat:'Bir gemiden inen tüccar fısıltıyla yaklaştı: gümrüğe uğramamış baharat, yarı fiyatına.',soz:'Kimse sormaz, kimse bilmez. İster misin?',
 sec:[['🌶 Al (120 akçe)','al',S.para<120?'paran yok':''],['🏛 Gümrüğe ihbar et','ihbar'],['🚶 Geç','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak();if(k==='ihbar'){egEkle('sert');nm(2);lordIl(S.sehir,4);ara(-4);return {anlat:'Gümrük emini malı mühürledi, sana da teşekkür etti.',soz:'Devlet malına göz diken kör olur!'};}
  para(-120);egEkle('hirs');try{S.stok.baharat=(S.stok.baharat||0)+6;}catch(e){}ara(6);return {anlat:'Baharat çuvallarını gece sandığına taşıdın.',soz:'Başka şehirde iki katına satarsın, emin ol.',chg:[['🌶 6 çuval baharat',true]]};}});
ekle({id:'h_kilic',yer:['demirci'],w:3,kur:()=>({ad:'Yaşlı usta',kim:'Demirhanenin dibinde',p:P('tuccar','dm'+S.gun,'notr'),
 anlat:'Usta tezgâhın altından kara kınlı eski bir kılıç çıkardı. Ağzı hâlâ jilet gibi.',soz:'Bunu bir akıncıdan aldım. Sahibi ölmeden bırakmadı onu… Derler ki lanetli.',
 sec:[['⚔ Al (250 akçe)','al',S.para<250?'paran yok':''],['👁 Lanet hikâyesini sor','sor'],['🚶 Geç','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak('Usta kılıcı yine kınına soktu.');if(k==='sor'){egEkle('kusku');kz('bilgi',3);return {devam:{anlat:'Usta anlattı: kılıcı taşıyan üç kişi de düelloda ölmüş. Ama üçü de yüz düello kazanmış.',soz:'Ne dersin? Şan mı, can mı?',sec:[['⚔ Al (250 akçe)','al',S.para<250?'paran yok':''],['🚶 Geç','uzak']]}};}
  para(-250);kz('dovus',12);try{S.beceri.dovus+=8;}catch(e){}nm(2);return {anlat:'Kılıcı beline taktın. Elinde tuhaf bir hafiflik var.',soz:'Dikkat et yiğidim. O kılıç acele sever.',chg:[['⚔ Dövüş +8',true]]};}});
ekle({id:'h_cirak',yer:['demirci'],w:2,kur:()=>({ad:'Çırak',kim:'Örsün yanında',p:P('delikanli','cr'+S.gun,'korkmus'),
 anlat:'Demirci, sıcak demiri düşüren çırağını kayışla dövüyor. Çocuğun eli yanmış.',soz:'Usta, bir daha olmayacak! Yemin ederim!',
 sec:[['✋ Araya gir','gir'],['🤲 Çırağı yanına al (30 akçe)','al',S.para<30?'paran yok':''],['🚶 Karışma','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak('Çocuğun iniltisi arkandan geldi.');if(k==='gir'){egEkle('sert');if(sans(.4,'hitabet',600)){nm(2);return {anlat:'Ustayı yatıştırdın. Kayış yere düştü.',soz:'Haklısın… Ben de böyle büyüdüm, o yüzden.'};}return {kavga:{ad:'Öfkeli demirci',hasar:10,can:85,ek:0}};}
  para(-30);egEkle('comert');kz('zanaat',6);return {anlat:'Çırağın borcunu ödeyip yanına aldın. Akşam sana demir dövmenin inceliklerini anlattı.',soz:'Ustamdan öğrendiğim her şey senin olsun!',chg:[['🔨 Zanaat bilgisi',true]]};}});
ekle({id:'h_dul',yer:['banka'],w:3,kur:()=>({ad:'Dul kadın',kim:'Sarrafın kapısında',p:P('kiz','dl'+S.gun,'korkmus'),
 anlat:'Siyahlar içinde bir kadın sarrafın önünde ağlıyor. Ölen kocasının borcu için evine el konacakmış.',soz:'Üç çocuğum var… Nereye gideriz?',
 sec:[['🤲 Borcu öde (150 akçe)','ode',S.para<150?'paran yok':''],['⚖ Sarrafla pazarlık et','pazar'],['💰 Senedi sen satın al','senet',S.para<80?'paran yok':'']]}),
 sec:(k)=>{if(k==='ode'){para(-150);egEkle('comert',2);nm(4);return {anlat:'Borcu kapattın. Kadın elini öpmek istedi, izin vermedin.',soz:'Çocuklarım her gece senin için dua edecek.',ruh:'mutlu'};}
  if(k==='pazar'){if(sans(.4,'hitabet',600)){para(-60);nm(2);return {anlat:'Sarraf borcun yarısını sildi; kalanını sen ödedin.',soz:'Sözün yeter, efendi. Bu seferlik.'};}return {anlat:'Sarraf yumuşamadı.',soz:'Duygularla hesap kapanmaz.'};}
  para(-80);egEkle('hirs');kancaEkle({ik:'📜',m:'Dul kadının borç senedi sende',ip:'Bir ay sonra sarrafa uğra.',c:S.sehir,pn:'banka',ev:'h_dul2',v:{},erken:S.gun+30,son:S.gun+150});return {anlat:'Senedi ucuza aldın. Ev artık sana borçlu.',soz:'(Kadın ne olduğunu anlamadı bile.)',chg:[['📜 Bir borç senedi',true]]};}});
ekle({id:'h_dul2',yer:[],w:0,sart:()=>false,kur:()=>({ad:'Dul kadın',kim:'Senedin borçlusu',p:P('kiz','dl2'+S.gun,'notr'),
 anlat:'Siyahlı kadın sarrafın kapısında seni bekliyordu. Elinde küçük bir kese var.',soz:'Dikiş diktim, çamaşır yıkadım. Yüz elli akçe, hepsi burada.',
 sec:[['💰 Parayı al','al'],['🤲 Senedi yırt','yirt']]}),
 sec:(k)=>{if(k==='yirt'){egEkle('comert',2);nm(5);return {anlat:'Senedi gözünün önünde ikiye böldün. Kadın keseyi göğsüne bastırdı.',soz:'Evimin kapısı size hep açık.',ruh:'mutlu'};}
  para(150);egEkle('hirs');return {anlat:'Keseyi aldın, senedi verdin. Hesap kapandı.',soz:'Bir borcum kalmadı. Kimseye.'};}});
ekle({id:'h_senet',yer:['banka'],w:2,kur:()=>({ad:'Şık giyimli adam',kim:'Sarrafta',v:{g:R()<.5},p:P('tuccar','sn'+S.gun,'mutlu'),
 anlat:'Şık giyimli bir adam elinde mühürlü bir senet; acelesi var, yarı fiyatına bozdurmak istiyor.',soz:'Venedikli bir bankerin senedi. 400 akçe eder; 200’e senin.',
 sec:[['💰 Al (200 akçe)','al',S.para<200?'paran yok':''],['🔎 Mühre dikkatle bak','bak'],['🚶 Geç','uzak']]}),
 /* senedin gerçek olup olmadığı baştan bellidir; bakmasını bilen anlar */
 sec:(k,o)=>{const g=!!(o&&o.v&&o.v.g),S2=[['💰 Al (200 akçe)','al',S.para<200?'paran yok':''],['🚶 Geç','uzak']];if(k==='uzak')return uzak();if(k==='bak'){egEkle('kusku');const bil=eg().kusku>=3||((S.beceri||{}).bilgi||0)>=60;if(bil&&g)return {devam:{anlat:'Mum eski, mührün kenarı düzgün. Senet gerçek.',soz:'Gördün mü? Halis!',sec:S2}};if(bil){nm(2);ara(-3);return {anlat:'Mührün kenarı titrek; mum yeni dökülmüş. Sahte! Adam fark ettiği an kalabalığa karıştı.',soz:'(Sarraf sana minnetle baktı.)'};}return {devam:{anlat:'Mührü çevirip baktın ama bir şey anlamadın.',soz:'Acele et, arabam bekliyor.',sec:S2}};}
  para(-200);if(g){para(400);return {anlat:'Senet gerçekmiş! Ertesi gün 400 akçeye bozdurdun.',soz:'İyi iş!'};}nm(-1);return {anlat:'Ertesi gün senedin sahte olduğu anlaşıldı. 200 akçe havaya uçtu.',soz:'(Adamı bir daha gören olmadı.)',ruh:'kizgin'};}});
ekle({id:'h_muhacir',yer:['kapi'],w:3,kur:()=>({ad:'Göçmen baba',kim:'Şehir kapısında',p:P('delikanli','mh'+S.gun,'korkmus'),
 anlat:'Kapıda yorgun bir aile: köyleri yanmış, şehre girmek istiyorlar. Muhafız geçiş ücreti istiyor.',soz:'Bir avuç akçemiz bile kalmadı… Çocuklar donacak.',
 sec:[['🤲 Geçiş ücretini öde (20)','ode',S.para<20?'paran yok':''],['🗣 Muhafızla konuş','konus'],['🚶 Geç','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak('Aile kapının dışında kaldı.');if(k==='ode'){para(-20);egEkle('comert');nm(2);try{halkGonulEkle&&halkGonulEkle(S.sehir,2);}catch(e){}return {anlat:'Ücreti ödedin; aile şehre girdi.',soz:'Adını bilmiyorum ama yüzünü unutmayacağım.',ruh:'mutlu'};}
  if(tanindi()||sans(.35,'hitabet',600)){nm(1);return {anlat:'Muhafız seni tanıdı, aileyi ücretsiz içeri aldı.',soz:'Sizin hatırınıza, efendim.'};}return {anlat:'Muhafız kılıcına davrandı.',soz:'Kapı işine karışma, yabancı!',ruh:'kizgin'};}});
ekle({id:'h_kapihara',yer:['kapi'],w:2,kur:()=>({ad:'Kapı muhafızı',kim:'Nöbette',p:P('haydut','kh'+S.gun,'kizgin'),
 anlat:'Nöbetçi yolunu kesti; yükünü yokluyor.',soz:'Bu yükün kâğıdı eksik. Ya 30 akçe bırakırsın ya da her şey zapt olur.',
 sec:[['💰 30 akçe bırak','ode',S.para<30?'paran yok':''],['🗡 Tehdit et','tehdit'],['📜 Lorda şikâyet et','sikayet']]}),
 sec:(k)=>{if(k==='ode'){para(-30);return {anlat:'Akçeleri cebine attı, yolu açtı.',soz:'Hayırlı işler.'};}
  if(k==='tehdit'){egEkle('sert');if(sans(.35+egB('sert'),'dovus',700)||tanindi()){nm(1);return {anlat:'Gözlerinin içine baktın; adam geri çekildi.',soz:'Tamam, tamam… geç.',ruh:'korkmus'};}return {kavga:{ad:'Kapı muhafızı',hasar:9,can:75,ek:0}};}
  lordIl(S.sehir,3);nm(1);ara(2);return {anlat:'Lorda şikâyet ettin. Muhafız bir hafta zindana atıldı.',soz:'(Ama kapıdaki arkadaşları seni hiç sevmedi.)'};}});
ekle({id:'h_sike',yer:['arena'],w:2,sart:()=>(S.itibar||0)>=30,kur:()=>({ad:'Bahisçi',kim:'Tribün altında',p:P('tuccar','bh'+S.gun,'mutlu'),
 anlat:'Bahisçi seni arena tribününün altına çekti; yarınki dövüşte yere yatmanı istiyor.',soz:'300 akçe. Üçüncü turda düşersin, kimse anlamaz.',
 sec:[['💰 Kabul et','kabul'],['❌ Reddet','ret'],['🏛 Arena ağasına söyle','ihbar']]}),
 sec:(k)=>{if(k==='kabul'){para(300);egEkle('hirs',2);nm(-6);ara(5);return {anlat:'Ertesi gün üçüncü turda yere düştün. Tribünden yuhalar yükseldi.',soz:'Akıllı adamsın. Yine iş olursa bulurum seni.',ruh:'mutlu'};}
  if(k==='ihbar'){egEkle('sert');nm(4);kz('hitabet',3);return {anlat:'Arena ağası bahisçiyi kapı dışarı ettirdi.',soz:'Seni hatırlayacağım. Hem de nasıl…',ruh:'kizgin'};}
  nm(1);return {anlat:'Kibarca reddettin.',soz:'Pişman olacaksın.'};}});
ekle({id:'h_dilekce',yer:['lord'],w:2,kur:()=>({ad:'Köylü ihtiyar',kim:'Salonun kapısında',p:P('tuccar','dk'+S.gun,'korkmus'),
 anlat:'Yaşlı bir köylü buruşuk bir dilekçe uzatıyor: köyün vergisi ikiye katlanmış.',soz:'Beni içeri almıyorlar. Sen girersen… lorda bunu verir misin?',
 sec:[['📜 Dilekçeyi lorda ver','ver'],['💬 Köylüye para ver, gönder','para',S.para<20?'paran yok':''],['🚶 Geç','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak('Köylü kapıda bekledi durdu.');if(k==='para'){para(-20);egEkle('comert');return {anlat:'Köylünün avucuna 20 akçe koydun.',soz:'Allah senden razı olsun… ama köy hâlâ aç.'};}
  egEkle('comert');if(R()<.5){lordIl(S.sehir,-3);nm(3);try{halkGonulEkle&&halkGonulEkle(S.sehir,3);}catch(e){}return {anlat:'Lord dilekçeyi okudu, kaşları çatıldı; ama vergiyi indirdi.',soz:'Bir dahakine halkın sözcüsü olmadan gel.',ruh:'kizgin'};}
  lordIl(S.sehir,4);nm(2);return {anlat:'Lord dilekçeyi okuyup güldü: kâtibin hatasıymış.',soz:'Halkı dinlemen iyi. Bunu unutmam.',ruh:'mutlu'};}});

/* ================= KANCA TETİKLEYİCİ ================= */
let son='';
const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&S.mod==='sehir'&&!S.olay161&&!S.konusma&&!S.sohbet&&!S.duello&&!S.savas&&!S.hikayeKart&&!S.olum&&!S.aktif){
 const pn=S.panel||'';const key=S.sehir+'|'+pn;if(key!==son){son=key;if(pn){const L=K();const i=L.findIndex(k=>!k.yol&&k.c===S.sehir&&k.pn===pn&&!(k.erken&&S.gun<k.erken));
  if(i>=0){const k=L[i];const E=O.OLAY.find(x=>x.id===k.ev);if(E){L.splice(i,1);S.kanca204Akt=k;try{O.olayBaslat(E,false);S.olay161.baslik='Yan görev';}catch(e){}}}}}}}catch(e){if(window.console)console.error('hk204',e);}
 return _r.apply(this,arguments);};

/* ===== YEREL DİL: hikâye metinleri şehrin kültürüne göre ===== */
const ISLAM=['osm','saf','kir'];
const IPEK={osm:'Bursa ipeği',saf:'Kâşân ipeği',kir:'Kefe ipeği',ven:'Floransa ipeği',ita:'Floransa ipeği',fra:'Lyon ipeği',alm:'Flaman kumaşı',mos:'Buhara ipeği',leh:'Danzig kumaşı'};
const BATI=[[/Kadıya/g,'Yargıca'],[/kadıya/g,'yargıca'],[/kadıyı/g,'yargıcı'],[/Kadı(?![A-Za-zçğıöşüÇĞİÖŞÜâîû])/g,'Yargıç'],[/kadı(?![A-Za-zçğıöşüÇĞİÖŞÜâîû])/g,'yargıç'],
 [/[Ss]ubaşı/g,m=>m[0]==='S'?'Muhafız başı':'muhafız başı'],[/muhtesibe/g,'çarşı kâhyasına'],[/muhtesibin/g,'çarşı kâhyasının'],[/[Mm]uhtesip/g,m=>m[0]==='M'?'Çarşı kâhyası':'çarşı kâhyası'],
 [/yeniçeri/g,'paralı asker'],[/Yeniçeri/g,'Paralı asker'],[/sipahi/g,'şövalye'],[/Sipahi/g,'Şövalye'],[/tımarını/g,'malikânesini'],[/tımar(?! ed)/g,'malikâne'],
 [/[Cc]ami/g,m=>m[0]==='C'?'Kilise':'kilise'],[/[Dd]erviş/g,m=>m[0]==='D'?'Keşiş':'keşiş'],[/imam/g,'papaz'],[/Allah Allah/g,'Tanrım'],[/Allah/g,'Tanrı'],[/şehit/g,'savaşta düştü'],
 [/Barbaros'un reislerinden kalma/g,'eski bir korsandan kalma'],[/mehter/g,'davullar'],[/akıncı/g,'süvari']];
function yerel(m){if(!m||typeof m!=='string')return m;let k='osm';try{k=SEHIR_KULTUR(S.sehir);}catch(e){}
 m=m.replace(/Bursa ipeği/g,IPEK[k]||'Bursa ipeği');if(ISLAM.includes(k))return m;BATI.forEach(([r,y])=>{m=m.replace(r,y);});return m;}
function yerellestir(o){if(!o||o._yr===S.sehir)return;['anlat','soz','kim','ad'].forEach(f=>{if(o[f])o[f]=yerel(o[f]);});if(o.sec)o.sec=o.sec.map(x=>[yerel(x[0])].concat(x.slice(1)));o._yr=S.sehir;}
window.__yerel204=yerel;
{const _ry=render;render=function(){try{if(S&&S.ekran==='oyun'){if(S.olay161){if(S.olay161._yr&&S.olay161._sv!==S.olay161.soz)S.olay161._yr=null;yerellestir(S.olay161);S.olay161._sv=S.olay161.soz;}if(S.konusma)yerellestir(S.konusma);}}catch(e){}return _ry.apply(this,arguments);};}


/* ================= KARAKTERDE EĞİLİM ================= */
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`.eg204{display:flex;gap:6px;margin:0 0 8px}.eg204 span{flex:1;text-align:center;background:rgba(255,255,255,.05);border-radius:9px;padding:5px 2px;font-size:13px}.eg204 b{display:block;font-size:17px}`;document.head.appendChild(css);
const _r2=render;render=function(){const x=_r2.apply(this,arguments);try{if(UI.sekme==='karakter'&&!S.panel){const app=document.getElementById('app');if(!app.querySelector('.eg204')){const e=eg();const d=document.createElement('div');d.className='eg204';
 d.innerHTML=Object.keys(EG).map(k=>`<span><b>${EG[k][0]} ${e[k]||0}</b>${EG[k][1]}</span>`).join('');const at=app.querySelector('.at203c');const h3=app.querySelector('.win h3');
 if(at&&at.parentNode)at.parentNode.insertBefore(d,at.nextSibling);else if(h3)h3.parentNode.insertBefore(d,h3.nextSibling);}}}catch(e){}return x;};
})();

