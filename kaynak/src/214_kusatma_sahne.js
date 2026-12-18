/* ================= ADIM 214: KUŞATMA EKRANI BAŞTAN =================
   · Canlı sahne: surlar vuruldukça çatlar, gedik açılır, yıkılır; surlarda savunanlar, kulelerde sahibinin sancağı;
     önde senin çadırların, kurduğun koçbaşı/mancınık/top sahnede durur; yanan yerlerden duman, uçan oklar.
   · Üstte kısa durum: sur, savunan, moral, kale erzakı, kamp sağlığı, gün.
   · İşler üç sekmede: ⚒ Aletler · ⏳ Bekle · ⚔ Saldır (tek ekran).
   · Mini oyunlar: 🎯 Atış (alet kurduysan günde bir kez, 3 atış: ibre yeşilde dursun) ve
     🪜 Merdiven hücumu (hücumdan önce 3 merdiven: okçular uzaktayken daya; başarı surların direncini kırar).
   · Görsel gelirse: kart/kusatma/kale_saglam|kale_hasarli|kale_yikik.webp ve mancinik|koc|top|merdiven|cadir.png kendiliğinden kullanılır. */
(function(){
if(typeof window==='undefined'||window.__ks214)return;window.__ks214=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),rr=(a,b)=>a+Math.floor(R()*(b-a+1));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fk=n=>{try{return fmt(n);}catch(e){return String(n);}};
const MOT=K=>{K.motor214=K.motor214||{};return K.motor214;};
const muh=()=>{try{return muhEf();}catch(e){return 0;}};
/* --- kurulan aletleri hatırla --- */
try{const _e=kusEylem;kusEylem=function(k){const K=S.kusatma;const s0=K?K.sur:0,ke=(S.stok.kereste||0)+(S.stok.demir||0)+(S.stok.komur||0);const r=_e.apply(this,arguments);
 try{if(K&&['koc','mancinik','top'].includes(k)){const ke2=(S.stok.kereste||0)+(S.stok.demir||0)+(S.stok.komur||0);if(ke2<ke)MOT(K)[k]=1;}}catch(e){}return r;};}catch(e){}
/* ---------- SAHNE ---------- */
const GORSEL={};function gorselVar(ad){if(GORSEL[ad]!=null)return GORSEL[ad];GORSEL[ad]=0;try{const i=new Image();i.onload=()=>{GORSEL[ad]=1;try{render();}catch(e){}};i.onerror=()=>{GORSEL[ad]=-1;};i.src='kart/kusatma/'+ad;}catch(e){}return 0;}
function renk(c){try{const k=sahipOf(c);return k==='oyuncu'?'#e8c25a':(KUL_RENK[k]||'#b33');}catch(e){return '#b33';}}
function sahne(K){const sur=cl(K.sur,0,100),W=400,H=230,c=K.sehir,rk=renk(c),M=MOT(K),gun=K.gun||0;
 const img=sur>66?'kale_saglam.webp':sur>30?'kale_hasarli.webp':'kale_yikik.webp';
 if(gorselVar(img)===1)return `<svg class="ks214s" viewBox="0 0 ${W} ${H}"><image href="kart/kusatma/${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/>${onPlan(K,M,W,H)}${efekt(K,W,H,sur)}</svg>`;
 /* gökyüzü + şehir silueti */
 let s=`<defs><linearGradient id="ks2g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a2e"/><stop offset=".55" stop-color="#8a4a2a"/><stop offset="1" stop-color="#d88a3a"/></linearGradient>
 <linearGradient id="ks2t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b5a3a"/><stop offset="1" stop-color="#2e2a18"/></linearGradient>
 <linearGradient id="ks2d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a685"/><stop offset="1" stop-color="#7d6a4c"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#ks2g)"/><circle cx="318" cy="52" r="16" fill="#f6d28a" opacity=".55"/>`;
 /* arka şehir: kubbeler, kuleler */
 s+=`<g fill="#3a2a2a" opacity=".85">`;for(let i=0;i<14;i++){const x=40+i*24+(i%3)*4,h=18+((i*37)%22);s+=`<rect x="${x}" y="${96-h}" width="18" height="${h}"/>`;if(i%4===1)s+=`<circle cx="${x+9}" cy="${96-h}" r="10"/><rect x="${x+16}" y="${70-h}" width="3" height="${h+10}"/>`;if(i%5===3)s+=`<path d="M${x} ${96-h} l9 -14 l9 14z"/>`;}s+=`</g>`;
 /* sur */
 const SY=104,SH=58;s+=`<g class="sur">`;
 s+=`<rect x="20" y="${SY}" width="360" height="${SH}" fill="url(#ks2d)" stroke="#4a3a24" stroke-width="1.2"/>`;
 /* taş sıraları */
 for(let y=SY+8;y<SY+SH;y+=9)s+=`<line x1="20" y1="${y}" x2="380" y2="${y}" stroke="#6a5838" stroke-width=".5" opacity=".6"/>`;
 /* mazgallar: hasara göre eksik */
 for(let x=22;x<378;x+=12){const kir=((x*13)%100)>sur+10;if(!kir)s+=`<rect x="${x}" y="${SY-7}" width="7" height="8" fill="url(#ks2d)" stroke="#4a3a24" stroke-width=".8"/>`;}
 /* kuleler */
 [[28],[188],[352]].forEach(([x],i)=>{const kir=sur<25&&i!==1;s+=`<rect x="${x}" y="${SY-28+(kir?14:0)}" width="${i===1?24:22}" height="${SH+28-(kir?14:0)}" fill="url(#ks2d)" stroke="#4a3a24" stroke-width="1.2"/>`;
  if(!kir){s+=`<line x1="${x+11}" y1="${SY-28}" x2="${x+11}" y2="${SY-46}" stroke="#2a1a0a" stroke-width="1.2"/><path class="ks2f" d="M${x+11} ${SY-46} h13 l-3 4 l3 4 h-13z" fill="${rk}"/>`;}});
 /* kapı */
 s+=`<path d="M192 ${SY+SH} v-26 a8 8 0 0 1 16 0 v26z" fill="${M.koc&&sur<60?'#140a04':'#4a2c14'}" stroke="#2a1808" stroke-width="1"/>`;
 /* çatlaklar ve gedikler */
 if(sur<85)s+=`<path d="M90 ${SY+4} l6 12 l-4 10 l7 14 M300 ${SY+2} l-5 14 l6 9 l-3 16" stroke="#2a1a0a" stroke-width="1.2" fill="none"/>`;
 if(sur<60)s+=`<path d="M122 ${SY-7} l8 22 l10 -4 l8 -18z" fill="url(#ks2g)" opacity=".95"/><path d="M118 ${SY+18} l12 6 l14 -2 l6 -6" fill="#6d5a3e"/>`;
 if(sur<35)s+=`<path d="M250 ${SY-7} l4 30 l18 8 l16 -10 l6 -28z" fill="url(#ks2g)"/><path d="M244 ${SY+32} q20 -14 48 0 l6 ${SH-32} h-60z" fill="#7d6a4c" stroke="#4a3a24" stroke-width=".8"/>`;
 if(sur<12)s+=`<path d="M60 ${SY-7} l2 40 l26 12 l24 -6 l4 -46z" fill="url(#ks2g)"/>`;
 s+=`</g>`;
 /* savunanlar */
 const n=cl(Math.round((K.garnizon||0)/25),1,22);s+=`<g fill="#1a1208">`;for(let i=0;i<n;i++){const x=34+((i*53)%340),gap=(sur<60&&x>118&&x<150)||(sur<35&&x>248&&x<292);if(gap)continue;
  s+=`<g class="ks2a" style="animation-delay:${(i%5)*.3}s"><circle cx="${x}" cy="${SY-11}" r="2.1"/><rect x="${x-1.8}" y="${SY-9}" width="3.6" height="5"/><line x1="${x+2}" y1="${SY-12}" x2="${x+2}" y2="${SY-20}" stroke="#1a1208" stroke-width=".8"/></g>`;}s+=`</g>`;
 /* zemin */
 s+=`<path d="M0 ${SY+SH} H${W} V${H} H0z" fill="url(#ks2t)"/><path d="M0 ${SY+SH+6} Q100 ${SY+SH} 200 ${SY+SH+8} T400 ${SY+SH+4}" stroke="#6e6a3e" stroke-width="1" fill="none" opacity=".6"/>`;
 return `<svg class="ks214s" viewBox="0 0 ${W} ${H}">${s}${onPlan(K,M,W,H)}${efekt(K,W,H,sur)}</svg>`;}
function onPlan(K,M,W,H){let s='';const Y=H-22;
 /* çadırlar */
 const cadir=gorselVar('cadir.png')===1;[[34,0],[92,1],[318,0],[372,1]].forEach(([x,i])=>{s+=cadir?`<image href="kart/kusatma/cadir.png" x="${x-22}" y="${Y-30}" width="44" height="40"/>`:`<path d="M${x-18} ${Y+6} L${x} ${Y-20} L${x+18} ${Y+6}z" fill="${i?'#c9b48a':'#e2d3ac'}" stroke="#5a4628" stroke-width="1"/><path d="M${x} ${Y-20} L${x-4} ${Y+6} h8z" fill="#3a2a14"/><line x1="${x}" y1="${Y-20}" x2="${x}" y2="${Y-32}" stroke="#2a1a0a"/><path class="ks2f" d="M${x} ${Y-32} h10 l-2 3 l2 3 h-10z" fill="#e8c25a"/>`;});
 /* askerler */
 const n=cl(Math.round(orduSay()/30),3,20);for(let i=0;i<n;i++){const x=120+((i*37)%170),y=Y+((i*7)%10)-2;s+=`<g fill="#2a1406"><circle cx="${x}" cy="${y-6}" r="2.2"/><rect x="${x-2}" y="${y-4}" width="4" height="7"/></g><line x1="${x+2.5}" y1="${y-4}" x2="${x+4}" y2="${y-15}" stroke="#2a1a0a" stroke-width=".7"/>`;}
 /* aletler */
 const g=(ad,x,y,w,h,ciz)=>gorselVar(ad)===1?`<image href="kart/kusatma/${ad}" x="${x}" y="${y}" width="${w}" height="${h}"/>`:ciz;
 if(M.mancinik)s+=g('mancinik.png',50,Y-52,60,56,`<g class="ks2m" stroke="#3a2410" stroke-width="2.2" fill="none"><path d="M58 ${Y} h44 M64 ${Y} l14 -26 l14 26"/><line class="kol" x1="78" y1="${Y-26}" x2="56" y2="${Y-50}"/><circle cx="56" cy="${Y-50}" r="3" fill="#6a5a4a"/></g>`);
 if(M.koc)s+=g('koc.png',170,Y-40,60,40,`<g stroke="#3a2410" stroke-width="1.6"><path d="M172 ${Y} l8 -20 h40 l8 20z" fill="#6a4a24"/><rect class="ks2k" x="168" y="${Y-12}" width="58" height="5" fill="#4a2a10"/></g>`);
 if(M.top)s+=g('top.png',300,Y-34,60,36,`<g><circle cx="312" cy="${Y-4}" r="7" fill="none" stroke="#3a2410" stroke-width="2"/><circle cx="340" cy="${Y-4}" r="7" fill="none" stroke="#3a2410" stroke-width="2"/><rect x="304" y="${Y-20}" width="46" height="10" rx="4" fill="#3a3a3a" transform="rotate(-14 327 ${Y-15})"/></g>`);
 return s;}
function efekt(K,W,H,sur){let s='';const ates=sur<60?[[134,100]]:[];if(sur<35)ates.push([270,104]);if(sur<85)ates.push([300,108]);
 ates.forEach(([x,y],i)=>{s+=`<g class="ks2d"><circle cx="${x}" cy="${y}" r="5" fill="#ff8a2a" opacity=".85"><animate attributeName="r" values="4;6;4" dur="${.6+i*.2}s" repeatCount="indefinite"/></circle>`;
  for(let j=0;j<2;j++)s+=`<circle cx="${x}" cy="${y-6}" r="5" fill="#5a5048" opacity="0"><animate attributeName="cy" from="${y-6}" to="${y-46}" dur="3s" begin="${j*1.5}s" repeatCount="indefinite"/><animate attributeName="r" from="4" to="14" dur="3s" begin="${j*1.5}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.6;0" dur="3s" begin="${j*1.5}s" repeatCount="indefinite"/></circle>`;s+=`</g>`;});
 /* oklar */
 s+=`<g stroke="#1a1208" stroke-width=".8">`;for(let i=0;i<3;i++){const x0=60+i*120;s+=`<line x1="0" y1="0" x2="6" y2="-2" opacity="0"><animateMotion path="M${x0} 100 Q${x0+40} 60 ${x0+70} ${H-30}" dur="${1.6+i*.3}s" begin="${i*.7}s" repeatCount="indefinite" rotate="auto"/><animate attributeName="opacity" values="0;1;1;0" dur="${1.6+i*.3}s" begin="${i*.7}s" repeatCount="indefinite"/></line>`;}s+=`</g>`;
 return s;}
/* ---------- EKRAN ---------- */
function opList(K){const e=(()=>{try{return erzakGun();}catch(x){return 0;}})(),M=MOT(K),atisOk=(M.mancinik||M.top||M.koc)&&K.atis214!==K.gun;
 const sizOk=(S.beceri.izsurme||0)>=200||(S.yoldas||[]).some(y=>y.uzm==='izsurme');
 return {alet:[['koc','🪵 Koçbaşı',`6 kereste, 2 demir · 2 gün${M.koc?' · kuruldu':''}`],['mancinik','🏗 Mancınık',`12 kereste, 4 demir · müh. 100 (${muh()})${M.mancinik?' · kuruldu':''}`],['top','💣 Balyemez top',`10 demir, 4 kömür · müh. 300${M.top?' · döküldü':''}`],
   ['__atis','🎯 Nişan al, at',(M.mancinik||M.top)?(K.atis214!==K.gun?'açı + güç + rüzgâr · 3 atış':'bugün atıldı · yarın'):'önce mancınık ya da top',!((M.mancinik||M.top)&&K.atis214!==K.gun)],['__koc','🪵 Koçbaşıyla saldır',M.koc?(K.koc215!==K.gun?'ilerle · dur · vur — kapıyı kır':'bugün denendi · yarın'):'önce koçbaşı kur',!(M.koc&&K.koc215!==K.gun)]],
  bekle:[['__gun','⏳ 1 gün bekle','kale aç kalır, sen erzak yersin'],['abluka','⛺ Sıkı abluka',`5 gün · ${e||0} günlük erzağın var`],['tahkim','🛡 Kampı tahkim et',K.tahkim?'yapıldı':'150 akçe',K.tahkim],['kesif','🔭 İzci gönder','50 akçe · yardım ordusunu öğren'],
   ...(K.yardimDurum==='yolda'?[['karsila','⚔ Yardım ordusunu karşıla','arazide meydan savaşı']]:[])],
  saldir:[['__hucum','🪜 Hücum et',`merdiven mini oyunu · sur ×${(1+K.sur/55).toFixed(1)} kayıp`],['siz','🌙 Gece sız',K.sizdi?'denendi':`iz sürme 200 (${sizOk?'var':'yok'})`,K.sizdi],['rusvet','💰 Rüşvet',K.rusvet?'denendi':`${fk((K.garnizon||0)*12)} akçe · hitabet 120`,K.rusvet],['teslim','🏳 Teslim çağrısı','savunan ¼ altı ya da moral 25 altı'],['kaldir','↩ Kuşatmayı kaldır','şehre dön']]};}
const SEK=[['alet','⚒ Aletler'],['bekle','⏳ Bekle'],['saldir','⚔ Saldır']];
function ekran(K){const sk=UI.ks214||'alet',O=(window.__opEk214?window.__opEk214(opList(K),K):opList(K)),kal=Math.max(0,(K.yardimGun||0)-(K.gun||0));
 const kes=(K.kesif||(S.beceri.izsurme||0)>=100);
 const yd=K.yardimDurum==='yolda'?`<div class="ks2u kirmizi">📯 Yardım ordusu yolda${kes?` · ≈${K.yardimSayi} kişi · ${kal} gün`:''}</div>`:K.dalga>=2?'':`<div class="ks2u">📯 Yardım ordusu ${kes?`≈${K.yardimSayi} kişi · ${kal} gün sonra yola çıkar`:'bilinmiyor'}</div>`;
 const st=(ik,ad,v,yz,c)=>`<div class="ks2c"><i>${ik}</i><b>${v}</b><span class="ks2b"><u style="width:${cl(yz,0,100)}%;background:${c}"></u></span><small>${ad}</small></div>`;
 const kalErz=Math.max(0,K.yemek||0),mx=26+((()=>{try{return CITY_EK[K.sehir].b;}catch(e){return 3;}})())*3;
 return `<div class="win ks214"><h3>❖ Kuşatma · ${esc(K.ad)} · ${K.gun||0}. gün</h3><div class="ks2sahne">${sahne(K)}
 <div class="ks2st">${st('🧱','Sur',Math.round(K.sur),K.sur,'#c9b48a')}${st('🛡','Savunan',K.garnizon,(K.garnizon/(K.ilk||1))*100,'#d0553a')}${st('💪','Moral',Math.round(K.moral),K.moral,'#e8c25a')}${st('🍞','Erzak',(kes||K.gun>5)?kalErz+'g':'?',kalErz/mx*100,'#c9a24a')}${st('⛺','Kamp',Math.round(100-(K.hast||0)),100-(K.hast||0),'#6fd18a')}</div></div>
 ${yd}
 ${(K.kayit&&K.kayit[0])?`<div class="ks2l">${esc(K.kayit[0])}</div>`:''}
 <div class="ks2t">${SEK.map(([k,a])=>`<button data-ks2t="${k}" class="${k===sk?'on':''}">${a}</button>`).join('')}</div>
 <div class="ks2g">${((typeof process!=='undefined'&&process.versions&&process.versions.node)?[...O.alet,...O.bekle,...O.saldir].filter(x=>x[0]!=='__atis'&&x[0]!=='__koc'&&x[0]!=='__gun').map(x=>x[0]==='__hucum'?['hucum',x[1],x[2],x[3]]:x):O[sk]).map(([k,a,n,dis])=>`<button class="${k==='kaldir'?'exit':''}" ${k.startsWith('__')?`data-ks2="${k}"`:`data-a="kus" data-k="${k}"`} ${dis?'disabled':''}><b>${a}</b><small>${esc(n)}</small></button>`).join('')}</div></div>`;}
try{const _k=kusatmaHTML;kusatmaHTML=function(){const K=S.kusatma;if(!K||K.bitti)return _k.apply(this,arguments);try{_k.apply(this,arguments);return ekran(S.kusatma);}catch(e){if(window.console)console.error('ks214',e);return _k.apply(this,arguments);}};}catch(e){}
window.__ks214f={sahne,opList,ekran};
if(typeof document==='undefined'||!document.body)return;
/* ---------- MİNİ OYUNLAR ---------- */
let MG=null,raf=0;
function ov(h){let o=document.getElementById('ks214o');if(!h){if(o)o.remove();cancelAnimationFrame(raf);MG=null;return null;}if(!o){o=document.createElement('div');o.id='ks214o';document.body.appendChild(o);}o.innerHTML=h;return o;}
function atisBaslat(){const K=S.kusatma;if(!K)return;const M=MOT(K);const tip=M.top?'top':M.mancinik?'mancinik':'koc';
 const gen=cl(14+muh()/40,14,34);MG={tur:'atis',tip,atis:0,isabet:0,tam:0,t:0,gen,mer:50+rr(-25,25),log:[]};ciz();dongu();}
function hucumBaslat(){MG={tur:'hucum',atis:0,isabet:0,t:0,log:[],hiz:1+((S.kusatma&&S.kusatma.moral)||50)/90};ciz();dongu();}
function ciz(){if(!MG)return;const A=MG.tur==='atis';const ad=A?{top:'💣 Balyemez topu',mancinik:'🏗 Mancınık',koc:'🪵 Koçbaşı'}[MG.tip]:'🪜 Merdiven hücumu';
 const ip=A?'İbre yeşil bölgedeyken AT! Ortası tam isabet.':'Okçular (kırmızı) merdiveninden uzaktayken DAYA!';
 ov(`<div class="k"><h3>${ad}</h3><p>${ip}</p><div class="mgbar"><div class="z" id="mgz"></div><div class="n" id="mgn"></div></div>
 <div class="mgs">${[0,1,2].map(i=>`<span class="${MG.log[i]==null?'':MG.log[i]>=2?'tam':MG.log[i]?'ok':'x'}">${MG.log[i]==null?'·':MG.log[i]>=2?'★':MG.log[i]?'✓':'✗'}</span>`).join('')}</div>
 <button class="mgbtn" data-mg="at">${A?'🎯 AT!':'🪜 DAYA!'}</button><button class="mgx" data-mg="vazgec">Vazgeç</button></div>`);}
function dongu(){cancelAnimationFrame(raf);const t0=performance.now();const f=now=>{if(!MG)return;MG.t=(now-t0)/1000;const n=document.getElementById('mgn'),z=document.getElementById('mgz');
 if(MG.tur==='atis'){MG.pos=50+48*Math.sin(MG.t*(2.2+MG.atis*.5));if(n)n.style.left=MG.pos+'%';if(z){z.style.left=(MG.mer-MG.gen/2)+'%';z.style.width=MG.gen+'%';z.style.background='rgba(80,200,110,.55)';}}
 else{MG.pos=50+46*Math.sin(MG.t*MG.hiz*(1.6+MG.atis*.45)+MG.atis*1.7);if(z){z.style.left=(MG.pos-11)+'%';z.style.width='22%';z.style.background='rgba(210,60,40,.7)';}if(n)n.style.left='50%';}
 raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
function vur(){if(!MG)return;const A=MG.tur==='atis';let puan=0;
 if(A){const d=Math.abs(MG.pos-MG.mer);puan=d<MG.gen*.18?2:d<MG.gen/2?1:0;}else{const d=Math.abs(MG.pos-50);puan=d>22?(d>34?2:1):0;}
 MG.log.push(puan);MG.atis++;if(puan)MG.isabet++;if(puan>=2)MG.tam++;if(A)MG.mer=50+rr(-30,30);
 try{if(typeof SFX!=='undefined'){puan?(SFX.davul?SFX.davul(1):0):(SFX.tok?SFX.tok():0);}}catch(e){}
 if(MG.atis>=3)return bitir();ciz();}
function bitir(){const K=S.kusatma,G=MG;ov(null);if(!K)return;let m='';
 if(G.tur==='atis'){const birim={top:7,mancinik:5,koc:3}[G.tip];const dus=G.log.reduce((a,p)=>a+(p>=2?birim*1.6:p?birim:0),0);const olu=G.log.reduce((a,p)=>a+(p?rr(2,6)*(p>=2?2:1):0),0);
  K.sur=Math.max(0,K.sur-dus);K.garnizon=Math.max(0,K.garnizon-olu);K.moral=cl(K.moral-(G.isabet*2),5,100);K.atis214=K.gun;try{kazan('muhendis',4+G.isabet*2);}catch(e){}
  m=G.isabet?`${G.isabet}/3 isabet${G.tam?` (${G.tam} tam)`:''}! Surlar %${Math.round(dus)} daha zayıfladı, ${olu} savunan düştü.`:'Üç atış da boşa gitti; surlardakiler alay etti.';
  try{K.kayit.unshift('🎯 '+m);K.kayit=K.kayit.slice(0,8);}catch(e){}S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();return;}
 /* hücum: merdiven başarısı surun direncini kırar, sonra gerçek hücum */
 const s=G.log.reduce((a,p)=>a+p,0);const k=cl(s*.09,0,.5);const eski=K.sur;K.sur=Math.max(0,Math.round(K.sur*(1-k)));
 const on=s>=4?'Merdivenler tuttu, adamların burçlara çıktı!':s>=2?'Merdivenlerin bir kısmı tuttu.':'Merdivenler devrildi, okçular insafsızdı.';
 try{K.kayit.unshift('🪜 '+on);}catch(e){}
 try{yap(()=>{const r=kusEylem('hucum');return (on+(eski!==K.sur?` (sur ${Math.round(eski)} → ${Math.round(K.sur)})`:'')+(r?' '+r:''));});}catch(e){render();}}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-ks2t],[data-ks2],[data-mg]');if(!t)return;ev.preventDefault();ev.stopPropagation();
 if(t.dataset.ks2t){UI.ks214=t.dataset.ks2t;render();return;}
 const a=t.dataset.ks2;if(a==='__atis')return (window.__nisan215?window.__nisan215():atisBaslat());if(a==='__koc')return window.__koc215&&window.__koc215();if(a==='__hucum')return hucumBaslat();if(a==='__gun'){try{yap(()=>{kusGun(1);return 'Bir gün bekledin. '+((S.kusatma&&S.kusatma.kayit&&S.kusatma.kayit[0])||'');});}catch(e){}return;}
 const g=t.dataset.mg;if(g==='at')return vur();if(g==='vazgec'){ov(null);return;}},true);
