/* ================= ADIM 46d: canlı arka planlar, sahne animasyonları, karakter görünümü, harita araması ================= */
/* ---- tam ekran canlı arka plan ---- */
const _sceneAsil=scene;
const ANIM_OV={
 divan:`<i class="ov mum" style="left:17%;top:36%"></i><i class="ov mum" style="left:50%;top:21%;animation-delay:-.4s"></i><i class="ov mum" style="left:83%;top:36%;animation-delay:-.9s"></i><i class="ov isik" style="left:34%"></i><i class="ov isik i2" style="left:62%"></i>${Array.from({length:9},(_,i)=>`<i class="ov toz" style="left:${8+i*10.5}%;animation-delay:-${(i*1.7)%9}s;animation-duration:${9+i%4*2}s"></i>`).join('')}<i class="ov nefes" style="left:41%;top:40%;width:7%;height:26%"></i><i class="ov nefes n2" style="left:53%;top:40%;width:7%;height:26%"></i>`,
 hamam:`${Array.from({length:7},(_,i)=>`<i class="ov buhar" style="left:${6+i*14}%;animation-delay:-${i*1.1}s;animation-duration:${6+i%3*1.5}s"></i>`).join('')}${Array.from({length:6},(_,i)=>`<i class="ov damla" style="left:${12+i*15}%;animation-delay:-${i*.7}s"></i>`).join('')}<i class="ov isik i3" style="left:48%"></i>`,
 cami:`<i class="ov isik" style="left:30%"></i><i class="ov isik i2" style="left:66%"></i>${Array.from({length:6},(_,i)=>`<i class="ov toz" style="left:${14+i*14}%;animation-delay:-${i*1.6}s"></i>`).join('')}<i class="ov mum" style="left:20%;top:54%"></i><i class="ov mum" style="left:80%;top:54%;animation-delay:-.6s"></i>`,
 kilise:`<i class="ov isik" style="left:28%"></i><i class="ov isik i2" style="left:68%"></i>${Array.from({length:6},(_,i)=>`<i class="ov toz" style="left:${14+i*14}%;animation-delay:-${i*1.6}s"></i>`).join('')}<i class="ov mum" style="left:35%;top:60%"></i><i class="ov mum" style="left:65%;top:60%;animation-delay:-.5s"></i>`,
 eglence:`${Array.from({length:5},(_,i)=>`<i class="ov fener2" style="left:${10+i*20}%;animation-delay:-${i*.5}s"></i>`).join('')}${Array.from({length:10},(_,i)=>`<i class="ov konfeti" style="left:${5+i*9.5}%;animation-delay:-${(i*1.3)%7}s;background:${['#e8c25a','#c0392b','#2e8a6a','#3a6ab0'][i%4]}"></i>`).join('')}`,
 meyhane:`<i class="ov ates" style="left:15%;top:62%"></i><i class="ov duman2" style="left:16%;top:30%"></i>${Array.from({length:6},(_,i)=>`<i class="ov toz" style="left:${30+i*11}%;animation-delay:-${i*1.4}s"></i>`).join('')}`,
 savas:`${Array.from({length:12},(_,i)=>`<i class="ov toz yer" style="left:${3+i*8.2}%;top:${58+(i*7)%30}%;animation-delay:-${(i*1.1)%8}s;animation-duration:${5+i%4}s"></i>`).join('')}<i class="ov bulutk" style="top:6%"></i><i class="ov bulutk b2" style="top:16%"></i><i class="ov bayrak2" style="left:12%;top:30%"></i><i class="ov bayrak2 f2" style="left:86%;top:34%"></i>`,
 koy:`<i class="ov bulutk" style="top:5%"></i><i class="ov bulutk b2" style="top:14%"></i>${Array.from({length:7},(_,i)=>`<i class="ov toz" style="left:${6+i*13}%;top:${55+(i*9)%30}%;animation-delay:-${i*1.2}s"></i>`).join('')}<i class="ov duman2" style="left:70%;top:36%"></i>`,
 kapi:`<i class="ov bulutk" style="top:5%"></i>${Array.from({length:6},(_,i)=>`<i class="ov toz" style="left:${8+i*15}%;top:${60+(i*8)%24}%;animation-delay:-${i*1.2}s"></i>`).join('')}<i class="ov mesale" style="left:22%;top:40%"></i><i class="ov mesale" style="left:78%;top:40%;animation-delay:-.4s"></i>`,
 cadir:`<i class="ov ates" style="left:50%;top:70%"></i><i class="ov duman2" style="left:50%;top:44%"></i>${Array.from({length:6},(_,i)=>`<i class="ov kor" style="left:${40+i*4}%;animation-delay:-${i*.6}s"></i>`).join('')}`,
 liman:`<i class="ov bulutk" style="top:6%"></i><i class="ov dalga2" style="top:70%"></i><i class="ov dalga2 d2" style="top:78%"></i>`
};
scene=function(k){const h=_sceneAsil(k),o=ANIM_OV[k];return o?`<div class="asahne s-${k}">${h}${o}</div>`:h;};
/* canlı Han ve Lordun salonu: yürüyen insanlar, sallanan bayraklar */
(function(){
 const P=(c1,c2,s)=>`<svg viewBox="0 0 20 40" style="${s||''}"><ellipse cx="10" cy="38.5" rx="7" ry="1.6" fill="#000" opacity=".35"/><path d="M4 38 Q3.5 19 10 16 Q16.5 19 16 38Z" fill="${c1}"/><circle cx="10" cy="9.5" r="5" fill="#d8b48c"/><path d="M4.8 8.5 Q10 -.5 15.2 8.5 Q10 6 4.8 8.5Z" fill="${c2}"/></svg>`;
 const yur=(top,d,dl,c1,c2,w)=>`<i class="ov yur" style="top:${top}%;--d:${d}s;--dl:-${dl}s;width:${w||7}%">${P(c1,c2)}</i>`;
 const gez=(top,a,b,d,dl,c1,c2)=>`<i class="ov yur gez" style="top:${top}%;--a:${a}%;--b:${b}%;--d:${d}s;--dl:-${dl}s">${P(c1,c2)}</i>`;
 ANIM_OV.meyhane+=yur(52,34,6,'#6a4a2a','#8a2a1a',6.5)+yur(56,46,21,'#3a4a5a','#e8e0c8',7.5)+yur(50,58,40,'#5a3a1a','#2a2a2a',6)+gez(54,22,30,5,2,'#7a2a2a','#c9a24a')+'<i class="ov buhar" style="left:70%;top:34%"></i><i class="ov buhar b2" style="left:73%;top:34%"></i><i class="ov mum2" style="left:47%;top:30%"></i>';
 ANIM_OV.divan+=gez(56,14,24,7,1,'#7a1f2a','#e8e0cc')+gez(58,66,78,8,3,'#1f4a6a','#e8e0cc')+gez(60,44,52,6,2,'#5a3a1a','#c9a24a')+yur(62,40,15,'#2a2a3a','#9a2a2a',7.5)+'<i class="ov bayrak" style="left:7%;background:linear-gradient(#9a1f2a,#6a1018)"></i><i class="ov bayrak b2" style="left:91%;background:linear-gradient(#1f4a6a,#102a4a)"></i><i class="ov kirpik" style="left:48%;top:50%"></i>';
 if(document.head){const st=document.createElement('style');st.textContent=`.ov.yur{position:absolute;aspect-ratio:1/2;width:7%;pointer-events:none;animation:yurx var(--d,26s) linear infinite;animation-delay:var(--dl,0s);will-change:left}
 .ov.yur svg{width:100%;height:100%;display:block;animation:yurb .55s ease-in-out infinite alternate}
 @keyframes yurx{from{left:-10%}to{left:108%}}@keyframes yurb{to{transform:translateY(-5%) rotate(1.2deg)}}
 .ov.yur.gez{animation:gezx var(--d,6s) ease-in-out infinite alternate;animation-delay:var(--dl,0s)}@keyframes gezx{from{left:var(--a,10%)}to{left:var(--b,20%)}}
 .ov.bayrak{position:absolute;top:0;width:3.4%;height:24%;transform-origin:top center;animation:sall 2.8s ease-in-out infinite alternate;border-radius:0 0 40% 40%;opacity:.85}.ov.bayrak.b2{animation-delay:-1.4s}
 @keyframes sall{from{transform:rotate(-5deg) skewX(-4deg)}to{transform:rotate(5deg) skewX(4deg)}}
 .ov.buhar{position:absolute;width:3%;height:14%;border-radius:50%;background:radial-gradient(rgba(255,255,255,.5),rgba(255,255,255,0));animation:buharyuk 3.2s ease-out infinite}.ov.buhar.b2{animation-delay:-1.6s}
 @keyframes buharyuk{from{transform:translateY(30%) scale(.6);opacity:.7}to{transform:translateY(-120%) scale(1.5);opacity:0}}
 .ov.mum2{position:absolute;width:2.2%;height:2.2%;border-radius:50%;background:#ffd27a;box-shadow:0 0 14px 6px rgba(255,190,90,.55);animation:titre2 .35s ease-in-out infinite alternate}@keyframes titre2{from{opacity:.55;transform:scale(.85)}to{opacity:1;transform:scale(1.15)}}
 .ov.kirpik{position:absolute;width:4%;height:1.5%;border-radius:50%;background:rgba(255,230,170,.6);filter:blur(2px);animation:titre2 1.4s ease-in-out infinite alternate}`;document.head.appendChild(st);}
 /* düello/savaş arka planı: her çizimde yeniden kurma, aynı düğümü koru */
 const _dH=dunyaHTML;dunyaHTML=function(){let r=_dH.apply(this,arguments);try{const i0=r.indexOf('<g id="harS">'),i1=r.indexOf('</g><!--S1-->');if(i0>=0&&i1>i0){const inner=r.slice(i0+13,i1);if(window.__harC&&window.__harC.sig===inner&&window.__harC.node){r=r.slice(0,i0)+'<g id="harS" class="harph">'+r.slice(i1);window.__harPend=null;}else window.__harPend=inner;}}catch(e){}return r;};
 const _kb=kusBakisi,_kbC={};kusBakisi=function(k,lv){const key=k+'|'+lv+'|'+sahipRenk(k);return _kbC[key]||(_kbC[key]=_kb(k,lv));};
 const _fsA=fsArka;fsArka=function(k){if(window.__fsC&&window.__fsC.k===k)return `<div class="fsarka fsph" data-k="${k}"></div>`;return _fsA(k);};
 const _r2=render;render=function(){let ap=null;try{ap=document.getElementById('app');if(ap&&ap.querySelector){const o=ap.querySelector('.fsarka:not(.fsph)');if(o){const m=(o.className.match(/fs-(\S+)/)||[])[1];window.__fsC={k:m,node:o};o.remove();}else if(!ap.querySelector('.fsph'))window.__fsC=null;}}catch(e){}
  const r=_r2.apply(this,arguments);
  try{if(ap&&ap.querySelector){const hp=ap.querySelector('#harS.harph');if(hp&&window.__harC&&window.__harC.node){hp.replaceWith(window.__harC.node);}else{const g=ap.querySelector('#harS');if(g&&window.__harPend!=null){window.__harC={sig:window.__harPend,node:g};window.__harPend=null;}}}}catch(e){}
  try{if(ap&&ap.querySelector){const ph=ap.querySelector('.fsph');if(ph&&window.__fsC&&window.__fsC.node){ph.replaceWith(window.__fsC.node);}else if(!ap.querySelector('.fsarka'))window.__fsC=null;}}catch(e){}
  return r;};
})();
/* ekonomi: tüccar tavsiyesi */
function ticaretTavsiye(){const c=S.sehir,out=[];const kap=Math.max(5,kapasite()-yuk());
 Object.keys(CITIES).forEach(to=>{if(to===c)return;const yb=yolBilgi(to);if(yb.g>6||yb.deniz||yb.sinir)return;
  Object.keys(MALLAR).forEach(g=>{if(MALLAR[g].ozel)return;const a=alis1(c,g),sv=satis1(to,g),net=sv-a;if(net<3||net/a<0.15)return;const n=Math.max(1,Math.min(Math.floor(Math.max(S.para-30,a)/a),Math.floor(kap),12));
   const kar=n*net*0.75-yb.g*gunlukGider();if(kar<10)return;out.push({g,to,a,sv,net,gun:yb.g,n,kar,pg:kar/yb.g});});});
 out.sort((x,y)=>y.pg-x.pg);const gor=new Set(),L=[];for(const x of out){if(gor.has(x.to)||L.length>=2)continue;gor.add(x.to);L.push(x);}return L;}
(function(){const _p=pazarHTML;pazarHTML=function(){const h=_p.apply(this,arguments);let t='';try{const L=ticaretTavsiye();
  t=L.length?`<div class="sec tavsiye"><h4>🧭 Tüccar tavsiyesi</h4>${L.map(x=>`<p class="note">${ik(x.g)} <b>${MALLAR[x.g].ad}</b> al (${x.a} akçe) → <b>${ekle(CITIES[x.to].ad,'ye')}</b> götür (${x.gun} gün); orada ≈${x.sv} akçe eder. ${x.n} adet alırsan ≈${Math.round(x.kar)} akçe kâr beklenir (fiyat alırken biraz yükselir, yol gideri düşülmüş).</p>`).join('')}<p class="note">Fiyatlar günden güne oynar; tavsiye bir tahmindir. Hiç mal almadan gitmek yerine tek cins mal taşımak daha az risklidir.</p></div>`:`<div class="sec tavsiye"><h4>🧭 Tüccar tavsiyesi</h4><p class="note">Bugün buradan yakın bir şehre kârlı mal görünmüyor. Ucuz (▼) ve bol malı not et; başka şehirde pahalıysa (▲) orada sat.</p></div>`;}catch(e){}return t+h;};})();
