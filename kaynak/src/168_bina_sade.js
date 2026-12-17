/* ================= ADIM 168: BİNA EKRANLARI SADE — kısa yazı, katlanır bölümler, küçük sahne =================
   Bannerlord şehir menüsü mantığı: sahne + 2 satır tanıtım + başlıklı bölümler (biri açık, diğerleri kapalı). Sistem silinmez. */
(function(){
if(typeof window==='undefined'||window.__bs168||typeof render!=='function')return;window.__bs168=1;
const CSS=`
.win.bs-on .asahne{height:132px!important;min-height:0!important}
.bs-kis{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;position:relative;cursor:pointer}
.bs-kis::after{content:'devamı';position:absolute;right:0;bottom:0;padding-left:26px;font-size:12px;color:#e8c25a;background:linear-gradient(90deg,rgba(28,18,10,0),#21170e 40%)}
.bs-kis.acik{display:block;-webkit-line-clamp:unset}
.bs-kis.acik::after{content:none}
.win.bs-on>.sec.bs-kat>*:not(h4){display:none!important}
.win.bs-on>.sec>h4.bs-h{cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0;padding:9px 12px;border-radius:10px;background:linear-gradient(180deg,#3a2218,#22140c);border:1px solid #8a6a2c;color:#f3e2b8}
.win.bs-on>.sec>h4.bs-h::after{content:'▾';color:#e8c25a;font-size:13px;transition:transform .2s}
.win.bs-on>.sec.bs-kat>h4.bs-h::after{transform:rotate(-90deg)}
.win.bs-on>.sec:not(.bs-kat)>h4.bs-h{margin-bottom:8px;border-color:#c99a3c}
.win.bs-on>.sec.bs-kat{padding-top:3px;padding-bottom:3px}
#app .hedefserit{position:relative!important;z-index:35}
`;
if(document.head){const st=document.createElement('style');st.id='bs168';st.textContent=CSS;document.head.appendChild(st);}
const HARIC='.diyalog,.balon,.dbal,.sohbet,.konusma,.ikna,.bubble,button,label,.chip,.mlist,.hkart,.ozan,.siir,blockquote';
function duzenle(){
 try{if(!S||S.ekran!=='oyun'||S.mod!=='sehir'||!S.panel||S.panel==='pazar'||S.konusma||S.sohbet||S.huzur||S.aktif)return;}catch(e){return;}
 const w=document.querySelector('#app .win');if(!w||!w.classList||!w.querySelector||w.classList.contains('bs-on'))return;
 if(!w.querySelector('.asahne'))return; /* yalnız sahneli bina ekranları */
 w.classList.add('bs-on');
 /* uzun yazılar: 2 satır, dokununca açılır */
 w.querySelectorAll('p').forEach(p=>{if(p.closest(HARIC))return;const t=(p.textContent||'').trim();if(t.length>95&&!p.querySelector('button,input,select'))p.classList.add('bs-kis');});
 /* başlıklı bölümler katlanır: ekrana sığmıyorsa biri açık kalır */
 const sec=[...w.children].filter(e=>e.classList.contains('sec')&&e.firstElementChild&&e.firstElementChild.tagName==='H4');
 if(sec.length<2)return;
 const app=document.getElementById('app');const tasar=app&&app.scrollHeight>app.clientHeight+8;
 if(!tasar)return;
 UI.bsAcik=UI.bsAcik||{};const key=S.panel+'|'+(UI.arenaSek||UI.arkaSek||UI.tucSek||UI.hanSek||'');
 let acik=UI.bsAcik[key];if(acik==null||acik>=sec.length)acik=0;
 sec.forEach((s,i)=>{const h=s.firstElementChild;h.classList.add('bs-h');h.dataset.bs=String(i);if(i!==acik)s.classList.add('bs-kat');});
 UI.bsKey=key;}
function haritaHedef(){try{if(!S||S.ekran!=='oyun'||S.mod!=='dunya'||S.aktif)return;const app=document.getElementById('app');if(!app||app.querySelector('.hedefserit'))return;
 if(typeof hedefSeritHTML!=='function')return;const h=hedefSeritHTML();if(!h)return;const tb=app.querySelector('#topbar');if(!tb)return;tb.insertAdjacentHTML('beforeend',h.replace('class="hedefserit"','class="hedefserit bs-hh"'));}catch(e){}}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{duzenle();haritaHedef();}catch(e){if(window.console)console.error('bs168',e);}return r;};
if(document.body)document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;
 const h=t.closest('h4.bs-h');
 if(h){ev.stopImmediatePropagation();ev.preventDefault();const i=+h.dataset.bs;UI.bsAcik=UI.bsAcik||{};UI.bsAcik[UI.bsKey]=i;
  const w=h.closest('.win');[...w.children].filter(e=>e.classList.contains('sec')&&e.querySelector(':scope>h4.bs-h')).forEach(s=>{s.classList.toggle('bs-kat',s.querySelector(':scope>h4.bs-h')!==h);});
  try{h.scrollIntoView({block:'nearest'});}catch(e){}return;}
 const p=t.closest('p.bs-kis');if(p&&!t.closest('button,a,[data-a],[data-b]')){p.classList.toggle('acik');}},true);
})();
