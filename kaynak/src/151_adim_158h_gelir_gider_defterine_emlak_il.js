/* ===== ADIM 158h: gelir-gider defterine emlak, iltizam, mülk vergisi, vakıf ===== */
const _mg158=mulkGun;mulkGun=function(){const p0=S.para;const r=_mg158.apply(this,arguments);try{const d=S.para-p0;if(d!==0){const D=S.def158=S.def158||{mulk:0};D.mulk+=d;}}catch(e){}return r;};
const _gg158=gelirGiderHTML;gelirGiderHTML=function(){let h=_gg158.apply(this,arguments);
 try{const f=n=>(n>=0?'+':'')+Math.round(n).toLocaleString('tr-TR'),col=n=>n>=0?'#7ccf8a':'#e8806a';
  const row=(a,b)=>`<p class="note" style="display:flex;justify-content:space-between;gap:8px"><span>${a}</span><b style="color:${col(b)}">${f(b)}</b></p>`;
  let ek='';const em=S.emlak||[],il=S.iltizam||[],D=S.def158||{mulk:0},ml=mulkler(),vk=Object.values(S.vakif||{}).reduce((a,l)=>a+l.length,0);
  if(em.length){ek+=`<p class="note"><b>🏠 Emlak:</b> ${em.length} mülk</p>`+em.map(e=>row(`${esc((EMLAK_TUR[e.tur]&&EMLAK_TUR[e.tur].ad)||e.tur)} (${esc(CITIES[e.sehir].ad)}) · seviye ${e.lvl||1}`,e.top||0)).join('')+row('Emlak toplamı (şimdiye dek)',em.reduce((a,e)=>a+(e.top||0),0));}
  if(il.length){ek+=`<p class="note"><b>📜 İltizam:</b></p>`+il.map(x=>row(`${esc(CITIES[x.sehir].ad)} · bedel ${x.bedel} · ${Math.max(0,364-(S.gun-x.bas))} gün kaldı`,(x.top||0)-x.bedel)).join('');}
  if(ml.length){ek+=`<p class="note"><b>🏰 Şehir vergileri:</b> ${ml.length} şehir (garnizon masrafı düşülmüş net)</p>`+row('Vergi geliri (net, şimdiye dek)',D.mulk||0);}
  if(vk)ek+=`<p class="note"><b>🕌 Vakıflar:</b> ${vk} hayır eseri · para getirmez; itibar, huzur ve lord ilişkisi verir.</p>`;
  if(ek){h=h.replace(/<p class="note">Henüz kervan, atölye ya da alacağın yok[^<]*<\/p>/,'');const i=h.lastIndexOf('</div>');h=h.slice(0,i)+ek+h.slice(i);}
 }catch(e){}return h;};

/* 159: şehir ekranındaki sohbet/borç/iltizam/vezir çipleri ilgili mekâna taşındı */
(function(){const _p=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{try{if(typeof h!=='string')return h;const w=x=>x?`<div class="chips">${x}</div>`:'';const c=S.sehir;
 if(k==='banka'&&acik('sarraf'))h+=w(sarrafChipHTML(c)+vezirChipHTML(c));
 else if(k==='lord'&&acik('saray')&&UI.sarSek==='insan')h+=w(sahisChipHTML());
 else if(k==='m_hamam'&&acik('saray'))h+=w(sahisChipHTML());}catch(e){}return h;}});})();

