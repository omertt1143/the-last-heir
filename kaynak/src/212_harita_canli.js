/* ================= ADIM 212: CANLI HARİTA =================
   1) Bannerlord gibi bildirimler: dünyada olan her şey (savaş, kuşatma, kervan, düğün, ölüm…) haritanın sol üstünde
      kısa satırlar olarak akar, birkaç saniyede söner. Dokununca Krallık › Haberler açılır.
   2) Haritada boş bir yere dokununca en yakın şehir ya da yer seçilir (her yere gidilebilir).
   3) Yolculukta alttaki süre çubuğu yok; harita tamamen açık kalır. */
(function(){
if(typeof window==='undefined'||window.__hc212)return;window.__hc212=1;
const Q=[];let NO=0;
const IK=[[/savaş|ordu|yenil|zafer|bozgun/i,'⚔'],[/kuşat|fethet|düştü|ele geçir/i,'🏰'],[/barış|ateşkes|ittifak/i,'🕊'],[/kervan|ticaret|pazar/i,'🐪'],[/evlen|düğün|doğdu/i,'💍'],[/öldü|vefat/i,'✝'],[/isyan|ayaklan/i,'🔥'],[/haydut|çete|soyul/i,'🗡'],[/turnuva|şampiyon/i,'🏆']];
const ik=m=>{for(const [r,i] of IK)if(r.test(m))return i;return '📜';};
try{const _a=akisEkle;akisEkle=function(m,t){const r=_a.apply(this,arguments);try{if(m&&typeof m==='string'){Q.push({m:m.replace(/<[^>]+>/g,''),i:ik(m),t:Date.now(),id:++NO,o:t==='oyuncu'});if(Q.length>12)Q.shift();goster();}}catch(e){}return r;};}catch(e){}
window.__hc212={Q};
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`
#hb212{position:fixed;left:8px;top:calc(var(--tbh,96px) + 64px);z-index:58;display:flex;flex-direction:column;gap:4px;max-width:min(78vw,330px);pointer-events:none}
#hb212 div{pointer-events:auto;background:linear-gradient(90deg,rgba(14,9,4,.86),rgba(14,9,4,.6));border-left:3px solid #c9a227;border-radius:0 8px 8px 0;padding:5px 9px;color:#f3e2b8;font-size:12.5px;line-height:1.3;box-shadow:0 2px 6px rgba(0,0,0,.35);animation:hb212g .35s ease-out;transition:opacity .8s,transform .8s}
#hb212 div.o{border-left-color:#7ab4ec}#hb212 div.s{opacity:0;transform:translateX(-12px)}
#hb212 i{font-style:normal;margin-right:5px}
@keyframes hb212g{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
body:not(.harTam) #hb212{display:none}body.harTam.harSec:not(.harYol) #hb212{display:none}
body.harTam.harYol .harpill,body.harTam.harYol #sure{display:none!important}
body.harTam.harYol .harsheet{display:none!important}`;document.head.appendChild(css);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function kutu(){let k=document.getElementById('hb212');if(!k){k=document.createElement('div');k.id='hb212';document.body.appendChild(k);}return k;}
function goster(){const k=kutu(),now=Date.now();
 const L=Q.filter(x=>now-x.t<7000).slice(-4);
 const var_=new Set([...k.children].map(e=>e.dataset.id));
 [...k.children].forEach(e=>{const x=Q.find(q=>String(q.id)===e.dataset.id);if(!x||now-x.t>=7000||!L.includes(x)){e.classList.add('s');setTimeout(()=>e.remove(),800);}});
 L.forEach(x=>{if(var_.has(String(x.id)))return;const d=document.createElement('div');d.dataset.id=x.id;d.className=x.o?'o':'';d.innerHTML=`<i>${x.i}</i>${esc(x.m.length>110?x.m.slice(0,108)+'…':x.m)}`;
  d.addEventListener('click',()=>{try{UI.sekme='krallik';UI.krlSek='haber';render();}catch(e){}});k.appendChild(d);});}
setInterval(()=>{try{if(Q.length)goster();}catch(e){}},1000);
/* ---------- boş yere dokun: en yakın yer ---------- */
document.addEventListener('click',ev=>{try{if(!S||S.ekran!=='oyun'||S.mod!=='dunya'||S.aktif||S.enc||S.savas)return;
 const sv=ev.target.closest&&ev.target.closest('.harkap svg');if(!sv)return;if(ev.target.closest('[data-c],[data-y],[data-a],button'))return;
 const x=ev.clientX,y=ev.clientY;let best=null,bd=1e9;
 sv.querySelectorAll('[data-c],[data-y]').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width&&!r.height)return;const cx=r.left+r.width/2,cy=r.top+r.height/2,d=(cx-x)**2+(cy-y)**2;if(d<bd){bd=d;best=e;}});
 if(best&&bd<70*70){ev.stopPropagation();ev.preventDefault();best.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y}));}}catch(e){}},true);
/* ---------- yolculuk sınıfı ---------- */
const _r=render;render=function(){const x=_r.apply(this,arguments);try{document.body.classList.toggle('harYol',!!(S&&S.aktif&&S.aktif.tur==='yol'));}catch(e){}return x;};
})();
