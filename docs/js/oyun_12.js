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

function krlBolum(){const d=D();let h='<div class="hargrup"><h4>🛡 Garnizon ve devriye</h4>';const L=(typeof mulkler==='function'?mulkler():[]).filter(c=>own(c));
 if(!L.length)h+='<p class="note">Elinde şehir yok.</p>';
 /* tek ekran: en zayıf dört şehir yazılır, bulunduğun şehir hep görünür */
 const zy=L.slice().sort((a,b)=>(b===S.sehir)-(a===S.sehir)||((S.mulk[a]||{}).garnizon||0)-((S.mulk[b]||{}).garnizon||0)),gos=zy.slice(0,4);
 gos.forEach(c=>{let g=3;try{g=yolBilgi(c).g;}catch(e){}const gz=(S.mulk[c]&&S.mulk[c].garnizon)||0,p=d.pat[c];h+='<div class="gr139">';
  h+=`<p class="note"><b>${esc(CITIES[c].ad)}</b> · garnizon ${gz}${p?' · devriye '+top(p.comp||{})+' asker':''}</p>`;
  if(c!==S.sehir&&!S.aktif)h+=`<div class="chips">${[10,25].map(n=>`<button class="chip" data-a="krl" data-t="dv139" data-k="yolla" data-sc="${c}" data-n="${n}" ${orduSay()>=n+5?'':'disabled'}>${n} asker · ${g} gün</button>`).join('')}</div>`;h+='</div>';});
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
   if(sa){S.mulk[c].huzur=cl(S.mulk[c].huzur-1,0,100);chg.push(['Huzur −1',false]);}else if(il<60){S.lordIliski[c]=cl(il-1,-100,100);chg.push(['Lord −1',false]);}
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
  else{S.lordIliski[c]=cl((S.lordIliski[c]||0)+Math.min(4,Math.ceil(n/12)),-100,100);}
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
.sehirsv{box-shadow:0 6px 18px #000a;filter:contrast(1.06) saturate(1.12)}.lejant2{margin:6px 14px}.lejant2 summary{font-size:13px;opacity:.8;padding:6px 0;cursor:pointer}`;document.head.appendChild(st);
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
function kartlar(){const a=ids();if(!a.length)return '';let h='<div class="hargrup"><h4>🏰 Kalelerim</h4><p class="note">Şehir kadar gelir getirmezler ama sınırı tutar, asker barındırır, yaralıyı iyileştirir. Her kalenin haftalık gideri var (geçiş parasıyla kısmen karşılanır); akçe yetmezse garnizon dağılır, surlar çöker.</p>';
 const dis=mesgul()?'disabled':'';
 a.forEach(id=>{const k=K()[id],yk=S.sehir===k.yakin,E=k.rev;
  h+=`<div class="elitsec" style="margin:8px 0">${kaleSVG(k)}<p><b>${esc(k.ad)}</b> · yakın şehir: ${esc((CITIES[k.yakin]||{ad:'—'}).ad)}</p>
  <p class="note">Garnizon <b>${k.gar}</b> · Surlar <b>%${k.sur}</b> · ${REV[E][0]} · Haftalık gider <b>${fm(gider(k))}</b> akçe</p><div class="chips"><button class="chip" data-a="krl" data-t="kl141" data-k="gir" data-id="${id}" ${dis}>🏰 Kaleye gir<small>Avlu, kışla, revir, burç.</small></button>
  <button class="chip" data-a="krl" data-t="kl141" data-k="gar" data-id="${id}" ${(dis||orduSay()<15)?'disabled':''}>👥 10 asker bırak<small>Ordundan kaleye geçer.</small></button>
  <button class="chip" data-a="krl" data-t="kl141" data-k="al" data-id="${id}" ${(dis||k.gar<=10)?'disabled':''}>📤 10 asker al<small>Garnizondan ordunun yanına.</small></button>
  <button class="chip" data-a="krl" data-t="kl141" data-k="sur" data-id="${id}" ${(dis||k.sur>=100||S.para<300)?'disabled':''}>🧱 Surları onar · 300 akçe<small>Surlar +20.</small></button>
  ${E<3?`<button class="chip" data-a="krl" data-t="kl141" data-k="revYap" data-id="${id}" ${(dis||S.para<REV[E+1][1])?'disabled':''}>🩺 ${REV[E+1][0]} · ${fm(REV[E+1][1])} akçe<small>Haftalık gider +30.</small></button>`:''}
  ${E>=1?`<button class="chip" data-a="krl" data-t="kl141" data-k="tedavi" data-id="${id}" ${(dis||!yk||S.para<30||(S.can??100)>=100)?'disabled':''}>🛏 Revirde dinlen · 30 akçe<small>${yk?'Can +'+(20+E*15)+'.':'Yakın şehirde olmalısın.'}</small></button>`:''}
  <button class="chip" data-a="krl" data-t="kl141" data-k="terk" data-id="${id}" ${dis}>🚪 Kaleyi bırak<small>${k.gar>Math.max(0,cap()-orduSay())?`Gider biter. Orduna yalnız ${Math.max(0,cap()-orduSay())} asker sığar, gerisi evine döner.`:'Gider biter, garnizon ordunun yanına döner.'}</small></button></div></div>`;});
 return h+'</div>';}
try{const _kk=krallikHTML;krallikHTML=function(){let h;try{h=_kk.apply(this,arguments);}catch(e){h='';}
 try{if(!ids().length)return h;const b=kartlar();
  if(!h||h.indexOf('<div class="win">')<0||!(typeof mulkler==='function'&&mulkler().length))return `<div class="win"><h3>❖ Krallığım</h3>${b}</div>`;
  if((UI.krlSek||'ozet')==='ozet'){const i=h.lastIndexOf('</div>');h=h.slice(0,i)+b+h.slice(i);}}catch(e){if(window.console)console.error('kl141',e);}return h;};}catch(e){}

/* ===== KALE İÇİ GÖRÜNÜM: şehirden ayrı, taş avlu ===== */
const PAN=[['kisla','⚔','Kışla'],['revir','🩺','Revir'],['burc','🧱','Burç ve sur'],['hazine','📜','Defter']];
function avluSVG(k,id){const n=Math.min(k.gar,14),sur=k.sur,E=k.rev,R=x=>hsh('kv'+id+x);
 const asker=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="9" rx="4" ry="1.3" fill="#000" opacity=".35"/><rect x="-2.6" y="1" width="2" height="8" fill="#2a2a34"/><rect x=".6" y="1" width="2" height="8" fill="#2a2a34"/><path d="M-3.6 -4 h7.2 l.8 6 h-8.8Z" fill="${c||'#b03a2a'}" stroke="#2a1410" stroke-width=".5"/><rect x="-3.6" y="1" width="7.2" height="1.1" fill="#4a3a22"/><circle cy="-6.2" r="2.6" fill="#d9b58e"/><path d="M-3 -6.5 a3 3.4 0 0 1 6 0 v1 h-6Z" fill="#8a8a96" stroke="#2a2a34" stroke-width=".4"/><line x1="5" y1="-12" x2="5" y2="9" stroke="#6a5030" stroke-width=".9"/><path d="M5 -12 l-1.3 3.5 h2.6Z" fill="#cfd2d8"/></g>`;
 let s=`<svg class="kaleiv" viewBox="0 -22 360 252" style="width:100%;display:block;border-radius:12px;border:1px solid #6a5a3a;box-shadow:0 4px 18px #000a"><defs>
 <linearGradient id="kg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1226"/><stop offset=".55" stop-color="#2a2a4a"/><stop offset=".85" stop-color="#8a5a4a"/><stop offset="1" stop-color="#d89a5a"/></linearGradient>
 <linearGradient id="kg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a6258"/><stop offset="1" stop-color="#2e2a26"/></linearGradient>
 <linearGradient id="kg3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a4640"/><stop offset=".5" stop-color="#8a8478"/><stop offset="1" stop-color="#4a4640"/></linearGradient>
 <linearGradient id="kg4" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3a24"/><stop offset=".5" stop-color="#9a6a3a"/><stop offset="1" stop-color="#5a3a24"/></linearGradient>
 <radialGradient id="kgm" ><stop offset="0" stop-color="#fff7d8"/><stop offset=".4" stop-color="#fff7d8" stop-opacity=".35"/><stop offset="1" stop-color="#fff7d8" stop-opacity="0"/></radialGradient>
 <radialGradient id="kgt"><stop offset="0" stop-color="#ffb347" stop-opacity=".85"/><stop offset="1" stop-color="#ff7a20" stop-opacity="0"/></radialGradient>
 <radialGradient id="kgv" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
 <linearGradient id="kgs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a30" stop-opacity="0"/><stop offset="1" stop-color="#16141a" stop-opacity=".9"/></linearGradient>
 <pattern id="kpt" width="14" height="7" patternUnits="userSpaceOnUse"><rect width="14" height="7" fill="#7a746a"/><path d="M0 .4H14M0 3.9H14M3 .4V3.9M10 3.9V7.4" stroke="#4a463f" stroke-width=".7" fill="none"/><rect x="1" y="1" width="5" height="1.4" fill="#948c80" opacity=".35"/></pattern>
 <pattern id="kpz" width="18" height="9" patternUnits="userSpaceOnUse"><rect width="18" height="9" fill="#4e4a44"/><path d="M0 .5H18M0 5H18M4 .5V5M13 5V9.5" stroke="#2c2926" stroke-width=".8" fill="none"/></pattern>
 </defs><rect y="-22" width="360" height="252" fill="url(#kg1)"/>`;
 for(let i=0;i<34;i++){s+=`<circle cx="${R('s'+i)%360}" cy="${(R('y'+i)>>5)%70}" r="${.4+(i%3)*.3}" fill="#fff" opacity="${.35+(i%4)*.15}"/>`;}
 s+='<circle cx="296" cy="32" r="30" fill="url(#kgm)"/><circle cx="296" cy="32" r="10" fill="#fdf3cc"/><circle cx="300" cy="29" r="2.2" fill="#e0d6a8" opacity=".7"/><circle cx="292" cy="36" r="1.6" fill="#e0d6a8" opacity=".6"/>';
 s+='<path d="M0 118 L30 92 L58 108 L94 78 L132 104 L170 84 L214 110 L250 88 L292 108 L330 82 L360 100 V140 H0Z" fill="#3a3550" opacity=".85"/><path d="M0 130 L40 108 L80 124 L130 100 L176 122 L226 104 L270 124 L320 106 L360 120 V150 H0Z" fill="#2a2640"/>';
 /* arka sur */
 s+='<g><rect x="0" y="92" width="360" height="62" fill="url(#kpt)"/><rect x="0" y="92" width="360" height="62" fill="url(#kgs)" opacity=".5"/>';
 for(let x=0;x<360;x+=15)s+=`<rect x="${x+1.5}" y="82" width="10.5" height="11" fill="url(#kpt)" stroke="#3a362f" stroke-width=".7"/>`;
 s+='<rect x="0" y="92" width="360" height="3" fill="#2e2a24"/></g>';
 /* yuvarlak kuleler (kenar) */
 const kule=(x,y,w,h)=>`<g><rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" fill="url(#kg3)" stroke="#1a1814" stroke-width="1"/><rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" fill="url(#kpt)" opacity=".35"/><path d="M${x-w/2-3} ${y} h${w+6} v-5 h-5 v3.5 h-4 v-3.5 h-5 v3.5 h-4 v-3.5 h-5 v3.5 h-${w-9}Z" fill="#8a8478" stroke="#1a1814" stroke-width=".8"/><rect x="${x-1.6}" y="${y+16}" width="3.2" height="10" rx="1.4" fill="#1a1408"/><rect x="${x-1.6}" y="${y+16}" width="3.2" height="10" rx="1.4" fill="#ffc45a" opacity=".85"/><rect x="${x-1.6}" y="${y+40}" width="3.2" height="10" rx="1.4" fill="#ffc45a" opacity=".6"/></g>`;
 s+=kule(24,66,34,90)+kule(336,66,34,90)+kule(96,78,26,76)+kule(264,78,26,76);
 /* ana kule (donjon) */
 s+='<g><rect x="140" y="30" width="80" height="124" fill="url(#kg3)" stroke="#1a1814" stroke-width="1.2"/><rect x="140" y="30" width="80" height="124" fill="url(#kpt)" opacity=".4"/><path d="M134 30 h92 v-7 h-7 v5 h-6 v-5 h-7 v5 h-6 v-5 h-7 v5 h-6 v-5 h-7 v5 h-6 v-5 h-7 v5 h-6 v-5 h-7 v5 h-6 v-5 h-7Z" fill="#9a9488" stroke="#1a1814" stroke-width=".9"/><path d="M146 22 L180 -4 L214 22Z" fill="#7a2c24" stroke="#1a1814" stroke-width="1"/><path d="M180 -4 L180 -16" stroke="#3a2a1a" stroke-width="1.6"/><path d="M180 -16 l22 5 -22 5Z" fill="#c0392b" stroke="#5a1a12" stroke-width=".6"/><path d="M180 -14 l12 2.4 -12 2.4Z" fill="#e6b84a" opacity=".85"/>';
 [[160,46],[200,46],[160,76],[200,76]].forEach(([x,y])=>{s+=`<path d="M${x-4} ${y+11} v-8 a4 4 0 0 1 8 0 v8Z" fill="#1a1408" stroke="#2a2218" stroke-width=".8"/><path d="M${x-3} ${y+10} v-6.5 a3 3 0 0 1 6 0 v6.5Z" fill="#ffc45a" opacity=".9"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y+10}" stroke="#6a4a22" stroke-width=".6"/>`;});
 s+='<path d="M166 154 V132 a14 14 0 0 1 28 0 V154Z" fill="#17120c" stroke="#2a2218" stroke-width="1.2"/>';
 for(let x=170;x<=190;x+=5)s+=`<line x1="${x}" y1="118" x2="${x}" y2="154" stroke="#5a4a38" stroke-width="1.1"/>`;
 s+='<line x1="166" y1="132" x2="194" y2="132" stroke="#5a4a38" stroke-width="1"/><line x1="166" y1="142" x2="194" y2="142" stroke="#5a4a38" stroke-width="1"/><rect x="160" y="150" width="40" height="5" fill="#5a564e"/></g>';
 /* zemin */
 s+='<path d="M0 154 H360 V230 H0Z" fill="url(#kg2)"/><path d="M0 154 H360 V230 H0Z" fill="url(#kpz)" opacity=".55"/>';
 for(let i=1;i<7;i++){const y=154+i*i*1.65;s+=`<line x1="0" y1="${y}" x2="360" y2="${y}" stroke="#16141a" stroke-width="${.4+i*.12}" opacity=".35"/>`;}
 for(let i=-6;i<=6;i++){s+=`<line x1="${180+i*8}" y1="154" x2="${180+i*34}" y2="230" stroke="#16141a" stroke-width=".5" opacity=".3"/>`;}
 /* sur hasarı */
 if(sur<65)s+='<path d="M60 92 l7 16 -5 14 8 18 -3 10" stroke="#0c0a08" stroke-width="2" fill="none" stroke-linecap="round"/>';
 if(sur<40)s+='<path d="M300 92 l-6 18 6 14 -4 14" stroke="#0c0a08" stroke-width="2" fill="none"/><path d="M110 92 h22 v14 h-12 v-6 h-10Z" fill="#17141a"/>';
 if(sur<20)s+='<path d="M0 154 q20 -8 40 0 q20 -6 40 0" fill="#3a362f" opacity=".7"/>';
 /* kuyu */
 s+='<g><ellipse cx="180" cy="196" rx="15" ry="5.5" fill="#222" opacity=".5"/><path d="M165 190 v8 a15 5.5 0 0 0 30 0 v-8Z" fill="#6a645a" stroke="#1a1814" stroke-width=".9"/><ellipse cx="180" cy="190" rx="15" ry="5.5" fill="#8a8478" stroke="#1a1814" stroke-width=".9"/><ellipse cx="180" cy="190" rx="11" ry="3.6" fill="#0c1a26"/><path d="M168 190 V176 M192 190 V176" stroke="#4a3a22" stroke-width="1.6"/><path d="M166 176 h28 l-14 -7Z" fill="#5a3a24" stroke="#1a1814" stroke-width=".7"/></g>';
 /* bina yardımcı */
 const bina=(p,inner,lx,ly,ad,on)=>`<g class="bina" data-a="krl" data-t="kl141" data-k="p" data-p="${p}" data-id="${id}">${inner}<g transform="translate(${lx} ${ly})"><rect x="-22" y="-7" width="44" height="12" rx="6" fill="#120e08" fill-opacity=".85" stroke="${on?'#f2c75c':'#8a6a32'}" stroke-width="${on?1.4:.8}"/><text y="2" text-anchor="middle" font-size="7.4" fill="${on?'#ffe49a':'#e8d8a8'}" font-family="Georgia,serif" font-weight="bold">${ad}</text></g></g>`;
 const aktif=S.kale141&&S.kale141.p||'kisla';
 /* kışla */
 const kisla=`<g><ellipse cx="52" cy="206" rx="46" ry="6" fill="#000" opacity=".35"/><rect x="14" y="160" width="76" height="44" fill="#8a7658" stroke="#2a1d10" stroke-width="1.2"/><path d="M14 174 h76 M14 188 h76 M34 160 v44 M52 160 v44 M70 160 v44" stroke="#4a3418" stroke-width="2"/><path d="M14 174 L34 160 M34 174 L14 160 M52 174 L70 160 M70 174 L52 160 M34 188 L52 174 M52 188 L34 174" stroke="#4a3418" stroke-width="1.4" opacity=".8"/><path d="M8 162 L52 138 L96 162Z" fill="#8a3a2a" stroke="#2a1410" stroke-width="1.2"/><path d="M8 162 L52 138 L96 162" fill="none" stroke="#c0654a" stroke-width=".8" opacity=".6"/><rect x="42" y="176" width="20" height="28" rx="2" fill="#2a1a0e" stroke="#1a1008"/><rect x="18" y="168" width="11" height="10" fill="#ffc45a" opacity=".8" stroke="#2a1d10"/><rect x="75" y="168" width="11" height="10" fill="#ffc45a" opacity=".8" stroke="#2a1d10"/><path d="M60 150 l-10 8 M50 150 l10 8" stroke="#cfd2d8" stroke-width="1.6"/><circle cx="55" cy="154" r="2" fill="#e6b84a"/><rect x="92" y="188" width="3" height="16" fill="#5a3a22"/><rect x="100" y="188" width="3" height="16" fill="#5a3a22"/><path d="M90 192 h16" stroke="#5a3a22" stroke-width="2"/><path d="M93 178 v14 M101 178 v14" stroke="#cfd2d8" stroke-width="1.2"/></g>`;
 s+=bina('kisla',kisla,52,222,'⚔ Kışla',aktif==='kisla');
 /* revir çadırı */
 const rv=E>0;const revir=`<g><ellipse cx="300" cy="212" rx="40" ry="6" fill="#000" opacity=".35"/><path d="M262 208 L300 160 L338 208Z" fill="${rv?'#e8e0c8':'#8a8274'}" stroke="#2a2418" stroke-width="1.2"/><path d="M300 160 L284 208 M300 160 L316 208" stroke="#2a2418" stroke-width=".7" opacity=".6"/><path d="M290 208 L300 184 L310 208Z" fill="#17120c"/>${rv?'<g transform="translate(300 176)"><rect x="-1.8" y="-5" width="3.6" height="10" fill="#c0392b"/><rect x="-5" y="-1.8" width="10" height="3.6" fill="#c0392b"/></g>':'<text x="300" y="180" text-anchor="middle" font-size="9" fill="#2a2418">?</text>'}<line x1="300" y1="160" x2="300" y2="150" stroke="#4a3a22" stroke-width="1.6"/><path d="M300 150 l10 3 -10 3Z" fill="${rv?'#3a8a4a':'#6a6a62'}"/>${rv?'<ellipse cx="270" cy="196" rx="7" ry="6" fill="url(#kgt)"/><rect x="268" y="192" width="4" height="8" fill="#4a3a22"/><ellipse cx="270" cy="192" rx="2" ry="3" fill="#ffd27a"/>':''}${rv?'<rect x="320" y="198" width="16" height="7" fill="#c8b890" stroke="#2a2418" stroke-width=".6"/><rect x="320" y="195" width="6" height="4" fill="#f2f2e8"/>':''}</g>`;
 s+=bina('revir',revir,300,222,'🩺 Revir',aktif==='revir');
 /* burç (sağ ön) */
 const burc=`<g><ellipse cx="236" cy="190" rx="22" ry="4" fill="#000" opacity=".3"/><rect x="220" y="150" width="32" height="40" fill="url(#kg3)" stroke="#1a1814" stroke-width="1"/><rect x="220" y="150" width="32" height="40" fill="url(#kpt)" opacity=".4"/><path d="M216 150 h40 v-6 h-5 v4 h-5 v-4 h-5 v4 h-5 v-4 h-5 v4 h-5 v-4 h-5Z" fill="#8a8478" stroke="#1a1814" stroke-width=".8"/><path d="M228 144 l12 -9 l6 3" stroke="#5a3a22" stroke-width="2.2" fill="none"/><path d="M226 145 q10 -10 20 -2" stroke="#8a6a3a" stroke-width="1.2" fill="none"/><rect x="232" y="168" width="8" height="22" rx="4" fill="#17120c"/></g>`;
 s+=bina('burc',burc,236,206,'🧱 Burç',aktif==='burc');
 /* defter: yazıhane kapısı + levha, donjonun solu */
 const def=`<g><ellipse cx="128" cy="200" rx="22" ry="4" fill="#000" opacity=".3"/><rect x="108" y="170" width="40" height="30" rx="2" fill="#7a5a34" stroke="#2a1d10" stroke-width="1.1"/><path d="M108 170 L128 154 L148 170Z" fill="#5a3a24" stroke="#2a1d10" stroke-width="1"/><rect x="121" y="180" width="14" height="20" rx="1.5" fill="#2a1a0e"/><rect x="112" y="176" width="8" height="8" fill="#ffc45a" opacity=".8"/><path d="M137 178 q5 -4 9 0 v8 q-4 3 -9 0Z" fill="#e8d8a8" stroke="#2a1d10" stroke-width=".7"/><path d="M139 181 h5 M139 184 h5" stroke="#6a4a22" stroke-width=".6"/></g>`;
 s+=bina('hazine',def,128,215,'📜 Defter',aktif==='hazine');
 /* meşale ışıkları */
 [[160,136],[200,136],[8,160],[352,160]].forEach(([x,y])=>{s+=`<circle cx="${x}" cy="${y+6}" r="26" fill="url(#kgt)" opacity=".75"/><rect x="${x-1}" y="${y}" width="2" height="12" fill="#4a3a22"/><path class="kmes" d="M${x} ${y-9} q5 6 0 11 q-5 -5 0 -11Z" fill="#ffb040"/><path d="M${x} ${y-6} q2.4 3 0 6 q-2.4 -3 0 -6Z" fill="#fff0a0"/>`;});
 /* askerler */
 for(let i=0;i<Math.min(n,6);i++)s+=asker(20+i*24,100,.62,'#a03a2a').replace('translate(','translate(');
 const pos=[[158,172],[202,172],[160,206],[200,206],[262,190],[104,194]];
 for(let i=0;i<Math.min(Math.max(0,n-6),pos.length);i++)s+=asker(pos[i][0],pos[i][1],.95,i%2?'#b03a2a':'#a03a2a');
 /* sis ve vinyet */
 s+='<rect y="150" width="360" height="20" fill="#9aa0b8" opacity=".08"/><rect y="-22" width="360" height="252" fill="url(#kgv)" pointer-events="none"/></svg>';
 return s;}
function panelIc(k,id){const dis=mesgul()?'disabled':'',p=(S.kale141.p||'kisla'),E=k.rev,yk=S.sehir===k.yakin;let h='';
 if(p==='kisla')h=`<p class="note">Garnizon <b>${k.gar}</b> asker. Haftalık yük: ${fm(k.gar*2)} akçe. Ordun şu an ${orduSay()}.</p><div class="chips"><button class="chip" data-a="krl" data-t="kl141" data-k="gar" data-id="${id}" ${(dis||orduSay()<15)?'disabled':''}>👥 10 asker bırak</button><button class="chip" data-a="krl" data-t="kl141" data-k="al" data-id="${id}" ${(dis||k.gar<=10||orduSay()+10>cap())?'disabled':''}>📤 10 asker al</button></div>`;
 else if(p==='revir')h=`<p class="note">${REV[E][0]}. ${E?`Burada dinlenince can +${20+E*15} (30 akçe).`:'Henüz revir yok; yaralıyı sarmak için bir hekim odası kurulmalı.'}${E&&!yk?' Dinlenmek için '+esc((CITIES[k.yakin]||{ad:'yakın şehir'}).ad)+' şehrinde olmalısın.':''}</p><div class="chips">${E<3?`<button class="chip" data-a="krl" data-t="kl141" data-k="revYap" data-id="${id}" ${(dis||S.para<REV[E+1][1])?'disabled':''}>🩺 ${REV[E+1][0]} · ${fm(REV[E+1][1])} akçe<small>Haftalık gider +30.</small></button>`:'<span class="note">En üst kademe.</span>'}${E>=1?`<button class="chip" data-a="krl" data-t="kl141" data-k="tedavi" data-id="${id}" ${(dis||!yk||S.para<30||(S.can??100)>=100)?'disabled':''}>🛏 Dinlen · 30 akçe</button>`:''}</div>`;
 else if(p==='burc')h=`<p class="note">Surlar %${k.sur}. ${k.sur<50?'Çatlaklar büyüyor; gider de artıyor.':'Surlar sağlam.'}</p><div class="chips"><button class="chip" data-a="krl" data-t="kl141" data-k="sur" data-id="${id}" ${(dis||k.sur>=100||S.para<300)?'disabled':''}>🧱 Onar · 300 akçe<small>Sur +20.</small></button></div>`;
 else h=`<p class="note">Haftalık gider <b>${fm(gider(k))}</b> akçe: temel 40, askerler ${k.gar*2}, revir ${k.rev*30}${k.sur<50?', bakımsız sur 10':''}. Ödenmezse askerler kaçar.</p><div class="chips"><button class="chip" data-a="krl" data-t="kl141" data-k="terk" data-id="${id}" ${dis}>🚪 Kaleyi bırak</button></div>`;
 return h;}
function kaleIcHTML(id){const k=K()[id];S.kale141.p=S.kale141.p||'kisla';
 return `<div class="win"><h3>🏰 ${esc(k.ad)}</h3>${avluSVG(k,id)}<div class="seg">${PAN.map(([a,i,t])=>`<button class="${S.kale141.p===a?'on':''}" data-a="krl" data-t="kl141" data-k="p" data-p="${a}" data-id="${id}">${i} ${t}</button>`).join('')}</div><div class="sec">${panelIc(k,id)}</div><div class="chips"><button class="chip" data-a="krl" data-t="kl141" data-k="cik" data-id="${id}">🚪 Kaleden çık<small>Haritaya dön.</small></button></div></div>`;}
try{const _ag=anaGorunum;anaGorunum=function(){try{const a=S&&S.kale141&&S.kale141.acik;if(a&&K()[a]&&S.ekran==='oyun'&&!(S.savas||S.esirSecim||S.olum||S.hikayeKart||S.mola||S.yerOlay||S.enc||S.aktif||S.kusatma||S.duello||S.aw))return kaleIcHTML(a);else if(a&&!K()[a])S.kale141.acik=null;}catch(e){if(window.console)console.error('kl141ic',e);}return _ag.apply(this,arguments);};}catch(e){}
/* haritada kale simgesi */
try{const _dh=dunyaHTML;dunyaHTML=function(){let h=_dh.apply(this,arguments);try{const a=ids();if(a.length&&h.indexOf('<!--S1-->')>=0&&!S.aktif){let g='';a.forEach((id,i)=>{const k=K()[id],C=CITIES[k.yakin];if(!C)return;const x=C.x-6-i*5,y=C.y-6;g+=`<g class="klim" data-a="krl" data-t="kl141" data-k="gir" data-id="${id}"><circle cx="${x}" cy="${y}" r="7" fill="#000" opacity="0"/><path d="M${x-3.2} ${y+3} V${y-1.5} h1.3 v1 h1 v-1 h1.2 v1 h1 v-1 h1.3 V${y+3}Z" fill="#9a9aa2" stroke="#1a1a20" stroke-width=".5"/><path d="M${x} ${y-1.5} v-2.6 l2 .7 -2 .7" fill="#c0402a"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font-size:2.6px;fill:#f3dfa6;paint-order:stroke;stroke:#1a1208;stroke-width:.6px;pointer-events:none">${esc(k.ad.split(' ')[0])}</text></g>`;});
 {const q=h.indexOf('</svg>');h=q>=0?h.slice(0,q)+g+h.slice(q):h;}}}catch(e){}return h;};}catch(e){}
if(typeof document!=='undefined'&&typeof document.createElement==='function'&&document.head&&document.head.appendChild){const st=document.createElement('style');st.textContent='.harkap .here,.harkap .dest{pointer-events:none}.klim{cursor:pointer}.kmes{animation:kmes 1.2s ease-in-out infinite alternate}@keyframes kmes{to{opacity:.6;transform:scaleY(.85)}}.kaleiv .bina{cursor:pointer}';document.head.appendChild(st);}
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='kl141'))return _kt.apply(this,arguments);
 const k=K()[d.id];if(!k||mesgul())return true;let m=null,chg=[];
 try{
  if(d.k==='gir'){S.kale141.acik=d.id;S.kale141.p='kisla';S.mod='sehir';S.panel=null;UI.sekme='harita';kaydet();render();window.scrollTo(0,0);return true;}
  if(d.k==='cik'){S.kale141.acik=null;S.mod='dunya';kaydet();render();window.scrollTo(0,0);return true;}
  if(d.k==='p'){S.kale141.p=d.p;kaydet();render();return true;}
  if(d.k==='gar'){if(orduSay()<15)return true;let n=10;Object.keys(S.ordu).sort((x,y)=>((ASKERLER[x]||{}).tier||0)-((ASKERLER[y]||{}).tier||0)).forEach(t=>{const x=Math.min(S.ordu[t]||0,n);if(x>0){S.ordu[t]-=x;n-=x;}});orduSay();k.gar+=10;m=`👥 ${esc(k.ad)} garnizonu 10 asker güçlendi.`;chg=[['Garnizon +10',true]];}
  else if(d.k==='al'){if(k.gar<=10||orduSay()+10>cap())return true;k.gar-=10;askerEkle('acemi',10);m=`📤 ${esc(k.ad)} garnizonundan 10 asker ordunun yanına geçti.`;chg=[['Asker +10',true]];}
  else if(d.k==='sur'){if(k.sur>=100||S.para<300)return true;S.para-=300;k.sur=Math.min(100,k.sur+20);m=`🧱 ${esc(k.ad)} surları onarıldı.`;chg=[['Sur +20',true],['−300 akçe',false]];}
  else if(d.k==='revYap'){const n=REV[k.rev+1];if(!n||S.para<n[1])return true;S.para-=n[1];k.rev++;m=`🩺 ${esc(k.ad)}: ${n[0]} açıldı.`;chg=[['−'+n[1]+' akçe',false]];}
  else if(d.k==='tedavi'){if(S.sehir!==k.yakin||S.para<30||k.rev<1)return true;S.para-=30;const g=20+k.rev*15;S.can=Math.min(100,(S.can??100)+g);m=`🛏 ${esc(k.ad)} revirinde dinlendin; hekim yaralarını sardı.`;chg=[['Can +'+g,true],['−30 akçe',false]];}
  else if(d.k==='terk'){const al=Math.min(k.gar,Math.max(0,cap()-orduSay())),git=k.gar-al;if(al)askerEkle('acemi',al);delete K()[d.id];m=`🚪 ${esc(k.ad)} bırakıldı.${al?` Garnizondan ${al} asker orduna katıldı.`:''}${git>0?` Orduna sığmayan ${git} asker evine döndü.`:''}`;}
 }catch(e){if(window.console)console.error('kl141',e);}
 if(m)S.son={metin:m,chg};kaydet();render();return true;};
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun'||S.gun%7!==6||!ids().length)return r;
 ids().forEach(id=>{const k=K()[id],g=gider(k);
  if(S.para>=g){S.para-=g;{const gp=30+Math.floor(k.sur/5)+Math.min(20,k.gar);S.para+=gp;}S.halkSev=cl((S.halkSev==null?50:S.halkSev)+.3,0,100);const hm=S.mulk&&S.mulk[k.yakin];if(hm)hm.huzur=cl(hm.huzur+1,0,100);if(k.sur<100&&Math.random()<.5)k.sur=Math.min(100,k.sur+2);
   if(Math.random()<.1){const x=15+Math.floor(Math.random()*25);S.para+=x;S.raporlar.unshift({gun:S.gun,m:`🏰 ${k.ad} nöbetçileri yoldan geçen bir tüccardan ${x} akçe geçiş parası aldı.`});}}
  else{k.gar=Math.max(0,k.gar-3);k.sur=Math.max(0,k.sur-10);const m=`🏰 ${k.ad} garnizonu maaş alamadı; 3 asker kaçtı, surlar bakımsız kaldı.`;try{gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,60));}catch(e){}
   if(k.gar<=0){delete K()[id];const m2=`🏰 ${k.ad} boşaldı ve elinden çıktı.`;try{gunlukYaz(m2);S.raporlar.unshift({gun:S.gun,m:m2});}catch(e){}}}});
 S.raporlar=(S.raporlar||[]).slice(0,14);}catch(e){if(window.console)console.error('kl141g',e);}return r;};}catch(e){}