/* 159: Han ekranı — üstte birkaç buton: Hancı, Dinlen, Kişiler (görev, tanışma, askerler, yoldaş), İnziva */
(function(){
const _hh=hanHTML;
hanHTML=function(){
 const full=_hh.apply(this,arguments);
 try{
  if(typeof document==='undefined'||!document.createElement)return full;
  const sek=UI.hanSek||null,d=document.createElement('div');d.innerHTML=full;
  const ch=[...d.children],tx=ch.find(e=>e.classList.contains('tx'));
  const ust=ch.find(e=>e.classList.contains('chips')&&e.querySelector('[data-a="hanci"],[data-a="dinlen"]'));
  const inz=ch.filter(e=>/^🧘/.test((e.textContent||'').trim()));
  const kis=ch.filter(e=>e!==tx&&e!==ust&&!inz.includes(e));
  const geri='<div class="chips"><button class="chip" data-a="krl" data-t="han159" data-k="geri">← Hana dön</button></div>';
  if(sek==='kisi')return geri+kis.map(e=>e.outerHTML).join('');
  if(sek==='inz')return geri+inz.map(e=>e.outerHTML).join('');
  const n=(S.gorevler||[]).length;
  return `<div class="chips hanhub">${ust?ust.innerHTML:''}<button class="chip" data-a="krl" data-t="han159" data-k="kisi">👥 Kişiler<small>iş verenler, tanışanlar, askerler, yoldaşlar · görev ${n}</small></button><button class="chip" data-a="krl" data-t="han159" data-k="inz">🧘 İnziva<small>zamanı ilerlet</small></button></div>${tx?tx.outerHTML:''}`;
 }catch(e){return full;}
};

const _kt=krlTik;krlTik=function(a,b){
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='han159'){const k=b.dataset.k;UI.hanSek=k==='geri'?null:k;render();try{window.scrollTo(0,0);}catch(e){}return true;}
 return _kt.apply(this,arguments);};
try{const c=document.createElement('style');c.textContent='.hanhub{display:grid!important;grid-template-columns:1fr 1fr;gap:6px}.hanhub .chip{min-width:0}';document.head.appendChild(c);}catch(e){}
})();

/* 159h: Lord salonu — lord + birkaç kategori butonu; her kategori kendi küçük ızgarası */
(function(){const _pl=panelIcerik;
 const KAT=[['huzur','🤝','Huzur'],['konu','💬','Sohbet'],['hediye','🎁','Hediye ve ferman'],['hizmet','⚔','Hizmet ve asker'],['kisi','👥','Kişiler']];
 const kat=b=>{const d=b.dataset,t=(b.textContent||'');
  if(d.t==='k154'||(d.t==='h152'&&d.k==='gundem'))return 'konu';
  if((d.t==='h152'&&(d.k==='hediye'||d.k==='ferman'))||/\bsun\b|hediye/i.test(t))return 'hediye';
  if(d.b==='arena'||/asker|sadakat|vasal|arena|sancağ|sefere|hizmet/i.test(t))return 'hizmet';
  if(d.a==='as9'||d.a==='sohbetAc')return 'kisi';
  if(d.a==='tanisAc'||d.t==='sir135'||/sofra|gizli|yanına otur|kızı|oğlu|eşi|hanım/i.test(t)||/^💬/.test(t.trim())&&!d.t)return 'kisi';
  return 'huzur';};
 panelIcerik=function(k){
 if(k!=='lord'){if(UI.lordSek)UI.lordSek=null;return _pl.apply(this,arguments);}
 if(typeof document==='undefined'||!document.createElement)return _pl.apply(this,arguments);
 const eski=UI.sarSek,parts=[];try{['huzur','asker','insan'].forEach(t=>{UI.sarSek=t;parts.push(_pl.apply(this,arguments));});}finally{UI.sarSek=eski;}
 if(typeof parts[0]!=='string'||!parts[0].includes('sarsek'))return parts[0];
 const seen=new Set(),G={};let dy='',mut='';
 parts.forEach(h=>{const d=document.createElement('div');d.innerHTML=h;
  if(!dy){const x=d.querySelector('.diyalog');if(x)dy=x.outerHTML;}
  if(!mut){const m=[...d.children].find(e=>e.matches('p.muted')&&(e.textContent||'').length<120);if(m)mut=m.outerHTML;}
  d.querySelectorAll('button[data-a],button[data-b]').forEach(b=>{if(b.closest('.sarsek,.diyalog')||b.classList.contains('exit')||b.classList.contains('detaybtn'))return;const key=(b.dataset.a||'')+'|'+(b.dataset.b||'')+'|'+(b.dataset.id||'')+'|'+(b.dataset.k||'')+'|'+(b.dataset.t||'')+'|'+(b.dataset.n||'')+'|'+(b.textContent||'').trim().slice(0,30);if(seen.has(key))return;seen.add(key);b.className='chip';const c=kat(b);(G[c]=G[c]||[]).push(b);});});
 const sek=UI.lordSek&&G[UI.lordSek]?UI.lordSek:null;
 if(sek){const K=KAT.find(x=>x[0]===sek);const SOZ={huzur:'Huzurumdasın. Söyle bakalım, ne arzun var?',konu:'Divanda bugün çok şey konuşuldu. Hangisini merak ediyorsun?',hediye:'Armağan gönülleri açar; ferman da sadık kullara verilir.',hizmet:'Sancağımın altında kılıç sallayacak yiğit ararım.',kisi:'Sarayımın insanlarıyla tanış; kimi dost olur, kimi daha fazlası.'};
  let dy2=dy;try{const t=document.createElement('div');t.innerHTML=dy;const bl=t.querySelector('.balon,.bl2,[class*="balon"]');if(bl){const p=bl.querySelector('p')||bl;p.textContent='"'+SOZ[sek]+'"';}dy2=t.innerHTML;}catch(e){}
  const n=G[sek].length,ac=G[sek].filter(b=>!b.disabled).length;
  return `${dy2}<div class="lordalt"><button class="chip" data-a="krl" data-t="lord159" data-k="">←</button><b>${K[1]} ${K[2]}</b><small>${ac}/${n} şu an yapılabilir</small></div><div class="chips lordgrid lordalt2">${G[sek].map(b=>b.outerHTML).join('')}</div>`;}
 const kb=KAT.filter(x=>G[x[0]]&&G[x[0]].length).map(x=>{const ac=G[x[0]].filter(b=>!b.disabled).length;return `<button class="chip" data-a="krl" data-t="lord159" data-k="${x[0]}">${x[1]} ${x[2]}<small>${ac}/${G[x[0]].length} açık</small></button>`;}).join('');
 return dy+mut+`<div class="chips lordgrid lordkat">${kb}</div>`;};
 const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='lord159'){UI.lordSek=b.dataset.k||null;render();try{window.scrollTo(0,0);}catch(e){}return true;}return _kt.apply(this,arguments);};})();

