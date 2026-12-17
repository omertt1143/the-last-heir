/* ================= ADIM 207: BANNERLORD'DAN EKSİKLER =================
   • Kervan baskını: haritadaki yabancı kervanı soyabilirsin (muhafızlarla savaş; ganimet + suçun bedeli).
   • Esir düşmek: savaşta yenilir ya da bozguna uğrarsan esir düşebilirsin; kaç, fidye öde ya da bekle.
   • Yoldaş devriyesi: bir yoldaşına asker verip haydut avına gönder; günler sonra ganimet ya da kayıpla döner. */
(function(){
if(typeof window==='undefined'||window.__bl207)return;window.__bl207=1;
const gfn=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__blTmp=fab(f);try{(0,eval)(ad+'=window.__blTmp');}catch(e){}}
const R=()=>Math.random();const fk=n=>{try{return fmt(n);}catch(e){return String(n);}};
const asker=()=>Math.floor((S.asker&&S.asker.sayi)||0);
const kulSehir=k=>Object.keys(CITIES).filter(c=>{try{return SEHIR_KULTUR(c)===k;}catch(e){return false;}});
const MAL={ipek:'ipek',baharat:'baharat',tuz:'tuz','kumaş':'kumas','şarap':'sarap','kürk':'kurk',demir:'demir','zeytinyağı':'zeytinyagi','halı':'hali','buğday':'bugday',kereste:'kereste',bakir:'bakir','bakır':'bakir'};
function ordudanAl(p){const al={};Object.keys(S.ordu||{}).forEach(t=>{const n=Math.floor(S.ordu[t]*p);if(n>0){al[t]=n;S.ordu[t]-=n;if(S.ordu[t]<=0)delete S.ordu[t];}});try{orduSay();}catch(e){}return al;}
function orduyaVer(al,kayip){let top=0;Object.keys(al).forEach(t=>{const n=Math.max(0,Math.round(al[t]*(1-kayip)));if(n){S.ordu[t]=(S.ordu[t]||0)+n;top+=n;}});try{orduSay();}catch(e){}return top;}

/* ---------- 1) KERVAN BASKINI ---------- */
function kervanSoy(id){const D=S.npc169;const p=D&&D.kv.find(x=>x.id===id);if(!p)return;
 if(asker()<10){S.son={metin:'Kervanı basmak için en az 10 askerin olmalı.',chg:[]};render();return;}
 kulSehir(p.kul).forEach(c=>{S.lordIliski=S.lordIliski||{};S.lordIliski[c]=Math.max(-100,(S.lordIliski[c]||0)-6);});
 S.yeralti=S.yeralti||{};S.yeralti.heat=Math.min(100,(S.yeralti.heat||0)+15);
 try{gunlukYaz(`🗡 ${KUL_AD[p.kul]||''} kervanına saldırdın. Bu, o ülkenin lordlarında unutulmayacak.`);}catch(e){}
 savasBaslat({ad:`${KUL_AD[p.kul]||'Yabancı'} kervan muhafızları`,sayi:Math.max(8,Math.round(p.sayi*1.3))});
 if(S.savas)S.savas.bl207={kv:id,yuk:p.yuk,sayi:p.sayi};render();}
bagla('savasBitir',f=>function(s){const sv=S.savas;const r=f.apply(this,arguments);try{
 if(sv&&sv.bl207){const K=sv.bl207;const D=S.npc169;
  if(s==='zafer'){if(D)D.kv=D.kv.filter(x=>x.id!==K.kv);const g=MAL[K.yuk];const n=Math.max(4,Math.round(K.sayi*1.5));const ek=Math.round(K.sayi*25);
   if(g&&typeof MALLAR!=='undefined'&&MALLAR[g]){S.stok[g]=(S.stok[g]||0)+n;sv.kayit.push(`🐪 Kervanın yükü senin: ${n} ${MALLAR[g].br||''} ${MALLAR[g].ad.toLowerCase()} ve ${ek} akçe.`);}else sv.kayit.push(`🐪 Kervanın sandıklarından ${ek} akçe çıktı.`);
   S.para+=ek;try{halkGonulEkle&&halkGonulEkle(S.sehir,-2);}catch(e){}}}
 if(sv&&sv.bl207o&&s==='zafer'){const D=S.npc169;if(D)D.or=D.or.filter(x=>x.id!==sv.bl207o.or);try{itibarEkle(25);}catch(e){}sv.kayit.push(`⚑ ${sv.bl207o.lord||'Düşman'} ordusu dağıldı; namın bütün ülkeye yayıldı.`);}
 /* ---------- 2) ESİR DÜŞMEK ---------- */
 if(sv&&!sv.kus&&!S.esir207&&(s==='yenilgi'||(s==='bozgun'&&R()<.35))){const kayip=Math.round((S.para||0)*.25);S.para-=kayip;
  S.esir207={kim:(sv.dusman&&sv.dusman.ad)||'düşman',gun:S.gun,kayip,deneme:0};try{gunlukYaz(`⛓ ${S.esir207.kim} seni esir aldı. Kesendeki ${kayip} akçeyi aldılar.`);}catch(e){}}
}catch(e){if(window.console)console.error('bl207',e);}return r;});
function fidye(){const ust=Math.max(150,(S.para||0)*.6);return Math.round(Math.min(ust,150+(S.itibar||0)*.25)/10)*10;}
function esirHTML(){const E=S.esir207;const g=S.gun-E.gun;const f=fidye();const kac=Math.round(kacSans()*100);
 return `<div class="es207"><h3>⛓ Esirsin</h3><p>${esc(E.kim)} seni zincire vurdu. ${g} gündür bir çadırın direğine bağlısın.${E.kayip?` Kesendeki ${fk(E.kayip)} akçeyi aldılar.`:''}</p>
 <div class="es207b"><button data-bl="kac">🔓 Kaçmaya çalış<small>şans ≈%${kac} · yakalanırsan dövülürsün</small></button>
 <button data-bl="fidye" ${S.para<f?'disabled':''}>💰 Fidyeni öde<small>${fk(f)} akçe</small></button>
 <button data-bl="bekle">⏳ Bekle<small>${g>=10?'bırakılman yakın':'günler geçer, ordun dağılabilir'}</small></button></div></div>`;}
function kacSans(){const E=S.esir207||{deneme:0};return Math.max(.1,Math.min(.8,.18+((S.beceri.izsurme||0)+(S.beceri.dovus||0))/1500+(E.deneme||0)*.05+(window.__at203&&window.__at203().kac||0)*.3));}
function esirBitir(m){S.esir207=null;S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();}
function esirTik(k){const E=S.esir207;if(!E)return;
 if(k==='kac'){E.deneme++;try{kazan('izsurme',6);}catch(e){}if(R()<kacSans())return esirBitir('Gece nöbetçi uyuyakaldı. İplerini kemirip karanlığa karıştın. Özgürsün!');
  try{S.can=Math.max(10,(S.can||100)-25);}catch(e){}try{gunIsle();gunIsle();}catch(e){}render();S.son={metin:'Yakalandın. Dövüldün, iplerini sıktılar. (can −25)',chg:[]};render();return;}
 if(k==='fidye'){const f=fidye();if(S.para<f)return;S.para-=f;return esirBitir(`${fk(f)} akçe fidye ödendi. Atını ve kılıcını geri verdiler.`);}
 if(k==='bekle'){const gun=3+Math.floor(R()*3);for(let i=0;i<gun;i++){try{gunIsle();}catch(e){}}
  try{Object.keys(S.ordu||{}).forEach(t=>{S.ordu[t]=Math.floor(S.ordu[t]*.85);});orduSay();}catch(e){}
  if(S.gun-E.gun>=10||R()<.3)return esirBitir(`${gun} gün daha geçti. Sonunda seni bir köy yolunda serbest bıraktılar; ordunun bir kısmı dağılmış.`);render();}}

/* ---------- 3) YOLDAŞ DEVRİYESİ ---------- */
function dvHTML(){const Y=(S.yoldas||[]);const a=asker();
 return `<div class="es207"><h3>🧭 Devriyeye gönder</h3><p>Bir yoldaşına asker ver; yolları haydutlardan temizlesin. 7–12 gün sonra ganimetle ya da kayıpla döner.</p>
 <div class="es207b">${Y.map((y,i)=>`<button data-bl="dvsec" data-i="${i}" class="${UI.dv207i===i?'on':''}">${esc(y.ad)}<small>seviye ${y.lvl||1}${y.uzm?' · '+y.uzm:''}</small></button>`).join('')||'<p>Yoldaşın yok.</p>'}</div>
 <div class="es207b">${[.2,.35,.5].map(p=>`<button data-bl="dvgit" data-p="${p}" ${UI.dv207i==null||a<20?'disabled':''}>⚔ ${Math.floor(a*p)} asker<small>%${Math.round(p*100)}</small></button>`).join('')}</div>
 <button class="es207k" data-bl="dvkapat">Vazgeç</button></div>`;}
function dvGonder(p){const Y=S.yoldas[UI.dv207i];if(!Y||asker()<20)return;const al=ordudanAl(p);const n=Object.values(al).reduce((a,b)=>a+b,0);
 S.dv207={ad:Y.ad,lvl:Y.lvl||1,al,n,don:S.gun+7+Math.floor(R()*6),c:S.sehir};S.yoldas=S.yoldas.filter(x=>x!==Y);S.dv207.y=Y;UI.dv207=null;UI.dv207i=null;
 try{gunlukYaz(`🧭 ${Y.ad}, ${n} askerle devriyeye çıktı.`);}catch(e){}S.son={metin:`${Y.ad} ${n} askerle yola çıktı. Dönünce haber getirecek.`,chg:[]};render();}
function dvDonus(){const D=S.dv207;if(!D||S.gun<D.don)return;const guc=D.n*(1+D.lvl*.08);const r=R();let kayip,m;
 if(r<.15&&guc<60){kayip=.55;m=`${D.ad} pusuya düştü! Askerlerinin yarısını yitirip döndü.`;}
 else if(r<.45){kayip=.15;const g=Math.round(D.n*6);S.para+=g;m=`${D.ad} iki haydut çetesini dağıttı: ${g} akçe ganimet, birkaç yaralı.`;}
 else{kayip=.06;const g=Math.round(D.n*12+60);S.para+=g;try{itibarEkle(Math.max(3,Math.round(D.n/5)));}catch(e){}m=`${D.ad} yolları temizledi! ${g} akçe ganimet getirdi; namın köylere yayıldı.`;}
 const don=orduyaVer(D.al,kayip);S.yoldas.push(D.y);try{kazan('taktik',3);}catch(e){}S.dv207=null;try{gunlukYaz('🧭 '+m);}catch(e){}
 S.dv207son={metin:m+` (${don} asker döndü)`};}
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{dvDonus();if(S.esir207&&S.gun-S.esir207.gun>15){S.esir207=null;gunlukYaz('⛓ Seni sonunda serbest bıraktılar.');}}catch(e){}return r;});