window.__kale141.ok=()=>{try{return ids().length>0;}catch(e){return false;}};
})();

/* ADIM 142: lorda hediye sonuçları · düello/turnuva sonuç ekranı · harem dairesi */
(function(){
if(typeof window==='undefined'||window.__sonuc142)return;window.__sonuc142=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const guvenli=typeof document!=='undefined'&&typeof document.createElement==='function';
/* ---------- 1) lorda hediye: sonuçlar ---------- */
const HD=()=>{S.hed142=S.hed142||{};return S.hed142;};
if(guvenli&&typeof document.addEventListener==='function')document.addEventListener('click',ev=>{try{
 const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="hediye"]');if(!b||!S||S.ekran!=='oyun')return;
 const c=S.sehir;if(!(S.hediyeGun&&S.hediyeGun[c]===S.gun))return;
 const H=HD(),h=H[c]=H[c]||{l:[]};if(h.son===S.gun)return;h.son=S.gun;h.l=(h.l||[]).filter(g=>S.gun-g<30);h.l.push(S.gun);
 const g=b.dataset.g,deger=(MALLAR[g]&&MALLAR[g].b)||50,E=CITY_EK[c],ms=[];
 if(h.l.length>=4){S.lordIliski[c]=cl((S.lordIliski[c]||0)-3,-100,100);ms.push(`🎁 ${E.lord} sürekli hediye getirmeni “yağcılık” saymaya başladı; saray adamları arkandan gülüyor. İlişki −3.`);}
 else if(h.l.length===3)ms.push(`🎁 ${E.lord} hediyelerin sıklaşınca bir şey beklediğini düşünüyor. Bir süre ara vermek akıllıca.`);
 if(deger>=300){itibarEkle(2);ms.push('💎 Hediyenin değeri sarayda konuşuldu; adın biraz duyuldu. Nam +2.');}
 const rakip=(typeof komsular==='function'?komsular(c):[]).filter(k=>{try{return sahipOf(k)!==sahipOf(c)&&(S.lordIliski[k]||0)>0;}catch(e){return false;}});
 if(rakip.length&&deger>=150){const k=rakip[Math.floor(Math.random()*rakip.length)];S.lordIliski[k]=cl((S.lordIliski[k]||0)-2,-100,100);ms.push(`😒 ${CITY_EK[k].lord} komşusuna hediye götürdüğünü duydu ve kıskandı. ${CITIES[k].ad} ile ilişkin −2.`);}
 if(ms.length){S.son=S.son||{metin:'',chg:[]};S.son.metin=(S.son.metin||'')+' '+ms.join(' ');try{toast(ms[0].slice(0,60));}catch(e){}kaydet();render();}
}catch(e){}});
/* ---------- 2) düello/turnuva sonuç ekranı ---------- */
function ekran(a0,z,m,baslik){if(!guvenli)return;
 const a1={para:S.para,can:S.can??100,it:S.itibar,ko:S.korku||0};
 const f=(l,n,iyi)=>n?`<div class="s134r ${((n>0)===iyi)?'up':'dn'}"><span>${l}</span><b>${n>0?'+':''}${fm(Math.round(n))}</b></div>`:'';
 const rows=f('Akçe',a1.para-a0.para,true)+f('Can',a1.can-a0.can,true)+f('Nam',a1.it-a0.it,true)+f('Korku',a1.ko-a0.ko,false);
 let ov=document.getElementById('s134');if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);
 ov=document.createElement('div');ov.id='s134';
 ov.innerHTML=`<div class="s134c ${z?'ok':'bad'}"><div class="s134i">${z?'🏆':'💥'}</div><h3>${esc(baslik)}</h3><p>${esc(m)}</p><div class="s134g">${rows||'<div class="s134r"><span>Değişim yok</span><b>—</b></div>'}</div><button id="s134b">Tamam</button></div>`;
 document.body.appendChild(ov);ov.addEventListener('click',e=>{if(e.target===ov){/* dışarı dokunmak Tamam gibi; karar bekleyen (Tamam gizli) pencere kapanmaz */const tb=ov.querySelector('#s134b');if(tb&&tb.style.display!=='none')tb.click();return;}if(e.target.id==='s134b'){ov.parentNode&&ov.parentNode.removeChild(ov);}});}
try{const _db=duelloBitir;duelloBitir=function(z){const a0={para:S.para,can:S.can??100,it:S.itibar,ko:S.korku||0};const r=_db.apply(this,arguments);
 try{const d=S.duello;if(d&&d.sonMetin&&d.tip!=='ogretici'&&d.tip!=='ogrreis'){if(d.giris)a0.para+=d.giris;/* arena giriş ücreti dövüş başında alındı: sonuçta görünsün */let t=z?'Zafer!':'Yenildin';if(d.tip==='turnuva'){t=!z?'Turnuvadan elendin':(S.turnuva&&S.turnuva.bitti?'Şampiyonsun!':'Tur geçtin!');}else if(d.tip==='arena')t=z?'Arena zaferi':'Arenada yenildin';
  d.s134=Date.now();setTimeout(()=>ekran(a0,z,d.sonMetin,t),350);}}catch(e){}return r;};}catch(e){}
