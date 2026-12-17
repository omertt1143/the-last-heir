/* ================= ADIM 200: SADE ŞEHİR — 6 BÜYÜK KAPI =================
   Kullanıcı isteği (sadeleştirme 1. madde): şehre girince semt → yapı → panel diye 3 dokunuş yerine
   doğrudan 6 büyük, resimli düğme: Pazar · Han · Arena · Lord · Arka sokak · Diğer.
   "Diğer" eski semt görünümünü açar (tüccar, demirci, atölye, sarraf, mülk, mekânlar…); oradan "‹ Şehir" geri getirir.
   Şehirde olmayan yapı gösterilmez, yerine sıradaki gelir. */
(function(){
if(typeof document==='undefined'||!document.body||window.__ss200)return;window.__ss200=1;
const ANA=[['pazar','⚖','Pazar','al, sat','kart/mekan/pazar.jpg'],['han','🏚','Han','kal, sohbet, yoldaş','kart/mekan/han.jpg'],['arena','🏟','Arena','dövüş, asker, turnuva','kart/arka/arena.jpg'],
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
 const h=`<div class="sh200">${L.map(([k,i,ad,alt,img])=>`<button class="sh200b" data-b="${k}" style="background-image:linear-gradient(180deg,rgba(10,6,3,.05) 25%,rgba(10,6,3,.88)),url(${img})"><i>${i}</i><b>${ad}</b><small>${alt}</small></button>`).join('')}
</div>${(()=>{const K=[...w.querySelectorAll('.sehirtiles [data-b],.sehirtiles [data-a="dunyayaCik"]')].filter(e=>!L.some(z=>z[0]===e.dataset.b));const hb=K.find(e=>e.dataset.a==='dunyayaCik');
  return `<div class="sh200k">${hb?'':'<button data-a="dunyayaCik"><i>🗺</i><span>Harita</span></button>'}${K.map(e=>{const ik=(e.querySelector('i,.ik,span')||{}).textContent||'';const ad=(e.querySelector('b,strong')||{}).textContent||e.dataset.b;return `<button ${e.dataset.b?`data-b="${e.dataset.b}"`:`data-a="${e.dataset.a}"`}><i>${ik.trim().slice(0,2)}</i><span>${ad.trim().replace(/[<>&"]/g,'')}</span></button>`;}).join('')}</div>`;})()}`;
 sm.style.display='none';sm.insertAdjacentHTML('beforebegin',h);
 const sv=w.querySelector(':scope > svg');if(sv){sv.setAttribute('preserveAspectRatio','xMidYMid slice');sv.classList.add('sh200sv');}}catch(e){}
 try{document.body.classList.toggle('sh200on',!!document.querySelector('#app .win .sh200'));}catch(e){}}
try{const _r=render;render=function(){const r=_r.apply(this,arguments);uygula();return r;};}catch(e){}
document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sh200]');if(b){ev.preventDefault();ev.stopImmediatePropagation();
  if(b.dataset.sh200==='diger'){UI.sh200d=true;UI.semt=null;}else{UI.sh200d=false;UI.semt=null;}try{render();}catch(e){}return;}
 /* "‹ Şehir" semt listesinden: Diğer görünümüne döner; oradaki "‹ Şehir" de 6 kapıya */
 const g=ev.target&&ev.target.closest&&ev.target.closest('[data-ks="geri"]');if(g&&!UI.semt){UI.sh200d=false;}},true);
const st=document.createElement('style');st.textContent=`
.sh200{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0 4px}
.sh200b{position:relative;height:clamp(78px,11vh,104px);border-radius:14px;border:1.5px solid rgba(224,179,84,.75);background-size:cover;background-position:center;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:8px 10px;text-align:left;color:#f6e7c4;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.4),0 3px 8px rgba(0,0,0,.4)}
.sh200b i{position:absolute;top:7px;left:8px;font-style:normal;font-size:19px;width:32px;height:32px;border-radius:50%;background:rgba(20,12,6,.75);border:1px solid rgba(224,179,84,.7);display:flex;align-items:center;justify-content:center}
.sh200b b{font-size:17px;line-height:1.1;text-shadow:0 2px 4px #000}.sh200b small{font-size:11px;opacity:.85;text-shadow:0 1px 3px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.sh200b:active{transform:scale(.98)}
body.sh200on #app .win>svg.sh200sv{height:118px!important;width:100%}
.ks-semt .sh200g{grid-column:1/-1!important;min-height:38px!important;height:38px!important;padding:4px 12px!important;justify-content:flex-start!important;width:auto!important}
.sh200:has(+.sh200k){grid-template-columns:repeat(3,1fr);gap:6px}.sh200:has(+.sh200k) .sh200b{height:clamp(66px,10vh,96px);padding:6px 7px}.sh200:has(+.sh200k) .sh200b b{font-size:15px}.sh200:has(+.sh200k) .sh200b small{font-size:10px}body.sh200on #app .win:has(.sh200k)>svg.sh200sv{height:clamp(84px,13vh,118px)!important}.sh200:has(+.sh200k) .sh200b i{width:25px;height:25px;font-size:14px;top:5px;left:6px}.sh200k{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:2px 0 6px}.sh200k button{display:flex;align-items:center;gap:6px;min-height:34px;padding:2px 8px;border-radius:10px;border:1px solid rgba(224,179,84,.45);background:linear-gradient(160deg,#3a2614,#1c120a);color:#f6e7c4;font:inherit;font-size:13px;font-weight:700;text-align:left;overflow:hidden}.sh200k i{font-style:normal;font-size:16px}.sh200k span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;document.head.appendChild(st);
window.__ss200={uygula};
})();
