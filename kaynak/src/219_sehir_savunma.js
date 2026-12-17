/* ================= ADIM 219: KENDİ ŞEHRİNİ SAVUN + KUŞATMA KULESİ & MERDİVENLER =================
   A) Şehrin kuşatılınca o şehirdeysen (ya da gelirsen) "🛡 Surlara çık": surların üstünden düşman ordugâhına bakarsın.
      Her gün bir iş: 🧱 surları onar · 🏹 burçtan ok yağdır · 🌙 gece baskını (gerçek savaş) · ⏳ bekle.
      Son gün düşman hücuma kalkar: 3 dalga. Merdiven, kule ya da koç hangi kanattan geliyorsa (sol · kapı · sağ)
      yedeği oraya sür; bir kez 🔥 kızgın yağ dökebilirsin. Başarı savunmayı büyütür, sonra kuşatma sonuçlanır.
      Şehirde değilsen eskisi gibi kendiliğinden sonuçlanır.
   B) Kendi kuşatmanda ⚒ Aletler'e 🗼 Kuşatma kulesi eklendi (20 kereste · 4 gün): hücumda surları aşmayı çok kolaylaştırır.
      Merdiven hücumu artık kalenin önünde oynanır: dayadığın her merdiven sura yaslanır, kule varsa sura yürür. */
(function(){
if(typeof window==='undefined'||window.__sv219)return;window.__sv219=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),rr=(a,b)=>a+Math.floor(R()*(b-a+1));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};const KA=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const DOM=()=>typeof document!=='undefined'&&!!document.body;
const P=k=>{try{return window.__kusParca?window.__kusParca(k):null;}catch(e){return null;}};
/* ---------- savunma durumu ---------- */
function Q(c){const M=S.mulk&&S.mulk[c];return M&&M.kusat?M.kusat:null;}
function guc(c){const M=S.mulk[c],q=Q(c);if(!M||!q)return {s:0,t:0};return {s:Math.round(mulkSavunma(c)*(1+q.ek)),t:q.t};}
/* son gün: oyuncu şehirdeyse önce hücum mini oyunu */
try{const _kc=krlKusatCoz;krlKusatCoz=function(c,iptal){const q=Q(c);
 if(!iptal&&q&&DOM()&&S.sehir===c&&!S.aktif&&S.mod==='sehir'&&!q.oyun219){q.bekle219=1;S.svn219={c,faz:'hucum'};try{render();}catch(e){}return;}
 return _kc.apply(this,arguments);};}catch(e){}
/* gün işlemi: bekleyen hücum varsa krlGun her gün çağırmaya çalışır; sorun değil */
function is(c,k){const q=Q(c),M=S.mulk[c];if(!q)return null;if(q.is219===S.gun&&k!=='bekle')return 'Bugün zaten bir iş yaptın. ⏳ Bekle ile günü geçir.';
 let m='';
 if(k==='onar'){if((S.stok.kereste||0)>=8){S.stok.kereste-=8;}else if(S.para>=150){S.para-=150;}else return '8 kereste ya da 150 akçe gerek.';if((q.onar219||0)>=4)return 'Surlar daha fazla tahkim edilemez.';q.onar219=(q.onar219||0)+1;q.ek+=.08;m='Taş ve harçla gedikleri kapattın; savunma +%8.';try{kazan('muhendis',6);}catch(e){}}
 else if(k==='ok'){const d=Math.round(q.t*(.03+cl(((S.beceri.taktik||0)+(S.beceri.dovus||0))/6000,0,.05)));q.t=Math.max(10,q.t-d);m=`Burçlardan ok yağdırdın; düşman ordugâhında ≈${d} kişilik güç eridi.`;try{kazan('taktik',4);}catch(e){}}
 else if(k==='baskin'){const n=Math.max(20,Math.round(q.t*.22/3));try{savasBaslat({ad:KA(q.k)+' öncüleri (gece baskını)',sayi:n});if(S.savas)S.savas.svn219=c;}catch(e){}q.is219=S.gun;return null;}
 else if(k==='bekle'){try{gunIsle();}catch(e){}return 'Bir gün surlarda bekledin.'+(Q(c)?` Hücuma ${Math.max(0,Q(c).bit-S.gun)} gün.`:'');}
 q.is219=S.gun;return m;}