/* 159f: Zırhçı/Terzi — uzun liste yerine yuva butonları (Miğfer, Gövde...), tek grup görünür */
(function(){const _d=dukkanHTML;dukkanHTML=function(tur){const h=_d.apply(this,arguments);
 try{if(typeof document==='undefined'||!document.createElement)return h;const d=document.createElement('div');d.innerHTML=h;const L=d.querySelector('.mlist');if(!L)return h;
  const G=[];let cur=null;[...L.children].forEach(e=>{if(e.tagName==='H5'){cur={ad:e.textContent.trim(),el:[]};G.push(cur);}else if(cur)cur.el.push(e);});
  if(G.length<2)return h;UI.dukSlot=UI.dukSlot||{};let s=UI.dukSlot[tur];if(!(s>=0&&s<G.length))s=0;
  const sec=!UI.dukSec?-1:G.findIndex(g=>g.el.some(e=>e.matches&&e.matches('.mal.on')));if(sec>=0&&UI.dukSlotOto!==UI.dukSec){s=sec;UI.dukSlot[tur]=s;UI.dukSlotOto=UI.dukSec;}
  const seg=`<div class="seg segtile dukslot">${G.map((g,i)=>`<button class="${i===s?'on':''}" data-a="krl" data-t="duk159" data-k="${tur}:${i}">${g.ad}</button>`).join('')}</div>`;
  return seg+`<div class="mlist">${G[s].el.map(e=>e.outerHTML).join('')}</div>`;}catch(e){return h;}};
 const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='duk159'){UI.dukSlot=UI.dukSlot||{};const q=String(b.dataset.k).split(':');UI.dukSlot[q[0]]=+q[1]||0;UI.dukSec=null;render();return true;}return _kt.apply(this,arguments);};})();

