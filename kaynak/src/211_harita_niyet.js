/* ================= ADIM 211: HARİTA — GİTMEDEN NİYET SEÇ + BANNERLORD TABELALARI =================
   1) Haritada bir şehre dokununca, yola çıkmadan önce "Varınca ne yapacaksın?" seçilir (Pazar, Han, Lord, Arena,
      Arka sokak, Banka, Demirci, sırrın izi, turnuva). Şehre varınca o yer kendiliğinden açılır.
   2) Şehir adları Bannerlord'daki gibi tabela: koyu levha, sol başta sahibinin sancak rengi, büyük şehirler daha büyük.
   Durum: S.niyet211 = {c:şehir, p:panel} */
(function(){
if(typeof window==='undefined'||window.__hn211)return;window.__hn211=1;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const NIYET=[['','🚶','Sadece git'],['pazar','⚖','Pazar'],['han','🏚','Han'],['lord','🏛','Lord'],['arena','🏟','Arena'],['arka','🕶','Arka sokak'],['banka','🏦','Sarraf'],['demirci','⚒','Demirci']];
const NAD={pazar:'Pazara gir',han:'Hana gir',lord:'Lordun huzuruna çık',arena:'Arenaya git',arka:'Arka sokağa dal',banka:'Sarrafa uğra',demirci:'Demirciye git',m_ibadet:'İbadethaneye git',tuccar:'Tüccara uğra',kapi:'Şehre var'};
function sirIzi(c){try{const L=[];const F=window.__sir210f;if(!F)return L;F.SIRLAR.forEach(s=>{const st=F.ST()[s.id];if(st&&!st.bitti&&st.a>=0&&st.c===c){const A=s.adim[st.a];if(A)L.push([A.p,s.ik,s.ad]);}});return L;}catch(e){return [];}}
function turnuvaVar(c){try{return (turnuvalar()||[]).some(t=>t.c===c&&S.gun<=t.bit&&S.gun+40>=t.bas);}catch(e){return false;}}
function niyetHTML(c){const N=S.niyet211&&S.niyet211.c===c?S.niyet211.p:'';const iz=sirIzi(c);
 const L=NIYET.slice();if(turnuvaVar(c))L.splice(5,0,['arena','🏆','Turnuva']);
 const ch=L.filter((x,i)=>!(x[2]==='Arena'&&turnuvaVar(c))).map(([p,i,ad])=>`<button class="hn211c${N===p?' on':''}" data-hn="${p}">${i} ${ad}</button>`).join('')
  +iz.map(([p,i,ad])=>`<button class="hn211c iz${N===p?' on':''}" data-hn="${p}">${i} ${esc(ad)}</button>`).join('');
 return `<div class="hn211"><div class="hn211t">Varınca ne yapacaksın?</div><div class="hn211g">${ch}</div></div>`;}
function sahipAd(c){try{const k=sahipOf(c);if(k==='oyuncu')return (S.krallik&&S.krallik.ad)||'Senin';return (typeof KUL_AD!=='undefined'&&KUL_AD[k])||k;}catch(e){return '';}}
function sahipK(c){try{return sahipOf(c);}catch(e){return '';}}
function renk(c){try{const k=sahipOf(c);if(k==='oyuncu')return '#e8c25a';return KUL_RENK[k]||'#9a8a6a';}catch(e){return '#9a8a6a';}}
const NS='http://www.w3.org/2000/svg';
function tabelaDOM(root){if(!root)return;root.querySelectorAll('text.lbl[data-c]:not(.tb)').forEach(t=>{try{const c=t.dataset.c;if(!CITIES[c])return;
 const f=parseFloat(t.style.fontSize)||2;let b=1;try{b=CITY_EK[c].b||1;}catch(e){}const fs=f*(b>=4?1.12:b>=3?1.04:.96);const x=+t.getAttribute('x'),y=+t.getAttribute('y'),ad=t.textContent;
 t.style.fontSize=fs.toFixed(2)+'px';t.style.textAnchor='middle';t.setAttribute('text-anchor','middle');t.classList.add('tb');let tw=0;try{tw=t.getComputedTextLength();}catch(e){}if(!(tw>0))tw=ad.length*fs*.6;const w=tw+fs*1.7,hh=fs*1.36,x0=x-w/2,y0=y-fs*1.02;const r=renk(c);
 const g=document.createElementNS(NS,'g');g.setAttribute('class','tb211');g.dataset.c=c;
 const re=document.createElementNS(NS,'rect');[['x',x0],['y',y0],['width',w],['height',hh],['rx',fs*.28]].forEach(([k,v])=>re.setAttribute(k,v.toFixed(2)));re.setAttribute('fill','rgba(16,11,6,.82)');re.setAttribute('stroke',r);re.setAttribute('stroke-width',(fs*.08).toFixed(2));
 const pa=document.createElementNS(NS,'path');pa.setAttribute('d',`M${(x0+fs*.12).toFixed(2)} ${(y0+hh*.12).toFixed(2)} h${(fs*.72).toFixed(2)} v${(hh*.58).toFixed(2)} l${(-fs*.36).toFixed(2)} ${(hh*.3).toFixed(2)} l${(-fs*.36).toFixed(2)} ${(-hh*.3).toFixed(2)} z`);pa.setAttribute('fill',r);pa.setAttribute('stroke','#1a120a');pa.setAttribute('stroke-width',(fs*.06).toFixed(2));
 if(b>=3){const d=document.createElementNS(NS,'g');d.setAttribute('class','dm211');const sx=x+fs*.9,sy=y-fs*2.9;
  d.innerHTML=[0,1.4].map(gc=>`<circle cx="${sx.toFixed(2)}" cy="${sy.toFixed(2)}" r="${(fs*.28).toFixed(2)}" fill="#d8d2c4" opacity="0"><animate attributeName="cy" from="${sy.toFixed(2)}" to="${(sy-fs*2.2).toFixed(2)}" dur="2.8s" begin="${gc}s" repeatCount="indefinite"/><animate attributeName="r" from="${(fs*.22).toFixed(2)}" to="${(fs*.7).toFixed(2)}" dur="2.8s" begin="${gc}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.55;0" dur="2.8s" begin="${gc}s" repeatCount="indefinite"/></circle>`).join('');t.parentNode.insertBefore(d,t);}
 const kt=document.createElementNS(NS,'text');kt.setAttribute('class','tbk');kt.setAttribute('x',x.toFixed(2));kt.setAttribute('y',(y0+hh+fs*.78).toFixed(2));kt.setAttribute('text-anchor','middle');kt.style.fontSize=(fs*.74).toFixed(2)+'px';kt.setAttribute('fill',r);kt.textContent=sahipAd(c);
 g.dataset.k=sahipK(c);t.parentNode.appendChild(g);g.appendChild(re);g.appendChild(pa);g.appendChild(t);g.appendChild(kt);t.classList.add('tb');t.style.fontSize=fs.toFixed(2)+'px';t.setAttribute('x',(x0+fs*1.2+tw/2).toFixed(2));}catch(e){}});}
function renkTazele(root){if(!root)return;root.querySelectorAll('g.tb211').forEach(g=>{const c=g.dataset.c,k=sahipK(c);if(g.dataset.k===k)return;g.dataset.k=k;const r=renk(c);
 const re=g.querySelector('rect'),pa=g.querySelector('path'),kt=g.querySelector('.tbk');if(re)re.setAttribute('stroke',r);if(pa)pa.setAttribute('fill',r);if(kt){kt.setAttribute('fill',r);kt.textContent=sahipAd(c);}});}
function tabelaUygula(){try{const C=window.__harC;const ap=document.querySelector('.harkap svg');if(ap){tabelaDOM(ap);renkTazele(ap);}}catch(e){}}
/* ---------- tıklama ---------- */
if(typeof document!=='undefined'&&document.body)document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-hn]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 const p=b.dataset.hn,c=S.hedef;if(!c)return;S.niyet211=p?{c,p}:null;try{kaydet();}catch(e){}render();},true);
/* yolaCik düğmesine niyeti yaz */
function etiket(){try{const c=S.hedef,b=document.querySelector('.harsheet [data-a="yolaCik"]');if(!b||!c||!CITIES[c]||c===S.sehir)return;
 if(!document.querySelector('.harsheet .hn211'))b.insertAdjacentHTML('beforebegin',niyetHTML(c));
 const N=S.niyet211;if(!N||N.c!==c||b.querySelector('.hn211y'))return;
 b.insertAdjacentHTML('beforeend',`<span class="hn211y">→ ${NAD[N.p]||N.p}</span>`);}catch(e){}}
