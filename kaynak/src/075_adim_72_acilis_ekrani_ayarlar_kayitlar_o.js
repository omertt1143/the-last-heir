/* ===== Adım 72: AÇILIŞ EKRANI, AYARLAR, KAYITLAR (otomatik + 5 yuva + bulut) ===== */
(function(){
 const E=x=>esc(x==null?'':String(x));
 const SLK='tg_slot_',SAY=5,ONCEKI='tg_onceki';
 const SL={uid:null,bulut:{},durum:'',sync:false};
 const sv=k=>{const c=CFG||{};const m=c.vMas!=null?c.vMas:1,x=c[k]!=null?c[k]:1;return m*x;};
 window.sesVol=sv;
 const para=n=>Math.round(n||0).toLocaleString('tr-TR');
 const zOnce=ms=>{if(!ms)return '';const d=Date.now()-ms;if(d<60e3)return 'az önce';if(d<3600e3)return Math.round(d/60e3)+' dk önce';if(d<86400e3)return Math.round(d/3600e3)+' sa önce';const t=new Date(ms);return t.toLocaleDateString('tr-TR',{day:'numeric',month:'short'})+' '+t.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});};
 const yenile=()=>{try{if($('#ov')&&!$('#ov').hidden){if($('#ovt').textContent==='Kayıtlar')kayitMenuAc();else menuAc();}else render();}catch(e){}};
 const meta=s=>{let y='';try{y=Math.floor(s.yil0+s.gun/365);}catch(e){}return {ad:s.ad||'Adsız',gun:s.gun||0,yil:y,para:Math.round(s.para||0),itibar:Math.round(s.itibar||0),sehir:s.sehir||'',civ:s.civ?s.civ.k:'osm',cins:s.cins||'e',zorluk:s.zorluk||'normal',asker:(s.asker&&s.asker.sayi)||0,z:s._z||Date.now()};};
 const sehirAd=c=>{try{return CITIES[c]?CITIES[c].ad:'';}catch(e){return '';}};
 /* ---------- yuva depolama ---------- */
 const yuvaOku=i=>{try{const r=localStorage.getItem(SLK+i);return r?JSON.parse(r):null;}catch(e){return null;}};
 async function yuvaIcerik(rec){const j=rec.gz?await bulutAc(rec.gz):rec.ham;return JSON.parse(j);}
 function yuvaRef(i){return BULUT&&BULUT.db&&SL.uid?BULUT.db.doc('data/users/'+SL.uid+'/slot'+i):null;}
 async function yuvaYaz(i){if(!S||S.ekran!=='oyun')return false;S._z=Date.now();const j=JSON.stringify(S);const gz=await bulutSikistir(j);const rec={v:SURUM,z:S._z,m:meta(S)};if(gz)rec.gz=gz;else rec.ham=j;
  try{localStorage.setItem(SLK+i,JSON.stringify(rec));}catch(e){return false;}
  buluttaYaz(i,rec);return true;}
 async function buluttaYaz(i,rec){try{if(CFG.bulut===false)return;const r=yuvaRef(i);if(!r)return;if(!rec.gz&&(rec.ham||'').length>240000)return;await r.set(rec);SL.bulut[i]=rec.z;yenileKayit();}catch(e){SL.durum='hata';}}
 /* 162: yeni hayata başlarken eski oyun kaybolmasın: otomatik kaydı boş bir yuvaya (yoksa önceki oyuna) yedekle */
 window.__eskiYedekle=function(){try{const j=localStorage.getItem(KAYIT);if(!j)return null;const k=JSON.parse(j);if(!k||k.ekran!=='oyun'||!(k.gun>0))return null;
  for(let i=0;i<SAY;i++){const r=yuvaOku(i);if(r&&r.m&&k._z&&r.m.z===k._z)return {yuva:i+1,ad:k.ad,zaten:true};}
  for(let i=0;i<SAY;i++){if(!yuvaOku(i)){const rec={v:SURUM,z:k._z||Date.now(),m:meta(k),ham:j};localStorage.setItem(SLK+i,JSON.stringify(rec));try{buluttaYaz(i,rec);}catch(e){}return {yuva:i+1,ad:k.ad};}}
  localStorage.setItem(ONCEKI,j);return {yuva:0,ad:k.ad};}catch(e){return null;}};
 async function yuvaSil(i){try{localStorage.removeItem('tg_slot_'+i);}catch(e){}try{const r=yuvaRef(i);if(r)await r.delete();}catch(e){}delete SL.bulut[i];}
 async function yuvaAc(i){const rec=yuvaOku(i);if(!rec)return false;let k;try{k=await yuvaIcerik(rec);}catch(e){return false;}if(!k||k.ekran!=='oyun')return false;
  if(S&&S.ekran==='oyun'){try{localStorage.setItem(ONCEKI,JSON.stringify(S));}catch(e){}}
  return kayitYukleObj(k);}
 async function senkron(sessiz){if(SL.sync||!BULUT.hazir||!BULUT.db||CFG.bulut===false)return;SL.sync=true;
  try{if(!SL.uid){const us=await window.claude.use('user');SL.uid=await us.id();}
   for(let i=1;i<=SAY;i++){const r=yuvaRef(i);if(!r)continue;let c=null;try{const sn=await r.get();c=sn&&sn.exists?sn.data():null;}catch(e){continue;}
    const l=yuvaOku(i);
    if(c&&c.v===SURUM&&(!l||c.z>l.z)){try{localStorage.setItem(SLK+i,JSON.stringify(c));}catch(e){}SL.bulut[i]=c.z;}
    else if(l&&(!c||l.z>c.z)){try{await r.set(l);SL.bulut[i]=l.z;}catch(e){}}
    else if(c)SL.bulut[i]=c.z;}
   SL.durum='tamam';}catch(e){SL.durum='hata';}
  SL.sync=false;if(!sessiz)try{toast('☁ Kayıtlar eşitlendi');}catch(e){}yenileKayit();}
 function yenileKayit(){try{if(S&&S.ekran==='baslangic'&&UI.girisSek==='kayit')render();else if($('#ov')&&!$('#ov').hidden&&$('#ovt').textContent==='Kayıtlar')kayitMenuAc();}catch(e){}}
 let dene=0;const bekle=()=>{if(BULUT&&BULUT.hazir){senkron(true);return;}if(++dene<40)setTimeout(bekle,700);};setTimeout(bekle,1200);
 /* ---------- kayıt paneli ---------- */
 function kartHTML(o){/* o:{ad,m,tip:'oto'|'yuva',i,bulut,z,oyunda} */
  const m=o.m;
  const por=m?portre({tip:m.cins==='kadin'?'kiz':'delikanli',kul:m.civ||'osm',seed:'oyuncu-'+m.ad,fi:m.fi,uid:'k'+(o.i||'o')}):'<div class="kbos">＋</div>';
  const zr=m?{kolay:'Kolay',normal:'Normal',zor:'Zor'}[m.zorluk]||'':'';
  const bil=m?`<div class="kad">${E(m.ad)}<small>${E(zr)}</small></div><div class="kst">📍 ${E(sehirAd(m.sehir))} · ${m.gun}. gün${m.yil?' · '+m.yil:''}</div><div class="kst">🪙 ${para(m.para)} · ⭐ ${m.itibar}${m.asker?` · 🛡 ${m.asker}`:''}</div><div class="kz">${zOnce(m.z)}${o.bulut?' · <span class="kb">☁ bulutta</span>':(o.tip==='yuva'?' · <span class="kc">yalnız cihazda</span>':'')}</div>`:`<div class="kad">${o.tip==='oto'?'Henüz kayıt yok':'Boş yuva'}</div><div class="kst">${o.tip==='oto'?'Oyun başlayınca kendiliğinden kaydedilir.':'Oyundayken buraya kaydedebilirsin.'}</div>`;
  let ey='';
  if(o.tip==='oto'){ey=m?`<button class="kb2 ana" data-a="otoYukle">⏵ Yükle</button>`:'';}
  else{const onS=UI.slotOnay===o.i,onD=UI.slotSilOnay===o.i;
   if(o.oyunda)ey+=`<button class="kb2 ${onS?'uyari':'ana'}" data-a="slotKaydet" data-i="${o.i}">${onS?'Üzerine yaz?':'💾 Kaydet'}</button>`;
   if(m)ey+=`<button class="kb2 ${o.oyunda?'':'ana'}" data-a="slotYukle" data-i="${o.i}">⏵ Yükle</button><button class="kb2 kucuk" data-a="slotKod" data-i="${o.i}" title="Kod">📤</button><button class="kb2 kucuk ${onD?'uyari':''}" data-a="slotSil" data-i="${o.i}">${onD?'Sil?':'🗑'}</button>`;}
  return `<div class="kslot${m?'':' bos'}${o.tip==='oto'?' oto':''}"><div class="kpor">${por}</div><div class="kbilgi">${bil}</div><div class="keylem">${ey}</div></div>`;}
 function otoMeta(){try{const k=yukle();return k?meta(k):null;}catch(e){return null;}}
 window.kayitlarHTML=function(oyunda){const om=otoMeta(),y=yedekBilgi();
  let h=`<div class="kp"><div class="kbul"><span>${bulutDurumHTML()}</span><button class="kb2 kucuk" data-a="slotSenk">${SL.sync?'…':'↻ Eşitle'}</button></div>
  <h4>⟳ Otomatik kayıt</h4>${kartHTML({tip:'oto',m:om,bulut:BULUT.durum==='kayitli'||BULUT.sonZ>0,oyunda})}
  ${y&&om&&y.gun!==om.gun?`<button class="kb2 yedek" data-a="yedekYukle">♻ Otomatik yedeğe dön · ${y.gun}. gün (${E(y.ad||'')})</button>`:''}
  <h4>💾 Elle kayıtlar</h4>`;
  for(let i=1;i<=SAY;i++){const r=yuvaOku(i);h+=kartHTML({tip:'yuva',i,m:r?r.m:null,bulut:!!(r&&SL.bulut[i]&&SL.bulut[i]>=r.z),oyunda});}
  let onc=null;try{onc=localStorage.getItem(ONCEKI);}catch(e){}
  if(onc&&oyunda)h+=`<button class="kb2 yedek" data-a="slotGeri">↩ Son yüklemeden önceki oyuna dön</button>`;
  h+=`<h4>📦 Kod ile taşı</h4><div class="kkod"><button class="kb2" data-a="kayitDisa">📤 Mevcut oyunu kodla dışa aktar</button><button class="kb2" data-a="girisKod2">📥 Kod yükle</button></div>${UI.girisKod?`<textarea id="kayitGir" class="kodalan" placeholder="TG1:..."></textarea><button class="go" data-a="kayitIceYukle">Yükle</button>`:''}
  <p class="note">Otomatik kayıt oyun boyunca kendiliğinden güncellenir. Elle kayıtlar ayrı yuvalara yazılır; hepsi hesabına bağlı bulutta da saklanır, başka cihazdan devam edebilirsin.</p></div>`;
  return h;};
 window.kayitMenuAc=function(){const o=$('#ov');$('#ovt').textContent='Kayıtlar';$('#ovc').innerHTML=kayitlarHTML(!!(S&&S.ekran==='oyun'));o.hidden=false;};
 /* ---------- ayarlar ---------- */
 const kay=(k,ad,ik,ad2,v)=>{const x=Math.round((CFG[k]!=null?CFG[k]:1)*100);return `<div class="vrow"><label><span>${ik} ${ad}</span><b id="vl_${k}">${x}%</b></label><input type="range" min="0" max="100" step="5" value="${x}" data-v="${k}" style="--p:${x}%"></div>`;};
 const seg2=(a,v,secili,etk)=>`<div class="seg">${etk.map(([x,t])=>`<button class="${secili===x?'on':''}" data-a="${a}" data-v="${x}">${t}</button>`).join('')}</div>`;
 window.ayarlarHTML=function(oyunda){const sk=UI.ayarSek||'ses';
  const tab=`<div class="ayartab">${[['ses','🔊 Ses'],['gor','🖼 Görüntü'],['oyun','⚔ Oyun']].map(([k,t])=>`<button class="${sk===k?'on':''}" data-a="ayarSek" data-k="${k}">${t}</button>`).join('')}</div>`;
  let ic='';
  if(sk==='ses'){const ac=CFG.ses!==false;
   ic=`<div class="seg"><button class="${ac?'on':''}" data-a="sesSet" data-v="1">🔊 Ses açık</button><button class="${ac?'':'on'}" data-a="sesSet" data-v="0">🔇 Tamamen sessiz</button></div>
   <div class="vgrp ${ac?'':'sol'}">${kay('vMas','Genel ses','🎚')}${kay('vMuz','Müzik','🎼')}${kay('vSfx','Efektler','⚔')}${kay('vAmb','Ortam sesi','🏙')}</div>
      <label>Titreşim</label>${seg2('titSet','',CFG.tit===false?'0':'1',[['1','📳 Açık'],['0','Kapalı']])}
   <p class="note">Müzik menüde, şehirde, yolda ve savaşta çalar. “Müzik” ve “Genel ses” kaydırıcıları anında etki eder. Telefonun sessiz modu açıksa ses gelmeyebilir.</p>`;}
  else if(sk==='gor'){
   ic=`<label>Yazı boyutu</label><div class="seg">${['A−','A','A+','A++'].map((x,i)=>`<button class="${CFG.fs===i?'on':''}" data-a="fs" data-i="${i}">${x}</button>`).join('')}</div>
   <label>Tema</label><div class="temagrid">${TEMALAR.map(([k,ad,bg,ac],i)=>`<button class="tema ${CFG.sk===i?'on':''}" data-a="sk" data-i="${i}" style="background:${bg};color:${ac};border-color:${CFG.sk===i?ac:'transparent'}"><i style="background:${ac}"></i>${ad}</button>`).join('')}</div>
   <label>Efekt kalitesi</label>${seg2('fxSet','',CFG.fx||'y',[['y','✨ Yüksek'],['o','Dengeli'],['d','🔋 Düşük']])}
   <label>Hareket</label><div class="seg"><button class="${CFG.az?'':'on'}" data-a="azSet" data-v="0">Animasyonlar açık</button><button class="${CFG.az?'on':''}" data-a="azSet" data-v="1">Azalt (pil dostu)</button></div>
   <label>Okunabilirlik</label>${seg2('konSet','',CFG.kon?'1':'0',[['0','Normal'],['1','◐ Yüksek kontrast']])}
   <label>Ekran</label>${seg2('uyanSet','',CFG.uyan?'1':'0',[['0','Kendiliğinden kapansın'],['1','☀ Açık kalsın']])}
   <p class="note">Telefon ısınıyorsa ya da pil çabuk bitiyorsa efekt kalitesini Düşük yap.</p>`;}
  else{
   ic=`<label>Zorluk${oyunda?' (bu oyun)':' (yeni oyunlar için)'}</label><div class="zorgrid">${Object.keys(ZORLUK).map(k=>{const on=oyunda?(S.zorluk||'normal')===k:(CFG.zorluk||'normal')===k;return `<button class="chip ${on?'on':''}" data-a="zorlukSet" data-k="${k}">${ZORLUK[k].i} ${ZORLUK[k].ad}<small>${ZORLUK[k].m}</small></button>`;}).join('')}</div>
   <label>Özellikler</label><div class="seg"><button class="${CFG.hepsiAcik?'':'on'}" data-a="hepsiAcik" data-v="0">Kademeli açılsın (önerilen)</button><button class="${CFG.hepsiAcik?'on':''}" data-a="hepsiAcik" data-v="1">Hepsi baştan açık</button></div>
   <label>Bulut yedeği</label>${seg2('bulutSet','',CFG.bulut===false?'0':'1',[['1','☁ Açık'],['0','Kapalı']])}<p class="note">${bulutDurumHTML()}</p>
   <label>Kayıtlar</label><button class="alt" data-a="${S&&S.ekran==='oyun'?'kayitAc':'girisSek'}" data-k="kayit">💾 Kayıtları aç</button>`;}
  return tab+`<div class="ayaric">${ic}</div>`;};
 /* ---------- görüntü ayarları ---------- */
 const _ay=ayarla;ayarla=function(){_ay.apply(this,arguments);try{const d=document.documentElement;if(CFG.fx&&CFG.fx!=='y')d.dataset.fx=CFG.fx;else delete d.dataset.fx;if(CFG.kon)d.dataset.kon='1';else delete d.dataset.kon;}catch(e){}};
 let wl=null;const uyan=async()=>{try{if(CFG.uyan&&navigator.wakeLock&&!document.hidden){wl=await navigator.wakeLock.request('screen');}else if(wl){wl.release();wl=null;}}catch(e){}};
 if(document.body)document.addEventListener('visibilitychange',()=>{if(!document.hidden)uyan();});
 /* ---------- açılış ekranı ---------- */
 const _eb=ekranBaslangic;
 const sabit=sk=>{UI.girisSek=sk;let h='';try{h=_eb();}catch(e){}return h;};
 function nasilIcerik(sk){const old=UI.girisSek;let h=sabit(sk);UI.girisSek=old;const m=h.match(/<div class="nasil">[\s\S]*?<\/div>/);return (m?m[0]:'').replace('oyun kendiliğinden kaydeder ve 10 günde bir yedek alır; ☰ menüsünden kodla başka cihaza taşırsın.','oyun kendiliğinden kaydeder ve bulutuna yedekler; ☰ › Kayıtlar’dan 5 elle yuva kullanabilirsin.').replace('Kayıtlar yalnız bu cihazın tarayıcısında durur; önemli ilerlemeyi kodla yedekle.','Kayıtların hesabına bağlı bulutta da yedeklenir; başka cihazdan devam edebilirsin.');}
 const tugra=`<svg class="g2tug" viewBox="0 0 90 90"><defs><radialGradient id="tgR" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#4a1a22"/><stop offset="1" stop-color="#14080a"/></radialGradient><linearGradient id="tgG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#d9a441"/><stop offset="1" stop-color="#7a5414"/></linearGradient></defs>
  <circle cx="45" cy="45" r="42" fill="url(#tgR)" stroke="url(#tgG)" stroke-width="2.6"/><circle cx="45" cy="45" r="37" fill="none" stroke="#d9a441" stroke-opacity=".5" stroke-dasharray="1.6 2.4"/>
  ${Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return `<circle cx="${(45+Math.cos(a)*39.5).toFixed(1)}" cy="${(45+Math.sin(a)*39.5).toFixed(1)}" r="1.1" fill="#f2c75c"/>`}).join('')}
  <path d="M60 24a18 18 0 1 0 0 34a14 14 0 1 1 0-34z" fill="url(#tgG)" opacity=".9"/>
  <path d="M30 70V44Q30 28 45 26Q60 28 60 44V70Z" fill="#0a0406" opacity=".9"/><path d="M33 44h24v6H33zM36 50v20M54 50v20" fill="url(#tgG)" stroke="#0a0406" stroke-width=".6"/><path d="M33 44Q45 38 57 44" stroke="url(#tgG)" stroke-width="2" fill="none"/><path d="M45 28l2.4 5h-4.8z" fill="url(#tgG)"/>
  <path d="M60 70L84 62L66 74Z" fill="#000" opacity=".4"/></svg>`;
 const kor=Array.from({length:18},(_,i)=>`<i style="left:${(i*53)%100}%;--d:${6+(i%6)*1.6}s;--w:${(i*17)%9-4}vw;animation-delay:${-(i%9)*1.3}s;--s:${.6+(i%4)*.35}"></i>`).join('');
 ekranBaslangic=function(){const sk=UI.girisSek||'ana',kayO=yukle();let ic='';
  const ust=`<div class="g2ust"><button class="g2ik" data-a="sesHizli" aria-label="Ses">${CFG.ses===false?'🔇':'🔊'}</button><button class="g2ik" data-a="girisSek" data-k="ayar" aria-label="Ayarlar">⚙</button></div>`;
  if(sk==='ana'){
   const m=kayO?meta(kayO):null;
   const dev=m?`<button class="g2btn devam" data-a="devam"><span class="g2por">${portre({tip:m.cins==='kadin'?'kiz':'delikanli',kul:m.civ||'osm',seed:'oyuncu-'+m.ad,fi:m.fi,uid:'gd'})}</span><span class="g2m"><b>⏵ Devam et</b><em>${E(m.ad)} · ${m.gun}. gün${m.yil?' · '+m.yil:''}</em><small>📍 ${E(sehirAd(m.sehir))} · 🪙 ${para(m.para)} · ⭐ ${m.itibar}</small></span></button>`:'';
   ic=`${dev}<button class="g2btn yeni ${m?'':'bas'}" data-a="yeni"><span class="g2ic">⚔</span><span class="g2m"><b>Yeni hayat</b><small>${ZORLUK[CFG.zorluk||'normal'].i} ${ZORLUK[CFG.zorluk||'normal'].ad} · yetimden tahta</small></span></button>
   <div class="g2izgara"><button class="g2btn kucuk" data-a="girisSek" data-k="kayit"><span class="g2ic">💾</span><b>Kayıtlar</b></button><button class="g2btn kucuk" data-a="girisSek" data-k="ayar"><span class="g2ic">⚙</span><b>Ayarlar</b></button><button class="g2btn kucuk" data-a="girisSek" data-k="nasil"><span class="g2ic">📖</span><b>Nasıl oynanır</b></button><button class="g2btn kucuk" data-a="girisSek" data-k="hakkinda"><span class="g2ic">✦</span><b>Hakkında</b></button></div>`;}
  else{
   const bas={kayit:'💾 Kayıtlar',ayar:'⚙ Ayarlar',nasil:'📖 Nasıl oynanır',hakkinda:'✦ Hakkında'}[sk]||'';
   const govde=sk==='kayit'?kayitlarHTML(false):sk==='ayar'?ayarlarHTML(false):nasilIcerik(sk);
   ic=`<div class="g2panel"><div class="g2pb"><button class="g2geri" data-a="girisSek" data-k="ana">‹ Ana menü</button><h3>${bas}</h3></div><div class="g2pi">${govde}</div></div>`;}
  return `<div class="giris g2 ${sk==='ana'?(kayO?'dv':''):'ic'}"><div class="g2hero">${girisSvg()}<div class="g2isik"></div><div class="g2kor">${kor}</div>${ust}
   <div class="g2baslik">${sk==='ana'?tugra:''}<h1>The Last Heir</h1><div class="g2alt">⚜ Yetimden hükümdara ⚜</div><div class="g2yil">Anno Domini MDL · H. 957</div></div></div>
   <div class="g2menu">${ic}</div><div class="g2dip">${bulutDurumHTML()}<span>v72</span></div></div>`;};
 /* ---------- olaylar (yakalama aşaması) ---------- */
 const sesHaz=()=>{try{window.sesGuncelle&&window.sesGuncelle();}catch(e){}};
 if(document.body)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
  const dur=()=>{ev.stopImmediatePropagation();ev.preventDefault();};
  if(a==='ayarSek'){dur();UI.ayarSek=b.dataset.k;yenile();return;}
  if(a==='sesSet'){dur();CFG.ses=b.dataset.v==='1';cfgKaydet();if(!CFG.ses){try{window.muzikDur&&window.muzikDur();window.ambSet&&window.ambSet(null);}catch(e){}}else{try{window.muzikKur&&window.muzikKur();window.ambKur&&window.ambKur();}catch(e){}}yenile();return;}
  if(a==='sesHizli'){dur();CFG.ses=CFG.ses===false;cfgKaydet();if(CFG.ses===false){try{window.muzikDur&&window.muzikDur();}catch(e){}}else{try{window.muzikKur&&window.muzikKur();SFX.tik();}catch(e){}}yenile();return;}
  if(a==='sesDene'){dur();try{SFX[b.dataset.k]&&SFX[b.dataset.k]();}catch(e){}return;}
  if(a==='titSet'){dur();CFG.tit=b.dataset.v==='1';cfgKaydet();if(CFG.tit)titre(30);yenile();return;}
  if(a==='fxSet'){dur();CFG.fx=b.dataset.v;cfgKaydet();ayarla();yenile();return;}
  if(a==='konSet'){dur();CFG.kon=b.dataset.v==='1';cfgKaydet();ayarla();yenile();return;}
  if(a==='uyanSet'){dur();CFG.uyan=b.dataset.v==='1';cfgKaydet();uyan();yenile();return;}
  if(a==='bulutSet'){dur();CFG.bulut=b.dataset.v==='1';cfgKaydet();if(CFG.bulut&&S&&S.ekran==='oyun')bulutYaz(true);if(CFG.bulut)senkron(true);yenile();return;}
  if(a==='kayitAc'){dur();kayitMenuAc();return;}
  if(a==='slotSenk'){dur();if(!BULUT.hazir){toast('Bulut bu görünümde kullanılamıyor');return;}senkron(false);yenile();return;}
  if(a==='otoYukle'){dur();if(S&&S.ekran==='oyun'){try{localStorage.setItem(ONCEKI,JSON.stringify(S));}catch(e){}}const k=yukle();if(k){const j=JSON.parse(JSON.stringify(k));if(S&&S.ekran==='oyun')kayitYukleObj(j);else{const d=document.querySelector('[data-a="devam"]');S=k;if(!S.intikam){intikamKur();S.parsomen=true;}S.kisiler=S.kisiler||[];S.cocuklar=S.cocuklar||[];S.tarihDone=S.tarihDone||[];kisilerKur();UI.sekme='harita';$('#ov').hidden=true;render();zamanla();}}return;}
  if(a==='slotKaydet'){dur();const i=+b.dataset.i,var_=yuvaOku(i);if(var_&&UI.slotOnay!==i){UI.slotOnay=i;yenile();setTimeout(()=>{if(UI.slotOnay===i){UI.slotOnay=null;yenile();}},3500);return;}UI.slotOnay=null;kaydet();yuvaYaz(i).then(ok=>{toast(ok?'💾 Yuva '+i+' kaydedildi':'Kaydedilemedi (depolama dolu olabilir)');try{SFX.coin();}catch(e){}yenile();});return;}
  if(a==='slotYukle'){dur();const i=+b.dataset.i;yuvaAc(i).then(ok=>{if(!ok)toast('Yuva okunamadı');});return;}
  if(a==='slotSil'){dur();const i=+b.dataset.i;if(UI.slotSilOnay!==i){UI.slotSilOnay=i;yenile();setTimeout(()=>{if(UI.slotSilOnay===i){UI.slotSilOnay=null;yenile();}},3500);return;}UI.slotSilOnay=null;yuvaSil(i).then(()=>{toast('Yuva silindi');yenile();});return;}
  if(a==='slotKod'){dur();const i=+b.dataset.i,r=yuvaOku(i);if(!r)return;yuvaIcerik(r).then(k=>{const kod='TG1:'+btoa(unescape(encodeURIComponent(JSON.stringify(k))));const h=`<label>Yuva ${i} kodu (${Math.round(kod.length/1024)} KB)</label><textarea id="kayitKod" readonly style="width:100%;height:160px;font-size:11px">${kod}</textarea><button class="go" data-a="kayitKopyala">📋 Kopyala</button><p class="note">Başka cihazda Kayıtlar › Kod yükle ile devam edersin.</p>`;if($('#ov')&&!$('#ov').hidden||S.ekran==='oyun'){$('#ovt').textContent='Kayıt kodu';$('#ovc').innerHTML=h;$('#ov').hidden=false;}else{$('#ovt').textContent='Kayıt kodu';$('#ovc').innerHTML=h;$('#ov').hidden=false;}});return;}
  if(a==='slotGeri'){dur();let r=null;try{r=JSON.parse(localStorage.getItem(ONCEKI));}catch(e){}if(r&&r.ekran==='oyun'){kayitYukleObj(r);try{localStorage.removeItem(ONCEKI);}catch(e){}}return;}
  if(a==='girisKod2'){dur();UI.girisKod=!UI.girisKod;yenile();return;}
 },true);
 if(document.body)document.addEventListener('input',ev=>{const t=ev.target;if(!t||!t.matches||!t.matches('input[data-v]'))return;const k=t.dataset.v,v=Math.max(0,Math.min(1,(+t.value)/100));CFG[k]=v;t.style.setProperty('--p',t.value+'%');const l=document.getElementById('vl_'+k);if(l)l.textContent=t.value+'%';sesHaz();clearTimeout(window.__vt);window.__vt=setTimeout(cfgKaydet,250);});
 if(document.body)document.addEventListener('change',ev=>{const t=ev.target;if(!t||!t.matches||!t.matches('input[data-v]'))return;cfgKaydet();sesHaz();try{const k=t.dataset.v;if(k==='vSfx'||k==='vMas')SFX.kilic&&SFX.tok();else if(k==='vAmb'||k==='vMuz')SFX.tik();}catch(e){}});
 /* oyun menüsüne Kayıtlar düğmesi */
 const _mn=menuAc;menuAc=function(){_mn.apply(this,arguments);try{const c=$('#ovc');if(c&&S&&S.ekran==='oyun'&&!c.querySelector('[data-a="kayitAc"][data-top]')){c.innerHTML=c.innerHTML.replace('<label>Oyun</label>','<label>Oyun</label><button class="go" data-top="1" data-a="kayitAc">💾 Kayıtlar · otomatik + 5 yuva</button>');}}catch(e){}};
 ayarla();setTimeout(uyan,500);
 /* CSS */
 const css=`
.giris.g2{min-height:100vh;display:flex;flex-direction:column;background:linear-gradient(#120a10,#0a0608);position:relative}
.g2hero{position:relative;height:56vh;min-height:360px;overflow:hidden;border-bottom:1px solid rgba(217,164,65,.6)}
.giris.ic .g2hero{height:168px;min-height:168px}
.giris.dv .g2hero{height:40vh;min-height:300px}.giris.dv .g2tug{width:66px;height:66px}
.g2hero .girissvg{position:absolute;inset:0;width:100%;height:100%}
.g2hero::after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(10,6,8,.92));pointer-events:none}
.g2isik{position:absolute;left:50%;top:38%;width:280px;height:280px;margin:-140px;background:radial-gradient(circle,rgba(255,214,140,.35),transparent 65%);animation:g2n 6s ease-in-out infinite;pointer-events:none}
@keyframes g2n{50%{opacity:.55;transform:scale(1.08)}}
.g2kor{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.g2kor i{position:absolute;bottom:-10px;width:3px;height:3px;border-radius:50%;background:#ffc46b;box-shadow:0 0 6px 2px rgba(255,170,70,.7);opacity:0;transform:scale(var(--s));animation:g2k var(--d) linear infinite}
@keyframes g2k{0%{opacity:0;transform:translate(0,0) scale(var(--s))}10%{opacity:.9}100%{opacity:0;transform:translate(var(--w),-48vh) scale(var(--s))}}
.g2ust{position:absolute;right:10px;top:10px;display:flex;gap:8px;z-index:3}
.g2ik{width:40px;height:40px;border-radius:50%;border:1px solid rgba(217,164,65,.7);background:rgba(20,10,8,.65);color:#f2dca4;font-size:18px;backdrop-filter:blur(3px)}
.g2baslik{position:absolute;left:0;right:0;bottom:16px;text-align:center;z-index:2}
.giris.ic .g2baslik{bottom:10px}
.g2tug{width:86px;height:86px;display:block;margin:0 auto 6px;filter:drop-shadow(0 6px 12px rgba(0,0,0,.7));animation:g2t 5s ease-in-out infinite}
@keyframes g2t{50%{transform:translateY(-3px)}}
.g2baslik h1{font-family:Cinzel,'Palatino Linotype',Georgia,serif;font-size:36px;letter-spacing:1.5px;margin:0;background:linear-gradient(100deg,#b8892a 0%,#fff0b0 38%,#d9a441 52%,#fff0b0 66%,#b8892a 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:g2s 5s linear infinite;filter:drop-shadow(0 3px 8px rgba(0,0,0,.9))}
.giris.ic .g2baslik h1{font-size:27px}
@keyframes g2s{to{background-position:-220% 0}}
.g2alt{color:#e8c25a;letter-spacing:3px;font-size:12px;margin-top:2px}.g2yil{color:#cdbb98;font-size:11px;letter-spacing:2px;opacity:.85;margin-top:2px}
.giris.ic .g2alt,.giris.ic .g2yil{display:none}
.g2menu{padding:14px 14px 8px;display:flex;flex-direction:column;gap:10px}
.g2btn{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px;border-radius:14px;border:1px solid #b88a3a;background:linear-gradient(#3a2418,#1f130c);color:#f6e8c8;font:inherit;box-shadow:0 4px 12px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,230,160,.18);position:relative;overflow:hidden;animation:g2i .5s ease both}
.g2btn::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,rgba(255,240,200,.14) 50%,transparent 60%);background-size:250% 100%;background-position:130% 0;animation:g2p 5s ease-in-out infinite}
@keyframes g2p{0%,55%{background-position:130% 0}100%{background-position:-60% 0}}
@keyframes g2i{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.g2menu>.g2btn:nth-child(2){animation-delay:.08s}.g2izgara{animation:g2i .5s ease both .16s}
.g2m{display:flex;flex-direction:column;gap:1px;min-width:0}.g2m b{font-family:Cinzel,Georgia,serif;font-size:17px;color:#f6e3b0;letter-spacing:.5px}.g2m em{font-style:normal;font-size:14px}.g2m small{opacity:.75;font-size:12px}
.g2ic{width:40px;height:40px;flex:0 0 40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;background:radial-gradient(#5a3a22,#25150c);border:1px solid #d9a441}
.g2btn.devam{background:linear-gradient(#6a2230,#34101a);border-color:#e8c25a;padding:10px 12px}
.g2por{width:56px;height:66px;flex:0 0 56px;border-radius:9px;overflow:hidden;border:2px solid #e8c25a;box-shadow:0 3px 8px rgba(0,0,0,.5)}.g2por svg{width:100%;height:100%;display:block;border:0!important;box-shadow:none!important;border-radius:0!important}
.g2btn.yeni.bas,.g2btn.yeni{}
.g2btn.yeni.bas{background:linear-gradient(#f0cd6a,#c99a34);color:#2a1a08;border-color:#fff0b0}.g2btn.yeni.bas .g2m b{color:#2a1a08}.g2btn.yeni.bas .g2ic{background:#2a1a08;color:#f0cd6a}
.g2izgara{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.g2btn.kucuk{flex-direction:column;align-items:center;text-align:center;gap:6px;padding:12px 6px}.g2btn.kucuk b{font-family:Cinzel,Georgia,serif;font-size:14px;color:#f2dca4}
.g2dip{margin-top:auto;padding:10px 14px 16px;display:flex;justify-content:space-between;color:#8a7a60;font-size:11.5px;gap:10px}
.g2panel{border:1px solid #b88a3a;border-radius:14px;background:linear-gradient(#26180f,#150d08);box-shadow:0 4px 16px rgba(0,0,0,.5);overflow:hidden}
.g2pb{display:flex;align-items:center;gap:10px;padding:10px 12px;background:linear-gradient(#7a1a24,#4a0e16);border-bottom:1px solid #d9a441}
.g2pb h3{margin:0;font-family:Cinzel,Georgia,serif;font-size:15px;color:#f6e3b0;letter-spacing:1px;font-weight:600;background:none;border:0;padding:0;box-shadow:none}.g2pb h3::before,.g2pb h3::after{display:none}
.g2geri{background:rgba(0,0,0,.35);color:#f2dca4;border:1px solid rgba(217,164,65,.6);border-radius:20px;padding:5px 12px;font:inherit;font-size:13px}
.g2pi{padding:12px}
.ayartab{display:flex;gap:6px;margin-bottom:12px}.ayartab button{flex:1;padding:9px 4px;border-radius:10px;border:1px solid rgba(217,164,65,.45);background:rgba(0,0,0,.25);color:#e8d8b8;font:inherit;font-size:14px}.ayartab button.on{background:linear-gradient(#f0cd6a,#c99a34);color:#2a1a08;border-color:#fff0b0;font-weight:600}
.vgrp{display:flex;flex-direction:column;gap:12px;margin:14px 0 8px;transition:opacity .2s}.vgrp.sol{opacity:.4;pointer-events:none}
.vrow label{display:flex;justify-content:space-between;margin:0 0 6px;font-size:14px}.vrow label b{color:#e8c25a;font-weight:600;font-variant-numeric:tabular-nums}
.vrow input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:30px;background:transparent;margin:0;touch-action:pan-y}
.vrow input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:6px;border:1px solid #6a4a1e;background:linear-gradient(90deg,#e2bc5a var(--p),#1a100a var(--p))}
.vrow input[type=range]::-moz-range-track{height:8px;border-radius:6px;border:1px solid #6a4a1e;background:linear-gradient(90deg,#e2bc5a var(--p),#1a100a var(--p))}
.vrow input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-10px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff0b0,#d9a441 60%,#7a5414);border:1px solid #3a2410;box-shadow:0 2px 6px rgba(0,0,0,.6)}
.vrow input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#d9a441;border:1px solid #3a2410}
.deneme{display:grid;grid-template-columns:1fr 1fr;gap:6px}.deneme .alt{margin:0!important}
.kp h4{margin:14px 0 8px;font-family:Cinzel,Georgia,serif;color:#e8c25a;font-size:14px;letter-spacing:.5px}
.kbul{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;color:#cdbb98}
.kslot{display:grid;grid-template-columns:62px 1fr;grid-template-areas:'p b' 'e e';gap:6px 10px;padding:10px;margin-bottom:8px;border-radius:12px;border:1px solid rgba(217,164,65,.55);background:linear-gradient(#32200f,#1c110a)}
.kslot.oto{border-color:#e8c25a;background:linear-gradient(#3a1a22,#1e0d12)}.kslot.bos{opacity:.8;border-style:dashed}
.kpor{grid-area:p;width:62px;height:72px;border-radius:9px;overflow:hidden;border:2px solid #d9a441;background:#120a06;display:flex;align-items:center;justify-content:center}.kpor svg{width:100%;height:100%;display:block;border:0!important;box-shadow:none!important;border-radius:0!important}.kbos{font-size:28px;color:#6a4a1e}
.kbilgi{grid-area:b;min-width:0;font-size:13.5px;line-height:1.35}.kad{font-family:Cinzel,Georgia,serif;font-size:15px;color:#f6e3b0}.kad small{margin-left:6px;opacity:.7;font-family:inherit}
.kst{color:#e8dcc0}.kz{color:#a89878;font-size:12px}.kb{color:#7fd29a}.kc{color:#e8a86a}
.keylem{grid-area:e;display:flex;gap:6px;flex-wrap:wrap}
.kb2{padding:8px 12px;border-radius:10px;border:1px solid rgba(217,164,65,.55);background:rgba(0,0,0,.3);color:#f2dca4;font:inherit;font-size:13.5px;flex:1 1 auto}
.kb2.ana{background:linear-gradient(#f0cd6a,#c99a34);color:#2a1a08;border-color:#fff0b0;font-weight:600}.kb2.uyari{background:#8a1e24;border-color:#ff8a7a;color:#fff}.kb2.kucuk{flex:0 0 auto;padding:8px 11px}.kb2.yedek{width:100%;margin-bottom:6px}
.kkod{display:flex;gap:6px}.kkod .kb2{flex:1}
html[data-fx="d"] body::before{display:none}
html[data-fx="d"] *{box-shadow:none!important;text-shadow:none!important;backdrop-filter:none!important;filter:none!important}
html[data-fx="d"] .g2kor,html[data-fx="d"] .g2isik{display:none}
html[data-fx="o"] .g2kor{display:none}
html[data-kon="1"]{--muted:#e8dcc0;--line:#c9a24a}html[data-kon="1"] body{font-weight:500}html[data-kon="1"] .note,html[data-kon="1"] small{opacity:1!important}
`;
 try{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}catch(e){}
})();