/* ---------- 3) harem dairesi ---------- */
const A9=()=>(window.__as9&&window.__as9.A9)?window.__as9.A9():null;
const HR=()=>{S.harem142=S.harem142||{lv:0,aga:false};return S.harem142;};
const LV=[['Mütevazı daire',0],['Süslü daire',600],['Hamamlı daire',1500],['Sultan dairesi',3000]];
/* şenlik on beş günde bir: aynı gün üst üste yapılıp gönül 100'e çıkarılıyordu */
const senB=()=>Math.max(0,(HR().sen??-99)+15-S.gun);
const gid=()=>HR().lv*40+(HR().aga?60:0);
function haremSVG(n){let s='<svg viewBox="0 0 320 120" style="width:100%;display:block;border-radius:10px;border:1px solid #6a4a3a"><defs><linearGradient id="hz1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a30"/><stop offset="1" stop-color="#5a3040"/></linearGradient><radialGradient id="hz2"><stop offset="0" stop-color="#ffcf70" stop-opacity=".8"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient></defs><rect width="320" height="120" fill="url(#hz1)"/>';
 for(let i=0;i<5;i++){const x=10+i*62;s+=`<path d="M${x} 82 V40 a24 24 0 0 1 48 0 V82Z" fill="#c9a96a" stroke="#4a2a1a" stroke-width="1.2"/><path d="M${x+6} 82 V42 a18 18 0 0 1 36 0 V82Z" fill="#3a1e2a"/><path d="M${x+24} 24 v-8" stroke="#e8c25a" stroke-width="1.4"/><circle cx="${x+24}" cy="14" r="2.4" fill="#e8c25a"/><circle cx="${x+24}" cy="52" r="14" fill="url(#hz2)"/><path d="M${x+22} 40 h4 l-1 10 h-2Z" fill="#ffd27a"/>`;}
 s+='<rect y="82" width="320" height="38" fill="#4a2030"/><path d="M0 82 H320" stroke="#c9a96a" stroke-width="1.6"/>';
 s+='<ellipse cx="160" cy="104" rx="30" ry="8" fill="#6a8aa8" stroke="#c9a96a" stroke-width="1.4"/><ellipse cx="160" cy="103" rx="22" ry="5" fill="#9ac0d8"/><path d="M160 103 q-3 -12 0 -18 q3 6 0 18" fill="#cfe8f5" opacity=".8"/>';
 for(let i=0;i<Math.min(n,6);i++){const x=40+i*48+(i>2?60:0);if(Math.abs(x-160)<36)continue;s+=`<g transform="translate(${x} 100)"><ellipse cy="12" rx="10" ry="2" fill="#000" opacity=".3"/><path d="M-6 12 q0 -22 6 -22 q6 0 6 22Z" fill="${['#8a2a4a','#2a6a7a','#7a5a2a','#5a3a8a','#2a7a4a','#a04a2a'][i%6]}"/><circle cy="-13" r="4.2" fill="#e0bc96"/><path d="M-4.4 -14 q4.4 -7 8.8 0 q-1 -5 -4.4 -5 q-3.4 0 -4.4 5Z" fill="#2a1a10"/></g>`;}
 return s+'</svg>';}
function bolum(){const A=A9();if(!A||!A.hr||!A.hr.length)return '';const H=HR(),dis=(S.aktif||S.savas||S.duello||S.enc)?'disabled':'';const n=A.hr.length,ort=Math.round(A.hr.reduce((a,w)=>a+w.kisk,0)/n);
 const sonrakiL=LV[H.lv+1];
 return `<div class="hargrup"><h5>🕌 Harem dairesi</h5>${haremSVG(n)}<p class="note"><b>${n}</b> hanım · ortalama kıskançlık <b>%${ort}</b> · entrika <b>%${(A.ent&&A.ent.ic)||0}</b> · ${LV[H.lv][0]}${H.aga?' · harem ağası görevde':''}. Aylık ek gider: ${gid()} akçe.</p><div class="chips">
 ${sonrakiL?`<button class="chip" data-a="krl" data-t="hr142" data-k="lv" ${(dis||S.para<sonrakiL[1])?'disabled':''}>🏛 ${sonrakiL[0]} · ${fm(sonrakiL[1])} akçe<small>Her ay kıskançlık −3, gönül +1 (kademe başına).</small></button>`:''}
 ${H.aga?`<button class="chip" data-a="krl" data-t="hr142" data-k="agaKov" ${dis}>🚪 Harem ağasını gönder<small>Aylık 60 akçe tasarruf.</small></button>`:`<button class="chip" data-a="krl" data-t="hr142" data-k="aga" ${(dis||S.para<300)?'disabled':''}>🗝 Harem ağası tut · 300 akçe<small>Aylık 60 akçe. Entrikayı ve zehir girişimini engeller.</small></button>`}
 <button class="chip" data-a="krl" data-t="hr142" data-k="senlik" ${(dis||S.para<window.__a52.senlik().f||senB())?'disabled':''}>🎉 Harem şenliği · ${window.__a52.senlik().f} akçe<small>${senB()?senB()+' gün sonra. ':''}Herkesin gönlü +${window.__a52.senlik().g}, kıskançlık −10, nam +3.</small></button></div>
 ${A.hr.map(w=>`<p class="note">${esc(w.ad)}${w.ana?' (ilk eş)':''}: gönül ${w.gonul} · kıskançlık ${w.kisk}${w.cocuk?' · '+w.cocuk+' çocuk':''}</p><div class="chips"><button class="chip" data-a="as9" data-k="hHediye" data-id="${w.id}">🎁 Hediye<small>100 akçe</small></button><button class="chip" data-a="as9" data-k="hVakit" data-id="${w.id}">🕯 Vakit geçir<small>bedava</small></button></div>`).join('')}</div>`;}
window.__hrBolum=bolum;try{const _kk=krallikHTML;krallikHTML=function(){let h=_kk.apply(this,arguments);try{if((UI.krlSek||'ozet')==='ozet'){/* Hanedan sekmesinde ikinci kez çizilmez */const b=bolum();if(b&&h.indexOf('<div class="win">')>=0){const i=h.lastIndexOf('</div>');h=h.slice(0,i)+b+h.slice(i);}}}catch(e){}return h;};}catch(e){}
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='hr142'))return _kt.apply(this,arguments);
 const A=A9(),H=HR();if(!A||!A.hr.length||S.aktif||S.savas||S.duello||S.enc)return true;let m=null,chg=[];
 if(d.k==='lv'){const n=LV[H.lv+1];if(!n||S.para<n[1])return true;S.para-=n[1];H.lv++;m=`🏛 Harem dairesi ${n[0].toLocaleLowerCase('tr')} oldu; hanımlar memnun.`;chg=[['−'+fm(n[1])+' akçe',false]];}
 else if(d.k==='aga'){if(H.aga||S.para<300)return true;S.para-=300;H.aga=true;m='🗝 Harem ağası kapıda nöbete başladı; dedikodu ve zehir girişimleri ona takılacak.';chg=[['−300 akçe',false]];}
 else if(d.k==='agaKov'){H.aga=false;m='🚪 Harem ağası görevden alındı.';}
 else if(d.k==='senlik'){const sn=window.__a52.senlik();if(S.para<sn.f||senB())return true;S.para-=sn.f;H.sen=S.gun;A.hr.forEach(w=>{w.gonul=cl(w.gonul+sn.g,0,100);w.kisk=cl(w.kisk-10,0,100);});itibarEkle(3);m='🎉 Haremde şenlik düzenlendi; müzik, şerbet ve ikram. Herkes keyifli.';chg=[['Gönül +'+sn.g,true],['Kıskançlık −10',true],['Nam +3',true]];}
 if(m)S.son={metin:m,chg};kaydet();render();return true;};
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun'||S.gun%30!==0)return r;const A=A9(),H=HR();if(!A||!A.hr||!A.hr.length)return r;
 const g=gid();if(g){if(S.para>=g)S.para-=g;else{H.aga=false;H.lv=Math.max(0,H.lv-1);try{gunlukYaz('Harem dairesi giderleri ödenemedi; ağa ve süsler gitti.');}catch(e){}}}
 A.hr.forEach(w=>{w.kisk=cl(w.kisk-H.lv*3-(H.aga?5:0),0,100);w.gonul=cl(w.gonul+H.lv,0,100);});
 if(H.aga&&A.bek&&A.bek.length){const i=A.bek.findIndex(x=>x&&typeof x.m==='string'&&x.m.indexOf('💀')===0);if(i>=0){A.bek.splice(i,1);S.can=cl((S.can??100)+18,5,100);const m='🗝 Harem ağası şerbeti son anda yakaladı; zehir girişimi sessizce bastırıldı.';try{gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});}catch(e){}}}
}catch(e){if(window.console)console.error('hr142',e);}return r;};}catch(e){}
})();

/* ADIM 143: VASSALLIK (ikna), HANEDAN GÜCÜ, HANEDAN YOLU (büyük savaşlar, seferler), KRİZLER */
(function(){
if(typeof window==='undefined'||window.__sefer143)return;window.__sefer143=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const rnd=L=>L[Math.floor(Math.random()*L.length)];
const F=()=>{S.sf143=S.sf143||{vas:{},z:0,levy:-99,tehdit:null,sonT:0,sonsuz:0};const f=S.sf143;f.vas=f.vas||{};if(f.z==null)f.z=0;if(f.levy==null)f.levy=-99;if(f.sonT==null)f.sonT=0;if(f.sonsuz==null)f.sonsuz=0;return f;};
const own=c=>{try{return sahipOf(c)==='oyuncu';}catch(e){return false;}};
const mesgul=()=>S.aktif||S.savas||S.duello||S.enc||S.kusatma;
const bb=c=>(CITY_EK[c]&&CITY_EK[c].b)||1;
const vasIds=()=>Object.keys(F().vas).filter(c=>F().vas[c]);
/* hanedan gücü: ordu sınırına katkı */
const bonus=()=>{try{if(!S||!S.sf143)return 0;return vasIds().reduce((a,c)=>a+25*bb(c),0);}catch(e){return 0;}};
/* dönem paketi NAM'ı baştan yazınca yeniden kurulur */
const kurCap=()=>NAM.forEach(n=>{const q=Object.getOwnPropertyDescriptor(n,'cap');if(q&&q.get)return;const o=n.cap;Object.defineProperty(n,'cap',{get(){return o+bonus();},configurable:true,enumerable:true});});
try{kurCap();window.DONEM.turet.push(kurCap);}catch(e){}
const guc=()=>{let g=0;vasIds().forEach(c=>g+=bb(c)*10);try{g+=mulkler().length*5;}catch(e){}return g;};
/* ---------- ikna ---------- */
/* yalnız evde ya da ordudaki kız; veliaht en sona kalır */
const KIZ=()=>{const v=krl().varis;return (S.cocuklar||[]).filter(c=>c.cins==='k'&&Math.floor((S.gun-c.dogum)/365)>=18&&['ev','ordu'].includes(window.__h53.cYer(c).k)).sort((a,b)=>(a.ad===v)-(b.ad===v));};
const OKB=id=>{try{return (S.okunan||[]).includes(id);}catch(e){return false;}};
function sans(c,t){const il=S.lordIliski[c]||0;let p=.12+il/100*.35+nam()*.04+((S.beceri&&S.beceri.siyaset)||0)/800-bb(c)*.04+(OKB('siyasetname')?.05:0)+(OKB('kutadgu')?.03:0)+(OKB('mukaddime')?.05:0)+(OKB('prens')?.07:0)+(OKB('kabus')?.03:0)+(OKB('retorik')?.03:0);
 /* bedava söz neredeyse her lordu bağlıyordu: söz zorlaştı, her yeni vassal sonrakini biraz zorlaştırır (28 Aralık) */p-=Math.min(.3,.03*vasIds().length);if(t==='soz')p-=.2;
 if(t==='para')p+=.3;else if(t==='kale')p+=.45;else if(t==='kiz')p+=.5;return cl(p,.05,.92);}
const maliyet=c=>900*bb(c)+300;
const kosul=c=>!own(c)&&!F().vas[c]&&mulkler().length>=1&&nam()>=2;
function iknaHTML(){const c=S.sehir;if(!kosul(c)){if(F().vas[c])return `<div class="tx"><p>🤝 ${esc(CITY_EK[c].lord)} sana bağlı bir vassal. Sadakati: <b>${F().vas[c].sad}</b>.</p></div>`;return '';}
 const E=CITY_EK[c],f=F(),bek=(f.red&&f.red[c]&&S.gun<f.red[c]),dis=(mesgul()||bek)?'disabled':'',K=(S.kale141&&S.kale141.k)?Object.keys(S.kale141.k):[],kz=KIZ();
 const b=(t,i,ad,alt,ok)=>`<button class="chip" data-a="krl" data-t="vs143" data-k="${t}" data-c="${c}" ${(dis||!ok)?'disabled':''}>${i} ${ad}<small>%${Math.round(sans(c,t)*100)} · ${alt}</small></button>`;
 return `<div class="sec"><h4>👑 Vassallığa ikna et</h4><p class="note">${esc(E.unvan)} ${ekTR(esc(E.lord),'yi')} sana bağlı bir vassal yap: haraç öder, ordu sınırını büyütür, çağrında asker verir. Savaşmak istemiyorsan bu yol açık. ${bek?'Az önce reddetti, biraz sonra tekrar dene.':''}</p><div class="chips">
 ${b('soz','🗣','Sadece söz ver','bedava, düşük şans',true)}${b('para','💰','Altınla bağla',fm(maliyet(c))+' akçe',S.para>=maliyet(c))}${b('kale','🏰','Kale ver',K.length?'bir kalen onun olur':'kalen yok',K.length>0)}${b('kiz','💍','Kızınla evlendir',kz.length?'kızın ona gelin gider':'18+ yaşında kızın yok',kz.length>0)}</div></div>`;}
window.__vas143={html:iknaHTML};/* lordla konuşma (oyun_79) buradan okur: panelde sofra bölümünün içine düşüp onunla birlikte siliniyordu */
function vasOl(c,t){const f=F(),E=CITY_EK[c];f.vas[c]={gun:S.gun,sad:70};S.lordIliski[c]=Math.max(S.lordIliski[c]||0,60);itibarEkle(30*bb(c));
 try{S.hikayeKart={baslik:'Yeni vassal',satir:[`${E.unvan} ${E.lord} sana biat etti.`,t==='kiz'?'Düğün alayı kapıdan geçerken davullar çaldı.':t==='kale'?'Kale anahtarlarını törenle teslim ettin.':'Altınlar sayıldı, el sıkışıldı.'],odul:`Hanedan gücü ${guc()} · ordu sınırı +${25*bb(c)}`,dugme:'Tamam'};}catch(e){}
 try{gunlukYaz('🤝 '+E.lord+' vassalın oldu.');}catch(e){}}
/* ---------- hanedan yolu ---------- */
const BAS=[120,250,400,550,800,1000,1200];
const ZN=[['Şehrin çete reisi','çete','Karanlık sokakların hâkimi; adamları kılıçlı, kapıları kilitli.'],['Liman baronları','baron','Yer altı baronları tek ordu hâline gelmiş.'],['Kuzey baronları ittifakı','baron','Baronlar kanlı bir ittifak yaptı; şehirler arası kaçakçılık yolları onların.'],['Kale muhafızları ve lord','lord','Kuşatılan kalenin askerleri ve kendi lordu savaşıyor.'],['Lordlar birliği','lord','Lordlar sana karşı birleşti; iç karışıklık kapıda.'],['Hükümdarın ordusu','hukum','Devletin hükümdarı kendi ordusunu üzerine yolladı.'],['Büyük Sefer','buyuk','İki büyük ordu, sınırın iki yakasında.']];
const TIP={meydan:['⚔','Meydan savaşı',30,'Açık arazide ordu ordu karşılaşırsınız.'],pusu:['🌲','Pusu',25,'Ormanda gizlen; ilk turda +%60, düşman morali −15.'],baskin:['🔥','Baskın',15,'Hızlı, hafif: düşman %40 az, ganimet ×1.5; ama korku artar, 3 tur.'],kusatma:['🏰','Kuşatma',60,'Surlu kalede savaş; düşman ×1.25. Kazanırsan kale senin olur.']};
const RULER={osm:'Kanuni Sultan Süleyman',ven:'Doge',alm:'İmparator V. Karl',mos:'Çar IV. İvan',kir:'Kırım Han’ı',saf:'Şah Tahmasb',ita:'Dük Cosimo de’ Medici',fra:'Kral II. Henri',leh:'Kral II. Zygmunt August'};
function rivKul(){const m={};Object.keys(CITIES).forEach(c=>{let k;try{k=sahipOf(c);}catch(e){return;}if(k&&k!=='oyuncu'&&RULER[k])m[k]=(m[k]||0)+1;});const L=Object.keys(m).sort((a,b)=>m[b]-m[a]);return L[0]||'osm';}
function rivC(z){const L=Object.keys(CITIES).filter(c=>{try{return sahipOf(c)!=='oyuncu';}catch(e){return false;}}).sort();if(!L.length)return S.sehir;return L[(typeof hsh==='function'?hsh('sf'+z):z*7)%L.length];}
function adz(z){const K=rivKul(),c=rivC(z),E=CITY_EK[c]||{lord:'Lord',unvan:'Bey'};
 if(z===0)return `${CITIES[S.sehir]?CITIES[S.sehir].ad:'Şehir'} çete reisi`;if(z===3)return `${E.unvan} ${E.lord} ve ${CITIES[c].ad} kalesi muhafızları`;
 if(z===4){const c2=rivC(z+11);return `${E.lord} ile ${(CITY_EK[c2]||E).lord} başında lordlar birliği`;}
 if(z===5)return `${RULER[K]} ordusu`;if(z===6)return `${RULER[K]} ve müttefik orduları`;return ZN[z][0];}
const faktor=()=>1+0.06*mulkler().length+0.08*vasIds().length+0.04*(F().sonsuz||0);
function asama(){const f=F(),z=Math.min(f.z,6),n=Math.round((BAS[z]+(f.z>6?300*(f.z-6):0))*faktor());return {z,n,ad:f.z>6?`${RULER[rivKul()]} — Büyük Sefer ${f.z-5}`:adz(z),tur:ZN[z][1],acik:ZN[z][2]};}
function yolBolum(){const f=F(),A=asama(),dis=mesgul()?'disabled':'';const o=orduSay();const ok=o>=40;let eg=99;try{eg=erzakGun();}catch(e){}if(eg==null||isNaN(eg))eg=99;
 const tipler=['meydan','pusu','baskin'].concat(f.z>=3?['kusatma']:[]);
 return `<div class="hargrup"><h4>⚔ Hanedan Yolu · ${f.z>=7?'Sonsuz Sefer':'Aşama '+(f.z+1)+'/7'}</h4><p class="note"><b>${esc(A.ad)}</b> — ${esc(A.acik)} Düşman yaklaşık <b>${A.n}</b> kişi; senin ordun <b>${o}</b> (sınır ${cap()}).${o<A.n*.5?' Çok küçük kalırsın; önce vassal topla, asker çağır ya da kale garnizonlarını kullan.':''}</p><div class="chips">${tipler.map(t=>{const T=TIP[t];return `<button class="chip" data-a="krl" data-t="sf143" data-k="sefer" data-v="${t}" ${(dis||!ok||eg<T[2]*.6)?'disabled':''}>${T[0]} ${T[1]} · ${T[2]} gün<small>${eg<T[2]*.6?'Erzak yetmez: en az '+Math.ceil(T[2]*.6)+' günlük gerek.':T[3]}</small></button>`;}).join('')}</div><p class="note">Erzakın şu an <b>${eg}</b> günlük. Erzaksız ordu günde birkaç asker kaybeder; seferden önce pazardan buğday al.</p></div>`;}
function vasBolum(){const f=F(),L=vasIds();let h=`<div class="hargrup"><h4>🤝 Vassallar</h4><p class="note">Hanedan gücü <b>${guc()}</b> · vassal <b>${L.length}</b> · ordu sınırına katkı <b>+${bonus()}</b>. Vassalı olmayan lordlara, o lordun salonunda “Konuş” deyip “Bana bağlanın” teklifi götür.</p>`;
 if(L.length){h+=L.map(c=>`<p class="note">${esc(CITY_EK[c].lord)} · ${esc(CITIES[c].ad)} · sadakat <b>${f.vas[c].sad}</b> · haraç ≈ ${50+80*bb(c)}/hafta <button class="chip" data-a="krl" data-t="sf143" data-k="sad" data-c="${c}" ${(mesgul()||S.para<150)?'disabled':''} style="min-height:34px">🎁 Sadakat · 150</button></p>`).join('');
  const ko=f.kont||{};h+='<div class="chips">'+L.map(c=>{const n=bb(c)*40+15,og=ko[c];return og?`<button class="chip" data-a="krl" data-t="sf143" data-k="geri" data-c="${c}" ${mesgul()?'disabled':''}>⚑ ${esc(CITY_EK[c].lord)} orduda · ${Math.round(og.sag==null?og.n:og.sag)}<small>Geri gönder.</small></button>`:`<button class="chip" data-a="krl" data-t="sf143" data-k="cagir" data-c="${c}" ${(mesgul()||f.vas[c].sad<15||orduSay()+n>cap())?'disabled':''}>📯 ${esc(CITY_EK[c].lord)} çağır · ${n} asker<small>Sadakat −5, savaşta moral +4. ${f.vas[c].sad<15?'Sadakati çok düşük.':''}</small></button>`;}).join('')+`<button class="chip" data-a="krl" data-t="sf143" data-k="hepsi" ${mesgul()?'disabled':''}>📯 Hepsini çağır<small>Tüm vassal sancakları orduya katılır.</small></button></div>`;}
 if(f.tehdit)h+=`<div class="chips"><button class="chip" data-a="krl" data-t="sf143" data-k="savun" ${mesgul()?'disabled':''}>🛡 ${ekTR(esc(CITIES[f.tehdit.c].ad),'yi')} savun · ${f.tehdit.n} düşman<small>${Math.max(0,f.tehdit.bit-S.gun)} gün içinde yetiş.</small></button></div>`;
 return h+'</div>';}
/* krallık özeti ve lord paneli */
try{const _kk=krallikHTML;krallikHTML=function(){let h=_kk.apply(this,arguments);try{if((UI.krlSek||'ozet')==='ozet'&&h.indexOf('<div class="win">')>=0&&mulkler().length){const b=vasBolum()+yolBolum(),i=h.lastIndexOf('</div>');h=h.slice(0,i)+b+h.slice(i);}}catch(e){if(window.console)console.error('sf143',e);}return h;};}catch(e){}
try{const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{try{if(k==='lord'&&typeof h==='string'){const b=iknaHTML();if(b){const i=h.lastIndexOf('<div class="chips">');h=i>=0?h.slice(0,i)+b+h.slice(i):h+b;}}}catch(e){if(window.console)console.error('vs143',e);}return h;}});}catch(e){}
/* ---------- eylemler ---------- */
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&(d.t==='vs143'||d.t==='sf143')))return _kt.apply(this,arguments);
 const f=F();let m=null,chg=[];
 try{
  if(d.t==='vs143'){const c=d.c,t=d.k;if(mesgul()||!kosul(c))return true;const E=CITY_EK[c];let p=sans(c,t),ok=Math.random()<p;
   if(t==='para'){if(S.para<maliyet(c))return true;S.para-=ok?maliyet(c):Math.round(maliyet(c)*.5);}
   if(t==='kale'){const K=Object.keys((S.kale141&&S.kale141.k)||{});if(!K.length)return true;if(ok)delete S.kale141.k[K[0]];}
   if(t==='kiz'){const kz=KIZ();if(!kz.length)return true;if(ok){const ad=kz[0].ad,K=krl();S.cocuklar=S.cocuklar.filter(x=>x!==kz[0]);S.yoldas=S.yoldas.filter(y=>!(y.cocuk&&y.ad===ad));if(K.varis===ad){K.varis=null;K.edu=0;}}}
   if(ok){vasOl(c,t);m=`🤝 ${E.lord} vassalın oldu.`;chg=[['Vassal +1',true]];}
   else{S.lordIliski[c]=cl((S.lordIliski[c]||0)-8,-100,100);f.red=f.red||{};f.red[c]=S.gun+15;m=`${E.lord} teklifini reddetti${t==='para'?'; altının yarısını yine de aldı':''}. İlişki −8.`;chg=[['İlişki −8',false]];}}
  else if(d.k==='sad'){if(S.para<150||!f.vas[d.c])return true;S.para-=150;f.vas[d.c].sad=cl(f.vas[d.c].sad+20,0,100);m='🎁 Vassalına hediye gönderdin; sadakati arttı.';chg=[['Sadakat +20',true]];}
  else if(d.k==='cagir'||d.k==='hepsi'){const L=d.k==='hepsi'?vasIds():[d.c];f.kont=f.kont||{};let top=0,cn=[];L.forEach(c=>{const v=f.vas[c];if(!v||f.kont[c]||v.sad<15)return;const n=bb(c)*40+15;if(orduSay()+n>cap())return;askerEkle('acemi',Math.round(n*.6));askerEkle('azap',n-Math.round(n*.6));f.kont[c]={n,gun:S.gun};v.sad=cl(v.sad-5,0,100);top+=n;cn.push(CITY_EK[c].lord);});
   if(!top)return true;m=`📯 ${cn.join(', ')} sancağını açtı: ${top} asker orduna katıldı.`;chg=[['Asker +'+top,true]];}
  else if(d.k==='geri'){geriVer(d.c);m='⚑ Vassalın askerleriyle memleketine döndü.';}
  else if(d.k==='savun'){const T=f.tehdit;if(!T||mesgul())return true;f.tehdit=null;savasBaslat({ad:'Koalisyon ordusu',sayi:T.n});S.savas.sf='savun';S.savas.sfc=T.c;kaydet();render();window.scrollTo(0,0);return true;}
  else if(d.k==='sefer'){const t=d.v,T=TIP[t];if(!T||mesgul()||orduSay()<40)return true;const A=asama();let gun=Math.round(T[2]*(OKB('bahriye')?.8:1));
   const l0=orduSay();let kay=0,gec=0;
   for(let i=0;i<gun;i++){if(S.enc||S.savas||S.duello||S.aktif)break;try{gunIsle();}catch(e){break;}gec++;
    if(i%10===9&&Math.random()<.16){const x=Math.max(1,Math.round(orduSay()*.04));try{askerKayipSv(x);kay+=x;}catch(e){}}}
   if(S.enc||S.duello||S.aktif){const y=`📯 Sefer yolunda önüne bir iş çıktı; ${gec} gün sonra sefer yarıda kaldı.${kay?` Yolda ${kay} asker eridi.`:''}`;gunlukYaz(y);toast(y);kaydet();render();return true;}
   let n=A.n;if(t==='baskin')n=Math.round(n*.6);if(t==='kusatma')n=Math.round(n*1.25);
   savasBaslat({ad:A.ad,sayi:n});const sv=S.savas;sv.sf='yol';sv.sft=t;sv.sfz=f.z;
   if(t==='pusu'){sv.arazi='orman';sv.dmoral=Math.max(10,sv.dmoral-15);}if(t==='kusatma')sv.arazi='gecit';if(t==='baskin')sv.max=3;else if(n>=600)sv.max=8;else if(n>=400)sv.max=6;if(n>=400){sv.kayit.push(`⚔ Büyük savaş: iki ordu ${sv.max} tur boyunca çarpışacak.`);}
   const ko=Object.keys(f.kont||{});if(ko.length){S.asker.moral=Math.min(100,S.asker.moral+4*ko.length);sv.kayit.push('⚑ Vassal sancakları ordunda: '+ko.map(c=>CITY_EK[c].lord).join(', ')+'. Moral +'+(4*ko.length)+'.');}
   try{S.son={metin:`📯 ${gun} günlük ${T[1].toLocaleLowerCase('tr')} seferi sonunda düşmanla karşılaştın.${kay?` Yolda ${kay} asker hastalık ve firarla eridi.`:''}`,chg:[]};}catch(e){}
   kaydet();render();window.scrollTo(0,0);return true;}
 }catch(e){if(window.console)console.error('sf143',e);}
 if(m)S.son={metin:m,chg};kaydet();render();return true;};