/* ================= ADIM 57: CANLI MEKÂNLAR, ORTAM SESİ, KAPI GEÇİŞİ ================= */
(function(){
 const P=(c1,c2)=>`<svg viewBox="0 0 20 40"><ellipse cx="10" cy="38.5" rx="7" ry="1.6" fill="#000" opacity=".35"/><path d="M4 38 Q3.5 19 10 16 Q16.5 19 16 38Z" fill="${c1}"/><circle cx="10" cy="9.5" r="5" fill="#d8b48c"/><path d="M4.8 8.5 Q10 -.5 15.2 8.5 Q10 6 4.8 8.5Z" fill="${c2}"/></svg>`;
 const yur=(top,d,dl,c1,c2,w,ters)=>`<i class="ov yur${ters?' ters':''}" style="top:${top}%;--d:${d}s;--dl:-${dl}s;width:${w||7}%">${P(c1,c2)}</i>`;
 const gez=(top,a,b,d,dl,c1,c2)=>`<i class="ov yur gez" style="top:${top}%;--a:${a}%;--b:${b}%;--d:${d}s;--dl:-${dl}s">${P(c1,c2)}</i>`;
 const R=['#7a2a2a','#2a4a6a','#5a3a1a','#3a5a3a','#6a2a5a','#8a6a2a'],T=['#e8e0c8','#c9a24a','#2a2a2a','#9a2a2a','#2a5a7a'];
 ANIM_OV.pazar=yur(56,40,4,R[0],T[0],6.5)+yur(60,52,19,R[1],T[3],7)+yur(54,64,33,R[2],T[1],6)+yur(62,46,12,R[3],T[4],7.5,1)+yur(58,58,40,R[4],T[0],6.5,1)+gez(57,18,26,5,2,R[5],T[2])+gez(60,70,78,6,1,R[0],T[1])+'<i class="ov tente" style="left:6%;background:linear-gradient(90deg,#b8442a,#e8d8b0 30%,#b8442a 60%,#e8d8b0)"></i><i class="ov tente t2" style="left:70%;background:linear-gradient(90deg,#2a6a8a,#e8d8b0 30%,#2a6a8a 60%,#e8d8b0)"></i>'+[18,42,64,83].map((x,i)=>`<i class="ov parilti" style="left:${x}%;top:${46+i%2*6}%;animation-delay:-${i*.7}s"></i>`).join('');
 ANIM_OV.liman=yur(58,48,8,R[2],T[0],6.5)+yur(60,60,30,R[1],T[1],7)+yur(56,70,50,R[3],T[3],6,1)+gez(59,40,48,6,2,R[0],T[4])+'<i class="ov marti" style="top:14%"></i><i class="ov marti m2" style="top:22%"></i><i class="ov dalga" style="top:84%"></i><i class="ov dalga d2" style="top:90%"></i>';
 ANIM_OV.arena=Array.from({length:20},(_,i)=>`<i class="ov kafa" style="left:${3+i*4.9}%;top:${20+(i%3)*4}%;animation-delay:-${(i*.37%2).toFixed(2)}s;background:${['#d8b48c','#c99a72','#e0b48c'][i%3]}"></i>`).join('')+'<i class="ov bayrak" style="left:3%;background:linear-gradient(#9a1f2a,#6a1018)"></i><i class="ov bayrak b2" style="left:94%;background:linear-gradient(#1f4a6a,#102a4a)"></i>'+Array.from({length:6},(_,i)=>`<i class="ov toz" style="left:${36+i*6}%;top:74%;animation-delay:-${i*1.1}s"></i>`).join('')+'<i class="ov kilic1" style="left:44%;top:50%"></i><i class="ov kilic2" style="left:54%;top:50%"></i>';
 ANIM_OV.kapi=(ANIM_OV.kapi||'')+yur(60,44,5,R[0],T[0],6.5)+yur(63,58,25,R[2],T[1],7)+yur(61,70,42,R[3],T[3],6,1)+gez(64,12,18,6,3,'#3a4a5a','#9aa2aa')+gez(64,80,86,7,1,'#3a4a5a','#9aa2aa')+'<i class="ov bayrak" style="left:47%;top:2%;background:linear-gradient(#9a1f2a,#6a1018)"></i><i class="ov mum2" style="left:22%;top:36%"></i><i class="ov mum2" style="left:76%;top:36%"></i>';
 ANIM_OV.demirhane=(ANIM_OV.demirhane||'')+'<i class="ov kor" style="left:34%;top:34%"></i>'+Array.from({length:9},(_,i)=>`<i class="ov kv3" style="left:${46+i%3*3}%;top:58%;--x:${(i%5-2)*9}px;--y:-${20+i%4*9}px;animation-delay:-${(i*.23).toFixed(2)}s"></i>`).join('')+'<i class="ov cekic" style="left:57%;top:34%"></i>';
 if(document.head){const st=document.createElement('style');st.textContent=`.ov.yur.ters svg{transform:scaleX(-1)}.ov.yur.ters{animation-name:yurxt}@keyframes yurxt{from{left:108%}to{left:-10%}}
 .ov.tente{position:absolute;top:8%;width:24%;height:9%;transform-origin:top center;border-radius:0 0 30% 30%;animation:sall 3.4s ease-in-out infinite alternate;opacity:.9}.ov.tente.t2{animation-delay:-1.7s}
 .ov.parilti{position:absolute;width:1.6%;aspect-ratio:1;background:radial-gradient(#fff,rgba(255,240,180,0) 70%);animation:titre2 1.2s ease-in-out infinite alternate}
 .ov.marti{position:absolute;width:5%;height:3%;border-top:2px solid #f4f4f4;border-radius:50% 50% 0 0;animation:martiu 14s linear infinite}.ov.marti.m2{animation-delay:-7s;animation-duration:19s}@keyframes martiu{from{left:-8%;transform:translateY(0)}50%{transform:translateY(12px)}to{left:108%;transform:translateY(0)}}
 .ov.dalga{position:absolute;left:-10%;width:120%;height:6%;background:repeating-linear-gradient(90deg,rgba(255,255,255,.22) 0 8px,rgba(255,255,255,0) 8px 24px);animation:dalgak 6s linear infinite}.ov.dalga.d2{animation-duration:9s;animation-direction:reverse}@keyframes dalgak{to{transform:translateX(24px)}}
 .ov.kafa{position:absolute;width:2.6%;aspect-ratio:1;border-radius:50%;animation:kafab .7s ease-in-out infinite alternate;box-shadow:0 2px 0 rgba(0,0,0,.35)}@keyframes kafab{to{transform:translateY(-35%)}}
 .ov.kilic1,.ov.kilic2{position:absolute;width:1.2%;height:20%;background:linear-gradient(#f0f0f0,#8a8a8a);transform-origin:bottom center;border-radius:2px}.ov.kilic1{animation:kilic1 1.1s ease-in-out infinite alternate}.ov.kilic2{animation:kilic2 1.1s ease-in-out infinite alternate}
 @keyframes kilic1{from{transform:rotate(-40deg)}to{transform:rotate(18deg)}}@keyframes kilic2{from{transform:rotate(40deg)}to{transform:rotate(-18deg)}}
 .ov.kor{position:absolute;width:30%;height:40%;background:radial-gradient(rgba(255,150,40,.4),rgba(255,120,20,0) 65%);animation:titre2 .6s ease-in-out infinite alternate}
 .ov.kv3{position:absolute;width:.9%;aspect-ratio:1;border-radius:50%;background:#ffd27a;box-shadow:0 0 6px 2px rgba(255,160,50,.8);animation:kv3 1s ease-out infinite}@keyframes kv3{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--x),var(--y))}}
 .ov.cekic{position:absolute;width:1.6%;height:22%;background:linear-gradient(#5a3a1a,#2a1a0c);transform-origin:bottom center;border-radius:2px;animation:cekic 1s ease-in infinite}@keyframes cekic{0%,100%{transform:rotate(-55deg)}45%{transform:rotate(8deg)}55%{transform:rotate(8deg)}}
 #kapigec{position:fixed;inset:0;z-index:9999;pointer-events:none;overflow:hidden}#kapigec i{position:absolute;top:0;width:50.2%;height:100%;background:repeating-linear-gradient(90deg,#4a2c14 0 14px,#3a2210 14px 16px),#3a2210;box-shadow:inset 0 0 40px rgba(0,0,0,.7);animation-duration:.95s;animation-delay:.3s;animation-timing-function:cubic-bezier(.6,.05,.3,1);animation-fill-mode:forwards}
 #kapigec i:before{content:'';position:absolute;left:0;right:0;top:22%;height:7%;background:#1c1a18;box-shadow:0 0 0 1px #5a5448}#kapigec i:after{content:'';position:absolute;left:0;right:0;top:70%;height:7%;background:#1c1a18;box-shadow:0 0 0 1px #5a5448}
 #kapigec .kl{left:0;transform-origin:left center;animation-name:kapiL}#kapigec .kr{right:0;transform-origin:right center;animation-name:kapiR}
 #kapigec .kl b,#kapigec .kr b{position:absolute;top:48%;width:14px;height:14px;border-radius:50%;background:#c9a24a;box-shadow:0 0 0 2px #1c1a18}#kapigec .kl b{right:10px}#kapigec .kr b{left:10px}
 @keyframes kapiL{0%{transform:none;opacity:1}85%{opacity:1}100%{transform:perspective(900px) rotateY(-85deg);opacity:0}}@keyframes kapiR{0%{transform:none;opacity:1}85%{opacity:1}100%{transform:perspective(900px) rotateY(85deg);opacity:0}}
 #kapigec.hiz i{animation-duration:.7s;animation-delay:.15s}
 `;document.head.appendChild(st);}
 /* ---------- ortam sesi ---------- */
 const A={k:null,out:null,src:[],tm:[]};
 function ctx(f){try{if(CFG&&(CFG.ses===false||CFG.amb===0))return null;_AC=_AC||new (window.AudioContext||window.webkitAudioContext)();if(_AC.state!=='running'){_AC.resume&&_AC.resume();return f?_AC:null;}return _AC;}catch(e){return null;}}
 let NB=null;function noiseBuf(c){if(NB&&NB.sampleRate===c.sampleRate)return NB;const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;l=(l+0.04*w)/1.04;d[i]=l*9;}return NB=b;}
 function murmur(c,out,f,q,v,lfoHz){const s=c.createBufferSource();s.buffer=noiseBuf(c);s.loop=true;const g=c.createGain();g.gain.value=v;[f*.6,f,f*1.7].forEach((ff,i)=>{const b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=ff;b.Q.value=1.4;const gg=c.createGain();gg.gain.value=.35;const l=c.createOscillator(),lg=c.createGain();l.frequency.value=2.4+i*1.3+Math.random();lg.gain.value=.3;l.connect(lg).connect(gg.gain);s.connect(b).connect(gg).connect(g);l.start();A.src.push(l);});g.connect(out);s.start();A.src.push(s);}
 function ruzgar(c,out,v){const s=c.createBufferSource();s.buffer=noiseBuf(c);s.loop=true;const b=c.createBiquadFilter();b.type='lowpass';b.frequency.value=260;const g=c.createGain();g.gain.value=v;const l=c.createOscillator(),lg=c.createGain();l.frequency.value=.09;lg.gain.value=v*.6;l.connect(lg).connect(g.gain);s.connect(b).connect(g).connect(out);s.start();l.start();A.src.push(s,l);}
 function ses2(c,out,v,f1,f2){const t=c.currentTime,o=c.createOscillator(),g=c.createGain(),b1=c.createBiquadFilter(),b2=c.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(130+Math.random()*40,t);o.frequency.linearRampToValueAtTime(100+Math.random()*30,t+.6);b1.type='bandpass';b1.frequency.value=f1;b1.Q.value=5;b2.type='bandpass';b2.frequency.value=f2;b2.Q.value=5;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.08);g.gain.linearRampToValueAtTime(0,t+.65);o.connect(b1).connect(g);o.connect(b2).connect(g);g.connect(out);o.start(t);o.stop(t+.7);}
 function clang(c,out,v){const t=c.currentTime,f=1100+Math.random()*900;[1,2.76,5.4].forEach((m,i)=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(v/(i+1),t);g.gain.exponentialRampToValueAtTime(.0008,t+.5/(i+1));o.connect(g).connect(out);o.start(t);o.stop(t+.55);});const n=c.createBufferSource();n.buffer=noiseBuf(c);const h=c.createBiquadFilter();h.type='highpass';h.frequency.value=3000;const ng=c.createGain();ng.gain.setValueAtTime(v*.8,t);ng.gain.exponentialRampToValueAtTime(.001,t+.06);n.connect(h).connect(ng).connect(out);n.start(t);n.stop(t+.08);}
 function thud(c,out,v,f0){const t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f0||170,t);o.frequency.exponentialRampToValueAtTime(50,t+.15);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(out);o.start(t);o.stop(t+.22);}
 function pluck(c,out,f,v){const t=c.currentTime,o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='triangle';o.frequency.value=f;lp.type='lowpass';lp.frequency.value=2200;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+.7);o.connect(lp).connect(g).connect(out);o.start(t);o.stop(t+.75);}
 function bell(c,out,f,v){const t=c.currentTime;[1,2.01,3.2].forEach((m,i)=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(v/(i+1),t);g.gain.exponentialRampToValueAtTime(.0005,t+2.2/(i+1));o.connect(g).connect(out);o.start(t);o.stop(t+2.3);});}
 function chirp(c,out,v){const t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type='sine';const f=2800+Math.random()*1200;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.35,t+.09);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g).connect(out);o.start(t);o.stop(t+.14);}
 const every=(fn,min,max)=>{let live=true;const go=()=>{if(!live)return;fn();A.tm.push(setTimeout(go,min+Math.random()*(max-min)));};A.tm.push(setTimeout(go,min*.5+Math.random()*min));A.tm.push({stop:()=>{live=false;}});};
 const rp=()=>Math.random()*1.7-.85,rr=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
 function pan(c,out,p){try{if(c.createStereoPanner){const s=c.createStereoPanner();s.pan.value=p;s.connect(out);return s;}}catch(e){}return out;}
 function nb(c,out,t,dur,type,f,q,v,atk){const n=c.createBufferSource();n.buffer=noiseBuf(c);const b=c.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+(atk||.004));g.gain.exponentialRampToValueAtTime(.0005,t+dur);n.connect(b).connect(g).connect(out);n.start(t);n.stop(t+dur+.03);}
 const VOW={a:[800,1250],e:[520,1850],i:[320,2300],o:[500,900],u:[350,720]};
 function vox(c,out,t,f0,f1,vw,dur,v){const o=c.createOscillator(),g=c.createGain(),F=VOW[vw]||VOW.a;o.type='sawtooth';o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.04,dur/3));g.gain.setValueAtTime(v,t+dur*.6);g.gain.linearRampToValueAtTime(0,t+dur);F.forEach((f,i)=>{const b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=7;const gg=c.createGain();gg.gain.value=i?.5:1;o.connect(b).connect(gg).connect(g);});g.connect(out);o.start(t);o.stop(t+dur+.02);nb(c,out,t,dur*.8,'bandpass',F[1]*1.4,2,v*.18,.03);}
 function seslen(c,out,vows,base,step,v,sp){const p=pan(c,out,rp());let t=c.currentTime+.02;vows.split('').forEach((w,i)=>{const d=sp*rr(.8,1.2),fa=base*(1+(vows.length-i)*step*.2);vox(c,p,t,fa,fa*rr(.85,1.05),w,d,v);t+=d*rr(1,1.2);});}
 function para(c,out,v){const p=pan(c,out,rp());const t=c.currentTime,f=rr(3000,4200),n=Math.floor(rr(3,6));for(let i=0;i<n;i++){const tt=t+i*rr(.045,.09);[1,1.51,2.3].forEach((m,k)=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f*m*(1+Math.random()*.03);g.gain.setValueAtTime(v/(k+1),tt);g.gain.exponentialRampToValueAtTime(.0005,tt+.16/(k+1)+.04);o.connect(g).connect(p);o.start(tt);o.stop(tt+.22);});}}
 function terazi(c,out,v){const p=pan(c,out,rp()),t=c.currentTime;[0,.17,.3].forEach((d,i)=>{nb(c,p,t+d,.05,'bandpass',i===2?2600:1900,3,v);const o=c.createOscillator(),g=c.createGain();o.frequency.value=700+i*90;g.gain.setValueAtTime(v*.5,t+d);g.gain.exponentialRampToValueAtTime(.0005,t+d+.07);o.connect(g).connect(p);o.start(t+d);o.stop(t+d+.09);});}
 function esek(c,out,v){const p=pan(c,out,rp());let t=c.currentTime+.02;for(let k=0;k<3;k++){vox(c,p,t,330,560,'e',.55-k*.06,v);t+=.5;vox(c,p,t,360,210,'o',.6,v*1.05);t+=.7;}}
 function tavuk(c,out,v){const p=pan(c,out,rp());let t=c.currentTime;const n=Math.floor(rr(3,7)),f=rr(520,820);for(let i=0;i<n;i++){const o=c.createOscillator(),g=c.createGain(),b=c.createBiquadFilter();o.type='square';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.4,t+.05);b.type='bandpass';b.frequency.value=f*2;b.Q.value=3;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(b).connect(g).connect(p);o.start(t);o.stop(t+.09);t+=rr(.07,.16);}}
 function gicirti(c,out,v){const p=pan(c,out,rp()),t=c.currentTime,o=c.createOscillator(),g=c.createGain(),b=c.createBiquadFilter(),l=c.createOscillator(),lg=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(70,t);o.frequency.linearRampToValueAtTime(rr(95,130),t+1.3);b.type='bandpass';b.Q.value=4;b.frequency.setValueAtTime(450,t);b.frequency.linearRampToValueAtTime(900,t+1.3);l.frequency.value=rr(9,15);lg.gain.value=v*.6;l.connect(lg).connect(g.gain);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.2);g.gain.linearRampToValueAtTime(0,t+1.4);o.connect(b).connect(g).connect(p);o.start(t);l.start(t);o.stop(t+1.5);l.stop(t+1.5);}
 function bakir(c,out,v){const p=pan(c,out,rp()),t=c.currentTime,n=Math.floor(rr(4,9)),f=rr(1300,2100);for(let i=0;i<n;i++){const tt=t+i*.19+rr(-.01,.01),ff=f*(i%2?1.12:1);const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.frequency.value=ff;lp.type='lowpass';lp.frequency.value=2600;g.gain.setValueAtTime(v,tt);g.gain.exponentialRampToValueAtTime(.0005,tt+.12);o.connect(lp).connect(g).connect(p);o.start(tt);o.stop(tt+.14);}}
 function kumas(c,out,v){const p=pan(c,out,rp());nb(c,p,c.currentTime,rr(.3,.7),'bandpass',rr(1800,3200),.8,v,.12);}
 function pazarKur(c,out){murmur(c,out,800,1,.09);murmur(c,out,350,1,.05);
  every(()=>para(c,out,.045),1800,4200);
  every(()=>seslen(c,out,pick(['aeei','oaa','aaii','eoa','uaa']),rr(115,150),.12,.1,.2),3200,7500);
  every(()=>seslen(c,out,pick(['iea','aei','eaa']),rr(200,260),.1,.07,.17),6000,13000);
  every(()=>terazi(c,out,.05),5000,11000);
  every(()=>kumas(c,out,.03),4000,9000);
  every(()=>tavuk(c,out,.03),9000,20000);
  every(()=>bakir(c,out,.025),11000,24000);
  every(()=>gicirti(c,out,.035),14000,30000);
  every(()=>esek(c,out,.045),28000,55000);}
 function davul(c,out,t,v,tek){if(tek){nb(c,out,t,.09,'bandpass',2300,1.5,v*.7,.002);}else{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(115,t);o.frequency.exponentialRampToValueAtTime(52,t+.14);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.32);o.connect(g).connect(out);o.start(t);o.stop(t+.34);nb(c,out,t,.03,'lowpass',900,.5,v*.4,.001);}}
 function davulDizi(c,out,v){const t=c.currentTime+.05,B=.34,pat=[0,0,1,0,0,0,1,1,0,1,0,0,1,1,1,0];pat.forEach((tek,i)=>davul(c,out,t+i*B*.5,v*(i%4===0?1.1:.8),tek));}
 function boru(c,out,v){const p=pan(c,out,rp()*.5);let t=c.currentTime+.02;[[311,.35],[466,.35],[622,.9]].forEach(([f,d])=>{[1,1.004].forEach(m=>{const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=f*m;lp.type='lowpass';lp.frequency.value=1500;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.06);g.gain.setValueAtTime(v,t+d*.8);g.gain.linearRampToValueAtTime(0,t+d);o.connect(lp).connect(g).connect(p);o.start(t);o.stop(t+d+.02);});t+=d*1.02;});}
 function kum(c,out,v){const p=pan(c,out,rp()),t=c.currentTime,n=Math.floor(rr(3,6));for(let i=0;i<n;i++)nb(c,p,t+i*rr(.16,.26),.07,'lowpass',rr(1800,3000),.6,v,.003);}
 function kalkan(c,out,v){const p=pan(c,out,rp()),t=c.currentTime;nb(c,p,t,.09,'lowpass',700,.7,v,.001);const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(240,t);o.frequency.exponentialRampToValueAtTime(110,t+.1);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(p);o.start(t);o.stop(t+.18);}
 function kavga(c,out,v){const n=Math.floor(rr(2,5));let d=0;for(let i=0;i<n;i++){const dd=d;A.tm.push(setTimeout(()=>{try{if(c.state!=='running')return;if(Math.random()<.7)clang(c,out,v);else kalkan(c,out,v*1.2);if(Math.random()<.35)seslen(c,out,pick(['o','a','u']),rr(95,125),.05,.07,.16);}catch(e){}},dd));d+=rr(260,620);}}
 function tezahurat(c,out,v){const t=c.currentTime,g=c.createGain(),s=c.createBufferSource();s.buffer=noiseBuf(c);const b=c.createBiquadFilter();b.type='bandpass';b.frequency.setValueAtTime(700,t);b.frequency.linearRampToValueAtTime(1300,t+.9);b.Q.value=.8;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.6);g.gain.exponentialRampToValueAtTime(.001,t+2.4);s.connect(b).connect(g).connect(out);s.start(t);s.stop(t+2.5);for(let i=0;i<18;i++)nb(c,pan(c,out,rp()),t+.3+Math.random()*1.6,.04,'highpass',rr(1800,3500),.7,v*.18,.001);seslen(c,out,'oooa',rr(100,130),.08,v*.5,.35);seslen(c,out,'aao',rr(190,240),.08,v*.3,.3);}
 function ooh(c,out,v){const t=c.currentTime;[0,1,2].forEach(i=>vox(c,pan(c,out,rp()),t+i*.05,rr(110,200),rr(90,160),'o',1.1,v));nb(c,out,t,1.2,'bandpass',600,1,v*.6,.4);}
 function gong(c,out,v){bell(c,out,rr(98,120),v);}
 function arenaKur(c,out){murmur(c,out,650,1,.1);murmur(c,out,320,1,.05);
  every(()=>kavga(c,out,.12),1600,4200);
  every(()=>kum(c,out,.05),2500,6000);
  every(()=>tezahurat(c,out,.24),7000,15000);
  every(()=>ooh(c,out,.05),9000,20000);
  every(()=>davulDizi(c,out,.13),14000,26000);
  every(()=>boru(c,out,.05),32000,60000);
  every(()=>gong(c,out,.08),26000,52000);
  every(()=>seslen(c,out,pick(['eoa','aaa','iea']),rr(120,150),.1,.08,.2),5500,12000);}
 const SC={
  han(c,o){murmur(c,o,520,1,.07);const N=[293.66,349.23,392,440,523.25,587.33,440,392];every(()=>{clang(c,o,.04);},4000,9000);},
  pazar(c,o){pazarKur(c,o);},
  arena(c,o){arenaKur(c,o);},
  demir(c,o){let k=0;A.tm.push(setInterval(()=>{if(c.state!=='running')return;k++;const m=k%6;if(m===0||m===1||m===3){thud(c,o,.22,190);clang(c,o,.22);}},420));every(()=>{const t=c.currentTime,n=c.createBufferSource();n.buffer=noiseBuf(c);const h=c.createBiquadFilter();h.type='highpass';h.frequency.value=4500;const g=c.createGain();g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);n.connect(h).connect(g).connect(o);n.start(t);n.stop(t+.06);},150,700);},
  saray(c,o){[130.8,196,261.6].forEach((f,i)=>{const z=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();z.type='sine';z.frequency.value=f;g.gain.value=.05;l.frequency.value=.07+i*.03;lg.gain.value=.03;l.connect(lg).connect(g.gain);z.connect(g).connect(o);z.start();l.start();A.src.push(z,l);});every(()=>bell(c,o,523.25*[1,1.2,.75][Math.floor(Math.random()*3)],.07),3500,8000);every(()=>{thud(c,o,.08,300);setTimeout(()=>{try{thud(c,o,.07,280);}catch(e){}},420);},5000,10000);},
  kapi(c,o){ruzgar(c,o,.12);every(()=>{thud(c,o,.16,420);setTimeout(()=>{try{thud(c,o,.14,380);}catch(e){}},170);setTimeout(()=>{try{thud(c,o,.12,400);}catch(e){}},340);},3500,7000);every(()=>chirp(c,o,.04),5000,12000);},
  sehir(c,o){ruzgar(c,o,.05);murmur(c,o,600,1,.03);every(()=>{chirp(c,o,.05);setTimeout(()=>{try{chirp(c,o,.04);}catch(e){}},140);},2500,7000);}};
 function stop(){A.tm.forEach(t=>{try{if(t&&t.stop)t.stop();else{clearInterval(t);clearTimeout(t);}}catch(e){}});A.tm=[];const o=A.out,src=A.src,c=_AC;A.out=null;A.src=[];A.k=null;if(o&&c){try{o.gain.cancelScheduledValues(c.currentTime);o.gain.setTargetAtTime(0,c.currentTime,.05);}catch(e){}setTimeout(()=>{src.forEach(s=>{try{s.stop();}catch(e){}});try{o.disconnect();}catch(e){}},350);}}
 window.ambSet=function(k){try{if(k===A.k)return;stop();if(!k)return;const c=ctx();if(!c)return;const o=c.createGain();o.gain.value=0;o.connect(c.destination);o.gain.setTargetAtTime(Math.max(.0002,.55*(window.sesVol?window.sesVol('vAmb'):1)*({pazar:1.0,arena:.8,demir:2.4,saray:.45,kapi:.35}[k]||1)),c.currentTime,.4);A.out=o;A.k=k;SC[k]&&SC[k](c,o);}catch(e){}};
 window.ambK=()=>A.k;
 window.ambVol=function(){try{if(A.out&&A.k)A.out.gain.setTargetAtTime(Math.max(.0002,.55*window.sesVol('vAmb')*({pazar:1.0,arena:.8,demir:2.4,saray:.45,kapi:.35}[A.k]||1)),_AC.currentTime,.1);}catch(e){}};
 /* kodla üretilen ortam sesi kapalı (oyun_01); boşuna ses düğümü kurmasın */window.ambKur=function(){try{if(!window.__uretSes||!S||S.ekran!=='oyun'||(CFG&&(CFG.ses===false||CFG.amb===0))){window.ambSet(null);return;}
  if(S.duello){window.ambSet(S.duello.tip==='turnuva'||S.duello.tip==='arena'?'arena':null);return;}
  if(S.savas||S.ikna||S.kusatma){window.ambSet(null);return;}
  if(S.mod==='sehir'){const p=S.panel;window.ambSet(!p?'sehir':{han:'han',pazar:'pazar',tuccar:'pazar',arena:'arena',demirci:'demir',lord:'saray',kapi:'kapi'}[p]||'sehir');return;}
  window.ambSet(null);}catch(e){}};
 if(document.body)['click','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{try{if(CFG&&(CFG.ses===false||CFG.amb===0))return;_AC=_AC||new (window.AudioContext||window.webkitAudioContext)();if(_AC.state!=='running'){const p=_AC.resume();if(p&&p.then)p.then(()=>{if(window.ambKur&&!A.k)window.ambKur();});}else if(window.ambKur&&!A.k)window.ambKur();}catch(e){}},{passive:true}));
 document.addEventListener&&document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else window.ambKur&&window.ambKur();});
 /* kapı geçişi */
 let onceki={mod:null,panel:null};
 window.kapiAc=kapiAc;function kapiAc(hiz){try{if(!document.body||document.getElementById('kapigec'))return;const d=document.createElement('div');d.id='kapigec';if(hiz)d.className='hiz';d.innerHTML='<i class="kl"><b></b></i><i class="kr"><b></b></i>';document.body.appendChild(d);setTimeout(()=>{try{d.remove();}catch(e){}},1400);
  const c=ctx();if(c&&c.state==='running'){const t=c.currentTime,o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(70,t+.1);o.frequency.linearRampToValueAtTime(130,t+.7);lp.type='lowpass';lp.frequency.value=380;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.2);g.gain.linearRampToValueAtTime(0,t+.8);o.connect(lp).connect(g).connect(c.destination);o.start(t);o.stop(t+.85);const b=c.createGain();b.gain.value=.12;b.connect(c.destination);thud(c,b,1,110);}}catch(e){}}
 const _r3=render;render=function(){try{if(S&&S.ekran==='oyun'){const mod=S.mod,pn=S.panel;if(onceki.mod!==null){if(mod==='sehir'&&!onceki.panel&&pn&&!S.aktif)kapiAc(false);else if(mod==='sehir'&&onceki.mod==='dunya'&&!S.aktif&&!window.__varis36/* haritada kalınacak */)kapiAc(true);}onceki={mod,panel:pn};}}catch(e){}const r=_r3.apply(this,arguments);try{window.ambKur&&window.ambKur();}catch(e){}return r;};
 /* ayarlara ortam sesi */
 const _ay=ayarlarHTML;ayarlarHTML=function(){return _ay.apply(this,arguments)+`<label>Ortam sesi</label><div class="seg"><button class="${CFG.amb===0?'':'on'}" data-a="amb" data-i="1">🔊 Açık</button><button class="${CFG.amb===0?'on':''}" data-a="amb" data-i="0">🔇 Kapalı</button></div><p class="note">Han, pazar, arena, demirci ve saray için hafif ortam sesleri.</p>`;};
 if(document.body)document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-a="amb"]');if(!b)return;e.stopPropagation();CFG.amb=+b.dataset.i;cfgKaydet();if(CFG.amb===0)window.ambSet(null);else window.ambKur();try{if($('#ov')&&!$('#ov').hidden)menuAc();else render();}catch(er){}},true);
 /* düello sesleri */
 const _dc2=duelloCevap;duelloCevap=function(c){const r=_dc2.apply(this,arguments);try{const d=S&&S.duello,a=d&&d.anim,cx=ctx();if(a&&cx){const o=cx.createGain();o.gain.value=.5;o.connect(cx.destination);if(a.t==='blok'||a.t==='takas')clang(cx,o,.18);else if(a.t==='vur'){clang(cx,o,.14);thud(cx,o,.2,220);}else if(a.t==='yedi')thud(cx,o,.28,150);setTimeout(()=>{try{o.disconnect();}catch(e){}},900);}}catch(e){}return r;};
})();
function fsArka(k){const sk={savas:'savas',arena:'kapi',koy:'koy',ikna:'koy',cadir:'cadir'}[k]||k;
 return `<div class="fsarka fs-${k}" aria-hidden="true"><div class="fsres">${_sceneAsil(sk)}</div>${ANIM_OV[sk]?`<div class="fsov">${ANIM_OV[sk]}</div>`:''}<div class="fskarart"></div></div>`;}
/* ---- karakter görünümü ---- */
const GOR={
 ten:[['#f2d6c0','Açık'],['#e6c2a2','Buğday'],['#d4a47c','Esmer'],['#b07c58','Bronz'],['#8a5a3c','Koyu']],
 sac:[['#1a110a','Kara'],['#3e2614','Kestane'],['#7a4e26','Kahve'],['#a87a42','Koyu sarı'],['#c8a468','Sarı'],['#8a3a1e','Kızıl'],['#9a948a','Kır']],
 goz:[['#4a2c18','Kahve'],['#3a5a30','Yeşil'],['#3a4a6a','Mavi'],['#6a5030','Ela'],['#5a6a7a','Gri']],
 yuz:[['dar','İnce yüz'],['orta','Düz yüz'],['genis','Geniş yüz']],
 sakal:[['temiz','Temiz'],['ince','İnce'],['kisa','Kısa sakal'],['tam','Gür sakal'],['biyik','Bıyıklı']]};
const GOR_AD={ten:'Ten rengi',sac:'Saç rengi',goz:'Göz rengi',yuz:'Yüz şekli',sakal:'Sakal'};
function gorRast(){const p=a=>a[Math.floor(Math.random()*a.length)][0];S.gorunum={ten:p(GOR.ten),sac:p(GOR.sac),goz:p(GOR.goz),yuz:p(GOR.yuz),sakal:p(GOR.sakal)};}
function gorunum(){if(!S.gorunum)gorRast();return S.gorunum;}
function oyuncuPortre(ruh,uid){const K=KIYAFET[(S.donanim&&S.donanim.kiyafet)||'entari'],g=gorunum();return portre({tip:S.cins==='kadin'?'kiz':'delikanli',kul:S.civ?S.civ.k:'osm',seed:'oyuncu-'+S.ad,ruh:ruh||'notr',elb:K.renk,uid:uid||'o',ten:g.ten,sac:g.sac,goz:g.goz,yuzTip:g.yuz,sakal:S.cins==='kadin'?'yok':g.sakal,yas:S.civ&&S.donanim?Math.max(18,Math.min(60,(typeof yas==='function'?yas():20))):20});}
function gorHTML(){const g=gorunum();const kadin=S.cins==='kadin';
 const satir=k=>`<label>${GOR_AD[k]}</label><div class="gorsec">${GOR[k].map(([v,a])=>k==='ten'||k==='sac'||k==='goz'?`<button class="renk ${g[k]===v?'on':''}" data-a="gor" data-k="${k}" data-v="${v}" title="${a}" aria-label="${a}" style="background:${v}"></button>`:`<button class="${g[k]===v?'on':''}" data-a="gor" data-k="${k}" data-v="${v}">${a}</button>`).join('')}</div>`;
 return `<div class="gorkutu"><div class="gorprt">${oyuncuPortre('notr','gk')}<button class="mini" data-a="gorRast">🎲 Rastgele</button></div><div class="gorsag"><h4>Görünüşün</h4>${['ten','sac','goz','yuz'].concat(kadin?[]:['sakal']).map(satir).join('')}<p class="note">Bu yüz; envanterde, düğünde, sohbetlerde ve ara sahnelerde seninle olacak.</p></div></div>`;}
/* ---- haritada şehir arama ---- */
function harAraSonuc(){const q=(UI.harAra||'').trim().toLocaleLowerCase('tr');if(!q)return '<p class="note">Bir şehrin adını yaz; haritada işaretlenir. Haritaya dokunarak da seçebilirsin.</p>';
 const L=Object.keys(CITIES).filter(c=>c!==S.sehir&&CITIES[c].ad.toLocaleLowerCase('tr').includes(q)).sort((a,b)=>gunSayisi(S.sehir,a)-gunSayisi(S.sehir,b)).slice(0,6);
 if(!L.length)return '<p class="note">Böyle bir şehir bulunamadı.</p>';
 return L.map(c=>{const YB=yolBilgi(c);return `<button class="chip ${S.hedef===c?'on':''}" data-c="${c}">${CITY_EK[c].b>=3?'🏙':CITY_EK[c].b>=2?'🏘':'🏠'} ${CITIES[c].ad} · ${YB.g} gün · ≈${YB.gider} akçe<small>${KUL_AD[CITY_EK[c].kul]}${YB.deniz?' · ⛵ deniz yolu':''}${S.fiyatDefteri[c]?' · fiyatlarını '+(S.gun-S.fiyatDefteri[c].gun)+' gün önce gördün':''}</small></button>`;}).join('');}
