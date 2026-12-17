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