function geriVer(c){const f=F();const k=f.kont&&f.kont[c];if(!k)return;let n=Math.round(k.sag==null?k.n:k.sag);Object.keys(S.ordu||{}).sort((a,b)=>((ASKERLER[a]||{}).tier||0)-((ASKERLER[b]||{}).tier||0)).forEach(t=>{const x=Math.min(S.ordu[t]||0,n);if(x>0){S.ordu[t]-=x;n-=x;}});try{orduSay();}catch(e){}delete f.kont[c];}
/* savaş sonucu */
try{const _sb=savasBitir;savasBitir=function(s){const r=_sb.apply(this,arguments);try{const sv=S.savas;if(!sv||!sv.sf)return r;const f=F();
 if(sv.sf==='savun'){if(s==='zafer'){itibarEkle(40);S.para+=300;sv.kayit.push('🛡 Şehri savundun; koalisyon dağıldı. +300 akçe, nam +40.');}else{const c=sv.sfc;if(c&&S.mulk&&S.mulk[c]){S.mulk[c].huzur=cl(S.mulk[c].huzur-25,0,100);S.mulk[c].garnizon=Math.floor((S.mulk[c].garnizon||0)*.5);}sv.kayit.push('Şehir yağmalandı: huzur −25, garnizon yarıya indi.');}}
 else if(sv.sf==='yol'){const z=sv.sfz,t=sv.sft;
  if(s==='zafer'){const odul=Math.round(400*(1+z)*(t==='baskin'?1.5:1));S.para+=odul;itibarEkle(60+40*z);if(t==='baskin'){S.korku=(S.korku||0)+8;}
   let ek='';if(t==='kusatma'){S.kale141=S.kale141||{k:{}};S.kale141.k=S.kale141.k||{};const id='k'+S.gun;S.kale141.k[id]={id,ad:(CITIES[rivC(Math.min(z,6))]||{ad:'Düşman'}).ad+' Kalesi',yakin:S.sehir,gar:25,sur:40,rev:0,gun:S.gun};ek=' Kale ele geçti.';}
   if(f.z===z){f.z++;if(f.z===7)f.sonsuz=0;else if(f.z>7)f.sonsuz++;}
   sv.kayit.push(`🏆 Hanedan yolunda yeni aşama: +${fm(odul)} akçe, nam +${60+40*z}.${ek}`);}
  else sv.kayit.push('Sefer yarım kaldı; aynı aşamayı yeniden deneyebilirsin.');}
 const ko=Object.keys(f.kont||{});if(ko.length){ko.forEach(c=>{const v=f.vas[c];if(v)v.sad=cl(v.sad+(s==='zafer'?6:-10),0,100);geriVer(c);});
  if(s==='zafer'&&sv.sf==='yol'){const pay=Math.round(S.para*0+400*(1+(sv.sfz||0))*.15*ko.length);S.para=Math.max(0,S.para-pay);sv.kayit.push(`⚑ Vassallar ganimetten pay aldı (−${fm(pay)} akçe); sadakatleri arttı. Askerleri memleketlerine döndü.`);}else sv.kayit.push(s==='zafer'?'⚑ Vassallar memleketlerine döndü.':'⚑ Yenilgi vassalların sadakatini sarstı (−10); askerleri memleketlerine döndü.');}
 sv.sf=null;}catch(e){if(window.console)console.error('sf143b',e);}return r;};}catch(e){}
/* ---------- günlük/haftalık: haraç, sadakat, krizler ---------- */
try{const _g=gunIsle;gunIsle=function(){const p0=S.para;const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return r;const f=F();
 /* pasif mülk gelirini dengele */
 /* haftalık vassal */
 if(S.gun%7===6)vasIds().forEach(c=>{const v=f.vas[c];S.para+=Math.round((50+80*bb(c))*(OKB('pacioli')?1.15:1));const il=S.lordIliski[c]||0;v.sad=cl(v.sad+(il>=50?2:-1)+(Math.random()<(OKB('mukaddime')?.06:.12)?-15:0),0,100);
  if(v.sad<=0){delete f.vas[c];S.lordIliski[c]=cl(il-35,-100,100);const m=`⚠ ${CITY_EK[c].lord} biatını bozdu: ${ekTR(CITIES[c].ad,'de')} iç karışıklık çıktı, vassallığı bitti.`;try{gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,60));}catch(e){}}
  else if(v.sad<25&&Math.random()<.3){try{toast('⚠ '+CITY_EK[c].lord+' huzursuz; sadakati düşük.');}catch(e){}}});
 /* kriz: koalisyon saldırısı */
 const M=mulkler();if(M.length>=2&&S.gun%30===0&&!f.tehdit&&S.gun-f.sonT>=90&&Math.random()<.5){const c=rnd(M),n=Math.round((90+55*M.length)*faktor());f.tehdit={c,n,bit:S.gun+12};f.sonT=S.gun;const m=`⚔ Komşu lordlar koalisyon kurdu: ${n} kişilik ordu ${ekTR(CITIES[c].ad,'ye')} yürüyor! Krallık sekmesinden savunmaya geç.`;try{gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,60));}catch(e){}}
 if(f.tehdit&&S.gun>=f.tehdit.bit){const T=f.tehdit;f.tehdit=null;const g=(S.mulk&&S.mulk[T.c]&&S.mulk[T.c].garnizon)||0;let m;if(g*3>T.n){m=`🛡 ${CITIES[T.c].ad} garnizonu koalisyon ordusunu kendi başına püskürttü.`;}else{if(S.mulk&&S.mulk[T.c]){S.mulk[T.c].huzur=cl(S.mulk[T.c].huzur-30,0,100);S.mulk[T.c].garnizon=Math.floor(g*.5);}m=`💥 ${CITIES[T.c].ad} yardımsız kaldı; koalisyon yağma yaptı. Huzur −30, garnizon yarıya indi.`;}try{gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});}catch(e){}}
 /* iç karışıklık: vassallar ve çok şehir */
 S.raporlar=(S.raporlar||[]).slice(0,14);}catch(e){if(window.console)console.error('sf143g',e);}return r;};}catch(e){}
/* mülk geliri %35 azalt */
try{const _m=mulkGun;mulkGun=function(){const p0=S.para;const r=_m.apply(this,arguments);try{const d=S.para-p0;if(d>0)S.para=p0+Math.round(d*MULK_PAY);}catch(e){}return r;};}catch(e){}
})();

/* ADIM 144: büyük savaş ekranı, vassal kanadı, rehber adımları, yeni ekran sesleri, harem erişimi */
(function(){
if(typeof window==='undefined'||window.__tamam144)return;window.__tamam144=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const guvenli=typeof document!=='undefined'&&typeof document.createElement==='function'&&typeof document.addEventListener==='function';
const KONT=()=>{try{return (S.sf143&&S.sf143.kont)||{};}catch(e){return {};}};
const FAZ=['Öncü çatışması','Ana hatların çarpışması','Kanat taarruzu','Yedeklerin sürülmesi','Son hamle','Kovalama','Kesin sonuç','Bozgun anı'];
/* 1) büyük savaş başlığı + vassal kanadı */
try{const _st=savasTamHTML;savasTamHTML=function(){let h=_st.apply(this,arguments);
 try{const sv=S.savas;if(!sv||sv.bitti||(sv.ilk||0)<300)return h;const K=KONT(),ks=Object.keys(K),top=ks.reduce((a,c)=>a+K[c].n,0);
  const ban=`<div class="kocbar" style="text-align:center;border-color:#c0402a;white-space:normal;overflow:visible;text-overflow:clip">⚔ <b>BÜYÜK SAVAŞ</b> · ${FAZ[Math.min(sv.tur,7)]} · tur ${Math.min(sv.tur+1,sv.max)}/${sv.max} · ${sv.ilk} kişilik düşman${ks.length?`<br><small>⚑ ${ks.map(c=>esc(CITY_EK[c].lord)+' '+K[c].n).join(' · ')}</small>`:''}</div>`;
  const kan=(ks.length&&!sv.kanat143&&sv.faz!=='sonuc'?`<div class="svek"><button class="chip" data-a="krl" data-t="sf143" data-k="kanat">⚑ Vassal kanadını sür<small>Düşman −${Math.round(top*.5)}, düşman morali −10 (bir kez).</small></button></div>`:'');
  h=h.replace('<div class="duelfs svfs">','<div class="duelfs svfs">'+ban);
  const i=h.lastIndexOf('</div>');h=h.slice(0,i)+kan+h.slice(i);}catch(e){if(window.console)console.error('t144',e);}return h;};}catch(e){}
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='sf143'&&d.k==='kanat'){const sv=S.savas;const K=KONT(),ks=Object.keys(K);
  if(!sv||sv.bitti||sv.kanat143||!ks.length)return true;const top=ks.reduce((a2,c)=>a2+K[c].n,0),dk=Math.round(top*.5);
  sv.kanat143=true;sv.dusman.sayi=Math.max(0,sv.dusman.sayi-dk);sv.dmoral=cl((sv.dmoral||60)-10,0,100);
  sv.kayit.push(`⚑ ${ks.map(c=>CITY_EK[c].lord).join(', ')} kanattan hücuma kalktı: düşman −${dk}, moral −10.`);
  if(sv.dusman.sayi<=0){savasBitir('zafer');}kaydet();render();return true;}
 return _kt.apply(this,arguments);};
/* 2) rehber */
try{REHBER.push(
 {id:'fetih',m:'İlk şehrini fethet',ip:'Şehir kapısında “Kuşat” (50 asker ve nam gerekir); sonra Krallık sekmesi açılır.',k:()=>mulkler().length>0,o:{para:300,itibar:40}},
 {id:'kale',m:'Bir kale ele geçir',ip:'Lordun kale görevi › kapıda “Kuşatmaya çık”, ya da Hanedan Yolu’nda Kuşatma seferi.',k:()=>!!(window.__kale141&&window.__kale141.ok()),o:{para:250}},
 {id:'vassal',m:'İlk vassalını edin',ip:'Başka şehirde lordun Saray paneli › “Vassallığa ikna et” (şehrin ve Saygın nam şart).',k:()=>!!(S.sf143&&Object.keys(S.sf143.vas||{}).length),o:{para:400,itibar:60}},
 {id:'hanedan',m:'Hanedan Yolu’nda ilk aşamayı geç',ip:'Krallık › Özet › Hanedan Yolu: sefer seç, erzak al, ordunu topla.',k:()=>!!(S.sf143&&S.sf143.z>0),o:{para:500,itibar:80}});}catch(e){}
/* 3) sesler */
const sf=(n,...a)=>{try{if(typeof SFX==='object'&&SFX[n])SFX[n](...a);}catch(e){}};
const SES={kl141:{gir:()=>sf('boru',.8),sur:()=>sf('cekic'),revYap:()=>sf('cekic'),tedavi:()=>sf('can'),gar:()=>sf('tok'),al:()=>sf('tok'),terk:()=>sf('sayfa'),p:()=>sf('sayfa')},
 sf143:{sefer:()=>{sf('boru',1.6);setTimeout(()=>sf('davul',8),400);},cagir:()=>sf('boru',1),hepsi:()=>{sf('boru',1.2);setTimeout(()=>sf('davul',5),300);},sad:()=>sf('coin'),savun:()=>{sf('boru',1.6);setTimeout(()=>sf('davul',8),400);},kanat:()=>sf('boru',1.2),geri:()=>sf('sayfa')},
 vs143:{para:()=>sf('coin'),kale:()=>sf('boru',.8),kiz:()=>sf('can'),soz:()=>sf('sayfa')},hr142:{senlik:()=>sf('can'),lv:()=>sf('cekic'),aga:()=>sf('coin'),agaKov:()=>sf('sayfa')},
 dv139:{gonder:()=>sf('tok'),cek:()=>sf('tok'),topla:()=>sf('coin'),yolla:()=>sf('boru',.6)},oc137:{},br138:{}};
if(guvenli)document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-t][data-k]');if(!b||b.disabled)return;const m=SES[b.dataset.t];if(!m)return;const f=m[b.dataset.k];if(f)f();else if(b.dataset.t==='oc137'||b.dataset.t==='br138')sf('davul',4);}catch(e){}},true);
/* 4) harem artık şehri olmayana da Krallık'ta görünsün */
window.__harem142={ok:()=>{try{return !!(window.__as9&&window.__as9.A9().hr.length);}catch(e){return false;}}};
})();