/* ---------- varış: niyeti aç ---------- */
const mesgul=()=>!!(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.son||S.olay161||S.esir207||S.yerOlay||S.kusatma||S.esirSecim||S.tanis||S.hanciKonus||S.dugun);
function varis(){const N=S.niyet211;if(!N)return false;if(S.aktif&&S.aktif.tur==='yol'){if(S.hedef&&S.hedef!==N.c&&!S.aktif.to)S.niyet211=null;return false;}
 if(S.mod==='sehir'&&S.sehir===N.c){if(S.son&&typeof S.son.metin==='string'&&/vardın|döndün/.test(S.son.metin)&&S.son.metin.length<160)S.son=null;if(mesgul())return false;S.niyet211=null;
  if(N.p==='kapi'){return false;}
  const var_=document.querySelector(`#app [data-b="${N.p}"]`)||N.p==='lord'||N.p==='han'||N.p==='pazar';
  if(var_){S.panel=N.p;UI.sekme='harita';try{toast(`📍 ${CA(N.c)}: ${NAD[N.p]||N.p}`);}catch(e){}return true;}return false;}
 if(S.mod==='sehir'&&S.sehir!==N.c&&!(S.aktif)){/* başka yere gidilmiş */}
 return false;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(varis()){return _r.apply(this,arguments);}etiket();tabelaUygula();}catch(e){if(window.console)console.error('hn211',e);}return x;};
window.__hn211f={niyetHTML,tabelaDOM,varis};
if(typeof document==='undefined'||!document.head)return;
const st=document.createElement('style');st.textContent=`
.hn211{margin:2px 0 8px}.hn211t{font-size:12.5px;opacity:.8;margin:0 2px 5px;letter-spacing:.04em}
.hn211g{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.hn211g::-webkit-scrollbar{display:none}
.hn211c{flex:0 0 auto;min-height:36px;padding:4px 11px;border-radius:18px;border:1px solid rgba(224,179,84,.45);background:rgba(255,255,255,.05);color:#f3e2b8;font:inherit;font-size:13.5px;font-weight:700;white-space:nowrap}
.hn211c.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006;border-color:#f0d37a}
.hn211c.iz{border-color:#7ab4ec}
.hn211y{display:block;font-size:12.5px;font-weight:800;color:#f0d37a;margin-top:2px}
.harkap text.lbl.tb{fill:#f6e7c4!important;stroke:none!important;paint-order:normal;font-weight:700;letter-spacing:.02em}
.harkap text.tbk{font-weight:800;letter-spacing:.06em;paint-order:stroke;stroke:#140c05;stroke-width:.6px;text-transform:uppercase;pointer-events:none}.harkap .tb211 rect,.harkap .tb211 path,.harkap .dm211{pointer-events:none}`;document.head.appendChild(st);
})();
