/* 160: Defter + Harem (evlilik) + Ansiklopedi yalnızca evde; alt menüden kalktı. Çocuk için evde vakit geçirmek şart. */
(function(){
const EVSEK=['defter','harem','ansik'];
const evdeMi=()=>!!(S&&S.ev2&&S.ev2.c===S.sehir&&S.mod!=='dunya'&&S.ekran==='oyun');
window.__evdeMi=evdeMi;
/* alt menü: Defter ve Harem düğmeleri yok */
const _eo=ekranOyun;ekranOyun=function(){let h=_eo.apply(this,arguments);try{if(typeof h==='string')h=h.replace(/<button class="(on)?" data-a="sekme" data-v="(defter|harem)">[\s\S]*?<\/button>/g,'');}catch(e){}return h;};
/* bu ekranlara yalnızca evden girilir */
const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&EVSEK.includes(UI.sekme)&&!evdeMi()){UI.sekme='harita';UI.evGeri=false;if(!S.__evUyari||S.__evUyari!==S.gun){S.__evUyari=S.gun;toast(S.ev2?`📜 Defterin, ailen ve kitapların ${CITIES[S.ev2.c].ad}'daki evinde.`:'📜 Defterin, ailen ve kitapların için önce bir evin olmalı (Mülk).');}}}catch(e){}
 const r=_r.apply(this,arguments);
 try{if(EVSEK.includes(UI.sekme)&&evdeMi()){const h3=document.querySelector('#app .win h3');if(h3&&!h3.querySelector('.geri')){h3.classList.add('sabit');h3.insertAdjacentHTML('afterbegin','<button class="geri" data-a="krl" data-t="evg160" aria-label="Eve dön">←</button>');}document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v==='harita'));}}catch(e){}
 return r;};
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d){
 if(d.t==='evg160'){const s=UI.sekme;UI.sekme='harita';S.panel='evim';UI.evSek=(s==='ansik'&&S.ev2&&S.ev2.calisma)?'calisma':null;UI.haremSek=null;render();try{window.scrollTo(0,0);}catch(e){}return true;}
 if(d.t==='evt160'){if(!evdeMi())return true;UI.sekme=d.k;if(d.k==='harem')UI.haremSek=null;render();try{window.scrollTo(0,0);}catch(e){}return true;}}
 return _kt.apply(this,arguments);};
/* harem ekranı evin içinde: ev sahnesi, mektup/evin karoları yok (evde zaten var) */
const _an=ansikHTML;ansikHTML=function(){let h=_an.apply(this,arguments);if(UI.sekme==='harem'){try{h=h.replace(/<button class="chip" data-a="krl" data-t="hrm159" data-k="(mektup|ev)">[\s\S]*?<\/button>/g,'');h=h.replace('<h3>❖ Harem</h3>'+scene('eglence'),'<h3>❖ Aile · Harem</h3>'+scene('ev'));h=h.replace('<div class="chips tilegrid"></div>','');}catch(e){}}return h;};
/* ansiklopedi: Defter evde olduğu için oradaki düğme kalabilir; kütüphaneden de açılır */
/* evin ana ekranı: Defter ve Aile düğmeleri; boş menüler gizli */
const _py=PANEL_YAP.evim;PANEL_YAP.evim=function(){let h=_py.apply(this,arguments);const e=S.ev2;if(!e||e.c!==S.sehir||UI.evSek)return h;
 try{const n=window.__gl159?window.__gl159.okunmamis():0,G=window.__gl159?window.__gl159.GL():[];
  if(!G.length)h=h.replace(/<button class="chip" data-a="krl" data-t="evs159" data-k="gelen">[\s\S]*?<\/button>/,'');
  let hr=0;try{hr=window.__as9.A9().hr.length;}catch(x){}const C=(S.cocuklar||[]).length;
  if(S.es)h=h.replace(/<div class="sec"><h4>👨‍👩‍👧 Aile<\/h4>[\s\S]*?<\/div>(?=<div class="chips tilegrid">)/,'');
  const ek=`<button class="chip" data-a="krl" data-t="evt160" data-k="defter">📜 Defter<small>hedefler, kayıtlar, gelir-gider</small></button>`+(S.es||C||hr?`<button class="chip" data-a="krl" data-t="evt160" data-k="harem">💍 Aile<small>${S.es?'eşin':''}${C?' · '+C+' çocuk':''}${hr>1?' · '+hr+' hanım':''}</small></button>`:'');
  const i=h.lastIndexOf('</div>');h=h.slice(0,i)+ek+h.slice(i);
  if(S.es)h=h.replace('3 gün · eşin sevinir','3 gün · eşinle (çocuk için)');}catch(x){}
 return h;};