/* ADIM 145: kitaplarla öğrenilen savaş düzenleri · büyük savaşta oyalama ve destek çağırma · kitap etkileri */
(function(){
if(typeof window==='undefined'||window.__kitap145)return;window.__kitap145=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const rnd=L=>L[Math.floor(Math.random()*L.length)];
/* yeni kitaplar */
try{Object.assign(KITAPLAR,{
 anabasis:{ad:'Anabasis',yazar:'Ksenofon',b:{taktik:45,dovus:15},gun:4,f:570,kul:['ven','ita','alm','fra','leh'],ik:'📗'},
 stratagemata:{ad:'Stratagemata',yazar:'Frontinus',b:{taktik:50},gun:4,f:600,kul:['ven','ita','fra','alm'],ik:'📕'},
 kanun:{ad:'El-Kânûn fi’t-Tıb',yazar:'İbn Sînâ',b:{hekimlik:60},gun:6,f:700,kul:['osm','saf','ven'],ik:'📘'},
 retorik:{ad:'Retorik',yazar:'Aristoteles',b:{hitabet:50},gun:4,f:440,kul:['ven','ita','alm','fra','osm'],ik:'📙'},
 paralel:{ad:'Paralel Hayatlar',yazar:'Plutarkhos',b:{siyaset:30,taktik:30},gun:5,f:480,kul:['ven','ita','alm','fra','leh','mos'],ik:'📗'}});}catch(e){}
const OK=id=>{try{return (S.okunan||[]).includes(id);}catch(e){return false;}};
/* savaş düzenleri */
const FORM={
 testudo:{k:'vegetius',ad:'Kaplumbağa (kalkan duvarı)',ik:'🛡',anim:'kalkan',fit:o=>.8+o.piyade*.7,dk:.7,lm:.45,vs:['hucum','ok'],not:'Kalkanlar kenetlenir; ok ve hücumu emer.'},
 falanks:{k:'anabasis',ad:'Mızraklı falanks',ik:'🔱',anim:'merkez',fit:o=>.7+o.piyade*.8,dk:.9,lm:.65,vs:['kanat'],not:'Süvari akınına karşı mızraklı sıkı hat.'},
 kalkanOkcu:{k:'makyavel',ad:'Kalkan + okçu hattı',ik:'🏹',anim:'okcu',fit:o=>.5+Math.min(o.piyade,o.okcu)*2.6,dk:1.05,lm:.6,vs:['hucum','ok'],not:'Okçular kalkanların gerisinde; piyade de okçu da gerekir.'},
 suvariPiyade:{k:'furusiyye',ad:'Çekiç ve örs',ik:'🐎',anim:'kanat',fit:o=>.5+Math.min(o.piyade,o.suvari)*2.6,dk:1.4,lm:1.05,vs:['siper'],not:'Kalkanlı piyade tutar, mızraklı süvari arkadan vurur.'},
 yarimay:{k:'taktika',ad:'Hilâl (kanat kuşatması)',ik:'🌙',anim:'kanat',fit:o=>.45+o.suvari*1.3+o.okcu*.7,dk:1.25,lm:.9,dm:10,vs:['hucum'],not:'Kanatlar düşmanı sarar; moralini bozar.'},
 sahte:{k:['iskender','stratagemata'],ad:'Sahte çekilme',ik:'🎭',anim:'merkez',fit:o=>1,dk:.4,lm:.5,dm:6,vs:['siper'],ozel:1,not:'Geri çekilir gibi yap; tuzağa düşerse sonraki vuruş ×1.8 (%70).'},
 tabur:{k:'tevarih',ad:'Tabur cengi (araba kalesi)',ik:'🛒',anim:'kalkan',fit:o=>.6+(o.okcu+o.piyade)*.5,dk:.75,lm:.4,vs:['hucum','kanat'],not:'Arabalar çember olur; Osmanlı’nın bildiği savunma.'}};
const bilir=id=>{const k=FORM[id].k;return (Array.isArray(k)?k:[k]).some(OK);};
const kitAd=id=>(Array.isArray(FORM[id].k)?FORM[id].k:[FORM[id].k]).map(k=>KITAPLAR[k]?KITAPLAR[k].ad:k).join(' / ');
function form(id){const sv=S.savas;if(!sv||sv.bitti||!FORM[id]||!bilir(id))return;if(sv.faz==='sonuc')sv.faz='sec';
 const F=FORM[id],o=orduOran(),A=sv.arazi,n=sv.niyet;let erz=false;try{erz=(erzakGun()||0)>0;}catch(e){}
 const fit=cl(F.fit(o),.4,1.5),ters=F.vs.includes(n)?1.25:1;let guc=orduGucHam()*(.5+S.asker.moral/200)*(1+S.beceri.taktik/1000)*fit*F.dk*ters*(erz?1:.85)+S.yoldas.length*4+(sv.kendin?kisiselGuc()/15:0);
 let lm=F.lm*(ters>1?.85:1),ek='';
 if(sv.hile144){guc*=sv.hile144;ek=' Tuzağa düşen düşman darmadağın oldu!';sv.hile144=0;}
 if(F.ozel){if(Math.random()<.7){sv.hile144=1.8;ek=' Düşman peşimize takıldı; sıradaki vuruş ağır olacak.';}else{lm*=1.5;ek=' Tuzak sezildi; geri çekilirken kayıp verdin.';}}
 const dk=Math.min(sv.dusman.sayi,Math.round(guc*.27)),dg=sv.dusman.sayi*.7*(.5+sv.dmoral/200);
 const bk=Math.round(dg*.3*lm*(1-Math.min(.6,S.beceri.taktik/1000))*(1-Math.min(.2,zirh()/190))*(A==='gecit'?.85:1));
 const once=sv.dusman.sayi;sv.dusman.sayi=Math.max(0,sv.dusman.sayi-dk);const kb=askerKayipSv(Math.min(bk,S.asker.sayi));
 const iyi=ters>1&&fit>=.9,kotu=fit<.7;
 sv.dmoral=cl(sv.dmoral-(dk/Math.max(1,once))*90-(iyi?14:kotu?-4:3)-(F.dm||0),0,100);
 S.asker.moral=cl(S.asker.moral+(iyi?8:kotu?-8:0)-(kb/Math.max(1,S.asker.sayi+kb))*60,0,100);
 const metin=`${F.ad}: ${iyi?'tam yerinde! Düşmanın niyetine doğru karşılık.':kotu?'ordunun yapısı bu düzene uygun değildi.':'çetin bir çarpışma.'}${ek}`;
 sv.son={k:F.anim,n,dk,bk:kb,iyi,kotu,metin,id:(sv.son?sv.son.id:0)+1};sv.anim=F.anim;sv.sonNiyet=n;sv.sonKayip=kb;sv.animN=(sv.animN||0)+1;
 sv.kayit.push(`${metin} Düşman −${dk}, sen −${kb}.`);sv.tur++;kazan('taktik',iyi?4:2);sv.faz='sonuc';
 if(sv.dusman.sayi<=0)return savasBitir('zafer');
 if(sv.dmoral<=18){sv.kayit.push(`Düşmanın morali çöktü; kalan ${sv.dusman.sayi} kişi silahını atıp kaçtı!`);return savasBitir('zafer');}
 if(S.asker.sayi<=0)return savasBitir('yenilgi');
 if(S.asker.moral<=12)return savasBitir('bozgun');
 if(sv.tur>=sv.max)return savasBitir(sv.dmoral<S.asker.moral?'zafer':'cekildi');
 savasNiyet();}
/* oyalama ve destek çağırma */
const F0=()=>{S.sf143=S.sf143||{vas:{},z:0};return S.sf143;};
const bb=c=>(CITY_EK[c]&&CITY_EK[c].b)||1;
function gelecek(){const f=F0();return Object.keys(f.vas||{}).filter(c=>f.vas[c]&&!(f.kont&&f.kont[c])&&f.vas[c].sad>=15);}
function eta(L){let g=6;L.forEach(c=>{try{g=Math.max(g,yolBilgi(c).g+2);}catch(e){}});return cl(g,6,16);}
function oyalaBasla(){const sv=S.savas;if(!sv||sv.bitti||sv.oy||sv.destek144||(sv.ilk||0)<300)return;const L=gelecek();if(!L.length)return;const g=eta(L);sv.oy={kalan:g,toplam:g,L};sv.kayit.push(`⏳ Vassallara haber salındı; destek ${g} gün içinde gelir. O zamana dek düşmanı oyala.`);}
function oyalaAdim(t){const sv=S.savas;if(!sv||sv.bitti||!sv.oy)return;const oy=sv.oy;let m='';
 try{S.para=Math.max(0,S.para-gunlukGider()*2);}catch(e){}
 if(t==='baskin'){const x=Math.max(1,Math.round(sv.dusman.sayi*(.03+Math.random()*.03)));const ok=Math.random()>.18;if(ok){sv.dusman.sayi=Math.max(1,sv.dusman.sayi-x);const k=Math.round(orduSay()*.02);try{askerKayipSv(k);}catch(e){}m=`🔥 Gece baskını: düşman −${x}, sen −${k}.`;sv.dmoral=cl(sv.dmoral-3,0,100);}else{const k=Math.round(orduSay()*.06);try{askerKayipSv(k);}catch(e){}m=`🔥 Baskın pusuya düştü: −${k} asker.`;}}
 else if(t==='siper'){S.asker.moral=cl(S.asker.moral+5,0,100);m='🧱 Siper kazıldı, nöbetler sıklaştı. Moral +5.';}
 else if(t==='kesif'){sv.gorunen=sv.niyet;sv.kesin=true;m='🕵 Keşif kolları düşmanın bir sonraki niyetini öğrendi.';}
 if(Math.random()<.3&&t!=='siper'){const k=Math.max(1,Math.round(orduSay()*.015));try{askerKayipSv(k);}catch(e){}S.asker.moral=cl(S.asker.moral-3,0,100);m+=` Düşman gece topladı: −${k}, moral −3.`;}
 oy.kalan-=2;sv.kayit.push(m);
 if(oy.kalan<=0){let top=0;const gel=[];const f=F0();f.kont=f.kont||{};oy.L.forEach(c=>{const v=f.vas[c];if(!v||f.kont[c])return;const n=bb(c)*40+15;askerEkle('acemi',Math.round(n*.6));askerEkle('azap',n-Math.round(n*.6));f.kont[c]={n,gun:S.gun};v.sad=cl(v.sad-5,0,100);top+=n;gel.push(CITY_EK[c].lord);});
  S.asker.moral=cl(S.asker.moral+4*gel.length,0,100);sv.oy=null;sv.destek144=true;sv.kayit.push(`⚑ Destek geldi: ${gel.join(', ')} · ${top} taze asker, moral +${4*gel.length}!`);}
 kaydet();render();}
/* savaş ekranına düzen ve oyalama panelleri */
try{const _st=savasTamHTML;savasTamHTML=function(){let h=_st.apply(this,arguments);
 try{const sv=S.savas;if(!sv||sv.bitti||sv.ogr)return h;let ek='';
  const sec=sv.faz==='sonuc'?'':'';
  if(sv.oy){ek+=`<div class="kocbar" style="white-space:normal;text-align:center;border-color:#e8c25a">⏳ <b>Destek yolda:</b> ${sv.oy.kalan} gün kaldı (${sv.oy.L.map(c=>esc(CITY_EK[c].lord)).join(', ')})</div><div class="svek">
   <button class="chip" data-a="krl" data-t="kt145" data-k="baskin">🔥 Küçük baskın · 2 gün<small>Düşmanı %3–6 azalt; risk var.</small></button>
   <button class="chip" data-a="krl" data-t="kt145" data-k="siper">🧱 Siperde bekle · 2 gün<small>Moral +5.</small></button>
   <button class="chip" data-a="krl" data-t="kt145" data-k="kesif">🕵 Keşif · 2 gün<small>Sonraki niyeti öğren.</small></button></div>`;}
  else if((sv.ilk||0)>=300&&!sv.destek144&&mulkler().length&&gelecek().length)ek+=`<div class="svek"><button class="chip" data-a="krl" data-t="kt145" data-k="oyala">⏳ Oyala ve destek çağır<small>Vassallar ${eta(gelecek())} günde gelir; o sürede baskınlarla düşmanı yıp.</small></button></div>`;
  const dz=Object.keys(FORM);const bil=dz.filter(bilir);
  if(bil.length||(sv.ilk||0)>=200){ek+=`<div class="kocbar" style="white-space:normal">📚 <b>Savaş düzenleri</b> <small>(kitaplardan öğrenilir)</small></div><div class="svek" style="flex-wrap:wrap">${dz.map(id=>{const F=FORM[id],b=bilir(id);return b?`<button class="chip" data-a="krl" data-t="kt145" data-k="f_${id}">${F.ik} ${F.ad}<small>${F.not}</small></button>`:'';}).join('')}</div>`;}
  const i=h.lastIndexOf('</div>');h=h.slice(0,i)+ek+h.slice(i);}catch(e){if(window.console)console.error('k145',e);}return h;};}catch(e){}
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='kt145'))return _kt.apply(this,arguments);
 if(!S.savas||S.savas.bitti)return true;
 if(d.k==='oyala'){oyalaBasla();kaydet();render();return true;}
 if(d.k.indexOf('f_')===0){form(d.k.slice(2));kaydet();render();return true;}
 oyalaAdim(d.k);return true;};
/* karakter ekranı: bilgi ve savaş düzenleri */
try{const _kh=karakterHTML;karakterHTML=function(){let h=_kh.apply(this,arguments);try{
 /* meydan savaşı canlıdır, eski düzen düğmeleri orada yoktur: her kitabın sahada gerçekten değiştirdiği şey yazılır (KITAP_SAVAS, oyun_43) */
 const oku=(S.okunan||[]),KS=window.KITAP_SAVAS||{},hep=Object.keys(KS).filter(id=>KITAPLAR[id]),bil=hep.filter(id=>oku.includes(id)),DK=window.KITAP_DUZEN||{},dzB=Object.keys(DK).filter(k=>DK[k].k.some(x=>oku.includes(x))),
  dzY=dzB.length?`<p class="note">🚩 <b>Bildiğin düzenler</b><br>${dzB.map(k=>`<span>${DK[k].ad}</span>`).join(', ')}</p>`:'',
  dz=bil.map(id=>`<p class="note">⚔ <b>${esc(KITAPLAR[id].ad)}</b><br>${esc(KS[id][1])}</p>`).join('')+dzY+(bil.length<hep.length?`<p class="note">📚 ${hep.length} savaş kitabından ${bil.length} tanesini okudun. ${bil.length?'Okunacaklar':'Her biri meydanda bir şeyi değiştirir'}: ${hep.filter(id=>!oku.includes(id)).slice(0,4).map(id=>esc(KITAPLAR[id].ad)).join(', ')}${hep.length-bil.length>4?'…':'.'}</p>`:'');
 const etki=[['siyasetname','Siyasetnâme: vassal ikna şansı +5%'],['kutadgu','Kutadgu Bilig: ikna +3%'],['mukaddime','Mukaddime: ikna +5%, vassal sadakati daha kararlı'],['prens','Hükümdar: ikna +7%'],['kabus','Kâbusnâme/Retorik: ikna +3% (her biri)'],['retorik','Retorik: ikna +3%'],['pacioli','Pacioli: kale gideri −15%, vassal haracı +15%'],['bahriye','Kitâb-ı Bahriye: seferler %20 kısa'],['kanun','Kânûn: hekimlik +60; savaşta hekimlik arttıkça daha çok yaralı kurtulur (en çok %40)']].filter(([id])=>oku.includes(id)).map(([,t])=>`<p class="note">📖 ${esc(t)}</p>`).join('');
 const b=`<div class="win"><h3>📚 Bilgi ve savaş dersleri</h3><div class="sec">${dz}${etki||'<p class="note">Okuduğun kitapların kalıcı etkileri burada görünür.</p>'}</div></div>`;
 const i=h.lastIndexOf('</div>');h=h.slice(0,i)+b+h.slice(i);}catch(e){}return h;};}catch(e){}
window.__kitap145={ok:OK,form:FORM};
if(typeof document!=='undefined'&&document.head&&document.head.appendChild){const st=document.createElement('style');st.textContent='#app .win .hargrup:has(>h4){padding:0 12px 8px}#app .win .gr139{display:grid!important;grid-template-columns:1fr auto;align-items:center;gap:6px;border-bottom:1px solid rgba(255,255,255,.12);padding:4px 0}#app .win .gr139 p.note{margin:0!important}#app .win .gr139 .chips{display:grid!important;grid-template-columns:1fr 1fr!important;gap:5px!important;margin:0!important;padding:0!important}#app .win .gr139 .chip{min-height:42px!important;width:auto!important;min-width:78px!important;padding:3px 6px!important;margin:0!important;font-size:13px!important}';document.head.appendChild(st);}
})();

/* ADIM 146: nesil değişimi: yeni sistemler mirasla birlikte nasıl geçer */
(function(){
if(typeof window==='undefined'||window.__varis146)return;window.__varis146=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const _vs=varisSec;
varisSec=function(i){
 let K=null,V=[],c=null,mir=false,edu=0;
 try{K=krl();V=varisler();c=V[i];mir=!!(c&&K.varis&&c.ad===K.varis);edu=K.edu||0;}catch(e){}
 const kardes=V.filter((x,j)=>j!==i&&x.cins!=null).length;
 const r=_vs.apply(this,arguments);if(!r)return r;
 const log=[];
 try{
  /* cenaze ve miras harcı */
  const harc=Math.round((S.para||0)*0.08);if(harc>0){S.para-=harc;log.push(`Cenaze ve miras harcı: −${harc} akçe`);}
  /* vassallar: yeni hükümdara biat etmeli */
  const f=S.sf143;if(f&&f.vas){const L=Object.keys(f.vas);let gid=[];
   L.forEach(cc=>{const v=f.vas[cc];if(!v)return;v.sad=cl(v.sad-(mir?8+Math.round((3-Math.min(3,edu))*3):22),0,100);
    if(v.sad<30&&Math.random()<.6){delete f.vas[cc];if(f.kont)delete f.kont[cc];try{S.lordIliski[cc]=Math.max(-100,(S.lordIliski[cc]||0)-25);}catch(e){}gid.push((CITY_EK[cc]&&CITY_EK[cc].lord)||cc);}});
   if(L.length)log.push(gid.length?`Biat etmeyen vassallar: ${gid.join(', ')}`:'Vassallar yeniden biat etti');}
  /* kütüphane: kitaplar kalır, bilgi kısmen geçer */
  if(Array.isArray(S.okunan)&&S.okunan.length){const keep=Math.ceil(S.okunan.length*(0.35+0.1*Math.min(3,edu)+(mir?0.1:0)));const eski=S.okunan.length;S.okunan=S.okunan.slice(0,keep);if(eski>keep)log.push(`Kütüphane kaldı; ${eski-keep} kitabı yeniden okuman gerek`);}
  /* kardeş çekişmesi */
  if(kardes>0&&!mir&&Math.random()<.5){const k=Math.round(orduSay()*.08);try{askerKayip(k);}catch(e){}if(S.asker)S.asker.moral=cl((S.asker.moral||70)-8,0,100);log.push(`Kardeşin tahtı çekiştirdi; ${k} asker ona geçti, moral −8`);}
  /* tören */
  S.hikayeKart={baslik:`${S.nesil}. nesil`,satir:[`${S.ad} hanedanın başına geçti.`,...log.slice(0,4)],odul:'Yeni nesil, yeni hikâye',dugme:'Devam et'};
 }catch(e){if(window.console)console.error('v146',e);}
 return r+(log.length?' '+log.join('. ')+'.':'');};
/* veliaht uyarısı: 55 yaşında */
try{const _gi=gunIsle;gunIsle=function(){const r=_gi.apply(this,arguments);try{
 if(S&&!S.olum&&yas()>=55&&!S.veliUyar146){let K=krl(),V=varisler();if(V.length&&!K.varis){S.veliUyar146=S.gun;toast('Yaşlandın; bir veliaht belirlemeyi düşün (Krallık › Hanedan).');}}
 }catch(e){}return r;};}catch(e){}
/* karakter ekranında nesil */
try{const _kh=karakterHTML;karakterHTML=function(){let h=_kh.apply(this,arguments);try{if((S.nesil||1)>1){const i=h.indexOf('<h');if(i>=0)h=h.slice(0,i)+`<p class="note">🏛 ${S.nesil}. nesil hükümdar</p>`+h.slice(i);}}catch(e){}return h;};}catch(e){}
window.__varis146=1;})();