/* gece baskını sonucu */
try{const _sb=savasBitir;savasBitir=function(s){const sv=S.savas;const c=sv&&sv.svn219;const r=_sb.apply(this,arguments);try{if(c){const q=Q(c);if(q){if(s==='zafer'){q.t=Math.round(q.t*.8);q.motor219=Math.max(0,(q.motor219||2)-1);sv.kayit.push('Düşmanın kuşatma aletlerini yaktın; ordusu %20 eridi.');}else{const M=S.mulk[c];M.garnizon=Math.round(M.garnizon*.9);}}}}catch(e){}return r;};}catch(e){}
window.__sv219f={is,guc,Q};
if(!DOM())return;
/* ---------- surlardan görünüm (canvas) ---------- */
function manzara(ctx,c,t,G){const W=360,H=240,q=Q(c);const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3a2a3a');g.addColorStop(.45,'#b0683a');g.addColorStop(.62,'#d89a52');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#5a4a3e';ctx.beginPath();ctx.moveTo(0,112);for(let x=0;x<=W;x+=18)ctx.lineTo(x,104+Math.sin(x*.04)*6);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
 const zg=ctx.createLinearGradient(0,110,0,190);zg.addColorStop(0,'#7a7444');zg.addColorStop(1,'#4e4a2a');ctx.fillStyle=zg;ctx.fillRect(0,112,W,80);
 /* düşman ordugâhı */const cz=(k,x,y,w)=>{const p=P(k);if(!p)return false;const h=w*p.height/p.width;ctx.drawImage(p,x-w/2,y-h,w,h);return true;};
 [[40,124,26],[90,121,22],[150,120,20],[230,121,22],[290,123,26],[330,126,22]].forEach(([x,y,w],i)=>{if(!cz(i%2?'cadir':'cadir2',x,y,w)){ctx.fillStyle='#d8c9a2';ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x,y-w*.7);ctx.lineTo(x+w/2,y);ctx.fill();}});
 const mot=q?(q.motor219==null?2:q.motor219):0;if(mot>=1)cz('mancinik',110,142,26);if(mot>=2)cz('top',250,144,30);
 /* düşman askerleri */ctx.fillStyle='#2a1208';const n=q?cl(Math.round(q.t/25),8,40):10;for(let i=0;i<n;i++){const x=20+((i*53)%330),y=130+((i*17)%30);ctx.beginPath();ctx.arc(x,y-3,1.4,0,7);ctx.fill();ctx.fillRect(x-1.2,y-2,2.4,4);}
 /* sancaklar */let rk='#b33';try{rk=KUL_RENK[q.k]||rk;}catch(e){}[[60,108],[200,106],[310,110]].forEach(([x,y],i)=>{ctx.strokeStyle='#2a1a0a';ctx.beginPath();ctx.moveTo(x,y+14);ctx.lineTo(x,y);ctx.stroke();const d=Math.sin(t*3+i)*1.4;ctx.fillStyle=rk;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+9,y+1+d);ctx.lineTo(x,y+5);ctx.fill();});
 /* hücum dalgası: şeritlerden gelenler */
 if(G&&G.dalga){const L={sol:70,kapi:180,sag:290};G.dalga.forEach(d=>{const x=L[d.serit],y=150+d.p*48,s=.6+d.p*.7;if(d.tip==='kule'&&!cz('kule',x,y,22*s)){ctx.fillStyle='#5a3a1a';ctx.fillRect(x-6*s,y-30*s,12*s,30*s);}
  if(d.tip==='merdiven'){for(let i=0;i<3;i++){ctx.fillStyle='#2a1208';ctx.beginPath();ctx.arc(x-8+i*8,y-4*s,1.8*s,0,7);ctx.fill();}if(!cz('merdiven',x+10,y,5*s)){ctx.strokeStyle='#6a4a24';ctx.beginPath();ctx.moveTo(x+8,y);ctx.lineTo(x+12,y-20*s);ctx.stroke();}}
  if(d.tip==='koc')cz('koc',x,y,34*s);
  if(d.yag){ctx.fillStyle=`rgba(255,140,40,${.6*Math.abs(Math.sin(t*10))})`;ctx.beginPath();ctx.arc(x,y-8,14*s,0,7);ctx.fill();}});}
 /* bizim surlar: ön planda mazgallar ve savunanlar */
 ctx.fillStyle='#8e7a58';ctx.fillRect(0,196,W,44);ctx.strokeStyle='rgba(60,45,30,.6)';for(let y=204;y<240;y+=8){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
 for(let x=0;x<W;x+=40){ctx.fillStyle='#a8946e';ctx.fillRect(x,180,24,18);ctx.strokeStyle='#4a3a24';ctx.strokeRect(x,180,24,18);}
 let kul='osm';try{kul=S.civ.k;}catch(e){}const T=kul==='osm'?['def_okcu','def_tufek','def_agir']:['def_arbalet','def_tas','def_agir'];
 [28,108,188,268,348].forEach((x,i)=>{const p=P(T[i%3]);if(p){const w=34,h=w*p.height/p.width;ctx.drawImage(p,0,0,p.width,p.height*.7,x-w/2+4,198-h*.7+Math.sin(t*2+i)*.6,w,h*.7);}});}