/* çalışma odası: boş alt menüler gizli */
PANEL_EK.push({k:'evim',yer:'donustur',f:(k,h)=>{if(UI.evSek!=='calisma')return h;try{const G=window.__gl159.GL();if(!G.length)h=h.replace(/<button class="chip" data-a="krl" data-t="evs159" data-k="gelen">[\s\S]*?<\/button>/,'');if(!window.__mk159.kadinlar().length&&!(S.mek159||[]).length)h=h.replace(/<button class="chip" data-a="krl" data-t="evs159" data-k="elci">[\s\S]*?<\/button>/,'');}catch(x){}return h;}});
/* evde vakit geçirmek = eşinle birlik; çocuk ancak bundan sonraki 30 gün içinde olabilir */
const _b=bitir;bitir=function(){const a=S.aktif;const ev=a&&a.tur==='evdinlen';const r=_b.apply(this,arguments);if(ev&&S.es){S.evBirlik=S.gun;}return r;};
})();
/* hedef şeridi: evde değilsen dokununca hedefin ipucunu söyler */
(function(){const _h=hedefSeritHTML;hedefSeritHTML=function(){let h=_h.apply(this,arguments);try{if(h&&!window.__evdeMi())h=h.replace('data-a="sekme" data-v="defter"','data-a="krl" data-t="hdf160"');}catch(e){}return h;};
 const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='hdf160'){try{const H=aktifHedef();toast(H?`${H.i} ${H.m}${H.ip?' — '+H.ip:''}`:'Hedefin yok.');}catch(e){}return true;}return _kt.apply(this,arguments);};})();
/* 160d: evi olmayan için handaki kiralık oda = geçici ev (yalnız Defter ve kitaplar; evlilik/aile yok) */
(function(){
const hanOdaMi=()=>!!(S&&(!S.ev2||S.ev2.__gecici)&&UI.hanOda&&S.mod!=='dunya'&&S.ekran==='oyun');
const _ev=window.__evdeMi;window.__evdeMi=()=>_ev()||hanOdaMi();
/* render bekçisini genişlet: handaki odadan defter/ansik açık, harem kapalı */
const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&(UI.sekme==='defter'||UI.sekme==='ansik')&&hanOdaMi()){/* izinli */const sv=UI.sekme;const sv2=S.ev2;S.ev2={c:S.sehir,__gecici:1};try{return _r.apply(this,arguments);}finally{if(S.ev2&&S.ev2.__gecici)S.ev2=sv2;}}
 if(UI.hanOda&&!['defter','ansik'].includes(UI.sekme))UI.hanOda=false;}catch(e){}return _r.apply(this,arguments);};
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d){
 if(d.t==='hno160'){if(S.ev2)return true;UI.hanOda=true;UI.sekme=d.k==='ansik'?'ansik':'defter';UI.ansikEv=false;render();try{window.scrollTo(0,0);}catch(e){}return true;}
 if(d.t==='evg160'&&UI.hanOda){UI.hanOda=false;UI.sekme='harita';S.panel='han';UI.hanSek=null;render();try{window.scrollTo(0,0);}catch(e){}return true;}}
 return _kt.apply(this,arguments);};
/* 160e: han odası kiralanır (günlük 2 akçe). Kiralamadan gece kalınmaz. Odada: elçi işleri; evin yoksa mektup kutun ve Defter. */
const KIRA=[[1,2],[7,12],[30,45]];
const odaVar=()=>!!(S.kira&&S.kira.c===S.sehir&&S.gun<S.kira.bit);window.__hanOdaVar=odaVar;
function odaHTML(){const geri='<div class="chips"><button class="chip" data-a="krl" data-t="han159" data-k="geri">← Hana dön</button></div>';
 if(!odaVar())return geri+`<div class="tx"><p>Hancı anahtarı sallıyor: "Temiz döşek, bir mangal, kapıda sürgü. Günü iki akçe."</p></div><div class="chips tilegrid">${KIRA.map(([g,f])=>`<button class="chip" data-a="krl" data-t="kira160" data-n="${g}" ${S.para<f?'disabled':''}>🗝 ${g} gün<small>${f} akçe</small></button>`).join('')}</div>`;
 const kal=S.kira.bit-S.gun,G=window.__gl159?window.__gl159.GL():[],n=window.__gl159?window.__gl159.okunmamis():0,sek=UI.hanOdaSek||null;
 const geri2='<div class="lordalt"><button class="chip" data-a="krl" data-t="hos160" data-k="">←</button><b>'+({elci:'✉ Elçi işleri',gelen:'📨 Mektupların'}[sek]||'')+'</b></div>';
 if(sek==='elci')return geri2+(window.__mk159?window.__mk159.mektupHTML():'');
 if(sek==='gelen'&&!S.ev2)return geri2+window.__gl159.gelenHTML();
 const T=[];const kad=window.__mk159?window.__mk159.kadinlar().length:0;
 if(kad||(S.mek159||[]).length)T.push(`<button class="chip" data-a="krl" data-t="hos160" data-k="elci">✉ Elçi işleri<small>mektup yolla</small></button>`);
 if(!S.ev2&&G.length)T.push(`<button class="chip" data-a="krl" data-t="hos160" data-k="gelen">📨 Mektupların<small>${n?n+' okunmamış':'okundu'}</small></button>`);
 if(!S.ev2)T.push(`<button class="chip" data-a="krl" data-t="hno160">📜 Defter<small>hedefler, kayıtlar</small></button>`);
 T.push(`<button class="chip" data-a="krl" data-t="kira160" data-n="7" ${S.para<12?'disabled':''}>🗝 Kirayı uzat<small>7 gün · 12 akçe</small></button>`);
 return geri+`<p class="note">🗝 Handaki odan · ${kal} gün kaldı${S.ev2?'':' · evin olmadığı için mektupların buraya gelir'}</p><div class="chips tilegrid">${T.join('')}</div>`;}