/* ADIM 147: sofra sahnesi ve diyalog · arka sokak kavgacıları (kol sallama animasyonu) */
(function(){
if(typeof window==='undefined'||window.__sahne147)return;window.__sahne147=1;
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const rnd=L=>L[Math.floor(Math.random()*L.length)];
if(document.head&&document.createElement){const st=document.createElement('style');st.id='sahne147css';
 st.textContent=`
.kg-f .kg-l1{transform-origin:0 0;animation:kgl 0.5s ease-in-out infinite alternate}.kg-f .kg-l2{animation:kgl 0.5s ease-in-out infinite alternate-reverse}
@keyframes kgl{from{transform:translateX(-.8px)}to{transform:translateX(.8px)}}
.kg-f .kg-t{animation:kgt .5s ease-in-out infinite alternate}@keyframes kgt{from{transform:translateY(0)}to{transform:translateY(-.7px)}}
.kg-f .kg-pu{animation:kgp .7s cubic-bezier(.3,0,.2,1) infinite}.kg-f .kg-pu2{animation:kgp .7s cubic-bezier(.3,0,.2,1) infinite;animation-delay:-.35s}
@keyframes kgp{0%{transform:rotate(calc(var(--s)*-58deg))}30%{transform:rotate(calc(var(--s)*14deg))}45%{transform:rotate(calc(var(--s)*14deg))}100%{transform:rotate(calc(var(--s)*-58deg))}}
.kg-f .kg-sw{animation:kgsw 1.4s ease-in-out infinite alternate}@keyframes kgsw{from{transform:translateX(-1.6px)}to{transform:translateX(1.6px)}}
.kg-hit{opacity:0;transform-box:fill-box;transform-origin:center;animation:kgh .7s infinite}@keyframes kgh{0%,22%{opacity:0;transform:scale(.4)}30%{opacity:1;transform:scale(1.25)}46%,100%{opacity:0;transform:scale(1.5)}}
.kg-ch{transform-box:fill-box;transform-origin:50% 100%;animation:kgc .5s ease-in-out infinite alternate}@keyframes kgc{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
.sf-m{animation:sfm 2.6s ease-in-out infinite alternate}@keyframes sfm{from{opacity:.75}to{opacity:1}}
.sf-fl{transform-box:fill-box;transform-origin:50% 100%;animation:sff .45s ease-in-out infinite alternate}@keyframes sff{from{transform:scaleY(.86) skewX(-3deg)}to{transform:scaleY(1.08) skewX(3deg)}}
.sfscene{border:1px solid #3a2a18;border-radius:10px;overflow:hidden;margin:6px 0}.sfscene svg{width:100%;display:block}
@media (prefers-reduced-motion:reduce){.kg-f *,.kg-hit,.kg-ch,.sf-fl{animation:none!important}}`;
 document.head.appendChild(st);}
/* ---- kavgacı ---- */
function kavgaci(cx,gov,deri,yon,gecik,kilic){const s=yon,sx=cx+s*3.6,sy=102,sx2=cx-s*3.6;
 return `<g class="kg-f kg-sw" style="animation-delay:${gecik}s">
 <ellipse cx="${cx}" cy="122" rx="10" ry="2.3" fill="#000" opacity=".45"/>
 <g class="kg-l1"><path d="M${cx-4} 110 L${cx-6} 121" stroke="#2c2018" stroke-width="3.4" stroke-linecap="round"/></g>
 <g class="kg-l2"><path d="M${cx+4} 110 L${cx+6.5} 121" stroke="#2c2018" stroke-width="3.4" stroke-linecap="round"/></g>
 <g class="kg-t"><path d="M${cx-6.5} 111 L${cx-5.6} 99 Q${cx} 96 ${cx+5.6} 99 L${cx+6.5} 111Z" fill="${gov}" stroke="#0006" stroke-width=".5"/>
 <rect x="${cx-6.4}" y="107.2" width="12.8" height="2.2" fill="#c9a24a" opacity=".85"/>
 <path d="M${sx2} ${sy-1} Q${sx2-s*4} ${sy+4} ${sx2-s*1} ${sy+7}" stroke="${gov}" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="${sx2-s*1}" cy="${sy+7.4}" r="2" fill="${deri}"/>
 <circle cx="${cx}" cy="93" r="5" fill="${deri}" stroke="#0007" stroke-width=".5"/><path d="M${cx-5} 92 Q${cx} 86 ${cx+5} 92 Q${cx} 89.5 ${cx-5} 92Z" fill="#241408"/><circle cx="${cx+s*2}" cy="93" r=".7" fill="#1a1008"/><path d="M${cx+s*0.6} 96 h${s*3}" stroke="#7a2a1a" stroke-width=".8"/>
 <g class="${gecik?'kg-pu2':'kg-pu'}" style="--s:${s};transform-origin:${sx}px ${sy}px"><path d="M${sx} ${sy} L${sx+s*10} ${sy-1.2}" stroke="${gov}" stroke-width="3.2" stroke-linecap="round"/><circle cx="${sx+s*11}" cy="${sy-1.2}" r="2.5" fill="${deri}" stroke="#0007" stroke-width=".4"/>${kilic?`<path d="M${sx+s*12} ${sy-1.6} L${sx+s*25} ${sy-13}" stroke="#cfd6dc" stroke-width="1.8" stroke-linecap="round"/><path d="M${sx+s*12} ${sy-1.6} L${sx+s*25} ${sy-13}" stroke="#fff" stroke-width=".6" stroke-linecap="round" opacity=".8"/><path d="M${sx+s*11} ${sy-3.4} l${s*3} 3.4" stroke="#a8842a" stroke-width="1.4" stroke-linecap="round"/>`:''}</g></g></g>`;}
function kavgaSahne(){
 const hit=(x,g)=>`<g class="kg-hit" style="animation-delay:${g}s"><path d="M${x} 94 l1.6 4 4-1.6-2.6 3.6 3.8 2-4.4.2.6 4.2-2.8-3.2-3 3 .6-4.2-4.2-.4 3.6-2.2-2.4-3.6 3.8 1.6z" fill="#ffd36a" stroke="#ff7a2a" stroke-width=".5"/></g>`;
 const iz=(x,c,d)=>`<g class="kg-ch" style="animation-delay:${d}s"><path d="M${x-4} 122 V104 Q${x} 99 ${x+4} 104 V122Z" fill="${c}" opacity=".92"/><circle cx="${x}" cy="97" r="4.2" fill="#a47a54"/><path d="M${x-3.4} 103 L${x-8} 91" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><path d="M${x+3.4} 103 L${x+8} 90" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><circle cx="${x-8.4}" cy="90" r="1.7" fill="#a47a54"/><circle cx="${x+8.4}" cy="89" r="1.7" fill="#a47a54"/></g>`;
 return `<g transform="translate(160 122) scale(1.45) translate(-160 -122)">`+kavgaci(140,'#2a4a8a','#c99a6a',1,0)+kavgaci(182,'#8a2a2a','#b88858',-1,.35)+hit(153,0)+hit(170,.35)+'</g>'
  +[48,70,92,232,254,276].map((x,i)=>iz(x,['#5a2a2a','#2a3a5a','#4a3a1a'][i%3],i*.13)).join('');}
const _sc=scene;
scene=function(k){let h=_sc.apply(this,arguments);
 try{if(k==='savas'&&typeof h==='string'&&h.indexOf('class="kg-f')<0){const i=h.lastIndexOf('</svg>');if(i>0){const hit=(x,g)=>`<g class="kg-hit" style="animation-delay:${g}s"><path d="M${x} 92 l1.6 4 4-1.6-2.6 3.6 3.8 2-4.4.2.6 4.2-2.8-3.2-3 3 .6-4.2-4.2-.4 3.6-2.2-2.4-3.6 3.8 1.6z" fill="#ffd36a" stroke="#ff7a2a" stroke-width=".5"/></g>`;
   h=h.slice(0,i)+`<g transform="translate(160 138) scale(1.55) translate(-160 -122)">`+kavgaci(142,'#2a4a8a','#c99a6a',1,0,true)+kavgaci(180,'#7a2a2a','#b88858',-1,.35,true)+hit(158,0)+hit(165,.35)+`</g>`+h.slice(i);}}
  if(k==='arka'&&typeof h==='string'&&h.indexOf('ys-lungeL')>=0){
  h=h.replace(/<g class="ys-lungeL">[\s\S]*?<\/g>/,'').replace(/<g class="ys-lungeR">[\s\S]*?<\/g>/,'');
  const i=h.lastIndexOf('</svg>');if(i>0)h=h.slice(0,i)+kavgaSahne()+h.slice(i);}}catch(e){if(window.console)console.error('k147',e);}
 return h;};
/* ---- sofra sahnesi ---- */
const SR=()=>{try{return S.sir135&&S.sir135.w;}catch(e){return null;}};
function sofraSVG(){
 const mum=(x,d)=>`<rect x="${x-1.4}" y="84" width="2.8" height="22" fill="#e8dcc0"/><path class="sf-fl" style="animation-delay:${d}s" d="M${x} 76 q-3.6 5 0 9 q3.6-4 0-9z" fill="#ffb83a"/><path class="sf-fl" style="animation-delay:${d+.1}s" d="M${x} 79 q-1.6 3 0 5 q1.8-2 0-5z" fill="#fff0b0"/><ellipse cx="${x}" cy="86" rx="9" ry="6" fill="#ffcf6a" opacity=".13"/>`;
 const tabak=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="2.6" fill="#d8d0b8" stroke="#8a7a58" stroke-width=".6"/><ellipse cx="${x}" cy="${y-.4}" rx="5.4" ry="1.5" fill="#f2ecd8"/>`;
 const kadeh=(x,y)=>`<path d="M${x-2} ${y-6} h4 l-.6 5 h-2.8z" fill="#d8b04a" stroke="#6a5018" stroke-width=".4"/><rect x="${x-1.6}" y="${y-1}" width="3.2" height=".9" fill="#a8842a"/>`;
 return `<div class="sfscene"><svg viewBox="0 0 320 150" role="img" aria-label="Lordun sofrası"><defs><linearGradient id="sfw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a12"/><stop offset="1" stop-color="#150d08"/></linearGradient><radialGradient id="sfg" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#ffd890" stop-opacity=".35"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient></defs>
 <rect width="320" height="150" fill="url(#sfw)"/>
 <path d="M40 18 h50 v50 q-25 -22 -50 0z" fill="#0c1230" stroke="#6a4a22" stroke-width="3"/><circle cx="70" cy="34" r="6" fill="#f2ecd2"/><path d="M230 18 h50 v50 q-25 -22 -50 0z" fill="#0c1230" stroke="#6a4a22" stroke-width="3"/><circle cx="262" cy="40" r="1" fill="#fff"/><circle cx="244" cy="30" r="1" fill="#fff"/>
 <path d="M130 8 q30 18 60 0" stroke="#7a2a2a" stroke-width="9" fill="none" opacity=".75"/><path d="M0 98 H320 V150 H0Z" fill="#1c120a"/>
 <ellipse cx="160" cy="86" rx="110" ry="40" fill="url(#sfg)"/>
 <!-- ziyafetçiler -->
 <g class="sf-m"><path d="M62 108 V86 Q80 78 98 86 V108Z" fill="#4a2a5a"/><circle cx="80" cy="74" r="8.5" fill="#c99a6a"/><path d="M71 70 Q80 58 89 70 Q80 66 71 70Z" fill="#e8e0c8"/><path d="M74 80 Q80 90 86 80 Q80 84 74 80Z" fill="#241408"/></g>
 <g class="sf-m" style="animation-delay:-1s"><path d="M142 108 V86 Q160 78 178 86 V108Z" fill="#8a2a4a"/><circle cx="160" cy="74" r="8" fill="#e0b48c"/><path d="M151 72 Q151 60 160 59 Q169 60 169 72 Q165 66 160 66 Q155 66 151 72Z" fill="#2a1408"/><path d="M151 70 Q160 64 169 70" stroke="#d8b04a" stroke-width="1.3" fill="none"/></g>
 <g class="sf-m" style="animation-delay:-1.8s"><path d="M222 108 V86 Q240 78 258 86 V108Z" fill="#2a4a6a"/><circle cx="240" cy="74" r="8" fill="#d8a982"/><path d="M231 70 Q240 62 249 70 Q240 66 231 70Z" fill="#2a1a0c"/></g>
 <!-- masa -->
 <rect x="30" y="104" width="260" height="9" fill="#8a2a22"/><path d="M30 104 H290 L296 113 H24Z" fill="#a23228"/><rect x="40" y="113" width="8" height="30" fill="#2a1a0e"/><rect x="272" y="113" width="8" height="30" fill="#2a1a0e"/>
 <path d="M30 104 q130 -5 260 0" stroke="#e8c874" stroke-width="1" fill="none" opacity=".7"/>
 ${tabak(70,103)}${tabak(250,103)}${tabak(126,103)}${tabak(194,103)}
 <path d="M146 101 q14 -9 28 0 q-14 4 -28 0z" fill="#8a5a2a" stroke="#4a2c10" stroke-width=".6"/><circle cx="154" cy="96.4" r="2" fill="#d8883a"/><circle cx="160" cy="95.4" r="2" fill="#c8302a"/><circle cx="166" cy="96.4" r="2" fill="#7aa83a"/>
 ${kadeh(108,103)}${kadeh(212,103)}${kadeh(92,103)}${kadeh(228,103)}
 ${mum(118,0)}${mum(202,.2)}
 </svg></div>`;}
function sofraDiyalog(c){
 try{const R=SR(),w=R&&R[c];if(!w)return '';
  const K=(S.sofra147=S.sofra147||{});const D=K[c]||{son:[{kim:'o',metin:w.asama>=1?'Yine buradasınız, sofranın şerefi.':'Misafirimiz muydu? Buyurun, yer var.'}]};
  const tip=(w.yas>=45)?'dul':'kiz';
  const pw=portre({tip,yas:w.yas,kul:(typeof SEHIR_KULTUR==='function'?SEHIR_KULTUR(c):'osm'),seed:'sofra'+w.ad,ruh:(D.ruh||(w.gonul>=40?'mutlu':'notr')),konusuyor:true,uid:w.son});
  const ps=oyuncuPortre('notr','sf'+c);
  const L=D.son.slice(-2);
  return L.map(x=>x.kim==='sen'?diyalogHTML(ps,S.ad,'Misafir',esc(x.metin),'sen'):diyalogHTML(pw,w.ad,`${ekTR(esc(CITY_EK[c].lord),'in')} eşi · ${w.yas} yaşında`,esc(x.metin),'o')).join('');
 }catch(e){return '';}}
const SEN={takdim:['Hanımefendi, sofranızda yer bulmak benim için şeref.','Lordum sağ olsun, sizinle tanışmak büyük mutluluk.'],
 konus:['Bu şehrin hikâyelerini sizden dinlemek isterim.','Sofranın en güzel tarafı sohbeti.','Bahçenizin gülleri meşhur diye duydum.'],
 hediye:['Küçük bir armağan, ev sahibesine bir teşekkür.','Bunu sizin gibi bir hanıma yakışır diye getirdim.']};
const ON={iyi:['Ne kadar nazik bir misafirsiniz; lütfen sık gelin.','Güldüm bile, kimse bu kadar güzel konuşmamıştı.','Bu masada sizinle konuşmak hoş.'],
 notr:['Hmm, buyurun, yemekler soğumasın.','Lordum bizi izliyor; yine de dinlerim sizi.'],
 kotu:['Lordumun gözü üzerimizde, lütfen.','Bunu kabul edemem, anlayın.','Sözleriniz biraz fazla cesur, misafirimiz.']};
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='sir135'&&(d.k==='takdim'||d.k==='konus'||d.k==='hediye')))return _kt.apply(this,arguments);
 const c=S.sehir;let w0=null,g0=0,s0=0;try{const R=SR();w0=R&&R[c];if(w0){g0=w0.gonul;s0=w0.sup;}}catch(e){}
 const r=_kt.apply(this,arguments);
 try{const R=SR(),w=R&&R[c];if(w&&w0){const dg=w.gonul-g0,ds=w.sup-s0,ok=dg>0||(d.k==='takdim'&&w.asama>=1);
  const sen=rnd(SEN[d.k]||SEN.konus);const on=ok?(dg>=5?rnd(ON.iyi):rnd(ON.notr)):rnd(ON.kotu);
  (S.sofra147=S.sofra147||{})[c]={son:[{kim:'sen',metin:sen},{kim:'o',metin:on}],ruh:ok?(dg>=5?'mutlu':'notr'):'kizgin'};try{kaydet();}catch(e){}try{render();}catch(e){}}}catch(e){}
 return r;};
const _pi=panelIcerik;
PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{
 try{if(k==='lord'&&typeof h==='string'){const c=S.sehir,R=SR(),w=R&&R[c];const i=h.indexOf('<div class="sec"><h4>🍽 ');
  if(i>=0&&w){h=h.slice(0,i)+sofraSVG()+(w.asama>=0?sofraDiyalog(c):'')+h.slice(i);}}}catch(e){if(window.console)console.error('sf147',e);}
 return h;}});

/* ---- dövüş ekranı: rakibin kolları ve silahı sallanır ---- */
try{const P=DONEM.al().dovus.poz;
 ['rakip','yumruk'].forEach(set=>{if(!P[set])return;Object.keys(P[set]).forEach(h=>{const f=P[set][h];if(f.__rk)return;
  const w=H=>{const r=f(H);if(!r)return r;const sar=(s,c)=>s?`<g class="rk-a rk-${h} ${c||''}">${s}</g>`:s;
   r.kollar=sar(r.kollar);r.arka=sar(r.arka);r.on=sar(r.on,'rk-on');return r;};w.__rk=1;P[set][h]=w;});});}catch(e){if(window.console)console.error('rk147',e);}
if(document.head&&document.createElement){const st2=document.createElement('style');st2.id='rk147css';
 st2.textContent=`.rk-a{transform-origin:150px 140px;animation:rka .6s ease-in-out infinite alternate}@keyframes rka{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}
.rk-sol,.rk-sag,.rk-ust{animation:rkw .38s ease-in-out infinite alternate}@keyframes rkw{from{transform:rotate(-6deg) translateY(3px)}to{transform:rotate(4deg) translateY(-5px)}}
.rk-on{transform-origin:150px 200px}
.a-vur .rk-a,.a-yedi .rk-a,.a-blok .rk-a,.a-takas .rk-a{animation:none}
@media (prefers-reduced-motion:reduce){.rk-a{animation:none!important}}`;document.head.appendChild(st2);}
window.__sahne147=1;
})();

/* ADIM 148: dövüş yorgunluğu — enerji harcanır, yorgunken dövüş ağırlaşır, enerji yoksa girilemez */
(function(){
if(typeof window==='undefined'||window.__yorgun148)return;window.__yorgun148=1;
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
try{Object.assign(ENERJI,{sokak:30,trn:50,cete:60,arena:25,antrenman:25});}catch(e){}
const E=()=>{try{return enerji();}catch(e){return 100;}};
const GIRIS={trn113:50,arenaGir:25,ant113:25,turnuvaGir:45};
function yorgunUyari(n){try{toast(`Enerjin bitmiş (${Math.round(E())}/${n}). Git, handa bir gece dinlen.`);}catch(e){}}
if(window.addEventListener)window.addEventListener('click',function(ev){
 try{const t=ev.target&&ev.target.closest&&ev.target.closest('[data-a]');if(!t||!S)return;const a=t.dataset.a;let n=0;
  if(GIRIS[a])n=GIRIS[a];
  else if(a==='krl'&&t.dataset.t==='y85'){if(t.dataset.k==='dovus')n=ENERJI.sokak;else if(t.dataset.k==='meydan')n=ENERJI.cete;}
  if(n&&E()<n){ev.stopImmediatePropagation();ev.preventDefault();yorgunUyari(n);}
 }catch(e){}},true);
const _db=duelloBaslat;
duelloBaslat=function(o){const r=_db.apply(this,arguments);
 try{const d=S.duello;if(!d||d.yorgun148!=null)return r;
  /* tek kural: çok turlu etkinlik enerjiyi girişte BİR KEZ alır; turlar arasında enerji düşmez, yorgunluk girişteki kalan enerjiye göre sabittir */
  const tip=d.tip;let c=0,devam=false;
  if(tip==='sokak'){if(d.trn===1){devam=(d.rd||0)>0;c=devam?0:ENERJI.trn;}else c=ENERJI.sokak;}
  else if(tip==='arena'){if(d.trn===2){devam=(d.rd||0)>0;c=devam?0:ENERJI.antrenman;}else c=ENERJI.arena;}
  else if(tip==='cetekapi'||(tip==='cetelider'&&d.kapi!=null)){devam=(d.kapi||0)>0;c=devam?0:ENERJI.cete;}
  else if(tip==='cetelider')c=ENERJI.cete;
  else if(tip==='turnuva'){devam=true;}
  if(c||devam){if(c){S.enerji=Math.max(0,E()-c);S.yorgunEv={e:E()};}const e=devam&&S.yorgunEv?S.yorgunEv.e:E();d.yorgun148=e;
   const f=0.6+0.4*Math.min(1,e/60);
   if(f<1){d.can=Math.max(20,Math.round(d.can*f));d.canMax=d.can;d.sure=Math.max(1.8,Math.round(d.sure*(0.8+0.2*f)*10)/10);d.yorgunNot=e<20?'Bitkin düşmüşsün; ayakta zor duruyorsun.':'Yorgunsun; darbeler daha ağır, süre daha kısa.';}}
 }catch(e){if(window.console)console.error('y148',e);}return r;};
const _pi=panelIcerik;
PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{
 try{if((k==='arka'||k==='arena')&&typeof h==='string'){const e=Math.round(E());
  const b=`<div class="sec"><div class="sk"><span>😮‍💨 Enerji</span><span class="bar"><i style="width:${e}%;background:${e<30?'var(--red)':e<60?'#c9a24a':'var(--green)'}"></i></span><b>${e}</b></div>${e<50?'<p class="note">Üst üste dövüşmek yorar. Çok turlu etkinlikler (turnuva, antrenman, çete kapısı) enerjiyi girişte bir kez alır; turlar arasında düşmez. Yetmiyorsa handa bir gece dinlen.</p>':''}</div>`;
  h=b+h;}}catch(e){}return h;}});
window.__yorgun148=1;
})();

/* ================= ADIM 149: HİKÂYE ZİNCİRİ — sistemler tanıdık yüzlerle açılır (yalnız yeni oyunlarda) ================= */
(function(){
const MAP={tuccar:'tuccar',demirci:'demirci',mekan:'hamam',saray:'saray',sarraf:'saray',emlak:'saray',atolye:'lonca',kervan:'lonca',fetih:'harita'};
const TILE={pazar:'pazar',arena:'arena',tuccar:'tuccar',demirci:'demirci',atolye:'lonca',lord:'saray',banka:'saray',arka:'arka'};
const ZY=()=>(typeof S!=='undefined'&&S&&S.zincir)?S.zincir:null;
const zAc=g=>{const Z=ZY();return !Z||Z.ac[g]!=null||(typeof CFG!=='undefined'&&CFG.hepsiAcik);};
const hanci=()=>{const h=(typeof HANLAR!=='undefined'&&HANLAR[ZY().c])||['Han','Hancı'];return h[1];};
const pn=()=>(S.panel||'');
const dinlenYeri=()=>{const L=mekanlar(S.sehir);return L.find(m=>m.tur!=='ibadet')||L[0];};
const trnBitti=()=>!!(S.turnuva&&S.turnuva.bitti)||(S.kupalar||[]).length>0;
const trnKatildi=()=>Object.keys(S.turnuvaKatil||{}).length>0||!!(S.turnuva&&S.turnuva.c);
const ZINCIR=[
 {id:'han0',loc:()=>pn()==='han',cond:()=>true,ac:[],
  kisi:()=>({ad:hanci(),rol:'Hancı',tip:'tuccar',yas:48}),
  baslik:'Handa · İlk iş',
  satir:()=>['Hoş geldin evlat. Yüzün yorgun, ceketin ince; ama omuzların dik.','Bu şehirde cebinde akçe olmadan kimse kimseyi dinlemez. Bak şuraya: İş verenler. Hancı kimin ne istediğini bilir.','Bir iş seç, ayrıntısına bak, uygunsa kabul et. İlk akçeni kazan; gerisi arkadan gelir.'],
  hedef:'İş verenlerden birini seç ve kabul et.',ip:'📜 Han › İş verenler.'},
 {id:'pazar',loc:()=>pn()==='han'||pn()==='',cond:()=>(S.gorevler||[]).length>0||S.gun>=2,ac:['pazar'],
  kisi:()=>({ad:hanci(),rol:'Hancı',tip:'tuccar',yas:48}),
  baslik:'Hancıdan haber · Pazarın yolu',
  satir:()=>['İş aldın, güzel. Ama iş bitene kadar karnını doyuracak bir şeyler lazım.','Meydandaki pazara uğra. Elindeki bir şeyi sat, ihtiyacın olanı al; fiyatlar her gün değişir, gözünü açık tut.','Pazar, bu şehrin kalbidir; kim neyi pahalıya alıyor oradan anlarsın.'],
  hedef:'Pazara git ve bir mal sat ya da al.',ip:'⚖ Pazar (şehir ekranı).'},
 {id:'arena',loc:()=>pn()==='pazar',cond:()=>((S.say||{}).sat||0)>0||S.gun>=(ZY().t.pazar||0)+2,ac:['arena'],
  kisi:()=>({ad:'Pazarcı Kerim',rol:'Pazar esnafı',tip:'tuccar',yas:44}),
  baslik:'Pazar · Davul sesleri',
  satir:()=>['Duyuyor musun davulları? Bu hafta meydanda turnuva var.','Arena’ya uğra, adını yazdır. Kazanırsan nam yaparsın; kaybedersen de kimin kim olduğunu öğrenirsin.','Kalabalığın önünde kılıç sallayan adam, bir şehrin gözüne girer.'],
  hedef:'Arena’ya git, turnuvaya bak.',ip:'🏟 Arena (şehir ekranı).'},
 {id:'tuccar',loc:()=>pn()==='han',cond:()=>trnBitti()||S.gun>=(ZY().t.arena||0)+7,ac:['tuccar'],
  kisi:()=>({ad:'Gemici Yusuf',rol:'Gemici',tip:'tuccar',yas:38}),
  baslik:'Handa · Tuzlu bir tanıdık',
  satir:()=>['Seni meydanda gördüm; kol sallayışın fena değil. Ben Yusuf; gemiyle mal taşırım.','Yanında biraz sermaye varsa, limandaki tüccarlara uğra. Kim neyi nerede pahalıya alıyor, onlardan öğrenirsin.','Tüccar dediğin elinin kiriyle zengin olmaz, kulağıyla olur. Söyle, selamım var.'],
  hedef:'Tüccara uğra.',ip:'🧳 Tüccar (şehir ekranı).'},
 {id:'demirci',loc:()=>pn()==='tuccar',cond:()=>true,ac:['demirci'],
  kisi:()=>({ad:'Tüccar Rıdvan',rol:'Tüccar',tip:'tuccar',yas:55}),
  baslik:'Tüccar · Kuzenin demirhanesi',
  satir:()=>['Yusuf mu gönderdi? Hay aksi... sağ olsun, adam iyidir.','Sopayla dolaştığını görüyorum. Bu şehirde sopa ile fazla yol alınmaz. Kuzenim Davud demirci; iyi çelik döver.','Bir ara demir dövmek istersen yanına uğra. Benim adımı söylersen eline fazla yüklenmez.'],
  hedef:'Demirciye uğra.',ip:'⚒ Demirci (şehir ekranı).'},
 {id:'arka',loc:()=>pn()==='demirci',cond:()=>true,ac:['arka'],
  kisi:()=>({ad:'Demirci Davud',rol:'Demirci',tip:'tuccar',yas:50}),
  baslik:'Demirhane · Kılıç denemek',
  satir:()=>['Rıdvan’ın adamı demek. Gel bakalım; ocak yanıyor, çekiç elde.','Demir dövmek bir şey; o silahı kana batırıp denemek başka. Meydanda turnuvalar sınırlı.','Köşeden arka sokağa dön. Orada paraya kavga eden adamlar var. Tehlikeli, ama el tezgâhtan çıkar. Gözünü açık tut.'],
  hedef:'Arka sokaklara gir ve bir düello yap.',ip:'🕳 Arka sokaklar (şehir ekranı).'},
 {id:'hamam',loc:()=>pn()==='arka',cond:()=>(ZY().duel||0)>=1,ac:['hamam'],
  kisi:()=>({ad:'Çolak Hasan',rol:'Sokak adamı',tip:'tuccar',yas:42}),
  baslik:'Arka sokak · Kan ve toz',
  satir:()=>{const M=dinlenYeri(),T=M.tur;return ['Dövüştün, kirlendin. Üstünde kan, saçında toz.',`Uğraman gereken yer: ${M.ad}. ${T==='zurhane'?'Zurhanede pehlivanlar ter döker; gücünü orada toplarsın.':T==='kimiz'?'Kımız çadırında yorgunluk kalmaz.':'Orada herkes gevşer, yorgunluk gider.'}`,'Hem orada insanlar rahat konuşur. Kim kimin adamı, hangi lord neye bakıyor; bir yudum sohbetle öğrenirsin.'];},
  hedef:'Dinlenme mekânına uğra.',ip:'🏛 Mekânlar (şehir ekranı).'},
 {id:'hoca',loc:()=>pn()==='m_'+dinlenYeri().tur,cond:()=>true,ac:['hoca'],
  kisi:()=>({ad:'Hoca Nureddin',rol:'Bilge sohbeti',tip:'lord',yas:63}),
  baslik:'Mekân · Kitap ve kılıç',
  satir:()=>['Soluklandın; şimdi kitabın sırası. Ben burada ders veririm; kılıçla kafayı beraber taşıyanın yolu açık.','Savaş düzenleri, hekimlik, ticaret, siyaset: hepsi kitapta. Sahaf Tüccar’ın yanında; eski yazmalar bulursan al, oku.','Kitap okuyan ordu, okumayandan bir adım öndedir.'],
  hedef:'Tüccar’da sahafa göz at.',ip:'🧳 Tüccar › 📚 Sahaf.'},
 {id:'lonca',loc:()=>pn()==='tuccar',cond:()=>(S.gun>=(ZY().t.hoca||0)+2)||S.para>=600,ac:['lonca'],
  kisi:()=>({ad:'Lonca Kâhyası Salih',rol:'Tüccar loncası',tip:'tuccar',yas:58}),
  baslik:'Tüccar · Lonca kapısı',
  satir:()=>['Seni epeydir izliyoruz. Çalışkansın, dilin de tutuyor.','Loncaya girdin sayılır. Artık atölye kurabilirsin; kervanbaşı tutup iki şehir arasında senin yerine ticaret yaptırabilirsin.','Ama dikkat: büyük sermaye büyük kayıp demek. Bir gün yüz kazanırsın, bir gün bin; bir gün de hiç.'],
  hedef:'Bir atölye kur ya da kervan çıkar.',ip:'🏗 Atölye ya da 🧳 Tüccar › 🐪 Kervanlar.'},
 {id:'harita',loc:()=>pn()==='han',cond:()=>S.gun>=(ZY().t.lonca||0)+2,ac:['harita'],
  kisi:()=>({ad:'Haberci Mahmud',rol:'Yolcu',tip:'tuccar',yas:34}),
  baslik:'Handa · Şehrin dışı',
  satir:()=>['Bu şehir senin için küçüldü. Kervanlar geliyor, yolcular gidiyor; dünya han kapısından başlıyor.','Başka şehirlerde hancılara sorarsan ailenin katillerinin izini duyarsın. Yol uzun ama yolcusu çok.','Haritayı sana bırakıyorum. Şehir kapısından çıkınca gerisi sende.'],
  hedef:'Şehir kapısından çık ve haritaya bak.',ip:'🗺 Harita (şehir ekranı).'},
 {id:'saray',loc:()=>pn()==='han',cond:()=>nam()>=1&&S.gun>=(ZY().t.harita||0)+3,ac:['saray'],
  kisi:()=>({ad:'Divan Kâtibi Ferhat',rol:'Saray adamı',tip:'lord',yas:45}),
  baslik:'Handa · Saraydan davet',
  satir:()=>['Adın artık meydanlarda anılıyor. Lordun salonunda seni soranlar var.','Sarayda paralı askerlik, tımar ve vasallık yolu açık; borç veren sarraflar, mülk ve vakıf işleri de.','Adım adım yükselirsin. Kapı açık, ama oraya çıplak ayakla girilmez.'],
  hedef:'Saray’a git, lordun hizmetini dinle.',ip:'🏛 Saray (şehir ekranı).'}
];
function kisiKart(s){const Z=ZY();const k=s.kisi();return {zk:1,baslik:s.baslik,satir:s.satir(),kisi:k,hedef:s.hedef||'',dugme:'Tamam'};}
function zKontrol(){const Z=ZY();if(!Z||!S||S.ekran!=='oyun'||S.mod!=='sehir')return;
 if(Z.adim>=ZINCIR.length||typeof sakinMi!=='function'||!sakinMi())return;
 const s=ZINCIR[Z.adim];let ok=false;try{ok=s.loc()&&s.cond();}catch(e){}if(!ok)return;
 if(Z.son===S.gun+'|'+pn())return;Z.son=S.gun+'|'+pn();
 Z.t[s.id]=S.gun;s.ac.forEach(g=>{if(Z.ac[g]==null)Z.ac[g]=S.gun;});Z.adim++;
 S.hikayeKart=kisiKart(s);try{gunlukYaz('🧭 '+s.baslik);}catch(e){}try{kaydet();}catch(e){}}
function zGoc154(){const Z=ZY();if(!Z||Z.mig154)return;Z.mig154=1;if(Z.adim>=1){Z.adim+=2;const g=Z.t.han0!=null?Z.t.han0:S.gun;['pazar','arena'].forEach(k=>{if(Z.ac[k]==null)Z.ac[k]=g;if(Z.t[k]==null)Z.t[k]=g;});}}
function zBasla(){if(!S||S.ekran!=='oyun'||S.zincir||S.gun!==0)return;if(typeof CFG!=='undefined'&&CFG.hepsiAcik)return;
 S.zincir={c:S.sehir,adim:0,ac:{},t:{},duel:0,dn:0};}
/* yeni oyunda ilk şehirde turnuva her zaman var (ilk iki hafta) */
const _tvs=turnuvalar;turnuvalar=function(d){const L=_tvs.apply(this,arguments);const Z=ZY();
 if(Z&&(d==null||d===0)){const f=L.filter(x=>x.c!==Z.c);f.unshift({c:Z.c,bas:0,bit:13,d:0,silah:'kılıç'});return f;}return L;};
const _acik=acik;acik=function(id){const Z=ZY();if(Z&&MAP[id]!=null){if(typeof CFG!=='undefined'&&CFG.hepsiAcik)return true;
 if(Z.ac[MAP[id]]==null)return false;if(id==='tuccar'||id==='demirci'||id==='mekan')return true;return _acik(id);}return _acik(id);};
const _kk=kilitKontrol;kilitKontrol=function(){const r=_kk.apply(this,arguments);if(ZY()&&S.acilisK)S.acilisK=S.acilisK.filter(x=>x==='ordu');return r;};
const _ki=kilitIpucuHTML;kilitIpucuHTML=function(){return ZY()?'':_ki.apply(this,arguments);};
const _ah=aktifHedef;aktifHedef=function(){const Z=ZY();if(Z&&Z.adim<ZINCIR.length){if(Z.adim===0)return {i:'🧭',m:'Handa soluklan, hancıyla konuş',ip:'🏚 Han (şehir ekranı).'};const s=ZINCIR[Z.adim-1];return {i:'🧭',m:s.hedef,ip:s.ip};}return _ah.apply(this,arguments);};
/* şehir ekranı: kilitli döşemeler hiç görünmez */
window.__tileAcik=k=>{try{if(!ZY())return true;if(TILE[k]&&!zAc(TILE[k]))return false;if(/^m_/.test(k)&&!zAc('hamam'))return false;if(k==='mulk'&&!zAc('saray'))return false;if(k==='harita'&&!zAc('harita'))return false;}catch(e){}return true;};
/* tüccar sekmeleri: sahaf hocadan, kervan loncadan sonra */
const _ts=tuccarSekHTML;tuccarSekHTML=function(){let h=_ts.apply(this,arguments);if(!ZY())return h;
 if(!zAc('hoca'))h=h.replace(/<button[^>]*data-k="sahaf"[^>]*>[\s\S]*?<\/button>/,'');
 if(!zAc('lonca'))h=h.replace(/<button[^>]*data-k="kervan"[^>]*>[\s\S]*?<\/button>/,'');return h;};
/* düello sayacı: arka sokak dersi “dövüştün” diyebilsin */
const _db=duelloBaslat;duelloBaslat=function(){const Z=ZY();if(Z)Z.duel=(Z.duel||0)+1;return _db.apply(this,arguments);};
/* kişi kartı */
const _hkh=hikayeKartHTML;hikayeKartHTML=function(){const K=S.hikayeKart;if(!K||!K.zk)return _hkh.apply(this,arguments);
 const k=K.kisi||{};let por='';try{por=k.rol==='Hancı'?portre({tip:'hanci',kul:SEHIR_KULTUR(S.sehir),seed:S.sehir+'hanci',ruh:'notr',konusuyor:true,uid:'zk'}):portre({tip:k.tip||'tuccar',kul:S.civ?S.civ.k:'osm',seed:'z149-'+(k.ad||''),yas:k.yas||45,ruh:'notr',konusuyor:true,uid:'zk'});}catch(e){}
 const sat=(K.satir||[]).map((t,i)=>`<div class="hksatir" style="animation-delay:${(0.2+i*1.1).toFixed(1)}s"><p>${t}</p></div>`).join('');
 return `<div class="win"><h3>❖ ${K.baslik}</h3><div class="hksohbet"><div class="hkpor">${por}<div class="dad">${esc(k.ad||'')}<small>${esc(k.rol||'')}</small></div></div><div class="hkbalonlar">${sat}</div></div>${K.hedef?`<div class="tx"><p class="note">🧭 Sıradaki: ${K.hedef}</p></div>`:''}<div class="chips"><button class="go" data-a="hikayeKapat">${K.dugme||'Tamam'}</button></div></div>`;};
/* Rüyalar (yaşlı adam, Tonyukuk) yalnız handa uyuyunca gelir */
const uyudu=()=>S.uyku149Gun!=null&&S.gun-S.uyku149Gun<=1;
function uykuTakip(){if(!S||S.ekran!=='oyun')return;const dn=(S.say&&S.say.dinlen)||0;if(S.dn149==null)S.dn149=dn;if(dn>S.dn149){S.dn149=dn;S.uyku149Gun=S.gun;}}
if(typeof hikayeKontrol==='function'){const _hk=hikayeKontrol;hikayeKontrol=function(){if(!uyudu())return;return _hk.apply(this,arguments);};}
/* Tonyukuk’un teklifi: handa uyumadıysa geri al, sonra tekrar denenir */
const _gi=gunIsle;gunIsle=function(){try{uykuTakip();}catch(e){}const r=_gi.apply(this,arguments);try{uykuTakip();if(S&&S.hikayeKart&&S.hikayeKart.varis==='teklif'&&!uyudu()){S.hikayeKart=null;S.varis=undefined;}}catch(e){}return r;};
const _r=render;render=function(){try{uykuTakip();zBasla();zGoc154();zKontrol();}catch(e){if(window.console)console.error('z149',e);}return _r.apply(this,arguments);};
window.__z149={ZINCIR,zAc,zBasla,zKontrol};
})();

/* ================= ADIM 150: PAZARDA SİLAH TEZGÂHI, PAHALI VE ÇEŞİTLİ ZIRHLAR, YER TANITIMLARI ================= */
(function(){
/* ---------- zırhlar: pahalı ve çeşitli ---------- */
const ZF={deribas:120,migfer:600,tolga:1600,kece:350,zincir:2000,pullu:5500,cicak:3200,korazin:3600,krug:14000,derikol:100,demirkol:450,dizcek:400,
 kulahhud:1800,cahar:5200,bazuband:1100,safdiz:1000,armet:4000,jandarm:11000,levhadiz:1800,karacena:6500,sisak:2200,bekhter:3800,morion:1500,celata:1700,brigandin:2800};
const YENI={
 kecekulah:{ad:'Keçe külah',slot:'bas',z:2,b:20,kes:2,del:1,ag:1,f:60},
 demirkasket:{ad:'Demir kasket',slot:'bas',z:6,b:80,kes:6,del:5,ag:2,f:380},
 kasnakli:{ad:'Kasnaklı miğfer',slot:'bas',z:10,b:160,kes:10,del:9,ag:3,f:1100},
 celikmig:{ad:'Çelik miğfer',slot:'bas',z:13,b:220,kes:14,del:12,ag:3,f:2400,buyuk:1},
 gambeson:{ad:'Pamuklu gambeson',slot:'govde',z:4,b:50,kes:4,del:5,ag:2,f:200},
 derizirh:{ad:'Pişmiş deri zırh',slot:'govde',z:9,b:120,kes:8,del:7,ag:3,f:700},
 halkazirh:{ad:'Halka zırh',slot:'govde',z:13,b:260,kes:14,del:7,ag:5,f:1500},
 levhagogus:{ad:'Levha göğüslük',slot:'govde',z:22,b:520,kes:24,del:21,ag:7,f:6500,buyuk:1},
 ustazirh:{ad:'Usta işi tam zırh',slot:'govde',z:36,b:2000,kes:38,del:34,ag:11,f:22000,buyuk:1},
 derimanset:{ad:'Deri manşet',slot:'kol',z:3,b:40,kes:3,del:2,ag:1,f:160},
 zinckol:{ad:'Zincir kolluk',slot:'kol',z:6,b:100,kes:6,del:4,ag:2,f:550},
 levhakol:{ad:'Levha kolçak',slot:'kol',z:10,b:200,kes:11,del:9,ag:3,f:2200,buyuk:1},
 derizeyl:{ad:'Deri tozluk',slot:'bacak',z:2,b:35,kes:2,del:2,ag:1,f:110},
 zincbac:{ad:'Zincir bacaklık',slot:'bacak',z:6,b:110,kes:6,del:5,ag:3,f:700},
 celikbac:{ad:'Çelik bacaklık',slot:'bacak',z:9,b:240,kes:10,del:9,ag:4,f:2000,buyuk:1}};
Object.keys(YENI).forEach(k=>{if(!ZIRHLAR[k])ZIRHLAR[k]=YENI[k];});
Object.keys(ZIRHLAR).forEach(k=>{if(ZIRHLAR[k].f==null)ZIRHLAR[k].f=ZF[k]!=null?ZF[k]:ZIRHLAR[k].b*5;});
zirhFiyat=function(c,k){const Z=ZIRHLAR[k];return Math.round(Z.f*Math.sqrt(fiyat(c,'demir')/18)*(SEHIR_KULTUR(c)==='saf'?0.8:1));};
const ZSAT=0.25;
const zSat=(c,k)=>Math.round(zirhFiyat(c,k)*ZSAT);
const _es=envSat;envSat=function(id){if(typeof id==='string'&&/^z\d+$/.test(id)){if(!sehirdeMi())return null;const c=S.sehir,i=+id.slice(1),k=S.canta[i];if(!k||!ZIRHLAR[k])return null;
  const f=zSat(c,k);S.canta.splice(i,1);S.para+=f;UI.envSec=null;return `${ZIRHLAR[k].ad} ikinci el olarak ${f} akçeye gitti.`;}return _es.apply(this,arguments);};
const _pg=pazarGiysiHTML;pazarGiysiHTML=function(){let h=_pg.apply(this,arguments);const c=S.sehir;
 (S.canta||[]).forEach(k=>{if(!ZIRHLAR[k])return;const eski=`${ZIRHLAR[k].ad} → ${Math.round(zirhFiyat(c,k)/2)} akçe`,yeni=`${ZIRHLAR[k].ad} → ${zSat(c,k)} akçe`;h=h.replace(eski,yeni);});
 return h.replace('yarı fiyatına satılır','ikinci el, çeyrek fiyatına satılır');};
/* ---------- pazar: hazır silah tezgâhı ---------- */
const TZ_KATSAYI=2.1;
function rngTz(seed){let s=(typeof hsh==='function'?hsh(seed):0)>>>0||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
function tezgah(c){const d=Math.floor(S.gun/10),b=CITY_EK[c].b,r=rngTz(c+'tz'+d);const tur=Object.keys(SILAHLAR).filter(t=>{if(t==='sopa'||!(SILAHLAR[t].b>=60))return false;const z=SILAHLAR[t].zor||0;return z<=0||(z<=100&&b>=2)||(z<=160&&b>=3)||(z>160&&b>=3&&r()<.7);});
 const n=4+Math.floor(r()*3)+(b>=3?1:0),L=[];
 for(let i=0;i<n;i++){const t=tur[Math.floor(r()*tur.length)];const lo=b>=3?44:b>=2?34:24,hi=b>=3?88:b>=2?72:52;const q=Math.round(lo+Math.pow(r(),1.4)*(hi-lo));L.push({i,t,q,d});}
 return L;}
const satilmis=(c,w)=>!!(S.tezgahSat&&S.tezgahSat[c+'_'+w.d+'_'+w.i]);
function tezFiyat(c,w){return Math.max(30,Math.round(Math.sqrt(fiyat(c,'kilic')/90)*silahDeger(w)*TZ_KATSAYI*(1+marj())));}
function tezgahHTML(){const c=S.sehir,mes=!!S.aktif,L=tezgah(c).filter(w=>!satilmis(c,w)),sec=UI.tezSec;
 const sat=L.map(w=>{const f=tezFiyat(c,w),T=SILAHLAR[w.t],on=sec===w.d+'_'+w.i,st=silahStat(w),su=S.donanim.silah,gu=silahGucu(w),sg=su?silahGucu(su):0;
  const row=`<button class="mal ${on?'on':''}" data-a="krl" data-t="z150" data-k="sec" data-n="${w.d}_${w.i}"><span class="mik">${silahIkon(w.t)}</span><span class="mad"><b>${T.ad}</b><small><span class="tag">kalite ${w.q}</span>${su?`<span class="tag" style="color:${gu>=sg?'var(--green)':'var(--red)'}">güç ${gu} ${gu>=sg?'▲':'▼'}${Math.abs(gu-sg)}</span>`:`<span class="tag">güç ${gu}</span>`}</small></span><span class="mfi"><span><b>${f}</b> akçe</span><small>hazır</small></span></button>`;
  const det=on?`<div class="detay">${st.map((v,j)=>statSatir(STATAD[j],v,100)).join('')}<p class="note">${su?`Şu an kuşandığın: ${silahAd(su)} (güç ${sg}).`:'Elin boş.'} Tezgâhtan alınan silah demircide dövdüğünden pahalıdır; ama zanaat ve malzeme istemez. Aldığın silah çantana girer, Envanter'den kuşanırsın.</p><button class="go" data-a="krl" data-t="z150" data-k="al" data-n="${w.d}_${w.i}" ${S.para>=f&&!mes?'':'disabled'}>🛒 Satın al · ${f} akçe</button></div>`:'';
  return row+det;}).join('');
 return `<div class="sec"><h4>🗡 Silah tezgâhı</h4><p class="note">Hazır silahlar, her on günde değişir. Büyük şehirlerde daha iyisi çıkar. Demirciden daha pahalı; ama dövmeyi bilmen gerekmez.</p><div class="mlist">${sat||'<p class="note">Bu hafta tezgâhta silah kalmadı; on gün sonra yenisi gelir.</p>'}</div></div>`;}