/* ---------- arayüz ---------- */
if(typeof document==='undefined'||!document.body)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=document.createElement('style');css.textContent=`
#bl207{position:fixed;inset:0;z-index:9750;background:rgba(8,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
.es207{background:var(--card,#241a10);border:1px solid var(--accent,#c9a227);border-radius:14px;padding:14px;width:100%;max-width:420px;color:var(--ink,#f3e6c8)}
.es207 h3{margin:0 0 6px;text-align:center;font-size:21px}.es207 p{font-size:14px;line-height:1.4;margin:6px 0 10px;text-align:center;opacity:.9}
.es207b{display:flex;flex-direction:column;gap:7px;margin:6px 0}
.es207b button,.es207k{display:flex;flex-direction:column;align-items:center;min-height:50px;border-radius:11px;border:1px solid rgba(201,162,39,.45);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:700;font-size:15px;padding:6px}
.es207b button.on{background:rgba(201,162,39,.2);border-color:var(--accent,#c9a227)}
.es207b small{font-weight:400;font-size:12px;opacity:.8}.es207b button[disabled]{opacity:.45}.es207k{width:100%;margin-top:6px;min-height:40px}
.bl207b{margin-top:6px}`;document.head.appendChild(css);
function ov(h){let o=document.getElementById('bl207');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='bl207';document.body.appendChild(o);}o.innerHTML=h;}
/* ordu kartına "saldır" (yalnız savaştaysan) */
function savasta(k){try{const D=diplo(k);return D&&D.d==='savas';}catch(e){return false;}}
function orduSaldir(id){const D=S.npc169;const p=D&&D.or.find(x=>x.id===id);if(!p)return;if(asker()<20){S.son={metin:'Bir orduya saldırmak için en az 20 askerin olmalı.',chg:[]};render();return;}
 savasBaslat({ad:(p.lord?p.lord+' · ':'')+(KUL_AD[p.kul]||'Düşman')+' ordusu',sayi:p.sayi});if(S.savas)S.savas.bl207o={or:id,lord:p.lord,kul:p.kul};render();}