/* ---------- savunma ekranı ---------- */
let G=null,raf=0;
function ekran(){const V=S.svn219,c=V.c,q=Q(c);if(!q){S.svn219=null;return '';}const {s,t}=guc(c);const kal=Math.max(0,q.bit-S.gun);const bugun=q.is219===S.gun;
 const btn=(k,ik,ad,alt,dis)=>`<button data-sv2="${k}" ${dis?'disabled':''}><b>${ik} ${ad}</b><small>${alt}</small></button>`;
 return `<div class="win sv219"><h3>🛡 ${esc2(CA(c))} surları · hücuma ${kal} gün</h3><canvas class="sv2c" width="720" height="480"></canvas>
 <div class="sv2s"><span>🛡 Savunma <b>${s}</b></span><span>⚔ Düşman <b>≈${t}</b></span><span>👥 Garnizon <b>${S.mulk[c].garnizon}</b></span></div>
 <div class="sv2o"><i style="width:${cl(s/(s+t)*100,3,97)}%"></i></div>
 ${V.m?`<div class="sv2m">${esc2(V.m)}</div>`:''}
 ${V.faz==='hucum'?`<div class="sv2g">${btn('hucum','⚔','Hücumu karşıla','3 dalga · yedeği doğru kanada sür')}</div>`:
 `<div class="sv2g">${btn('onar','🧱','Surları onar','8 kereste ya da 150 akçe · savunma +%8',bugun)}${btn('ok','🏹','Ok yağmuru','burçlardan düşman ordugâhına',bugun)}${btn('baskin','🌙','Gece baskını','öncülerle savaş · aletlerini yak',bugun||orduSay()<10)}${btn('bekle','⏳','1 gün bekle','zaman geçsin')}</div>`}
 <button class="sv2x" data-sv2="kapat">← Şehre dön</button></div>`;}
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
/* ---------- hücum mini oyunu ---------- */
function hucumBasla(){const V=S.svn219;G={c:V.c,dalga:null,no:0,ok:0,yag:1,t0:performance.now(),bekle:.8,log:[]};yeniDalga();}
function yeniDalga(){if(!G)return;G.no++;const S3=['sol','kapi','sag'],tip=['merdiven','kule','koc'];const n=G.no>=3?2:1;const L=[];const kar=S3.slice().sort(()=>R()-.5);
 for(let i=0;i<n;i++){const sr=kar[i];L.push({serit:sr,tip:sr==='kapi'?'koc':tip[rr(0,1)],p:0,hiz:.16+G.no*.04+R()*.05,tut:false});}G.dalga=L;G.yazi=`Dalga ${G.no}/3: ${L.map(d=>({sol:'sol kanat',kapi:'kapı',sag:'sağ kanat'}[d.serit])).join(' ve ')}!`;}
