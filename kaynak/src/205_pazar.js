/* ================= ADIM 205: SADE PAZAR (tek ekran, zıplamasız) =================
   Üstte tek satır durum · kategori çipleri · mal kartları (2-3 sütun) · sabit yükseklikte al/sat paneli · altta 4 küçük düğme.
   Eski ayrıntılı pazar "⋯ Ayrıntı" içinde durur (hiçbir sistem silinmedi). */
(function(){
if(typeof window==='undefined'||window.__pz205)return;window.__pz205=1;
const gfn=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
const eski=gfn('pazarHTML');if(!eski)return;
function kart(c,g,sec){const sa=S.stok[g]||0,a=alis1(c,g),s=satis1(c,g),[bt,bc]=bolluk(c,g);const r=fiyat(c,g)/MALLAR[g].b;const ok=r<0.85?'<i class="pzu1">▼</i>':r>1.15?'<i class="pzd1">▲</i>':'';
 return `<button class="pzm ${sec?'on':''}" data-a="pzsec" data-g="${g}"><span class="pzi">${ik(g)}</span><b>${MALLAR[g].ad}${ok}</b><small>${a} / ${s}</small>${sa?`<em>${sa}</em>`:''}${bt?`<u class="${bc}">${bt}</u>`:''}</button>`;}
function panel(c,g){if(!g)return `<div class="pzp bos">Bir mala dokun.</div>`;const mesgul=!!S.aktif,n=UI.miktar||1,sa=S.stok[g]||0;
 const [ka,ta]=topFiyat(c,g,n,1),[ks,ts]=topFiyat(c,g,Math.min(n,sa),-1);const m=S.maliyet[g]&&S.maliyet[g].a>0?S.maliyet[g].t/S.maliyet[g].a:null;let en=null;try{en=enIyiSatis(g);}catch(e){}
 return `<div class="pzp"><div class="pzb"><span class="pzi">${ik(g)}</span><div><b>${MALLAR[g].ad}</b><small>Sende ${sa}${m?` · ort. ${Math.round(m)}`:''}${en?` · ${CITIES[en.c].ad} ${en.f}`:''}</small></div></div>
 <div class="pzn"><button data-a="miktar" data-v="-5">−5</button><button data-a="miktar" data-v="-1">−1</button><b>${n}</b><button data-a="miktar" data-v="1">+1</button><button data-a="miktar" data-v="5">+5</button><button data-a="miktar" data-v="max">Tümü</button></div>
 <div class="pzab"><button class="pzal" data-a="al" data-t="${g}" data-n="${n}" ${ka>0&&!mesgul?'':'disabled'}>Al ${ka}<small>${fmt(ta)} akçe</small></button><button class="pzsa" data-a="sat" data-t="${g}" data-n="${n}" ${ks>0&&!mesgul?'':'disabled'}>Sat ${ks}<small>${fmt(ts)} akçe${m&&ks?` (${isaret(Math.round(ts-m*ks))})`:''}</small></button></div></div>`;}
function sade(){const c=S.sehir;try{pazarGor(c);}catch(e){}const kat=UI.pazarKat||'yemek';const e=erzakGun();
 const L=Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel&&MALLAR[g].kat===kat);
 if(!UI.malSec||!L.includes(UI.malSec)){UI.malSec=L[0]||null;UI.miktar=1;}
 const at=window.__at203?window.__at203():null;const kl=(S.kiliclar||[]).length;
 return `<div class="pz205">
 <div class="pzdur">💰 ${fmt(S.para)} · 🎒 ${Math.round(yuk())}/${Math.round(kapasite())}${yuk()>kapasite()?' ⚠':''} · 🍞 ${e!==null?e+' gün':yemekToplam()} · <span style="opacity:.7">fiyat al/sat</span></div>
 <div class="pzkat">${KATLAR.map(([k,a])=>`<button class="${k===kat?'on':''}" data-a="pazarKat" data-k="${k}">${a}</button>`).join('')}</div>
 <div class="pzgrid ${L.length>9?'dort':L.length>4?'uc':''}">${L.map(g=>kart(c,g,g===UI.malSec)).join('')}</div>
 ${panel(c,UI.malSec)}
 <div class="pzalt">${partiSayi()?`<button data-a="erzakAl" ${S.aktif?'disabled':''}>🍞<small>10 gün erzak</small></button>`:''}<button data-pz205="el">📦<small>Elimdekiler</small></button>${at?`<button data-sd203="atpazar">${at.ik}<small>At pazarı</small></button>`:''}<button data-pz205="ayr">⋯<small>${kl?'Silah, giysi':'Ayrıntı'}</small></button></div>
 </div>`;}
function elim(){const c=S.sehir;let h='';try{h=elimdekilerHTML(c);}catch(e){}const mesgul=!!S.aktif;
 const kl=(S.kiliclar||[]).length?`<div class="sec"><h4>⚔ Silahların</h4>${S.kiliclar.map((w,i)=>`<button class="mini" data-a="kilicSat" data-i="${i}" ${mesgul?'disabled':''}>${silahIkon(w.t)} ${silahAd(w)} → ${silahFiyat(c,w)} akçe</button>`).join(' ')}</div>`:'';
 return `<div class="pz205"><button class="chip pzgeri" data-pz205="ana">‹ Pazar</button>${h||'<p class="note">Satılacak ticaret malın yok.</p>'}${kl}</div>`;}
window.__pzTmp=function(){try{if(typeof document==='undefined'||!document.body)return eski.apply(this,arguments);
 if(UI.pz205==='ayr')return `<div class="pz205"><button class="chip pzgeri" data-pz205="ana">‹ Pazar</button></div>`+eski.apply(this,arguments);
 if(UI.pz205==='el')return elim();return sade();}catch(e){if(window.console)console.error('pz205',e);return eski.apply(this,arguments);}};
try{(0,eval)('pazarHTML=window.__pzTmp');}catch(e){}
if(typeof document==='undefined'||!document.body)return;
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-pz205],[data-a="pzsec"]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 if(b.dataset.a==='pzsec'){if(UI.malSec!==b.dataset.g){UI.malSec=b.dataset.g;UI.miktar=1;}render();return;}
 UI.pz205=b.dataset.pz205==='ana'?null:b.dataset.pz205;render();try{window.scrollTo(0,0);}catch(e){}},true);
