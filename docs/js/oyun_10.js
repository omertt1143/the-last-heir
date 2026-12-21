/* ================= ADIM 101: CAMİ/KİLİSE/HAMAM ETKİNLİKLERİ · AİLE · GÖREV · ZAFER SAHNESİ ================= */
(function(){
if(typeof window==='undefined'||!window.__as9||!window.__as9.B||window.__as9.M)return;const X=window.__as9;X.M=1;
const {A9}=X;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const esc2=s=>esc(String(s));
const SAH=X.SAH;
const D=`<defs><linearGradient id="m1a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a4a52"/><stop offset="1" stop-color="#0e2228"/></linearGradient><linearGradient id="m1b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2810"/><stop offset="1" stop-color="#140c04"/></linearGradient><linearGradient id="m1c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd890"/><stop offset=".6" stop-color="#e8885a"/><stop offset="1" stop-color="#5a2a4a"/></linearGradient><linearGradient id="m1d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2226"/><stop offset="1" stop-color="#5a2418"/></linearGradient><linearGradient id="m1r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d0" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></linearGradient><radialGradient id="m1g"><stop offset="0" stop-color="#ffd890" stop-opacity=".95"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient><radialGradient id="m1s"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
const SL=(x,y,s,col,kadin)=>`<g transform="translate(${x} ${y}) scale(${s})">${kadin?`<path d="M-7 0 Q-6 -20 -3 -26 L3 -26 Q6 -20 7 0Z" fill="${col}"/><circle cx="0" cy="-30" r="4.6" fill="${col}"/>`:`<path d="M-7 0 Q-7 -18 -4 -25 L4 -25 Q7 -18 7 0Z" fill="${col}"/><circle cx="0" cy="-29.5" r="4.4" fill="${col}"/><ellipse cx="0" cy="-34" rx="5.4" ry="3.2" fill="${col}"/>`}</g>`;
const WISP=(x,d)=>`<path class="m1st" style="animation-delay:${d}s" d="M${x} 150 q-8 -16 0 -30 q8 -14 0 -30 q-6 -12 0 -24" stroke="#e8f2f0" fill="none" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
SAH.hamam=()=>`<svg viewBox="0 0 360 180" class="as9sv">${D}<rect width="360" height="180" fill="url(#m1a)"/><path d="M14 180 V76 Q180 -44 346 76 V180Z" fill="#18343c"/><path d="M60 180 V90 Q180 8 300 90 V180Z" fill="#1e424a" opacity=".7"/>
 ${[110,150,180,210,250].map((x,i)=>`<circle cx="${x}" cy="${40+(i%2)*10+Math.abs(i-2)*12}" r="3.2" fill="#fff6d0"/><polygon class="m1ray" style="animation-delay:${i*.5}s" points="${x-3},${43+(i%2)*10+Math.abs(i-2)*12} ${x+3},${43+(i%2)*10+Math.abs(i-2)*12} ${x+34-i*17},170 ${x-30-i*17+34},170" fill="url(#m1r)"/>`).join('')}
 <ellipse cx="180" cy="158" rx="130" ry="16" fill="#cdd8d4"/><ellipse cx="180" cy="154" rx="104" ry="12" fill="#e6efec"/>${SL(130,152,.9,'#e8e0d0',false)}${SL(226,152,.9,'#e8e0d0',true)}
 ${[70,120,170,220,270,310].map((x,i)=>WISP(x,i*.7)).join('')}<g class="m1dr"><circle cx="318" cy="96" r="2" fill="#bfe8ff"/></g><path d="M308 100 q10 6 20 0 v14 h-20Z" fill="#8ab4b8"/></svg>`;
SAH.cami=(kilise)=>`<svg viewBox="0 0 360 180" class="as9sv">${D}<rect width="360" height="180" fill="url(#m1b)"/>
 ${[40,110,250,320].map(x=>`<rect x="${x-7}" y="30" width="14" height="150" fill="#5a4426"/><rect x="${x-9}" y="30" width="18" height="6" fill="#8a6a36"/>`).join('')}
 <path d="M130 180 V60 Q180 0 230 60 V180Z" fill="#241608"/>${kilise?`<circle cx="180" cy="62" r="22" fill="#3a1a4a"/>${[0,1,2,3,4,5].map(i=>`<path d="M180 62 L${180+22*Math.cos(i*1.047)} ${62+22*Math.sin(i*1.047)} A22 22 0 0 1 ${180+22*Math.cos((i+1)*1.047)} ${62+22*Math.sin((i+1)*1.047)}Z" fill="${['#e8503a','#e8c25a','#3a7ae8','#5ac86a','#c85ae8','#ff8a3a'][i]}" opacity=".85"/>`).join('')}`:`<path d="M150 180 V70 Q180 24 210 70 V180Z" fill="#ffcf7a" opacity=".5"/>`}
 <polygon class="m1ray" points="170,40 190,40 250,176 110,176" fill="url(#m1r)"/><polygon class="m1ray" style="animation-delay:1.3s" points="176,40 184,40 214,176 146,176" fill="url(#m1r)"/>
 ${[70,180,290].map((x,i)=>`<g class="m1sw" style="transform-origin:${x}px 0;animation-delay:${-i*1.1}s"><path d="M${x} 0 V44" stroke="#c9a24a"/><circle cx="${x}" cy="52" r="7" fill="#c9a24a"/><ellipse class="as9fl" cx="${x}" cy="52" rx="18" ry="16" fill="url(#m1g)"/></g>`).join('')}
 <rect y="150" width="360" height="30" fill="#4a1a1a"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*46+4} 150 L${i*46+42} 150 L${i*46+50} 180 L${i*46-4} 180Z" fill="${i%2?'#6a2a2a':'#8a3a30'}" opacity=".7"/>`).join('')}
 ${[100,140,180,220,260].map((x,i)=>`<g class="m1bw" style="animation-delay:${-i*.5}s;transform-box:fill-box;transform-origin:bottom">${SL(x,160,.9,'#0a0604',i===2)}</g>`).join('')}</svg>`;
SAH.kilise=()=>SAH.cami(true);
SAH.satranc=()=>`<svg viewBox="0 0 360 180" class="as9sv">${D}<rect width="360" height="180" fill="url(#m1b)"/><ellipse class="as9fl" cx="296" cy="60" rx="60" ry="50" fill="url(#m1g)" opacity=".5"/><rect x="286" y="82" width="8" height="30" fill="#efe6d2"/><path class="as9fl" d="M290 66 q-4 8 0 14 q4 -6 0 -14Z" fill="#ffb02a"/>
 <path d="M70 150 L110 70 H250 L290 150Z" fill="#5a3a18"/>${Array.from({length:32},(_,i)=>{const r=Math.floor(i/4),c=(i%4)*2+(r%2);const y=70+r*10,w=140+r*(40/8)*2,x0=110-r*5;const cw=w/8;return `<rect x="${x0+c*cw}" y="${y}" width="${cw}" height="10" fill="#e8d4a0"/>`;}).join('')}
 ${[[150,88,'#1a1008'],[190,88,'#1a1008'],[170,104,'#efe6d2'],[210,104,'#efe6d2'],[130,120,'#efe6d2']].map(([x,y,c])=>`<g><ellipse cx="${x}" cy="${y+2}" rx="5" ry="2" fill="#0006"/><path d="M${x-4} ${y} Q${x-4} ${y-8} ${x} ${y-12} Q${x+4} ${y-8} ${x+4} ${y}Z" fill="${c}" stroke="#0008" stroke-width=".4"/></g>`).join('')}
 <g class="m1mv"><ellipse cx="170" cy="130" rx="5" ry="2" fill="#0006"/><path d="M166 128 Q166 120 170 116 Q174 120 174 128Z" fill="#1a1008"/></g>${SL(60,170,1.4,'#0a0604',false)}${SL(310,170,1.4,'#0a0604',true)}</svg>`;
SAH.fal=()=>`<svg viewBox="0 0 360 180" class="as9sv">${D}<rect width="360" height="180" fill="#150a28"/>${Array.from({length:22},(_,i)=>`<circle class="as9tw" cx="${(i*53+17)%350}" cy="${(i*31+9)%160}" r="${i%4?.8:1.5}" fill="#e8c2ff" style="animation-delay:${(i%6)*.5}s"/>`).join('')}
 <ellipse cx="180" cy="150" rx="84" ry="12" fill="#3a2a5a"/><path d="M130 100 H230 Q226 148 180 150 Q134 148 130 100Z" fill="#efe6d2"/><ellipse cx="180" cy="100" rx="50" ry="8" fill="#5a2a14"/><path d="M230 112 q22 -2 22 14 q0 14 -20 12" fill="none" stroke="#efe6d2" stroke-width="5"/>
 <g class="m1sp" style="transform-origin:180px 100px"><circle cx="150" cy="100" r="2" fill="#e8c25a"/><circle cx="210" cy="100" r="2" fill="#e8c25a"/><circle cx="180" cy="96" r="2" fill="#e8c25a"/></g>${[155,180,205].map((x,i)=>`<path class="m1st" style="animation-delay:${i*.8}s" d="M${x} 96 q-8 -14 0 -26 q8 -12 0 -24" stroke="#d8c8ff" fill="none" stroke-width="2.4" opacity=".5"/>`).join('')}
 <g class="m1nz" transform="translate(70 70)"><circle r="16" fill="#1f4ab8"/><circle r="11" fill="#fff"/><circle r="6.5" fill="#6ab4e8"/><circle r="3" fill="#0a1a3a"/></g></svg>`;
SAH.zafer=()=>`<svg viewBox="0 0 360 180" class="as9sv">${D}<rect width="360" height="180" fill="url(#m1c)"/><g class="m1rot" style="transform-origin:180px 130px">${Array.from({length:14},(_,i)=>`<polygon points="180,130 ${180+300*Math.cos(i*.449)},${130+300*Math.sin(i*.449)} ${180+300*Math.cos(i*.449+.13)},${130+300*Math.sin(i*.449+.13)}" fill="#fff6d0" opacity=".16"/>`).join('')}</g><circle cx="180" cy="130" r="26" fill="#fff6d0" opacity=".9"/>
 <path d="M0 150 L50 112 L90 140 L140 100 L200 142 L250 108 L310 140 L360 118 V180 H0Z" fill="#3a2038"/><rect y="150" width="360" height="30" fill="#1a0c18"/>
 <path d="M180 150 V50" stroke="#3a2414" stroke-width="2.4"/><g class="m1wv" style="transform-origin:180px 56px"><path d="M180 52 Q210 44 240 54 Q214 62 240 72 Q210 64 180 72Z" fill="#b3261e" stroke="#e8c25a" stroke-width=".8"/><circle cx="206" cy="62" r="5" fill="#e8c25a"/></g>
 ${[60,92,124,236,268,300].map((x,i)=>`<g class="m1up" style="animation-delay:${i*.2}s">${SL(x,158,1.2,'#0a0408',false)}<path d="M${x+6} 152 L${x+10} 112" stroke="#0a0408" stroke-width="1.4"/></g>`).join('')}
 ${Array.from({length:18},(_,i)=>`<path class="m1fl" style="animation-delay:${(i%9)*.45}s;animation-duration:${4+(i%4)}s" transform="translate(${(i*47+11)%350} -10)" d="M0 0 q4 2 0 6 q-4 -2 0 -6Z" fill="${['#e8c25a','#ff6a8a','#fff6d0','#7ae8a0'][i%4]}"/>`).join('')}</svg>`;
SAH.yenilgi=()=>`<svg viewBox="0 0 360 180" class="as9sv">${D}<rect width="360" height="180" fill="url(#m1d)"/><ellipse class="as9fl" cx="90" cy="150" rx="70" ry="30" fill="url(#m1g)" opacity=".6"/><ellipse class="as9fl" cx="280" cy="150" rx="60" ry="26" fill="url(#m1g)" opacity=".5" style="animation-delay:-.5s"/>
 <path d="M0 150 L60 128 L120 146 L190 122 L250 146 L320 126 L360 140 V180 H0Z" fill="#150a0c"/><rect y="156" width="360" height="24" fill="#0c0508"/>
 <path d="M160 160 L230 138" stroke="#3a2414" stroke-width="2.4"/><path d="M200 150 Q220 144 236 152 Q220 158 236 164 Q216 158 200 162Z" fill="#7a1a18" opacity=".9"/>
 ${[0,1,2].map(i=>`<path class="m1cr" style="animation-delay:${-i*2.2}s" transform="translate(${40+i*60} ${40+i*14})" d="M0 0 q6 -6 12 0 q6 -6 12 0 q-6 3 -12 2 q-6 1 -12 -2Z" fill="#050204"/>`).join('')}
 ${Array.from({length:16},(_,i)=>`<circle class="m1em" style="animation-delay:${(i%8)*.5}s;animation-duration:${3+(i%4)}s" cx="${(i*41+20)%340+10}" cy="170" r="1.4" fill="#ff8a3a"/>`).join('')}
 ${[120,150].map(x=>SL(x,168,1,'#0a0406',false)).join('')}</svg>`;
if(typeof document!=='undefined'&&document.createElement&&document.head&&document.head.appendChild){const st=document.createElement('style');st.textContent=`.m1ray{animation:m1ray 5s ease-in-out infinite}@keyframes m1ray{0%,100%{opacity:.25}50%{opacity:.9}}
.m1st{animation:m1st 4s ease-in-out infinite}@keyframes m1st{0%{opacity:0;transform:translateY(16px)}40%{opacity:.6}100%{opacity:0;transform:translateY(-30px)}}
.m1dr{animation:m1dr 1.8s ease-in infinite}@keyframes m1dr{0%{transform:translateY(0);opacity:1}100%{transform:translateY(40px);opacity:0}}
.m1sw{animation:as9sw 4s ease-in-out infinite}.m1bw{animation:m1bw 6s ease-in-out infinite}@keyframes m1bw{0%,60%,100%{transform:rotate(0)}70%,85%{transform:rotate(26deg)}}
.m1mv{animation:m1mv 3s ease-in-out infinite alternate}@keyframes m1mv{from{transform:translate(0,0)}to{transform:translate(40px,-34px)}}
.m1sp{animation:m1sp 6s linear infinite}@keyframes m1sp{to{transform:rotate(360deg)}}.m1nz{animation:as9pl 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.m1rot{animation:m1sp 40s linear infinite}.m1wv{animation:m1wv 2s ease-in-out infinite}@keyframes m1wv{0%,100%{transform:skewY(0) scaleX(1)}50%{transform:skewY(-6deg) scaleX(.92)}}
.m1up{animation:m1up 1.4s ease-in-out infinite;transform-box:fill-box}@keyframes m1up{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
.m1fl{animation:m1fl 5s linear infinite;opacity:0}@keyframes m1fl{0%{opacity:0;margin-top:0}10%{opacity:1}100%{opacity:.9;transform:translateY(190px) rotate(240deg)}}
.m1cr{animation:m1cr 9s linear infinite}@keyframes m1cr{from{transform:translateX(-30px)}to{transform:translateX(420px)}}
.m1em{animation:m1em 4s ease-out infinite;opacity:0}@keyframes m1em{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(-110px) translateX(14px)}}`;document.head.appendChild(st);}
/* ---------- genel seçimli olay penceresi ---------- */
X.gen=function(b,m,sahne,o){S.aw={tip:'gen',b,m,sahne,o};};
X.genHTML=function(){const aw=S.aw;const sc=`<div class="as9s">${(SAH[aw.sahne]||SAH.cami)()}</div>`;
 return `<div class="win"><h3>${esc2(aw.b)}</h3>${sc}<div class="tx"><p>${esc2(aw.m)}</p></div><div class="chips">${aw.o.map((o,i)=>`<button class="chip" data-a="as9" data-k="gen" data-i="${i}">${esc2(o.t)}${o.sub?`<small>${esc2(o.sub)}</small>`:''}</button>`).join('')}</div></div>`;};
X.genSec=function(i){const aw=S.aw;if(!aw||aw.tip!=='gen')return;const o=aw.o[i];if(!o)return;
 const cost=o.cost||(o.ok&&o.ok.para<0?-o.ok.para:0);if(cost&&S.para<cost){toast(`${cost} akçe gerek`);return;}
 const ok=o.p==null?true:Math.random()<o.p;const e=(ok?o.ok:o.ko)||{};const c={c:S.sehir};const m=X.ap(e,c);const txt=(ok?o.mo:o.mk)||'';
 S.aw={tip:'sonuc',sahne:o.sahne||aw.sahne,m:txt+(m.length?'\n'+m.join(' · '):''),ba:'Devam'};kaydet();render();window.scrollTo(0,0);};
const RND=a=>a[Math.floor(Math.random()*a.length)];
const GOZ=()=>{const c=S.sehir,E=CITY_EK[c];return{c,E,lord:E.lord};};
/* ---------- etkinlik havuzları ---------- */
function soylenti(){const {lord,c}=GOZ();const L=[
 {m:`Cemaat fısıldaşıyor: "${lord} önümüzdeki ay vergileri artıracakmış."`,o:[{t:'📝 Not al',sub:'siyaset +4',ok:{sk:['siyaset',4]},mo:'Duyduklarını aklına yazdın.'},{t:`📨 ${lord}’a ilet`,sub:'başarı ≈%70',p:.7,ok:{lord:10,it:10},ko:{lord:-5},mo:'Lord haberi sevdi; seni sadık buldu.',mk:'Lord haberi getirenden hoşlanmadı.'},{t:'📣 Halka yay',sub:'başarı ≈%50',p:.5,ok:{it:8},ko:{it:-10},mo:'Halk seni "gerçeği söyleyen" olarak andı.',mk:'Söylentiyi yaymakla suçlandın.'}]},
 {m:`Bir tüccar yanına sokuldu: "Pazara gelen kervanın yolda soyulacağını duydum."`,o:[{t:'💰 Haberi sat',sub:'başarı ≈%55',p:.55,ok:{para:150},ko:{it:-8},mo:'Başka bir tüccar haber için 150 akçe verdi.',mk:'Haber yalan çıktı; adın zedelendi.'},{t:'🛡 Kervanı uyar',sub:'itibar',ok:{it:12,sk:['siyaset',3]},mo:'Tüccarlar sana minnettar.'},{t:'🤷 İlgilenme',ok:{},mo:'Duymamış gibi yaptın.'}]},
 {m:`Avluda biri: "Şehre yabancı bir ordu yaklaşıyormuş" dedi; cemaat huzursuz.`,o:[{t:'🔭 Surları kontrol et',sub:'bilgi +3',ok:{sk:['bilgi',3]},mo:'Surlarda hazırlık yoktu; not aldın.'},{t:'🛡 Askerleri uyar',sub:'moral +5',ok:{mor:5},mo:'Askerlerin tetikte.'},{t:'😌 Boş laf',ok:{},mo:'Laf kalabalığını duymazdan geldin.'}]}];return RND(L);}
const RIDDLES=[{q:'Ne kadar çok alırsan o kadar çok bırakırsın. Nedir?',a:['Adım','Para','Zaman'],d:0},{q:'Gece gelir, gündüz gider; kimse tutamaz. Nedir?',a:['Rüzgâr','Karanlık','Rüya'],d:1},{q:'Ağzı var dili yok, ama herkese seslenir. Nedir?',a:['Çan','Kuyu','Kapı'],d:0},{q:'Verdikçe çoğalan, tuttukça azalan şey nedir?',a:['Su','Sır','Sevgi'],d:2},{q:'Ayakları yok, ama dünyayı dolaşır. Nedir?',a:['Haber','Gemi','Bulut'],d:0}];
function dervis(){const r=RND(RIDDLES);const o=r.a.map((t,i)=>i===r.d?{t,sub:'',ok:{sk:['bilgi',8],it:12},mo:'"Doğru bildin evlat," dedi, gözleri parladı. Sana bir dua okudu.'}:{t,ok:{sk:['bilgi',1]},mo:'Gülümsedi: "Yanlış, ama aramaya devam et." Yine de bir şeyler öğrendin.'});
 return {b:'🌀 Derviş bilmecesi',m:`Avluda sakalı beyaz bir ${['osm','saf','kir'].includes(SEHIR_KULTUR(S.sehir))?'derviş':'keşiş'} seni durdurdu: "${r.q}"`,o};}
function hamamSohbet(){const {lord}=GOZ();const L=[
 {m:`Göbek taşında iki adamın fısıltısı kulağına çalındı: "${lord}’ın kâhyası hazineden zimmetine geçiriyormuş."`,o:[{t:`📨 ${lord}’a ihbar et`,sub:'başarı ≈%60',p:.6,ok:{lord:15,it:20},ko:{it:-10},mo:'Kâhya yakalandı; lord sana teşekkür etti.',mk:'Kâhya kanıtları yok etti; seni iftiracı sandılar.'},{t:'💰 Kâhyayı şantajla',sub:'başarı ≈%50',p:.5,ok:{para:300},ko:{lord:-10,it:-15},mo:'Kâhya sustu ve 300 akçe uzattı.',mk:'Kâhya seni ele verdi; adın karardı.'},{t:'🤫 Duymamış ol',ok:{},mo:'Buharın içinde sessizce yıkanmaya devam ettin.'}]},
 {m:`Bir tellak, çarşıda kumaşa hile karıştıran bir tüccardan söz ediyor.`,o:[{t:'🧐 Tüccarı ifşa et',p:.6,ok:{it:15,sk:['ticaret',4]},ko:{it:-5},mo:'Hileyi ortaya çıkardın; esnaf seni överek konuştu.',mk:'Tüccar seni tehdit etti.'},{t:'🤝 Tüccarla ortak ol',sub:'150 akçe',p:.55,ok:{para:-150,stok:['kumas',4]},ko:{para:-150},mo:'Hileli değil, gerçek kumaşlardan ortak oldun.',mk:'Tüccar parayı alıp ortadan kayboldu.'}]},
 {m:`Mermer taşta uzanmış bir lonca ustası, "yarın sarayda büyük ziyafet var; lord şehir dışında olacak" diyor.`,o:[{t:'🕵 Fırsattan yararlan',sub:'siyaset',p:.5,ok:{para:200,sk:['siyaset',4]},ko:{lord:-10},mo:'Ziyafette tanıştığın biri sana kapı açtı.',mk:'Muhafızlar seni uyardı: yersiz bir merak.'},{t:'😌 Yıkanmaya bak',ok:{can:5},mo:'Rahatladın.'}]}];return RND(L);}
function pazarlik(){return {m:'Hamamın çıkışında kapıdan bir tüccar sokuldu: "Çok ucuz kumaşım var, sadece sana."',o:[{t:'💰 Satın al · 200 akçe',p:.65,ok:{para:-200,stok:['kumas',5]},ko:{para:-200},mo:'Kumaşlar gerçekmiş, iyi fiyat!',mk:'Çuvalda eski bez vardı; dolandırıldın.'},{t:'🗣 Pazarlık et · 150 akçe',sub:'hitabet işe yarar',p:Math.min(.85,.5+S.beceri.hitabet/500),ok:{para:-150,stok:['kumas',5],sk:['hitabet',3]},ko:{para:-150},mo:'Pazarlıkta hakkını aldın; üstelik mal kaliteli.',mk:'Satıcı seni oyaladı, kumaşlar çürükmüş.'},{t:'🙅 Reddet',ok:{},mo:'Tüccar omuz silkip gitti.'}]};}
function satranc(){const mk=st=>({t:`♟ ${st} akçe bahse gir`,sub:`kazanma ≈%${Math.round(cl(.3+S.beceri.bilgi/500+S.beceri.taktik/700-st/2000,.15,.7)*100)}`,p:cl(.3+S.beceri.bilgi/500+S.beceri.taktik/700-st/2000,.15,.7),ok:{para:st,it:6,sk:['taktik',2]},ko:{para:-st},cost:st,mo:`Rakibin şahı köşeye sıkıştı! ${st} akçe senin.`,mk:'Bir hamleyi gözden kaçırdın; şah mat oldu.'});
 return {b:'♟ Satranç bahsi',m:'Köşede iki adam satranç oynuyor; biri seni oyuna davet etti: "Bir el bahse girer misin, yabancı?"',sahne:'satranc',o:[mk(50),mk(150),mk(400),{t:'🙅 İstemem',ok:{},mo:'Oyunu uzaktan izledin.'}]};}
function falGoster(){const A=A9();let l=[];
 if(A.av)l.push(`"Peşinde birinin gölgesi var; gözleri ${A.av.lord} gibi kızgın."`);
 if(Object.values(A.sv).some(s=>s.hamile))l.push('"Bir bebek göğe yazılmış; ama babası gizli kalacak."');
 if(A.hr.length>=2)l.push('"Bir evde iki yıldız çarpışıyor; kıskançlık gölgesi büyüyor."');
 if(Object.values(A.sv).some(s=>s.tanis&&s.gonul>=30))l.push('"Yasak bir kapı aralanmış; dikkat et, o kapının ardında meşale var."');
 const gen=[{t:'"Uzak bir şehirden bir mektup gelecek; içinde altın var."',e:{para:50}},{t:'"Yakında kalabalık bir meydanda adın anılacak."',e:{it:10}},{t:'"Önünde bir yol, arkanda bir gölge. İkisi de seni güçlendirecek."',e:{sk:['izsurme',3]}},{t:'"Yağmurdan sonra güneş, güneşten sonra altın..."',e:{para:30,it:4}}];
 const g=RND(gen);const e=g.e;const msg=(l.length?RND(l):g.t);return {m:`Falcı kadın fincanı çevirdi, telveye uzun uzun baktı. ${msg}`,e};}
/* ---------- mekan kancaları ---------- */
const _mh=mekanHTML;mekanHTML=function(tur){let h=_mh.apply(this,arguments);try{const kul=SEHIR_KULTUR(S.sehir),dis=S.aktif?'disabled':'',kilise=!['osm','saf','kir'].includes(kul);
 const ch=(k,ust,alt,ok)=>`<button class="chip" data-a="mekanSec" data-k="${k}" ${ok&&!S.aktif?'':'disabled'}>${ust}<small>${alt}</small></button>`;let ek='',sc='';
 if(tur==='ibadet'){sc=`<div class="as9s">${SAH[kilise?'kilise':'cami']()}</div>`;
  ek+=ch('x_sadaka','🍲 Sadaka dağıt · 80 akçe',mekanHafta('sadaka')?'Bu hafta zaten dağıttın.':'İtibar ve halkın sevgisi. Haftada bir.',!mekanHafta('sadaka')&&S.para>=80);
  ek+=ch('x_ilim',kilise?'📚 Manastır kütüphanesi · 20 akçe':'📚 Medrese ilim halkası · 20 akçe','Bilgi +6, hitabet +2. Günde bir.',S.mekanGun?.[S.sehir+'ilim']!==S.gun&&S.para>=20);
  ek+=ch('x_soylenti','👂 Cemaatten söylenti dinle','Bir haber duyarsın; ne yapacağın sana kalmış. Günde bir.',S.mekanGun?.[S.sehir+'soy']!==S.gun);
  ek+=ch('x_tovbe',kilise?'🕯 Günah çıkar · 30 akçe':'🤲 Tövbe et, dilek dile · 30 akçe','Vicdanın hafifler; entrika gerginliği ve yakalanma riski düşer. Haftada bir.',!mekanHafta('tovbe')&&S.para>=30);
  ek+=ch('x_dervis',kilise?'🧙 Keşişle karşılaş':'🌀 Dervişle karşılaş','Bir bilmece sorabilir. Haftada bir.',!mekanHafta('dervis'));}
 else if(tur==='hamam'){sc=`<div class="as9s">${SAH.hamam()}</div>`;
  ek+=ch('x_hsohbet','🗣 Göbek taşında sohbet','Duyduğun bir şey işine yarayabilir. Günde bir.',S.mekanGun?.[S.sehir+'hs']!==S.gun);
  ek+=ch('x_masaj','💆 Masaj ve bakım · 40 akçe','Can +10, hitabet +2, görünüş +4 (3 gün). Günde bir.',S.mekanGun?.[S.sehir+'ms']!==S.gun&&S.para>=40);
  ek+=ch('x_pazarlik','🤝 Çıkışta tüccar','Bir tüccar ucuz kumaş sunuyor. Haftada bir.',!mekanHafta('pazarlik'));
  const A=A9();const sv=Object.values(A.sv).find(s=>s.c===S.sehir&&s.tanis&&s.gonul>=30);if(sv)ek+=ch('x_hsev',`💞 ${esc(sv.ad)} ile gizli görüşme · 60 akçe`,'Hamam arka kapısı; yakalanma riski düşük. Günde bir.',S.mekanGun?.[S.sehir+'hsv']!==S.gun&&S.para>=60);
  ek+=ch('x_fal','🔮 Kahve falı · 20 akçe','Geleceğin hakkında bir ipucu. Günde bir.',S.mekanGun?.[S.sehir+'fal']!==S.gun&&S.para>=20);}
 else{ek+=ch('x_satranc','♟ Satranç/tavla bahsi','Parayla oyna; bilgi ve taktik işine yarar.',true);ek+=ch('x_fal','🔮 Kahve falı · 20 akçe','Geleceğin hakkında bir ipucu. Günde bir.',S.mekanGun?.[S.sehir+'fal']!==S.gun&&S.para>=20);}
 if(ek)h=h.replace(/<\/div>$/,ek+'</div>');}catch(e){}return h;};
const _ms=mekanSec;mekanSec=function(k){if(typeof k!=='string'||k.slice(0,2)!=='x_')return _ms.apply(this,arguments);
 const c=S.sehir;S.mekanGun=S.mekanGun||{};const gun=(a,b)=>{if(S.mekanGun[c+a]===S.gun)return false;S.mekanGun[c+a]=S.gun;return true;};
 if(k==='x_sadaka'){if(mekanHafta('sadaka')||S.para<80)return null;S.para-=80;mekanIsle('sadaka');itibarEkle(Math.max(2,Math.round(14/namBolen())));S.lordIliski[c]=cl((S.lordIliski[c]||0)+3,0,100);return '🍲 Fakirlere pilav ve ekmek dağıttın; halk adını hayırla anıyor.';}
 if(k==='x_ilim'){if(!gun('ilim')||S.para<20)return null;S.para-=20;kazan('bilgi',6);kazan('hitabet',2);return '📚 Bir bilginle uzun uzun sohbet ettin; öğrendiklerin dilinde ve aklında.';}
 if(k==='x_soylenti'){if(!gun('soy'))return null;const s=soylenti();X.gen('👂 Söylenti',s.m,'cami',s.o);return undefined;}
 if(k==='x_tovbe'){if(mekanHafta('tovbe')||S.para<30)return null;S.para-=30;mekanIsle('tovbe');const A=A9();const gizli=Object.values(A.sv).some(s=>s.tanis&&s.gonul>0)||A.hr.length>1;A.ent.ic=cl(A.ent.ic-10,0,100);Object.values(A.sv).forEach(s=>s.risk=cl(s.risk-10,0,100));S.can=cl((S.can??100)+5,5,100);
  return gizli?'🕯 Gizli sevdalarını ve vicdanını ağır ağır döktün; hafifledin. (entrika gerginliği −10, yakalanma riski −10, can +5)':'🕯 Gönlünü arındırdın; içini bir huzur kapladı. (can +5)';}
 if(k==='x_dervis'){if(mekanHafta('dervis'))return null;mekanIsle('dervis');const d=dervis();X.gen(d.b,d.m,'cami',d.o);return undefined;}
 if(k==='x_hsohbet'){if(!gun('hs'))return null;const s=hamamSohbet();X.gen('🗣 Hamam sohbeti',s.m,'hamam',s.o);return undefined;}
 if(k==='x_masaj'){if(!gun('ms')||S.para<40)return null;S.para-=40;S.can=cl((S.can??100)+10,5,100);S.temizGun=S.gun;kazan('hitabet',2);return '💆 Tellak kemiklerini çıtlattı, kese ve köpükle yıkandın. (can +10, hitabet +2)';}
 if(k==='x_pazarlik'){if(mekanHafta('pazarlik'))return null;mekanIsle('pazarlik');const s=pazarlik();X.gen('🤝 Hamam çıkışı',s.m,'hamam',s.o);return undefined;}
 if(k==='x_hsev'){const A=A9();const sv=Object.values(A.sv).find(s=>s.c===c&&s.tanis&&s.gonul>=30);if(!sv||!gun('hsv')||S.para<60)return null;S.para-=60;
  if(Math.random()<.06){S.aw={tip:'yakala',key:sv.key};return undefined;}sv.gonul=cl(sv.gonul+6,0,100);sv.risk=cl(sv.risk+3,0,100);return `💞 Hamamın arka kapısında ${sv.ad} ile gizlice görüştün; buharın içinde kimse fark etmedi. (gönül +6)`;}
 if(k==='x_fal'){if(!gun('fal')||S.para<20)return null;S.para-=20;const f=falGoster();const m=X.ap(f.e,{c});X.gen('🔮 Kahve falı',f.m,'fal',[{t:'Teşekkür et',ok:f.e,mo:'Falcı gülümsedi.'}]);S.aw=null;S.aw={tip:'sonuc',sahne:'fal',m:f.m+(m.length?'\n'+m.join(' · '):''),ba:'Devam'};return undefined;}
 if(k==='x_satranc'){const s=satranc();X.gen(s.b,s.m,s.sahne,s.o);return undefined;}
 return null;};
/* ---------- aile: çocuk eğitimi ---------- */
const EG=[['dovus','⚔ Silah'],['bilgi','📚 İlim'],['ticaret','🧳 Ticaret'],['siyaset','🏛 Saray']];
X.aileHTML=function(){const C=(S.cocuklar||[]);if(!C.length)return '<p class="note">Henüz çocuğun yok. Evlenip çocuk sahibi olunca onların eğitimini buradan yönetebilirsin.</p>';
 return '<p class="note">Çocuklarına usta tut: 150 akçe, 60 günde bir. 14 yaşından sonra yeteneği belirginleşir ve sana armağan getirir.</p>'+C.map(c=>{const y=Math.floor((S.gun-c.dogum)/365),bek=c.egGun!=null&&S.gun-c.egGun<60;
  return `<div class="as9k2"><b>${c.cins==='k'?'👧':'👦'} ${esc(c.ad)}</b> · ${y} yaşında${c.anne?' · anne: '+esc(c.anne):''}<small>${c.uzm?'eğitim: '+(EG.find(x=>x[0]===c.uzm)||[0,c.uzm])[1]+' × '+(c.puan||1):'henüz eğitim almadı'}${c.yetenek?' · ⭐ yetenekli':''}</small>${y>=3?`<div class="chips">${EG.map(([k,a])=>`<button class="chip" data-a="as9" data-k="egit" data-ad="${esc(c.ad)}" data-e="${k}" ${bek||S.para<150?'disabled':''}>${a}<small>${bek?(60-(S.gun-c.egGun))+' gün sonra':'150 akçe'}</small></button>`).join('')}</div>`:'<small>çok küçük</small>'}</div>`;}).join('');};
X.egit=function(ad,e){const c=(S.cocuklar||[]).find(x=>x.ad===ad);if(!c||S.para<150||(c.egGun!=null&&S.gun-c.egGun<60))return;S.para-=150;c.uzm=e;c.puan=(c.puan||0)+1;c.egGun=S.gun;kazan(e,3);
 S.aw={tip:'sonuc',sahne:'cami',m:`📖 ${c.ad} ${(EG.find(x=>x[0]===e)||[0,e])[1].replace(/^\S+ /,'')} eğitimi aldı (×${c.puan}). Ustası memnun; sen de gururlandın.`,ba:'Devam',don:'hub',tab:'ai'};kaydet();render();window.scrollTo(0,0);};
/* ---------- harem görevleri ---------- */
const GV=[['casus','🕵 Saray casusluğu','dış tehdit −15, siyaset +4'],['ticaret','🧳 Ticaret ortaklığı','120–300 akçe, %20 zarar riski'],['dip','🏛 Diplomasi','lord ilişkisi ya da itibar'],['ev','🏠 Ev idaresi','kıskançlık ve gerilim azalır']];
X.gorevHTML=function(w){if(w.gorev){const g=GV.find(x=>x[0]===w.gorev.t);return `<p class="note">📋 ${esc(w.ad)} görevde: ${g?g[1]:''} · ${Math.max(0,w.gorev.bit-S.gun)} gün kaldı.</p>`;}
 return `<div class="chips">${GV.map(([k,a,b])=>`<button class="chip" data-a="as9" data-k="gorev" data-id="${w.id}" data-e="${k}">${a}<small>${b} · 20 gün</small></button>`).join('')}</div>`;};
X.gorev=function(id,e){const w=A9().hr.find(x=>x.id===id);if(!w||w.gorev)return;w.gorev={t:e,bit:S.gun+20};toast(`📋 ${w.ad} göreve çıktı`);S.aw={tip:'hub'};UI.as9=UI.as9||{};UI.as9.tab='hr';kaydet();render();};
function gorevBitir(w){const A=A9();const t=w.gorev.t;w.gorev=null;const ok=Math.random()<(t==='ticaret'?.8:.72);let m='',e={};
 if(t==='casus'){e=ok?{dis:-15,sk:['siyaset',4]}:{dis:10,kb:0};m=ok?`${w.ad} saray hizmetkârları arasında dolaşıp sırları topladı.`:`${w.ad}’ın casusluğu fark edildi; zor durumda kaldı.`;}
 else if(t==='ticaret'){e=ok?{para:120+Math.floor(Math.random()*180)}:{para:-100};m=ok?`${w.ad} tüccar akrabalarıyla iyi bir alışveriş yaptı.`:`${w.ad}’ın ticareti zararla bitti.`;}
 else if(t==='dip'){e=ok?(w.tur==='lord'?{lord:15,it:20}:{it:25}):{it:-8};m=ok?`${w.ad} diplomasi görevinde nezaketiyle kapılar açtı.`:`${w.ad} yanlış bir söz etti; küçük bir kırgınlık oldu.`;}
 else{e=ok?{kall:-8,ic:-6}:{kall:4};m=ok?`${w.ad} haremi düzene soktu; ortam yumuşadı.`:`${w.ad} idare sırasında kavgaya karıştı.`;}
 const mm=X.ap(e,{c:w.sehir&&CITY_EK[w.sehir]?w.sehir:S.sehir});w.gonul=cl(w.gonul+(ok?4:-2),0,100);A.bek.push({tip:'sonuc',sahne:'harem',m:(ok?'✅ ':'⚠ ')+m+(mm.length?'\n'+mm.join(' · '):''),ba:'Tamam'});}
/* ---------- günlük ---------- */
const _cg=cocukGun;cocukGun=function(){try{const A=A9();A.hr.forEach(w=>{if(w.gorev&&S.gun>=w.gorev.bit)gorevBitir(w);});
 if(S.gun%30===0)(S.cocuklar||[]).forEach(c=>{const y=Math.floor((S.gun-c.dogum)/365);if(y>=14&&(c.puan||0)>=3&&!c.yetenek){c.yetenek=true;kazan(c.uzm||'bilgi',10);itibarEkle(40);A.bek.push({tip:'sonuc',sahne:'cami',m:`⭐ ${c.ad}, ${(EG.find(x=>x[0]===c.uzm)||[0,'bir alanda']) [1].replace(/^\S+ /,'')} alanında parladı! Sana övünç getirdi: ${c.uzm||'bilgi'} +10, itibar +40.`,ba:'Tamam'});}});}catch(e){}return _cg.apply(this,arguments);};
/* ---------- zafer / yenilgi sahnesi ---------- */
const _st=savasSonTamHTML;savasSonTamHTML=function(){let h=_st.apply(this,arguments);try{const r=S.savas&&S.savas.sonuc;const k=r==='zafer'?'zafer':(r==='yenilgi'||r==='bozgun')?'yenilgi':null;if(k)h=h.replace('<div class="svsahne">',`<div class="as9s">${SAH[k]()}</div><div class="svsahne">`);}catch(e){}return h;};
})();

/* ================= ADIM 105: KÜLTÜRE ÖZGÜ SARAY BİNALARI ================= */
(function(){
if(typeof window==='undefined'||window.__saray105)return;window.__saray105=1;
const x=272,by=140;
window.__saray105=function(c,o){o=o||{};const k=SEHIR_KULTUR(c),g=!!o.gece,rk=sahipRenk(c);let s='';
 const WN=g?'#ffcf6a':'#241a14';
 const win=(wx,wy,w,h,col)=>`<path d="M${wx} ${wy+h} V${wy+w/2} a${w/2} ${w/2} 0 0 1 ${w} 0 V${wy+h}Z" fill="${col||WN}" stroke="#4a3a24" stroke-width=".35"/>`;
 const rwin=(wx,wy,w,h,col)=>`<rect x="${wx}" y="${wy}" width="${w}" height="${h}" fill="${col||WN}" stroke="#4a3a24" stroke-width=".35"/>`;
 const shade=(sx,sy,w,h,op)=>`<rect x="${sx}" y="${sy}" width="${w}" height="${h}" fill="#1a0a04" opacity="${op||.16}"/>`;
 const flag=(fx,fy,col)=>`<path d="M${fx} ${fy} v-12" stroke="#3a2414" stroke-width=".7"/><path class="bayrak" d="M${fx} ${fy-12} l9 2.6 l-9 2.8Z" fill="${col||rk}"/>`;
 const cres=(cx,cy)=>`<path d="M${cx} ${cy} v-5" stroke="#c9a24a" stroke-width=".6"/><path d="M${cx} ${cy-5} a2.2 2.2 0 1 0 1.6 3.6 a1.7 1.7 0 1 1 -1.6 -3.6Z" fill="#e8c25a"/>`;
 const gr=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const shadow=`<ellipse cx="${x+36}" cy="${by+.5}" rx="46" ry="3.2" fill="#000" opacity=".28"/>`;
 if(k==='osm'){
  s=`<defs>${gr('sy1','#f4ead2','#cbbc98')}${gr('sy2','#9aa8b8','#5a6878')}</defs>${shadow}
  <path d="M${x+8} ${by-34} a8 8 0 0 1 16 0Z" fill="url(#sy2)"/>${cres(x+16,by-42)}<path d="M${x+48} ${by-34} a8 8 0 0 1 16 0Z" fill="url(#sy2)"/>${cres(x+56,by-42)}
  <rect x="${x+60}" y="${by-62}" width="9" height="30" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".4"/><path d="M${x+58.5} ${by-62} L${x+64.5} ${by-76} L${x+70.5} ${by-62}Z" fill="url(#sy2)"/>${cres(x+64.5,by-76)}${rwin(x+62.5,by-56,4,6)}
  <rect x="${x}" y="${by-30}" width="72" height="30" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".5"/>${Array.from({length:12},(_,i)=>`<rect x="${x+i*6+1}" y="${by-33}" width="3.6" height="3" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".3"/>`).join('')}
  ${[x+4,x+11,x+53,x+60].map(wx=>win(wx,by-24,4.4,9)).join('')}
  <rect x="${x+16}" y="${by-52}" width="12" height="52" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".5"/><path d="M${x+14.5} ${by-52} L${x+22} ${by-66} L${x+29.5} ${by-52}Z" fill="url(#sy2)"/>${cres(x+22,by-66)}
  <rect x="${x+44}" y="${by-52}" width="12" height="52" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".5"/><path d="M${x+42.5} ${by-52} L${x+50} ${by-66} L${x+57.5} ${by-52}Z" fill="url(#sy2)"/>${cres(x+50,by-66)}
  <rect x="${x+28}" y="${by-38}" width="16" height="38" fill="#e4d6b8" stroke="#5a4a32" stroke-width=".5"/><path d="M${x+30} ${by} V${by-14} Q${x+36} ${by-26} ${x+42} ${by-14} V${by}Z" fill="#1c1008" stroke="#e8c25a" stroke-width=".7"/><path d="M${x+28} ${by-38} H${x+44}" stroke="#c9a24a" stroke-width="1.4"/><rect x="${x+31}" y="${by-35}" width="10" height="4" fill="#2a3a5a" stroke="#c9a24a" stroke-width=".4"/>
  ${win(x+19.5,by-44,5,9)}${win(x+47.5,by-44,5,9)}${shade(x+60,by-30,12,30,.12)}${flag(x+36,by-38)}`;
 }else if(k==='saf'){
  s=`<defs>${gr('sy1','#eadcb8','#c4b08a')}${gr('sy3','#2aa0c0','#0e5a78')}</defs>${shadow}
  <path d="M${x+24} ${by-52} a12 12 0 0 1 24 0Z" fill="url(#sy3)" stroke="#e8c25a" stroke-width=".5"/><rect x="${x+34}" y="${by-66}" width="4" height="3" fill="#e8c25a"/>${cres(x+36,by-66)}
  <rect x="${x}" y="${by-24}" width="72" height="24" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".5"/>${[6,16,26,46,56,64].map(d=>win(x+d,by-18,4.6,10)).join('')}
  <rect x="${x+8}" y="${by-52}" width="56" height="28" fill="#e8d8b0" stroke="#5a4a32" stroke-width=".4"/><rect x="${x+8}" y="${by-54}" width="56" height="3" fill="#5a3a1a"/><rect x="${x+6}" y="${by-56}" width="60" height="3" fill="#7a4a24"/>
  ${Array.from({length:8},(_,i)=>`<rect x="${x+10+i*7.1}" y="${by-50}" width="2" height="26" fill="#5a3a1a"/>`).join('')}
  <path d="M${x+32} ${by-24} V${by-38} Q${x+36} ${by-47} ${x+40} ${by-38} V${by-24}Z" fill="#1f6a8a" stroke="#e8c25a" stroke-width=".5"/>${Array.from({length:8},(_,i)=>`<path d="M${x+10+i*7.1} ${by-24} v-2" stroke="#2fa0c0" stroke-width=".4"/>`).join('')}
  <path d="M${x+8} ${by-28} H${x+64}" stroke="#2fa0c0" stroke-width="2.4"/><path d="M${x+8} ${by-30} H${x+64}" stroke="#e8c25a" stroke-width=".5"/>${flag(x+8,by-56)}${flag(x+64,by-56)}`;
 }else if(k==='kir'){
  s=`<defs>${gr('sy1','#f6f0e2','#d4c8aa')}${gr('sy4','#c0502a','#7a2a14')}</defs>${shadow}
  <rect x="${x+56}" y="${by-70}" width="5" height="70" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".4"/><path d="M${x+55} ${by-70} L${x+58.5} ${by-82} L${x+62} ${by-70}Z" fill="#7a8aa0"/>${cres(x+58.5,by-82)}<rect x="${x+54.5}" y="${by-56}" width="8" height="2" fill="#c9a24a"/>
  <rect x="${x}" y="${by-26}" width="52" height="26" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".5"/><path d="M${x-5} ${by-26} Q${x+26} ${by-46} ${x+57} ${by-26} Q${x+26} ${by-36} ${x-5} ${by-26}Z" fill="url(#sy4)" stroke="#4a1a0a" stroke-width=".4"/>
  <rect x="${x+54}" y="${by-18}" width="14" height="18" fill="#f0e6cc" stroke="#5a4a32" stroke-width=".5"/><path d="M${x+52} ${by-18} L${x+61} ${by-30} L${x+70} ${by-18}Z" fill="url(#sy4)" stroke="#4a1a0a" stroke-width=".4"/>
  ${[6,16,26,36].map(d=>rwin(x+d,by-20,5,9,WN)+`<rect x="${x+d-1.6}" y="${by-20}" width="1.6" height="9" fill="#2f6a4a"/><rect x="${x+d+5}" y="${by-20}" width="1.6" height="9" fill="#2f6a4a"/>`).join('')}
  <rect x="${x+2}" y="${by-8}" width="48" height="2.4" fill="#7a4a24"/>${Array.from({length:12},(_,i)=>`<rect x="${x+3+i*4}" y="${by-6}" width=".8" height="6" fill="#7a4a24"/>`).join('')}${flag(x+26,by-40)}`;
 }else if(k==='mos'){
  s=`<defs>${gr('sy1','#c0422e','#7a2012')}${gr('sy5','#2f8a5a','#14502c')}${gr('sy6','#f4d27a','#b8862a')}</defs>${shadow}
  <rect x="${x+6}" y="${by-44}" width="14" height="14" fill="#f4eede" stroke="#5a4a32" stroke-width=".4"/><path d="M${x+4} ${by-44} L${x+13} ${by-54} L${x+22} ${by-44}Z" fill="#f4eede" stroke="#5a4a32" stroke-width=".3"/><path d="M${x+7} ${by-54} Q${x+13} ${by-72} ${x+19} ${by-54}Z" fill="url(#sy6)"/><path d="M${x+13} ${by-70} v-6 M${x+11.4} ${by-73} h3.2" stroke="#e8c25a" stroke-width=".7"/>
  <rect x="${x+50}" y="${by-40}" width="12" height="12" fill="#f4eede" stroke="#5a4a32" stroke-width=".4"/><path d="M${x+48} ${by-40} L${x+56} ${by-48} L${x+64} ${by-40}Z" fill="#f4eede" stroke="#5a4a32" stroke-width=".3"/><path d="M${x+51} ${by-48} Q${x+56} ${by-62} ${x+61} ${by-48}Z" fill="url(#sy6)"/><path d="M${x+56} ${by-60} v-5 M${x+54.6} ${by-63} h2.8" stroke="#e8c25a" stroke-width=".7"/>
  <rect x="${x}" y="${by-22}" width="72" height="22" fill="url(#sy1)" stroke="#4a1208" stroke-width=".5"/>${Array.from({length:12},(_,i)=>`<path d="M${x+i*6} ${by-22} v-3 l1.2 -1.6 l1.8 1.6 l1.8 -1.6 l1.2 1.6 v3Z" fill="url(#sy1)" stroke="#4a1208" stroke-width=".3"/>`).join('')}${Array.from({length:6},(_,i)=>`<path d="M${x+2+i*12} ${by} v-9 M${x+8+i*12} ${by-22} v22" stroke="#4a1208" stroke-width=".3" opacity=".5"/>`).join('')}
  <rect x="${x+26}" y="${by-52}" width="20" height="52" fill="url(#sy1)" stroke="#4a1208" stroke-width=".5"/><rect x="${x+24}" y="${by-54}" width="24" height="3" fill="#f4eede"/><rect x="${x+29}" y="${by-66}" width="14" height="13" fill="url(#sy1)" stroke="#4a1208" stroke-width=".4"/><rect x="${x+27.5}" y="${by-68}" width="17" height="2.4" fill="#f4eede"/><path d="M${x+28} ${by-68} L${x+36} ${by-90} L${x+44} ${by-68}Z" fill="url(#sy5)" stroke="#0e3a1a" stroke-width=".4"/><path d="M${x+36} ${by-90} v-6" stroke="#e8c25a" stroke-width=".7"/><path d="M${x+36} ${by-97} l1.2 3.2 l3.2 .2 l-2.5 2 l.9 3.2 l-2.8 -1.8 l-2.8 1.8 l.9 -3.2 l-2.5 -2 l3.2 -.2Z" fill="#f2c75c"/>
  <circle cx="${x+36}" cy="${by-60}" r="4.2" fill="#f4eede" stroke="#5a4a32" stroke-width=".4"/><path d="M${x+36} ${by-63} v3 l2 1.2" stroke="#2a1a0a" stroke-width=".5" fill="none"/>${win(x+32.4,by-46,3.2,7,'#f4d27a')}${win(x+36.6,by-46,3.2,7,'#f4d27a')}<path d="M${x+32} ${by} V${by-12} Q${x+36} ${by-18} ${x+40} ${by-12} V${by}Z" fill="#1c1008" stroke="#f4eede" stroke-width=".7"/>${shade(x+60,by-22,12,22,.12)}`;
 }else if(k==='ven'){
  s=`<defs>${gr('sy1','#fbf2e6','#e4d4be')}</defs>${shadow}
  <rect x="${x}" y="${by-50}" width="72" height="26" fill="#f4e6d6" stroke="#8a6a50" stroke-width=".4"/>${Array.from({length:12},(_,i)=>Array.from({length:3},(_,j)=>`<path d="M${x+3+i*6} ${by-50+j*8.7+4.3} l3 -4.3 l3 4.3 l-3 4.3Z" fill="#e8a898" opacity=".9"/>`).join('')).join('')}
  <path d="M${x} ${by-50} H${x+72}" stroke="#fff" stroke-width="2.6"/>${Array.from({length:13},(_,i)=>`<path d="M${x+i*6} ${by-50} v-3 l1 -2.6 l1 2.6 v3Z" fill="#fff" stroke="#8a6a50" stroke-width=".25"/>`).join('')}
  <rect x="${x}" y="${by-26}" width="72" height="12" fill="url(#sy1)" stroke="#8a6a50" stroke-width=".4"/>${Array.from({length:12},(_,i)=>`<path d="M${x+i*6} ${by-14} V${by-20} Q${x+i*6+3} ${by-27} ${x+i*6+6} ${by-20} V${by-14}Z" fill="#c8b8a0" stroke="#8a6a50" stroke-width=".3"/><circle cx="${x+i*6+3}" cy="${by-23}" r="1.2" fill="none" stroke="#8a6a50" stroke-width=".3"/>`).join('')}
  <rect x="${x}" y="${by-14}" width="72" height="14" fill="url(#sy1)" stroke="#8a6a50" stroke-width=".4"/>${Array.from({length:10},(_,i)=>`<path d="M${x+i*7.2} ${by} V${by-7} Q${x+i*7.2+3.6} ${by-13} ${x+i*7.2+7.2} ${by-7} V${by}Z" fill="${g?'#6a4a30':'#9a8068'}" stroke="#8a6a50" stroke-width=".3"/>`).join('')}
  ${[x+14,x+36,x+58].map(wx=>win(wx-2,by-46,4,12,WN)).join('')}${win(x+34,by-45,4,10,'#f2c75c')}<path d="M${x+30} ${by-30} H${x+42}" stroke="#8a6a50" stroke-width=".8"/>
  <rect x="${x+12}" y="${by-66}" width="12" height="16" fill="#e8c8b0" stroke="#8a6a50" stroke-width=".3"/><path d="M${x+12} ${by-66} Q${x+18} ${by-80} ${x+24} ${by-66}Z" fill="#6a9a8a" stroke="#3a5a4a" stroke-width=".3"/>${flag(x+18,by-78)}`;
 }else if(k==='ita'){
  s=`<defs>${gr('sy1','#e2c08a','#b88e56')}${gr('sy7','#c8683a','#8a3a1c')}</defs>${shadow}
  <rect x="${x+26}" y="${by-66}" width="20" height="22" fill="url(#sy1)" stroke="#5a4028" stroke-width=".4"/>${[0,1,2].map(i=>`<path d="M${x+28+i*6} ${by-46} V${by-54} Q${x+30.5+i*6} ${by-60} ${x+33+i*6} ${by-54} V${by-46}Z" fill="#241a14" stroke="#5a4028" stroke-width=".3"/>`).join('')}<path d="M${x+24} ${by-66} H${x+48} L${x+44} ${by-72} H${x+28}Z" fill="url(#sy7)" stroke="#5a2a14" stroke-width=".4"/>${flag(x+36,by-72)}
  <rect x="${x}" y="${by-44}" width="72" height="44" fill="url(#sy1)" stroke="#5a4028" stroke-width=".5"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M${x} ${by-14-i*0} " />`).join('')}${[-30,-14].map(yy=>`<path d="M${x} ${by+yy} H${x+72}" stroke="#8a6a3a" stroke-width=".4"/>`).join('')}
  <path d="M${x-2} ${by-44} H${x+74} V${by-48} H${x-2}Z" fill="url(#sy7)" stroke="#5a2a14" stroke-width=".4"/>${Array.from({length:9},(_,i)=>`<rect x="${x+i*8}" y="${by-44}" width="3" height="2" fill="#8a6a3a"/>`).join('')}
  ${[6,18,46,58].map(wx=>[ -38,-24].map(wy=>`<rect x="${x+wx}" y="${by+wy}" width="6" height="9" fill="${WN}" stroke="#5a4028" stroke-width=".4"/><path d="M${x+wx-1} ${by+wy} h8 l-4 -3Z" fill="#d8c090" stroke="#5a4028" stroke-width=".3"/>`).join('')).join('')}
  <path d="M${x+30} ${by} V${by-12} Q${x+36} ${by-20} ${x+42} ${by-12} V${by}Z" fill="#1c1008" stroke="#d8c090" stroke-width=".8"/><rect x="${x+29}" y="${by-26}" width="14" height="2" fill="#5a4028"/>${win(x+33,by-24,6,10,'#f2c75c')}
  <path d="M${x+4} ${by} v-8 M${x+68} ${by} v-8" stroke="#8a6a3a" stroke-width=".6"/>`;
 }else if(k==='alm'){
  s=`<defs>${gr('sy1','#b0a898','#7a7266')}${gr('sy8','#4a5a7a','#242e44')}</defs>${shadow}
  <rect x="${x+22}" y="${by-46}" width="28" height="46" fill="url(#sy1)" stroke="#3a3228" stroke-width=".5"/><path d="M${x+20} ${by-46} L${x+36} ${by-78} L${x+52} ${by-46}Z" fill="url(#sy8)" stroke="#161c2c" stroke-width=".5"/>${[0,1,2,3,4].map(i=>`<path d="M${x+22+i*0} ${by-46}" />`).join('')}<path d="M${x+28} ${by-58} h5 v4 h-5Z M${x+39} ${by-58} h5 v4 h-5Z" fill="${g?'#ffcf6a':'#241a14'}"/><path d="M${x+25} ${by-60} Q${x+36} ${by-66} ${x+47} ${by-60}" stroke="#161c2c" stroke-width=".4" fill="none" opacity=".5"/>${flag(x+36,by-78)}
  <rect x="${x}" y="${by-30}" width="72" height="30" fill="url(#sy1)" stroke="#3a3228" stroke-width=".5"/><path d="M${x-2} ${by-30} L${x+36} ${by-44} L${x+74} ${by-30}Z" fill="url(#sy8)" opacity=".0"/>
  <rect x="${x-6}" y="${by-52}" width="16" height="52" fill="url(#sy1)" stroke="#3a3228" stroke-width=".5"/><path d="M${x-8} ${by-52} L${x+2} ${by-76} L${x+12} ${by-52}Z" fill="url(#sy8)" stroke="#161c2c" stroke-width=".5"/><path d="M${x+2} ${by-76} v-6" stroke="#3a2414" stroke-width=".6"/>
  <rect x="${x+62}" y="${by-52}" width="16" height="52" fill="url(#sy1)" stroke="#3a3228" stroke-width=".5"/><path d="M${x+60} ${by-52} L${x+70} ${by-76} L${x+80} ${by-52}Z" fill="url(#sy8)" stroke="#161c2c" stroke-width=".5"/><path d="M${x+70} ${by-76} v-6" stroke="#3a2414" stroke-width=".6"/>
  ${[x-1,x+65].map(wx=>`<rect x="${wx+1}" y="${by-44}" width="4" height="8" fill="${WN}" stroke="#3a3228" stroke-width=".3"/><rect x="${wx+1}" y="${by-26}" width="4" height="8" fill="${WN}" stroke="#3a3228" stroke-width=".3"/>`).join('')}${[14,26,40,52].map(wx=>`<rect x="${x+wx}" y="${by-24}" width="4.4" height="8" fill="${WN}" stroke="#3a3228" stroke-width=".3"/>`).join('')}
  <path d="M${x+30} ${by} V${by-12} Q${x+36} ${by-20} ${x+42} ${by-12} V${by}Z" fill="#1c1008" stroke="#d8d0be" stroke-width=".8"/>${shade(x+62,by-52,16,52,.14)}`;
 }else if(k==='fra'){
  s=`<defs>${gr('sy1','#f4ecd8','#d0c4a4')}${gr('sy8','#4a6296','#26365a')}</defs>${shadow}
  <rect x="${x+24}" y="${by-46}" width="24" height="46" fill="url(#sy1)" stroke="#6a5a42" stroke-width=".5"/><path d="M${x+21} ${by-46} L${x+36} ${by-76} L${x+51} ${by-46}Z" fill="url(#sy8)" stroke="#161e36" stroke-width=".5"/><path d="M${x+36} ${by-76} v-6 M${x+34} ${by-80} h4" stroke="#e8c25a" stroke-width=".8"/><path d="M${x+30} ${by-60} l3 -4 l3 4 M${x+36} ${by-60} l3 -4 l3 4" stroke="#e8c25a" stroke-width=".4" fill="none"/>
  <rect x="${x}" y="${by-30}" width="72" height="30" fill="url(#sy1)" stroke="#6a5a42" stroke-width=".5"/><path d="M${x-3} ${by-30} L${x+8} ${by-46} H${x+64} L${x+75} ${by-30}Z" fill="url(#sy8)" stroke="#161e36" stroke-width=".4"/>
  ${[10,22,50,62].map(wx=>`<path d="M${wx+x-3} ${by-38} l3 -6 l3 6Z" fill="url(#sy1)" stroke="#6a5a42" stroke-width=".3"/><rect x="${wx+x-2}" y="${by-38}" width="4" height="6" fill="${WN}" stroke="#6a5a42" stroke-width=".3"/>`).join('')}
  ${[0,1].map(i=>{const tx=i?x+64:x+8;return `<rect x="${tx-5}" y="${by-42}" width="10" height="42" fill="url(#sy1)" stroke="#6a5a42" stroke-width=".4"/><path d="M${tx-6.5} ${by-42} L${tx} ${by-62} L${tx+6.5} ${by-42}Z" fill="url(#sy8)" stroke="#161e36" stroke-width=".4"/><path d="M${tx} ${by-62} v-5" stroke="#e8c25a" stroke-width=".6"/>`;}).join('')}
  ${[x+3,x+14,x+53,x+60].map(wx=>`<rect x="${wx}" y="${by-24}" width="4" height="8" fill="${WN}" stroke="#6a5a42" stroke-width=".3"/>`).join('')}${[x+30,x+38].map(wx=>`<rect x="${wx}" y="${by-34}" width="4" height="10" fill="${WN}" stroke="#6a5a42" stroke-width=".3"/>`).join('')}
  <path d="M${x+31} ${by} V${by-10} Q${x+36} ${by-17} ${x+41} ${by-10} V${by}Z" fill="#1c1008" stroke="#c9a24a" stroke-width=".8"/><path d="M${x+14} ${by-52} v-8 M${x+58} ${by-52} v-8" stroke="#6a5a42" stroke-width="1.6"/>${flag(x+36,by-80,'#2a4a9a')}`;
 }else{/* leh */
  s=`<defs>${gr('sy1','#c0583a','#823420')}${gr('sy5','#3a9a7a','#1c5a46')}</defs>${shadow}
  <rect x="${x+50}" y="${by-60}" width="14" height="60" fill="url(#sy1)" stroke="#4a1a0e" stroke-width=".5"/>${Array.from({length:4},(_,i)=>`<rect x="${x+50+i*3.6}" y="${by-63}" width="2.4" height="3" fill="url(#sy1)" stroke="#4a1a0e" stroke-width=".3"/>`).join('')}<path d="M${x+52} ${by-63} L${x+57} ${by-82} L${x+62} ${by-63}Z" fill="url(#sy5)" stroke="#0e3a2a" stroke-width=".4"/><path d="M${x+57} ${by-82} v-5" stroke="#e8c25a" stroke-width=".7"/>${win(x+54,by-50,4,12)}${win(x+54,by-30,4,12)}
  <rect x="${x}" y="${by-34}" width="50" height="34" fill="url(#sy1)" stroke="#4a1a0e" stroke-width=".5"/>${[0,1,2,3,4,5].map(i=>`<path d="M${x+i*8} ${by-34} h8 v-${4+(i%2)*5} h-8Z" fill="url(#sy1)" stroke="#4a1a0e" stroke-width=".4"/>`).join('')}
  ${[0,1,2,3,4].map(i=>`<path d="M${x+3+i*9} ${by-2} V${by-14} Q${x+7.5+i*9} ${by-22} ${x+12+i*9} ${by-14} V${by-2}Z" fill="#f2e6cc" stroke="#4a1a0e" stroke-width=".3"/>`).join('')}${[0,1,2,3,4].map(i=>`<rect x="${x+5+i*9}" y="${by-30}" width="5" height="9" fill="${WN}" stroke="#4a1a0e" stroke-width=".3"/>`).join('')}
  <rect x="${x+64}" y="${by-26}" width="10" height="26" fill="url(#sy1)" stroke="#4a1a0e" stroke-width=".4"/><path d="M${x+62} ${by-26} L${x+69} ${by-40} L${x+76} ${by-26}Z" fill="url(#sy5)" stroke="#0e3a2a" stroke-width=".4"/>${shade(x+64,by-26,10,26,.14)}${flag(x+25,by-38)}`;
 }
 return s;};
})();

/* ================= ADIM 102: SARAY DETAYI · İKNA ATMOSFERİ · HARİTA ATMOSFERİ ================= */
(function(){
if(typeof window==='undefined'||window.__as102)return;window.__as102=1;
/* ---- saray: kültüre göre sur, kapı, nöbetçi, meşale, sancak, bahçe ---- */
const _sc=sarayCiz;sarayCiz=function(c,o){let s=(window.__saray105?window.__saray105(c,o):_sc.apply(this,arguments));try{o=o||{};const k=SEHIR_KULTUR(c),x=272,by=140,rk=sahipRenk(c),g=!!o.gece;
 const duvar={osm:'#d8c9a8',saf:'#c8b088',kir:'#b89870',mos:'#8a6a44',ven:'#e0b8a0',ita:'#c8bca0',alm:'#a89a86',fra:'#bcb4a0'}[k]||'#c0b8a2';
 const mer=(a,b)=>{let t='';for(let i=a;i<b;i+=6)t+=`<rect x="${i}" y="${by-15}" width="3.4" height="3" fill="${duvar}" stroke="#5a4a32" stroke-width=".3"/>`;return t;};
 let e=`<g class="sry">`;
 /* nöbetçiler */
 [[x+25,1],[x+47,-1]].forEach(([gx,d])=>{e+=`<g><ellipse cx="${gx}" cy="${by}" rx="2.2" ry=".6" fill="#000" opacity=".3"/><path d="M${gx-1.6} ${by} L${gx-1.2} ${by-6} L${gx+1.2} ${by-6} L${gx+1.6} ${by}Z" fill="${rk}"/><circle cx="${gx}" cy="${by-7.4}" r="1.3" fill="#e6c09a"/><path d="M${gx-1.5} ${by-8} q1.5 -2.4 3 0Z" fill="#8a8a96"/><path d="M${gx+d*2.4} ${by+.5} V${by-12}" stroke="#4a3a28" stroke-width=".5"/><path d="M${gx+d*2.4-.8} ${by-12} l.8 -2.4 l.8 2.4Z" fill="#cfd2d8"/></g>`;});
 /* meşaleler */
 [x+19,x+53].forEach((tx,i)=>{e+=`<path d="M${tx} ${by-2} v-8" stroke="#4a2e14" stroke-width=".7"/><ellipse class="isik" cx="${tx}" cy="${by-11.5}" rx="1.5" ry="2.2" fill="#ffb02a"/>`+(g?`<circle class="isik" cx="${tx}" cy="${by-11}" r="7" fill="#ffb02a" opacity=".16"/>`:'');});
 /* bahçe: selvi / ağaç */
 [[x-22,0],[x+94,1]].forEach(([tx,i])=>{e+=k==='ven'||k==='ita'||k==='fra'||k==='alm'?`<rect x="${tx-.6}" y="${by-8}" width="1.2" height="8" fill="#4a2e14"/><circle cx="${tx}" cy="${by-12}" r="5" fill="${['#4a7a3a','#5a8a3a'][i]}"/>`:`<path d="M${tx} ${by} v-2 M${tx} ${by-2} q-4 -10 0 -22 q4 12 0 22Z" fill="#2f5a3a"/>`;});
 e+='</g>';return s+e;}catch(err){return s;}};
/* ---- ikna: ruh hâline göre atmosfer ---- */
const _ih=iknaHTML;iknaHTML=function(){let h=_ih.apply(this,arguments);try{const I=S.ikna;let k;
 if(I.faz==='son')k=I.sonuc==='kazandi'?'zf':I.sonuc==='ucret'?'nt':'kv';else k=I.ofke>=6?'kv':I.ikna>=I.hedef*.6?'zf':'nt';
 const e=Array.from({length:14},(_,i)=>`<circle class="a2em" style="left:${(i*37+11)%96}%;animation-delay:${(i%7)*.6}s;animation-duration:${3.4+(i%4)}s" r="1"></circle>`).join('');
 const ov=`<div class="a2ov ${k}" aria-hidden="true"><div class="a2vg"></div><div class="a2gl"></div>${Array.from({length:14},(_,i)=>`<i class="a2p" style="left:${(i*37+11)%96}%;animation-delay:${(i%7)*.6}s;animation-duration:${3.6+(i%4)}s"></i>`).join('')}</div>`;
 h=h.replace('<div class="fskarart"></div></div>','<div class="fskarart"></div></div>'+ov);}catch(e){}return h;};
/* ---- harita: bulut gölgeleri, pusula, kuşlar ---- */
const _dh=dunyaHTML;dunyaHTML=function(){let h=_dh.apply(this,arguments);try{
 const bulut=[[20,30,26,6,0],[110,75,34,7,-25],[210,40,30,6,-50],[70,140,28,6,-70],[250,120,36,7,-15]].map(([x,y,rx,ry,d])=>`<ellipse class="a2cl" style="animation-delay:${d}s" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".07"/>`).join('');
 const kus=[0,1,2].map(i=>`<path class="a2kus" style="animation-delay:${-i*7}s;animation-duration:${34+i*6}s" transform="translate(0 ${34+i*40})" d="M0 0 q2 -2.2 4 0 q2 -2.2 4 0" stroke="#2a1d14" fill="none" stroke-width=".7" opacity=".6"/>`).join('');
 const pus=`<g transform="translate(298 168)" pointer-events="none" opacity=".85"><circle r="10" fill="#1a1208" fill-opacity=".55" stroke="#c9a24a" stroke-width=".6"/><path d="M0 -9 L2 0 L0 9 L-2 0Z" fill="#c9a24a" opacity=".5"/><g class="a2ig"><path d="M0 -8.5 L1.6 0 L-1.6 0Z" fill="#e8503a"/><path d="M0 8.5 L1.6 0 L-1.6 0Z" fill="#e8e0d0"/></g><text y="-12" font-size="4" fill="#e8c25a" text-anchor="middle">K</text></g>`;
 h=h.replace('<!--S1-->',`<g pointer-events="none">${bulut}${kus}</g><!--S1-->`);}catch(e){}return h;};
if(typeof document!=='undefined'&&document.createElement&&document.head&&document.head.appendChild){const st=document.createElement('style');st.textContent=`
.a2ov{position:fixed!important;inset:0;height:100%;pointer-events:none;overflow:hidden;z-index:1}.a2vg{position:absolute;inset:0;transition:background .8s}
.a2ov.nt .a2vg{background:radial-gradient(ellipse at 50% 40%,transparent 50%,#0008 100%)}
.a2ov.zf .a2vg{background:radial-gradient(ellipse at 50% 38%,#ffd89022 0,transparent 55%),radial-gradient(ellipse at 50% 40%,transparent 55%,#2a180a88 100%)}
.a2ov.kv .a2vg{background:radial-gradient(ellipse at 50% 40%,transparent 38%,#8a1010aa 100%);animation:a2pu 1.3s ease-in-out infinite}
@keyframes a2pu{0%,100%{opacity:.55}50%{opacity:1}}
.a2gl{position:absolute;left:0;right:0;bottom:0;height:38%;background:linear-gradient(0deg,#ff8a2a22,transparent);animation:a2fl 2.2s ease-in-out infinite}.a2ov.kv .a2gl{background:linear-gradient(0deg,#ff2a1a33,transparent)}@keyframes a2fl{0%,100%{opacity:.6}50%{opacity:1}}
.a2p{position:absolute;bottom:-6px;width:3px;height:3px;border-radius:50%;background:#ffb04a;opacity:0;animation:a2up 4s ease-out infinite}.a2ov.zf .a2p{background:#fff2b0}.a2ov.kv .a2p{background:#ff5a2a}
@keyframes a2up{0%{opacity:0;transform:translateY(0)}20%{opacity:.9}100%{opacity:0;transform:translateY(-70vh) translateX(18px)}}
.a2cl{animation:a2cm 110s linear infinite}@keyframes a2cm{from{transform:translateX(-80px)}to{transform:translateX(420px)}}
.a2kus{animation:a2kb 40s linear infinite}@keyframes a2kb{from{transform:translateX(-20px)}to{transform:translateX(340px)}}
.a2ig{animation:a2ig 5s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes a2ig{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(14deg)}}`;document.head.appendChild(st);}
})();

/* ================= ADIM 103: PORTRE GERÇEKÇİLİK GEÇİŞİ ================= */
(function(){
if(typeof window==='undefined'||window.__por103)return;window.__por103=1;
const _p=portre;
portre=function(o){o=o||{};try{if(o.yuzTip==null&&!o.yuzSabit){const q=tohum('y'+(o.seed||o.tip)+(o.kul||''));o=Object.assign({},o,{yuzTip:['dar','orta','genis','orta','dar'][q%5]});arguments[0]=o;}}catch(e){}let h=_p.apply(this,arguments);try{
 const m=h.match(/<clipPath id="(\w+?)c">/);if(!m||h.indexOf('</svg>')<0||h.indexOf('class="portre')<0)return h;const id=m[1]+'q';
 const kadin=o.tip==='kiz'||o.tip==='dul',EY=64+(kadin?1:0),MY=EY+20.5+(kadin?-.5:0);
 const face=m[1]+'c';const sd=(h.length*7)%97;
 const f=`<defs>
 <filter id="${id}N" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${sd}"/><feColorMatrix type="saturate" values="0"/></filter>
 <filter id="${id}P" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".22" numOctaves="3" seed="${sd+3}"/><feColorMatrix type="saturate" values="0"/></filter>
 <filter id="${id}B" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation=".9"/></filter>
 <filter id="${id}b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation=".35"/></filter>
 <filter id="${id}W" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4"/></filter>
 <radialGradient id="${id}K" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#fff0d8" stop-opacity=".34"/><stop offset=".5" stop-color="#ffe0b8" stop-opacity=".08"/><stop offset="1" stop-color="#2a0e04" stop-opacity=".22"/></radialGradient>
 <radialGradient id="${id}V" cx=".5" cy=".46" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05030a" stop-opacity=".4"/></radialGradient>
 <linearGradient id="${id}R" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".0"/><stop offset=".82" stop-color="#ffd9a0" stop-opacity="0"/><stop offset="1" stop-color="#ffd9a0" stop-opacity=".28"/></linearGradient>
 <linearGradient id="${id}L" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${LIP[0]}"/><stop offset="1" stop-color="${LIP[1]}"/></linearGradient>
 </defs>`;
 const LIPS=[['#e0405e','#a02440'],['#d86a6a','#a04050'],['#b83a4a','#7a1c30'],['#d89080','#a86058'],['#c04a78','#862a58']];const LIP=LIPS[tohum('l'+(o.seed||o.tip))%5];
 let g='';
 /* ten dokusu ve ışık */
 g+=`<linearGradient id="${id}G" x1="0" y1="0" x2="0" y2="1"><stop offset="${((EY-13)/140).toFixed(3)}" stop-color="#000"/><stop offset="${((EY-3)/140).toFixed(3)}" stop-color="#fff"/></linearGradient><mask id="${id}A"><rect width="120" height="140" fill="url(#${id}G)"/></mask><g clip-path="url(#${face})"><g mask="url(#${id}A)"><rect width="120" height="140" filter="url(#${id}N)" opacity=".11" style="mix-blend-mode:soft-light"/><rect width="120" height="140" filter="url(#${id}P)" opacity=".08" style="mix-blend-mode:overlay"/><rect width="120" height="140" fill="url(#${id}K)" style="mix-blend-mode:soft-light"/>`;
 if(kadin){
  /* elmacık, burun, alın, çene ışığı ve kontur */
  g+=`<ellipse cx="45" cy="${EY+8}" rx="5.4" ry="2.6" fill="#fff" opacity=".13" filter="url(#${id}B)" transform="rotate(-18 45 ${EY+8})"/><ellipse cx="75" cy="${EY+8}" rx="5.4" ry="2.6" fill="#fff" opacity=".08" filter="url(#${id}B)" transform="rotate(18 75 ${EY+8})"/>
  <path d="M60.6 ${EY-1} Q61.2 ${EY+5} 60.6 ${EY+10}" stroke="#fff" stroke-width="1.4" fill="none" opacity=".2" filter="url(#${id}b)"/>
  <ellipse cx="59" cy="${EY-17}" rx="9" ry="3.6" fill="#fff" opacity=".12" filter="url(#${id}B)"/><ellipse cx="60" cy="${MY+9}" rx="4.4" ry="1.8" fill="#fff" opacity=".1" filter="url(#${id}B)"/>
  <ellipse cx="42.5" cy="${EY+16}" rx="3" ry="7" fill="#5a2a18" opacity=".14" filter="url(#${id}B)"/><ellipse cx="77.5" cy="${EY+16}" rx="3" ry="7" fill="#5a2a18" opacity=".2" filter="url(#${id}B)"/>
  <ellipse cx="50.3" cy="${EY+3.4}" rx="5" ry="1.2" fill="#6a3a30" opacity=".1" filter="url(#${id}B)"/><ellipse cx="69.7" cy="${EY+3.4}" rx="5" ry="1.2" fill="#6a3a30" opacity=".1" filter="url(#${id}B)"/>
  <ellipse cx="50.3" cy="${EY-3.6}" rx="5.8" ry="2.3" fill="#8a4a5a" opacity=".3" filter="url(#${id}B)"/><ellipse cx="69.7" cy="${EY-3.6}" rx="5.8" ry="2.3" fill="#8a4a5a" opacity=".3" filter="url(#${id}B)"/>
  <ellipse cx="47.5" cy="${EY-4.4}" rx="2.6" ry="1" fill="#e8c8a0" opacity=".22" filter="url(#${id}b)"/><ellipse cx="72.5" cy="${EY-4.4}" rx="2.6" ry="1" fill="#e8c8a0" opacity=".22" filter="url(#${id}b)"/>
  <ellipse cx="60" cy="${MY+.9}" rx="6" ry="2.1" fill="url(#${id}L)" opacity=".34" style="mix-blend-mode:multiply" filter="url(#${id}b)"/>`;
 }else{
  g+=`<ellipse cx="59" cy="${EY-17}" rx="9" ry="3.4" fill="#fff" opacity=".09" filter="url(#${id}B)"/><path d="M60.6 ${EY-1} Q61.2 ${EY+5} 60.6 ${EY+10}" stroke="#fff" stroke-width="1.2" fill="none" opacity=".12" filter="url(#${id}b)"/>`;
 }
 g+='</g></g>';
 /* göz: ışık yansıması, kirpik, far (kadın) */
 [[50.3,-1],[69.7,1]].forEach(([x,d])=>{
  g+=`<circle cx="${x-1.5}" cy="${EY-1.1}" r=".95" fill="#fff" opacity=".92"/><circle cx="${x+1.6}" cy="${EY+.9}" r=".45" fill="#fff" opacity=".7"/>`;
  if(kadin){const ox=x+d*5.8;
   g+=`<path d="M${x-d*5.4} ${EY-.1} Q${x} ${EY-5.8} ${ox} ${EY-.6}" stroke="#140806" stroke-width=".95" fill="none" opacity=".72" stroke-linecap="round"/><path d="M${ox} ${EY-.6} q${d*2.4} -.2 ${d*3.4} -2.4" stroke="#140806" stroke-width=".65" fill="none" opacity=".8" stroke-linecap="round"/>`+
   [2,3,4].map(i=>{const t=i/4,lx=x+d*(-3.2+t*8.6),ly=EY-3.6-Math.sin(t*3.1)*1.6+(t>.7?1.4:0);return `<path d="M${lx} ${ly} l${d*(.3+t*.8)} ${-.8-t*.3}" stroke="#140806" stroke-width=".35" opacity=".55" stroke-linecap="round"/>`;}).join('');}
 });
 /* kişisel detaylar: ben, çil */
 const q2=tohum('d'+(o.seed||o.tip));
 if(q2%4===0)g+=`<circle cx="${q2%8===0?47:73}" cy="${MY-5}" r=".7" fill="#3a1a10" opacity=".75"/>`;
 if(q2%5===1)g+=[[-6,-3],[-3,-5],[3,-5],[6,-3],[-4.5,-1.2],[4.5,-1.2],[0,-4]].map(([dx,dy])=>`<circle cx="${60+dx*1.1}" cy="${EY+8+dy+3}" r=".55" fill="#a0603a" opacity=".5"/>`).join('');
 /* dudak parlaklığı (kadın) */
 if(kadin)g+=`<ellipse cx="58.4" cy="${MY+1.55}" rx="2.4" ry=".55" fill="#fff" opacity=".6" filter="url(#${id}b)"/><ellipse cx="63" cy="${MY+1.7}" rx="1.1" ry=".35" fill="#fff" opacity=".4" filter="url(#${id}b)"/><path d="M56.4 ${MY-1.4} Q58.4 ${MY-2.8} 60 ${MY-1.3} Q61.6 ${MY-2.8} 63.6 ${MY-1.4}" stroke="#fff" stroke-width=".35" fill="none" opacity=".3"/>`;
 /* saç parlaması */
 if(kadin&&o.tip!=='dul')g+=`<g filter="url(#${id}W)" opacity=".38"><path d="M38 52 Q33 78 37 108" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M82 54 Q87 78 83 108" stroke="#fff" stroke-width="1.6" fill="none" opacity=".6"/></g>`;
 /* tüm kare: ışık kenarı, vinyet, tane */
 g+=`<rect width="120" height="140" fill="url(#${id}R)" style="mix-blend-mode:soft-light"/><rect width="120" height="140" fill="url(#${id}V)"/><rect width="120" height="140" filter="url(#${id}N)" opacity=".1" style="mix-blend-mode:overlay"/>`;
 const i=h.lastIndexOf('</svg>');h=h.slice(0,i)+f+`<g pointer-events="none">${g}</g>`+h.slice(i);
}catch(e){}return h;};
})();

/* ================= ADIM 104: ÇOCUK PORTRELERİ ================= */
(function(){
if(typeof window==='undefined'||window.__cocuk104)return;window.__cocuk104=1;
const mix=(a,b,t)=>{const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);const m=(p,q)=>Math.round(p+(q-p)*t);return '#'+[16,8,0].map(s=>m((x>>s)&255,(y>>s)&255).toString(16).padStart(2,'0')).join('');};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
function cocukPortre(o){o=o||{};if(typeof window!=='undefined'&&window.__cocukImg){const _i=window.__cocukImg(o);if(_i)return _i;}const sd=(o.seed||o.ad||'c')+'';const r=tohum(sd),pk=(a,k)=>a[(r>>>k)%a.length];
 const kiz=o.cins==='k',yas=cl(o.yas==null?8:o.yas,1,17),t=cl((yas-2)/14,0,1),kulA=o.kul||'osm';
 const KUZEY=['alm','mos','leh','fra'].includes(kulA),ISL=['osm','saf','kir'].includes(kulA);
 const TEN=KUZEY?['#f6dcc8','#f0d0b6','#e8c4a6']:['#f0cfae','#e6bd96','#d8a97f','#c8956c'];
 const SAC=KUZEY?['#c8a468','#a87a42','#7a4e26','#3e2614','#e0c488']:['#2a190d','#3e2614','#1a110a','#5a3a1e'];
 const GOZ=KUZEY?['#4a7aba','#5a8a5a','#7a6a4a','#3a5a7a']:['#3a2210','#4a2c18','#2f4a30','#5a4022'];
 const ten=pk(TEN,2),sac=pk(SAC,5),goz=pk(GOZ,9),tenK=mix(ten,'#5a2a18',.4),tenA=mix(ten,'#fff6ea',.4),sacK=mix(sac,'#000000',.4),sacA=mix(sac,'#ffffff',.22);
 const ELB=kiz?['#b0305a','#2f7a6a','#7a3a9a','#c0602a','#2a5a9a']:['#2a5a9a','#2f6a4a','#9a3a1e','#6a4a1a','#5a2a7a'];const elb=pk(ELB,13),elbK=mix(elb,'#000000',.45),elbA=mix(elb,'#ffffff',.25);
 const id='c'+(r%99991)+(o.uid||'');
 const hy=64+(1-t)*2,fr=24.5-3*t,fh=fr*(1.04+.04*t);/* yüz yarıçapı */
 const gy=hy+3.5*(1-t)+1,gr=4.9-1.5*t,gs=13.4+t*2;/* göz */
 const BG={osm:['#5a4a8a','#1a1430'],saf:['#2a6a8a','#0e2230'],kir:['#8a6a3a','#2a1a0a'],mos:['#4a6a4a','#102014'],ven:['#8a3a3a','#2a0c0c'],alm:['#6a5a4a','#1c1610'],fra:['#4a5a8a','#141a2a'],ita:['#9a6a3a','#2a1a0c'],leh:['#6a4a5a','#1c1018'],mos2:['#4a6a4a','#102014']}[kulA]||['#6a5a4a','#1c1610'];
 const defs=`<defs><radialGradient id="${id}b" cx=".42" cy=".3" r=".9"><stop offset="0" stop-color="${BG[0]}"/><stop offset="1" stop-color="${BG[1]}"/></radialGradient>
 <radialGradient id="${id}t" cx=".4" cy=".34" r=".78"><stop offset="0" stop-color="${tenA}"/><stop offset=".6" stop-color="${ten}"/><stop offset="1" stop-color="${tenK}"/></radialGradient>
 <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sacA}"/><stop offset="1" stop-color="${sacK}"/></linearGradient>
 <linearGradient id="${id}e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${elbA}"/><stop offset="1" stop-color="${elbK}"/></linearGradient>
 <radialGradient id="${id}i" cx=".42" cy=".36" r=".62"><stop offset="0" stop-color="${mix(goz,'#ffffff',.3)}"/><stop offset=".7" stop-color="${goz}"/><stop offset="1" stop-color="${mix(goz,'#000000',.55)}"/></radialGradient>
 <radialGradient id="${id}V" cx=".5" cy=".46" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05030a" stop-opacity=".4"/></radialGradient>
 <radialGradient id="${id}K" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#fff0d8" stop-opacity=".3"/><stop offset="1" stop-color="#2a0e04" stop-opacity=".18"/></radialGradient>
 <filter id="${id}N" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${r%50}"/><feColorMatrix type="saturate" values="0"/></filter>
 <filter id="${id}B"><feGaussianBlur stdDeviation=".8"/></filter><filter id="${id}b"><feGaussianBlur stdDeviation=".3"/></filter>
 <clipPath id="${id}c"><ellipse cx="60" cy="${hy}" rx="${fr}" ry="${fh}"/></clipPath></defs>`;
 let s=`<rect width="120" height="140" fill="url(#${id}b)"/><circle cx="60" cy="58" r="52" fill="#ffd89a" opacity=".1"/>`;
 /* sahne süsü */
 s+=`<g opacity=".28" stroke="#e8c25a" fill="none"><path d="M10 140V60Q10 14 60 14T110 60V140" stroke-width="1.2"/></g>`;
 /* arka saç */
 let arka='',on='';
 const ucl=r%3;/* kız saç stili: 0 uzun, 1 örgü, 2 topuz */
 if(kiz){
  if(ucl===1)arka=`<path d="M${60-fr-3} ${hy} Q${60-fr-5} ${hy+30} ${60-fr+2} 132 L${60-fr+8} 132 Q${60-fr+5} ${hy+26} ${60-fr+4} ${hy+6}Z" fill="url(#${id}h)"/><path d="M${60+fr+3} ${hy} Q${60+fr+5} ${hy+30} ${60+fr-2} 132 L${60+fr-8} 132 Q${60+fr-5} ${hy+26} ${60+fr-4} ${hy+6}Z" fill="url(#${id}h)"/>`+[0,1,2,3,4,5].map(i=>`<ellipse cx="${60-fr-1+i*.4}" cy="${hy+16+i*6}" rx="3.4" ry="3.1" fill="url(#${id}h)" stroke="${sacK}" stroke-width=".4"/><ellipse cx="${60+fr+1-i*.4}" cy="${hy+16+i*6}" rx="3.4" ry="3.1" fill="url(#${id}h)" stroke="${sacK}" stroke-width=".4"/>`).join('')+`<circle cx="${60-fr+2}" cy="132" r="2.4" fill="${elb}"/><circle cx="${60+fr-2}" cy="132" r="2.4" fill="${elb}"/>`;
  else if(ucl===0)arka=`<path d="M${60-fr-4} ${hy-4} Q${60-fr-8} ${hy+36} ${60-fr+2} 136 H${60+fr-2} Q${60+fr+8} ${hy+36} ${60+fr+4} ${hy-4} Q60 ${hy-fh-8} ${60-fr-4} ${hy-4}Z" fill="url(#${id}h)"/>`;
  else arka=`<circle cx="60" cy="${hy-fh-3}" r="7.5" fill="url(#${id}h)"/><circle cx="60" cy="${hy-fh-3}" r="7.5" fill="none" stroke="${sacK}" stroke-width=".4"/>`;
 }
 /* gövde */
 const GOV=kiz?`<path d="M20 140 Q22 108 46 102 Q60 108 74 102 Q98 108 100 140Z" fill="url(#${id}e)"/><path d="M46 102 Q60 116 74 102" fill="none" stroke="${mix(elb,'#ffd890',.5)}" stroke-width="1.6"/>${[0,1,2,3,4].map(i=>`<circle cx="${48+i*6}" cy="${106+Math.sin(i*.8)*4}" r="1.1" fill="#f2c75c"/>`).join('')}`
  :`<path d="M18 140 Q22 106 46 102 Q60 110 74 102 Q98 106 102 140Z" fill="url(#${id}e)"/><path d="M46 102 L60 118 L74 102" fill="none" stroke="${mix(elb,'#ffd890',.55)}" stroke-width="1.6"/><path d="M60 118 V140" stroke="${mix(elb,'#ffd890',.55)}" stroke-width="1"/>${[0,1,2].map(i=>`<circle cx="60" cy="${123+i*6}" r="1.2" fill="#f2c75c"/>`).join('')}`;
 const boyun=`<path d="M52 ${hy+fh-5} L52 104 Q60 109 68 104 L68 ${hy+fh-5}Z" fill="${tenK}"/>`;
 const kulak=[[60-fr,-1],[60+fr,1]].map(([x,d])=>`<ellipse cx="${x+d*.6}" cy="${hy+3}" rx="3.4" ry="4.4" fill="${ten}" stroke="${tenK}" stroke-width=".5"/><ellipse cx="${x+d*.9}" cy="${hy+3.4}" rx="1.4" ry="2.2" fill="${tenK}" opacity=".5"/>`).join('');
 /* yüz */
 const blush=.34-.1*t;
 let yuz=`<ellipse cx="60" cy="${hy}" rx="${fr}" ry="${fh}" fill="url(#${id}t)"/><g clip-path="url(#${id}c)"><rect width="120" height="140" filter="url(#${id}N)" opacity=".1" style="mix-blend-mode:soft-light"/><rect width="120" height="140" fill="url(#${id}K)" style="mix-blend-mode:soft-light"/><ellipse cx="${60-fr*.6}" cy="${gy+7}" rx="${5.4-t}" ry="${3.6-.4*t}" fill="#e8665a" opacity="${blush}" filter="url(#${id}B)"/><ellipse cx="${60+fr*.6}" cy="${gy+7}" rx="${5.4-t}" ry="${3.6-.4*t}" fill="#e8665a" opacity="${blush}" filter="url(#${id}B)"/><ellipse cx="57" cy="${hy-fh*.62}" rx="10" ry="4" fill="#fff" opacity=".12" filter="url(#${id}B)"/><path d="M${60+fr-4} ${hy-6} Q${60+fr} ${hy+8} ${60+fr-5} ${hy+16}" stroke="#2a0c04" stroke-width="3" fill="none" opacity=".1"/></g>`;
 if(r%4===0&&yas>=4)yuz+=[[-5,5],[-2,6.5],[2,6.3],[5,5.2],[-3.2,3.5],[3.6,3.8]].map(([dx,dy])=>`<circle cx="${60+dx}" cy="${gy+dy}" r=".5" fill="#a0603a" opacity=".5"/>`).join('');
 /* gözler */
 const gozler=[[60-gs/2*1.0-.5,-1],[60+gs/2*1.0+.5,1]].map(([x,d])=>`<ellipse cx="${x}" cy="${gy}" rx="${gr*1.0}" ry="${gr*1.0}" fill="#f3ece0"/><circle cx="${x}" cy="${gy+.2}" r="${gr*.84}" fill="url(#${id}i)"/><circle cx="${x}" cy="${gy+.2}" r="${gr*.44}" fill="#0a0604"/><circle cx="${x-gr*.34}" cy="${gy-gr*.34}" r="${gr*.3}" fill="#fff"/><circle cx="${x+gr*.34}" cy="${gy+gr*.36}" r="${gr*.14}" fill="#fff" opacity=".8"/><path d="M${x-gr*1.08} ${gy-.2} Q${x} ${gy-gr*1.5} ${x+gr*1.08} ${gy-.2}" stroke="#1a0c08" stroke-width="${.55+(kiz?.25:0)}" fill="none" stroke-linecap="round" opacity=".85"/>${kiz?`<path d="M${x+d*gr*1.08} ${gy-.4} q${d*1.8} -.2 ${d*2.4} -1.8" stroke="#1a0c08" stroke-width=".5" fill="none" stroke-linecap="round"/>`:''}`).join('');
 const kasY=gy-gr*1.9;const kas=[[60-gs/2-.5,-1],[60+gs/2+.5,1]].map(([x,d])=>`<path d="M${x-d*gr*1.1} ${kasY+.4} Q${x} ${kasY-1.3} ${x+d*gr*1.1} ${kasY+.5}" stroke="${mix(sac,'#000',.2)}" stroke-width="${1.1}" fill="none" stroke-linecap="round" opacity=".85"/>`).join('');
 const nY=gy+gr+2.6;const burun=`<path d="M59 ${nY-3} Q58 ${nY+.6} 59.5 ${nY+1.4} Q60 ${nY+1.8} 60.6 ${nY+1.4}" stroke="${tenK}" stroke-width=".7" fill="none" opacity=".7" stroke-linecap="round"/><ellipse cx="60.2" cy="${nY-2.2}" rx=".9" ry="1.6" fill="#fff" opacity=".22" filter="url(#${id}b)"/>`;
 const mY=hy+fh*.58;const dis=yas>=5&&yas<=9&&r%3===0;
 const agiz=`<path d="M${60-3.6} ${mY-.2} Q60 ${mY+3.6} ${60+3.6} ${mY-.2} Q60 ${mY+1.2} ${60-3.6} ${mY-.2}Z" fill="#6a1c1c"/>${dis?`<rect x="59" y="${mY+.3}" width="2.4" height="1.2" fill="#f6f0e6"/>`:`<path d="M${60-2.8} ${mY+.2} Q60 ${mY+1.8} ${60+2.8} ${mY+.2}" stroke="#f6f0e6" stroke-width=".8" fill="none"/>`}<path d="M${60-3.7} ${mY-.2} Q60 ${mY+4.4} ${60+3.7} ${mY-.2}" stroke="${kiz?'#c8485e':'#a8504a'}" stroke-width=".9" fill="none" stroke-linecap="round"/><ellipse cx="59" cy="${mY+2.4}" rx="1.4" ry=".4" fill="#fff" opacity=".5" filter="url(#${id}b)"/><path d="M${60-4.8} ${mY-1} q.9 .2 1 1 M${60+4.8} ${mY-1} q-.9 .2 -1 1" stroke="${tenK}" stroke-width=".4" fill="none" opacity=".6"/>`;
 /* saç / başlık */
 let bas='';
 const saclik=`<path d="M${60-fr-1.5} ${hy-3} Q${60-fr-2} ${hy-fh-3} 60 ${hy-fh-4.5} Q${60+fr+2} ${hy-fh-3} ${60+fr+1.5} ${hy-3} Q${60+fr-4} ${hy-fh+6} ${60+fr*.2} ${hy-fh+3} Q${60-fr*.4} ${hy-fh+9} ${60-fr+4} ${hy-fh+9} Q${60-fr+1} ${hy-fh+5} ${60-fr-1.5} ${hy-3}Z" fill="url(#${id}h)"/><path d="M${60-fr+6} ${hy-fh-1} Q60 ${hy-fh-5} ${60+fr-8} ${hy-fh-1}" stroke="${sacA}" stroke-width="1.2" fill="none" opacity=".45"/>`;
 if(kiz){bas=saclik+(ucl===2?'':'')+`<path d="M${60-fr-1} ${hy-fh+4} Q60 ${hy-fh-10} ${60+fr+1} ${hy-fh+4}" stroke="${elb}" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="${60+fr-5}" cy="${hy-fh+1}" r="2.2" fill="#f2c75c"/><circle cx="${60+fr-5}" cy="${hy-fh+1}" r=".9" fill="${elb}"/>`;}
 else if(ISL&&yas>=3){bas=`<path d="M${60-fr+1} ${hy-fh+6} Q60 ${hy-fh-11} ${60+fr-1} ${hy-fh+6} Q60 ${hy-fh+2} ${60-fr+1} ${hy-fh+6}Z" fill="${mix('#ffffff',elb,.15)}" stroke="#d8cfb8" stroke-width=".5"/><path d="M${60-fr+4} ${hy-fh+1} H${60+fr-4}" stroke="#c9a24a" stroke-width=".9"/>`+[0,1,2,3,4].map(i=>`<path d="M${60-fr+5+i*(2*fr-10)/4} ${hy-fh+.5} v-5" stroke="#d8cfb8" stroke-width=".3"/>`).join('')+`<path d="M${60-fr-1.5} ${hy-3} Q${60-fr-1} ${hy-fh+4} ${60-fr+3} ${hy-fh+9} Q${60-fr+1} ${hy-5} ${60-fr-1.5} ${hy-3}Z" fill="url(#${id}h)"/><path d="M${60+fr+1.5} ${hy-3} Q${60+fr+1} ${hy-fh+4} ${60+fr-3} ${hy-fh+9} Q${60+fr-1} ${hy-5} ${60+fr+1.5} ${hy-3}Z" fill="url(#${id}h)"/>`;}
 else bas=saclik;
 const ek=`<rect width="120" height="140" fill="url(#${id}V)"/><rect width="120" height="140" filter="url(#${id}N)" opacity=".08" style="mix-blend-mode:overlay"/>`;
 return `<svg viewBox="0 0 120 140" class="portre cocukP">${defs}${s}${arka}<g class="nefes">${GOV}${boyun}${kulak}${yuz}${kas}${gozler}${burun}${agiz}${bas}</g>${ek}<rect width="120" height="140" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="2"/></svg>`;}
window.cocukPortre=cocukPortre;
const yasi=c=>Math.max(1,Math.floor((S.gun-c.dogum)/365));
const kisiP=(c,u)=>{const y=yasi(c),kul=c.kul||SEHIR_KULTUR(c.c||S.sehir||'istanbul');return y>=15?portre({tip:c.cins==='k'?'kiz':'delikanli',kul,seed:'c'+c.ad+c.dogum,yas:y,uid:u}):cocukPortre({ad:c.ad,cins:c.cins,yas:y,kul,seed:'c'+c.ad+c.dogum,uid:u});};
const kart=c=>`<div class="cprk"><div class="cprs">${kisiP(c,'k')}</div><b>${esc(c.ad)}</b><small>${yasi(c)} yaşında</small></div>`;
/* ana oyun aile sayfası */
const _ah=aileHTML;aileHTML=function(){let h=_ah.apply(this,arguments);try{const C=S.cocuklar||[];if(C.length)h+=`<div class="cprow">${C.map(kart).join('')}</div>`;}catch(e){}return h;};
/* gizli aile hub'ı: çocuk kartlarının başına portre */
if(window.__as9){const X=window.__as9;const _ai=X.aileHTML;if(_ai)X.aileHTML=function(){let h=_ai.apply(this,arguments);try{(S.cocuklar||[]).forEach(c=>{const esc2=esc(c.ad);h=h.replace(new RegExp('<b>(?:👧|👦) '+esc2.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'</b>'),`<span class="cprm">${kisiP(c,'m')}</span><b>${esc2}</b>`);});}catch(e){}return h;};
 X.cprHTML=function(g){try{return `<span class="cprm">${kisiP(g,'g')}</span>`;}catch(e){return '';}};}
if(typeof document!=='undefined'&&document.createElement&&document.head&&document.head.appendChild){const st=document.createElement('style');st.textContent=`.cprow{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}.cprk{width:84px;text-align:center}.cprs{width:84px;height:98px;border-radius:10px;overflow:hidden;border:1px solid #c9a24a;box-shadow:0 2px 8px #0008}.cprs svg,.cprm svg{width:100%;height:100%;display:block}.cprk b{display:block;font-size:.8rem;margin-top:3px}.cprk small{display:block;opacity:.7;font-size:.68rem}.cprm{float:left;width:52px;height:61px;margin:0 10px 4px 0;border-radius:8px;overflow:hidden;border:1px solid #c9a24a}`;document.head.appendChild(st);}
})();

/* ================= ADIM 106+107: ÇİZİLMİŞ (GERÇEKÇİ) PORTRELER ================= */
(function(){
if(typeof window==='undefined'||window.__img106)return;window.__img106=1;
const IMG={"kanuni-suleyman": "01_kanuni_sultan_suleyman", "sehzade-mustafa": "02_sehzade_mustafa", "mimar-sinan": "03_mimar_sinan", "ebussuud-efendi": "04_ebussuud_efendi", "mihrimah-sultan": "05_mihrimah_sultan", "sokollu-mehmed": "06_sokollu_mehmed_pasa", "matrakci-nasuh": "07_matrakci_nasuh", "piri-reis": "08_piri_reis", "fuzuli-sair": "09_fuzuli", "michelangelo-b": "10_michelangelo_buonarroti", "tiziano-v": "11_tiziano_vecellio", "cellini-b": "12_benvenuto_cellini", "cosimo-medici": "13_i_cosimo_de_medici", "andrea-doria": "14_andrea_doria", "nostra-damus": "15_nostradamus", "henri-ii": "16_ii_henri", "caterina-medici": "17_catherine_de_medici", "ivan-grozny": "18_iv_i_van", "sah-tahmasp": "19_sah_tahmasp", "ferdinand-i": "20_i_ferdinand", "zygmunt-august": "21_ii_zygmunt_august", "devlet-giray": "22_devlet_giray", "hans-sachs": "23_hans_sachs", "edirne_sahisMimar Davud Ağa": "24_mimar_davud_aga", "selanik_sahisMoşe Almosnino": "25_mose_almosnino", "belgrad_sahisSokollu Mehmed Paşa": "26_sokollu_mehmed_pasa", "bursa_sahisŞeyh Üftâde": "27_seyh_uftade", "izmir_sahisTurgut Reis": "28_turgut_reis", "ankara_sahisAziz Mahmud Hüdâyî": "29_aziz_mahmud_hudayi", "konya_sahisMevlevî Postnişini": "30_mevlevi_postnisini", "halep_sahisİbn el-Hanbelî": "31_i_bn_el_hanbeli", "sam_sahisTakiyüddin": "32_takiyuddin", "kudus_sahisKudüs Kustosu": "33_kudus_kustosu", "erzurum_sahisİskender Paşa": "34_i_skender_pasa", "trabzon_sahisHasan Reis": "35_hasan_reis", "sofya_sahisSofyalı Bâlî Efendi": "36_sofyali_bali_efendi", "kefe_sahisKefeli Hacı Hüseyin": "37_kefeli_haci_huseyin", "azak_sahisAzak Beyi": "38_azak_beyi", "budin_sahisArslan Paşa": "39_arslan_pasa", "zara_sahisZara Podestà'sı": "40_zara_podest_si", "kandiye_sahisDomenikos Theotokopoulos": "41_domenikos_theotokopoulos", "prag_sahisMordekay Maisel": "42_mordekay_maisel", "novgorod_sahisBaşpiskopos Pimen": "43_baspiskopos_pimen", "smolensk_sahisSmolensk Voyvodası": "44_smolensk_voyvodasi", "orkapi_sahisPerekop Kapıcıbaşısı": "45_perekop_kapicibasisi", "tebriz_sahisSâdıkî Bey": "46_sadiki_bey", "kazvin_sahisI. Tahmasb": "47_i_tahmasb", "isfahan_sahisGıyâseddin Ustası": "48_giyaseddin_ustasi", "erdebil_sahisErdebil Dergâh Şeyhi": "49_erdebil_dergah_seyhi", "hemedan_sahisBayram Han": "50_bayram_han", "resht_sahisMirza Ipekçi": "51_mirza_ipekci", "napoli_sahisGiambattista della Porta": "52_giambattista_della_porta", "lyon_sahisLouise Labé": "53_louise_lab", "varsova_sahisJan Kochanowski": "54_jan_kochanowski", "lviv_sahisİvan Fedorov": "55_i_van_fedorov", "kazan_sahisKazan Molla": "56_kazan_molla", "nijni_sahisGrigori Stroganov": "57_grigori_stroganov", "yaroslavl_sahisYaroslavl Tüccarı": "58_yaroslavl_tuccari", "pskov_sahisBaşrahip Kornili": "59_basrahip_kornili", "ryazan_sahisRyazan Sınır Voyvodası": "60_ryazan_sinir_voyvodasi", "vologda_sahisAnthony Jenkinson": "61_anthony_jenkinson", "hacitarhan_sahisHacıtarhan Hanı": "62_hacitarhan_hani", "saraycik_sahisİsmail Bey": "63_i_smail_bey", "wilno_sahisMikołaj Radziwiłł": "64_miko_aj_radziwi", "kiev_sahisKonstantin Ostrogski": "65_konstantin_ostrogski", "minsk_sahisSimon Budny": "66_simon_budny", "danzig_sahisDanzig Patriği": "67_danzig_patrigi", "poznan_sahisPoznan Kuyumcusu": "68_poznan_kuyumcusu", "konigsberg_sahisPrusya Dükü Albrecht": "69_prusya_duku_albrecht", "riga_sahisGotthard Kettler": "70_gotthard_kettler"};window.__IMG=IMG;
window.__PORIMG=IMG;
const KUL=['osm','saf','kir','mos','ven','ita','alm','fra','leh'];
const kk=k=>KUL.indexOf(k)>=0?k:'osm';
function tip2(o){const t=o.tip,y=o.yas;
 if(t==='padisah')return 'hukumdar';if(t==='lord')return 'lord';
 if(t==='tuccar')return (y!=null&&y>=65)?'yasli_erkek':'tuccar';
 if(t==='hanci')return 'yasli_erkek';
 if(t==='kiz')return (y!=null&&y>=45)?'yasli_kadin':'genc_kadin';
 if(t==='dul')return (y!=null&&y>=45)?'yasli_kadin':'genc_kadin';
 if(t==='delikanli')return (y!=null&&y>=55)?'yasli_erkek':'genc_erkek';
 return null;}
function sar(k,ruh,sd,yuz){
 const h=(typeof tohum==='function'?tohum(sd||k):0)>>>0,v=(h>>>3)%4,flip=!!(v&1)&&!yuz,zoom=(v&2)&&!yuz;
 let ek='';
 if(ruh==='kizgin')ek='<rect width="120" height="140" fill="#b01010" opacity=".16"/><rect width="120" height="140" fill="url(#pi6k)" />';
 else if(ruh==='mutlu')ek='<rect width="120" height="140" fill="#ffd890" opacity=".1"/>';
 else if(ruh==='utangac')ek='<rect width="120" height="140" fill="#ff7a8a" opacity=".08"/>';
 const tr=(flip?'translate(120 0) scale(-1 1) ':'')+(zoom?'translate(-5.4 -2) scale(1.09)':'');
 const im=`<image href="por/${k}.jpg" x="0" y="0" width="120" height="140" preserveAspectRatio="xMidYMid slice"/>`;
 return `<svg viewBox="0 0 120 140" class="portre portreImg"><defs><radialGradient id="pi6k" cx=".5" cy=".45" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#400" stop-opacity=".55"/></radialGradient></defs><g class="nefes">${tr?`<g transform="${tr.trim()}">${im}</g>`:im}</g>${ek}</svg>`;}
const _p=portre;
portre=function(o){o=o||{};const sd=o.seed||'';let k=IMG[sd];
 if(!k&&sd.indexOf('Sokollu Mehmed')>=0)k=IMG['sokollu-mehmed'];
 if(k)return sar(k,o.ruh||'notr',sd,true);
 if(sd.indexOf('oyuncu-')===0){const kadin=o.tip==='kiz',fi=o.fi||((typeof S!=='undefined'&&S&&S.gorunum&&S.ad&&sd==='oyuncu-'+S.ad&&S.gorunum.fi)||(((typeof tohum==='function'?tohum(sd):0)>>>0)%3+1));
  return sar('oyuncu_'+kk(o.kul)+'_'+(kadin?'kadin':'erkek')+'_'+['1_acik_ten','2_esmer_ten','3_koyu_ten'][(fi-1)%3],o.ruh||'notr',sd,true);}
 if(o.tip==='haydut')return sar('haydut_haydut',o.ruh||'notr',sd);
 if(o.tip==='reis')return sar('haydut_reis',o.ruh||'notr',sd);
 const t=tip2(o);if(!t)return _p.apply(this,arguments);
 return sar(kk(o.kul)+'_'+t,o.ruh||'notr',sd);};
window.__cocukImg=function(o){const y=o.yas==null?8:o.yas;if(y<4)return sar('bebek_'+kk(o.kul)+'_'+(o.cins==='k'?'kiz':'erkek'),'notr',(o.seed||o.ad||'c')+'',true);
 return sar(kk(o.kul)+'_cocuk_'+(o.cins==='k'?'kiz':'erkek'),'notr',(o.seed||o.ad||'c')+'');};

/* karakter yaratma: yüz seçimi (3 hazır yüz) */
const _gr=gorRast;gorRast=function(){_gr.apply(this,arguments);S.gorunum.fi=1+Math.floor(Math.random()*3);};
const _gh=gorHTML;gorHTML=function(){gorunum();if(!S.gorunum.fi)S.gorunum.fi=1+Math.floor(Math.random()*3);
 const kadin=S.cins==='kadin',kul=S.civ?S.civ.k:'osm',ad=['Açık ten','Esmer ten','Koyu ten'];
 const thumb=i=>`<button class="yuzb ${S.gorunum.fi===i?'on':''}" data-a="gor" data-k="fi" data-v="${i}" style="padding:0;border:2px solid ${S.gorunum.fi===i?'#d4a84a':'#4a3a22'};border-radius:10px;background:#000;width:30%;overflow:hidden;position:relative"><svg viewBox="0 0 120 140" style="display:block;width:100%"><image href="por/oyuncu_${kk(kul)}_${kadin?'kadin':'erkek'}_${['1_acik_ten','2_esmer_ten','3_koyu_ten'][i-1]}.jpg" width="120" height="140" preserveAspectRatio="xMidYMid slice"/></svg><small style="position:absolute;left:0;right:0;bottom:0;background:#000a;color:#fff;font-size:11px;padding:2px 0">${ad[i-1]}</small></button>`;
 return `<div class="gorkutu"><div class="gorprt">${oyuncuPortre('notr','gk')}<button class="mini" data-a="gorRast">🎲 Rastgele</button></div><div class="gorsag"><h4>Yüzünü seç</h4><div style="display:flex;gap:6px;justify-content:space-between">${[1,2,3].map(thumb).join('')}</div><p class="note">Bu yüz; envanterde, düğünde, sohbetlerde ve ara sahnelerde seninle olacak.</p></div></div>`;};
})();

/* ADIM 110/111: eylem sonrası sayfa kaymasın — tıklanan düğme ekranda aynı yerde kalacak şekilde ayarlanır */
(function(){
if(typeof window==='undefined'||typeof window.scrollY!=='number'||window.__scr110)return;window.__scr110=1;
const sig=()=>{try{return [S.ekran,S.mod,S.panel,S.sehir,UI.sekme,!!S.savas,!!S.aktif,!!S.enc,!!S.duello,!!S.kusatma,!!S.dugun,!!S.mola,!!S.hikayeKart,S.acik].join('|');}catch(e){return '';}};
let anc=null;
const selOf=el=>{let s='';for(const k in el.dataset)s+='['+'data-'+k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())+'="'+String(el.dataset[k]).replace(/"/g,'\\"')+'"]';return s;};
document.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-a]'):null;
 if(!t){anc=null;return;}try{anc={sel:selOf(t),top:t.getBoundingClientRect().top,y:window.scrollY,t:Date.now()};}catch(er){anc=null;}},true);
const _r=render;
render=function(){const y=window.scrollY,s0=sig(),a=anc&&Date.now()-anc.t<400?anc:null;
 const r=_r.apply(this,arguments);
 if(y>0&&sig()===s0){
  const fix=()=>{let ty=y;if(a){try{const el=document.querySelector(a.sel);if(el)ty=window.scrollY+(el.getBoundingClientRect().top-a.top);}catch(e){}}
   ty=Math.max(0,Math.round(ty));if(Math.abs(window.scrollY-ty)>1)window.scrollTo(0,ty);};
  fix();requestAnimationFrame(fix);setTimeout(fix,120);}
 return r;};
})();

/* ================= ADIM 111: ARKA SOKAK GELİŞTİRMESİ — yankesicilik sekmesi · lord eşine erken yaklaşma · sokaktan isyan ================= */
(function(){
if(typeof window==='undefined'||window.__sk111)return;window.__sk111=1;
const Y=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.bilgi=y.bilgi||{};y.lider=y.lider||{};y.cete=y.cete||{};return y;};
const heat=n=>{const y=Y();y.heat=clamp(y.heat+n,0,100);};
const gn=()=>S.gun||0;
const bb=c=>CITY_EK[c].b;
const cete=c=>{const y=Y();if(!y.cete[c]){const h=tohum('cete85'+c),L=kulIsim(c).h;y.cete[c]={lider:L[h%L.length],n:7+bb(c)*5+(h>>>5)%8,il:0,tefeci:(h>>>9)%2===0,son:-9};}return y.cete[c];};
const rr=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const bar=(v,col,ad)=>`<div style="margin:3px 0"><small style="color:var(--muted)">${ad} ${Math.round(v)}/100</small><div style="height:7px;border-radius:4px;background:#0006"><div style="height:7px;border-radius:4px;width:${clamp(v,0,100)}%;background:${col}"></div></div></div>`;
const ISY=c=>{S.isyan111=S.isyan111||{};return S.isyan111[c]=S.isyan111[c]||{ates:0,hazir:0,son:-9};};

/* ---------------- YANKESİCİLİK ---------------- */
const HEDEF=window.__HEDEF112=[
 {k:'halk',ad:'Pazar kalabalığı',ik:'🧺',b:.42,od:[30,90],ce:40,dm:6,hs:3,not:'Az riskli, az kazançlı.'},
 {k:'tuccar',ad:'Şişman tüccarın kesesi',ik:'💰',b:.30,od:[110,260],ce:90,dm:12,hs:6,not:'Adamları yakalarsa sert döver.'},
 {k:'asker',ad:'Sarhoş askerin kemeri',ik:'🪖',b:.24,od:[160,340],ce:120,dm:18,hs:8,not:'Kılıçlı biri; yakalanmak pahalı.'},
 {k:'soylu',ad:'Soylunun maiyeti',ik:'👑',b:.16,od:[320,700],ce:250,dm:22,hs:14,lord:-12,nam:1,not:'Büyük kese; yakalanırsan lord duyar.'}];
function cepSans(h,c){const y=Y();return clamp(h.b+(S.beceri.izsurme||0)/600+(S.beceri.ticaret||0)/2500+y.saygi/500-y.heat/350,.06,.85);}
function cepYap(k){const c=S.sehir,y=Y(),h=HEDEF.find(x=>x.k===k);if(!h||!y.bilgi.cep||S.aktif)return null;
 if(h.nam&&nam()<h.nam)return null;
 y.cepGun=y.cepGun===gn()?y.cepGun:gn();y.cepSay=(y.cepGunKey===gn())?y.cepSay:0;y.cepGunKey=gn();
 if((y.cepSay||0)>=3)return '🕵 Bugün üç kere denedin; mahalle seni tanımaya başladı. Yarın yine dene.';
 if(y.heat>=90)return '🚨 Aranman çok yüksek; her köşede göz var. Önce ortalık yatışsın.';
 y.cepSay=(y.cepSay||0)+1;
 const p=cepSans(h,c);
 if(Math.random()<p){const g=Math.round(rr(h.od[0],h.od[1])*(0.7+bb(c)*0.3));S.para+=g;heat(h.hs);y.saygi++;kazan('izsurme',h===HEDEF[0]?2:4);
  return `${h.ik} ${h.ad}: kalabalıkta bir omuz, bir bıçak, bir an... Kese cebinde. +${fmt(g)} akçe. (aranma +${h.hs})`;}
 const ce=Math.min(S.para,h.ce);S.para-=ce;S.can=Math.max(5,(S.can??100)-h.dm);heat(h.hs*2);
 let ek='';if(h.lord){S.lordIliski[c]=clamp((S.lordIliski[c]||0)+h.lord,0,100);ek=` ${CITY_EK[c].lord} olayı duydu; ilişkiniz bozuldu.`;}
 return `🚨 ${h.ad}: elin yakalandı! Dayak yedin (can −${h.dm}) ve ${fmt(ce)} akçe ceza ödedin. (aranma +${h.hs*2})${ek}`;}
function cepHTML(){const c=S.sehir,y=Y(),mes=!!S.aktif;
 if(!y.bilgi.cep)return `<div class="sec"><h4>👛 Yankesicilik</h4><p class="note">Bu işi bilmiyorsun. Önce <b>📜 Yasak bilgi</b> sekmesinden Yankesicilik dersi almalısın (350 akçe).</p><div class="chips"><button class="chip" data-a="krl" data-t="y85" data-k="sek" data-v="bilgi">📜 Yasak bilgiye git</button></div></div>`;
 const kal=3-((y.cepGunKey===gn()?y.cepSay:0)||0);
 return `<div class="sec"><h4>👛 Yankesicilik</h4><p class="note">Kalabalığın içinde kimin cebinin dolu, kimin gözünün açık olduğunu biliyorsun. Başarı şansı <b>izsürme</b> ve <b>ticaret</b> becerine, <b>saygına</b> bağlı; aranman yükseldikçe düşer. Günde en çok 3 deneme. Bugün kalan: <b>${kal}</b>.</p>
 <div class="chips">${HEDEF.map(h=>{const p=Math.round(cepSans(h,c)*100),kil=h.nam&&nam()<h.nam;return `<button class="chip" data-a="mg112" data-g="cep" data-h="${h.k}" ${mes||kal<=0||kil||y.heat>=90?'disabled':''}>${h.ik} ${h.ad} · şans ≈ %${p}<small>${kil?'Nam '+NAM[h.nam].ad+' gerek.':`Kazanç ~${h.od[0]}–${h.od[1]} akçe · ${h.not}`}</small></button>`;}).join('')}</div></div>`;}

/* ---------------- SOKAKTAN İSYAN ---------------- */
function isyanGuc(c){const y=Y(),C=cete(c),I=ISY(c);const P=C.n*5+I.ates*1.5+I.hazir*2+y.saygi*0.5+orduSay()*1.2;const G=Math.round(sehirGarnizon(c)*0.35)+40;return {P,G,p:clamp(P/(P+G),.1,.88)};}
function isyanHTML(){const c=S.sehir,y=Y(),C=cete(c),I=ISY(c),mes=!!S.aktif,sahip=sahipOf(c);
 if(sahip==='oyuncu')return `<div class="sec"><h4>🔥 Sokak isyanı</h4><p class="note">${CITIES[c].ad} zaten senin. Halk seni ayakta tutuyor.</p></div>`;
 const L=!!y.lider[c],gs=isyanGuc(c),sart=[[L,'Çetenin başındasın'],[C.n>=10,`En az 10 çete adamı (${C.n})`],[I.ates>=50,`Halkın öfkesi 50 (${Math.round(I.ates)})`],[I.hazir>=40,`Silah hazırlığı 40 (${Math.round(I.hazir)})`],[y.heat<=80,'Aranma 80 altında'],[(S.can??100)>40,'Canın 40 üstünde']];
 const hazir=sart.every(s=>s[0]);
 return `<div class="sec"><h4>🔥 Sokak isyanı — ${CITIES[c].ad}</h4><p class="note">Surlar yerine sokaklar: halkı fısıltıyla ısıt, çetene silah dağıt, bir gece fenerleri aynı anda söndür. ${KUL_AD[sahip]} garnizonu içerden çökerse şehir senin olur. Başarısız olursan çete dağılır, sen de yaralanırsın.</p>
 ${bar(I.ates,'#d8483a','🔥 Halkın öfkesi')}${bar(I.hazir,'#6a8fd8','🗡 Silah hazırlığı')}${bar(clamp(C.n*4,0,100),'#8a7a5a',`🏴 Çete gücü (${C.n} adam)`)}
 <div class="chips"><button class="chip" data-a="sk111" data-k="ayak" ${mes||I.son===gn()||S.para<120?'disabled':''}>📣 Mahalleyi ayağa kaldır · 120 akçe<small>Meyhane ve hamam köşelerinde fısıltı. Öfke +12 civarı. Günde bir.</small></button>
 <button class="chip" data-a="sk111" data-k="silah" ${mes||!L||S.para<250||I.hazir>=100?'disabled':''}>🗡 Çeteye silah dağıt · 250 akçe<small>${L?'Hazırlık +15; aranma +8.':'Çetenin başında olmalısın.'}</small></button></div>
 <p class="muted">${sart.map(s=>`${s[0]?'✅':'⬜'} ${s[1]}`).join('<br>')}</p>
 <p class="note">Tahmini başarı şansı: <b>%${Math.round(gs.p*100)}</b> (senin gücün ${Math.round(gs.P)} / içerdeki savunma ${Math.round(gs.G)})</p>
 <div class="chips"><button class="chip savasac" data-a="sk111" data-k="baslat" ${mes||!hazir?'disabled':''}>🔥 İsyanı başlat<small>Şehri ele geçirme şansı. Kaybedersen çetenin yarısını ve canını yitirirsin.</small></button></div></div>`;}
function isyanYap(k){const c=S.sehir,y=Y(),C=cete(c),I=ISY(c);if(S.aktif||sahipOf(c)==='oyuncu')return null;
 if(k==='ayak'){if(I.son===gn()||S.para<120)return null;S.para-=120;I.son=gn();const g=Math.round(12+(S.beceri.hitabet||0)/80+Math.random()*4);I.ates=clamp(I.ates+g,0,100);heat(5);kazan('hitabet',3);return `📣 Meyhanelerde, hamam köşelerinde, çeşme başlarında fısıldadın. Halkın öfkesi arttı (+${g}). Aranma +5.`;}
 if(k==='silah'){if(!y.lider[c]||S.para<250||I.hazir>=100)return null;S.para-=250;I.hazir=clamp(I.hazir+15,0,100);heat(8);return `🗡 Çete adamlarına kılıç, pala ve hançer dağıttın. Hazırlık ${Math.round(I.hazir)}/100. Aranma +8.`;}
 if(k==='baslat'){if(!y.lider[c]||C.n<10||I.ates<50||I.hazir<40||y.heat>80||(S.can??100)<=40)return null;
  const gs=isyanGuc(c),eski=sahipOf(c);
  if(Math.random()<gs.p){const kayip=Math.round(C.n*0.3);C.n=Math.max(5,C.n-kayip);y.saygi+=40;itibarEkle(60);heat(-Math.min(30,y.heat));
   Object.keys(CITIES).filter(k2=>sahipOf(k2)===eski).forEach(k2=>S.lordIliski[k2]=clamp((S.lordIliski[k2]||0)-20,0,100));
   const m=fethet(c);try{if(S.mulk&&S.mulk[c])S.mulk[c].huzur=70;}catch(e){}delete S.isyan111[c];
   return `🔥 Gece yarısı fenerler aynı anda söndü. Sokaklardan çıkan kalabalık kapıları kırdı; garnizon içerden çöktü. ${m} (çeteden ${kayip} adam kaybettin; halk seni hâlâ destekliyor.)`;}
  C.n=Math.max(3,Math.round(C.n*0.5));S.can=Math.max(5,(S.can??100)-30);S.para=Math.max(0,S.para-Math.min(S.para,500));heat(30);I.ates=0;I.hazir=Math.floor(I.hazir/2);S.lordIliski[c]=0;
  let ek='';if(Math.random()<.5){delete y.lider[c];ek=' Çetenin başındaki yerini de kaybettin.';}
  return `💥 İsyan sönük başladı; garnizon önceden uyarılmıştı. Çetenin yarısı kırıldı, sen yaralı halde kaçtın (can −30, 500 akçe kaybı, aranma +30).${ek}`;}
 return null;}

/* ---------------- ARAYÜZ ---------------- */
const SEK=[['isyan','🔥 Sokak isyanı']];
const _pi=panelIcerik;
PANEL_ON.push(k=>{if(k==='arka'&&UI.arkaSek==='cep')UI.arkaSek='bilgi';});PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;
 try{if((UI.arkaSek||'dovus')==='bilgi'&&Y().bilgi.cep){const q=h.lastIndexOf('</div>');h=h.slice(0,q)+cepHTML()+h.slice(q);}}catch(e){}
 const sk=UI.arkaSek||'dovus',my=SEK.some(s=>s[0]===sk);
 const btns=SEK.map(([v,a])=>`<button class="${sk===v?'on':''}" data-a="krl" data-t="y85" data-k="sek" data-v="${v}">${a}</button>`).join('');
 const i=h.indexOf('<div class="seg wrap">');
 if(i<0)return h;const j=h.indexOf('</div>',i);
 let out=h.slice(0,j)+btns+h.slice(j);
 if(my){/* seçili sekme bizimse: orijinal içeriği (çete sekmesi) atıp kendi içeriğimizi koy */
  const a=out.indexOf('</div>',out.indexOf('<div class="seg wrap">'))+6;
  out=out.slice(0,a)+`<div class="${UI.arkaAnim?'arkain':''}">`+(sk==='cep'?cepHTML():isyanHTML())+'</div>';
  /* 'on' vurgusunu düzelt: orijinaldeki seçili düğmeyi kaldır */
  const s0=out.indexOf('<div class="seg wrap">'),s1=out.indexOf('</div>',s0);
  out=out.slice(0,s0)+out.slice(s0,s1).replace(/class="on" data-a="krl" data-t="y85" data-k="sek" data-v="(?!cep|isyan)/g,'class="" data-a="krl" data-t="y85" data-k="sek" data-v="')+out.slice(s1);}
 return out;}});
const _kt=krlTik;
krlTik=function(a,b){if(a==='sk111'){const d=b.dataset;yap(()=>{try{return d.k==='cep'?cepYap(d.h):isyanYap(d.k);}catch(e){if(window.console)console.error('sk111',e);return null;}});return true;}return _kt.apply(this,arguments);};

/* ---------------- LORDUN EŞİ: erken seviyede kolaylaştırma ---------------- */
const X=window.__as9;
if(false&&X&&X.eylem){const _e=X.eylem;
 X.eylem=function(e,key){const A=S.ask9||{},s=(A.sv||{})[key];
  if(s&&s.tur==='lord'&&nam()<2&&(S.sehir===s.c)&&!S.aktif&&!S.savas&&!S.duello&&!S.enc){
   if(e==='tanis'&&nam()<1){s.tanis=true;s.gonul=(s.gonul||0)+10;s.risk=(s.risk||0)+2;
    S.aw={tip:'sonuc',sahne:'gece',m:`Arka sokaktan bir dellâl kadın aracı oldu: ${s.ad} bir pazar günü cariyeleriyle çıktığında göz göze geldiniz. Namın yok ama gözün keskin; ${s.kim} olduğunu biliyorsun. Bu oyun tehlikeli ama kapı aralandı. (gönül +10)`,ba:'Devam',don:'kisi',key};kaydet();render();window.scrollTo(0,0);return;}
   if(e==='mektup'||e==='hediye'){const g0=s.gonul;const r=_e.apply(this,arguments);
    if(s.gonul>g0){const ek=6;s.gonul=clamp(s.gonul+ek,0,100);if(S.aw&&S.aw.m){S.aw.m+=` (acemi şansı: gönül +${ek})`;render();}}return r;}
   if(e==='bulus'&&s.gonul>=30&&s.gonul<40){const g0=s.gonul,d=40-g0;s.gonul=40;const r=_e.apply(this,arguments);s.gonul=Math.max(0,s.gonul-d);return r;}
  }
  return _e.apply(this,arguments);};}
})();

/* ================= ADIM 112: YASAK BİLGİ MİNİ OYUNLARI + GİZLİ İŞLER KAPISI (lordun eşiyle salonda tanışma) ================= */
(function(){
if(typeof window==='undefined'||window.__mg112)return;window.__mg112=1;
const Y=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.bilgi=y.bilgi||{};return y;};
const heat=n=>{const y=Y();y.heat=clamp(y.heat+n,0,100);};
const gn=()=>S.gun||0;
const rr=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const bb=c=>CITY_EK[c].b;
const A9=()=>window.__as9.A9();

/* ---------------- OVERLAY ÇATISI ---------------- */
let OV=null,STOP=[];
function temizle(){STOP.forEach(f=>{try{f();}catch(e){}});STOP=[];}
function kapat(){temizle();if(OV&&OV.parentNode)OV.parentNode.removeChild(OV);OV=null;}
function css(){if(document.getElementById('mg112css'))return;const s=document.createElement('style');s.id='mg112css';
 s.textContent=`#mg112{position:fixed;inset:0;z-index:99999;background:rgba(8,6,4,.94);display:flex;align-items:center;justify-content:center;padding:14px;font-family:inherit;color:#f0e2c4;-webkit-user-select:none;user-select:none;touch-action:manipulation}
#mg112 .mgp{width:100%;max-width:420px;background:#2b2118;border:2px solid #8a6a3a;border-radius:14px;padding:16px;box-shadow:0 8px 40px #000a}
#mg112 h3{margin:0 0 4px;font-size:19px;color:#f3d48a}
#mg112 .mgs{font-size:13px;opacity:.85;margin:0 0 12px;line-height:1.4}
#mg112 .mgb{display:block;width:100%;min-height:58px;margin-top:10px;border-radius:12px;border:2px solid #c9a35a;background:#6a4a22;color:#fff3d6;font-size:19px;font-weight:700;touch-action:manipulation}
#mg112 .mgb:active{background:#8a6330}
#mg112 .mgb.g{background:#2f3a2a;border-color:#6a8a4a;min-height:44px;font-size:15px}
#mg112 .mgb.x{background:transparent;border-color:#6a5a44;min-height:40px;font-size:15px;font-weight:400;opacity:.8}
#mg112 .mgbar{position:relative;height:38px;border-radius:10px;background:#120d08;border:1px solid #6a5a44;overflow:hidden;margin:10px 0}
#mg112 .mgz{position:absolute;top:0;bottom:0;background:#4f9a47aa;border-left:2px solid #7ad06a;border-right:2px solid #7ad06a}
#mg112 .mgm{position:absolute;top:0;bottom:0;width:6px;background:#ffe9a8;box-shadow:0 0 8px #ffe9a8}
#mg112 .mgbig{font-size:54px;text-align:center;margin:8px 0;min-height:70px}
#mg112 .mgrow{display:flex;gap:8px}
#mg112 .mgrow .mgb{margin-top:6px;min-height:64px;font-size:28px}
#mg112 .mgpg{height:14px;border-radius:7px;background:#120d08;overflow:hidden;margin:8px 0}
#mg112 .mgpg i{display:block;height:14px;background:#d8a83a;width:0}
#mg112 input[type=range]{width:100%;height:36px}
#mg112 .mgl{display:flex;justify-content:space-between;font-size:15px;margin-top:6px}`;
 document.head.appendChild(s);}
function acik(baslik,aciklama){css();kapat();OV=document.createElement('div');OV.id='mg112';
 OV.innerHTML=`<div class="mgp"><h3></h3><p class="mgs"></p><div class="mga"></div></div>`;
 OV.querySelector('h3').textContent=baslik;OV.querySelector('.mgs').textContent=aciklama;document.body.appendChild(OV);return OV.querySelector('.mga');}
function mk(par,html){const d=document.createElement('div');d.innerHTML=html;const e=d.firstElementChild;par.appendChild(e);return e;}
function dugme(par,metin,fn,cls,hizli){const b=document.createElement('button');b.className='mgb '+(cls||'');b.textContent=metin;
 if(hizli){b.addEventListener('pointerdown',e=>{e.preventDefault();fn(e);});}else b.addEventListener('click',fn);par.appendChild(b);return b;}
function sonuc(A,skor,metin,cb){temizle();A.innerHTML='';
 mk(A,`<div class="mgbig">${skor===2?'🌟':skor===1?'✅':'💥'}</div>`);
 const p=mk(A,`<p class="mgs" style="text-align:center;font-size:15px"></p>`);p.textContent=metin;
 dugme(A,'Devam',()=>{kapat();cb(skor);});}
function raf(fn){let on=true,t0=null,son=0;const d=t=>{if(!on)return;if(t0===null){t0=t;son=t;}const dt=Math.min(.05,(t-son)/1000);son=t;fn(dt,(t-t0)/1000);requestAnimationFrame(d);};requestAnimationFrame(d);STOP.push(()=>{on=false;});}
function zamanla(fn,ms){const h=setTimeout(fn,ms);STOP.push(()=>clearTimeout(h));return h;}

/* ---------------- 1) KİLİT: zamanlama çubuğu ---------------- */
function gKilit(A,o,cb){
 const w=clamp(15+(S.beceri.izsurme||0)/30+(S.beceri.zanaat||0)/50-(o.d||0)*3,11,30);
 let pins=0,hata=0,pos=0,yon=1,zs=0;
 const bilgi=mk(A,`<div class="mgl"><span id="mkp">🔩 Pim 0/3</span><span id="mkh">❌ 0/2</span></div>`);
 const bar=mk(A,`<div class="mgbar"><div class="mgz"></div><div class="mgm"></div></div>`);
 const z=bar.querySelector('.mgz'),m=bar.querySelector('.mgm');
 const yeniZ=()=>{zs=rr(8,Math.round(92-w));z.style.left=zs+'%';z.style.width=w+'%';};yeniZ();
 raf(dt=>{const sp=50+pins*22+(o.d||0)*10;pos+=yon*sp*dt;if(pos>=100){pos=100;yon=-1;}if(pos<=0){pos=0;yon=1;}m.style.left=`calc(${pos}% - 3px)`;});
 let bitti=false;
 dugme(A,'🗝 ÇEVİR',()=>{if(bitti)return;
  if(pos>=zs&&pos<=zs+w){pins++;A.querySelector('#mkp').textContent=`🔩 Pim ${pins}/3`;if(pins>=3){bitti=true;sonuc(A,hata===0?2:1,hata===0?'Üç pim da tek seferde yerine oturdu. Kilit usulca açıldı.':'Biraz zorlandın ama kilit açıldı.',cb);}else yeniZ();}
  else{hata++;A.querySelector('#mkh').textContent=`❌ ${hata}/2`;if(hata>=2){bitti=true;sonuc(A,0,'Tel kırıldı, kilit sıkıştı. Gürültü yükseldi!',cb);}}},'',true);
}

/* ---------------- 2) YANKESİCİLİK: bakmıyorken uzan ---------------- */
function gCep(A,o,cb){
 const d=o.d||1,beceri=((S.beceri.izsurme||0)/400);
 let ilerle=0,tut=false,bakiyor=false,uyar=false,kal=rr(10,16)/10,gecen=0,bitti=false;
 const gz=mk(A,`<div class="mgbig"></div>`);
 const pg=mk(A,`<div class="mgpg"><i></i></div>`);const pi=pg.querySelector('i');
 const durum=()=>{gz.textContent=bakiyor?'👀':uyar?'😒':'😴';gz.style.filter=bakiyor?'drop-shadow(0 0 10px #e04a3a)':uyar?'drop-shadow(0 0 10px #e0a63a)':'none';};durum();
 const ac=mk(A,`<p class="mgs" style="text-align:center"></p>`);
 const yaz=()=>{ac.textContent=bakiyor?'BAKIYOR! Elini çek!':uyar?'Dönmek üzere... dikkat!':'Bakmıyor — basılı tut ve uzan.';};yaz();
 raf((dt,t)=>{if(bitti)return;gecen=t;kal-=dt;
  if(kal<=0){if(bakiyor){bakiyor=false;kal=(rr(16,28)/10)/(0.8+d*0.3);}else{bakiyor=true;kal=rr(8,15)/10*(0.9+d*0.15);}uyar=false;}
  else if(!bakiyor&&kal<0.55){uyar=true;}
  durum();yaz();
  if(tut){if(bakiyor){bitti=true;sonuc(A,0,'Gözleri seni buldu! Elin cebin içindeyken yakalandın.',cb);return;}
   ilerle+=(24+beceri*14)*dt;pi.style.width=Math.min(100,ilerle)+'%';
   if(ilerle>=100){bitti=true;sonuc(A,gecen<=8.5?2:1,gecen<=8.5?'Tek hamlede, hiç kıpırdamadan çektin. Kimse bir şey fark etmedi.':'Biraz sürdü ama kese senin cebinde.',cb);}}});
 const b=dugme(A,'🤏 BASILI TUT: UZAN',()=>{},'',false);
 const dn=e=>{e.preventDefault();tut=true;},up=e=>{e.preventDefault();tut=false;};
 b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up);
 b.addEventListener('contextmenu',e=>e.preventDefault());
}

/* ---------------- 3) SAHTE MÜHÜR: sırayı hatırla ---------------- */
function gSahte(A,o,cb){
 const SY=['☪','✦','❖','⚜'];const n=5;const dizi=Array.from({length:n},()=>rr(0,3));
 let idx=0,hata=0,girdi=false,bitti=false;
 const gz=mk(A,`<div class="mgbig">…</div>`);
 const ac=mk(A,`<p class="mgs" style="text-align:center">Mühür desenini ezberle.</p>`);
 const satir=mk(A,`<div class="mgrow"></div>`);
 SY.forEach((s,i)=>{const b=dugme(satir,s,()=>{if(!girdi||bitti)return;
  if(i===dizi[idx]){idx++;ac.textContent=`Doğru (${idx}/${n})`;if(idx>=n){bitti=true;sonuc(A,hata===0?2:1,hata===0?'Mühür kusursuz basıldı; kâtip bile ayırt edemez.':'Birkaç yanlış vuruştan sonra mühür tamamlandı; hafif bir leke kaldı.',cb);}}
  else{hata++;ac.textContent=`Yanlış! (${hata}/2)`;if(hata>=2){bitti=true;sonuc(A,0,'Desen tutmadı; sahte olduğu hemen anlaşılır.',cb);}}},'',true);});
 let k=0;const hizli=Math.max(380,720-(S.beceri.bilgi||0)/3);
 const goster=()=>{if(k>=n){gz.textContent='❓';girdi=true;ac.textContent='Şimdi sırayla bas.';return;}gz.textContent=SY[dizi[k]];k++;zamanla(()=>{gz.textContent='';zamanla(goster,150);},hizli);};
 zamanla(goster,700);
}

/* ---------------- 4) ZEHİR: damla say ---------------- */
function gZehir(A,o,cb){
 let tur=0,puan=0,sayi=0,hedef=rr(3,8),calis=true,bitti=false;
 const bil=mk(A,`<div class="mgl"><span id="mzt"></span><span id="mzp"></span></div>`);
 const gz=mk(A,`<div class="mgbig" style="font-size:64px">0</div>`);
 const ac=mk(A,`<p class="mgs" style="text-align:center"></p>`);
 const yaz=()=>{A.querySelector('#mzt').textContent=`⚗ Şişe ${tur+1}/2`;A.querySelector('#mzp').textContent=`Puan ${puan}`;ac.textContent=`Tam ${hedef} damla damlat.`;};yaz();
 const hz=Math.max(70,150-(S.beceri.bilgi||0)/15);
 const h=setInterval(()=>{if(!calis)return;sayi=(sayi+1)%11;gz.textContent=sayi;},hz);STOP.push(()=>clearInterval(h));
 dugme(A,'💧 DURDUR',()=>{if(!calis||bitti)return;calis=false;const f=Math.abs(sayi-hedef);const p=f===0?2:f===1?1:0;puan+=p;
  ac.textContent=p===2?'Tam isabet!':p===1?'Bir damla fark...':`Tutmadı (${sayi} damladı).`;
  zamanla(()=>{tur++;if(tur>=2){bitti=true;sonuc(A,puan>=4?2:puan>=2?1:0,puan>=4?'İki şişe de kusursuz; ne tadı ne kokusu var.':puan>=2?'Karışım iş görür; biraz kokusu kalmış.':'Karışım bozuldu, buharı yüzüne vurdu.',cb);}else{hedef=rr(3,8);sayi=0;calis=true;yaz();}},900);},'',true);
}

/* ---------------- 5) KİRLİ DÖVÜŞ: taş-kâğıt-makas (Kum > Kafa > Diz > Kum) ---------------- */
function gKirli(A,o,cb){
 const HAM=['Kum','Kafa','Diz'];const IPUC=['elini yere değdiriyor','başını geri çekiyor','ağırlığını bacağına veriyor'];
 const yen=(a,b)=>(a===0&&b===1)||(a===1&&b===2)||(a===2&&b===0);
 let ben=0,o2=0,kayip=0,opp,tell,kilit=false,bitti=false;
 const bil=mk(A,`<div class="mgl"><span id="mkb"></span></div>`);
 const ac=mk(A,`<p class="mgs" style="text-align:center;font-size:15px;min-height:42px"></p>`);
 const guv=mk(A,`<p class="mgs" style="text-align:center;opacity:.65">Kum Kafa'yı, Kafa Dizi, Diz Kum'u yener. Rakibin hareketinden ipucu al — ama hep doğru söylemez.</p>`);
 const satir=mk(A,`<div class="mgrow"></div>`);
 const yaz=()=>{A.querySelector('#mkb').textContent=`Sen ${ben} — ${o2} Rakip`;};
 const yeni=()=>{opp=rr(0,2);const dogru=Math.random()<(0.72-(o.d||0)*0.06);tell=dogru?opp:(opp+rr(1,2))%3;ac.textContent=`Rakip ${IPUC[tell]}…`;kilit=false;yaz();};
 HAM.forEach((a,i)=>dugme(satir,['🏖','🤕','🦵'][i]+'\n'+a,()=>{if(kilit||bitti)return;kilit=true;
  let t;if(i===opp)t=`İkiniz de ${HAM[i]} seçtiniz; yeniden.`;
  else if(yen(i,opp)){ben++;t=`${HAM[i]} → ${HAM[opp]} yendi! Adam yere düştü.`;}else{o2++;kayip++;t=`${HAM[opp]}, ${ekTR(HAM[i],'yi')} yendi. Yumruğu yedin.`;}
  ac.textContent=t;yaz();
  if(ben>=2||o2>=2){bitti=true;const w=ben>=2;zamanla(()=>sonuc(A,w?(kayip===0?2:1):0,w?(kayip===0?'Hiç vurulmadan yere serdin; kalabalık alkışlıyor.':'Bir yumruk yedin ama adam yerde.'):'Kenara çöktün; parayı aldılar.',cb),900);}
  else zamanla(yeni,1000);},'',true));
 yeni();
}

/* ---------------- 6) BARUT: oran ayarla (kükürt / kömür / güherçile) ---------------- */
function gBarut(A,o,cb){
 const HD=[10,15,75];const AD=['Kükürt','Kömür','Güherçile'];
 const v=[rr(25,45),rr(25,45),rr(25,45)];let test=4,bitti=false;
 const ac=mk(A,`<p class="mgs" style="text-align:center;min-height:56px">Doğru oranı bul: karışımdan hiçbirinin ağırlığı sana söylenmez. “Test”le ipucu al (${test} hak).</p>`);
 const sl=[];AD.forEach((a,i)=>{const w=mk(A,`<div><div class="mgl"><span>${a}</span><span class="pv"></span></div><input type="range" min="1" max="100" value="${v[i]}"></div>`);const inp=w.querySelector('input'),pv=w.querySelector('.pv');
  inp.addEventListener('input',()=>{v[i]=+inp.value;pv.textContent='●'.repeat(Math.ceil(v[i]/20));});pv.textContent='●'.repeat(Math.ceil(v[i]/20));sl.push(inp);});
 const pay=()=>{const t=v[0]+v[1]+v[2];return v.map(x=>x/t*100);};
 const tb=dugme(A,`🔍 Test et (${test})`,()=>{if(test<=0||bitti)return;test--;const p=pay();
  ac.textContent=AD.map((a,i)=>{const f=p[i]-HD[i];return `${a}: ${Math.abs(f)<=4?'tam':f>0?'fazla':'az'}`;}).join(' · ');tb.textContent=`🔍 Test et (${test})`;if(!test)tb.disabled=true;},'g',false);
 dugme(A,'💥 KARIŞTIR',()=>{if(bitti)return;bitti=true;const p=pay();const e=p.reduce((s,x,i)=>s+Math.abs(x-HD[i]),0);
  sonuc(A,e<=7?2:e<=16?1:0,e<=7?'Oran kusursuz; yanışı temiz ve güçlü.':e<=16?'Karışım iş görür; biraz zayıf yanıyor.':'Karışım ya nemli ya da fazla sert; patlama yüzüne geldi.',cb);},'',false);
}

const OYUN={kilit:['🗝 Kilit açma','Yeşil bölgedeyken ÇEVİR\'e bas. Üç pimi yerine oturt; iki hata kilidi bozar.',gKilit],
 cep:['👛 Yankesicilik','Hedef bakmıyorken butona basılı tutup uzan. Bakınca bırak! Dönmeden önce uyarır.',gCep],
 sahte:['📜 Mühür basma','Beliren deseni ezberle, sonra aynı sırayla bas. İki hata mührü bozar.',gSahte],
 zehir:['🧪 Zehir karıştırma','Sayaç koşarken tam istenen damlada DURDUR. İki şişe var.',gZehir],
 kirli:['🥊 Kirli dövüş','Rakibin ipucuna bak, doğru hamleyi seç. İki tur kazanan alır.',gKirli],
 barutk:['💥 Barut karıştırma','Üç malzemenin oranını ayarla. Test ipucu verir ama sayısı sınırlı.',gBarut]};
function baslat(g,o,cb){if(typeof document==='undefined'||!OYUN[g]){cb(1);return;}const [b,a,fn]=OYUN[g];const A=acik(b,a);
 dugme(A,'Vazgeç',()=>kapat(),'x',false);
 /* vazgeç düğmesini en alta almak için oyun önce eklensin */
 const vaz=A.lastChild;A.removeChild(vaz);fn(A,o||{},cb);A.appendChild(vaz);}
window.__mg112={baslat,kapat};

/* ---------------- İŞLER (öğrenilen her yasak bilgi için) ---------------- */
const IS={
 kilit:{ik:'🗝',ad:'Ambar soygunu',not:'Bir tüccar ambarının kilidini aç, sandıkları boşalt.',od:[120,260],ok:{heat:6},fail:{para:80,can:10,heat:8},xp:'zanaat'},
 sahte:{ik:'📜',ad:'Sahte ferman sat',not:'Kâtipler için mühürlü ferman düzenle. Başarılı olunca aranman düşer.',od:[200,420],ok:{heat:-15},fail:{para:150,heat:15},xp:'bilgi'},
 zehir:{ik:'🧪',ad:'Zehir siparişi',not:'Bir saray hizmetlisinin siparişi: iki şişe, iz bırakmayacak.',od:[250,520],ok:{heat:4},fail:{can:15,para:100,heat:6},xp:'bilgi'},
 kirli:{ik:'🥊',ad:'Bahisli dövüş',not:'Meyhane arkasında bahisli kirli dövüş; kazanırsan kese senin.',od:[150,360],ok:{can:5,heat:5},fail:{can:15,heat:5},xp:'dovus'},
 barutk:{ik:'💥',ad:'Barut siparişi',not:'Çeteler için kaçak barut karıştır. Hata ölümcül olabilir.',od:[300,650],ok:{heat:8},fail:{can:20,para:150,heat:10},xp:'zanaat'}};
function isKal(k){const y=Y();y.mg112=y.mg112||{};const m=y.mg112;if(m.gun!==gn()){m.gun=gn();m.say={};}return 2-((m.say[k])||0);}
function isHTML(){const y=Y(),mes=!!S.aktif;const ks=Object.keys(IS).filter(k=>y.bilgi[k]);
 if(!ks.length)return `<p class="note" style="margin-top:10px">Bir ders aldığında o bilginin kendi mini oyunu ve işi burada açılır.</p>`;
 return `<div class="sec"><h4>🎯 Öğrendiklerin: işler</h4><p class="note">Her iş bir mini oyun. Ne kadar iyi oynarsan o kadar kazanırsın; kusursuzsa ödül %60 artar. Her iş günde iki kez.</p><div class="chips">${ks.map(k=>{const J=IS[k],kal=isKal(k);return `<button class="chip" data-a="mg112" data-g="${k}" ${mes||kal<=0||y.heat>=90?'disabled':''}>${J.ik} ${J.ad}<small>${J.not} (${J.od[0]}–${J.od[1]} akçe · bugün ${kal} hak)</small></button>`;}).join('')}</div></div>`;}
function isBitir(k,skor){const y=Y(),J=IS[k],c=S.sehir;const m=y.mg112;m.say[k]=(m.say[k]||0)+1;
 if(skor>=1){const g=Math.round(rr(J.od[0],J.od[1])*(0.7+bb(c)*0.3)*(skor===2?1.6:1));S.para+=g;
  if(J.ok.can)S.can=Math.max(5,(S.can??100)-J.ok.can);
  heat(J.ok.heat||0);y.saygi++;const xp=kazan(J.xp,skor===2?6:3);
  return `${J.ik} ${J.ad}: ${skor===2?'kusursuz bir iş!':'iş tamam.'} +${fmt(g)} akçe. (${J.ok.heat>0?`aranma +${J.ok.heat}`:`aranma ${J.ok.heat}`}${J.ok.can?`, can −${J.ok.can}`:''})`;}
 const ce=Math.min(S.para,J.fail.para||0);S.para-=ce;if(J.fail.can)S.can=Math.max(5,(S.can??100)-J.fail.can);heat(J.fail.heat||0);
 return `${J.ik} ${J.ad}: iş ters gitti!${ce?` ${fmt(ce)} akçe kaybettin.`:''}${J.fail.can?` Can −${J.fail.can}.`:''} Aranma +${J.fail.heat||0}.`;}

/* ---------------- YANKESİCİLİK entegrasyonu ---------------- */
const ZOR={halk:.6,tuccar:.9,asker:1.2,soylu:1.4};
function cepMg(k,skor){const y=Y(),c=S.sehir;const H=(window.__HEDEF112||[]).find(x=>x.k===k);if(!H)return null;
 y.cepGunKey=gn();y.cepSay=(y.cepSay||0)+1;
 if(skor>=1){const g=Math.round(rr(H.od[0],H.od[1])*(0.7+bb(c)*0.3)*(skor===2?1.4:1));S.para+=g;heat(H.hs);y.saygi++;kazan('izsurme',H.k==='halk'?2:4);
  return `${H.ik} ${H.ad}: ${skor===2?'tertemiz bir hamle! ':''}Kese cebinde. +${fmt(g)} akçe. (aranma +${H.hs})`;}
 const ce=Math.min(S.para,H.ce);S.para-=ce;S.can=Math.max(5,(S.can??100)-H.dm);heat(H.hs*2);let ek='';
 if(H.lord){S.lordIliski[c]=clamp((S.lordIliski[c]||0)+H.lord,0,100);ek=` ${CITY_EK[c].lord} olayı duydu; ilişkiniz bozuldu.`;}
 return `🚨 ${H.ad}: elin yakalandı! Dayak yedin (can −${H.dm}) ve ${fmt(ce)} akçe ceza ödedin. (aranma +${H.hs*2})${ek}`;}

/* ---------------- KLİK YÖNLENDİRME ---------------- */
const _kt=krlTik;
krlTik=function(a,b){if(a==='mg112'){const d=b.dataset||{},g=d.g;
  if(S.aktif)return true;
  if(g==='cep'){const y=Y();if(!y.bilgi.cep||(y.cepGunKey===gn()&&(y.cepSay||0)>=3)||y.heat>=90)return true;
   const z=ZOR[d.h]||1;baslat('cep',{d:z},sk=>{yap(()=>{try{return cepMg(d.h,sk);}catch(e){if(window.console)console.error('cepMg',e);return null;}});});return true;}
  if(IS[g]){const y=Y();if(!y.bilgi[g]||isKal(g)<=0||y.heat>=90)return true;
   baslat(g,{d:Math.min(2,(S.beceri[IS[g].xp]||0)>300?0:1)},sk=>{yap(()=>{try{return isBitir(g,sk);}catch(e){if(window.console)console.error('isBitir',e);return null;}});});return true;}
  return true;}
 if(a==='salon112'){const c=S.sehir;yap(()=>{const A=A9();A.salon=A.salon||{};if(A.salon[c])return null;A.salon[c]=true;
   return `🏰 Divan töreninin ardından ${CITY_EK[c].unvan.toLowerCase()} ${CITY_EK[c].lord} seni salonda eşiyle tanıştırdı. Kadın ince bir tebessümle başını eğdi; bu kapının ardında "Gizli işler" var. Şehir meydanında 💋 Gizli işler kapısı açıldı.`;});return true;}
 return _kt.apply(this,arguments);};

/* ---------------- ARKA SOKAK: Yasak bilgi sekmesine işler ---------------- */
const _pi=panelIcerik;
PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{
 try{if(k==='arka'&&(UI.arkaSek||'dovus')==='bilgi')h+=isHTML();
  if(k==='lord'&&sahipOf(S.sehir)!=='oyuncu'){const c=S.sehir,A=A9();A.salon=A.salon||{};const gir=nam()>=1||S.kabulIzin[c]===S.gun;
   if(gir&&(UI.sarSek||'huzur')==='huzur'&&!A.salon[c]&&!Object.keys(A.sv||{}).length&&!(A.hr||[]).length)
    h+=`<div class="chips"><button class="chip" data-a="salon112" ${S.aktif?'disabled':''}>🏰 Salona geç, ${ekle(CITY_EK[c].lord,'in')} eşiyle tanış<small>Lordun salonunda eşiyle tanışmak gizli işlerin kapısını açar.</small></button></div>`;}}catch(e){if(window.console)console.error('mg112 panel',e);}
 return h;}});
