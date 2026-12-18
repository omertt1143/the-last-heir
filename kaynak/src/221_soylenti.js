/* ================= ADIM 221: SÖYLENTİ ↔ KESİN BİLGİ =================
   Her haberin başında bir güven işareti:
     🟢 kesin (kendi gözünle, kendi işin, kendi topraklarında) · 🔵 rapor (tüccar, ulak, gerçek dünya olayı)
     🟡 söylenti (han, sokak, uzak diyarlardan laf) · 🔴 asılsız çıktı
   · Uzak diyarlardan gelen dünya lafları söylentidir; bir kısmı sonradan asılsız çıkar ("🔴 Asılsız çıktı: …"),
     bir kısmı doğrulanır (işaret 🟢 olur).
   · Olayın geçtiği şehir görüş mesafendeyse (ya da senin şehrinse) bir derece daha güvenilir sayılır.
   · Hancının dedikoduları da 🟡 ile gelir (eski doğru/yalan sınaması aynen sürer).
   · Bildirim akışına dokununca 📰 Haberler açılır: işarete göre süz, sayfa sayfa oku.
   Sonraki istihbarat modülleri window.__bil221.ek(fn) ile seviye ekleyebilir. */
(function(){
if(typeof window==='undefined'||window.__bil221)return;
const DOT=['🔴','🟡','🔵','🟢'],AD=['asılsız','söylenti','rapor','kesin'];
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const EK=[];let URET=0;
function konum(){try{if(S.poz218)return S.poz218;const C=CITIES[S.sehir];return C?{x:C.x,y:C.y}:null;}catch(e){return null;}}
let ADL=null;function adlar(){if(!ADL){ADL=Object.keys(CITIES).map(c=>[c,CITIES[c].ad]).filter(a=>a[1]&&a[1].length>2).sort((a,b)=>b[1].length-a[1].length);}return ADL;}
function sehirlerde(m){const r=[];for(const [c,ad] of adlar()){if(m.indexOf(ad)>=0)r.push(c);if(r.length>=3)break;}return r;}
function seviye(m,t,uret){if(t==='oyuncu')return 3;let e=uret?1:2;const L=sehirlerde(m);
 try{if(L.some(c=>sahipOf(c)==='oyuncu'))return 3;}catch(e_){}
 const p=konum();if(p&&L.length){const r=18+(((S.beceri&&S.beceri.izsurme)||0)/100);const d=Math.min(...L.map(c=>Math.hypot(CITIES[c].x-p.x,CITIES[c].y-p.y)));if(d<=r)e++;}
 for(const f of EK){try{e=f(e,m,t,L)??e;}catch(x){}}
 return cl(e,1,3);}
const tem=m=>String(m).replace(/^(🔴|🟡|🔵|🟢)\s/,'');
function isaretle(x,e){x.e=e;x.m=DOT[e]+' '+tem(x.m);}
/* ---------- akışa işaret ---------- */
try{const _u=akisUret;akisUret=function(){URET++;try{return _u.apply(this,arguments);}finally{URET--;}};}catch(e){}
try{const _a=akisEkle;akisEkle=function(m,t){if(typeof m!=='string'||!S)return _a.apply(this,arguments);
 const e=seviye(tem(m),t,URET>0);const r=_a.call(this,DOT[e]+' '+tem(m),t);
 try{const x=S.akis&&S.akis[0];if(x){x.e=e;if(URET>0&&e===1&&!/^(☠|Asılsız)/.test(tem(m))){const B=S.bil221=S.bil221||{q:[]};
  const R=Math.random();if(R<.15)B.q.push({gun:S.gun+7+Math.floor(Math.random()*14),m:tem(m),yalan:1});else if(R<.4)B.q.push({gun:S.gun+5+Math.floor(Math.random()*10),m:tem(m)});if(B.q.length>20)B.q=B.q.slice(-20);}}}catch(x){}
 return r;};}catch(e){}
function kuyruk(){const B=S.bil221;if(!B||!B.q||!B.q.length)return;const kal=[];
 for(const q of B.q){if(S.gun<q.gun){kal.push(q);continue;}const x=(S.akis||[]).find(a=>tem(a.m)===q.m);
  if(q.yalan){if(x)isaretle(x,0);const kisa=q.m.length>90?q.m.slice(0,88)+'…':q.m;URET++;try{akisEkle('Asılsız çıktı: '+kisa.replace(/^\S+\s/,''),'dunya');}finally{URET--;}const y=S.akis&&S.akis[0];if(y)isaretle(y,0);}
  else if(x&&x.e>0)isaretle(x,3);}
 B.q=kal;}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{kuyruk();}catch(e){}return r;};}catch(e){}