const _hh=hanHTML;hanHTML=function(){if(UI.hanSek==='oda')return odaHTML();let h=_hh.apply(this,arguments);try{if(!UI.hanSek&&h.indexOf('class="chips hanhub"')>=0){const n=!S.ev2&&window.__gl159?window.__gl159.okunmamis():0;
 const b=odaVar()?`<button class="chip" data-a="krl" data-t="han159" data-k="oda">🗝 Odan<small>${S.kira.bit-S.gun} gün${n?' · 📨 '+n:''}</small></button>`:`<button class="chip" data-a="krl" data-t="han159" data-k="oda">🗝 Oda kirala<small>günü 2 akçe</small></button>`;
 h=h.replace(/(<div class="chips hanhub">[\s\S]*?)(<button class="chip" data-a="krl" data-t="han159" data-k="inz">)/,'$1'+b+'$2');
 if(!odaVar())h=h.replace(/<button class="chip" data-a="dinlen"([^>]*)>([\s\S]*?)<small>[\s\S]*?<\/small><\/button>/,'<button class="chip" data-a="dinlen"$1>$2<small>önce oda kirala</small></button>');}}catch(e){}return h;};
{const _kt2=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='dinlen'&&S.panel==='han'&&!odaVar()&&!S.aktif){toast('🗝 Oda kiralamadan handa gece kalamazsın.');UI.hanSek='oda';render();return true;}
 if(a==='krl'&&d){
  if(d.t==='kira160'){const g=+d.n,f=(KIRA.find(x=>x[0]===g)||[g,g*2])[1];if(S.para<f)return true;const p=snap();S.para-=f;const bas=odaVar()?S.kira.bit:S.gun;S.kira={c:S.sehir,bit:bas+g,uy:0};UI.hanSek='oda';S.son={metin:`🗝 Handa ${g} günlüğüne oda tuttun.`,chg:fark(p)};kaydet();render();return true;}
  if(d.t==='hos160'){UI.hanOdaSek=d.k||null;render();try{window.scrollTo(0,0);}catch(e){}return true;}
  if(d.t==='hno160'&&!odaVar())return true;
  if(d.t==='evg160'&&UI.hanOda){UI.hanOda=false;UI.sekme='harita';S.panel='han';UI.hanSek='oda';render();try{window.scrollTo(0,0);}catch(e){}return true;}
  if(d.t==='han159')UI.hanOdaSek=null;}
 return _kt2.apply(this,arguments);};}
{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'){if(S.kira&&S.gun>=S.kira.bit&&!S.kira.uy){S.kira.uy=1;toast('🗝 Han odanın kirası bitti.');}
 const n=window.__gl159?window.__gl159.okunmamis():0;if(!S.ev2&&n&&(S.gun%5===0))toast(`📨 ${n} mektubun var; handa bir oda tutarsan okursun.`);}}catch(e){}return r;};}
/* handaki odada defterin başlığı */
const _df=defterHTML;defterHTML=function(){let h=_df.apply(this,arguments);if(hanOdaMi())h=h.replace('<h3>❖ Defter</h3>','<h3>❖ Defter · Handaki odan</h3><p class="note">🛏 Kiralık odadasın. Burada evlenilmez, aile kurulmaz; bunun için Mülk\'ten bir ev al.</p>');return h;};
})();