function gonder(sr){if(!G||!G.dalga)return;const now=performance.now();if(G.cd&&now<G.cd){G.yazi='Yedek hâlâ yolda… bekle!';return;}const d=G.dalga.find(x=>x.serit===sr&&!x.tut);if(d){d.tut=true;G.yazi=`Yedek ${({sol:'sol kanada',kapi:'kapıya',sag:'sağ kanada'})[sr]} koştu!`;G.cd=now+350;}else{G.yazi='Orada düşman yok; yedeği boşa sürdün!';G.cd=now+1400;}}
function yag(){if(!G||!G.yag||!G.dalga)return;const d=G.dalga.find(x=>!x.tut);if(d){d.tut=true;d.yag=true;G.yag=0;G.yazi='🔥 Kızgın yağ döküldü!';}}
function adimG(dt){if(!G||!G.dalga)return;let bitti=true;G.dalga.forEach(d=>{if(d.son)return;if(d.tut){d.geri=(d.geri||0)+dt;d.p=Math.max(0,d.p-dt*.3);if(d.geri>.9)d.son='durdu';else bitti=false;return;}d.p+=d.hiz*dt;if(d.p>=1){d.son='girdi';}else bitti=false;});
 if(bitti){const ok=G.dalga.filter(d=>d.son==='durdu').length,top=G.dalga.length;G.ok+=ok;G.log.push(`${ok}/${top}`);if(G.no>=3)return hucumBitir();G.dalga=null;G.yazi=ok===top?'Dalga püskürtüldü!':'Bir kanatta surlara tırmandılar!';setTimeout(()=>{if(G)yeniDalga();},900);}}
function hucumBitir(){const c=G.c,q=Q(c),top=5;const oran=G.ok/top;G=null;cancelAnimationFrame(raf);
 if(q){q.ek+=(oran-.5)*.6;q.oyun219=1;q.bekle219=0;}S.svn219=null;try{krlKusatCoz(c);}catch(e){}
 S.son={metin:`Surlarda ${Math.round(oran*5)}/5 saldırıyı karşıladın. `+(S.mulk[c]&&S.mulk[c].kusat?'':((S.mulk[c]?`${CA(c)} hâlâ senin.`:`${CA(c)} düştü.`))),chg:[]};try{kaydet();}catch(e){}render();}
function hucumHTML(){return `<div class="k"><h3>⚔ Düşman hücumda!</h3><canvas class="sv2c" id="sv2h" width="720" height="480"></canvas><div class="sv2y" id="sv2y"></div>
 <div class="sv2b"><button data-sv2h="sol">⬅ Sol kanat</button><button data-sv2h="kapi">🚪 Kapı</button><button data-sv2h="sag">Sağ kanat ➡</button></div>
 <button class="sv2yag" data-sv2h="yag">🔥 Kızgın yağ (1)</button></div>`;}
function ov(h){let o=document.getElementById('sv219o');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='sv219o';document.body.appendChild(o);o.innerHTML=h;}}
function dongu(){cancelAnimationFrame(raf);let son=performance.now();const f=now=>{const dt=Math.min(.05,(now-son)/1000);son=now;
  const cv=document.querySelector('#sv2h')||document.querySelector('canvas.sv2c');if(!cv||!S||(!S.svn219&&!G)){return;}
  if(G)adimG(dt);const ctx=cv.getContext('2d');ctx.setTransform(2,0,0,2,0,0);try{manzara(ctx,G?G.c:S.svn219.c,now/1000,G);}catch(e){}
  if(G){const y=document.getElementById('sv2y');if(y)y.textContent=G.yazi||'';const yb=document.querySelector('[data-sv2h=yag]');if(yb)yb.disabled=!G.yag;}
  raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
/* ---------- ekrana bağla ---------- */
const _r=render;render=function(){const app=document.getElementById('app');const V=S&&S.svn219;
 if(V&&S.son&&!S.savas&&typeof S.son.metin==='string'){V.m=S.son.metin;S.son=null;}
 if(V&&S.ekran==='oyun'&&!S.savas&&!S.duello&&!S.son&&!S.olay161&&!S.konusma&&app){if(!Q(V.c)){S.svn219=null;return _r.apply(this,arguments);}const x=_r.apply(this,arguments);app.innerHTML=ekran();dongu();return x;}
 const x=_r.apply(this,arguments);
 try{/* kuşatılan şehrindeysen surlara çık düğmesi */if(S&&S.ekran==='oyun'&&S.mod==='sehir'&&!S.panel&&!S.aktif&&Q(S.sehir)&&app&&!app.querySelector('.sv2gir')){const w=app.querySelector('.win');if(w){w.insertAdjacentHTML('afterbegin',`<button class="sv2gir" data-sv2="gir">🛡 ${esc2(CA(S.sehir))} kuşatma altında · surlara çık</button>`);}}}catch(e){}
 return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-sv2],[data-sv2h]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 const k=b.dataset.sv2,h=b.dataset.sv2h;
 if(h){if(h==='yag')yag();else gonder(h);return;}
 if(k==='gir'){S.svn219={c:S.sehir,faz:Q(S.sehir)&&Q(S.sehir).bekle219?'hucum':'gun'};render();return;}
 if(k==='kapat'){S.svn219=null;cancelAnimationFrame(raf);render();return;}
 if(k==='hucum'){ov(hucumHTML());hucumBasla();dongu();const t=setInterval(()=>{if(!G){clearInterval(t);ov(null);}},300);return;}
 const V=S.svn219;if(!V)return;const m=is(V.c,k);if(k==='baskin'){render();return;}V.m=m;if(Q(V.c)&&Q(V.c).bekle219)V.faz='hucum';try{kaydet();}catch(e){}render();},true);