/* paneli terk edince sıfırla */
const _r=render;render=function(){try{if(S&&S.panel!=='pazar'&&UI.pz205)UI.pz205=null;}catch(e){}const x=_r.apply(this,arguments);return x;};
const css=document.createElement('style');css.textContent=`
html body #app .win:has(.pz205 .pzgrid) .asahne,html body #app .win:has(.pz205 .pzgrid) .sfscene{display:none!important}
.pz205{display:flex;flex-direction:column;gap:7px;padding:6px 8px 4px}
.pzdur{text-align:center;font-size:13px;color:var(--muted,#c9b48a);background:rgba(0,0,0,.25);border-radius:9px;padding:4px}
.pzkat{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
.pzkat button{border:1px solid rgba(201,162,39,.35);background:rgba(255,255,255,.04);color:inherit;border-radius:9px;padding:6px 0;font-size:11px;line-height:1.1;min-height:38px}
.pzkat button.on{background:linear-gradient(180deg,#7a1f22,#4d1214);border-color:var(--accent,#c9a227);color:#f6e7c4;font-weight:700}
.pzgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:5px}
.pzgrid.uc{grid-template-columns:repeat(3,1fr)}.pzgrid.dort{grid-template-columns:repeat(4,1fr)}.pzgrid.dort .pzm{min-height:54px;padding:4px 1px}.pzgrid.dort .pzm b{font-size:11px}.pzgrid.dort .pzm u{display:none}
.pzm{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 3px;border-radius:10px;border:1px solid rgba(201,162,39,.25);background:rgba(244,228,193,.05);color:inherit;font:inherit;min-height:62px}
.pzgrid.uc .pzm{min-height:56px;padding:4px 2px}
.pzm.on{border-color:var(--accent,#c9a227);background:rgba(201,162,39,.16);box-shadow:inset 0 0 0 1px rgba(201,162,39,.5)}
.pzm .pzi{font-size:20px;line-height:1}.pzm b{font-size:12px;line-height:1.15;text-align:center}.pzm small{font-size:11px;color:var(--accent,#c9a227)}
.pzm em{position:absolute;top:3px;right:4px;font-style:normal;font-size:10px;background:var(--accent,#c9a227);color:#1a1208;border-radius:7px;padding:0 4px;font-weight:700}
.pzm u{position:absolute;top:3px;left:4px;text-decoration:none;font-size:9.5px;opacity:.85}.pzm u.bol{color:var(--green,#7fbf6a)}.pzm u.kit{color:var(--red,#d66)}
.pzu1{font-style:normal;color:var(--green,#7fbf6a);margin-left:2px}.pzd1{font-style:normal;color:var(--red,#d66);margin-left:2px}
.pzp{min-height:132px;box-sizing:border-box;border:1px solid rgba(201,162,39,.45);border-radius:12px;background:linear-gradient(180deg,rgba(244,228,193,.08),rgba(0,0,0,.2));padding:7px 8px;display:flex;flex-direction:column;gap:6px}
.pzp.bos{align-items:center;justify-content:center;font-size:13px;opacity:.7}
.pzb{display:flex;gap:8px;align-items:center}.pzb .pzi{font-size:26px}.pzb b{display:block;font-size:15px}.pzb small{font-size:11.5px;opacity:.8}
.pzn{display:grid;grid-template-columns:1fr 1fr 1.2fr 1fr 1fr 1.4fr;gap:4px;align-items:center}
.pzn button{min-height:32px;border-radius:8px;border:1px solid rgba(201,162,39,.35);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-size:13px;padding:0}
.pzn b{text-align:center;font-size:16px}
.pzab{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.pzab button{min-height:44px;border-radius:10px;font:inherit;font-weight:700;font-size:15px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1}
.pzab small{font-weight:400;font-size:11px;opacity:.9}
.pzal{border:1px solid #e0b354;background:linear-gradient(180deg,#d9a83f,#9c7020);color:#1d1407}
.pzsa{border:1px solid rgba(201,162,39,.6);background:linear-gradient(180deg,#6b1b1e,#3f0f11);color:#f6e7c4}
.pzab button[disabled]{opacity:.45}
.pzalt{display:flex;gap:5px}.pzalt button{flex:1;min-height:44px;border-radius:10px;border:1px solid rgba(201,162,39,.3);background:rgba(255,255,255,.04);color:inherit;font:inherit;font-size:17px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05}
.pzalt small{font-size:10.5px;opacity:.85}
.pzgeri{align-self:flex-start;min-height:34px!important;width:auto!important}
`;document.head.appendChild(css);
})();
