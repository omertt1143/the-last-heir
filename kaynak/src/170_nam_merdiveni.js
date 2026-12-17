/* ================= ADIM 170: NAM MERDİVENİ — sıradaki basamağa ilerleme çubuğu, basamak atlayınca açılanlar kartı (Bannerlord klan basamakları gibi) ================= */
(function(){
if(typeof window==='undefined'||window.__nm170||typeof NAM==='undefined'||typeof render!=='function')return;window.__nm170=1;
/* her basamağın açtıkları — oyundaki gerçek şartlardan derlendi */
const ACAR=[
 ['En fazla 10 adamlık bir ordu','Handa iş, arena, arka sokak'],
 ['Lord huzuruna çıkabilirsin','Bir beye paralı asker olabilirsin','Kervan kurabilirsin (2 kervan)','Banka hesabı','Ordu sınırı 25'],
 ['Tımarlı sipahi olabilirsin (lordla ilişki 30)','Şehir kuşatabilirsin (en az 50 asker)','Kendi bankanı açabilirsin','25+ askerin varsa küçük çeteler sana yaklaşmaz','Lord kızlarıyla evlilik ve haremlik','Ordu sınırı 50 · 3 kervan'],
 ['Zeamet sahibi olabilirsin (lordla ilişki 60)','Yeniçeri ve seçkin asker alabilirsin','Ordu sınırı 100 · 4 kervan'],
 ['Sadrazamlık yolu açılır (siyaset 500, lordla ilişki 80, 3 vakıf)','Ordu sınırı 200 · 5 kervan'],
 ['Adın destan olur; ordu sınırı 500 · 6 kervan']];
const IK=['🕯','🗡','⚜','🛡','👑','🌟'];
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function ilerleme(){const t=nam(),i=S.itibar||0;if(t>=NAM.length-1)return {t,yuzde:100,kalan:0,son:true};
 const a=NAM[t].i,b=NAM[t+1].i;return {t,yuzde:Math.max(0,Math.min(100,Math.round((i-a)/(b-a)*100))),kalan:Math.max(0,b-i),son:false};}
const CSS=`
.hud .hi.nm170{position:relative;padding-bottom:5px!important;cursor:pointer}
.hud .hi.nm170 .nmb{position:absolute;left:8px;right:8px;bottom:2px;height:3px;border-radius:2px;background:rgba(0,0,0,.45);overflow:hidden}
.hud .hi.nm170 .nmb i{display:block;height:100%;background:linear-gradient(90deg,#c99a3c,#f6dc9a)}
#nm170{position:fixed;inset:0;z-index:9600;display:flex;align-items:center;justify-content:center;background:rgba(6,4,2,.6);padding:14px}
#nm170 .k{width:100%;max-width:400px;max-height:86vh;overflow:auto;background:linear-gradient(180deg,#3a2418,#1c110a);border:1.5px solid #c99a3c;border-radius:16px;padding:12px 14px;color:#f3e6c6;box-shadow:0 10px 30px rgba(0,0,0,.7)}
#nm170 h4{margin:0 0 8px;text-align:center;font-family:'Cinzel',Georgia,serif;color:#f6dc9a;font-size:16px;letter-spacing:1px}
#nm170 .bs{display:flex;gap:10px;align-items:flex-start;padding:8px 6px;border-top:1px solid rgba(201,154,60,.25)}
#nm170 .bs .ik{font-size:22px;width:34px;text-align:center;flex:none}
#nm170 .bs b{font-family:'Cinzel',Georgia,serif;font-size:14px;color:#f6dc9a}
#nm170 .bs small{display:block;font-size:11.5px;color:#cdb68a}
#nm170 .bs ul{margin:3px 0 0;padding-left:16px;font-size:12.5px;line-height:1.35}
#nm170 .bs.gecti{opacity:.55}
#nm170 .bs.simdi{background:rgba(201,154,60,.12);border-radius:10px;border:1px solid #c99a3c}
#nm170 .bs.kilit ul{color:#bfae8c}
#nm170 .cub{height:6px;border-radius:3px;background:rgba(0,0,0,.45);margin:5px 0 2px;overflow:hidden}
#nm170 .cub i{display:block;height:100%;background:linear-gradient(90deg,#c99a3c,#f6dc9a)}
#nm170 .tm{margin-top:10px;width:100%;padding:11px;border:0;border-radius:10px;background:linear-gradient(180deg,#a82432,#5a0f18);color:#f8e9c4;font:inherit;font-size:15px;border:1px solid #c99a3c}
#nm170 .yeni{text-align:center;padding:4px 0 6px}
#nm170 .yeni .ik2{font-size:46px;line-height:1.1}
#nm170 .yeni b{display:block;font-family:'Cinzel',Georgia,serif;font-size:20px;color:#f6dc9a;margin-top:4px}
#nm170 .yeni p{margin:4px 0 0;font-size:13px;color:#d8c49a}
#nm170 .acilan{margin:8px 0 0;padding:0;list-style:none}
#nm170 .acilan li{padding:7px 10px;margin:5px 0;border-radius:9px;background:rgba(0,0,0,.28);border:1px solid rgba(201,154,60,.35);font-size:14px}
#nm170 .acilan li::before{content:'✦ ';color:#e8c25a}`;
if(document.head){const st=document.createElement('style');st.id='nm170css';st.textContent=CSS;document.head.appendChild(st);}
function kapat(){const e=document.getElementById('nm170');if(e)e.remove();}
function ac(ic){kapat();const d=document.createElement('div');d.id='nm170';d.innerHTML=`<div class="k">${ic}<button class="tm" data-nm="kapat">Tamam</button></div>`;document.body.appendChild(d);}
function merdiven(){const P=ilerleme();let h=`<h4>⭐ NAM MERDİVENİ</h4>`;
 NAM.forEach((N,i)=>{const cls=i<P.t?'gecti':i===P.t?'simdi':'kilit';
  const alt=i<P.t?'geçtin':i===P.t?(P.son?'en yüksek basamak':`sıradaki basamağa ${fm(P.kalan)} nam`):`${fm(N.i)} nam gerekir`;
  h+=`<div class="bs ${cls}"><span class="ik">${i<P.t?'✓':IK[i]}</span><div style="flex:1;min-width:0"><b>${esc(N.ad)}</b><small>${alt}</small>${i===P.t&&!P.son?`<div class="cub"><i style="width:${P.yuzde}%"></i></div>`:''}<ul>${(ACAR[i]||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`;});
 h+=`<p style="font-size:12px;color:#cdb68a;margin:8px 4px 0">Nam; savaş kazanmak, turnuva, görev, cömertlik ve büyük işlerle artar. Hiç azalmaz.</p>`;
 ac(h);}
function terfi(t){const N=NAM[t];ac(`<div class="yeni"><div class="ik2">${IK[t]}</div><b>Artık ${esc(N.ad)}${/[eiöü][^aeıioöuü]*$/i.test(N.ad)?'sin':'sın'}</b><p>Adın şehirlerde anılıyor. Bu basamakla açılanlar:</p></div><ul class="acilan">${(ACAR[t]||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`);}
function hudSus(){try{const H=document.querySelector('#hud');if(!H)return;const ch=[...H.querySelectorAll('.hi')].find(e=>/⭐/.test(e.textContent));if(!ch||ch.classList.contains('nm170'))return;
  const P=ilerleme();ch.classList.add('nm170');ch.setAttribute('data-nm','ac');ch.insertAdjacentHTML('beforeend',`<span class="nmb"><i style="width:${P.son?100:P.yuzde}%"></i></span>`);}catch(e){}}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&document.querySelector){
  const t=nam();if(S.namT170==null)S.namT170=t;
  else if(t>S.namT170&&!S.savas&&!S.duello&&!S.konusma&&!S.sohbet&&!S.enc&&!S.huzur&&!S.dugun&&!S.parsomen&&!document.getElementById('sinema')){S.namT170=t;try{kaydet();}catch(e){}setTimeout(()=>terfi(t),350);}
  hudSus();}}catch(e){}return r;};
if(document.body)document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;const b=t.closest('[data-nm]');
 if(b){ev.stopImmediatePropagation();ev.preventDefault();if(b.dataset.nm==='ac')merdiven();else kapat();return;}
 if(t.id==='nm170')kapat();},true);
window.__nm170={merdiven,terfi,ilerleme,ACAR};
})();