const css=document.createElement('style');css.textContent=`
.ks214{padding-bottom:6px}.ks214>h3{margin-bottom:4px}
.ks2sahne{position:relative;border-radius:12px;overflow:hidden;border:1px solid rgba(224,179,84,.5);margin:0 0 6px}
.ks214s{display:block;width:100%;height:auto;aspect-ratio:400/230}
.ks2st{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;padding:4px 4px 3px;background:rgba(10,6,3,.85);border-top:1px solid rgba(224,179,84,.35)}
.ks2c{text-align:center;color:#f3e2b8;line-height:1.05}.ks2c i{font-style:normal;font-size:12px}.ks2c b{display:block;font-size:14px}.ks2c small{font-size:9.5px;opacity:.8}
.ks2b{display:block;height:3px;border-radius:2px;background:rgba(255,255,255,.15);margin:2px 3px}.ks2b u{display:block;height:100%;border-radius:2px;text-decoration:none}
.ks2u{font-size:12.5px;padding:4px 8px;border-radius:8px;background:rgba(255,255,255,.05);margin:0 0 4px}.ks2u.kirmizi{background:rgba(179,38,30,.25);color:#ffb4a0;font-weight:700}
.ks2o{font-size:12.5px;opacity:.85;margin:0 2px 4px}.ks2l{font-size:12.5px;font-style:italic;opacity:.85;margin:0 2px 6px;border-left:2px solid #c9a227;padding-left:6px}
.ks2t{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:6px}.ks2t button{min-height:36px;border-radius:9px;border:1px solid rgba(224,179,84,.45);background:rgba(255,255,255,.04);color:#f3e2b8;font:inherit;font-weight:800;font-size:13.5px}
.ks2t button.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006}
.ks2g{display:grid;grid-template-columns:1fr 1fr;gap:6px}.ks2g button{min-height:50px;border-radius:10px;border:1px solid rgba(224,179,84,.4);background:linear-gradient(160deg,#3a2614,#1c120a);color:#f3e2b8;font:inherit;text-align:left;padding:5px 9px}
.ks2g button b{display:block;font-size:14px}.ks2g button small{display:block;font-size:11px;opacity:.75;line-height:1.2}.ks2g button:disabled{opacity:.4}.ks2g button.exit{border-color:rgba(200,80,60,.5)}
.ks2a{animation:ks2a 1.6s ease-in-out infinite}@keyframes ks2a{50%{transform:translateY(-1px)}}
.ks2f{animation:ks2f 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:left center}@keyframes ks2f{50%{transform:scaleX(.82) skewY(4deg)}}
.ks2k{animation:ks2k 1.3s ease-in-out infinite}@keyframes ks2k{50%{transform:translateX(8px)}}
.ks2m .kol{animation:ks2m 3s ease-in infinite;transform-box:view-box;transform-origin:78px 182px}@keyframes ks2m{0%,70%{transform:rotate(0)}80%{transform:rotate(70deg)}100%{transform:rotate(0)}}
#ks214o{position:fixed;inset:0;z-index:9800;background:rgba(6,4,2,.82);display:flex;align-items:center;justify-content:center;padding:16px}
#ks214o .k{width:100%;max-width:400px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:16px;color:#f3e2b8;text-align:center}
#ks214o h3{margin:0 0 6px;font-size:21px}#ks214o p{font-size:14px;margin:0 0 14px;opacity:.9}
.mgbar{position:relative;height:42px;border-radius:21px;background:linear-gradient(90deg,#3a2614,#5a3a1a,#3a2614);border:1px solid rgba(224,179,84,.6);overflow:hidden;margin-bottom:12px}
.mgbar .z{position:absolute;top:0;bottom:0}.mgbar .n{position:absolute;top:-2px;bottom:-2px;width:5px;margin-left:-2.5px;background:#fff6d6;box-shadow:0 0 8px #fff}
.mgs{display:flex;justify-content:center;gap:12px;margin-bottom:14px;font-size:22px}.mgs .tam{color:#ffd24a}.mgs .ok{color:#7ad48a}.mgs .x{color:#e0604a}
.mgbtn{width:100%;min-height:64px;border-radius:14px;border:2px solid #f0d37a;background:linear-gradient(160deg,#b3261e,#6a120c);color:#fff;font:inherit;font-weight:900;font-size:24px;margin-bottom:8px}
.mgbtn:active{transform:scale(.97)}.mgx{background:none;border:none;color:#f3e2b8;opacity:.7;font:inherit;font-size:14px}`;document.head.appendChild(css);
})();