window.__salon112=function(){const A=A9();A.salon=A.salon||{};return Object.keys(A.salon).some(c=>A.salon[c])||Object.keys(A.sv||{}).length>0||(A.hr||[]).length>0;};
})();

/* ADIM 113: rüya çeşitliliği — daha çok rüya, tekrar yok, daha seyrek */
(function(){
if(typeof window==='undefined'||window.__ruya113)return;window.__ruya113=1;
if(typeof RUYALAR==='undefined')return;
const R=RUYALAR;
const ek=(k,baslik,fig,satir,etki)=>{if(!R[k])R[k]={baslik,fig,satir,etki};};
ek('baba','Babanın örsü','yasli',['Karanlık bir demirci dükkânı. Örsün başında yüzü görünmeyen bir adam çekiç sallıyor.','“Kılıç dövmek kolay,” diyor, “asıl iş onu ne zaman kınına koyacağını bilmek.”','Çekiç sesleri uzaklaşırken avucunda sıcak bir demir parçası kalıyor.'],()=>{kazan('zanaat',4);return 'Avucunda hâlâ demirin sıcaklığı var. (Zanaat +)';});
ek('bugday','Buğday tarlası','kadin',['Belinde ot, altın bir tarlada koşuyorsun. Çocuksun.','Bir kadın sesi uzaktan adını çağırıyor ama sesin yönünü bulamıyorsun.','Tarla bir anda sonsuza uzuyor; yorulmuyorsun.'],()=>{S.can=clamp((S.can??100)+10,0,100);return 'Sabaha dinç uyandın. (Can +10)';});
ek('deniz','Karanlık deniz','yasli',['Tek yelkenli bir gemidesin; rüzgâr yok ama gemi akıyor.','Güvertede bir tüccar gülümsüyor: “Her liman bir fiyat, her fiyat bir hikâye.”','Suyun dibinde parlayan şehirler görüyorsun.'],()=>{kazan('ticaret',4);return 'Pazarın dilini daha iyi anlıyorsun. (Ticaret +)';});
ek('zindan','Zindan','yasli',['Rutubetli bir koridor. Elinde paslı bir anahtar, önünde sonsuz kapı.','Yaşlı Tonyukuk sırtını duvara vermiş: “Hangisi senin kapın? Kilidi dinle, kapı konuşur.”','Anahtar tam birine uyuyor; ama kapıyı açmadan uyanıyorsun.'],()=>{kazan('izsurme',4);return 'Gözün ve kulağın keskinleşti. (İzsürme +)';});
ek('taj','Ağır taç','savas',['Başında altın bir taç var ama boynun yere eğiliyor.','Salon dolu; kimse konuşmuyor, herkes senin yorulmanı bekliyor.','Tacı çıkarıp yere bırakıyorsun. Kimse tepki vermiyor.'],()=>{itibarEkle(3);return 'Büyük sözlerin ağırlığını hissettin. (İtibar +3)';});
ek('yangin','Yanan şehir','savas',['Surlar kızıl; sokaklarda duman. Elinde kovayla koşuyorsun.','Kimse sana "kahraman" demiyor, yalnız su isteyen eller uzanıyor.','Sabaha doğru yağmur başlıyor.'],()=>{S.asker.moral=clamp(S.asker.moral+4,0,100);return 'İçin hafifledi; askerler bir şey sezmiş gibi. (Moral +4)';});
ek('dost','Eski yoldaş','kurt',['Bir ateşin başında, savaşta kaybettiğin bir yoldaşla oturuyorsun.','Gülüyor: “Beni hatırlayan biri var, bu yeter.”','Ateş sönerken omzuna dokunuyor.'],()=>{S.asker.moral=clamp(S.asker.moral+3,0,100);S.can=clamp((S.can??100)+5,0,100);return 'Hüzünle karışık bir kuvvet hissediyorsun. (Moral +3, can +5)';});
ek('kervan','Kum kervanı','kurt',['Kızıl çölde bir kervana katılmışsın; develer sessiz yürüyor.','Bir derviş sana su uzatıyor: “Yolun uzun, hedef gösterir; ama su yoldadır.”','Vaha göründüğünde kumlar altın gibi parlıyor.'],()=>{S.para+=50;return 'Yastığının altında 50 akçe buldun, kim bıraktı bilmiyorsun.';});
ek('ayna','Ayna','kadin',['Gümüş bir aynanın karşısındasın ama yansıman yaşlı biri.','“Sen kimsin?” diyor yansıman; sesi rüyalarındaki yaşlı adamın sesi. “Ben senin kanındayım.”','Ayna çatlıyor; her parçada başka bir ben.'],()=>{kazan('hitabet',4);return 'Kendi sesini daha iyi tanıyorsun. (Hitabet +)';});
ek('ruzgar','Rüzgârın sesi','kurt',['Yüksek bir tepede rüzgâr şehirlerin adlarını fısıldıyor.','Sana bir yol gösteriyor: surlar, geçitler, kervan yolları.','Kurt ulumasıyla uyanıyorsun.'],()=>{kazan('taktik',4);return 'Harita gözünün önünde tazelendi. (Taktik +)';});
ek('suskun','Yüzsüz kalabalık','yasli',['Bir pazarda herkesin yüzü silik; ama hepsi sana dönük.','Biri avucuna bir kese bırakıp “bunu biliyorsun” diyor.','Keseyi açınca içi boş; yine de ağırlığını hissediyorsun.'],()=>{kazan('bilgi',3);return 'Sözleri düşünüyorsun; bir şey anlamak üzeresin. (Bilgi +)';});
ek('cocuk','Çocuk gülüşü','kadin',['Uzak bir avlu; çocuk gülüşleri. Gözlerini açtığında kimse yok.','Bir salıncak yavaşça sallanıyor.','Kapıdan giren ışık sana bir şey hatırlatıyor ama ne olduğunu bilemiyorsun.'],()=>{S.can=clamp((S.can??100)+6,0,100);return 'Garip bir sıcaklıkla uyandın. (Can +6)';});
window.rastgeleRuya=rastgeleRuya=function(){let l=Object.keys(R);if(S.intikam&&S.intikam.bitti)l=l.filter(k=>k!=='anne');
 S.ruyaGecmis=S.ruyaGecmis||[];let adaylar=l.filter(k=>S.ruyaGecmis.indexOf(k)<0);if(!adaylar.length){S.ruyaGecmis=S.ruyaGecmis.slice(-1);adaylar=l.filter(k=>S.ruyaGecmis.indexOf(k)<0);}
 const k=adaylar[Math.floor(Math.random()*adaylar.length)];S.ruyaGecmis.push(k);return k;};
})();

