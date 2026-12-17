/* ================= ADIM 169: YAŞAYAN HARİTA — gezen kervanlar, lord orduları, yolu kesen çeteler (Bannerlord usulü) =================
   Haritada görünen her şey gerçek: kervanlar ve ordular yollarda her gün ilerler; haritadaki bir çete yolunun üstündeyse seni durdurur,
   sen güçlüysen kaçar. Kervana ya da orduya dokununca bilgi kartı açılır; yakındaysan konuşabilirsin. */
(function(){
if(typeof window==='undefined'||window.__yh169||typeof dunyaHTML!=='function')return;window.__yh169=1;
const f2=n=>(+n).toFixed(2);
/* kendi zar akışı: oyunun rastgele sırasını bozmaz */
let _sd=1234567;const R=()=>{_sd=(_sd+0x6D2B79F5)>>>0;let t=_sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const kom=c=>ROADS.filter(r=>r.includes(c)&&!(typeof DENIZ_YOL!=='undefined'&&DENIZ_YOL.includes(yolAnahtar(r[0],r[1])))).map(r=>r[0]===c?r[1]:r[0]);
const sah=c=>{try{return sahipOf(c);}catch(e){return SEHIR_KULTUR(c);}};
const gun2=(a,b)=>{try{return Math.max(2,gunSayisi(a,b));}catch(e){return 4;}};
const YUK=['ipek','baharat','tuz','kumaş','şarap','kürk','demir','zeytinyağı','halı','buğday','kereste','bakır'];
const N=()=>{S.npc169=S.npc169||{kv:[],or:[],say:0,gor:{}};const D=S.npc169;D.kv=D.kv||[];D.or=D.or||[];D.gor=D.gor||{};return D;};
function yeniKv(){const L=Object.keys(CITIES).filter(c=>kom(c).length);for(let i=0;i<20;i++){const a=L[Math.floor(R()*L.length)],K=kom(a);if(!K.length)continue;const b=K[Math.floor(R()*K.length)];
  const D=N();return {id:'kv'+(++D.say),from:a,to:b,t:R()*0.8,gun:gun2(a,b),kul:sah(a),sayi:8+Math.floor(R()*20),yuk:YUK[Math.floor(R()*YUK.length)]};}return null;}
function yeniOrdu(k){const L=Object.keys(CITIES).filter(c=>sah(c)===k&&kom(c).length);if(!L.length)return null;const a=L[Math.floor(R()*L.length)],K=kom(a);const ic=K.filter(c=>sah(c)===k),b=(ic.length?ic:K)[Math.floor(R()*(ic.length?ic:K).length)];
 const D=N();let lord='';try{lord=(CITY_EK[a]||{}).lord||'';}catch(e){}const buyuk=['osm','mos','alm','saf','leh'].includes(k);
 return {id:'or'+(++D.say),from:a,to:b,t:R()*0.8,gun:gun2(a,b),kul:k,ev:a,lord,sayi:(buyuk?160:90)+Math.floor(R()*(buyuk?240:120))};}
function kur(){const D=N();if(D.kur)return;D.kur=1;for(let i=0;i<12;i++){const k=yeniKv();if(k)D.kv.push(k);}
 Object.keys(KUL_AD).forEach(k=>{const n=['osm','mos','alm','saf','leh'].includes(k)?2:1;for(let i=0;i<n;i++){const o=yeniOrdu(k);if(o)D.or.push(o);}});}
const xy=p=>{const A=CITIES[p.from],B=CITIES[p.to];if(!A||!B)return {x:0,y:0};return {x:A.x+(B.x-A.x)*p.t,y:A.y+(B.y-A.y)*p.t};};
function ilerle(p,ordu){p.t+=1/p.gun;if(p.t<1)return;const a=p.to;let K=kom(a);if(ordu){const ic=K.filter(c=>sah(c)===p.kul);if(ic.length&&R()<0.8)K=ic;}
 K=K.filter(c=>c!==p.from).length?K.filter(c=>c!==p.from):K;const b=K[Math.floor(R()*K.length)]||p.from;p.from=a;p.to=b;p.t=0;p.gun=gun2(a,b);if(!ordu){p.kul=sah(a);p.yuk=YUK[Math.floor(R()*YUK.length)];}}
function gunluk(){if(!S||S.ekran!=='oyun')return;kur();const D=N();D.kv.forEach(p=>ilerle(p,false));D.or.forEach(p=>ilerle(p,true));kaydir();}
/* görünen simgeleri yerinde kaydır (yeniden çizmeden): yolculuk sırasında da hareket eder */
function kaydir(){try{if(!document.querySelector)return;const D=N();[...D.kv,...D.or].forEach(p=>{const e=document.getElementById('np_'+p.id);if(!e)return;const P=xy(p);e.setAttribute('transform',`translate(${f2(P.x)} ${f2(P.y)}) scale(${p.id.startsWith('or')?1.5:1.35})`);});}catch(e){}}
/* simgeler */
const kvSim=p=>{const r=KUL_RENK[p.kul]||'#c9a24a';return `<rect x="-2.1" y="-.9" width="3.2" height="1.6" rx=".5" fill="#6a4a26" stroke="#1a0e04" stroke-width=".18"/><circle cx="-1.4" cy=".9" r=".45" fill="#2a1a10"/><circle cx=".4" cy=".9" r=".45" fill="#2a1a10"/><path d="M1.2 .2 Q2 -.4 2.3 -1.1" stroke="#3a2a18" stroke-width=".35" fill="none"/><circle cx="2.4" cy="-1.3" r=".45" fill="#8a6a3a"/><path d="M-.5 -.9 V-2.9" stroke="#2a1a0e" stroke-width=".16"/><path d="M-.5 -2.9 h1.4 l-.4 .45 l.4 .45 h-1.4z" fill="${r}"/>`;};
const orSim=p=>{const r=KUL_RENK[p.kul]||'#c0281e';return `<ellipse cx="0" cy="1.3" rx="3" ry=".7" fill="#1a0e04" opacity=".35"/>${[-1.6,-.5,.6,1.7].map((dx,i)=>`<rect x="${dx-.35}" y="${-.2+(i%2)*.25}" width=".7" height="1.3" rx=".25" fill="#2a1a10"/><circle cx="${dx}" cy="${-.6+(i%2)*.25}" r=".33" fill="#c8a080"/>`).join('')}<path d="M-2.4 1 V-3.6" stroke="#2a1a0e" stroke-width=".2"/><path d="M-2.4 -3.6 h2.6 v1.7 h-2.6z" fill="${r}" stroke="#f2d48a" stroke-width=".14"/>`;};
function katman(lv){kur();const D=N();let s='<g class="np169">';
 D.kv.forEach(p=>{const P=xy(p);s+=`<g id="np_${p.id}" data-np="${p.id}" transform="translate(${f2(P.x)} ${f2(P.y)}) scale(1.35)" style="cursor:pointer">${kvSim(p)}<circle r="3.4" fill="transparent"/></g>`;});
 D.or.forEach(p=>{const P=xy(p);s+=`<g id="np_${p.id}" data-np="${p.id}" transform="translate(${f2(P.x)} ${f2(P.y)}) scale(1.5)" style="cursor:pointer">${orSim(p)}<circle r="3.6" fill="transparent"/></g>`;});
 if(lv<2&&typeof ceteSimge==='function')(S.ceteler||[]).filter(C=>!C.olu).forEach(C=>{s+=`<g data-y="${C.id}" style="cursor:pointer">${ceteSimge({x:C.x,y:C.y,sayi:C.sayi})}</g>`;});
 return s+'</g>';}
/* eski süs orduları (şehir çevresinde dönen) yerine gerçekten yürüyen ordular var */
if(typeof ordularSVG==='function'){ordularSVG=function(){return '';};}
const _dh=dunyaHTML;dunyaHTML=function(){let h=_dh.apply(this,arguments);try{const m=h.match(/harkap lv(\d)/);const lv=m?+m[1]:1;if(h.indexOf('<!--S1-->')>=0)h=h.replace('<!--S1-->',katman(lv)+'<!--S1-->');}catch(e){if(window.console)console.error('yh169',e);}return h;};
if(typeof gunIsle==='function'){const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{gunluk();}catch(e){}return r;};}
/* yolculukta: haritadaki çete yolunun üstündeyse seni durdurur; sen çok güçlüysen kaçar */
let kacmaUyari=0;
if(typeof adim==='function'){const _a=adim;adim=function(){try{const a=S&&S.aktif;if(a&&a.tur==='yol'&&!a.durdu&&!a.deniz&&!S.enc&&typeof yolXY==='function'){const P=yolXY(a);a.cg=a.cg||{};
  const ord=(typeof orduSay==='function'?orduSay():0);
  const C=(S.ceteler||[]).find(C=>!C.olu&&!a.cg[C.id]&&a.yer!==C.id&&Math.hypot(C.x-P.x,C.y-P.y)<3.2);
  if(C){a.cg[C.id]=1;
   if(ord>=10&&C.sayi<ord*0.45){if(Date.now()-kacmaUyari>4000){kacmaUyari=Date.now();try{toast(`🏴 ${C.ad} çetesi ordunu görünce dağlara kaçtı.`);}catch(e){}}}
   else{S.enc={tip:'haydut',ad:C.ad,sayi:C.sayi,metin:`Haritada gördüğün ${C.ad} çetesi yolunu kesti; ${C.sayi} adam etrafını sardı. "Kesene bakalım yolcu!"`};S.encCete=C.id;try{izKazan();}catch(e){}
    a.durdu=true;clearInterval(TICK);UI.sekme='harita';kaydet();render();return;}}}}catch(e){}
 return _a.apply(this,arguments);};}
/* çete savaşı kazanılınca haritadan silinir */
const _r=render;render=function(){try{if(S&&S.encCete){if(S.savas&&S.savas.sonuc==='zafer'){if(typeof ceteSil==='function')ceteSil(S.encCete);S.encCete=null;}else if(!S.enc&&!S.savas&&!S.esirSecim&&!S.ikna)S.encCete=null;}}catch(e){}return _r.apply(this,arguments);};
/* bilgi kartı */
const CSS=`#np169k{position:fixed;inset:0;z-index:9500;display:flex;align-items:flex-end;justify-content:center;background:rgba(6,4,2,.45);padding:0 10px calc(78px + env(safe-area-inset-bottom,0px))}
#np169k .k{width:100%;max-width:400px;background:linear-gradient(180deg,#3a2418,#1c110a);border:1.5px solid #c99a3c;border-radius:16px;padding:12px 14px;color:#f3e6c6;box-shadow:0 -6px 22px rgba(0,0,0,.6)}
#np169k h4{margin:0 0 2px;font-family:'Cinzel',Georgia,serif;color:#f6dc9a;font-size:16px}
#np169k .a{font-size:13px;color:#d8c49a;margin:0 0 8px;line-height:1.35}
#np169k .b{display:flex;flex-direction:column;gap:7px}
#np169k .b button{padding:10px;border-radius:10px;border:1px solid #9a7432;background:linear-gradient(180deg,#6e121c,#3e080e);color:#f8e9c4;font:inherit;font-size:14.5px}
#np169k .b button.k2{background:rgba(0,0,0,.3)}`;
if(document.head){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);}
const ben=()=>{const a=S.aktif;if(a&&a.tur==='yol'&&typeof yolXY==='function')return yolXY(a);return CITIES[S.sehir]||{x:0,y:0};};
const yakinSehirAd=P=>{let en=null,d=1e9;Object.keys(CITIES).forEach(c=>{const q=CITIES[c],e=Math.hypot(q.x-P.x,q.y-P.y);if(e<d){d=e;en=c;}});return en;};
function kartAc(id){const D=N();const p=D.kv.find(x=>x.id===id)||D.or.find(x=>x.id===id);if(!p)return;const ordu=id.startsWith('or');
 const P=xy(p),B=ben(),uz=Math.hypot(P.x-B.x,P.y-B.y),yakin=uz<=11&&!(S.aktif&&!S.aktif.durdu);
 const A=CITIES[p.from].ad,Bc=CITIES[p.to].ad,dev=KUL_AD[p.kul]||'';
 let bas,alt,btn='';
 if(ordu){bas=`⚔ ${p.lord?esc(p.lord)+' · ':''}${esc(dev)} ordusu`;alt=`Yaklaşık ${p.sayi} asker. ${esc(ekle(A,'den'))} ${esc(ekle(Bc,'ye'))} yürüyor.`;
  if(yakin){const son=D.gor[id];btn+=son!=null&&S.gun-son<10?`<button class="k2" data-np2="kapat">Bugünlerde zaten selamlaştınız</button>`:`<button data-np2="selam" data-id="${id}">🙇 Lorda selam ver, haber al</button>`;}
 }else{bas=`🐪 ${esc(dev)} kervanı`;alt=`${p.sayi} katır ve muhafız, yükü ${esc(p.yuk)}. ${esc(ekle(A,'den'))} ${esc(ekle(Bc,'ye'))} gidiyor.`;
  if(yakin){const son=D.gor[id];btn+=son!=null&&S.gun-son<7?`<button class="k2" data-np2="kapat">Kervancıyla bu hafta konuştun</button>`:`<button data-np2="kervan" data-id="${id}">🗣 Kervancıyla konuş, haber al</button>`;}}
 if(!yakin){const yc=yakinSehirAd(P);alt+=` Senden uzakta; en yakın şehir ${esc(CITIES[yc].ad)}.`;if(!S.aktif&&yc!==S.sehir)btn+=`<button data-np2="git" data-c="${yc}">🧭 ${esc(ekle(CITIES[yc].ad,'ye'))} doğru yol al</button>`;}
 btn+=`<button class="k2" data-np2="kapat">Kapat</button>`;
 kapat();const d=document.createElement('div');d.id='np169k';d.innerHTML=`<div class="k"><h4>${bas}</h4><p class="a">${alt}</p><div class="b">${btn}</div></div>`;document.body.appendChild(d);}
function kapat(){const e=document.getElementById('np169k');if(e)e.remove();}
function sonuc(m){S.son={metin:m,chg:[],_ks:true};kaydet();render();}
if(document.body)document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;
 const g=t.closest('[data-np]');if(g&&S&&S.mod==='dunya'){ev.stopImmediatePropagation();ev.preventDefault();kartAc(g.dataset.np);return;}
 const b=t.closest('[data-np2]');if(b){ev.stopImmediatePropagation();ev.preventDefault();const k=b.dataset.np2,D=N();
  if(k==='kapat'){kapat();if(t.id==='np169k')kapat();return;}
  if(k==='git'){kapat();S.hedef=b.dataset.c;S.hedefYer=null;kaydet();render();return;}
  if(k==='kervan'){const p=D.kv.find(x=>x.id===b.dataset.id);kapat();if(!p)return;D.gor[p.id]=S.gun;try{kazan('hitabet',3);}catch(e){}
   let hb='';try{hb=dedikoduUret();}catch(e){}sonuc(`Kervancı ${ekle(CITIES[p.to].ad,'ye')} ${p.yuk} götürdüklerini anlattı. ${hb?'Yolda duyduklarını da anlattı: '+hb:''}`);return;}
  if(k==='selam'){const p=D.or.find(x=>x.id===b.dataset.id);kapat();if(!p)return;D.gor[p.id]=S.gun;try{S.lordIliski=S.lordIliski||{};S.lordIliski[p.ev]=Math.min(100,(S.lordIliski[p.ev]||0)+2);kazan('hitabet',2);}catch(e){}
   let hb='';try{hb=dedikoduUret();}catch(e){}sonuc(`${p.lord||'Komutan'} atının üstünden başıyla selamını aldı; ilişkiniz biraz ısındı. Yanındaki sancaktar anlattı: ${hb||'yollar bu ara karışık.'}`);return;}}
 if(t.id==='np169k'){kapat();}},true);
window.__yh169={N,kur,gunluk,xy,kartAc};
})();
