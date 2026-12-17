/* ================= ADIM 139: DEVRİYE, ASKER GÖNDERME, ŞEHİRDEN ASKER TOPLAMA ================= */
(function(){
if(typeof window==='undefined'||window.__devriye139)return;window.__devriye139=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const D=()=>{S.dev139=S.dev139||{pat:{},yol:[],havuz:{}};const d=S.dev139;d.pat=d.pat||{};d.yol=d.yol||[];d.havuz=d.havuz||{};return d;};
const own=c=>{try{return sahipOf(c)==='oyuncu'&&S.mulk&&S.mulk[c];}catch(e){return false;}};
const mesgul=()=>S.aktif||S.savas||S.duello||S.enc;
const tier=t=>(ASKERLER[t]&&ASKERLER[t].tier)||0;
function al(n){const comp={};let k=n;Object.keys(S.ordu||{}).sort((a,b)=>tier(a)-tier(b)).forEach(t=>{const x=Math.min(S.ordu[t]||0,k);if(x>0){S.ordu[t]-=x;comp[t]=x;k-=x;}});orduSay();return comp;}
function ver(comp){Object.keys(comp||{}).forEach(t=>{S.ordu[t]=(S.ordu[t]||0)+comp[t];});orduSay();}
const top=c=>Object.values(c||{}).reduce((a,b)=>a+b,0);
const kul=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const ad=(c,t)=>{const k=(typeof ASKER_KUL!=='undefined'&&ASKER_KUL[kul(c)])||ASKER_KUL.osm;return k[t]||ASKERLER[t].ad;};
function havuz(c){const d=D(),b=(CITY_EK[c]&&CITY_EK[c].b)||1,mx=Math.round(b*18+10);let h=d.havuz[c];if(!h){h=d.havuz[c]={n:mx,g:S.gun};}
 const dn=Math.max(0,S.gun-h.g);if(dn){h.n=Math.min(mx,h.n+dn*2);h.g=S.gun;}return {h,mx};}
const TT=['acemi','azap','okcu','akinci'];
function haritaBolum(){const d=D();let h='';const H=S.hedef;
 if(H&&own(H)&&H!==S.sehir&&!S.aktif){let g=3;try{g=yolBilgi(H).g;}catch(e){}h+=`<div class="hargrup"><h5>🛡 ${esc(CITIES[H].ad)} garnizonuna asker gönder</h5><div class="chips">${[10,25].map(n=>`<button class="chip" data-a="krl" data-t="dv139" data-k="yolla" data-sc="${H}" data-n="${n}" ${orduSay()>=n+5?'':'disabled'}>📦 ${n} asker · ${g} gün<small>Ordundan ayrılır, yolda ${g} gün geçer.</small></button>`).join('')}</div></div>`;}
 if(d.yol.length)h+=`<div class="hargrup"><h5>🚚 Yoldaki müfrezeler</h5>${d.yol.map(x=>`<p class="note">${top(x.comp)} asker → ${esc(CITIES[x.c].ad)} · ${Math.max(0,x.bit-S.gun)} gün</p>`).join('')}</div>`;
 return h;}

function krlBolum(){const d=D();let h='<div class="hargrup"><h5>🛡 Garnizon ve devriye</h5>';const L=(typeof mulkler==='function'?mulkler():[]).filter(c=>own(c));
 if(!L.length)h+='<p class="note">Elinde şehir yok.</p>';
 L.forEach(c=>{let g=3;try{g=yolBilgi(c).g;}catch(e){}const gz=(S.mulk[c]&&S.mulk[c].garnizon)||0,p=d.pat[c];
  h+=`<p class="note"><b>${esc(CITIES[c].ad)}</b> · garnizon ${gz}${p?' · devriye '+top(p.comp||{})+' asker':''}</p>`;
  if(c!==S.sehir&&!S.aktif)h+=`<div class="chips">${[10,25].map(n=>`<button class="chip" data-a="krl" data-t="dv139" data-k="yolla" data-sc="${c}" data-n="${n}" ${orduSay()>=n+5?'':'disabled'}>📦 ${n} asker · ${g} gün</button>`).join('')}</div>`;});
 if(d.yol.length)h+=d.yol.map(x=>`<p class="note">🚚 ${top(x.comp)} asker → ${esc(CITIES[x.c].ad)} · ${Math.max(0,x.bit-S.gun)} gün</p>`).join('');
 {const p=d.pat[S.sehir];if(p&&!S.aktif)h+=`<div class="chips"><button class="chip" data-a="krl" data-t="dv139" data-k="cek">📯 ${esc(CITIES[S.sehir].ad)} devriyesini geri çağır<small>${top(p.comp||{})} asker orduya döner</small></button></div>`;}
 return h+'<p class="note">Asker toplamak için arenayı kullan.</p></div>';}
try{const _kk=krallikHTML;krallikHTML=function(){let h=_kk.apply(this,arguments);try{if((UI.krlSek||'ozet')==='ozet'){const b=krlBolum(),i=h.lastIndexOf('</div>');h=h.slice(0,i)+b+h.slice(i);}}catch(e){}return h;};}catch(e){}
const _kt=krlTik;
krlTik=function(a,b){const dd=b&&b.dataset;
 if(a==='krl'&&dd&&dd.t==='y85'&&['cep','ksat','kbSat','soygun','meydan','dovus'].indexOf(dd.k)>=0){const p=D().pat[S.sehir];if(p&&top(p.comp)>=10){const h0=(S.yeralti||{}).heat||0,r=_kt.apply(this,arguments);try{const y=S.yeralti;if(y&&y.heat>h0){const ek=Math.ceil(top(p.comp)/10);y.heat=cl(y.heat+ek,0,100);if(S.son)S.son.chg=(S.son.chg||[]).concat([['Devriye gördü: aranma +'+ek,false]]);}}catch(e){}return r;}}
 if(!(a==='krl'&&dd&&dd.t==='dv139'))return _kt.apply(this,arguments);
 const c=S.sehir,d=D();let m=null,chg=[];
 try{
  if(dd.k==='gonder'){const n=+dd.n;if(mesgul()||orduSay()<n+5)return true;const comp=al(n);let p=d.pat[c];if(!p)p=d.pat[c]={comp:{},bas:S.gun};Object.keys(comp).forEach(t=>p.comp[t]=(p.comp[t]||0)+comp[t]);m=`🛡 ${n} asker ${CITIES[c].ad} sokaklarında devriyeye çıktı.`;chg=[['Devriye +'+n,true]];}
  else if(dd.k==='cek'){const p=d.pat[c];if(!p||mesgul())return true;ver(p.comp);delete d.pat[c];m='📯 Devriye geri çağrıldı; askerler ordunun yanına döndü.';}
  else if(dd.k==='topla'){const t=dd.u,A=ASKERLER[t];if(TT.indexOf(t)<0||mesgul())return true;const {h:H}=havuz(c),n=10,ucret=A.pesin*n,sa=own(c),il=(S.lordIliski&&S.lordIliski[c])||0;
   if(!(sa||(il>=10&&nam()>=1))||H.n<n||S.para<ucret||orduSay()+n>cap())return true;
   S.para-=ucret;H.n-=n;askerEkle(t,n);
   if(sa){S.mulk[c].huzur=cl(S.mulk[c].huzur-1,0,100);chg.push(['Huzur −1',false]);}else if(il<60){S.lordIliski[c]=cl(il-1,0,100);chg.push(['Lord −1',false]);}
   m=`📯 ${CITIES[c].ad} halkından ${n} ${ad(c,t)} topladın (${ucret} akçe).`;chg.unshift(['Asker +'+n,true]);}
  else if(dd.k==='yolla'){const H=dd.sc,n=+dd.n;if(mesgul()||!own(H)||orduSay()<n+5)return true;let g=3;try{g=yolBilgi(H).g;}catch(e){}const comp=al(n);d.yol.push({c:H,comp,bit:S.gun+g});m=`📦 ${n} askerlik müfreze ${CITIES[H].ad} garnizonuna yola çıktı (${g} gün).`;chg=[['Müfreze yolda',true]];}
 }catch(e){if(window.console)console.error('dv139',e);}
 if(m)S.son={metin:m,chg};kaydet();render();return true;};
/* günlük/haftalık */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return r;const d=D();
 d.yol=d.yol.filter(x=>{if(S.gun<x.bit)return true;const n=top(x.comp);if(own(x.c)){S.mulk[x.c].garnizon+=n;const m=`📦 ${n} asker ${CITIES[x.c].ad} garnizonuna ulaştı.`;try{gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,60));}catch(e){}}else ver(x.comp);return false;});
 if(S.gun%7===6)Object.keys(d.pat).forEach(c=>{const p=d.pat[c],n=top(p.comp);if(!n){delete d.pat[c];return;}
  S.para=Math.max(0,S.para-n);
  if(own(c)){S.mulk[c].huzur=cl(S.mulk[c].huzur+Math.min(4,Math.ceil(n/12)),0,100);if(S.sokak130&&S.sokak130.k&&S.sokak130.k[c])S.sokak130.k[c]=Math.max(0,S.sokak130.k[c]-Math.ceil(n/4));}
  else{S.lordIliski[c]=cl((S.lordIliski[c]||0)+Math.min(4,Math.ceil(n/12)),0,100);}
  S.halkSev=cl((S.halkSev==null?50:S.halkSev)+n/60,0,100);
  const o=Math.random();
  if(o<.12){const g=20+Math.floor(Math.random()*40);S.para+=g;const m=`🛡 ${CITIES[c].ad} devriyesi bir yankesiciyi yakaladı; esnaf ${g} akçe armağan etti.`;try{S.raporlar.unshift({gun:S.gun,m});}catch(e){}}
  else if(o>.94&&n>=10){const t=Object.keys(p.comp).sort((a,b)=>tier(a)-tier(b)).find(t=>p.comp[t]>0);if(t){const k=Math.min(p.comp[t],2);p.comp[t]-=k;const m=`🗡 ${CITIES[c].ad} devriyesi karanlık sokakta pusuya düştü; ${k} asker öldü.`;try{gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,60));}catch(e){}}}});
 S.raporlar=(S.raporlar||[]).slice(0,14);}catch(e){if(window.console)console.error('dv139g',e);}return r;};}catch(e){}
})();