const _ph=pazarHTML;pazarHTML=function(){const h=_ph.apply(this,arguments);let t='';try{t=tezgahHTML();}catch(e){if(window.console)console.error('tezgah',e);}
 const i=h.indexOf('<div class="sec"><h4>⚔ Silahların');return i>=0?h.slice(0,i)+t+h.slice(i):h+t;};
const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='z150'){const d=b.dataset;
  if(d.k==='sec'){UI.tezSec=UI.tezSec===d.n?null:d.n;render();return true;}
  if(d.k==='al'){const c=S.sehir,[dd,ii]=String(d.n).split('_').map(Number);const w=tezgah(c).find(x=>x.d===dd&&x.i===ii);
   if(!w||satilmis(c,w)||S.aktif){render();return true;}const f=tezFiyat(c,w);if(S.para<f){toast('Paran yetmiyor.');return true;}
   S.para-=f;S.tezgahSat=S.tezgahSat||{};S.tezgahSat[c+'_'+w.d+'_'+w.i]=1;const sw={t:w.t,q:w.q};S.kiliclar.push(sw);UI.tezSec=null;
   try{S.pazar[c].kilic=Math.max(0,S.pazar[c].kilic-0.5);}catch(e){}try{kazan('ticaret',3);}catch(e){}
   S.son={metin:`${silahAd(sw)} aldın (${f} akçe). Çantana girdi; Envanter'den kuşanabilirsin.`,chg:[]};kaydet();render();return true;}
  return true;}
 return _kt.apply(this,arguments);};