/* ---------- B) kuşatma kulesi + merdivenli hücum görüntüsü ---------- */
try{const _kh=kusHucum;kusHucum=function(){const K=S.kusatma;let eski=null;try{if(K&&K.motor214&&K.motor214.kule){eski=K.sur;K.sur=Math.max(0,K.sur*.55);}}catch(e){}const r=_kh.apply(this,arguments);try{if(eski!=null&&S.kusatma===K&&!K.bitti)K.sur=eski;}catch(e){}return r;};}catch(e){}
function kuleKur(){const K=S.kusatma;if(!K)return null;K.motor214=K.motor214||{};if(K.motor214.kule)return 'Kule zaten hazır.';if((S.stok.kereste||0)<20)return '🗼 Kuşatma kulesi için 20 kereste gerek.';S.stok.kereste-=20;K.motor214.kule=1;try{kusGun(4);}catch(e){}try{kazan('muhendis',10);}catch(e){}
 try{K.kayit.unshift('🗼 Dört günde deriyle kaplı bir kuşatma kulesi yükselttin. Hücumda surlara yanaşacak.');}catch(e){}return '🗼 Dört günde deriyle kaplı bir kuşatma kulesi yükselttin. Hücumda surların çok daha kolay aşılır.';}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-ks219]');if(!b)return;ev.preventDefault();ev.stopPropagation();try{yap(kuleKur);}catch(e){}},true);
/* aletler sekmesine kule düğmesi */
const _r2=render;render=function(){const x=_r2.apply(this,arguments);try{const g=document.querySelector('.ks214 .ks2g');const on=document.querySelector('.ks214 .ks2t button.on');if(g&&on&&on.dataset.ks2t==='alet'&&!g.querySelector('[data-ks219]')){const K=S.kusatma,v=K&&K.motor214&&K.motor214.kule;
 g.insertAdjacentHTML('beforeend',`<button data-ks219="kule" ${v?'disabled':''}><b>🗼 Kuşatma kulesi</b><small>${v?'hazır · hücumda surlara yanaşır':'20 kereste · 4 gün · hücum çok kolaylaşır'}</small></button>`);}}catch(e){}return x;};