/* 159g: Mülk ayrı ekran (panel) */
PANEL_YAP.mulk=()=>{const c=S.sehir;try{return `<div class="sec">${emlakSehirHTML(c)}${vakifHTML(c)}</div>`;}catch(e){return '<p class="note">Mülk bilgisi yok.</p>';}};

/* 159k: Harem sekmesi — evlendikten sonra alt menüde; aile işleri tek yerde */
(function(){
 const evli0=()=>{try{return !!(S.es||(window.__as9&&window.__as9.A9&&window.__as9.A9().hr.length));}catch(e){return !!S.es;}};
 const evli=()=>{try{return evli0()||!!S.ev2||!!(window.__mk159&&window.__mk159.kadinlar().length);}catch(e){return evli0();}};
 function haremEkran(){const sek=UI.haremSek||null,C=S.cocuklar||[];let hr=0;try{hr=window.__as9&&window.__as9.A9?window.__as9.A9().hr.length:0;}catch(e){}
  let h='<div class="win"><h3>❖ Harem</h3>'+(typeof scene==='function'?scene('eglence'):'');
  const geri=`<div class="lordalt"><button class="chip" data-a="krl" data-t="hrm159" data-k="">←</button><b>${{cocuk:'🎓 Çocuklar',daire:'🏰 Harem dairesi',mektup:'✉ Mektuplar',ev:'🏠 Evin'}[sek]||''}</b></div>`;
  if(sek==='mektup'){h+=geri+(window.__mk159?window.__mk159.mektupHTML():'');return h+'</div>';}
  if(sek==='ev'){const e=S.ev2,E=e&&window.__ev159?window.__ev159.EVS[e.sv]:null;h+=geri+(E?`<div class="sec evsec"><p class="note">🏠 <b>${E.ad}</b> · ${esc(CITIES[e.c].ad)} · ${e.oda} oda${e.harem?' · haremlik':''}<br>Çocuk odası: ${window.__ev159.odaDolu()}/${window.__ev159.odaKap()}</p></div>`:'<p class="note">🏠 Bir evin yok.</p>')+'<p class="note">Ev almak, oda eklemek, büyütmek ve haremlik kurmak için şehirde <b>🏡 Mülk</b> bölümüne git.</p>';return h+'</div>';}
  if(sek==='cocuk'){h+=geri;
   try{if(C.length&&window.__as9&&window.__as9.aileHTML)h+=`<div class="sec"><h4>🎓 Eğitim</h4>${window.__as9.aileHTML()}</div>`;}catch(e){}
   try{if(C.length)h+=krlHanedan();}catch(e){}
   try{const ev=evlilikHTML(S.sehir);if(ev)h+=`<div class="sec"><h4>💍 Evlilik çağındakiler</h4>${ev}</div>`;}catch(e){}
   try{const A=window.__as9&&window.__as9.A9&&window.__as9.A9();if(A&&A.gc&&A.gc.length)h+=`<div class="sec"><h4>🌙 Gizli çocukların</h4>${A.gc.map(g=>`<p class="note">${g.cins==='k'?'👧':'👦'} <b>${esc(g.ad)}</b> · ${Math.floor((S.gun-g.dogum)/365)} yaşında · ${esc((CITIES[g.c]||{}).ad||'')} · anne: ${esc(g.anne||'')}</p>`).join('')}</div>`;}catch(e){}
   return h+'</div>';}
  if(sek==='daire'){h+=geri;try{if(window.__hrBolum)h+=window.__hrBolum()||'';}catch(e){}return h+'</div>';}
  if(evli0()){try{h+=`<div class="sec">${aileHTML()}</div>`;}catch(e){}}else h+='<p class="note">💍 Bekârsın. Evlenmek için bir evin ve gönlü 70 olan biri gerekir.</p>';
  try{const A=window.__as9&&window.__as9.A9&&window.__as9.A9();if(A&&A.av)h+=`<p class="note" style="color:#f0a090">⚔ ${esc(A.av.lord)} sana düşman; pusuya dikkat et.</p>`;}catch(e){}
  const T=[];if(C.length)T.push(`<button class="chip" data-a="krl" data-t="hrm159" data-k="cocuk">🎓 Çocuklar<small>eğitim, veliaht, evlilik · ${C.length} çocuk</small></button>`);
  if(hr)T.push(`<button class="chip" data-a="krl" data-t="hrm159" data-k="daire">🏰 Harem dairesi<small>${hr} hanım</small></button>`);
  {const n=window.__mk159?window.__mk159.kadinlar().length:0,y=(S.mek159||[]).length;T.push(`<button class="chip" data-a="krl" data-t="hrm159" data-k="mektup">✉ Mektuplar<small>${n} kişi${y?' · '+y+' yolda':''}</small></button>`);}
  {const e=S.ev2,E=e&&window.__ev159?window.__ev159.EVS[e.sv]:null;T.push(`<button class="chip" data-a="krl" data-t="hrm159" data-k="ev">🏠 Evin<small>${E?esc(CITIES[e.c].ad)+' · '+E.ad+' · '+e.oda+' oda':'evin yok'}</small></button>`);}
  h+=`<div class="chips tilegrid">${T.join('')}</div>`;
  if(S.es&&hr<2)h+='<p class="note">💍 İkinci eş için evinde haremlik (Taş konak + nam Saygın) ve gönlü 70 olan biri gerekir.</p>';
  return h+'</div>';}
 {const _k=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='hrm159'){UI.haremSek=b.dataset.k||null;render();try{window.scrollTo(0,0);}catch(e){}return true;}return _k.apply(this,arguments);};}
 const _an=ansikHTML;ansikHTML=function(){if(UI.sekme==='harem'&&evli())return haremEkran();return _an.apply(this,arguments);};
 const _eo=ekranOyun;ekranOyun=function(){let h=_eo.apply(this,arguments);try{if(typeof h==='string'&&evli()&&h.indexOf('data-v="harem"')<0){const r=/<button class="(on)?" data-a="sekme" data-v="defter">/;const m=h.match(r);if(m){const b=`<button class="${UI.sekme==='harem'?'on':''}" data-a="sekme" data-v="harem"><b>💍</b>Harem</button>`;h=h.replace(r,b+m[0]);}}}catch(e){}return h;};
})();