function harListeHTML(){return `<div class="harara"><input type="search" id="harAra" placeholder="🔍 Şehir ara… (örn. Bursa)" value="${esc(UI.harAra||'')}" autocomplete="off" autocapitalize="off"><div id="harSonuc">${harAraSonuc()}</div></div>`;}
/* ---- sahaf sekmesi, huzur ---- */
function tuccarSekHTML(){const sk=UI.tucSek||'terzi';return `<div class="seg wrap tucsek">${[['terzi','🧵 Terzi'],['kervan','🐪 Kervanlar'],['sahaf','📚 Sahaf'],['haber','🗣 Sohbet ve haber']].filter(([k])=>k!=='kervan'||acik('kervan')).map(([k,a])=>`<button class="${sk===k?'on':''}" data-a="tucSek" data-k="${k}">${a}</button>`).join('')}</div>`;}
/* ---- savaş sarmalayıcıları ---- */
const _savasEmir2=savasEmir2;
savasEmir2=function(k){const sv=S.savas;if(sv&&!sv.bitti&&!sv.ogr&&k!=='cek'&&(EMIR_TAKTIK[k]||0)>S.beceri.taktik){toast('Bu emri verebilmek için taktik bilgin yetmiyor.');return;}
 if(sv&&!sv.bitti&&!sv.enerjiAlindi&&(sv.kendin||sv.okcuBen)&&k!=='cek'){sv.enerjiAlindi=true;S.enerji=Math.max(0,enerji()-20);}
 const r=_savasEmir2(k);if(sv)sv.duelTur=null;return r;};
const _savasBitir=savasBitir;
savasBitir=function(s){const sv=S.savas,once=sv&&sv.bitti;_savasBitir(s);if(sv&&!once&&s==='zafer'){sv.loot=ganimetUret(sv.ilk);sv.loot.forEach(x=>sv.kayit.push('Ganimet: '+x));}};
const _duelloBitir=duelloBitir;
duelloBitir=function(z){const d=S.duello;if(d&&d.tip==='meydan'){const p=snap();d.bitti=true;d.zafer=z;d.sonMetin=meydanSonuc(z,d);d.chg=fark(p);return;}return _duelloBitir(z);};
const _duelloKapat=duelloKapat;
duelloKapat=function(){const d=S.duello;if(d&&d.tip==='meydan'){clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.duello=null;if(S.savas&&!S.savas.bitti)S.savas.faz='sec';kaydet();render();window.scrollTo(0,0);return;}return _duelloKapat();};
const _turnuvaTur=turnuvaTur;
/* ---- siyaset sohbeti ---- */
function huzurAc(){const c=S.sehir;S.huzur=huzurSoru(c);S.kabulGun[c]=S.gun;}