/* merdiven hücumu: kale önünde merdivenler ve kule */
let mgr=0;
function hucumSahne(){const o=document.getElementById('ks214o');const K=S.kusatma;if(!o||!K){mgr=0;return;}if(!o.querySelector('#ks2hc')){const bar=o.querySelector('.mgbar');if(!bar||!/Merdiven/.test(o.textContent)){mgr=requestAnimationFrame(hucumSahne);return;}bar.insertAdjacentHTML('beforebegin','<canvas id="ks2hc" width="720" height="480" style="width:100%;aspect-ratio:3/2;border-radius:10px;margin-bottom:8px;display:block"></canvas>');}
 const cv=o.querySelector('#ks2hc'),ctx=cv.getContext('2d');ctx.setTransform(2,0,0,2,0,0);const t=performance.now()/1000;try{window.__kc216f.cephe(ctx,K,t,{bar:0});}catch(e){}
 const n=o.querySelectorAll('.mgs .ok,.mgs .tam').length;const mr=P('merdiven');const xs=[95,135,235,275];for(let i=0;i<n*1+Math.min(n,1);i++){const x=xs[i%4];if(mr)ctx.drawImage(mr,x-6,96,12,84);else{ctx.strokeStyle='#6a4a24';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,178);ctx.lineTo(x+4,96);ctx.stroke();}}
 if(K.motor214&&K.motor214.kule){const kp=P('kule');const xk=40+Math.min(1,(t%8)/6)*55;if(kp)ctx.drawImage(kp,xk-16,100,32,68);}
 ctx.fillStyle='#2a1208';for(let i=0;i<14;i++){const x=40+((i*29)%280),y=200+((i*7)%20);ctx.beginPath();ctx.arc(x,y-4,2,0,7);ctx.fill();ctx.fillRect(x-1.6,y-2,3.2,5);}
 mgr=requestAnimationFrame(hucumSahne);}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-ks2="__hucum"]');if(b){cancelAnimationFrame(mgr);setTimeout(()=>{mgr=requestAnimationFrame(hucumSahne);},60);}},true);
const css=document.createElement('style');css.textContent=`
.sv219{padding:8px 10px}.sv219 h3{margin:0 0 6px}.sv2c{width:100%;aspect-ratio:3/2;border-radius:10px;border:1px solid rgba(224,179,84,.5);display:block}
.sv2s{display:flex;justify-content:space-between;font-size:13px;margin:6px 2px 3px}.sv2o{height:7px;border-radius:4px;background:#7a2a1e;overflow:hidden;margin:0 2px 6px}.sv2o i{display:block;height:100%;background:#5aa0d8}
.sv2m{font-size:12.5px;font-style:italic;border-left:2px solid #c9a227;padding-left:6px;margin:0 2px 6px;opacity:.9}
.sv2g{display:grid;grid-template-columns:1fr 1fr;gap:6px}.sv2g button{min-height:52px;border-radius:10px;border:1px solid rgba(224,179,84,.4);background:linear-gradient(160deg,#3a2614,#1c120a);color:#f3e2b8;font:inherit;text-align:left;padding:5px 9px}
.sv2g button b{display:block;font-size:14px}.sv2g button small{display:block;font-size:11px;opacity:.75}.sv2g button:disabled{opacity:.4}
.sv2x{margin-top:8px;width:100%;min-height:40px;border-radius:10px;border:1px solid rgba(224,179,84,.35);background:none;color:#f3e2b8;font:inherit}
.sv2gir{display:block;width:100%;min-height:46px;margin:0 0 6px;border-radius:11px;border:1.5px solid #e0604a;background:linear-gradient(160deg,#7a1e14,#3a0e08);color:#fff;font:inherit;font-weight:800;font-size:14.5px;animation:sv2p 1.4s ease-in-out infinite}@keyframes sv2p{50%{box-shadow:0 0 12px #e0604a}}
#sv219o{position:fixed;inset:0;z-index:9810;background:rgba(6,4,2,.9);display:flex;align-items:center;justify-content:center;padding:8px}
#sv219o .k{width:100%;max-width:440px;background:#241a10;border:1px solid #c0281e;border-radius:14px;padding:10px;color:#f3e2b8;text-align:center}#sv219o h3{margin:0 0 6px;color:#ffb4a0}
.sv2y{min-height:20px;font-weight:800;font-size:14px;margin:6px 0;color:#ffe6a8}.sv2b{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}.sv2b button{min-height:58px;border-radius:12px;border:1.5px solid #f0d37a;background:linear-gradient(160deg,#3a5a8a,#1a2a4a);color:#fff;font:inherit;font-weight:900;font-size:14px}
.sv2b button:active{transform:scale(.96)}.sv2yag{margin-top:8px;width:100%;min-height:46px;border-radius:11px;border:1.5px solid #ffb04a;background:linear-gradient(160deg,#b3561e,#6a2a0c);color:#fff;font:inherit;font-weight:900}.sv2yag:disabled{opacity:.35}`;document.head.appendChild(css);
})();