/* 159l: normal sohbet; ikna yalnızca gerçekten ikna gerektiren isteklerde */
(function(){const _ss=sohbetSec;sohbetSec=function(sec){const sh=S.sohbet;const k=sh&&S.kisiler.find(x=>x.id===sh.id);
 const engel=sec==='teklif'&&k&&(S.es||!S.ev2||k.gonul<70||(k.tur==='lord'&&(nam()<2||(S.lordIliski[k.sehir]||0)<40))||(k.tur==='tuccar'&&nam()<1)||S.para<MEHIR[k.tur]);
 if(sh&&k&&!engel&&(sec==='teklif'||sec==='tavsiye')&&sh.iknaOk!==sec){if(sec==='tavsiye'&&(k.tavsiye||0)>S.gun)return null;window.__iknaBasla(sec);return null;}
 if(sec==='tavsiye'&&k){k.tavsiye=S.gun+90;const p=snap();let m;if(k.tur==='tuccar'){S.para+=200;m=`${k.ad} babasına senden söz etti; bir kervan işinden 200 akçe pay aldın.`;}else{itibarEkle(8);m=`${k.ad} babasının divanında senden övgüyle bahsetti. Namın arttı.`;}kazan('hitabet',4);S.son={metin:m,chg:fark(p)};sh.sonuc={m};return m;}
 return _ss.apply(this,arguments);};
 const _sh=sohbetHTML;sohbetHTML=function(){let h=_sh.apply(this,arguments);try{const sh=S.sohbet;if(!sh||sh.tur!=null||sh.sonuc)return h;const k=S.kisiler.find(x=>x.id===sh.id);if(!k||!k.tanis)return h;
  let ek='';if((k.tur==='lord'||k.tur==='tuccar')&&k.gonul>=45){const bek=(k.tavsiye||0)>S.gun;ek+=`<button class="chip" data-a="sohbetSec" data-k="tavsiye" ${bek?'disabled':''}>🗣 Babasına seni tavsiye etsin · 🎯 ikna<small>İKNA gerekir · ${bek?'yakında tekrar sorulabilir':k.tur==='tuccar'?'başarı: 200 akçe iş payı':'başarı: nam +8'} · başarısızlık: gönül −5</small></button>`;}
  if(ek){const i=h.lastIndexOf('</div></div>');if(i>0)h=h.slice(0,i)+ek+h.slice(i);}
  h=h.replace(/(data-k="teklif"[^>]*>)([^<]*)/,'$1$2 · 🎯 ikna');}catch(e){}return h;};
 const _sh2=sohbetHTML;sohbetHTML=function(){let h=_sh2.apply(this,arguments);try{const sh=S.sohbet;if(sh&&sh.amac&&sh.tur!=null){const t={teklif:'💍 Evlenme teklifi: önce onu ikna et',tavsiye:'🗣 Tavsiye isteği: onu ikna et'}[sh.amac];if(t)h=h.replace('<div class="dust">','<div class="ikamac" style="position:relative;z-index:3;text-align:center;font-weight:700;color:#f3d27a;padding:6px;background:rgba(0,0,0,.45)">'+t+'</div><div class="dust">');}}catch(e){}return h;};})();