/* ---------- yer tanıtımları (yeni oyunda, her yere ilk girişte bir kez) ---------- */
const TANIT={
 pazar:{ad:'Pazar',i:'⚖',m:['Her malın bir <b>alış</b>, bir <b>satış</b> fiyatı var. Aradaki fark (marj) ticaret becerin arttıkça daralır.','▼ ucuz, ▲ pahalı demektir. Ucuz mal al, pahalı olduğu yerde sat.','Çok miktarda alınca toptan indirim, çok satınca prim gelir.','🗡 Aşağıdaki silah tezgâhından demirci olmadan da silah alabilirsin; ama demircide dövmekten pahalıdır.']},
 arena:{ad:'Arena',i:'🏟',m:['<b>Turnuva:</b> giriş ücreti ödersin, üç tur düello yaparsın (çeyrek, yarı, final). Ödül akçe ve nam.','<b>Asker al:</b> ordun için; askerin ücreti ve erzağı günlük gider olur.','<b>Eğitim:</b> dövüş ve taktik dersi alırsın, kendin güçlenirsin.','Üst üste dövüşünce yorulursun; enerji düşünce dövüş zayıflar. Handa dinlen.']},
 han:{ad:'Han',i:'🏚',m:['<b>Bir gece kal:</b> can ve enerji dolar, günler ilerler.','<b>Hancıyla sohbet:</b> söylenti, yol ve intikam izi buradan duyulur.','Yeni şehre gidince hancıya sormayı unutma; şehrin haberini en çok o bilir.']},
 tuccar:{ad:'Tüccar',i:'🧳',m:['<b>Terzi:</b> iyi giyim saygınlık ve ilişki kazandırır.','<b>Sohbet ve haber:</b> başka şehirlerin fiyat dedikodusu; kârlı yolu buradan öğrenirsin.','Tüccarın sekmeleri ilerledikçe açılır: sahaf (kitap), kervanlar.']},
 demirci:{ad:'Demirci',i:'⚒',m:['<b>Silah dövme:</b> türü ve malzemeyi seç, eksikleri pazardan al. Zanaatin arttıkça kalite artar.','<b>Zırhçı:</b> zırhlar pahalıdır ve fiyatı şehirdeki demire göre değişir. Büyük şehirde en iyisi çıkar.','Dövmek istemezsen pazardaki silah tezgâhına bak.']},
 arka:{ad:'Arka sokaklar',i:'🕳',m:['<b>Yasak dövüşler:</b> saygı kazandırır, ama <b>aranma</b> (ısı) artar.','<b>Kaçak mal:</b> yasak mallar ucuz alınır, başka şehirde pahalı satılır. Yakalanırsan mal elden gider.','Saygın arttıkça yeni dövüşler ve çeteler açılır. Yorulmadan dövüş.']},
 mekan:{ad:'Mekân',i:'🕌',m:['İbadethane canını ve ordunun moralini yükseltir.','Kalabalıkta kişilerle tanışır, ilişki kurarsın.']},
 atolye:{ad:'Atölye',i:'🏗',m:['Bir atölye kurarsın; her hafta kendiliğinden mal üretip satar.','Kâr sabit değil: kimi hafta az, kimi hafta çok kazandırır.','Yakında hammadde köyü olan şehirde atölye daha kârlıdır. Sen yoldayken de çalışır.']},
 lord:{ad:'Lordun salonu',i:'🏛',m:['<b>Hediye ve sofra:</b> lorda ve ailesine yakınlaşırsın. İlişki arttıkça kapılar açılır.','<b>Hizmet:</b> paralı askerlik, tımar ve vasallık. Haftalık gelir ve daha büyük ordu sınırı verir.','Lordun ailesiyle evlilik de buradan yol bulur.']},
 banka:{ad:'Banka · Sarraf',i:'🏦',m:['Para yatırırsan vade sonunda faiz kazanırsın.','Gerekirse borç alırsın; borcu ödemeyen sarraf takibine girer.']},
 mulk:{ad:'Mülk',i:'🏡',m:['Çiftlik, maden ocağı, han ve liman payı alırsın; haftalık gelir getirir.','Büyük yatırımlar pahalıdır ve yaklaşık on haftada geri öder. Kâr sabit değil, dalgalanır.']},
 kervan:{ad:'Kervanlar',i:'🐪',m:['Bir kervanbaşı tutar, iki şehir arasında senin yerine ticaret yaptırırsın.','Muhafız koyarsan yağma riski azalır. Kâr bazı gün düşük, bazı gün yüksek gelir.']},
 sahaf:{ad:'Sahaf',i:'📚',m:['Eski kitaplar bulunur; her kitap bir beceri ya da savaş düzeni öğretir.','Okuduğun kitap kalıcı fayda sağlar. Kitaplar nadirdir, bulunca al.']},
 harita:{ad:'Dünya haritası',i:'🗺',m:['Bir şehre dokun, yol süresi ve gideri görünür.','Uzun yolda <b>erzak</b> gerekir; bitince ordu dağılır, can düşer.','Yolda haydut ve konak olabilir. Özel yerlere (köy, kamp) uğrayabilirsin.','Güçlenince şehirleri kuşatıp fethedebilirsin.']}};
function tanitAnahtar(){if(!S||S.ekran!=='oyun')return null;
 if(S.mod==='dunya')return 'harita';
 if(S.mod!=='sehir')return null;const p=S.panel||'';
 if(p){if(p==='tuccar'){const t=UI.tucSek;if(t==='kervan'||t==='sahaf')return t;return 'tuccar';}if(p.startsWith('m_'))return 'mekan';return TANIT[p]?p:null;}
 if(UI.sehirSek==='mulk')return 'mulk';return null;}
function tanitKontrol(){if(!S||!S.zincir||typeof sakinMi!=='function'||!sakinMi())return;const k=tanitAnahtar();if(!k||!TANIT[k])return;S.tanit=S.tanit||{};if(S.tanit[k]!=null)return;
 S.tanit[k]=S.gun;const T=TANIT[k];S.hikayeKart={zk:1,tanit:1,baslik:'Tanıtım · '+T.ad,ikon:T.i,maddeler:T.m,kisi:null,hedef:'',dugme:'Anladım'};try{kaydet();}catch(e){}}
const _hk=hikayeKartHTML;hikayeKartHTML=function(){const K=S.hikayeKart;if(!K||!K.tanit)return _hk.apply(this,arguments);
 return `<div class="win"><h3>❖ ${K.baslik}</h3><div class="tx" style="padding:10px 14px"><div style="font-size:42px;text-align:center;margin:4px 0 8px">${K.ikon||'📖'}</div><ul style="margin:0;padding-left:18px;line-height:1.5">${(K.maddeler||[]).map(m=>`<li style="margin:7px 0">${m}</li>`).join('')}</ul></div><div class="chips"><button class="go" data-a="hikayeKapat">${K.dugme||'Anladım'}</button></div></div>`;};
const _r=render;render=function(){try{if(window.__z149)window.__z149.zKontrol();tanitKontrol();}catch(e){if(window.console)console.error('p150',e);}return _r.apply(this,arguments);};
/* ---------- karaborsa turnuvası: kendine bahis ---------- */
const KB=[50,150,400];const KB_ORAN_F=()=>(Z().kb||2);const YY=()=>S.yeralti=S.yeralti||{};
const _pi2=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;
 try{const i=h.indexOf('<div class="chips"><button class="chip" data-a="trn113"');if(i<0)return h;const s=UI.kbahis||0,mes=!!S.aktif;
  const row=`<div class="chips kbahis">${[0].concat(KB).map(n=>`<button class="chip ${s===n?'on':''}" data-a="krl" data-t="z150" data-k="kb" data-n="${n}" ${n&&S.para<n?'disabled':''}>${n?`🎲 ${n} akçe`:'Bahis yok'}<small>${n?`şampiyon olursan ×${KB_ORAN_F()} · elenirsen gider`:'yalnız dövüş'}</small></button>`).join('')}</div><p class="note">Kendine bahis: giriş ücretinin üstüne, turnuvaya girerken yatırılır. Kaçak bahisçi yalnız şampiyonluğa öder.${s?` Seçili: <b>${s}</b> akçe.`:''}</p>`;
  h=h.slice(0,i)+row+h.slice(i);}catch(e){}return h;}});
const _kt2=krlTik;krlTik=function(a,b){
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='z150'&&b.dataset.k==='kb'){const n=+b.dataset.n;UI.kbahis=(UI.kbahis===n||!n)?0:n;render();return true;}
 if(a==='trn113'){const y=YY(),once=!!y.trn113;let st=UI.kbahis||0;if(st&&!once&&S.gun-(y.kbSon==null?-99:y.kbSon)<4){st=0;toast('Kaçak bahisçi seni daha yeni gördü; 4 gün bekle.');}const r=_kt2.apply(this,arguments);
  try{if(!once&&YY().trn113&&st){if(S.para>=st){S.para-=st;y.kbSon=S.gun;YY().trn113.bahis=st;S.son=S.son||{metin:'',chg:[]};S.son.metin=(S.son.metin||'')+` 🎲 Kaçak bahisçiye kendine ${st} akçe yatırdın (şampiyon olursan ${st*KB_ORAN_F()}).`;}else toast('Bahis için paran yetmedi; bahissiz girdin.');kaydet();render();}}catch(e){}
  return r;}
 return _kt2.apply(this,arguments);};
const _dk2=duelloKapat;duelloKapat=function(){const d=S.duello;let isKb=false,st=0;
 try{if(d&&d.trn&&d.tip==='sokak'&&d.bitti){const y=YY();if(y.trn113&&y.trn113.bahis){isKb=true;st=y.trn113.bahis;}}}catch(e){}
 const r=_dk2.apply(this,arguments);
 try{if(isKb){const fin=d.zafer&&d.rd>=2;
  if(fin){const p=st*KB_ORAN_F();S.para+=p;S.son=S.son||{metin:'',chg:[]};S.son.metin+=` 🎲 Bahisçi ${p} akçe saydı.`;kaydet();render();}
  else if(!d.zafer){S.son=S.son||{metin:'',chg:[]};S.son.metin+=` 🎲 Yatırdığın ${st} akçe bahisçiye kaldı.`;kaydet();render();}}}catch(e){}
 return r;};
window.__p150={tezgah,tezFiyat,TANIT,tanitAnahtar};
})();