/* ---------- hancı dedikodusu ---------- */
try{const _d=dedikoduUret;dedikoduUret=function(){const m=_d.apply(this,arguments);return typeof m==='string'?'🟡 '+m:m;};}catch(e){}
window.__bil221={DOT,AD,seviye,ek:f=>EK.push(f),tem};
/* ---------- akış sayfasında işaret açıklaması ---------- */
try{const _h=akisHTML;akisHTML=function(){let h=_h.apply(this,arguments);return h.replace('<div class="akisliste">',`<p class="note bl2ac">${[3,2,1,0].map(i=>DOT[i]+' '+AD[i]).join(' · ')} <button class="bl2b" data-bl221="ac">📰 Süz</button></p><div class="akisliste">`);};}catch(e){}
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`
.bl2b{min-height:30px;padding:2px 10px;border-radius:9px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-size:12.5px;font-weight:700}
#bl221{position:fixed;inset:0;z-index:9740;background:rgba(8,5,2,.82);display:flex;align-items:center;justify-content:center;padding:12px}
#bl221 .k{width:100%;max-width:440px;max-height:calc(100dvh - 24px);display:flex;flex-direction:column;background:#211810;border:1px solid #c9a227;border-radius:14px;padding:12px;color:#f3e2b8}
#bl221 h3{margin:0 0 8px;font-size:18px;text-align:center}
#bl221 .c{display:flex;gap:5px;margin-bottom:8px}#bl221 .c button{flex:1;min-height:36px;border-radius:9px;border:1px solid rgba(201,162,39,.4);background:rgba(255,255,255,.04);color:inherit;font:inherit;font-size:11.5px;font-weight:700;padding:0 2px;white-space:nowrap;overflow:hidden}#bl221 .c button.on{background:#6a4a14;border-color:#e8c25a}
#bl221 .l{flex:1;min-height:0;overflow:hidden}#bl221 .l p{margin:0 0 7px;font-size:13.5px;line-height:1.35;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,.04)}#bl221 .l p small{opacity:.65;margin-right:4px}
#bl221 .a{display:flex;gap:6px;align-items:center;margin-top:6px}#bl221 .a button{min-height:42px;border-radius:10px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px;padding:0 14px}#bl221 .a .s{flex:1;text-align:center;font-weight:700}`;document.head.appendChild(css);
const V={f:-1,s:0};const SAY=()=>innerHeight<760?5:6;
function liste(){return (S.akis||[]).filter(x=>V.f<0||(x.e??2)===V.f);}
function ciz(){let o=document.getElementById('bl221');if(!o){o=document.createElement('div');o.id='bl221';document.body.appendChild(o);}
 const L=liste(),n=SAY(),sy=Math.max(1,Math.ceil(L.length/n));V.s=cl(V.s,0,sy-1);
 const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 o.innerHTML=`<div class="k"><h3>📰 Haberler</h3><div class="c">${[[-1,'Tümü'],[3,DOT[3]],[2,DOT[2]],[1,DOT[1]],[0,DOT[0]]].map(([v,a])=>`<button class="${V.f===v?'on':''}" data-bl221="f" data-v="${v}">${a}${v>=0?' '+AD[v]:''}</button>`).join('')}</div>
 <div class="l">${L.slice(V.s*n,V.s*n+n).map(x=>`<p><small>${x.gun}. gün</small>${e(String(x.m).replace(/<[^>]+>/g,'')).slice(0,170)}</p>`).join('')||'<p>Bu işarette haber yok.</p>'}</div>
 <div class="a"><button data-bl221="g" ${V.s<=0?'disabled':''}>‹</button><span class="s">${V.s+1}/${sy}</span><button data-bl221="i" ${V.s>=sy-1?'disabled':''}>›</button><button data-bl221="k">Kapat</button></div></div>`;}
document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;
 if(t.closest('#hb212')&&t.closest('#hb212>div')){ev.preventDefault();ev.stopPropagation();V.f=-1;V.s=0;ciz();return;}
 const b=t.closest('[data-bl221]');if(!b)return;ev.preventDefault();ev.stopPropagation();const a=b.dataset.bl221;
 if(a==='ac'){V.f=-1;V.s=0;ciz();}else if(a==='f'){V.f=+b.dataset.v;V.s=0;ciz();}else if(a==='g'){V.s--;ciz();}else if(a==='i'){V.s++;ciz();}
 else if(a==='k'){const o=document.getElementById('bl221');if(o)o.remove();}},true);
})();