window.__bl207o=orduSaldir;
/* kervan kartına "soy" düğmesi */
try{new MutationObserver(()=>{const k=document.getElementById('np169k');if(!k||k.querySelector('[data-bl="soy"]'))return;const sel=k.querySelector('[data-np2="selam"]');if(sel&&!k.querySelector('[data-bl="saldir"]')){const D=S.npc169;const p=D&&D.or.find(x=>x.id===sel.dataset.id);if(p&&savasta(p.kul)){const b=document.createElement('button');b.dataset.bl='saldir';b.dataset.id=p.id;b.className='bl207b';b.textContent=asker()<20?'⚔ Saldır (en az 20 asker)':'⚔ Düşman ordusuna saldır';if(asker()<20)b.disabled=true;sel.after(b);}}
 const kb=k.querySelector('[data-np2="kervan"]');if(!kb)return;
 const b=document.createElement('button');b.dataset.bl='soy';b.dataset.id=kb.dataset.id;b.className='bl207b';b.textContent=asker()<10?'🗡 Kervanı soy (en az 10 asker)':'🗡 Kervanı soy · suç sayılır';if(asker()<10)b.disabled=true;kb.after(b);}).observe(document.body,{childList:true});}catch(e){}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-bl]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();const k=b.dataset.bl;
 if(k==='saldir'){const n=document.getElementById('np169k');if(n)n.remove();orduSaldir(b.dataset.id);return;}
 if(k==='soy'){const n=document.getElementById('np169k');if(n)n.remove();kervanSoy(b.dataset.id);return;}
 if(['kac','fidye','bekle'].includes(k)){esirTik(k);return;}
 if(k==='dvac'){UI.dv207=1;UI.dv207i=null;render();return;}
 if(k==='dvsec'){UI.dv207i=+b.dataset.i;render();return;}
 if(k==='dvgit'){dvGonder(+b.dataset.p);return;}
 if(k==='dvkapat'){UI.dv207=null;render();return;}},true);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{
 if(S&&S.ekran==='oyun'&&S.esir207&&!S.savas&&!S.son)ov(esirHTML());
 else if(S&&S.ekran==='oyun'&&UI.dv207&&!S.son)ov(dvHTML());else ov(null);
 if(S&&S.dv207son&&!S.son&&!S.esir207){S.son={metin:S.dv207son.metin,chg:[]};S.dv207son=null;setTimeout(()=>render(),0);}
 /* ordu sekmesinde devriye düğmesi */
 if(UI.sekme==='ordu'&&!S.panel){const app=document.getElementById('app');if(app&&!app.querySelector('[data-bl="dvac"]')){const w=app.querySelector('.win .sec')||app.querySelector('.win');
  if(w){const d=document.createElement('button');d.className='chip';d.dataset.bl='dvac';if(S.dv207){d.disabled=true;d.innerHTML=`🧭 ${esc(S.dv207.ad)} devriyede<small>${Math.max(0,S.dv207.don-S.gun)} gün sonra döner · ${S.dv207.n} asker</small>`;}
   else{d.innerHTML=`🧭 Yoldaşı devriyeye gönder<small>${(S.yoldas||[]).length?'haydut avı · ganimet ve nam':'önce bir yoldaş edin'}</small>`;if(!(S.yoldas||[]).length||asker()<20)d.disabled=true;}w.appendChild(d);}}}
}catch(e){if(window.console)console.error('bl207 ui',e);}return x;};
window.__bl207={kervanSoy,esirTik,dvGonder,dvDonus,fidye};
})();
