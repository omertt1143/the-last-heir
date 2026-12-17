/* ================= ADIM 201: SADE ARKA SOKAK — 3 KAPI =================
   Kullanıcı isteği (sadeleştirme 2. madde): tek ekranda 7 sekme + Namlılar + Gizli işler + Tayfa yerine 3 büyük kapı:
     🥊 Dövüş           → yasak dövüş turnuvası + Namlılar
     🕶 Gizli işler     → işler (yankesicilik, ev, kaçakçılık…) + kaçak mal, atölye, kara borsa
     👥 Tayfa ve çete   → tayfa + çete ve tefeci, sokak isyanı, kiralık ocağı
   Hiçbir şey silinmedi; eski ekranın parçaları kapıya göre gösterilir. "‹ Arka sokak" ana kapılara döner. */
(function(){
if(typeof document==='undefined'||!document.body||window.__as201)return;window.__as201=1;
const KAPI={dovus:{ik:'🥊',ad:'Dövüş',alt:'yasak dövüş, Namlılar',img:'kart/cep/cukur.jpg',sek:['dovus']},
 is:{ik:'🕶',ad:'Gizli işler',alt:'kese, soygun, kaçak mal, kara borsa',img:'kart/cep/el_kes.jpg',sek:['mal','atolye','kbors']},
 cete:{ik:'👥',ad:'Tayfa ve çete',alt:'adamların, çeteler, isyan, kiralık ocak',img:'kart/arka/sokak.jpg',sek:['cete','isyan','ocak']}};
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
  const h=`<div class="ak201">${Object.entries(KAPI).map(([id,K])=>`<button class="ak201b" data-ak201="${id}" style="background-image:linear-gradient(90deg,rgba(10,6,3,.92) 30%,rgba(10,6,3,.25)),url(${K.img})"><i>${K.ik}</i><span><b>${K.ad}</b><small>${K.alt}</small></span><em>›</em></button>`).join('')}</div>`;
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
  if(k==='is'){goster(bant,false);const isb=`<button class="ak201b ak201is" data-gi="hub" style="background-image:linear-gradient(90deg,rgba(10,6,3,.92) 35%,rgba(10,6,3,.3)),url(kart/cep/carsi_dogu.jpg)"><i>🃏</i><span><b>İşler</b><small>yankesicilik, ev soygunu, kaçakçılık, sahte evrak, barbut, şantaj</small></span><em>›</em></button>`;seg.insertAdjacentHTML('beforebegin','<div class="ak201">'+isb+'</div>');}
  const g=`<button class="ak201g" data-ak201="">‹ Arka sokak <span>${K.ik} ${K.ad}</span></button>`;
  const sah=w.querySelector('.asahne');(sah||w.querySelector('h3')).insertAdjacentHTML('afterend',g);}
}catch(e){}}
try{const _r=render;render=function(){const r=_r.apply(this,arguments);uygula();return r;};}catch(e){}
document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-ak201]');if(!b)return;ev.preventDefault();ev.stopImmediatePropagation();
 UI.ak201=b.dataset.ak201||null;try{render();}catch(e){}},true);
/* arka sokaktan çıkınca bir dahaki girişte ana kapılar */
try{const _r2=render;let son=null;render=function(){try{if(son==='arka'&&S.panel!=='arka')UI.ak201=null;son=S.panel;}catch(e){}return _r2.apply(this,arguments);};}catch(e){}
const st=document.createElement('style');st.textContent=`
html body #app .win .ak201yok.ak201yok,html body.panelkomp #app .win .ak201yok.ak201yok,html body.sehirkomp #app .win .ak201yok.ak201yok,html body.pgz #app .win .ak201yok.ak201yok,html body #app .win .seg.segtile.ak201yok.ak201yok{display:none!important}
.ak201{display:flex;flex-direction:column;gap:9px;margin:8px 0}
.ak201b.ak201is{display:flex;margin:6px 0 8px;min-height:78px}
.ak201b{position:relative;display:flex;align-items:center;gap:12px;min-height:clamp(86px,12vh,108px);border-radius:14px;border:1.5px solid rgba(224,179,84,.75);background-size:cover;background-position:center right;padding:10px 14px;text-align:left;color:#f6e7c4;box-shadow:0 3px 10px rgba(0,0,0,.45)}
.ak201b i{font-style:normal;font-size:24px;width:46px;height:46px;flex:none;border-radius:50%;background:rgba(20,12,6,.8);border:1.5px solid rgba(224,179,84,.8);display:flex;align-items:center;justify-content:center}
.ak201b span{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}.ak201b b{font-size:19px;text-shadow:0 2px 4px #000}.ak201b small{font-size:12px;opacity:.85;text-shadow:0 1px 3px #000}
.ak201b em{font-style:normal;font-size:28px;color:#e8c25a;text-shadow:0 2px 4px #000}
.ak201b:active{transform:scale(.985)}
.ak201g{display:flex;align-items:center;gap:8px;width:100%;margin:4px 0 6px;min-height:40px;padding:6px 12px;border-radius:11px;border:1px solid rgba(224,179,84,.6);background:rgba(0,0,0,.3);color:#f3dfa6;font-size:14px}
.ak201g span{margin-left:auto;opacity:.85;font-size:13px}`;document.head.appendChild(st);
window.__as201={uygula,KAPI};
})();