/* 159m: normal sohbet ve tarihî kişi görüşmesi tam ekran; arka plan bulunulan yere göre */
(function(){
 const arkaSec=yer=>{try{if(S.savas||S.kusatma)return 'savas';if(S.mod==='dunya'||S.aktif)return 'cadir';
  const p=S.panel;const M={lord:'divan',m_hamam:'hamam',han:'meyhane',arka:'meyhane',tuccar:'liman',pazar:'pazar',demirci:'demirhane',arena:'arena',kapi:'kapi',mulk:'koy',banka:'divan',atolye:'pazar'};
  if(p==='m_ibadet'){const kul=(typeof SEHIR_KULTUR==='function')?SEHIR_KULTUR(S.sehir):'';return /hris|katol|orto|lat|rum|ven/i.test(kul)?'kilise':'cami';}
  if(p&&M[p])return M[p];return {lord:'divan',han:'meyhane',tuccar:'liman',dul:'koy'}[yer]||'eglence';}catch(e){return 'meyhane';}};
 const YERAD={divan:'Saray divanı',hamam:'Hamam',meyhane:'Han',liman:'Liman',pazar:'Çarşı',demirhane:'Demirci',arena:'Arena',kapi:'Şehir kapısı',koy:'Köy',cami:'Cami avlusu',kilise:'Kilise avlusu',cadir:'Ordugâh çadırı',savas:'Savaş meydanı',eglence:'Şehir'};
 function fsYap(h,yer,ad,ek){if(typeof document==='undefined'||!document.createElement||typeof h!=='string'||h.indexOf('iknafs')>=0)return h;
  const d=document.createElement('div');d.innerHTML=h;const w=d.querySelector('.win')||d;
  const dy=w.querySelector('.diyalog');const info=[...w.querySelectorAll('p.muted,p.note')].filter(p=>!p.closest('.diyalog')).slice(0,2).map(p=>`<p class="sfinfo">${p.innerHTML}</p>`).join('');
  const bs=[...w.querySelectorAll('button')].filter(b=>!b.closest('.diyalog')&&!b.classList.contains('detaybtn'));
  const kap=bs.filter(b=>/sohbetKapat|tanisKapat/.test(b.dataset.a||'')||b.classList.contains('go'));const ops=bs.filter(b=>!kap.includes(b));
  ops.forEach(b=>{b.className='chip';});kap.forEach(b=>{b.className='go';});
  const a=arkaSec(yer);
  if(ek&&ek.indexOf('sfbar')>=0&&dy&&S.sohbet&&!S.sohbet.sonuc){const k=S.kisiler.find(x=>x.id===S.sohbet.id);const bl=dy.querySelector('.balon,.bl2,[class*="balon"]');const ad=k&&k.tanis?k.ad:'Genç '+(k&&k.cins==='k'?'bir hanım':'bir delikanlı');const O={divan:`${ad} divanın köşesinde, perdelerin yanında duruyor. Seni görünce merakla bakıyor.`,hamam:`${ad} hamamın ılık mermer sekisinde oturuyor; buharın arasından sana dönüyor.`,meyhane:`${ad} handa ocağın başında; göz göze geliyorsunuz.`,liman:`${ad} iskelede, gemilerin yükünü izliyor.`,pazar:`${ad} çarşının kalabalığında, bir tezgâhın önünde duruyor.`,cadir:`${ad} ordugâhta çadırın önünde, ateşin yanında oturuyor.`,savas:`${ad} savaşın gürültüsü arasında sana sesleniyor.`,cami:`${ad} avluda, şadırvanın yanında bekliyor.`,kilise:`${ad} avluda, çan kulesinin gölgesinde bekliyor.`,koy:`${ad} köy yolunda, çeşmenin başında duruyor.`,arena:`${ad} arenanın kenarında, dövüşleri izliyor.`};if(bl&&O[a]){const t=bl.querySelector('p')||bl;t.textContent=O[a];}}
  return `<div class="duelfs iknafs sohbetfs">${fsArka(a)}<div class="dust"><div class="dad2">💬 ${esc(ad||'')}</div><span class="iktur">📍 ${YERAD[a]||''}</span></div>${ek||''}<div class="sfic">${dy?dy.outerHTML:''}${info}${ops.length?`<div class="chips tilegrid">${ops.map(b=>b.outerHTML).join('')}</div>`:''}${kap.map(b=>b.outerHTML).join('')}</div></div>`;}
 const _sh=sohbetHTML;sohbetHTML=function(){const h=_sh.apply(this,arguments);try{const sh=S.sohbet;if(!sh||sh.tur!=null)return h;const k=S.kisiler.find(x=>x.id===sh.id);if(!k)return h;
  const bar=`<div class="sfbar">💗 Gönül <span class="bar"><i style="width:${k.gonul}%;background:#e88aa8"></i></span> <b>${k.gonul}</b></div>`;
  return fsYap(h,k.yer,k.tanis?k.ad:'Bir yabancı',bar);}catch(e){return h;}};
 const _tH=tanisHTML;tanisHTML=function(){const h=_tH.apply(this,arguments);try{const T=S.tanis;if(!T||(T.tur!=null&&T.faz!=='sec'&&T.secildi==null))return h;const P=SAHISLAR.find(x=>x.id===T.id);return fsYap(h,null,P?P.ad:'');}catch(e){return h;}};
 try{const st=document.createElement('style');st.textContent='.sohbetfs .sfic{position:relative;z-index:2;flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:8px;padding:6px 2px 4px}.sohbetfs .sfic .diyalog{margin:0!important;background:none!important;border:0!important}.sohbetfs .sfinfo{margin:0;text-align:center;font-size:12.5px;color:#e9dcc0;background:rgba(0,0,0,.45);border-radius:10px;padding:5px 8px}.sohbetfs .sfbar{position:relative;z-index:2;display:flex;align-items:center;gap:8px;font-size:13px;padding:2px 6px}.sohbetfs .sfbar .bar{flex:1;height:8px;border-radius:5px;background:rgba(255,255,255,.15);overflow:hidden;display:block}.sohbetfs .sfbar .bar i{display:block;height:100%}.sohbetfs .chips.tilegrid{display:grid!important;grid-template-columns:1fr 1fr;gap:7px;margin:0!important}.sohbetfs .chips.tilegrid .chip{margin:0!important;min-width:0!important;min-height:64px;background:rgba(30,24,14,.82)!important;backdrop-filter:blur(2px)}.sohbetfs .go{margin:4px auto 0!important;display:block;width:80%}.sohbetfs .fskarart{background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.55))!important}';document.head.appendChild(st);}catch(e){}
})();

ayarla();S=fresh();S.ekran='baslangic';render();