/* ================= ADIM 113: DÖVÜŞ — rakip çeşitliliği, morarma, zorluk, arka sokak turnuvası, performans ================= */
(function(){
if(typeof window==='undefined'||window.__dv113)return;window.__dv113=1;
const Y=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.bilgi=y.bilgi||{};return y;};
const heat=n=>{const y=Y();y.heat=clamp(y.heat+n,0,100);};
const gn=()=>S.gun||0;

/* ---------- performans: dövüş ekranında arka plan animasyonlarını durdur ---------- */
if(document.head&&document.createElement){const st=document.createElement('style');st.id='dv113css';
 st.textContent=`.duelfs .fsarka,.duelfs .fsarka *{animation:none!important}.duelfs .fsres{inset:0;transform:none!important;will-change:auto}.duelfs .fsov{display:none!important}
.duelfs .fsarka svg *{filter:none!important}.duelfs svg .dok{animation-duration:.5s!important}
.savasfs .fsarka,.savasfs .fsarka *{animation:none!important}.savasfs .fsres{inset:0;transform:none!important}
svg.savasalan .bayrak path,svg.savasalan .kahraman path:last-child{animation:none!important}`;
 document.head.appendChild(st);}

/* ---------- rakip tipleri ---------- */
const ARC=[
 {k:'pehlivan',ad:'Pehlivan',hs:1.25,su:.3,kal:1,sx:1.14,sy:1.04},
 {k:'kasap',ad:'Kasap',hs:1.1,su:0,kal:1,sx:1.1,sy:1},
 {k:'gemici',ad:'Gemici',hs:1,su:0,kal:0,sx:1,sy:1},
 {k:'hirsiz',ad:'Hırsız',hs:.85,su:-.3,kal:0,sx:.9,sy:1.03},
 {k:'asker',ad:'Eski asker',hs:1.15,su:-.2,kal:0,sx:1.04,sy:1.02},
 {k:'kulhan',ad:'Külhanbeyi',hs:1.05,su:-.1,kal:0,sx:1,sy:1}];
const arcOf=d=>d&&d.arc!=null?ARC[d.arc%ARC.length]:ARC[tohum('arc'+(d&&d.ad))%ARC.length];
function yamaTen(svg){const m=svg.match(/<circle cx="150" cy="100" r="30" fill="(#[0-9a-fA-F]{6})"/);return m?m[1]:'#d8a983';}
function gorselUygula(d,svg){
 if(!d||d.tip==='ogretici'||d.tip==='ogrreis')return svg;
 const A=arcOf(d),ten=yamaTen(svg),sag=d.tip==='sokak';
 const hr=Math.max(0,Math.min(1,1-d.kalan/Math.max(1,d.gerek)));
 let govde='',bas='';
 if(A.k==='kasap')govde=`<path d="M124 150 L176 150 L180 242 L120 242Z" fill="#e9e2d2"/><path d="M130 190 l8 6 M158 210 l9 4 M140 224 l7 -3" stroke="#a01a14" stroke-width="3" stroke-linecap="round"/><path d="M124 150 Q150 142 176 150" stroke="#b8ab90" stroke-width="3" fill="none"/>`;
 else if(A.k==='gemici')govde=`<path d="M114 140 Q150 128 186 140 L176 240 L124 240Z" fill="#e6e2d6"/>${[152,168,184,200,216,232].map(y=>`<path d="M${118-(y-152)*0.05} ${y} H${182+(y-152)*0.05}" stroke="#2a5a9a" stroke-width="6"/>`).join('')}`;
 else if(A.k==='asker')govde=`<circle cx="112" cy="142" r="11" fill="#8a929c" stroke="#4a5058" stroke-width="2"/><circle cx="188" cy="142" r="11" fill="#8a929c" stroke="#4a5058" stroke-width="2"/><path d="M122 144 L178 144" stroke="#5a3a1a" stroke-width="5"/>`;
 else if(A.k==='pehlivan'&&sag)govde=`<ellipse cx="136" cy="156" rx="12" ry="5" fill="#fff" opacity=".18"/><ellipse cx="166" cy="190" rx="9" ry="4" fill="#fff" opacity=".14"/>`;
 else if(A.k==='kulhan')govde=`<path d="M146 136 L150 200 L154 136Z" fill="#7a1a1a" opacity=".6"/><path d="M118 156 q8 6 14 0 M168 170 q8 6 14 0" stroke="#1a3a5a" stroke-width="2.6" fill="none"/>`;
 if(A.k==='pehlivan')bas+=`<path d="M134 116 Q150 120 166 116 L172 124 Q150 130 128 124Z" fill="#1a1008"/><ellipse cx="150" cy="82" rx="14" ry="3" fill="#fff" opacity=".22"/>`;
 if(A.k==='kasap')bas+=`<path d="M128 112 Q150 134 172 112 Q166 134 150 138 Q134 134 128 112Z" fill="#2a1a10" opacity=".35"/>`;
 if(A.k==='gemici')bas+=`<path d="M121 84 Q150 68 179 84 L179 92 Q150 78 121 92Z" fill="#2a5a9a"/><path d="M178 86 l14 6 l-12 4Z" fill="#2a5a9a"/><circle cx="188" cy="104" r="3" fill="#d4a84b"/>`;
 if(A.k==='hirsiz')bas+=`<path d="M112 112 Q104 40 150 36 Q196 40 188 112 L178 98 Q180 68 150 66 Q120 68 122 98Z" fill="#1c1c26"/><path d="M122 98 Q150 90 178 98 L176 106 Q150 98 124 106Z" fill="#1c1c26" opacity=".75"/>`;
 if(A.k==='asker')bas+=`<path d="M130 88 L148 118" stroke="#a01a14" stroke-width="3" stroke-linecap="round"/><path d="M128 100 L136 98" stroke="#e8d8c0" stroke-width="2" opacity=".6"/>`;
 if(A.k==='kulhan')bas+=`<circle cx="161" cy="101" r="8" fill="#14100c"/><path d="M121 88 L180 106" stroke="#14100c" stroke-width="2"/><path d="M164 112 l8 4 M164 117 l8 3" stroke="#1a3a5a" stroke-width="2"/><circle cx="121" cy="108" r="3" fill="#d4a84b"/>`;
 if(!sag){ /* kılıç rakiplerde morarma/kan: yumruk rakibinin kendi yarası var */
  const y=(a,b)=>hr>a?`opacity="${Math.min(.85,(hr-a)/(b-a)*.85+.15).toFixed(2)}"`:'opacity="0"';
  bas+=`<ellipse cx="163" cy="100" rx="11" ry="9" fill="#5a2a6a" ${y(.2,.6)}/><ellipse cx="163" cy="101" rx="8" ry="6" fill="#2a1030" ${y(.55,.9)}/><ellipse cx="136" cy="112" rx="9" ry="7" fill="#3a3a7a" ${y(.3,.8)}/><path d="M148 104 Q146 116 149 122" stroke="#b01810" stroke-width="3" fill="none" stroke-linecap="round" ${y(.35,.5)}/><path d="M130 90 L142 88" stroke="#b01810" stroke-width="3" stroke-linecap="round" ${y(.65,.85)}/>`;
  if(hr>.5)govde+=`<path d="M132 176 l10 4 M168 160 l-8 6" stroke="#a01a14" stroke-width="2.6" stroke-linecap="round" opacity="${hr>.7?.85:.5}"/>`;}
 const mG=sag?'<path d="M122 230H178" stroke="#4a3418" stroke-width="2"/>':'<path d="M150 134 L150 210" stroke="#000" stroke-opacity=".2" stroke-width="3"/>';
 if(govde&&svg.indexOf(mG)>=0)svg=svg.replace(mG,mG+govde);
 const i0=svg.indexOf('<svg'),i1=svg.indexOf('>',i0)+1,i2=svg.lastIndexOf('</svg>');
 if(i0<0||i2<0)return svg;
 return svg.slice(0,i1)+`<g transform="translate(150 330) scale(${A.sx} ${A.sy}) translate(-150 -330)">`+svg.slice(i1,i2)+bas+`</g></svg>`;}

const _rs=rakipSVG;rakipSVG=function(d){let s=_rs.apply(this,arguments);try{s=gorselUygula(d,s);}catch(e){if(window.console)console.error('dv113 gorsel',e);}return s;};

/* ---------- zorluk: zırh/silah hasarı sıfırlamasın; rakip güçlenir ---------- */
const _db=duelloBaslat;duelloBaslat=function(o){const r=_db.apply(this,arguments);
 try{const d=S.duello;if(d&&d.tip!=='ogretici'&&d.tip!=='ogrreis'&&!d.ogr&&!d.dv113){d.dv113=1;
  const A=arcOf(d);
  if(d.tip==='sokak'){if(d.arc==null)d.arc=Math.floor(Math.random()*ARC.length);const B=ARC[d.arc];d.ad=B.ad+' '+d.ad;d.hasar=Math.round(d.hasar*B.hs);d.sure=Math.max(2.4,Math.round((d.sure+B.su)*10)/10);d.kalan+=B.kal;d.gerek+=B.kal;}
  const g=1+Math.min(.9,zirh()/70+(S.beceri.dovus||0)/800);d.hasar=Math.round((d.hasar||10)*g*1.3);d.sure=Math.max(2,Math.round(d.sure*0.9*10)/10);if(['sokak','arena','cetelider'].indexOf(d.tip)>=0){d.kalan+=1;d.gerek+=1;}
 }}catch(e){if(window.console)console.error('dv113 baslat',e);}return r;};
const _dh=duelloHTML;duelloHTML=function(){let h=_dh.apply(this,arguments);try{const d=S.duello;if(d&&!d.bitti){const k=1-d.can/Math.max(1,d.canMax);
  const t=k>.85?'Gözün şişti, ayakta zor duruyorsun.':k>.65?'Dudağın patladı, ağzında kan tadı var.':k>.4?'Gözünün altı morarmaya başladı.':'';
  if(t)h=h.replace('<p class="dnot">',`<p class="dnot" style="color:#e8a090">🩸 ${t}</p><p class="dnot">`);}}catch(e){}return h;};

/* ---------- ARKA SOKAK TURNUVASI (3 tur) ---------- */
const TT=[
 {ad:'Çırak turnuvası',i:'🥉',gir:60,odul:280,h:10,ek:1,sg:0},
 {ad:'Orta turnuva',i:'🥈',gir:250,odul:800,h:14,ek:2,sg:30},
 {ad:'Usta turnuvası',i:'🥇',gir:900,odul:2200,h:19,ek:3,sg:80}];
const TUR=['Çeyrek final','Yarı final','FİNAL'];
const ST=()=>{const y=Y();y.trn113=y.trn113||null;return y.trn113;};
function turHTML(){const y=Y(),c=S.sehir,mes=!!S.aktif,bugun=false;
 return `<div class="sec"><h4>🥊 Yasak dövüş turnuvası</h4><p class="note">Kapalı ahırda her gün bir turnuva: <b>3 tur</b>, her turda başka bir dövüşçü. Turlar arasında yalnız biraz nefes alırsın; hepsini kazanırsan büyük ödül senin, her tur kazanınca da küçük bahis payı alırsın. Günde bir turnuva.${y.bilgi.kirli?' (Kirli dövüş bilgin var: bir vuruş az gerekir.)':''}</p>
 <div class="chips">${TT.map((T,i)=>{const ok=S.para>=T.gir&&y.saygi>=T.sg&&!mes&&(S.can??100)>40&&!bugun;return `<button class="chip" data-a="trn113" data-n="${i}" ${ok?'':'disabled'}>${T.i} ${T.ad} · giriş ${T.gir} akçe<small>Şampiyon ödülü ${fmt(T.odul)} akçe + tur payları${T.sg?` · saygı ${T.sg} gerekir`:''}${bugun?' · bugün zaten katıldın':''}${(S.can??100)<=40?' · canın düşük':''}</small></button>`;}).join('')}</div></div>`;}
function turRakip(n,rd){const y=Y(),T=TT[n],c=S.sehir,L=kulIsim(c).h,S0=ST();
 const arc=S0.arcs[rd],ad=ARC[arc].ad+' '+L[(tohum('trn'+c+gn()+rd+n)%L.length)]+' ('+TUR[rd]+')';
 const hasar=Math.round(T.h*[0.85,1,1.2][rd]),ek=Math.max(0,T.ek+(rd===2?1:0)-(y.bilgi.kirli?1:0));
 duelloBaslat({tip:'sokak',ad:ad.replace(ARC[arc].ad+' ',''),arc,hasar,sure:Math.max(2.4,3.2-T.ek*0.2-rd*0.1),ek,odul:Math.round(T.odul*0.1),sg:1,trn:1,rd,tn:n});
}
function turBasla(n){const y=Y(),T=TT[n];if(!T||S.aktif||S.duello||S.para<T.gir||y.saygi<T.sg||(S.can??100)<=40)return false;
 S.para-=T.gir;heat(4);y.trnGun=gn();const p=[0,1,2,3,4,5].sort(()=>Math.random()-.5);y.trn113={n,rd:0,arcs:p.slice(0,3)};turRakip(n,0);return true;}

/* ---------- ARENA: günlük antrenman turnuvası (düşük ücret) ---------- */
const ANT={odul:[25,40,65],son:60};
function antHTML(){const y=Y(),bugun=y.antGun===gn(),mes=!!S.aktif;
 return `<div class="sec"><h4>🏋 Günlük antrenman turnuvası</h4><p class="note">Arena çırakları için sıradan bir antrenman günü: giriş bedava, 3 maç, her biri düşük ücretli. Zorluğu hafif ama dövüş becerini yavaş yavaş geliştirir. Günde bir.</p><div class="chips"><button class="chip" data-a="ant113" ${bugun||mes||(S.can??100)<=30||(S.yaraliGun&&S.gun<S.yaraliGun)?'disabled':''}>🥋 Antrenmana katıl<small>Maç başı ${ANT.odul.join(' / ')} akçe, hepsini kazanırsan +${ANT.son}${bugun?' · bugün yaptın':''}</small></button></div></div>`;}
function antRakip(rd){const L=kulIsim(S.sehir).h;const ad=ARC[(tohum('ant'+gn()+rd))%ARC.length].ad+' '+L[tohum('antn'+gn()+rd)%L.length]+' ('+['1. maç','2. maç','3. maç'][rd]+')';
 duelloBaslat({tip:'arena',ad,hasar:[7,9,11][rd],sure:[4,3.8,3.5][rd],ek:rd,odul:ANT.odul[rd],nm:1,trn:2,rd});}
function antBasla(){const y=Y();if(S.aktif||S.duello||y.antGun===gn()||(S.can??100)<=30)return false;y.antGun=gn();antRakip(0);return true;}
/* ---------- lord turnuvası: şehir eşrafından hediye ---------- */
const _ts=turnuvaSonuc;turnuvaSonuc=function(z){const T=S.turnuva,tur=T?T.tur:0,c=T?T.c:S.sehir;let r=_ts.apply(this,arguments);
 try{if(z&&T){const b=CITY_EK[c].b,fin=tur>=2,hed=Math.round((fin?90:25)*b);S.para+=hed;(S.kisiler||[]).filter(k=>k.sehir===c).forEach(k=>{k.gonul=Math.min(100,(k.gonul||0)+(fin?5:2));});
  r+=` 🎁 ${CITIES[c].ad} eşrafı hediye gönderdi: +${fmt(hed)} akçe. Ahalinin ileri gelenleriyle aran düzeliyor.`;}}catch(e){if(window.console)console.error('dv113 ts',e);}return r;};
const _dk=duelloKapat;duelloKapat=function(){const d=S.duello;
 if(d&&d.trn===2&&d.tip==='arena'&&d.bitti){clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.duello=null;
  if(d.zafer&&d.rd<2){S.can=Math.min(100,(S.can??100)+8);S.son={metin:d.sonMetin+` Sıradaki maç: ${d.rd+2}.`,chg:d.chg||[]};kaydet();antRakip(d.rd+1);render();window.scrollTo(0,0);return;}
  if(d.zafer){S.para+=ANT.son;kazan('dovus',10);S.son={metin:d.sonMetin+` 🥋 Antrenman günü bitti: üç maç da senin! Hocadan +${ANT.son} akçe.`,chg:d.chg||[]};}
  else S.son={metin:d.sonMetin+' Antrenman burada bitti.',chg:d.chg||[]};
  kaydet();render();window.scrollTo(0,0);return;}

 if(d&&d.trn&&d.tip==='sokak'&&d.bitti){const y=Y(),T=TT[d.tn];clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.duello=null;
  if(d.zafer&&d.rd<2){S.can=Math.min(100,(S.can??100)+12);y.trn113.rd=d.rd+1;S.son={metin:d.sonMetin+` ${TUR[d.rd]} bitti, nefes aldın (can +12). Sıradaki: ${TUR[d.rd+1]}.`,chg:d.chg||[]};kaydet();turRakip(d.tn,d.rd+1);render();window.scrollTo(0,0);return;}
  if(d.zafer){const pr=T.odul;S.para+=pr;y.saygi+=2+d.tn;itibarEkle(6+d.tn*6);heat(4);y.trn113=null;S.son={metin:d.sonMetin+` 🏆 ${T.ad} şampiyonu oldun! Büyük ödül: +${fmt(pr)} akçe, saygı +${3+d.tn*2}.`,chg:d.chg||[]};}
  else{y.trn113=null;S.son={metin:d.sonMetin+` Turnuvadan ${TUR[d.rd]} turunda elendin.`,chg:d.chg||[]};}
  kaydet();render();window.scrollTo(0,0);return;}
 return _dk.apply(this,arguments);};
const _kt=krlTik;krlTik=function(a,b){
 if(a==='ant113'){yap(()=>{const ok=antBasla();return ok?undefined:null;});return true;}
 if(a==='trn113'){const n=+(b.dataset||{}).n;yap(()=>{const ok=turBasla(n);return ok?undefined:null;});return true;}
 if(a==='krl'&&b.dataset&&b.dataset.t==='y85'&&b.dataset.k==='dovus')return true; /* eski tekli dövüş kaldırıldı */
 return _kt.apply(this,arguments);};
const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{
 try{if(k==='arena'&&UI.arenaSek==='dovus')h+=antHTML();
 if(k==='arka'&&(UI.arkaSek||'dovus')==='dovus'){const i0=h.indexOf('<div class="sec"><h4>🥊 Yasak dövüşler</h4>');if(i0>=0){const i1=h.indexOf('</div></div>',h.indexOf('<div class="chips">',i0));if(i1>=0)h=h.slice(0,i0)+turHTML()+h.slice(i1+12);}}}catch(e){if(window.console)console.error('dv113 panel',e);}return h;}});
window.__dv113={ARC,TT,turBasla,gorselUygula};
})();