/* ================= ADIM 47: denge, ipuçları, çeşitlilik, vuruş hissi ================= */
savasNiyetDogruluk=function(){return Math.min(0.85,0.5+S.beceri.taktik/1000*0.9+(S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme')?0.05:0)+(S.savas&&S.savas.ogr?1:0));};
/* kitap: kıtlık ama ipucu */
sahafKitaplari=function(c,gun){const kul=SEHIR_KULTUR(c),d=Math.floor((gun==null?S.gun:gun)/75);return Object.keys(KITAPLAR).filter(k=>KITAPLAR[k].kul.includes(kul)&&hsh(c+k+d)%100<(KITAPLAR[k].f>=700?20:34)).slice(0,2);};
function kitapIpucu(){S.kitaplar=S.kitaplar||[];S.okunan=S.okunan||[];let en=null;
 komsular(S.sehir).concat(Object.keys(CITIES).filter(c=>c!==S.sehir&&gunSayisi(S.sehir,c)<=8)).forEach(c=>{if(c===S.sehir)return;const L=sahafKitaplari(c).filter(k=>!S.kitaplar.includes(k)&&!S.okunan.includes(k));if(L.length){const g=gunSayisi(S.sehir,c);if(!en||g<en.g)en={c,k:L[0],g};}});
 return en?`<p class="note">🗣 Sahaf fısıldadı: ${ekle(CITIES[en.c].ad,'de')} bir tüccarın elinde <b>${KITAPLAR[en.k].ad}</b> varmış (${en.g} gün yol).</p>`:'';}
const _sahafHTML=sahafHTML;sahafHTML=function(){return _sahafHTML()+kitapIpucu();};
/* huzurda yeni soru tipleri */
const _huzurSoru=huzurSoru;
huzurSoru=function(c){const r=Math.random();
 if(r<0.25){const L=Object.keys(MALLAR).filter(g=>MALLAR[g].kat==='yemek'||MALLAR[g].kat==='ham'||MALLAR[g].kat==='mamul').map(g=>[g,fiyat(c,g)/MALLAR[g].b]).sort((a,b)=>a[1]-b[1]);
  const d=L[0][0],y=L.slice(-8).map(x=>x[0]).sort(()=>Math.random()-0.5).slice(0,2);
  return {c,tip:'pahali',soru:'"Tüccarlar çarşıdan mal taşıyor. Söyle, bugün hangi malı en ucuza bulursun?"',sec:[{m:`${MALLAR[d].ad} en ucuzu.`,d:true},...y.map(g=>({m:`${MALLAR[g].ad} en ucuzu.`,d:false}))].sort(()=>Math.random()-0.5)};}
 if(r<0.45&&(S.tarihDone||[]).length){const T=TARIH[S.tarihDone[S.tarihDone.length-1]];const yan=TARIH.filter(x=>x!==T).sort(()=>Math.random()-0.5).slice(0,2);const kes=t=>t.m.split(';')[0].slice(0,90);
  return {c,tip:'dunya',soru:'"Dünyada son günlerde büyük bir haber duydun mu?"',sec:[{m:kes(T),d:true},...yan.map(t=>({m:kes(t),d:false}))].sort(()=>Math.random()-0.5)};}
 return _huzurSoru(c);};
/* şahsiyetler: çeşitli diyalog, kurgusal olanlar işaretli */
(function(){const YEREL=['Gıyâseddin Ustası','Mirza Ipekçi','Hasan Reis','Kefeli Hacı Hüseyin','Bayram Han','İskender Paşa','Kazan Molla','Yaroslavl Tüccarı','Poznan Kuyumcusu','Danzig Patriği','Kudüs Kustosu','Smolensk Voyvodası','Perekop Kapıcıbaşısı','Ryazan Sınır Voyvodası','Azak Beyi','Zara Podestà\'sı','Mevlevî Postnişini','Erdebil Dergâh Şeyhi','Hacıtarhan Hanı','Smolensk Voyvodası'];
 const SOR={zanaat:['Bir işi ustalıkla bitirmenin sırrı nedir?','Çırağınız olabilir miyim, bir gün dirseğe kadar ter dökeyim.'],bilgi:['Okuduğunuz en tuhaf bilgi hangisiydi?','Bana bir şey öğretin, karşılığında ağırlığınca sadakat.'],siyaset:['Bu şehir nasıl ayakta duruyor, sizce?','Güçlülerle nasıl geçinirsiniz?'],hitabet:['Dinleyeni nasıl ikna edersiniz?','Bana bir söz öğretin ki sözüm geçsin.'],taktik:['Bir savaşı kazanmak mı zor, kaybetmemek mi?','Pusuyu nasıl fark edersiniz?'],ticaret:['Bu şehirde kâr nerede, zarar nerede?','Pazarın kuralını bir cümlede söyler misiniz?'],izsurme:['Bir izi nasıl okursunuz?','Bozkırda kaybolmamanın yolu nedir?'],binicilik:['Bir at nasıl dost olur?','Uzun yolda atınızı nasıl korursunuz?']};
 const CEV=['uzun uzun anlattı; bir iki cümlesi aklına kazındı.','önce susup düşündü, sonra bir anısını anlattı.','gülümsedi ve elini omzuna koydu: "Doğru soruyu sordun."','gözlerini kıstı: "Bunu ilk soran sensin."'];
 SAHISLAR.forEach(P=>{if(!/_sahis$/.test(P.id))return;const b=Object.keys(P.sec[0].e.beceri)[0],q=SOR[b]||SOR.bilgi;const h=hsh(P.id);
  if(YEREL.includes(P.ad)&&!/kurgusal/.test(P.unvan))P.unvan+=' (dönemin tipik bir figürü)';
  P.sec[0].m=q[h%2];P.sec[0].o=`${P.ad} ${CEV[h%4]} ${P.sec[0].o.split('. ').pop()}`;
  P.sec[1].m=`Yolculuktan bahsettim; ${q[(h+1)%2].toLocaleLowerCase('tr')}`;});
})();
/* tarihî şahısların kişiye özel sohbetleri (anlatıcı sesiyle, uydurma alıntı yok) */
(function(){const SON={zanaat:'Ustalık sırlarını öğrendin.',bilgi:'Bilgi dağarcığın genişledi.',siyaset:'Devlet işlerinin derinliğini kavradın.',hitabet:'Sözün gücünü yeniden keşfettin.',taktik:'Meydanı yeni bir gözle okudun.',ticaret:'Pazarın ince hesabını anladın.',izsurme:'Bozkırın ve yolun dilini öğrendin.',binicilik:'Atın ruhunu anladın.'};const OZEL={
 edirne:['Büyük bir kubbe nasıl ayakta durur?','Yükün duvarlara değil ayaklara bindirildiğini anlattı. Ustası Sinan\'ın Edirne için çizdiği sekiz ayaklı planı taş taş gösterirken gözleri parladı.'],
 selanik:['Selanik\'in cemaati nasıl bu kadar canlı?','Sürgünle gelen ailelerin dokuma atölyeleri, matbaalar ve ilim meclisleriyle şehri nasıl bir ticaret ve bilgi limanına çevirdiğini anlattı.'],
 belgrad:['Rumeli\'yi nasıl yönetirsiniz?','Yol, kale ve vergi işlerinin birbirine bağlı olduğunu anlattı: adaletle toplanan vergi orduyu doyurur, doyan ordu da sınırı korur.'],
 bursa:['Nefsimi nasıl terbiye ederim?','Sakin bir sesle gösterişin bir yük olduğunu, az ama sürekli çalışmanın kalbi yatıştırdığını anlattı. Sana bir kâse sıcak çorba ikram etti.'],
 izmir:['Akdeniz\'de usta kaptan olmanın sırrı nedir?','Rüzgârı, akıntıyı ve düşmanın rotasını okumayı anlattı; baskından önce limanları tek tek bilmenin gemiden daha değerli olduğunu söyledi.'],
 ankara:['Bu yaşta bu kadar bilgiyi nereden edindiniz?','Gençliğinde medrese medrese gezdiğini, bilginin hizmete dönüşmedikçe boş bir yük olduğunu anlattı.'],
 konya:['Sema neyi anlatır?','Bir elin göğe, öbürünün yere dönük olduğunu; alınanı paylaşmanın, dönerken merkezde sabit kalmanın örneğini anlattı.'],
 halep:['Halep\'in tarihini anlatır mısınız?','Şehrin Hitit\'ten Memlûk\'e uzanan katmanlarını, kalenin ve kapalı çarşının nasıl büyüdüğünü hanların hikâyesiyle anlattı.'],
 sam:['Gözlemevi ne işe yarar?','Yıldız cetvelleri, saat ve takvim hesabının yolculara ve ibadete nasıl hizmet ettiğini; mekanik saat tasarımlarını anlattı.'],
 kudus:['Hacıları nasıl ağırlıyorsunuz?','Konaklama, tercüman ve yol güvenliği işlerini; Osmanlı fermanlarının ziyaretçilere nasıl bir güvence sağladığını anlattı.'],
 erzurum:['Doğu sınırı nasıl savunulur?','Kalelere erzak, geçitlere gözcü yerleştirmeyi, kışın kar basan yolları hesaba katmanın savaştan önce gelen iş olduğunu anlattı.'],
 trabzon:['Karadeniz\'de ticaret nasıl yürür?','Kıyıdan kıyıya seyri, fırtına mevsimini ve Kefe-Trabzon hattında fındık, bal ve demir ticaretini anlattı.'],
 sofya:['Dervişlerin yolu nedir?','Halka hizmeti, sabrı ve tekke sofrasında herkesin payını anlattı; kapısının her yolcuya açık olduğunu söyledi.'],
 kefe:['Kefe pazarında en değerli mal nedir?','Buğday, tuz, balık ve kürkün kervan yollarının ucunda nasıl el değiştirdiğini, fiyatın limana gelen gemiye göre oynadığını anlattı.'],
 azak:['Bozkır akınlarından nasıl korunuyorsunuz?','Nehir kıyısında gözcü kuleleri, hızlı kayıklar ve sınır köylerinin dönüşümlü nöbetini anlattı.'],
 budin:['Budin sınırı nasıl işliyor?','Habsburg sınırındaki küçük çatışmaları, maaşı geciken garnizonların moralini ve Tuna kayıklarının ikmaldeki yerini anlattı.'],
 zara:['Venedik Dalmaçya\'yı nasıl elinde tutuyor?','Donanmayı, tuz ve kereste ticaretini, liman gümrüklerinin hazineye nasıl yük olmadan kazandırdığını anlattı.'],
 kandiye:['İkon yapmanın inceliği nedir?','Altın zemin üstüne sabırla katman katman boya sürmeyi; Bizans geleneğinin Venedik renkleriyle nasıl buluştuğunu anlattı.'],
 prag:['Servetinizi nasıl hayra çeviriyorsunuz?','Mahallede sokak döşetmeyi, hastane ve sinagog yaptırmayı, borç verirken adil davranmayı anlattı.'],
 novgorod:['Novgorod eskiden nasıl özgürdü?','Şehrin eski halk meclisini ve Hansa ile ticaretini, Moskova\'nın şehri nasıl dizginlediğini yüksek sesle değil içini çekerek anlattı.'],
 smolensk:['Litvanya sınırı nasıl?','Ahşap palisatları, kale burçlarını ve kış yollarında devriye düzenini anlattı.'],
 orkapi:['Kırım\'a giriş nasıl denetlenir?','Dar kara boğazını kapatan hendek ve surdan, tuz kervanlarının geçiş vergisinden söz etti.'],
 tebriz:['Safevî minyatürünün sırrı nedir?','İnce kıl fırçaları, altın yaldızı ve şiirle resmin birbirini tamamlamasını anlattı.'],
 kazvin:['Safevî devletini ayakta tutan nedir?','Kızılbaş boyları ile divan bürokrasisi arasındaki dengeyi ve Osmanlı\'yla yapılan barışın ülkeye nefes aldırdığını anlattı.'],
 isfahan:['Halı dokumanın inceliği nedir?','Düğüm sıklığını, ipek çözgüyü ve desenin kâğıttan tezgâha nasıl aktarıldığını anlattı.'],
 erdebil:['Ocağın gücü nereden gelir?','Müritlerin bağlılığından, dergâhın vakıf gelirinden ve yolcuya açık sofradan söz etti.'],
 hemedan:['Kızılbaş süvarisi neden güçlüdür?','Hızı, mızrağı ve boy bağlılığını anlattı; atını bir silah gibi değil akraba gibi bakmayı öğütledi.'],
 resht:['Gilan ipeği neden değerli?','Hazar kıyısının nemini, dut bahçelerini ve ipeğin Venedik\'e uzanan yolunu anlattı.'],
 napoli:['Tabiat sırları kitabınızda ne var?','Ayna ve mercek denemelerini, bitki ile hayvan gözlemlerini; merakın sınır tanımadığını anlattı.'],
 lyon:['Şiir yazarken ne hissedersiniz?','Sone biçimini, aşkı ve özgür düşünceyi; Lyon salonlarında okunan şiirlerin nasıl dolaştığını anlattı.'],
 varsova:['Lehçe şiir nasıl doğdu?','Latince yerine kendi dilinde yazmanın cesaretini, mersiyelerinde yası nasıl dile getirdiğini anlattı.'],
 lviv:['Matbaa nasıl çalışır?','Kurşun harf dökümünü, mürekkebi, sayfa dizmeyi ve ilk Slavca kitapların nasıl basıldığını anlattı.'],
 kazan:['Fetihten sonra Kazan nasıl?','Medresenin, Tatar âlimlerin ve Moskova\'nın değişen şehir düzeninin hikâyesini anlattı.'],
 nijni:['Tuz ticareti nasıl zenginleştirir?','Tuz kuyularını, Ural ötesine uzanan kürk yolunu ve nehir ulaşımının payını anlattı.'],
 yaroslavl:['Volga yolunda ne taşırsınız?','Kürk, bal, mum ve hububatı; nehir seferinin güvenlikle nasıl birbirine bağlı olduğunu anlattı.'],
 pskov:['Manastır hayatı nasıl?','Kayalara oyulmuş mağaraları, ağır surları ve ibadetle nöbetin iç içe geçişini anlattı.'],
 ryazan:['Akıncılara karşı ne yapıyorsunuz?','Gözcü hattını, kervan korumayı ve sınır köylerinin düzenini anlattı.'],
 vologda:['Moskova Şirketi neden Rusya yolunu açtı?','Beyaz Deniz limanını, kürk ve mum ticaretini, Hazar\'a yaptığı uzun yolculuğu anlattı.'],
 hacitarhan:['Astrahan\'ın önemi nedir?','Volga ağzındaki ticareti ve Hazar\'a açılan kapı olmanın getirdiği avantajı anlattı.'],
 saraycik:['Nogay atlıları nasıl savaşır?','Sürülerle birlikte konup göçmeyi, yay ve at üstünde hareketliliği anlattı.'],
 wilno:['Litvanya\'nın gücü nereden gelir?','Geniş toprakları, Wilno\'daki matbaayı ve Reform tartışmalarının meclislerde nasıl yankılandığını anlattı.'],
 kiev:['Ortodoks eğitimi nasıl sürüyor?','Ostrog akademisini ve Slavca kitap basımı için verdiği emeği anlattı.'],
 minsk:['Kitap yayıncılığı nasıl bir iş?','Reform fikirlerinin yerel dilde kitaplarla nasıl yayıldığını anlattı.'],
 danzig:['Hansa ticareti nasıl işler?','Buğday, kereste ve Baltık gemilerinin takvimini, lonca kurallarını anlattı.'],
 poznan:['Altın işçiliğinin sırrı nedir?','Tel çekmeyi, granülasyonu ve kilise eşyalarının nasıl yapıldığını anlattı.'],
 konigsberg:['Dükalığa geçiş nasıl oldu?','Düzenin Lutherci dükalığa dönüştüğünü, Polonya Kralı\'na bağlılık yeminini sakin bir sesle anlattı.'],
 riga:['Livonya\'nın sonu nasıl geldi?','Moskova baskısını, düzenin dağılışını ve Kurland dükalığına geçişi hüzünle anlattı.']};
 SAHISLAR.forEach(P=>{if(!/_sahis$/.test(P.id))return;const x=OZEL[P.id.replace('_sahis','')];if(!x)return;const b=Object.keys(P.sec[0].e.beceri)[0],son=SON[b]||SON.bilgi;P.sec[0].m=x[0];P.sec[0].o=`${x[1]} ${son}`;
  P.sec[1].m='Hatırını sormaya geldim; küçük bir hediye getirdim. (80 akçe)';});
})();
/* harita: telefonda okunur etiket */
/* vuruş hissi: titreşim ve ses */
let _AC=null;function ses(f,s,v){try{if(CFG&&CFG.ses===false)return;_AC=_AC||new (window.AudioContext||window.webkitAudioContext)();const o=_AC.createOscillator(),g=_AC.createGain();o.type='triangle';o.frequency.setValueAtTime(f,_AC.currentTime);o.frequency.exponentialRampToValueAtTime(Math.max(30,f*0.4),_AC.currentTime+s);g.gain.setValueAtTime(v||0.12,_AC.currentTime);g.gain.exponentialRampToValueAtTime(0.001,_AC.currentTime+s);o.connect(g).connect(_AC.destination);o.start();o.stop(_AC.currentTime+s);}catch(e){}}
function hapIos(n){try{if(!document.body)return;const l=document.createElement('label');l.setAttribute('aria-hidden','true');l.style.cssText='position:fixed;left:-99px;top:-99px;opacity:0;pointer-events:none';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');l.appendChild(i);document.body.appendChild(l);l.click();for(let k=1;k<n;k++)setTimeout(()=>{try{l.click();}catch(e){}},k*80);setTimeout(()=>{try{l.remove();}catch(e){}},n*80+200);}catch(e){}}
function titre(p){try{if(CFG&&CFG.tit===false)return;if(navigator.vibrate){navigator.vibrate(p);return;}hapIos(Array.isArray(p)?Math.ceil(p.length/2):1);}catch(e){}}
const _dc=duelloCevap;duelloCevap=function(c){const r=_dc(c);try{const d=S&&S.duello,a=d&&d.anim;if(a){if(a.t==='yedi'){titre([45,30,45]);ses(110,0.18,0.16);}else if(a.t==='vur'){titre(28);ses(260,0.1,0.12);}else if(a.t==='blok'){titre(15);ses(520,0.08,0.08);}else if(a.t==='takas'){titre([30,20,30]);ses(180,0.14,0.14);}}}catch(e){}return r;};
const _se2=savasEmir2;savasEmir2=function(k){const r=_se2(k);try{const o=S.savas&&S.savas.son;if(o){titre(o.kotu?[60,40,60]:o.iyi?[30,20,60]:30);ses(o.kotu?90:o.iyi?300:180,0.2,0.14);}}catch(e){}return r;};
const _oa=okAt;okAt=function(p){const o=S.savas&&S.savas.dusman.sayi;_oa(p);try{if(S.savas&&S.savas.dusman.sayi<o){titre(30);ses(420,0.08,0.1);}else ses(160,0.06,0.05);}catch(e){}};

/* ================= OLAYLAR ================= */
document.addEventListener('input',ev=>{const t=ev.target;if(t&&t.id==='harAra'){UI.harAra=t.value;const e=document.getElementById('harSonuc');if(e)e.innerHTML=harAraSonuc();}});
document.addEventListener('click',ev=>{
 const ad=document.getElementById('ad');if(S&&ad)S.ad=ad.value.trim();
 const yy=ev.target.closest('[data-y]');
 if(yy&&!yy.dataset.a&&S&&S.ekran==='oyun'&&S.mod==='dunya'&&!S.aktif&&!S.enc&&!S.savas){S.hedefYer=yy.dataset.y;S.hedef=null;UI.erzakUyari=null;kaydet();render();yolPaneleKaydir();return;}
 const sh=ev.target.closest('[data-c]');
 /* data-a taşıyan düğme haritadaki şehir değildir: krallıktaki vali ve vassal düğmeleri haritadayken çalışmıyordu (28 Aralık) */if(sh&&!sh.dataset.a&&S&&S.ekran==='oyun'&&S.mod==='dunya'&&!S.aktif&&!S.enc&&!S.savas){const k=sh.dataset.c;if(k!==S.sehir){S.hedef=k;S.hedefYer=null;UI.erzakUyari=null;kaydet();render();try{if(sh.classList&&sh.classList.contains('chip'))kameraTakip(CITIES[k],true);}catch(e){}yolPaneleKaydir();}return;}
 const bn=ev.target.closest('[data-b]');
 if(bn&&S&&S.ekran==='oyun'&&S.mod==='sehir'&&!S.savas&&!S.aktif){const kid=binaKilit(bn.dataset.b);if(kid&&!acik(kid)){const K=KILIT.find(x=>x.id===kid);toast(`🔒 ${K.ad}: ${kilitKosul(K)}`);return;}S.panel=bn.dataset.b;S.son=null;kaydet();render();window.scrollTo(0,0);return;}
 const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 if(S&&S.ekran==='oyun'&&krlTik(a,b))return;
 if(a==='ovKapat'){$('#ov').hidden=true;UI.silOnay=false;return;}
 if(a==='menu'){menuAc();return;}
 if(a==='girisSek'){UI.girisSek=b.dataset.k;render();return;}
 if(a==='girisKod'){UI.girisKod=!UI.girisKod;render();return;}
 if(a==='kayitIceYukle'){const t=document.getElementById('kayitGir');const k=kayitCoz(t&&t.value);if(!k||!kayitYukleObj(k))toast('Kod okunamadı');return;}
 if(a==='yedekYukle'){const k=yedekBilgi();if(k)kayitYukleObj(k);return;}
 if(a==='zorlukSet'){if(S&&S.ekran==='oyun'){S.zorluk=b.dataset.k;kaydet();toast('Zorluk: '+ZORLUK[b.dataset.k].ad);}else{CFG.zorluk=b.dataset.k;cfgKaydet();}if($('#ov')&&!$('#ov').hidden)menuAc();else render();return;}
 if(a==='hepsiAcik'){CFG.hepsiAcik=b.dataset.v==='1';cfgKaydet();if($('#ov')&&!$('#ov').hidden)menuAc();else render();return;}
 if(a==='azSet'){CFG.az=b.dataset.v==='1';cfgKaydet();ayarla();if($('#ov')&&!$('#ov').hidden)menuAc();else render();return;}
 if(a==='fs'){CFG.fs=+b.dataset.i;cfgKaydet();ayarla();if($('#ov')&&!$('#ov').hidden)menuAc();else render();return;}
 if(a==='sk'){CFG.sk=+b.dataset.i;cfgKaydet();ayarla();if($('#ov')&&!$('#ov').hidden)menuAc();else render();return;}
 if(a==='testPara'){if(S&&S.ekran==='oyun'){S.para+=1000;kaydet();render();toast('+1000 akçe eklendi');}return;}
 if(a==='kaydetBtn'){kaydet();toast('Kaydedildi ✓');return;}
 if(a==='anaMenu'){kaydet();clearInterval(TICK);$('#ov').hidden=true;S={...S,ekran:'baslangic'};S=fresh();S.ekran='baslangic';render();return;}
 if(a==='sifirla'){if(!UI.silOnay){UI.silOnay=true;menuAc();return;}UI.silOnay=false;sil();clearInterval(TICK);$('#ov').hidden=true;S=fresh();S.ekran='baslangic';render();return;}
 if(a==='yeni'){let yd=null;try{yd=window.__eskiYedekle&&window.__eskiYedekle();}catch(e){}S=fresh();S.zorluk=CFG.zorluk||'normal';S.ekran='kimlik';render();if(yd)setTimeout(()=>{try{toast(yd.yuva?`💾 ${yd.ad} adlı eski oyunun ${yd.yuva}. kayıt yuvasında duruyor; Kayıtlar bölümünden yükleyebilirsin.`:`💾 Kayıt yuvaları dolu; ${yd.ad} adlı eski oyun «önceki oyun» olarak saklandı.`);}catch(e){}},300);return;}
 if(a==='devam'){const k=yukle();if(!k)return;S=k;if(!S.intikam){intikamKur();S.parsomen=false;}S.kisiler=S.kisiler||[];S.cocuklar=S.cocuklar||[];S.tarihDone=S.tarihDone||[];kisilerKur();UI.sekme='harita';if(S.duello&&!S.duello.bitti)duelloTur();render();zamanla();return;}
 if(a==='gor'){gorunum();S.gorunum[b.dataset.k]=b.dataset.v;const y=window.scrollY;render();window.scrollTo(0,y);return;}
 if(a==='gorRast'){gorRast();const y=window.scrollY;render();window.scrollTo(0,y);return;}
 /* zarla gelen ad cinsiyete ve krallığa uymalı; oyuncunun yazdığı ada dokunma */
 const adZarla=()=>{if(!UI.adZar||S.ad!==UI.adZar)return;const L=(S.cins==='kadin'?ADLAR.k:ADLAR.e)[S.civ?S.civ.k:'osm']||ADLAR.e.osm;if(!L.includes(S.ad))S.ad=UI.adZar=L[Math.floor(Math.random()*L.length)];};
 if(a==='cins'){S.cins=b.dataset.v;adZarla();const y=window.scrollY;render();window.scrollTo(0,y);return;}
 if(a==='civ'){const c=CIVS[+b.dataset.i];S.civ=c;if(!CIV_EK[c.k].sehirler.includes(S.dogum))S.dogum=CIV_EK[c.k].sehirler[0];adZarla();render();return;}
 if(a==='dogum'){S.dogum=b.dataset.k;render();return;}
 if(a==='kimlikIleri'){if(!S.civ){hata('Bir medeniyet seç.');return;}if(!String(S.ad||'').trim()){/* ad yazılmadıysa oyun koyar: düğme boşa basılmış gibi durmasın */const L=(S.cins==='kadin'?ADLAR.k:ADLAR.e)[S.civ.k]||ADLAR.e.osm;S.ad=L[Math.floor(Math.random()*L.length)];}S.ekran='cocuk';S.asama=0;render();window.scrollTo(0,0);return;}
 if(a==='secim'){const s=ASAMALAR[S.asama].s[+b.dataset.i];for(const k in s.e)beceriArt(k,s.e[k]);S.asama++;if(S.asama>=ASAMALAR.length)S.ekran='hikaye';render();window.scrollTo(0,0);return;}
 if(a==='yer'){S.mekan=b.dataset.y==='han'?S.civ.han:S.civ.merkez;S.ekran='ozet';render();return;}
 if(a==='geriHikaye'){S.ekran='hikaye';render();return;}
 if(a==='basla'){const bon=bonusHarita();for(const k in bon)beceriArt(k,bon[k]);S.askerCarpan=CIV_EK[S.civ.k].askerCarpan;S.acik={};S.sehir=S.dogum;S.mod='sehir';S.para=340;S.donanim.silah={t:'sopa',q:25};S.husumet=0;S.gun=0;pazarKur();kisilerKur();intikamKur();S.parsomen=false;S.ogrGoruldu=true;try{gunlukYaz('İntikam yemini ettin.');}catch(e){}S.ekran='oyun';UI.sekme='harita';
  S.son={metin:`${ekle(CITIES[S.sehir].ad,'dasın')}, ${S.mekan.toLocaleLowerCase('tr')} önünde. Cebinde ${S.para} akçe var ve günde ${GECIM} akçe geçimin gidiyor. Para kazanmak için atölyede gündelik çalışabilir, pazarda ucuz alıp başka şehirde pahalı satabilir ya da arenada şansını deneyebilirsin.`,chg:[]};
  gunlukYaz('Yeni hayat: '+CITIES[S.sehir].ad);kaydet();render();window.scrollTo(0,0);return;}
 if(!S||S.ekran!=='oyun')return;
 if(typeof window.zsIzin==='function'&&!window.zsIzin(a,b)){try{toast('💬 Sohbet bitmeden ayrılamazsın.');}catch(e){}return;}
 if(a==='sekme'){const v=b.dataset.v;if(v==='harita'&&!S.aktif&&!S.savas&&!S.enc&&!S.duello&&!S.kusatma&&!S.esirSecim&&!S.yeniSilah&&!S.ruya&&!S.parsomen&&!S.dugun){S.panel=null;S.sohbet=null;S.hanciKonus=null;S.incele=null;if(S.mod==='dunya')S.hedef=null;}UI.sekme=v;render();window.scrollTo(0,0);return;}
 if(a==='hizlan'){UI.hiz=UI.hiz>1?1:3;render();return;}
 if(a==='defterMal'){UI.defterMal=b.dataset.g;render();return;}
 if(a==='encSec'){yap(()=>encSec(b.dataset.k));zamanla();return;}
 if(a==='emir'){yap(()=>{savasEmir(+b.dataset.i);return null;});return;}
 if(a==='emir2'){clearTimeout(SAV_T);yap(()=>{savasEmir2(b.dataset.k);return null;});SAV_T=setTimeout(()=>{if(S.savas&&!S.savas.bitti&&S.savas.faz==='sonuc'){S.savas.faz='sec';render();}},1900);return;}
 if(a==='savasKapat'){yap(()=>{const sv=S.savas;if(sv.yarali){for(let i=0;i<4;i++)gunIsle();S.yaraliGun=S.gun+4;gunlukYaz('Yaralandın; dört gün hekim başında yattın.');}if(!S.esirSecim){S.savas=null;if(S.aktif)S.aktif.durdu=false;}else S.savas=null;return sv.sonuc==='zafer'?`${sv.dusman.ad} çetesini dağıttın.`:sv.sonuc==='yenilgi'?'Yenildin; kalanlarla yolun ortasındasın.':sv.sonuc==='bozgun'?'Bozguna uğradın; dağılan askerlerini yeniden topladın.':'Geri çekildin.';});zamanla();return;}
 if(a==='esir'){yap(()=>esirSec(b.dataset.k));zamanla();return;}
 if(a==='dugunKapat'){S.son={metin:S.dugun.m,chg:[]};S.dugun=null;kaydet();render();return;}
 if(a==='envSlot'){/* çantadan eşya seçiliyken ona uyan yuvaya dokunmak eşyayı takar */const se=UI.envSec&&!S.aktif&&esyalar().find(e=>e.id===UI.envSec);if(se&&se.slot===b.dataset.s){yap(()=>envGiy(se.id));UI.envSlot=null;render();return;}UI.envSlot=UI.envSlot===b.dataset.s?null:b.dataset.s;UI.envSec=null;render();return;}
 if(a==='envSec'){UI.envSec=UI.envSec===b.dataset.id?null:b.dataset.id;render();return;}
 if(a==='envGiy'){yap(()=>envGiy(b.dataset.id));return;}
 if(a==='envCikar'){yap(()=>envCikar(b.dataset.s));return;}
 if(a==='envSat'){yap(()=>envSat(b.dataset.id));return;}
 if(a==='harKul'){UI.harKul=b.dataset.k;render();return;}
 if(a==='kiyGiy'){S.donanim.kiyafet=b.dataset.k;S.son={metin:kiyAd(b.dataset.k)+' giydin.',chg:[]};kaydet();render();return;}
 if(a==='kiyAl'){yap(()=>{const k=b.dataset.k,f=kiyFiyat(S.sehir,k);if(S.para<f)return null;S.para-=f;S.kiyafetler=(S.kiyafetler||['entari']).concat([k]);S.donanim[KIYAFET[k].slot]=k;return `Terzi ölçünü aldı; ${kiyAd(k)} üzerine tam oturdu.`;});return;}
 if(a==='yemin'){S.parsomen=false;if(S.gun===0&&!S.ogrGoruldu){S.ogrGoruldu=true;ogrBasla(false);}gunlukYaz('İntikam yemini ettin.');kaydet();render();window.scrollTo(0,0);return;}
 if(a==='ruyaRastUyan'){const m=RUYALAR[S.ruya.tip].etki();S.ruya=null;S.son={metin:m,chg:[]};kaydet();render();return;}
 if(a==='hanciKonu'){hanciKonu(b.dataset.k);kaydet();render();return;}
 if(a==='hanciKapat'){if(!window.zsKapat('hanci'))return;S.hanciKonus=null;kaydet();render();return;}
 if(a==='ruyaSor'){S.ruya={asama:1};kaydet();render();return;}
 if(a==='ruyaUyan'){S.ruya=null;S.son={metin:'Ter içinde uyandın. Han sessiz, ocak sönmüş. Ama içinde yeni bir ateş var: yalnız intikam değil, bütün dünyayı avucuna almak. Yaşlı adamın sesi hâlâ kulağında.',chg:[]};gunlukYaz('Handa bir rüya gördün: ileride olacağın kişi seni dünyanın hâkimi olacağına müjdeledi.');kaydet();render();return;}
 if(a==='arenaGir'){arenaAdla();const i=+b.dataset.i,r=ARENA[i];if(S.yaraliGun&&S.gun<S.yaraliGun){S.son={metin:'Yaraların daha iyileşmedi; arena hekimi seni geri çevirdi.',chg:[]};render();return;}if(S.itibar<r.itibar||S.para<5)return;if(!enerjiHarca('duello'))return;S.para-=5;duelloBaslat({tip:'arena',ad:r.ad,hasar:[12,24,40][i],sure:[4,3.2,2.5][i],ek:[0,2,4][i],odul:r.odul,nm:r.nm,giris:5});kaydet();render();window.scrollTo(0,0);return;}
 if(a==='duello'){duelloCevap(b.dataset.k);return;}
 if(a==='duelloKapat'){duelloKapat();return;}
 if(a==='duelloTeslim'){duelloTeslim();return;}
 if(a==='acilisGit'){acilisGit();kaydet();render();window.scrollTo(0,0);return;}
 if(a==='acilisTamam'){(S.acilisK||[]).shift();kaydet();render();return;}
 if(a==='ogrIleri'){ogrIleri();kaydet();render();window.scrollTo(0,0);const e=$('.ogric');if(e)e.scrollTop=0;return;}
 if(a==='ogrGon'){const g=S.ogretici&&S.ogretici.gon&&S.ogretici.gon[+b.dataset.i];if(g)g.al=!g.al;render();return;}
 if(a==='ogrDuello'){ogrDuello();kaydet();render();return;}
 if(a==='ogrSec'){ogrSec(b.dataset.k);kaydet();render();window.scrollTo(0,0);return;}
 if(a==='ogrBitir'){ogrBitir();kaydet();render();window.scrollTo(0,0);return;}
 if(a==='ogrAtla'){if(S.ogretici){if(S.duello||S.ikna||S.savas)return;S.ogretici=null;S.son={metin:'Öğreticiyi atladın. Yeni özellikler ilerledikçe açılacak; açıldıkça nasıl kullanılacağını göstereceğim.',chg:[]};}kaydet();render();return;}
 if(a==='ogrTekrar'){if(!sakinMi())return;$('#ov').hidden=true;ogrBasla(true);UI.sekme='harita';kaydet();render();window.scrollTo(0,0);return;}
 if(a==='iknaSec'){iknaSec(b.dataset.k);kaydet();render();return;}
 if(a==='iknaDevam'){iknaDevam();kaydet();render();return;}
 if(a==='iknaSon'){const p=snap();iknaSon(b.dataset.k);kaydet();render();zamanla();window.scrollTo(0,0);return;}
 if(a==='iknaVazgec'){iknaVazgec();kaydet();render();zamanla();return;}
 if(a==='harZoom'){const i=HZOOM.indexOf(UI.harZoom||1);UI.harZoom=HZOOM[(i+1)%HZOOM.length];render();return;}
 if(a==='kendin'){kendinSec(b.dataset.v);kaydet();render();return;}
 if(a==='okAt'){let pos=null;try{const m=document.querySelector('.okisaret'),br=document.querySelector('.okbar');if(m&&br){const r1=m.getBoundingClientRect(),r2=br.getBoundingClientRect();pos=((r1.left+r1.width/2-r2.left)/r2.width)*100;}}catch(e){}okAt(pos);kaydet();render();return;}
 if(a==='meydan'){meydanDuello();kaydet();render();return;}
 if(a==='duzen'){if(S.savas){S.savas.duzen=b.dataset.k;S.savas.kayit.push(DUZEN[b.dataset.k].ad+' kuruldu.');}kaydet();render();return;}
 if(a==='kusatmaBas'){yap(()=>kusatmaBas(b.dataset.id));window.scrollTo(0,0);return;}
 if(a==='kus'){yap(()=>kusEylem(b.dataset.k));return;}
 if(a==='kusKapat'){const K=S.kusatma;S.kusatma=null;S.son={metin:K.sonMetin,chg:[]};kaydet();render();return;}
 if(a==='sohbetAc'){sohbetAc(b.dataset.id);kaydet();render();window.scrollTo(0,0);return;}
 if(a==='sohbetSec'){sohbetSec(b.dataset.k);kaydet();render();return;}
 if(a==='sohbetKapat'){if(!window.zsKapat('sohbet'))return;const zk=S.son;S.sohbet=null;kaydet();render();return;}
 if(a==='tanisAc'){if(S.aktif)return;S.tanisilan=S.tanisilan||{};S.tanis=(S.tanisYarim&&S.tanisYarim[b.dataset.id])||{id:b.dataset.id,secildi:null};S.son=null;kaydet();render();window.scrollTo(0,0);return;}
 if(a==='tanisSec'){yap(()=>tanisSec(+b.dataset.i));return;}
 if(a==='molaSec'){yap(()=>molaSec(b.dataset.k));zamanla();return;}
 if(a==='yerSec'){yap(()=>yerSec(b.dataset.k));zamanla();return;}
 if(a==='erzakYol'){yap(()=>{const U=UI.erzakUyari;if(!U)return null;const m=erzakAl(U.g+2);UI.erzakUyari=null;return m;});/* erzak yol için alındı: ardından yola çıkılır */if(!S.aktif&&!UI.erzakUyari&&(S.hedef||S.hedefYer)){S.son=null;yolaBasla(false);}return;}
 if(a==='yolaCikZorla'){yolaBasla(true);return;}
 if(a==='harZoomSet'){UI.harZoom=+b.dataset.z;UI.harOto=false;render();return;}

 if(a==='sehirKusat'){yap(sehirKusatBas);window.scrollTo(0,0);return;}
 if(a==='vergi'){const M=(S.mulk||{})[S.sehir];if(M){M.vergi=b.dataset.k;kaydet();render();}return;}
 if(a==='garnizon'){yap(()=>{const M=S.mulk[S.sehir],n=+b.dataset.n;if(!M)return null;if(n>0){if(orduSay()<n)return null;askerKayip(n,1);M.garnizon+=n;return `${n} asker garnizona katıldı (${M.garnizon}).`;}if(M.garnizon<=20||orduSay()-n>cap())return null;M.garnizon+=n;if(window.__gr99)return `Garnizondan orduna katıldı: ${window.__gr99.al(S.sehir,-n)}.`;askerEkle(tk('acemi',SEHIR_KULTUR(S.sehir)),-n);return `Garnizondan ${-n} asker orduna katıldı.`;});return;}
 if(a==='valiAta'){yap(()=>{const M=S.mulk[S.sehir],i=S.yoldas.findIndex(y=>y.ad===b.dataset.ad);if(!M||M.vali||i<0)return null;M.vali=S.yoldas.splice(i,1)[0];lordUygula();return `${M.vali.ad} ${CITIES[S.sehir].ad} valisi oldu.`;});return;}
 if(a==='valiCagir'){yap(()=>{const M=S.mulk[S.sehir];if(!M||!M.vali||S.yoldas.length>=3+(window.__bcV?window.__bcV('Yoldaşlık'):0))return null;const v=M.vali;M.vali=null;S.yoldas.push(v);lordUygula();return `${v.ad} valilikten çekilip yanına döndü.`;});return;}
 if(a==='devletKur'){yap(()=>{if(S.devlet||mulkler().length<(window.__sk99?__sk99.gerek():3))return null;S.devlet={ad:DEVLET_AD[+b.dataset.i](S),gun:S.gun};if(window.__sk99)__sk99.ilan();const m=`🏳 ${S.ad}, “${S.devlet.ad}” adıyla devletini ilan etti!`;akisEkle(m,'oyuncu');gunlukYaz(m);itibarEkle(Math.round(200/namBolen()));hikayeKontrol();return m;});return;}
 if(a==='hikayeKapat'){S.hikayeKart=null;kaydet();render();window.scrollTo(0,0);return;}
 if(a==='varisSec'){yap(()=>varisSec(+b.dataset.i));zamanla();return;}
 if(a==='cocukYoldas'){yap(()=>{const c=(S.cocuklar||[]).find(x=>x.ad===b.dataset.ad);if(!c||S.yoldas.length>=3+(window.__bcV?window.__bcV('Yoldaşlık'):0)||S.yoldas.some(y=>y.ad===c.ad))return null;S.yoldas.push({ad:c.ad,uzm:rnd(['dovus','izsurme','binicilik']),ucret:0,cocuk:true,cins:c.cins,dogum:c.dogum,lvl:1,xp:0});return `${c.ad} artık yanında, sancağını taşıyor.`;});return;}
 if(a==='kvAta'){yap(()=>kvYoldasAta(b.dataset.id,b.dataset.ad));return;}
 if(a==='kvCagir'){yap(()=>kvYoldasCagir(b.dataset.id));return;}
 if(a==='kayitDisa'){const k=kayitKodu();$('#ovc').innerHTML=`<label>Kayıt kodun (${Math.round(k.length/1024)} KB)</label><textarea id="kayitKod" readonly style="width:100%;height:160px;font-size:11px">${k}</textarea><button class="go" data-a="kayitKopyala">📋 Kopyala</button><p class="note">Bu kodu not defterine ya da kendine mesaj olarak sakla. Başka cihazda ☰ › Kayıt kodu yükle ile devam edersin.</p>`;return;}
 if(a==='kayitKopyala'){const t=document.getElementById('kayitKod');const elle=()=>{let ok=false;try{t.focus();t.select();ok=document.execCommand('copy');}catch(e){}toast(ok?'Kopyalandı ✓':'Kod seçildi; basılı tutup Kopyala de');};try{navigator.clipboard.writeText(t.value).then(()=>toast('Kopyalandı ✓'),elle);}catch(e){elle();}return;}
 if(a==='kayitIce'){$('#ovc').innerHTML=`<label>Kayıt kodunu yapıştır</label><textarea id="kayitGir" style="width:100%;height:160px;font-size:11px" placeholder="TG1:..."></textarea><button class="go" data-a="kayitIceYukle">📥 Yükle</button><p class="note">Şu anki oyunun bu kayıtla değişir.</p>`;return;}

 if(a==='sehirSek'){UI.sehirSek=b.dataset.k;render();return;}
 if(a==='emAl'){yap(()=>emlakAl(b.dataset.k,S.sehir,b.dataset.u));return;}
 if(a==='emSat'){yap(()=>{const e=(S.emlak||[]).find(x=>x.id===b.dataset.id);return e?emlakSat(e,b.dataset.g,e.depo[b.dataset.g]||0):null;});return;}
 if(a==='emYukle'){yap(()=>{const e=(S.emlak||[]).find(x=>x.id===b.dataset.id);return e?emlakAl2Stok(e,b.dataset.g,e.depo[b.dataset.g]||0):null;});return;}
 if(a==='emEk'){yap(()=>{const e=(S.emlak||[]).find(x=>x.id===b.dataset.id);if(!e||e.ekildi||mevsim()!=='ilkbahar')return null;const t=emlakTohum(e);if(S.para<t)return null;S.para-=t;e.ekildi=true;kazan('zanaat',3);return `Tarlalar sürüldü, ${MALLAR[e.urun].ad.toLocaleLowerCase('tr')} ekildi (${t} akçe tohum ve ırgat). Hasat sonbaharda.`;});return;}
 if(a==='emKahya'){yap(()=>{const e=(S.emlak||[]).find(x=>x.id===b.dataset.id);if(!e||e.kahya||S.para<150)return null;S.para-=150;e.kahya=true;return 'Bir kâhya tuttun; her ilkbahar tohum parasını öder, tarlaları o ektirir.';});return;}
 if(a==='emUrun'){yap(()=>{const e=(S.emlak||[]).find(x=>x.id===b.dataset.id);if(!e||e.ekildi)return null;e.urun=b.dataset.g;return `Bu yıl ${MALLAR[e.urun].ad.toLocaleLowerCase('tr')} ekilecek.`;});return;}
 if(a==='emYuk'){yap(()=>{const e=(S.emlak||[]).find(x=>x.id===b.dataset.id);if(!e||e.lvl>=3)return null;const f=emlakYukselt(e);if(S.para<f)return null;S.para-=f;e.lvl++;return `${EMLAK_TUR[e.tur].ad} geliştirildi: seviye ${e.lvl}.`;});return;}
 if(a==='emSatis'){yap(()=>{const L=S.emlak||[],i=L.findIndex(x=>x.id===b.dataset.id);if(i<0)return null;const e=L[i],f=Math.round(emlakBedel(e.tur,e.sehir)*0.6*e.lvl);L.splice(i,1);S.para+=f;return `${EMLAK_TUR[e.tur].ad} ${f} akçeye satıldı.`;});return;}
 if(a==='gemiAl'){yap(gemiAl);return;}
 if(a==='borcVer'){yap(()=>borcVer(S.sehir,+b.dataset.n));return;}
 if(a==='iltizam'){yap(()=>iltizamAl(S.sehir));return;}
 if(a==='vakif'){yap(()=>vakifKur(S.sehir,b.dataset.k));return;}
 if(a==='vezirOl'){yap(()=>vezirOl(S.sehir));return;}
 if(a==='demSek'){UI.demSek=b.dataset.k;render();return;}
 if(a==='silahKat'){UI.silahKat=b.dataset.k;UI.silahSec=null;render();return;}
 if(a==='tucSek'){UI.tucSek=b.dataset.k;UI.dukSec=null;render();return;}
 if(a==='dukSec'){UI.dukSec=UI.dukSec===b.dataset.k?null:b.dataset.k;render();return;}
 if(a==='kervanKur'){yap(kervanKur);return;}
 if(a==='kervanMuh'){yap(()=>{const kv=(S.kervanlar||[]).find(x=>x.id===b.dataset.id);if(!kv||kv.muh>=40||S.para<100)return null;S.para-=100;kv.muh+=5;return `${ekle(kv.ad,'in')} kervanına 5 muhafız katıldı (${kv.muh}).`;});return;}
 if(a==='kervanDagit'){yap(()=>{const L=S.kervanlar||[],i=L.findIndex(x=>x.id===b.dataset.id);if(i<0)return null;const kv=L[i];L.splice(i,1);S.para+=400;return `${ekle(kv.ad,'in')} kervanını dağıttın; develer ve kalan mal 400 akçeye satıldı.`;});return;}
 if(a==='mekanSec'){yap(()=>mekanSec(b.dataset.k));return;}
 if(a==='gitDirek'){if(S.aktif)return;S.hedef=b.dataset.k;S.hedefYer=null;UI.erzakUyari=null;yolaBasla(false);if(!S.aktif)yolPaneleKaydir();return;}
 if(a==='tanisKapat'){if(!window.zsKapat('tanis'))return;{const T=S.tanis;S.tanisYarim=S.tanisYarim||{};if(T){if(T.secildi==null&&T.tur!=null)S.tanisYarim[T.id]=T;else delete S.tanisYarim[T.id];}}S.tanis=null;S.son=null;kaydet();render();return;}
 if(S.aktif&&a!=='sehreDon')return; /* uzun iş sürerken başka eylem yok */
 if(a==='panelKapat'){S.panel=null;S.son=null;kaydet();render();return;}
 if(a==='dunyayaCik'){S.mod='dunya';S.panel=null;S.son=null;sehirKaydi();render();window.scrollTo(0,0);return;}
 if(a==='sehreDon'){if(S.aktif)return;S.mod='sehir';S.hedef=null;S.son=null;kaydet();render();return;}
 if(a==='yolaCik'){yolaBasla(false);return;}
 if(a==='kitapAl'){yap(()=>{const K=KITAPLAR[b.dataset.k];S.kitaplar=S.kitaplar||[];if(!K||S.para<K.f||S.kitaplar.includes(b.dataset.k))return null;S.para-=K.f;S.kitaplar.push(b.dataset.k);return `${K.ik} ${K.ad} kitabını satın aldın (${K.f} akçe). Okuyunca ${kitapNot(K)}.`;});return;}
 if(a==='kitapOku'){const K=KITAPLAR[b.dataset.k];if(!K)return;isBaslat({tur:'oku',gun:K.gun,sure:Math.max(2,K.gun*0.8),kitap:b.dataset.k});return;}
 if(a==='bahis'){yap(()=>{const n=+b.dataset.n,T=S.turnuva;if(!T||T.bahis||S.para<n)return null;S.para-=n;T.bahis=n;return `Bahisçiye kendi adına ${n} akçe yatırdın. Kazanırsan ${Math.round(n*BAHIS_ORAN[T.tur])} akçe alırsın.`;});return;}
 if(a==='huzurCevap'){yap(()=>{huzurCevap(+b.dataset.i);return null;});return;}
 if(a==='huzurKapat'){S.huzur=null;kaydet();render();return;}
 if(a==='dinlen'){isBaslat({tur:'dinlen',gun:1,sure:1.2});return;}
 if(a==='calis'){if(!enerjiHarca('calis'))return;isBaslat({tur:'calis',gun:1,sure:2});return;}
 if(a==='silahSec'){UI.silahSec=UI.silahSec===b.dataset.k?null:b.dataset.k;render();return;}
 if(a==='silahYap'){const t=UI.silahSec;if(!t)return;const md=UI.maden||'demir';const G=tarif(t,md);if(!Object.keys(G).every(x=>(S.stok[x]||0)>=G[x]))return;if(!enerjiHarca('kilic'))return;Object.keys(G).forEach(x=>{S.stok[x]-=G[x];const m=S.maliyet[x];if(m&&m.a>0){const o=m.t/m.a;m.a=Math.max(0,m.a-G[x]);m.t=Math.max(0,m.t-o*G[x]);}});
  isBaslat({tur:'kilic',silah:t,maden:madenli(t)?md:null,gun:SILAHLAR[t].gun,sure:Math.max(5,3+17*(1-S.beceri.zanaat/1000))});return;}
 if(a==='silahTamam'){S.kiliclar.push(S.yeniSilah);S.yeniSilah=null;kaydet();render();return;}
 if(a==='silahKusanYeni'){if(S.donanim.silah)S.kiliclar.push(S.donanim.silah);S.donanim.silah=S.yeniSilah;S.yeniSilah=null;S.son={metin:silahAd(S.donanim.silah)+' kuşandın.',chg:[]};kaydet();render();return;}
 if(a==='incele'){S.incele=+b.dataset.i;UI.sekme='harita';render();window.scrollTo(0,0);return;}
 if(a==='inceleKapat'){S.incele=null;UI.sekme='karakter';render();return;}
 if(a==='al'){yap(()=>al(b.dataset.t,+b.dataset.n));return;}
 if(a==='sat'){yap(()=>sat(b.dataset.t,+b.dataset.n));return;}
 if(a==='kilicSat'){yap(()=>kilicSat(+b.dataset.i));return;}
 if(a==='pazarKat'){UI.pazarKat=b.dataset.k;UI.malSec=null;render();return;}
 if(a==='malSec'){UI.malSec=UI.malSec===b.dataset.g?null:b.dataset.g;UI.miktar=1;render();return;}
 if(a==='miktar'){const g=UI.malSec,v=b.dataset.v;if(v==='max'){const sa=S.stok[g]||0;const [ka]=topFiyat(S.sehir,g,999,1);UI.miktar=Math.max(1,Math.max(ka,sa));}else UI.miktar=clamp((UI.miktar||1)+(+v),1,999);render();return;}
 if(a==='eksikAl'){yap(()=>eksikAl(UI.silahSec,UI.maden||'demir'));return;}
 if(a==='madenSec'){UI.maden=b.dataset.k;render();return;}
 if(a==='hanci'){hanciAc();kaydet();render();window.scrollTo(0,0);return;}
 if(a==='gorevAl'){yap(()=>gorevKabul(b.dataset.id));return;}
 if(a==='teslim'){yap(()=>gorevTeslim(b.dataset.id));return;}
 if(a==='erzakAl'){yap(()=>erzakAl());return;}
 if(a==='zirhAl'){yap(()=>{const k=b.dataset.k,Z=ZIRHLAR[k],f=zirhFiyat(S.sehir,k);if(S.para<f)return null;S.para-=f;if(S.donanim[Z.slot])S.canta.push(S.donanim[Z.slot]);S.donanim[Z.slot]=k;if(window.__us71)window.__us71.yeni(k);return `${Z.ad} aldın ve giydin. Zırhın artık ${zirh()}.`;});return;}
 if(a==='zirhSat'){yap(()=>{const i=+b.dataset.i,k=S.canta[i];if(!k)return null;const f=Math.round(zirhFiyat(S.sehir,k)/2);S.canta.splice(i,1);S.para+=f;return `${ZIRHLAR[k].ad} ${f} akçeye satıldı.`;});return;}
 if(a==='giy'){yap(()=>{const i=+b.dataset.i,k=S.canta[i];if(!k)return null;const sl=ZIRHLAR[k].slot;S.canta.splice(i,1);if(S.donanim[sl])S.canta.push(S.donanim[sl]);S.donanim[sl]=k;return `${ZIRHLAR[k].ad} giydin.`;});return;}
 if(a==='cikar'){yap(()=>{const sl=b.dataset.s,v=S.donanim[sl];if(!v)return null;if(sl==='silah')S.kiliclar.push(v);else S.canta.push(v);S.donanim[sl]=null;return `${SLOTAD[sl]} çıkarıldı.`;});return;}
 if(a==='kusan'){yap(()=>{const i=+b.dataset.i,w=S.kiliclar[i];if(!w)return null;S.kiliclar.splice(i,1);if(S.donanim.silah)S.kiliclar.push(S.donanim.silah);S.donanim.silah=w;return `${silahAd(w)} kuşandın.`;});return;}
 if(a==='hediye'){yap(()=>{const c=S.sehir,g=b.dataset.g;if(!(S.stok[g]>0))return null;const d=satis1(c,g),n=hediyeEtki(c,g);S.stok[g]--;const m=S.maliyet[g];if(m&&m.a>0){const o=m.t/m.a;m.a--;m.t-=o;}S.hediyeGun[c]=S.gun;S.lordIliski[c]=clamp((S.lordIliski[c]||0)+n,-100,100);if(d>=100)itibarEkle(5*(1));kazan('siyaset',Math.min(15,2+Math.round(d/40)));
  return nam()<1?`Kâtip ${MALLAR[g].ad.toLocaleLowerCase('tr')} hediyeni ${CITY_EK[c].unvan.toLocaleLowerCase('tr')} ${CITY_EK[c].lord} adına teslim aldı. Henüz huzura çıkamazsın, ama adın duyuldu. İlişki ${S.lordIliski[c]}/100.`:`${CITY_EK[c].unvan} ${CITY_EK[c].lord} ${MALLAR[g].ad.toLocaleLowerCase('tr')} hediyeni memnuniyetle kabul etti. İlişki ${S.lordIliski[c]}/100.`;});return;}
 if(a==='sohbet'){yap(()=>{S.sohbetGun[S.sehir]=S.gun;kazan('hitabet',4);return 'Bir tüccar anlattı: '+dedikoduUret();});return;}
 if(a==='egitim'){yap(()=>{const k=b.dataset.k,n=+b.dataset.n,u=egitimUcret(k,n);if(S.para<u)return 'Bu derse paran yetmiyor ('+u+' akçe).';if(!enerjiHarca('egitim'))return null;S.para-=u;beceriArt(k,n);return `${SKAD(k)} dersi aldın: +${n} puan, ${u} akçe.`;});return;}
 if(a==='topla'){yap(()=>topla(b.dataset.k,+b.dataset.n));return;}
 if(a==='arenaSek'){UI.arenaSek=b.dataset.k;render();return;}
 if(a==='turnuvaGir'){yap(()=>turnuvaGir());return;}
 if(a==='turnuvaTur'){if(S.yaraliGun&&S.gun<S.yaraliGun){toast('Yaraların iyileşmeden dövüşemezsin.');return;}if(!enerjiHarca('turnuva'))return;turnuvaTur();kaydet();render();window.scrollTo(0,0);return;}
 if(a==='turnuvaBirak'){yap(()=>{if(S.turnuva)S.turnuva.bitti=true;return 'Turnuvadan çekildin.';});return;}
 if(a==='turnuvaHedef'){const k=b.dataset.c;if(!CITIES[k])return;S.panel=null;S.mod='dunya';S.hedef=k;S.hedefYer=null;UI.sekme='harita';kaydet();render();yolPaneleKaydir();return;}
 if(a==='talim'){yap(()=>{const u=talimUcret();if(!orduSay()||S.talimGun===S.gun||S.para<u)return null;S.para-=u;S.talimGun=S.gun;for(const t in S.ordu)if(S.ordu[t]>0)S.tecrube[t]=(S.tecrube[t]||0)+S.ordu[t]*(4+(window.__th99?window.__th99.talim(t):0));S.asker.moral=clamp(S.asker.moral+3,0,100);return `Askerlerin bütün gün talim yaptı: tecrübe arttı, moral +3.`;});return;}
 if(a==='terfi'){yap(()=>terfi(b.dataset.k,b.dataset.u));return;}
 if(a==='asker'){yap(()=>{const u=askerUcret();if(cap()-S.asker.sayi<5||S.para<u)return null;S.para-=u;askerEkle('azap',5);return `${CITIES[S.sehir].ad} köylerinden 5 genç sancağına katıldı. Onları beslemek için pazardan buğday almayı unutma.`;});return;}
 if(a==='bahsis'){yap(()=>{if(S.para<BAHSIS)return null;S.para-=BAHSIS;S.kabulIzin[S.sehir]=S.gun;return 'Kâtip akçeleri avucunda tarttı, gülümsedi: "Bugün efendimin keyfi yerinde."';});return;}
 if(a==='hizmet'){yap(()=>hizmetAl(b.dataset.k));return;}
 if(a==='hizmetBirak'){yap(()=>hizmetBirak());return;}
 if(a==='hayir'){yap(()=>{const c=S.sehir,n=nam(),f=400*(n+1)*(n+1);S.hayirGun=S.hayirGun||{};if(S.para<f||(S.hayirGun[c]!=null&&S.gun-S.hayirGun[c]<30))return null;S.para-=f;S.hayirGun[c]=S.gun;const it=80*(n+1);ITIBAR_SERBEST=true;itibarEkle(it);ITIBAR_SERBEST=false;S.lordIliski[c]=clamp((S.lordIliski[c]||0)+6,-100,100);kazan('siyaset',6);return `${ekTR(CITIES[c].ad,'de')} aşevi ve çeşme yaptırdın (${f} akçe). Halk seni dualarla anıyor: nam +${it}, ilişki +6.`;});return;}
 if(a==='sarSek'){UI.sarSek=b.dataset.k;render();return;}
 if(a==='kabul'){yap(()=>{huzurAc();return null;});return;}
 if(a==='arena'){yap(()=>arenaDovus(+b.dataset.i,b.dataset.s));return;}
 if(a==='yoldasTut'){yap(()=>{const y=yoldasAday(S.sehir)[+b.dataset.i];if(S.para<y.bedel||S.yoldas.length>=3+(window.__bcV?window.__bcV('Yoldaşlık'):0))return null;S.para-=y.bedel;S.yoldas.push({ad:y.ad,uzm:y.uzm,ucret:y.ucret});return `${y.ad} yoldaşın oldu. Günde ${y.ucret} akçe ücret alacak.`;});return;}
 if(a==='atolyeAc'){yap(()=>{const t=b.dataset.t;if(S.para<ATOLYE_BEDEL||S.atolyeler.some(x=>x.sehir===S.sehir))return null;if(S.atolyeler.length>=atolyeSiniri())return `Namınla en çok ${atolyeSiniri()} atölye işletebilirsin. Nam arttıkça bu sınır büyür.`;S.para-=ATOLYE_BEDEL;S.atolyeler.push({tur:t,sehir:S.sehir,son:null});gunlukYaz(ATOLYE_TUR[t].ad+' açtın ('+CITIES[S.sehir].ad+').');return `${ATOLYE_TUR[t].ad} açıldı. Hafta sonunda ilk kâr ya da zarar kasana işlenecek.`;});return;}
 if(a==='atolyeSat'){yap(()=>{const i=S.atolyeler.findIndex(x=>x.sehir===S.sehir);if(i<0)return null;const t=S.atolyeler[i].tur;S.atolyeler.splice(i,1);S.para+=ATOLYE_BEDEL/2;return `${ATOLYE_TUR[t].ad} satıldı.`;});return;}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&S&&S.ekran==='kimlik'&&document.activeElement&&document.activeElement.id==='ad'){e.preventDefault();const b=document.querySelector('[data-a="kimlikIleri"]');if(b)b.click();}});

/* ===== Adım 66: küçük kişiler (pazar/han/arena seyirci/dövüşçü) insan siluetine çevrildi ===== */
(function(){
 const hh=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;};
 const SK=['#e0b48c','#c99a72','#b07f58','#d8a983','#a8704a'];
 const dk=(hex,f)=>{const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;r=Math.round(r*(1-f));g=Math.round(g*(1-f));b=Math.round(b*(1-f));return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);};
 const insan=(c1,c2)=>{const h=hh(c1+c2),sk=SK[h%5],pa=['#4a3a2a','#3a3a46','#5a4a3a'][(h>>>3)%3],sakal=(h>>>5)%3!==0,sar=(h>>>1)%4!==0,c1d=dk(c1,.28);
  const bas=sar?`<ellipse cx="10" cy="5.6" rx="5.4" ry="3.6" fill="${c2}" stroke="#0006" stroke-width=".35"/><path d="M5.2 6.2Q10 8.4 14.8 6.2" stroke="#0004" stroke-width=".5" fill="none"/><path d="M6 4.4Q10 2.6 14 4.4" stroke="#fff6" stroke-width=".5" fill="none"/>`:`<path d="M5.4 7.4Q5 2.4 10 2.2Q15 2.4 14.6 7.4Q10 5 5.4 7.4Z" fill="${c2}" stroke="#0006" stroke-width=".35"/>`;
  return `<svg viewBox="0 0 20 40"><ellipse cx="10" cy="38.6" rx="7" ry="1.5" fill="#000" opacity=".38"/><g class="hl1"><path d="M7.4 25L6.6 37.4H10.4L10.2 25Z" fill="${pa}"/><path d="M5.6 36.6H10.8V38.4H5.4Z" fill="#241608"/></g><g class="hl2"><path d="M12.6 25L13.4 37.4H9.6L9.8 25Z" fill="${pa}"/><path d="M14.4 36.6H9.2V38.4H14.6Z" fill="#241608"/></g><g class="ar1"><path d="M5.6 15.4Q3.2 20 4.4 25.4" stroke="${c1d}" stroke-width="2.7" stroke-linecap="round" fill="none"/><circle cx="4.5" cy="26" r="1.4" fill="${sk}"/></g><path d="M5 15.4Q10 13.2 15 15.4L16.4 34H3.6Z" fill="${c1}" stroke="#0005" stroke-width=".4"/><path d="M5 15.4Q10 13.2 15 15.4L16.4 34H3.6Z" fill="#000" opacity=".12" clip-path="inset(0 0 0 55%)"/><path d="M4.2 24.6Q10 27 15.8 24.6V26.6Q10 29 4.2 26.6Z" fill="#d9ad4a"/><path d="M10 14.6V33" stroke="#0003" stroke-width=".5"/><g class="ar2"><path d="M14.4 15.4Q16.8 20 15.6 25.4" stroke="${c1}" stroke-width="2.7" stroke-linecap="round" fill="none"/><circle cx="15.5" cy="26" r="1.4" fill="${sk}"/></g><rect x="8.6" y="12" width="2.8" height="3" fill="${dk(sk,.2)}"/><circle cx="10" cy="9.6" r="4.1" fill="${sk}" stroke="#0005" stroke-width=".35"/>${sakal?`<path d="M6.4 10.4Q10 15.4 13.6 10.4Q10 12.4 6.4 10.4Z" fill="#2a1a10"/>`:''}<circle cx="8.4" cy="9.4" r=".5" fill="#1a1008"/><circle cx="11.6" cy="9.4" r=".5" fill="#1a1008"/>${bas}</svg>`;};
 const seyirci=(sk,c1)=>`<svg viewBox="0 0 20 20"><circle cx="10" cy="6.6" r="4" fill="${sk}" stroke="#0005" stroke-width=".4"/><path d="M5.4 7Q10 1.4 14.6 7Q10 5 5.4 7Z" fill="${dk(c1,.1)}"/><path d="M2.4 20Q3 11.4 10 11Q17 11.4 17.6 20Z" fill="${c1}" stroke="#0005" stroke-width=".4"/><g class="kl"><path d="M3.6 13.6L1.8 6" stroke="${c1}" stroke-width="2.4" stroke-linecap="round"/><circle cx="1.6" cy="5" r="1.4" fill="${sk}"/></g></svg>`;
 const dovuscu=(c1,c2,ters)=>`<svg viewBox="0 0 36 40" ${ters?'style="transform:scaleX(-1)"':''}><ellipse cx="14" cy="38.6" rx="8" ry="1.6" fill="#000" opacity=".4"/><g class="hl1"><path d="M9 24L7 37.4H11.6L11.4 24Z" fill="#4a3a2a"/><path d="M6.4 36.6H12V38.4H6Z" fill="#241608"/></g><g class="hl2" style="animation-delay:-.4s"><path d="M17 24L19.6 37.4H14.6L14 24Z" fill="#4a3a2a"/><path d="M13.6 36.6H20V38.4H13.6Z" fill="#241608"/></g><path d="M6.4 14.6Q12 12.4 17.6 14.6L19 33H5Z" fill="${c1}" stroke="#0005" stroke-width=".4"/><path d="M5.4 23.8Q12 26 18.6 23.8V25.8Q12 28 5.4 25.8Z" fill="#d9ad4a"/><circle cx="12" cy="8.8" r="4.2" fill="#d8aa80" stroke="#0005" stroke-width=".35"/><path d="M6 8Q12 1 18 8Q12 5.4 6 8Z" fill="${c2}"/><circle cx="13.6" cy="8.8" r=".55" fill="#1a1008"/><path d="M8.4 10Q12 15 15.6 10Q12 12 8.4 10Z" fill="#2a1a10"/><circle cx="8" cy="22" r="6" fill="#7a5a32" stroke="#d9ad4a" stroke-width="1.2" class="kalk"/><circle cx="8" cy="22" r="1.6" fill="#d9ad4a"/><g class="kl2"><path d="M17 16Q20 18 21.4 14.6" stroke="${dk(c1,.2)}" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="21.6" cy="14" r="1.5" fill="#d8aa80"/><path d="M21.6 14L33 4" stroke="#e9eef2" stroke-width="1.3" stroke-linecap="round"/><path d="M21.6 14L33 4" stroke="#6a727a" stroke-width=".4"/><path d="M19.8 13.6L23.4 16" stroke="#d9ad4a" stroke-width="1.2"/></g></svg>`;
 const _s=scene;
 scene=function(k){let h=_s.apply(this,arguments);
  if(typeof h!=='string')return h;
  h=h.replace(/<svg viewBox="0 0 20 40"[^>]*>.*?<path d="M4 38[^>]*?fill="(#[0-9a-fA-F]{3,6})"\/>.*?<path d="M4\.8[^>]*?fill="(#[0-9a-fA-F]{3,6})"\/><\/svg>/g,(m,a,b)=>insan(a,b));
  if(k==='arena'){
   h=h.replace(/<i class="ov kafa" style="([^"]*?)background:(#[0-9a-fA-F]{6})"><\/i>/g,(m,st,sk)=>{const i=hh(st);return `<i class="ov kafa" style="${st}${i%3===0?'':''}">${seyirci(sk,['#7a2a2a','#2a4a6a','#5a3a1a','#3a5a3a','#6a2a5a','#8a6a2a'][i%6])}</i>`;});
   h=h.replace(/<i class="ov kilic1"[^>]*><\/i><i class="ov kilic2"[^>]*><\/i>/,`<i class="ov dvs" style="left:37%;top:57%">${dovuscu('#2a4a8a','#e8e0c8',0)}</i><i class="ov dvs d2" style="left:51%;top:57%">${dovuscu('#8a2a2a','#2a2a2a',1)}</i>`);
  }
  return h;};
 if(document.head){const st=document.createElement('style');st.textContent=`
 .ov.yur svg .hl1{transform-origin:8.5px 25px;animation:hl1 .55s ease-in-out infinite alternate}.ov.yur svg .hl2{transform-origin:11.5px 25px;animation:hl1 .55s ease-in-out infinite alternate-reverse}
 .ov.yur svg .ar1{transform-origin:5.6px 15.6px;animation:ar1 .55s ease-in-out infinite alternate-reverse}.ov.yur svg .ar2{transform-origin:14.4px 15.6px;animation:ar1 .55s ease-in-out infinite alternate}
 @keyframes hl1{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}@keyframes ar1{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
 .ov.yur.gez svg .hl1,.ov.yur.gez svg .hl2{animation-duration:.7s}
 .ov.yur svg{animation:yurb .55s ease-in-out infinite alternate}
 .ov.kafa{background:none!important;box-shadow:none;width:4.4%;aspect-ratio:1;border-radius:0;display:block}.ov.kafa svg{width:100%;height:100%;display:block;overflow:visible}.ov.kafa .kl{transform-origin:3.6px 13.6px;animation:klg .5s ease-in-out infinite alternate}@keyframes klg{from{transform:rotate(-18deg)}to{transform:rotate(14deg)}}
 .ov.dvs{position:absolute;width:12%;aspect-ratio:36/40}.ov.dvs svg{width:100%;height:100%;overflow:visible;animation:dvz 1.1s ease-in-out infinite alternate}.ov.dvs.d2 svg{animation-delay:-.55s}@keyframes dvz{from{transform:translateX(-6%)}to{transform:translateX(8%)}}
 .ov.dvs .kl2{transform-origin:17px 16px;animation:dvk .55s ease-in-out infinite alternate}.ov.dvs.d2 .kl2{animation-delay:-.27s}@keyframes dvk{from{transform:rotate(-50deg)}to{transform:rotate(24deg)}}
 .ov.dvs .hl1{transform-origin:10px 24px;animation:hl1 1.1s ease-in-out infinite alternate}.ov.dvs .hl2{transform-origin:16px 24px;animation:hl1 1.1s ease-in-out infinite alternate-reverse}`;document.head.appendChild(st);}
})();

/* ===== Adım 68: KÖKEN & AİLE — karakter oluşturma (ailen, çocukluğun) + oyun içi aile ===== */
(function(){
 const KOKEN=[
  {k:'esnaf',ik:'⚒',ad:'Esnaf ailesi',tanim:'Küçük bir atölye, nasırlı eller, dürüst kazanç.',para:60,beceri:{zanaat:14,dovus:4},gelir:6,kard:[1,3],uz:'zanaat',
   baba:{osm:'demirci',saf:'bakırcı',ven:'cam ustası',alm:'silah ustası',mos:'dülger',kir:'eyerci',ita:'kuyumcu',fra:'dokumacı',leh:'bira ustası'},anne:'dokumacı'},
  {k:'tuccar',ik:'⚖',ad:'Tüccar ailesi',tanim:'Terazi, defter ve kervan yolları; evde hep yabancı diller.',para:160,beceri:{ticaret:14,hitabet:4},gelir:10,kard:[1,2],uz:'ticaret',
   baba:{osm:'bezzaz',saf:'ipek tüccarı',ven:'baharat tüccarı',alm:'kumaş tüccarı',mos:'kürk tüccarı',kir:'at tüccarı',ita:'banker',fra:'şarap tüccarı',leh:'tahıl tüccarı'},anne:'defter tutan'},
  {k:'asker',ik:'⚔',ad:'Asker ailesi',tanim:'Duvarda eski bir kılıç, avluda talim sesi.',para:80,beceri:{dovus:12,binicilik:8,taktik:4},gelir:5,kard:[1,3],uz:'dovus',
   baba:{osm:'sipahi',saf:'kızılbaş süvarisi',ven:'tersane muhafızı',alm:'Landsknecht',mos:'boyar askeri',kir:'Kırım süvarisi',ita:'kondotiyer',fra:'kral muhafızı',leh:'hüsar'},anne:'çiftlik idarecisi'},
  {k:'koylu',ik:'🌾',ad:'Köylü ailesi',tanim:'Toprak, sürü ve çok kardeş; az para ama sağlam bir beden.',para:40,beceri:{izsurme:10,binicilik:6,dovus:4},gelir:3,kard:[2,4],uz:'izsurme',
   baba:{osm:'çiftçi',saf:'çiftçi',ven:'balıkçı',alm:'çiftçi',mos:'çiftçi',kir:'çoban',ita:'bağcı',fra:'çiftçi',leh:'çiftçi'},anne:'sütçü'},
  {k:'alim',ik:'📚',ad:'İlim ailesi',tanim:'Kitaplar, mürekkep kokusu ve sessiz bir ev.',para:70,beceri:{bilgi:14,hitabet:6},gelir:4,kard:[0,2],uz:'bilgi',
   baba:{osm:'medrese hocası',saf:'molla',ven:'noter',alm:'üniversite hocası',mos:'papaz',kir:'kadı',ita:'hümanist hoca',fra:'Sorbonne hocası',leh:'akademi hocası'},anne:'ebe'},
  {k:'dusmus',ik:'🏚',ad:'Düşmüş soylu aile',tanim:'Eski görkem, yeni borçlar; kapılar hâlâ tanıdık ama cepler boş.',para:120,beceri:{siyaset:12,hitabet:6},gelir:2,kard:[1,2],uz:'siyaset',
   baba:{osm:'eski beyzade',saf:'eski han soyundan',ven:'yoksullaşmış patrisyen',alm:'yoksul şövalye',mos:'küçük boyar',kir:'eski mirza',ita:'iflas etmiş banker soyundan',fra:'topraksız şövalye',leh:'yoksul szlachcic'},anne:'konak hanımı'},
  {k:'oksuz',ik:'🕯',ad:'Öksüz',tanim:'Anne babanı haydutlar öldürdü. Kimsen yok; geriye intikam kaldı.',para:0,beceri:{izsurme:6,dovus:6},gelir:0,kard:[0,0],uz:'izsurme',oksuz:true}];
 window.KOKEN=KOKEN;
 const rolAd={baba:'Baban',anne:'Annen',kardes:'Kardeşin',dede:'Dedenin'};
 const lcg=s=>{let x=tohum(String(s))||7;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296;};};
 const kokenOf=k=>KOKEN.find(x=>x.k===k);
 function soyKur(){const k=S.koken||'oksuz',K=kokenOf(k),civ=S.civ?S.civ.k:'osm',R=lcg(S.ad+k+civ+(S.dogum||''));
  if(K.oksuz){S.soy={civ170:civ+'|'+(S.dogum||''),koken:k,uyeler:[],ev:S.dogum,olay:null,gecmis:[]};return;}
  const E=(ADLAR.e[civ]||ADLAR.e.osm),Kz=(ADLAR.k[civ]||ADLAR.k.osm),used=new Set([S.ad,(S.ad||'').replace(/İ/g,'I'),(S.ad||'').replace(/I/g,'İ')]);
  const ad=(c)=>{const L=c==='e'?E:Kz;let a=L[Math.floor(R()*L.length)],n=0;while(used.has(a)&&n++<12)a=L[Math.floor(R()*L.length)];used.add(a);return a;};
  const U=[],mk=(rol,cins,yas0,meslek)=>{const u={id:rol+U.length,rol,cins,ad:ad(cins),yas0,meslek,saglik:Math.round(88-Math.max(0,yas0-45)*1.1+R()*8),iliski:Math.round(55+R()*20),hayatta:true,mek:-99};U.push(u);return u;};
  const bm=typeof K.baba==='object'?(K.baba[civ]||K.baba.osm):K.baba;
  mk('baba','e',Math.round(38+R()*10),bm);mk('anne','k',Math.round(34+R()*10),K.anne);
  const n=K.kard[0]+Math.floor(R()*(K.kard[1]-K.kard[0]+1));
  for(let i=0;i<n;i++){const c=R()<.5?'e':'k';mk('kardes',c,Math.max(9,Math.round(15+(R()*14-7))),c==='e'?'çırak':'ev işlerine bakıyor');}
  if(R()<.4){const c=R()<.5?'e':'k';mk('dede',c,Math.round(62+R()*10),'emekli');}
  S.soy={civ170:civ+'|'+(S.dogum||''),koken:k,uyeler:U,ev:S.dogum,olay:null,gecmis:[]};}
 window.soyKur=soyKur;
 const yasU=(u,a)=>Math.floor(u.yas0+((a!=null?a-15:3+(S.gun||0)/365)));
 const yasUX=(u)=>Math.floor(u.yas0+(3+(S.ekran==='oyun'?(S.gun||0)/365:0)));
 const pg=u=>{const g=S.gorunum||{},aa=yasUX(u);const kad=u.cins==='k';return {tip:kad?(aa>=45?'dul':'kiz'):(aa>=62?'hanci':'delikanli'),kul:S.civ?S.civ.k:'osm',seed:'soy-'+S.ad+u.id,ten:g.ten,sac:u.rol==='dede'||aa>=55?undefined:(u.rol==='kardes'?g.sac:undefined),goz:u.rol==='kardes'?g.goz:undefined,yas:aa,uid:'sy'+u.id,ruh:'notr',sakal:undefined};};
 /* 30 Aralık (eleştirmen: baba ile kardeş aynı yüzdü, küçük kardeşler yetişkin yüzlüydü): baba ve dede orta yaşlı erkek yüzlerinden, 18'ine girmemiş erkek kardeş çocuk/delikanlı yüzlerinden seçilir; aynı ailede iki kişiye aynı yüz düşmez */
 const yuzAd=h=>(/href="por\/([^"]+)\.jpg"/.exec(h||'')||[])[1]||null;
 const por1=(u,a)=>{const o=pg(u);if(a!=null)o.yas=yasU(u,a);
  if(u.cins==='e'&&(u.rol==='baba'||u.rol==='dede')&&o.yas>=35&&o.yas<62)o.tip='tuccar';
  if(window.__cocukImg&&(o.yas<14||(u.rol==='kardes'&&u.cins==='e'&&o.yas<18&&/^(osm|ita|ven|fra|alm|leh)$/.test(o.kul)))){const f=sd=>window.__cocukImg({yas:o.yas,kul:o.kul,cins:u.cins,seed:sd});return {o,f};}
  return {o,f:sd=>portre(Object.assign({},o,{seed:sd}))};};
 const por=(u,a)=>{try{const L=(S.soy&&S.soy.uyeler)||[],i=L.indexOf(u),kul=new Set();
  for(let j=0;j<i;j++){const v=L[j];if(a!=null&&yasU(v,a)<0)continue;const h=porTek(v,a,kul);const y=yuzAd(h);if(y)kul.add(y);}
  return porTek(u,a,kul);}catch(e){return '';}};
 const porTek=(u,a,kul)=>{const {o,f}=por1(u,a);let h=f(o.seed),n=0;while(kul&&kul.has(yuzAd(h))&&n<8){n++;h=f(o.seed+'~'+n);}
  /* çocuk havuzu küçükse (tek delikanlı yüzü) yetişkin genç havuzuna geçilir */if(kul&&kul.has(yuzAd(h))&&o.yas>=13){n=0;h=portre(o);while(kul.has(yuzAd(h))&&n<8){n++;h=portre(Object.assign({},o,{seed:o.seed+'~'+n}));}}return h;};
 /* küçük kardeşin mesleği yaşına göre: bebek / çocuk, büyüyünce asıl işi */
 const isU=(u,y)=>y<4?'bebek':y<12?'çocuk':u.meslek;
 const uAd=(r)=>{const L=(S.soy&&S.soy.uyeler)||[];const u=L.find(x=>x.rol===r);return u?u.ad:null;};
 /* ---- çocukluk aşamaları ---- */
 function asamaKur(){const k=S.koken,K=kokenOf(k),U=(S.soy&&S.soy.uyeler)||[],b=uAd('baba')||'komşun',a=uAd('anne')||'komşun',k1=uAd('kardes')||'komşunun oğlu';const T=s=>s.replace(/\{(baba|anne)\}'n[ıi]n/g,(m,x)=>{const n=uAd(x);return n?window.ekTR(n,'in'):'komşunun';}).replace(/\{baba\}/g,b).replace(/\{anne\}/g,a).replace(/\{k1\}/g,k1);
  const o=(m,e,r,x)=>({m:T(m),e,r,x});
  const G5=[o('Sokakta komşu çocuklarla koşturdun, güreştin.',{dovus:12,binicilik:6}),o('Ağaçlara tırmanıp atlara baktın.',{binicilik:12,izsurme:6}),o('Büyüklerin konuşmalarını kulak misafiri dinledin.',{bilgi:8,hitabet:6})];
  const G8=[o('Yan mahalleyle taş savaşına katıldın.',{dovus:10}),o('Pazarda seyyar satıcıların peşinden koştun.',{ticaret:8,hitabet:4}),o('İlk derslerini aldın.',{bilgi:10})];
  const G10=[o('Bakkalda çalıştın.',{ticaret:10}),o('Ormanda avlanıp iz sürdün.',{izsurme:10,dovus:4})];
  const G12=[o('Gece boyunca başında bekledin.',{bilgi:6,hitabet:4},'h',{il:12}),o('Hekim için para kazanmaya çalıştın.',{ticaret:8,zanaat:6},'h',{il:6,sg:10}),o('Şifalı otlar toplayıp dua ettin.',{izsurme:8,bilgi:8},'h',{il:5,sg:6})];
  const G15=[o('Bir lordun atlarına baktın.',{binicilik:12,taktik:6}),o('Bir kervana katılıp yola çıktın.',{ticaret:8,izsurme:6})];
  const O={
   esnaf:[[o('{baba}\'nın atölyesinde körük çevirdin.',{zanaat:12,dovus:3},'baba',{il:8}),o('{anne}\'nin tezgâhında iplik sarmayı öğrendin.',{zanaat:8,ticaret:6},'anne',{il:8})],
    [o('Çekiç tutmayı öğrendin; ilk çivini sen çaktın.',{zanaat:12,dovus:4},'baba',{il:6}),o('Siparişleri müşterilere sen taşıdın.',{ticaret:6,zanaat:4})],
    [o('{baba}\'nın siparişini tek başına bitirdin.',{zanaat:14},'baba',{il:10}),o('Çırakların başına geçip işi yönettin.',{siyaset:4,zanaat:8,hitabet:4})],
    [o('Atölyedeki en iyi aleti satıp ilaç aldın.',{ticaret:6,zanaat:4},'h',{il:12,sg:20})],
    [o('Usta olarak ilk siparişini aldın.',{zanaat:14}),o('Şehirde kendi atölyeni açmayı hayal ettin.',{ticaret:8,siyaset:4})]],
   tuccar:[[o('{baba}\'nın terazisiyle oynarken tartıyı öğrendin.',{ticaret:12,bilgi:3},'baba',{il:8}),o('{anne}\'nin defterine çizgiler çizdin; o da sana saymayı öğretti.',{bilgi:8,ticaret:6},'anne',{il:8})],
    [o('Dükkânda müşterilere ürün gösterdin.',{ticaret:12,hitabet:4}),o('Kervanları karşılamaya gittin.',{ticaret:6,izsurme:6})],
    [o('{baba} ile ilk kervan yolculuğuna çıktın.',{ticaret:10,izsurme:6},'baba',{il:10}),o('Pazarlıkta müşteriyi ikna ettin.',{hitabet:12,ticaret:4})],
    [o('{baba}\'nın tüccar dostlarından borç istedin.',{hitabet:10,ticaret:4},'h',{il:10,sg:20})],
    [o('Kendi ilk ticaretini yaptın.',{ticaret:14}),o('Bir loncaya girip tanıdık edindin.',{siyaset:10,hitabet:4})]],
   asker:[[o('{baba}\'nın kılıcını gizlice kuşanıp avluda savurdun.',{dovus:12,taktik:4},'baba',{il:6}),o('{baba}\'nın atının yelesine sarılıp koşturdun.',{binicilik:12},'baba',{il:8})],
    [o('Ahırda atlara bakmayı öğrendin.',{binicilik:12}),o('Askerlerin talimini izledin.',{taktik:10})],
    [o('{baba}\'nın seferine yaverlik yaptın.',{taktik:10,dovus:6},'baba',{il:10}),o('Tahta kılıçla ağabeylerini yendin.',{dovus:14})],
    [o('{baba}\'nın silah arkadaşlarından yardım istedin.',{siyaset:8,dovus:4},'h',{il:10,sg:20})],
    [o('Beyin sipahilerine katılıp ilk seferini gördün.',{dovus:12,taktik:6}),o('Av turnuvasında yarıştın.',{binicilik:10,dovus:6})]],
   koylu:[[o('Sürüyle birlikte yaylaya çıktın.',{izsurme:12,binicilik:4}),o('{anne} ile tarlaya tohum ektin.',{izsurme:6,zanaat:4},'anne',{il:8})],
    [o('Bir kuzuyu kurtlardan korudun.',{dovus:6,izsurme:10}),o('Hasat zamanı bütün gün çalıştın.',{izsurme:6,zanaat:6},'baba',{il:6})],
    [o('Hayvanları panayıra götürdün.',{ticaret:8,binicilik:6}),o('Av tuzakları kurmayı öğrendin.',{izsurme:14})],
    [o('Bir kuzuyu satıp ilaç aldın.',{ticaret:6,izsurme:4},'h',{il:12,sg:20})],
    [o('Bir kervana yol göstericiliği yaptın.',{izsurme:12,ticaret:4}),o('Köy meclisinde söz aldın.',{hitabet:10,siyaset:6})]],
   alim:[[o('{baba}\'nın dizinin dibinde harfleri öğrendin.',{bilgi:14},'baba',{il:8}),o('{anne} ile hastalara şifa dağıttın.',{hitabet:4,bilgi:8},'anne',{il:8})],
    [o('Kitap istinsahında babana yardım ettin.',{bilgi:12,hitabet:4},'baba',{il:6}),o('Hasta ziyaretlerinde annene eşlik ettin.',{bilgi:8,siyaset:4},'anne',{il:6})],
    [o('İlim meclislerine girdin.',{bilgi:14,hitabet:4}),o('Yabancı bir dil öğrendin.',{bilgi:8,siyaset:8})],
    [o('{anne}\'nin tıp kitaplarından şifa tarif ettin.',{bilgi:12},'h',{il:10,sg:25})],
    [o('Bir saray katibine yamak oldun.',{siyaset:10,bilgi:8}),o('Köy köy dolaşıp mektup okuyup yazdın.',{hitabet:8,bilgi:8})]],
   dusmus:[[o('Eski konağın harap odalarında saklambaç oynadın.',{siyaset:8,izsurme:4}),o('{baba}\'nın eski görkemini anlatışını dinledin.',{siyaset:6,hitabet:6},'baba',{il:8})],
    [o('Eski dostların davetlerine {baba} ile gittin.',{siyaset:12},'baba',{il:6}),o('Saray âdâbını öğrendin.',{hitabet:8,siyaset:6})],
    [o('Borç mektuplarını okuyup alacaklılarla konuştun.',{hitabet:8,siyaset:8}),o('Eski silahları ve armaları temizledin.',{dovus:6,taktik:6})],
    [o('{anne}\'nin mücevherini rehine verip ilaç aldın.',{ticaret:8,siyaset:4},'h',{il:12,sg:20})],
    [o('Eski bir dostun aracılığıyla saraya girdin.',{siyaset:14}),o('Ailenin borçlarının bir kısmını ödedin.',{ticaret:10,hitabet:4},'baba',{il:12})]],
   oksuz:[[o('Sokakta tek başına hayatta kalmayı öğrendin.',{izsurme:8,dovus:6}),o('Bir fırıncının kapısında yetim diye ekmek buldun.',{hitabet:8,ticaret:4})],
    [o('Çöplükte bulduğun bir bıçağı bilemeyi öğrendin.',{dovus:10}),o('Seyyar satıcılara hamallık ettin.',{ticaret:8,izsurme:4})],
    [o('Bir hancıya çıraklık ettin.',{hitabet:8,ticaret:6}),o('Ormanda avlanıp iz sürdün.',{izsurme:12,dovus:4})],
    [o('Kışın bir ahırda atların sıcağında uyudun.',{binicilik:10,izsurme:6}),o('Bir imamın yanında okuma yazma öğrendin.',{bilgi:12})],
    [o('Katillerin izini sürmeye karar verdin.',{izsurme:12,taktik:4}),o('Bir kervana katılıp yola çıktın.',{ticaret:8,izsurme:6})]]};
  const OK=O[k]||O.esnaf,hep=k==='oksuz';
  const mk=(yas,b,ig,ik)=>({yas,b:T(b),s:(hep?[]:ig).concat(ik)});
  const A=[mk(5,'Beş yaşındasın. '+(hep?'Annenle babanı kaybettiğin o gece hâlâ rüyalarında.':'{anne} seni kucağından indirdi; artık kendi ayakların üzerindesin.'),hep?[]:G5,OK[0]),
   mk(8,'Sekiz yaşındasın. '+(hep?'Sokaklar ev oldu.':U.length>2?'{k1} ile aranda bitmeyen bir yarış var.':'Evde senden başka çocuk yok.'),hep?[]:G8.slice(0,2),OK[1]),
   mk(10,'On yaşındasın. '+(hep?'Birileri sana iş vermeye başladı.':'Baban {baba} artık seni yetişkin gibi dinliyor.'),hep?[]:G10,OK[2]),
   mk(12,hep?'On iki yaşındasın. Kış çok sert.':U.some(u=>u.rol==='kardes')?'On iki yaşındasın. {k1} ağır hastalandı; evde herkes sessiz.':'On iki yaşındasın. {anne} ateşler içinde yatıyor.',hep?[]:G12,OK[3]),
   mk(18,'On sekiz yaşındasın. Hayat artık senin.',hep?[]:G15,OK[4])];
  A.forEach(a=>a.s.forEach(s=>{if(s.r==='h'){s.r=U.some(u=>u.rol==='kardes')?'kardes':'anne';}}));
  return A;}
 /* seçim uygula */
 function ksecim(i){const a=ASAMALAR[S.asama],s=a&&a.s[i];if(!s)return;for(const k in s.e)beceriArt(k,s.e[k]);
  if(S.soy&&S.soy.uyeler.length&&s.r){const u=S.soy.uyeler.find(x=>x.rol===s.r)||S.soy.uyeler[0];if(u){u.iliski=Math.min(100,u.iliski+((s.x&&s.x.il)||4));if(s.x&&s.x.sg)u.saglik=Math.min(100,u.saglik+s.x.sg);}}
  S.hayat=S.hayat||[];S.hayat.push({yas:a.yas,m:s.m});
  S.asama++;if(S.asama>=ASAMALAR.length)S.ekran='hikaye';render();window.scrollTo(0,0);}
 /* ---- ekranlar ---- */
 /* adım çubuğu öteki oluşturma ekranlarıyla aynı: 6 adım (medeniyet, karakter, aile, çocukluk, hikâye, hazır) */
 const stepBar=(n)=>`<div class="steps">${[0,1,2,3,4,5].map(i=>`<span class="${i<=n+1?'on':''}"></span>`).join('')}</div>`;
 function uKart(u,a){const yy=a!=null?yasU(u,a):yasUX(u);if(yy<0)return '';return `<div class="uk"><div class="up">${por(u,a)}</div><b>${esc(u.ad)}</b><span class="note">${rolAd[u.rol].replace('Baban','Baba').replace('Annen','Anne').replace('Kardeşin','Kardeş').replace('Dedenin',u.cins==='k'?'Nine':'Dede')} · ${yy}</span><small>${esc(isU(u,yy))}</small></div>`;}
 window.ekranKoken=function(){const sec=S.koken,K=kokenOf(sec);
  const YOLU={esnaf:'⚖ Kervan yolu · ticaret, atölye',tuccar:'⚖ Kervan yolu · ticaret, kervan',asker:'⚔ Kılıç yolu · arena, asker, haydut',dusmus:'🏛 Saray yolu · lord, tımar',oksuz:'🕯 Sokak yolu · arka sokak, çete',
   /* 30 Aralık (eleştirmen: tanıtım 7 aile diyor, oyunda 5 köken seçiliyordu): köylü ve ilim ailesi yeniden seçilebilir; yolları oyun_20 yolSec'te zaten vardır */
   koylu:'⚔ Kılıç yolu · arena, asker, haydut',alim:'🏛 Saray yolu · lord, kitap'};
  const lst=KOKEN.filter(x=>YOLU[x.k]).map(x=>{const on=sec===x.k;return `<button class="chip kd200 ${on?'on':''}" data-a="koken" data-k="${x.k}">${x.ik} ${x.ad}<em>${YOLU[x.k]}</em><small>${x.tanim}</small></button>`;}).join('');
  let det='';
  if(K){if(!S.soy||S.soy.koken!==K.k||S.soy.civ170!==((S.civ&&S.civ.k)||'osm')+'|'+(S.dogum||''))soyKur();const U=S.soy.uyeler,para=K.oksuz?340:220+K.para;
   det=`<div class="sec koden"><h4>${K.ik} ${K.ad}</h4>${K.oksuz?`<p class="note">Yanında kimse yok. Ama bir söz verdin: ailenin katillerini bulacaksın. Oyunda intikam görevi bu yüzden açılır.</p>`:`<p class="note">${esc(S.ad)}, ${ekle(CITIES[S.dogum].ad,'da')} doğdun. Ailen şu an hayatta ve seni bekliyor.</p><div class="ukizg">${U.map(u=>uKart(u,18)).join('')}</div>`}
   <p class="note"><b>Etkisi:</b> başlangıç parası ${para} akçe · ${Object.entries(K.beceri).map(([s,v])=>SKAD(s)+' +'+v).join(' · ')}${K.gelir?` · ailenden ayda yaklaşık ${K.gelir*3} akçe destek`:''}.</p></div>`;}
  return `${stepBar(1)}<div class="win"><h3>❖ Kaderini belirle</h3><div class="tx"><p>Hangi evde büyüdün? Doğduğun aile <b>yolunu</b> belirler: oyunun başında görevlerin ona göre gelir.</p></div><div class="chips">${lst}</div>${det}
  <div class="sec"><div class="err" id="hata"></div><button class="go" data-a="kokenIleri">İleri → çocukluğun</button><button class="link" data-a="kokenGeri">← Geri</button></div></div>`;};
 const _ec=ekranCocuk;ekranCocuk=function(){const a=ASAMALAR[S.asama];if(!a||!S.koken)return _ec.apply(this,arguments);
  const U=(S.soy&&S.soy.uyeler)||[],son=(S.hayat||[]).slice(-1)[0],nokta=ASAMALAR.map((x,i)=>`<span class="ydot ${i<S.asama?'bit':i===S.asama?'on':''}">${x.yas}</span>`).join('<i></i>');
  return `${stepBar(2)}<div class="win"><h3>❖ Çocukluk · ${a.yas} yaşın</h3>${scene(a.yas===5?'koy':a.yas===10?'pazar':a.yas===12?'han':'kapi')}<div class="yzaman">${nokta}</div>
  ${U.length?`<div class="ukizg ky">${U.map(u=>uKart(u,a.yas)).join('')}</div>`:''}
  <div class="tx"><p>${esc(a.b)}</p>${son?`<p class="note">Önceki yıl: ${esc(son.m)}</p>`:''}<p class="muted">Bu yaşta ne yaptın?</p></div>
  <div class="chips">${a.s.map((s,i)=>`<button class="chip" data-a="ksecim" data-i="${i}">${esc(s.m)}<small>${Object.entries(s.e).map(([k,v])=>SKAD(k)+' +'+v).join(' · ')}${s.r&&s.x&&s.x.il&&S.soy&&S.soy.uyeler.length?' · aile bağı +'+s.x.il:''}</small></button>`).join('')}</div></div>`;};
 const _eh=ekranHikaye;ekranHikaye=function(){if(!S.koken)return _eh.apply(this,arguments);if(S.koken==='oksuz')return _eh.apply(this,arguments).replace('150 akçe',(kokenOf('oksuz').oksuz?340:220+kokenOf('oksuz').para)+' akçe');
  const c=S.civ,sh=CITIES[S.dogum].ad,K=kokenOf(S.koken),U=S.soy.uyeler,b=U.find(x=>x.rol==='baba'),a=U.find(x=>x.rol==='anne'),n=U.filter(x=>x.rol==='kardes').length,para=220+K.para;
  return `${stepBar(3)}<div class="win"><h3>❖ Hikâyen</h3>${scene('kapi')}<div class="tx"><p>${esc(S.ad)}, ${ekle(sh,'da')} doğdun. ${esc(b.ad)} ${esc(b.meslek)}, ${esc(a.ad)} ${esc(a.meslek)}.${n?` ${n} kardeşinle birlikte büyüdün.`:' Evin tek çocuğuydun.'} Bugün on sekiz yaşındasın ve ilk kez kendi yolunu seçiyorsun. Cebinde ${para} akçe var; ailen her zaman ${ekle(sh,'da')} seni bekleyecek.</p><p class="muted">İlk adımını nerede atacaksın?</p></div>
  <div class="chips"><button class="chip" data-a="yer" data-y="han">🏚 ${c.han} · ${sh}<small>Ucuz, kalabalık; kervancılar ve tüccarlar burada konuşur.</small></button>
  <button class="chip" data-a="yer" data-y="merkez">🏛 ${c.merkez} · ${sh}<small>Şehrin kalbi; pazar ve lordun salonu birkaç adım ötede.</small></button></div></div>`;};
 const _eo=ekranOzet;ekranOzet=function(){/* ailenin beceri katkısı (oyuna başlarken eklenir) özette de görünsün */
  let h,kb={};try{const K0=kokenOf(S.koken||'oksuz');if(K0&&!K0.oksuz&&!(S.soy&&S.soy.basladi))kb=K0.beceri||{};}catch(e){}
  for(const k in kb)S.beceri[k]=(S.beceri[k]||0)+kb[k];try{h=_eo.apply(this,arguments);}finally{for(const k in kb)S.beceri[k]-=kb[k];}
  try{const K=kokenOf(S.koken||'oksuz');const U=(S.soy&&S.soy.uyeler)||[];
  const ek=`<div class="sec"><h4>${K.ik} ${K.ad}</h4>${U.length?`<div class="ukizg">${U.map(u=>uKart(u,18)).join('')}</div>`:'<p class="note">Ailen yok; yalnızsın.</p>'}<h4>Hayat çizgin</h4><div class="hayat">${(S.hayat||[]).map(x=>`<div><b>${x.yas}</b><span>${esc(x.m)}</span></div>`).join('')}</div></div>`;
  h=h.replace('<div class="sec"><h4>Başlangıç becerileri</h4>',ek+'<div class="sec"><h4>Başlangıç becerileri</h4>').replace('Para: 400 akçe',`Para: ${K.oksuz?340:220+K.para} akçe`);}catch(e){}return h;};
 /* eylemler (oluşturma ekranları): yakalama aşamasında */
 if(document.body)document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest?ev.target.closest('[data-a]'):null;if(!b)return;const a=b.dataset.a;
  if(a==='kimlikIleri'&&S.ekran==='kimlik'){ev.stopImmediatePropagation();if(!S.civ){hata('Bir medeniyet seç.');return;}if(!String(S.ad||'').trim()){/* ad yazılmadıysa oyun koyar: düğme boşa basılmış gibi durmasın */const L=(S.cins==='kadin'?ADLAR.k:ADLAR.e)[S.civ.k]||ADLAR.e.osm;S.ad=L[Math.floor(Math.random()*L.length)];}S.ekran='koken';render();window.scrollTo(0,0);return;}
  if(a==='koken'){ev.stopImmediatePropagation();S.koken=b.dataset.k;soyKur();render();return;}
  if(a==='kokenGeri'){ev.stopImmediatePropagation();S.ekran='kimlik';render();window.scrollTo(0,0);return;}
  if(a==='kokenIleri'){ev.stopImmediatePropagation();if(!S.koken){const e=document.getElementById('hata');if(e)e.textContent='Bir köken seç.';return;}if(!S.soy||S.soy.koken!==S.koken)soyKur();const A=asamaKur();ASAMALAR.length=0;A.forEach(x=>ASAMALAR.push(x));S.asama=0;S.hayat=[];S.ekran='cocuk';render();window.scrollTo(0,0);return;}
  if(a==='ksecim'){ev.stopImmediatePropagation();ksecim(+b.dataset.i);return;}
  if(a==='rastAd'){ev.stopImmediatePropagation();const civ=S.civ?S.civ.k:'osm',L=(S.cins==='kadin'?ADLAR.k:ADLAR.e)[civ]||ADLAR.e.osm;S.ad=UI.adZar=L[Math.floor(Math.random()*L.length)];render();return;}
 }catch(e){}},true);
 /* oyuna başlarken: köken parası, becerisi, intikam */
 const _ik=intikamKur;intikamKur=function(){const r=_ik.apply(this,arguments);try{if(S.soy&&!S.soy.basladi){S.soy.basladi=true;const K=kokenOf(S.koken||'oksuz');if(!K.oksuz){S.para=220+K.para;for(const k in K.beceri)beceriArt(k,K.beceri[k]);S.intikam={asama:9,sorulan:[],yol:null,bitti:true,iptal:true};S.soy.ev=S.dogum;}}}catch(e){}return r;};
 /* kimlik ekranına rastgele ad */
 const _ek=ekranKimlik;ekranKimlik=function(){let h=_ek.apply(this,arguments);try{h=h.replace('<label>Cinsiyet</label>','<button class="mini" data-a="rastAd" style="margin:4px 0 8px">🎲 Bu medeniyetten bir ad öner</button><label>Cinsiyet</label>');}catch(e){}return h;};
 /* ---- oyun içi aile ---- */
 const OLAY=[
  {k:'kardesPara',uy:'kardes',m:u=>`${u.ad} kapına mektup yolladı: iş kurmak için ${'80'} akçeye ihtiyacı var.`,s:[['💰 80 akçe gönder',(u)=>{if(S.para<80)return 'Yeterli akçen yok.';S.para-=80;u.iliski=Math.min(100,u.iliski+12);return `${u.ad} sevinçten ağladı. Aranız sıkılaştı.`;}],['Elinde yok, bekle',(u)=>{u.iliski=Math.max(0,u.iliski-8);return `${u.ad} kırıldı ama anladı.`;}]]},
  {k:'hasta',uy:'*',m:u=>`${u.ad} (${rolAd[u.rol].toLocaleLowerCase('tr').replace('baban','baban').replace('dedenin',u.cins==='k'?'ninen':'deden')}) ağır hastalandı. Köyün hekimi ilaç için 100 akçe istiyor.`,s:[['🩺 Hekim tut · 100 akçe',(u)=>{if(S.para<100)return 'Yeterli akçen yok.';S.para-=100;u.saglik=Math.min(100,u.saglik+40);u.iliski=Math.min(100,u.iliski+10);return `${u.ad} günden güne iyileşiyor.`;}],['Dua et, bekle',(u)=>{u.saglik=Math.min(100,u.saglik+8);u.iliski=Math.max(0,u.iliski-2);return `${u.ad} kendi gücüyle atlatmaya çalışıyor.`;}]]},
  {k:'dugun',uy:'kardes',min:18,m:u=>`${u.ad} evleniyor! Düğüne gelemesen de bir hediye beklenir.`,s:[['🎁 Hediye gönder · 120 akçe',(u)=>{if(S.para<120)return 'Yeterli akçen yok.';S.para-=120;u.iliski=Math.min(100,u.iliski+15);itibarEkle&&itibarEkle(3);return `Düğünde adın hürmetle anıldı. Nam +3.`;}],['Sadece mektup yaz',(u)=>{u.iliski=Math.min(100,u.iliski+3);return `${u.ad} teşekkür etti.`;}]]},
  {k:'borc',uy:'baba',m:u=>`${u.ad} bir borca girmiş; alacaklı kapıya dayandı. 200 akçe gerekiyor.`,s:[['💰 Borcu öde · 200 akçe',(u)=>{if(S.para<200)return 'Yeterli akçen yok.';S.para-=200;u.iliski=Math.min(100,u.iliski+16);return `${u.ad} gözleri dolarak sana sarıldı.`;}],['Karışma',(u)=>{u.iliski=Math.max(0,u.iliski-12);return `${u.ad} borcu kendi başına ödedi; sana küstü.`;}]]},
  {k:'tavsiye',uy:'*',m:u=>`${u.ad} sana bir mektup yazdı: "Yolun uzun, ${u.rol==='kardes'?'kardeşim':S.cins==='kadin'?'kızım':'oğlum'}. Şu öğüdü unutma."`,s:[['📖 Öğüdü dinle',(u)=>{const K=kokenOf(S.koken);beceriArt(K.uz,5);u.iliski=Math.min(100,u.iliski+4);return `${ekTR(u.ad,'in')} öğüdü aklında kaldı: ${SKAD(K.uz)} +5.`;}],['Mektubu sakla',(u)=>{u.iliski=Math.min(100,u.iliski+1);return 'Mektubu cebine koydun.';}]]}];
 const hayatta=()=>((S.soy&&S.soy.uyeler)||[]).filter(u=>u.hayatta);
 function soyGun(){try{if(!S||S.ekran!=='oyun'||!S.soy||!S.soy.uyeler.length)return;const K=kokenOf(S.soy.koken);
  if(S.gun>0&&S.gun%30===0&&K&&K.gelir){const iy=hayatta().filter(u=>u.iliski>=50&&(u.rol==='baba'||u.rol==='anne')).length;if(iy){const g=K.gelir*(1+iy);S.para+=g;gunlukYaz('Ailen ev kazancından sana '+g+' akçe gönderdi.');}}
  if(S.gun%7!==0)return;
  hayatta().forEach(u=>{const y=yasUX(u);/* 55'ten genç kendini toplar; yaşlı, yaşına göre yıllar içinde zayıflar */let d=y>=55?Math.random()*(y-45)*.02+(u.saglik<50?.3:0):u.saglik<70?-1:Math.random()*.6;u.saglik=Math.max(0,u.saglik-d);u.iliski=Math.max(0,u.iliski-(S.gun-u.mek>60?.4:.1));
   if(u.saglik<=0||(y>=78&&Math.random()<.05)){u.hayatta=false;S.soy.gecmis.push({gun:S.gun,m:`${u.ad} (${rolAd[u.rol].toLocaleLowerCase('tr').replace('dedenin',u.cins==='k'?'ninen':'deden')}) hayata veda etti.`});gunlukYaz(`🕯 ${u.ad} vefat etti. Ailenden haber geldi.`);S.soy.olay=null;try{if(!S.hikayeKart)S.hikayeKart={baslik:'Kara haber',satir:[`${u.ad} vefat etti.`,'Yüreğin ağır; ama yola devam etmen gerek.'],odul:'',dugme:'Tamam'};}catch(e){}}});
  if(!S.soy.olay&&Math.random()<.09){const L=hayatta();if(L.length){const adaylar=OLAY.filter(o=>L.some(u=>(o.uy==='*'||u.rol===o.uy)&&(!o.min||yasUX(u)>=o.min)&&!(o.k==='dugun'&&u.evli)));if(adaylar.length){const o=P_(adaylar),us=L.filter(u=>(o.uy==='*'||u.rol===o.uy)&&(!o.min||yasUX(u)>=o.min)&&!(o.k==='dugun'&&u.evli)),u=P_(us);if(o.k==='dugun')u.evli=1;S.soy.olay={k:o.k,u:u.id,gun:S.gun};gunlukYaz('📜 Ailenden mektup var: '+u.ad+'.');}}}
  if(S.soy.olay&&S.gun-S.soy.olay.gun>20){const o=S.soy.olay,u=S.soy.uyeler.find(x=>x.id===o.u);if(u)u.iliski=Math.max(0,u.iliski-5);S.soy.olay=null;gunlukYaz('Mektuba cevap vermedin; ailen üzüldü.');}
 }catch(e){}}
 const P_=a=>a[Math.floor(Math.random()*a.length)];
 /* yasGun'a bağlama: oyun_55 onu 58 yaşından önce çağırmaz */
 const _yg=gunIsle;gunIsle=function(){const r=_yg.apply(this,arguments);soyGun();return r;};
 const bar=(v,cl)=>`<span class="bar"><i style="width:${Math.max(0,Math.min(100,v))}%;${cl?'background:'+cl:''}"></i></span>`;
 function soyHTML(){try{if(!S.soy||!S.koken)return '';const K=kokenOf(S.soy.koken);if(!K)return '';
  let h=`<h4>${K.ik} Köken: ${K.ad}</h4>`;
  const U=S.soy.uyeler;
  if(!U.length)h+=`<p class="note">Ailen yok; yalnızsın. Bir gün kendi ailen olacak.</p>`;
  else{h+=`<p class="note">Ev: ${CITIES[S.soy.ev].ad}${S.sehir===S.soy.ev?' · şu an evdesin':''}</p>`;
   if(S.soy.olay){const o=OLAY.find(x=>x.k===S.soy.olay.k),u=U.find(x=>x.id===S.soy.olay.u);if(o&&u)h+=`<div class="soyolay"><b>📜 Ailenden haber</b><p>${esc(o.m(u))}</p><div class="chips">${o.s.map((s,i)=>`<button class="chip" data-a="soy" data-t="olay" data-i="${i}">${s[0]}</button>`).join('')}</div></div>`;}
   h+=`<div class="soyliste">${U.map(u=>{const y=yasUX(u);const kd=u.hayatta?'':' olu';return `<div class="soyu${kd}"><div class="up">${por(u)}</div><div class="ub"><b>${esc(u.ad)}</b> <span class="note">${rolAd[u.rol].replace('Baban','Baba').replace('Annen','Anne').replace('Kardeşin','Kardeş').replace('Dedenin',u.cins==='k'?'Nine':'Dede')} · ${y} yaşında${u.hayatta?'':' · vefat etti'}</span><br><span class="note">${esc(isU(u,y))}</span>${u.hayatta?`<div class="sk"><span>Sağlık</span>${bar(u.saglik,u.saglik<40?'#e05a4a':'')}<b>${Math.round(u.saglik)}</b></div><div class="sk"><span>Bağ</span>${bar(u.iliski,'#d9a441')}<b>${Math.round(u.iliski)}</b></div>
   <div class="soybtn"><button class="mini" data-a="soy" data-t="mektup" data-i="${u.id}" ${S.gun-u.mek<10?'disabled':''}>✉ Mektup${S.gun-u.mek<10?' ('+(10-(S.gun-u.mek))+' gün)':''}</button><button class="mini" data-a="soy" data-t="para" data-i="${u.id}">💰 50 akçe</button>${S.sehir===S.soy.ev?`<button class="mini" data-a="soy" data-t="ziyaret" data-i="${u.id}" ${S.gun-(u.zyr||-99)<5?'disabled':''}>🏠 Ziyaret</button>`:''}</div>`:''}</div></div>`;}).join('')}</div>`;}
  const hy=(S.hayat||[]);if(hy.length)h+=`<details class="hayatd"><summary>Hayat çizgin</summary><div class="hayat">${hy.map(x=>`<div><b>${x.yas}</b><span>${esc(x.m)}</span></div>`).join('')}${(S.soy.gecmis||[]).map(x=>`<div><b>${Math.floor(x.gun/365)+18}</b><span>${esc(x.m)}</span></div>`).join('')}</div></details>`;
  return h;}catch(e){return '';}}
 const _kh=karakterHTML;karakterHTML=function(){let h=_kh.apply(this,arguments);try{h=h.replace('<h4>⚜ Hizmet</h4>',soyHTML()+'<h4>⚜ Hizmet</h4>');}catch(e){}return h;};
 const _kt=krlTik;krlTik=function(a,b){if(a==='soy'){const t=b.dataset.t;
   if(t==='olay'){const o=OLAY.find(x=>x.k===(S.soy.olay||{}).k),u=S.soy.uyeler.find(x=>x.id===(S.soy.olay||{}).u);if(!o||!u)return true;const f=o.s[+b.dataset.i][1];yap(()=>{const m=f(u);if(!/Yeterli akçen yok/.test(m))S.soy.olay=null;return m;});return true;}
   const u=S.soy.uyeler.find(x=>x.id===b.dataset.i);if(!u)return true;
   if(t==='mektup'){yap(()=>{u.mek=S.gun;u.iliski=Math.min(100,u.iliski+4);const K=kokenOf(S.koken);let m=`${ekTR(u.ad,'ye')} uzun bir mektup yazdın. Cevap günler sonra geldi.`;const r=Math.random();if(r<.3){const g=Math.round(K.gelir*3+10);S.para+=g;m+=` İçinden ${g} akçe çıktı.`;}else if(r<.5){beceriArt(K.uz,2);m+=` Öğüdü aklında kaldı: ${SKAD(K.uz)} +2.`;}return m;});return true;}
   if(t==='para'){yap(()=>{if(S.para<50)return 'Yeterli akçen yok.';S.para-=50;u.iliski=Math.min(100,u.iliski+6);u.saglik=Math.min(100,u.saglik+(u.saglik<60?12:4));return `${ekTR(u.ad,'ye')} 50 akçe yolladın.`;});return true;}
   if(t==='ziyaret'){yap(()=>{u.zyr=S.gun;u.iliski=Math.min(100,u.iliski+8);u.saglik=Math.min(100,u.saglik+5);S.enerji=Math.min(100,(S.enerji||0)+25);return `${u.ad} ile evde bir akşam geçirdin. Yemek sıcaktı, sohbet tatlıydı. Enerjin tazelendi.`;});return true;}
   return true;}return _kt(a,b);};
 const _ku=krlUyariHTML;krlUyariHTML=function(){let h=_ku.apply(this,arguments);try{if(S.soy&&S.soy.olay){const u=S.soy.uyeler.find(x=>x.id===S.soy.olay.u);if(u)h=`<div class="kocbar" data-a="sekme" data-v="karakter" style="cursor:pointer">📜 <b>Ailenden haber var</b> · ${esc(u.ad)} <small>(Karakter sekmesinde)</small></div>`+h;}}catch(e){}return h;};
 if(document.head){const st=document.createElement('style');st.textContent=`.ukizg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:4px 0}.ukizg.ky{padding:6px 12px}.uk{display:flex;flex-direction:column;align-items:center;text-align:center;font-size:13px;line-height:1.2;background:rgba(0,0,0,.2);border:1px solid var(--line);border-radius:12px;padding:6px 4px}.uk .up{width:68px;height:78px;border-radius:10px;overflow:hidden;border:2px solid var(--gold2);margin-bottom:4px}.uk .up svg,.soyu .up svg{width:100%;height:100%;display:block}.uk small{color:var(--muted);font-size:11px}
 .yzaman{display:flex;align-items:center;justify-content:center;gap:0;padding:8px 10px}.yzaman i{width:22px;height:2px;background:var(--line);display:block}.ydot{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;border:2px solid var(--line);color:var(--muted);background:rgba(0,0,0,.25)}.ydot.bit{border-color:var(--gold2);color:var(--gold1);background:rgba(234,191,92,.15)}.ydot.on{border-color:#ffeab0;color:#2a1a05;background:linear-gradient(180deg,#f0cb6c,#b8862a);font-weight:700}
 .hayat{display:flex;flex-direction:column;gap:6px;padding:4px 0}.hayat div{display:flex;gap:10px;align-items:baseline;font-size:15px;line-height:1.35}.hayat b{min-width:28px;height:28px;border-radius:50%;background:rgba(234,191,92,.18);border:1px solid var(--gold2);color:var(--gold1);display:flex;align-items:center;justify-content:center;font-size:13px;flex:none}
 .soyliste{display:flex;flex-direction:column;gap:10px}.soyu{display:flex;gap:10px;background:rgba(0,0,0,.18);border:1px solid var(--line);border-radius:12px;padding:8px}.soyu.olu{opacity:.55;filter:grayscale(1)}.soyu .up{width:70px;height:82px;flex:none;border-radius:10px;overflow:hidden;border:2px solid var(--gold2)}.soyu .ub{flex:1;min-width:0}.soybtn{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
 .soyolay{border:1.5px solid var(--gold2);border-radius:12px;padding:8px 10px;margin:8px 0;background:linear-gradient(180deg,rgba(234,191,92,.12),rgba(0,0,0,.15))}.soyolay p{margin:4px 0 6px}.hayatd summary{cursor:pointer;color:var(--accent);margin:8px 0}`;document.head.appendChild(st);}
})();

