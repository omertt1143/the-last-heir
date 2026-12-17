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