/* harita140: hafif, akıcı, dokunması kolay harita */
(function(){
if(typeof dunyaHTML!=='function')return;
try{ambiyansSVG=function(){return '';};}catch(e){}
const ZS=[1,1.6,2.4,3.4,5,6];
const _d=dunyaHTML;
dunyaHTML=function(){if(UI.harZoom===undefined&&!UI.harInit140){UI.harInit140=1;UI.harZoom=1.6;try{setTimeout(()=>{try{harKaydir();}catch(e){}},60);}catch(e){}}
 let h=_d.apply(this,arguments);try{
 {const z0=UI.harZoom||1;h=h.replace(/font-size:7\.4px/g,'font-size:'+(6.2/Math.pow(z0,0.7)).toFixed(2)+'px');if(z0<2)h=h.replace(/(class="lbl"[^>]*?style="font-size:[\d.]+px;)/g,'$1');}
 h=h.replace(/<ellipse class="a2cl"[^>]*\/>/g,'').replace(/<path class="a2kus"[^>]*\/>/g,'');
 h=h.replace(/<g opacity=".78"><animateMotion[\s\S]*?<\/path><\/g><\/g>/g,''); h=h.replace(/<animate [^>]*repeatCount="indefinite"\s*\/>/g,'');
 h=h.replace(/<div class="seg harzoom">[\s\S]*?<\/div>(?=<div class="lejant">)/,'');
 h=h.replace(/<div class="lejant">([\s\S]*?)<\/div>/,'<details class="lejant2"><summary>🎨 Renkler</summary><div class="lejant">$1</div></details>');
 h=h.replace(/<p class="note harnot">[\s\S]*?<\/p>/,'');
 h=h.replace('<div class="harhud">','<div class="harhud"><button data-a="har140" data-k="+" aria-label="Yakınlaş">＋</button><button data-a="har140" data-k="-" aria-label="Uzaklaş">－</button>');
}catch(e){if(window.console)console.error('hr140',e);}return h;};
if(typeof document==='undefined'||typeof document.createElement!=='function'||!document.head||!document.head.appendChild||typeof document.addEventListener!=='function')return;
const st=document.createElement('style');st.textContent=`.harkap{touch-action:pan-x pan-y;overscroll-behavior:contain}.harkap svg{shape-rendering:optimizeSpeed;-webkit-tap-highlight-color:transparent}
.harkap{max-height:64vh}.harhud{flex-direction:row!important;top:auto!important;bottom:8px;right:8px;gap:5px!important}.harhud button{min-width:38px;height:38px;font-size:17px;opacity:.9;background:rgba(14,10,6,.7)}
.tile{background:radial-gradient(120% 90% at 50% 0%,rgba(242,199,92,.24),rgba(20,14,8,.88));border:1px solid rgba(201,162,74,.55);box-shadow:inset 0 1px 0 rgba(255,236,170,.28),0 3px 9px #0008;transition:transform .12s}.tile:active{transform:scale(.97)}
.sehirsv{box-shadow:0 6px 18px #000a;filter:contrast(1.06) saturate(1.12)}.lejant2{margin:6px 14px}.lejant2 summary{font-size:12px;opacity:.8;padding:6px 0;cursor:pointer}`;document.head.appendChild(st);
const uyg=()=>S&&S.ekran==='oyun'&&S.mod==='dunya';
const zset=z=>{UI.harZoom=Math.max(1,Math.min(6,z));UI.harOto=false;render();try{kameraTakip(CITIES[S.hedef||S.sehir],true);}catch(e){}};
document.addEventListener('click',ev=>{try{
 const t=ev.target;if(!t||!t.closest||!uyg())return;
 const zb=t.closest('[data-a="har140"]');
 if(zb){ev.stopPropagation();ev.preventDefault();const z=UI.harZoom||1;let i=0;ZS.forEach((v,j)=>{if(Math.abs(v-z)<Math.abs(ZS[i]-z))i=j;});
  if(zb.dataset.k==='+'){const n=ZS.find(v=>v>z+0.05);if(n)zset(n);}else{const n=[...ZS].reverse().find(v=>v<z-0.05);if(n)zset(n);}return;}
 if(S.aktif||S.enc||S.savas)return;
 const sv=t.closest('.harkap svg');if(!sv||t.closest('.koy,[data-a],[data-y],.chip'))return;
 const r=sv.getBoundingClientRect();if(!r.width)return;const k=r.width/320,px=(ev.clientX-r.left)/k,py=(ev.clientY-r.top)/k;
 let best=null,bd=1e9;const lim=30/k;
 Object.keys(CITIES).forEach(c=>{const d=Math.hypot(CITIES[c].x-px,CITIES[c].y-py);if(d<bd){bd=d;best={c};}});
 try{if((UI.harZoom||1)>=2&&typeof YER==='object')Object.keys(YER).forEach(y=>{const o=YER[y];if(!o||o.x===undefined)return;const d=Math.hypot(o.x-px,o.y-py)*1.15;if(d<bd){bd=d;best={y};}});}catch(e){}
 if(!best||bd>lim)return;
 if(best.c){let n2=1e9;Object.keys(CITIES).forEach(c=>{if(c===best.c)return;const d=Math.hypot(CITIES[c].x-px,CITIES[c].y-py);if(d<n2)n2=d;});
  if((UI.harZoom||1)<2.4&&(n2-bd)*k<10&&n2*k<26){ev.stopPropagation();ev.preventDefault();UI.harZoom=Math.min(6,Math.max(2.4,(UI.harZoom||1)*1.8));UI.harOto=false;render();try{kameraTakip({x:px,y:py},true);}catch(e){}toast('🔍 Şehirler yakın; yaklaştırdım, tekrar dokun.');return;}}
 ev.stopPropagation();ev.preventDefault();
 if(best.c){if(best.c===S.sehir)return;S.hedef=best.c;S.hedefYer=null;}else{S.hedefYer=best.y;S.hedef=null;}
 UI.erzakUyari=null;kaydet();render();try{yolPaneleKaydir();}catch(e){}
}catch(e){}},true);
/* iki parmakla yakınlaştır */
let P=null;const dst=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
document.addEventListener('touchstart',e=>{try{if(e.touches.length!==2||!uyg()||S.aktif)return;const k=e.target.closest&&e.target.closest('.harkap');if(!k)return;P={k,d:dst(e),z:UI.harZoom||1,zz:UI.harZoom||1};}catch(x){}},{passive:true});
document.addEventListener('touchmove',e=>{try{if(!P||e.touches.length!==2)return;e.preventDefault();const z=Math.max(1,Math.min(6,P.z*dst(e)/P.d)),sv=P.k.querySelector('svg');if(!sv)return;
 const mx=(e.touches[0].clientX+e.touches[1].clientX)/2,my=(e.touches[0].clientY+e.touches[1].clientY)/2,kr=P.k.getBoundingClientRect(),ox=mx-kr.left,oy=my-kr.top,
 fx=(P.k.scrollLeft+ox)/sv.getBoundingClientRect().width,fy=(P.k.scrollTop+oy)/sv.getBoundingClientRect().height;
 sv.style.width=(z*100)+'%';const nr=sv.getBoundingClientRect();P.k.scrollLeft=fx*nr.width-ox;P.k.scrollTop=fy*nr.height-oy;P.zz=z;}catch(x){}},{passive:false});
const bit=()=>{try{if(!P)return;const z=P.zz;P=null;UI.harZoom=z;UI.harOto=false;render();}catch(x){P=null;}};
document.addEventListener('touchend',e=>{if(P&&e.touches.length<2)bit();},{passive:true});
document.addEventListener('touchcancel',()=>{P=null;},{passive:true});
})();

/* ADIM 141: ELE GEÇİRİLEN KALELER — kale içi menü, revir, haftalık gider */
(function(){
if(typeof window==='undefined'||window.__kale141)return;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const K=()=>{S.kale141=S.kale141||{k:{}};S.kale141.k=S.kale141.k||{};return S.kale141.k;};
const ids=()=>Object.keys(K());
const mesgul=()=>S.aktif||S.savas||S.duello||S.enc;
const REV=[['Revir yok',0],['Küçük revir',400],['Hekim odası',800],['Şifahane kanadı',1500]];
const gider=k=>Math.round((40+k.gar*2+k.rev*30+(k.sur<50?10:0))*(((S.okunan||[]).includes('pacioli'))?.85:1));
window.__kale141={ok:()=>{try{return ids().length>0;}catch(e){return false;}}};
/* kale düşünce sahiplen */
try{const _kz=kusZafer;kusZafer=function(){let k0=null;try{const Q=S.kusatma;if(Q&&!Q.sehir){const g=(S.gorevler||[]).find(x=>x.id===Q.id);k0={id:'k'+Q.id,ad:Q.ad,yakin:g&&g.sehir||S.sehir,gar:Math.max(10,Math.round((Q.ilk||30)*.3)),sur:Math.max(30,Math.round(Q.sur||50)),rev:0,gun:S.gun};}}catch(e){}
 const r=_kz.apply(this,arguments);try{if(k0){K()[k0.id]=k0;r&&0;S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m:`🏰 ${k0.ad} artık senin; Krallık sekmesinde “Kalelerim”den yönetebilirsin. Haftalık gider: ${fm(gider(k0))} akçe.`});}}catch(e){}return r;};}catch(e){}
function kaleSVG(k){const r=k.sur;const h=`<svg viewBox="0 0 120 60" style="width:100%;height:70px;display:block"><rect width="120" height="60" fill="#2a2418"/><path d="M0 46 Q30 38 60 44 T120 40 V60 H0Z" fill="#3a3420"/><g fill="#8a7a5a" stroke="#2a1d10" stroke-width=".8"><rect x="22" y="22" width="76" height="26"/><rect x="14" y="14" width="16" height="34"/><rect x="90" y="14" width="16" height="34"/><rect x="48" y="10" width="24" height="38"/></g><g fill="#2a1d10"><path d="M54 48 V38 a6 6 0 0 1 12 0 V48Z"/><rect x="18" y="24" width="3" height="6"/><rect x="99" y="24" width="3" height="6"/><rect x="58" y="20" width="4" height="7"/></g><g fill="#8a7a5a" stroke="#2a1d10" stroke-width=".6"><path d="M14 14 h4 v-3 h3 v3 h4 v-3 h3 v3 h2 v0 h-16Z"/><path d="M90 14 h4 v-3 h3 v3 h4 v-3 h3 v3 h2 h-16Z"/><path d="M48 10 h5 v-3 h3 v3 h4 v-3 h3 v3 h5Z"/></g><path d="M60 10 V2 l9 3 -9 3" fill="#c0402a"/>${r<50?'<path d="M30 30 l8 6 -3 8" stroke="#1a120a" stroke-width="1.2" fill="none"/>':''}</svg>`;return h;}
function kartlar(){const a=ids();if(!a.length)return '';let h='<div class="hargrup"><h5>🏰 Kalelerim</h5><p class="note">Şehir kadar gelir getirmezler ama sınırı tutar, asker barındırır, yaralıyı iyileştirir. Her kalenin haftalık gideri var (geçiş parasıyla kısmen karşılanır); akçe yetmezse garnizon dağılır, surlar çöker.</p>';
 const dis=mesgul()?'disabled':'';
 a.forEach(id=>{const k=K()[id],yk=S.sehir===k.yakin,E=k.rev;
  h+=`<div class="elitsec" style="margin:8px 0">${kaleSVG(k)}<p><b>${esc(k.ad)}</b> · yakın şehir: ${esc((CITIES[k.yakin]||{ad:'—'}).ad)}</p>
  <p class="note">Garnizon <b>${k.gar}</b> · Surlar <b>%${k.sur}</b> · ${REV[E][0]} · Haftalık gider <b>${fm(gider(k))}</b> akçe</p><div class="chips"><button class="chip" data-a="krl" data-t="kl141" data-k="gir" data-id="${id}" ${dis}>🏰 Kaleye gir<small>Avlu, kışla, revir, burç.</small></button>
  <button class="chip" data-a="krl" data-t="kl141" data-k="gar" data-id="${id}" ${(dis||orduSay()<15)?'disabled':''}>👥 10 asker bırak<small>Ordundan kaleye geçer.</small></button>
  <button class="chip" data-a="krl" data-t="kl141" data-k="al" data-id="${id}" ${(dis||k.gar<=10)?'disabled':''}>📤 10 asker al<small>Garnizondan ordunun yanına.</small></button>
  <button class="chip" data-a="krl" data-t="kl141" data-k="sur" data-id="${id}" ${(dis||k.sur>=100||S.para<300)?'disabled':''}>🧱 Surları onar · 300 akçe<small>Surlar +20.</small></button>
  ${E<3?`<button class="chip" data-a="krl" data-t="kl141" data-k="revYap" data-id="${id}" ${(dis||S.para<REV[E+1][1])?'disabled':''}>🩺 ${REV[E+1][0]} · ${fm(REV[E+1][1])} akçe<small>Haftalık gider +30.</small></button>`:''}
  ${E>=1?`<button class="chip" data-a="krl" data-t="kl141" data-k="tedavi" data-id="${id}" ${(dis||!yk||S.para<30||(S.can??100)>=100)?'disabled':''}>🛏 Revirde dinlen · 30 akçe<small>${yk?'Can +'+(20+E*15)+'.':'Yakın şehirde olmalısın.'}</small></button>`:''}
  <button class="chip" data-a="krl" data-t="kl141" data-k="terk" data-id="${id}" ${dis}>🚪 Kaleyi bırak<small>Gider biter, garnizon ordunun yanına döner.</small></button></div></div>`;});
 return h+'</div>';}
try{const _kk=krallikHTML;krallikHTML=function(){let h;try{h=_kk.apply(this,arguments);}catch(e){h='';}
 try{if(!ids().length)return h;const b=kartlar();
  if(!h||h.indexOf('<div class="win">')<0||!(typeof mulkler==='function'&&mulkler().length))return `<div class="win"><h3>❖ Krallığım</h3>${b}</div>`;
  if((UI.krlSek||'ozet')==='ozet'){const i=h.lastIndexOf('</div>');h=h.slice(0,i)+b+h.slice(i);}}catch(e){if(window.console)console.error('kl141',e);}return h;};}catch(e){}