/* ===== Adım 67: SES MOTORU (prosedürel efektler) + ANA MENÜ MÜZİĞİ + dokunma efektleri ===== */
(function(){
 const R=(a,b)=>a+Math.random()*(b-a),P=a=>a[Math.floor(Math.random()*a.length)];
 let bus=null,mbus=null,rev=null,cmp=null,NB=null,lastT=0;
 function AC(){try{if(typeof CFG!=='undefined'&&CFG&&CFG.ses===false)return null;_AC=_AC||new (window.AudioContext||window.webkitAudioContext)();if(_AC.state==='suspended'||_AC.state==='interrupted'){const p=_AC.resume();if(p&&p.catch)p.catch(()=>{});}
  if(!bus||bus.__c!==_AC){cmp=_AC.createWaveShaper();{const n=2048,cv=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;cv[i]=Math.tanh(x*1.2);}cmp.curve=cv;}cmp.connect(_AC.destination);bus=_AC.createGain();bus.gain.value=.9*(window.sesVol?window.sesVol('vSfx'):1);bus.__c=_AC;bus.connect(cmp);mbus=null;rev=null;NB=null;}return _AC;}catch(e){return null;}}
 function nbuf(c){if(NB)return NB;const n=c.sampleRate*3,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return NB=b;}
 function tone(c,t,f1,f2,dur,type,pk,out,att){const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f1,t);if(f2&&f2!==f1)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);const a=att||.004;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,pk),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(a+.01,dur));o.connect(g).connect(out||bus);o.start(t);o.stop(t+dur+.05);return g;}
 function nz(c,t,dur,type,f1,f2,q,pk,out,att){const s=c.createBufferSource();s.buffer=nbuf(c);const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f1,t);if(f2&&f2!==f1)fl.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);fl.Q.value=q||1;const g=c.createGain(),a=att||.004;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,pk),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(a+.01,dur));s.connect(fl).connect(g).connect(out||bus);s.start(t,R(0,1.8),dur+.1);return g;}
 function echo(c,src,delay,fb,lp,mix){const d=c.createDelay(1.5),f=c.createGain(),l=c.createBiquadFilter(),m=c.createGain();d.delayTime.value=delay;f.gain.value=fb;l.type='lowpass';l.frequency.value=lp;m.gain.value=mix;src.connect(d);d.connect(l);l.connect(f);f.connect(d);l.connect(m).connect(bus);setTimeout(()=>{try{d.disconnect();}catch(e){}},4000);}
 const W=(fn)=>function(){try{const c=AC();if(!c)return;return fn(c,c.currentTime+.01,...arguments);}catch(e){}};
 const SFX={
  tik:W((c,t)=>{const p=R(.92,1.08);tone(c,t,2300*p,1500*p,.03,'sine',.11);nz(c,t,.015,'highpass',3500,3500,1,.05);}),
  tok:W((c,t)=>{const p=R(.9,1.1);tone(c,t,190*p,68*p,.17,'sine',.42);tone(c,t,430*p,300*p,.07,'triangle',.08);nz(c,t,.035,'bandpass',950,700,2,.16);}),
  hata:W((c,t)=>{tone(c,t,150,110,.12,'square',.14);tone(c,t+.09,130,95,.14,'square',.14);}),
  sayfa:W((c,t)=>{nz(c,t,.22,'bandpass',1800,4200,2,.26,null,.06);tone(c,t,520,380,.05,'sine',.06);}),
  coin:W((c,t)=>{const f=R(2300,2700);[0,.07,.15].forEach((d,i)=>{[1,1.51,2.4].forEach((m,j)=>tone(c,t+d,f*m*(1+i*.12),f*m*(1+i*.12),.5-i*.08,'sine',.1/(j+1)));});nz(c,t,.02,'highpass',5000,5000,1,.06);}),
  kilic:W((c,t,g)=>{const f=R(850,1500),v=g||1;[[1,1,.9],[2.32,.7,.6],[4.17,.5,.4],[6.76,.3,.25],[9.1,.2,.15]].forEach(([m,a,d])=>tone(c,t,f*m,f*m*R(.99,1.01),d*R(.8,1.2),'sine',.1*a*v));nz(c,t,.04,'highpass',4500,4500,1,.3*v);nz(c,t,.12,'bandpass',2800,2000,3,.12*v);}),
  kilicCek:W((c,t)=>{nz(c,t,.38,'bandpass',2500,9500,7,.5,null,.08);tone(c,t+.2,2600,2600,.4,'sine',.07);}),
  kalkan:W((c,t)=>{tone(c,t,140,60,.2,'sine',.5);nz(c,t,.05,'bandpass',1300,800,2,.25);tone(c,t,700,640,.18,'triangle',.07);SFX.kilic(.35);}),
  hasar:W((c,t)=>{const f=R(110,150),o=c.createOscillator(),g=c.createGain(),b1=c.createBiquadFilter(),b2=c.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(f*1.4,t);o.frequency.exponentialRampToValueAtTime(f*.7,t+.3);b1.type='bandpass';b1.frequency.value=650;b1.Q.value=3;b2.type='lowpass';b2.frequency.value=1500;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.32);o.connect(b1).connect(b2).connect(g).connect(bus);o.start(t);o.stop(t+.4);tone(c,t,120,45,.22,'sine',.4);nz(c,t,.06,'lowpass',900,500,1,.25);}),
  davul:W((c,t,n)=>{n=n||6;const st=R(.2,.26);for(let i=0;i<n;i++){const T=t+i*st+R(-.01,.01),big=i%3===0;tone(c,T,big?95:130,big?48:70,big?.45:.3,'sine',big?.7:.4);nz(c,T,.04,'bandpass',big?500:1200,big?300:800,1.5,big?.3:.22);}if(n>4)echo(c,bus,.31,.3,900,.25);}),
  boru:W((c,t,uz)=>{uz=uz||1.4;const o=[1,1.5,2.003].map((m,i)=>{const z=c.createOscillator();z.type='sawtooth';z.frequency.setValueAtTime(R(139,148)*m*.98,t);z.frequency.linearRampToValueAtTime(R(139,148)*m,t+.35);return z;});const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(350,t);lp.frequency.linearRampToValueAtTime(1300,t+.5);lp.Q.value=2;const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.13,t+.3);g.gain.setValueAtTime(.13,t+uz-.2);g.gain.exponentialRampToValueAtTime(.0001,t+uz+.35);const vb=c.createOscillator(),vg=c.createGain();vb.frequency.value=5.2;vg.gain.value=2.4;vb.connect(vg);o.forEach(z=>{vg.connect(z.frequency);z.connect(lp);z.start(t);z.stop(t+uz+.5);});vb.start(t);vb.stop(t+uz+.5);lp.connect(g).connect(bus);echo(c,g,.28,.35,1200,.3);}),
  top:W((c,t)=>{const m=c.createGain();m.gain.value=1;m.connect(bus);tone(c,t,98,30,1.5,'sine',1.1,m,.006);tone(c,t,60,24,1.9,'sine',.7,m,.01);nz(c,t,.95,'lowpass',2200,80,.8,.95,m,.003);nz(c,t,.09,'highpass',1600,1600,1,.65,m);nz(c,t+.05,2.4,'lowpass',160,60,.7,.38,m,.2);echo(c,m,.23,.38,700,.5);for(let i=0;i<14;i++){const T=t+R(.5,2.4);nz(c,T,R(.04,.12),'bandpass',R(700,3200),R(500,2000),2,R(.04,.12));}}),
  mancinik:W((c,t)=>{const o=c.createOscillator(),g=c.createGain(),b=c.createBiquadFilter(),vb=c.createOscillator(),vg=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(70,t);o.frequency.linearRampToValueAtTime(150,t+.7);vb.frequency.value=9;vg.gain.value=14;vb.connect(vg).connect(o.frequency);b.type='bandpass';b.frequency.value=650;b.Q.value=5;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.1,t+.4);g.gain.exponentialRampToValueAtTime(.0001,t+.75);o.connect(b).connect(g).connect(bus);o.start(t);o.stop(t+.8);vb.start(t);vb.stop(t+.8);tone(c,t+.72,120,40,.25,'sine',.35);nz(c,t+.72,1,'bandpass',400,2400,1.2,.24,null,.15);const T=t+1.75;tone(c,T,85,32,.7,'sine',.85);nz(c,T,.5,'lowpass',900,150,1,.5);nz(c,T,.04,'highpass',1800,1800,1,.3);for(let i=0;i<10;i++)nz(c,T+R(.1,1.2),R(.04,.1),'bandpass',R(600,2800),R(400,1500),2,R(.04,.1));}),
  koc:W((c,t)=>{[0,.62,1.2].forEach((d,i)=>{const T=t+d;tone(c,T,72,38,.45,'sine',.9);nz(c,T,.18,'bandpass',320,180,1,.55);nz(c,T,.05,'bandpass',1900,1200,3,.32);tone(c,T,210,140,.3,'triangle',.12);});echo(c,bus,.2,.25,500,.2);}),
  ok:W((c,t)=>{for(let i=0;i<9;i++){const T=t+R(0,.4);nz(c,T,.28,'bandpass',R(2200,3200),R(5500,8000),4,R(.17,.3),null,.03);tone(c,T+.5+R(0,.15),210,110,.06,'triangle',.22);nz(c,T+.5,.03,'bandpass',1500,1500,2,.16);}}),
  at:W((c,t)=>{for(let i=0;i<12;i++){const k=i%3,T=t+Math.floor(i/3)*.34+[0,.09,.17][k]+R(-.012,.012),v=(1-i/16)*(k===2?1:.8);tone(c,T,R(105,135),65,.08,'sine',.32*v);nz(c,T,.05,'lowpass',R(450,650),300,1,.2*v);}}),
  kalabalik:W((c,t,tip,sk)=>{const z=tip==='zafer',hu=tip==='hucum',n=z?12:9,m=c.createGain();m.gain.value=1;m.connect(bus);echo(c,m,.19,.3,1400,.3);for(let i=0;i<n;i++){const T=t+R(0,hu?.18:.5),f=R(95,240)*(z?1.15:1),o=c.createOscillator(),g=c.createGain(),b1=c.createBiquadFilter(),b2=c.createBiquadFilter(),vb=c.createOscillator(),vg=c.createGain(),vw=P([[760,1180],[620,950],[900,1400],[500,1700]]);o.type='sawtooth';o.frequency.setValueAtTime(f*(hu?1.3:1),T);o.frequency.linearRampToValueAtTime(f*(hu?.8:1.1),T+(hu?.9:1.3));vb.frequency.value=R(4.5,6.5);vg.gain.value=f*.025;vb.connect(vg).connect(o.frequency);b1.type='bandpass';b1.frequency.value=vw[0];b1.Q.value=4;b2.type='bandpass';b2.frequency.value=vw[1];b2.Q.value=5;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.085,T+(hu?.08:.35));g.gain.exponentialRampToValueAtTime(.0001,T+(hu?1:1.7));o.connect(b1).connect(g);o.connect(b2).connect(g);g.connect(m);o.start(T);o.stop(T+1.8);vb.start(T);vb.stop(T+1.8);}nz(c,t,z?1.6:1.1,'bandpass',1600,1100,.8,.3,m,hu?.05:.3);}),
  zafer:W((c,t)=>{const N=[[262,.22],[330,.22],[392,.22],[523,1.1]];let T=t;N.forEach(([f,d],i)=>{[1,1.5,2].forEach((m,j)=>{const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=f*(j===2?1:m)*(i===3?1:1);lp.type='lowpass';lp.frequency.value=1500;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.05,T+.03);g.gain.setValueAtTime(.05,T+d*.8);g.gain.exponentialRampToValueAtTime(.0001,T+d+.2);o.connect(lp).connect(g).connect(bus);o.start(T);o.stop(T+d+.3);});T+=d;});tone(c,T-1.1,98,50,.5,'sine',.6);SFX.kalabalik('zafer');}),
  yenilgi:W((c,t)=>{[[196,.55],[185,.55],[175,.6],[147,1.5]].reduce((T,[f,d])=>{[1,1.5].forEach(m=>{const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=f*m*.5;lp.type='lowpass';lp.frequency.value=520;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.07,T+.1);g.gain.exponentialRampToValueAtTime(.0001,T+d+.25);o.connect(lp).connect(g).connect(bus);o.start(T);o.stop(T+d+.3);});return T+d;},t);tone(c,t,90,45,.6,'sine',.5);}),
  cekic:W((c,t)=>{for(let i=0;i<4;i++){const T=t+i*.27+R(-.02,.02);nz(c,T,.07,'bandpass',R(1000,1300),R(800,1000),3,.3);tone(c,T,R(380,460),R(300,360),.12,'triangle',.12);tone(c,T,150,80,.1,'sine',.25);}}),
  sizma:W((c,t)=>{for(let i=0;i<6;i++)nz(c,t+i*.26+R(0,.06),.1,'bandpass',R(1400,2600),R(1000,2000),2,.3);}),
  can:W((c,t)=>{[0,.22].forEach((d,i)=>[1,2.01,3.2].forEach((m,j)=>tone(c,t+d,(i?587:440)*m,(i?587:440)*m,1.6,'sine',.13/(j+1))));}),
  ruzgar:W((c,t)=>{nz(c,t,2.2,'bandpass',300,900,1.2,.5,null,.9);})
 };
 window.SFX=SFX;ses=function(){};
 /* ---------- ANA MENÜ MÜZİĞİ: Hicaz makamı, üretken, tekrarsız ---------- */
 const MZ={on:false,id:0,tm:null,nodes:[]};
 function ir(c){const n=Math.floor(c.sampleRate*2.6),b=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6);}return b;}
 const HZ=[0,1,4,5,7,8,10,12,13,16];
 function muzikBas(){try{const c=AC();if(!c||MZ.on)return;if(typeof CFG!=='undefined'&&CFG&&CFG.amb===0)return;MZ.on=true;const my=++MZ.id;
  mbus=c.createGain();mbus.gain.setValueAtTime(.0001,c.currentTime);mbus.gain.exponentialRampToValueAtTime(Math.max(.0002,.55*(window.sesVol?window.sesVol('vMuz'):1)),c.currentTime+5);mbus.connect(cmp);
  const cv=c.createConvolver();cv.buffer=ir(c);const rg=c.createGain();rg.gain.value=.55;cv.connect(rg).connect(mbus);const dry=c.createGain();dry.gain.value=.8;dry.connect(mbus);const snd=c.createGain();snd.connect(dry);snd.connect(cv);
  MZ.nodes=[mbus,cv,rg,dry,snd];
  let tonik=146.83;const fr=d=>tonik*Math.pow(2,HZ[Math.max(0,Math.min(HZ.length-1,d))]/12);
  /* davetkâr pedal sesi */
  const dr=[[tonik/2,'sine',.09],[tonik*.75,'sine',.05],[tonik,'sawtooth',.012]].map(([f,ty,v])=>{const o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain(),lp=c.createBiquadFilter();o.type=ty;o.frequency.value=f;lp.type='lowpass';lp.frequency.value=380;g.gain.value=v;l.frequency.value=R(.04,.09);lg.gain.value=v*.5;l.connect(lg).connect(g.gain);o.connect(lp).connect(g).connect(snd);o.start();l.start();MZ.nodes.push(o,l);return o;});
  const pluck=(t,f,v)=>{const o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*2.002;lp.type='lowpass';lp.frequency.setValueAtTime(3400,t);lp.frequency.exponentialRampToValueAtTime(700,t+.8);lp.Q.value=1.5;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+1.5);o.connect(lp);o2.connect(lp);lp.connect(g).connect(snd);o.start(t);o2.start(t);o.stop(t+1.6);o2.stop(t+1.6);nz(c,t,.02,'bandpass',2500,2500,1,v*.5,snd);};
  const ney=(t,f,d,v)=>{const o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),vb=c.createOscillator(),vg=c.createGain();o.type='sine';o2.type='sine';o.frequency.value=f*2;o2.frequency.value=f*4.01;const g2=c.createGain();g2.gain.value=.12;vb.frequency.value=5.1;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*2*.006,t+d*.6);vb.connect(vg);vg.connect(o.frequency);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.28);g.gain.setValueAtTime(v,t+d-.1);g.gain.exponentialRampToValueAtTime(.0001,t+d+.5);o.connect(g);o2.connect(g2).connect(g);g.connect(snd);nz(c,t,d,'bandpass',f*4,f*4,3,v*.35,snd,.3);[o,o2,vb].forEach(z=>{z.start(t);z.stop(t+d+.6);});};
  const def=(t,k)=>{if(k==='D')tone(c,t,120,70,.3,'sine',.16,snd);else if(k==='T')nz(c,t,.06,'bandpass',2600,1900,2,.05,snd);else nz(c,t,.1,'bandpass',1500,1000,2,.035,snd);};
  const BPM=R(66,78),B=60/BPM;let next=c.currentTime+1.2,deg=2,fazSay=0,bar=0,perc=false,sonOr=0;
  const DUYEK=['D',0,'T','T','D',0,'T',0];
  const faz=()=>{ // bir müzik cümlesi (4–8 vuruş) kur
    const nn=Math.floor(R(4,8)),uz=[];let t=next;fazSay++;
    if(fazSay%7===0){tonik=P([146.83,146.83,196,110]);dr[0].frequency.setTargetAtTime(tonik/2,t,3);dr[1].frequency.setTargetAtTime(tonik*.75,t,3);dr[2].frequency.setTargetAtTime(tonik,t,3);}
    perc=fazSay>2&&Math.random()<(perc?.65:.4);
    for(let i=0;i<nn;i++){const son=i===nn-1;let st=Math.random();if(son)deg=P([0,0,4,7]);else if(st<.58)deg+=P([-1,1]);else if(st<.84)deg+=P([-2,2]);else deg+=P([-3,3,4]);deg=Math.max(0,Math.min(8,deg));
      const d=son?B*P([2,3]):B*P([.5,.5,.75,1,1,1.5]);
      const f=fr(deg);if(Math.random()<.28&&!son)pluck(t-.07,fr(deg+1),.05);
      pluck(t,f,.13+R(-.02,.02));if(Math.random()<.18&&d>B*.9){pluck(t+d*.5,f,.07);}
      if((son&&Math.random()<.7)||(i===1&&Math.random()<.22))ney(t,fr(deg),Math.max(d,B*2),.07);
      t+=d;}
    const bit=t;if(perc){const bars=Math.ceil((bit-next)/(B*4));for(let k=0;k<bars*8;k++){const tt=next+k*B*.5,x=DUYEK[k%8];if(x)def(tt,x);if(Math.random()<.2)def(tt+B*.25,'S');}}
    next=bit+R(1,3.5)*B;}; // cümleler arası nefes
  const sched=()=>{if(!MZ.on||MZ.id!==my)return;const c2=_AC;if(!c2)return;while(next<c2.currentTime+5)faz();};
  sched();MZ.tm=setInterval(sched,1200);
 }catch(e){MZ.on=false;}}
 function muzikDur(){try{if(!MZ.on)return;MZ.on=false;MZ.id++;clearInterval(MZ.tm);const c=_AC,m=mbus;if(c&&m){m.gain.cancelScheduledValues(c.currentTime);m.gain.setTargetAtTime(.0001,c.currentTime,.6);const nodes=MZ.nodes;setTimeout(()=>{nodes.forEach(n=>{try{if(n.stop)n.stop();n.disconnect();}catch(e){}});},3500);}MZ.nodes=[];}catch(e){}}
 window.muzikBas=muzikBas;window.muzikDur=muzikDur;window.muzikCalisiyor=()=>MZ.on;
 /* ekran durumuna göre: oyun dışı ekranlarda menü müziği */
 window.sesGuncelle=function(){try{if(bus&&_AC&&bus.__c===_AC)bus.gain.setTargetAtTime(Math.max(.0002,.9*window.sesVol('vSfx')),_AC.currentTime,.05);if(mbus&&MZ.on&&_AC)mbus.gain.setTargetAtTime(Math.max(.0002,.55*window.sesVol('vMuz')),_AC.currentTime,.05);if(window.ambVol)window.ambVol();}catch(e){}};
 window.muzikKur=function(){try{const oyun=S&&S.ekran==='oyun';const ok=!oyun&&!(typeof CFG!=='undefined'&&CFG&&(CFG.ses===false||CFG.amb===0));if(ok&&_AC&&_AC.state==='running'&&!MZ.on&&!document.hidden)muzikBas();else if(!ok&&MZ.on)muzikDur();}catch(e){}};
 /* ---------- dokunma efektleri ---------- */
 const FX=()=>{let f=document.getElementById('fxk');if(!f&&document.body){f=document.createElement('div');f.id='fxk';document.body.appendChild(f);}return f;};
 const sars=(a,ms)=>{const ap=document.getElementById('app');if(!ap)return;ap.style.setProperty('--sa',a+'px');ap.classList.remove('sars');void ap.offsetWidth;ap.classList.add('sars');setTimeout(()=>ap.classList.remove('sars'),ms||500);};
 const flash=(cl,ms)=>{const f=FX();if(!f)return;const d=document.createElement('div');d.className='fxflash '+(cl||'');f.appendChild(d);setTimeout(()=>d.remove(),ms||700);};
 const ucur=(em,x0,x1,hs,sn)=>{const f=FX();if(!f)return;const d=document.createElement('div');d.className='fxuc';d.style.cssText=`--x0:${x0}vw;--x1:${x1}vw;--h:${hs}vh;animation-duration:${sn}s`;d.innerHTML=`<i style="animation-duration:${sn}s">${em}</i>`;f.appendChild(d);setTimeout(()=>d.remove(),sn*1000+100);};
 const toz=(n)=>{const f=FX();if(!f)return;for(let i=0;i<n;i++){const d=document.createElement('i');d.className='fxtoz';d.style.cssText=`left:${R(5,95)}vw;animation-delay:${R(0,.4)}s;width:${R(4,10)}px;height:${R(4,10)}px`;f.appendChild(d);setTimeout(()=>d.remove(),1700);}};
 const yazi=(m,x,y)=>{const f=FX();if(!f)return;const d=document.createElement('b');d.className='fxyz';d.textContent=m;d.style.left=x+'px';d.style.top=y+'px';f.appendChild(d);setTimeout(()=>d.remove(),1200);};
 window.FXK={sars,flash,ucur,toz,yazi};
 const KUS={hucum:()=>{SFX.boru(1.1);setTimeout(()=>{SFX.kalabalik('hucum');SFX.davul(8);},350);setTimeout(()=>SFX.kilic(),1100);setTimeout(()=>SFX.kilic(.8),1500);sars(5,900);toz(10);},
  koc:()=>{SFX.koc();[0,620,1200].forEach(d=>setTimeout(()=>{sars(7,380);flash('toz',300);},d));toz(12);},
  mancinik:()=>{SFX.mancinik();ucur('🪨',8,78,46,1.05);setTimeout(()=>{sars(10,700);flash('tas',600);toz(14);},1750);},
  top:()=>{SFX.top();setTimeout(()=>{flash('top',900);sars(16,1100);toz(22);},60);ucur('⚫',6,80,30,.7);},
  abluka:()=>{SFX.boru(1.8);SFX.ruzgar();},siz:()=>{SFX.sizma();},rusvet:()=>{SFX.coin();setTimeout(SFX.coin,260);},
  teslim:()=>{SFX.boru(1);},kaldir:()=>SFX.sayfa()};
 const EMR={kalkan:()=>{SFX.kalkan();sars(4,300);},okcu:()=>{SFX.ok();},kanat:()=>{SFX.at();setTimeout(()=>SFX.kalabalik('hucum'),700);sars(3,900);},merkez:()=>{SFX.boru(.8);SFX.kalabalik('hucum');SFX.davul(6);setTimeout(()=>{SFX.kilic();sars(6,500);},800);setTimeout(()=>SFX.kilic(.8),1200);},yedek:()=>{SFX.boru(1.3);setTimeout(()=>SFX.at(),500);},pusu:()=>{SFX.sizma();setTimeout(()=>SFX.kilicCek(),900);},cek:()=>{SFX.boru(1.2);}};
 const KRL={sorti:()=>{SFX.kalabalik('hucum');SFX.kilic();sars(6,500);},rusvet:()=>SFX.coin(),onar:()=>SFX.cekic(),yapi:()=>SFX.cekic(),anit:()=>{SFX.can();SFX.cekic();},savas:()=>{SFX.boru(1.6);SFX.davul(8);},ittifak:()=>SFX.can(),tac:()=>SFX.zafer(),hediye:()=>SFX.coin(),taviz:()=>SFX.coin(),evlen:()=>SFX.can(),veliaht:()=>SFX.can(),talepOk:()=>SFX.coin(),talepRed:()=>SFX.tok()};
 const SAYFA=new Set(['sekme','menu','ovKapat','panelKapat','girisSek','arenaSek','sarSek','tucSek','krlSek','demSek','harZoomSet','envSlot','envSec','anaMenu']);
 const BORU=new Set(['dunyayaCik','yolaCik','yolaCikZorla']);
 function eylem(b){const a=b.dataset.a,k=b.dataset.k,t=b.dataset.t;
  if(b.disabled){SFX.hata();return;}
  if(a==='kus'){(KUS[k]||SFX.tok)();return;}
  if(a==='emir2'){(EMR[k]||SFX.tok)();return;}
  if(a==='krl'&&KRL[t]){KRL[t]();return;}
  if(a==='sehirKusat'||a==='kusatmaBas'){SFX.boru(1.2);setTimeout(()=>SFX.davul(6),500);return;}
  if(a==='kendin'||a==='okAt'){SFX.ok();return;}
  if(a==='duello'){return;}
  if(['al','sat','emAl','emSat','envSat','kilicSat','pazarKat','bahsis','bahis','hediye','borcVer','vakif','iltizam','topla','eksikAl'].includes(a)){SFX.coin();return;}
  if(['silahYap','calis','atolyeAc','talim','egitim'].includes(a)){SFX.cekic();return;}
  if(['arenaGir','turnuvaGir','turnuvaTur','meydan'].includes(a)){SFX.kilicCek();setTimeout(()=>SFX.kalabalik('hucum'),350);return;}
  if(SAYFA.has(a)){SFX.sayfa();return;}
  if(BORU.has(a)){SFX.at();return;}
  if(a==='yemin'||a==='basla'||a==='yeni'||a==='devam'){SFX.can();return;}
  SFX.tok();}
 if(document.body){
  document.addEventListener('click',ev=>{try{const now=Date.now();const el=ev.target&&ev.target.closest?ev.target.closest('button,[data-a],.chip,.kart,.hi,.tile'):null;if(!el)return;
   if(!(typeof CFG!=='undefined'&&CFG&&CFG.az)){const f=FX();if(f){const r=document.createElement('i');r.className='rip';r.style.left=ev.clientX+'px';r.style.top=ev.clientY+'px';f.appendChild(r);setTimeout(()=>r.remove(),520);}}
   AC();setTimeout(()=>window.muzikKur&&window.muzikKur(),0);
   if(now-lastT<40)return;lastT=now;
   if(el.dataset&&el.dataset.a)eylem(el);else if(el.tagName==='BUTTON')SFX.tik();else SFX.tok();}catch(e){}},true);
  document.addEventListener('touchend',()=>{try{AC();setTimeout(()=>window.muzikKur&&window.muzikKur(),0);}catch(e){}},true);
 }
 /* düello: vuruşlar ve bloklar */
 const _dc2=duelloCevap;duelloCevap=function(c){const r=_dc2.apply(this,arguments);try{const d=S&&S.duello,a=d&&d.anim;if(a){if(a.t==='yedi'){SFX.hasar();setTimeout(()=>SFX.kilic(.6),30);sars(8,450);}else if(a.t==='vur'){SFX.kilic();setTimeout(()=>SFX.hasar(),120);sars(5,350);}else if(a.t==='blok'){SFX.kalkan();}else if(a.t==='takas'){SFX.kilic();SFX.hasar();sars(7,400);}else if(a.t==='bos'){SFX.kilicCek();}if(d.bitti)setTimeout(()=>d.zafer?SFX.zafer():SFX.yenilgi(),500);}}catch(e){}return r;};
 /* savaş başlangıcı ve sonucu */
 const _sb=savasBaslat;savasBaslat=function(){const r=_sb.apply(this,arguments);try{SFX.boru(1.5);setTimeout(()=>{SFX.davul(8);SFX.kalabalik('hucum');},700);}catch(e){}return r;};
 const _sbt=savasBitir;savasBitir=function(s){const r=_sbt.apply(this,arguments);try{const z=S.savas&&S.savas.sonuc;setTimeout(()=>{(z===true||z==='zafer'||z==='kazandi'||(z&&z.zafer))?SFX.zafer():SFX.yenilgi();},700);}catch(e){}return r;};
 const _kb2=kusBitir;kusBitir=function(z){const r=_kb2.apply(this,arguments);try{setTimeout(()=>z?SFX.zafer():SFX.yenilgi(),900);}catch(e){}return r;};
 /* render sonrası müzik durumu */
 const _rm=render;render=function(){const r=_rm.apply(this,arguments);try{window.muzikKur&&window.muzikKur();}catch(e){}return r;};
 document.addEventListener&&document.addEventListener('visibilitychange',()=>{if(document.hidden)muzikDur();else window.muzikKur&&window.muzikKur();});
 if(document.head){const st=document.createElement('style');st.textContent=`#fxk{position:fixed;inset:0;z-index:95;pointer-events:none;overflow:hidden}
 .rip{position:absolute;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:2px solid rgba(246,217,138,.95);box-shadow:0 0 10px rgba(246,217,138,.6);animation:ripa .5s ease-out forwards}@keyframes ripa{from{transform:scale(.4);opacity:1}to{transform:scale(5.5);opacity:0}}
 #app.sars>*:not(#nav){animation:sarsa .45s linear}@keyframes sarsa{0%{transform:translate(0,0)}12%{transform:translate(calc(var(--sa,6px)*-1),calc(var(--sa,6px)*.5))}28%{transform:translate(var(--sa,6px),calc(var(--sa,6px)*-.6))}44%{transform:translate(calc(var(--sa,6px)*-.7),calc(var(--sa,6px)*.4))}60%{transform:translate(calc(var(--sa,6px)*.5),calc(var(--sa,6px)*-.3))}80%{transform:translate(calc(var(--sa,6px)*-.2),0)}100%{transform:translate(0,0)}}
 .fxflash{position:absolute;inset:0;animation:fxf .7s ease-out forwards;background:radial-gradient(circle at 50% 55%,rgba(255,236,170,.9),rgba(255,140,40,.55) 40%,transparent 75%)}.fxflash.top{animation-duration:.9s;background:radial-gradient(circle at 50% 55%,#fff,rgba(255,170,60,.85) 35%,rgba(255,80,20,.35) 60%,transparent 80%)}.fxflash.toz,.fxflash.tas{background:radial-gradient(circle at 50% 60%,rgba(200,170,120,.55),transparent 70%)}@keyframes fxf{0%{opacity:0}12%{opacity:1}100%{opacity:0}}
 .fxuc{position:absolute;bottom:14vh;left:var(--x0);animation:fxx linear forwards}.fxuc i{position:absolute;font-style:normal;font-size:28px;animation:fxy ease-out forwards;filter:drop-shadow(0 3px 3px #0008)}@keyframes fxx{to{left:var(--x1)}}@keyframes fxy{0%{transform:translateY(0) rotate(0)}45%{transform:translateY(calc(var(--h)*-1)) rotate(260deg);animation-timing-function:ease-in}100%{transform:translateY(0) rotate(620deg)}}
 .fxtoz{position:absolute;top:-10px;border-radius:50%;background:rgba(200,170,120,.65);animation:fxt 1.4s ease-in forwards}@keyframes fxt{to{transform:translateY(105vh);opacity:.2}}
 .fxyz{position:absolute;color:#ffd85a;font:700 22px Georgia,serif;text-shadow:0 2px 6px #000;animation:fxz 1.1s ease-out forwards}@keyframes fxz{to{transform:translateY(-60px);opacity:0}}`;document.head.appendChild(st);}
})();

