/* ===== ADIM 156: zorunlu harita, düello aldatmacası, bahis dengesi, devlet adı/sancak, devlet yıkımı ===== */
(function(){
const uiG=()=>(typeof UI!=='undefined'?UI:(window.UI=window.UI||{}));
/* zorluk ayarları (156) */
Object.assign(ZORLUK.kolay,{ds:0.9,dh:0.9,fk:0,bah:[1.5,1.8,2.2],kb:3,gel:1.1,hz0:50});
Object.assign(ZORLUK.normal,{ds:0.75,dh:1.1,fk:0.15,bah:[1.3,1.5,1.8],kb:2,gel:1,hz0:40});
Object.assign(ZORLUK.zor,{ds:0.66,dh:1.25,fk:0.25,bah:[1.2,1.35,1.6],kb:1.7,gel:0.85,hz0:32});
Object.assign(ZORLUK.efsane,{ds:0.58,dh:1.4,fk:0.35,bah:[1.15,1.25,1.45],kb:1.5,gel:0.7,hz0:25});
const _gl156=mulkGelir;mulkGelir=function(c){return Math.round(_gl156.apply(this,arguments)*(Z().gel||1));};
const _fz156=fethet;fethet=function(c){const r=_fz156.apply(this,arguments);try{const M=S.mulk&&S.mulk[c];if(M)M.huzur=Math.max(0,Math.min(100,M.huzur+((Z().hz0||40)-40)));}catch(e){}return r;};
const bahUyg=()=>{const b=Z().bah;if(b)for(let i=0;i<3;i++)BAHIS_ORAN[i]=b[i];};
/* ---- 1) harita zorunlu: harita kartı kapanınca dünya haritası kendiliğinden açılır ---- */
const _r156=render;render=function(){
 try{bahUyg();const Z=S&&S.zincir;
  if(S&&S.ekran==='oyun'&&!S.hikayeKart){
   if(Z&&Z.t&&Z.t.harita!=null&&!S.hrt156&&S.mod==='sehir'&&!S.aktif&&!S.duello){S.hrt156=1;S.mod='dunya';S.panel=null;S.son=null;try{kaydet();}catch(e){}try{toast('🗺 Yolculuk başlıyor: haritayı aç, bir şehir seç.');}catch(e){}}
   else if(S.kuyruk156&&S.kuyruk156.length&&!S.aktif&&!S.duello){S.hikayeKart=S.kuyruk156.shift();}}
 }catch(e){if(window.console)console.error('z156',e);}
 return _r156.apply(this,arguments);};
/* ---- 2) düello: aldatmaca + kısa süre ---- */
let FK156=null;const OGR=['ogretici','ogrreis'];
const _db156=duelloBaslat;duelloBaslat=function(o){const r=_db156.apply(this,arguments);
 try{const d=S.duello;if(d&&!OGR.includes(d.tip)&&!d.z156){d.z156=1;d.sure=Math.max(1.3,Math.round(d.sure*(Z().ds||0.75)*10)/10);if(typeof d.hasar==='number')d.hasar=Math.round(d.hasar*(Z().dh||1.1));duelloSaat();}}catch(e){}
 return r;};
const _dt156=duelloTur;duelloTur=function(){clearTimeout(FK156);const r=_dt156.apply(this,arguments);
 try{const d=S.duello;if(!d||d.bitti||d.faz!=='sec'||OGR.includes(d.tip))return r;d.fake156=0;
  const H=HAMLE2[d.hamle];if(!H||H.k!=='sal'||d.karsi)return r;
  const fk=Z().fk||0,p=Math.min(fk+0.2,fk+d.tur*0.012);
  if(fk>0&&Math.random()<p){const L=['sol','sag','ust'].filter(x=>x!==d.hamle),to=L[Math.floor(Math.random()*L.length)],t=d.tur;
   FK156=setTimeout(()=>{const x=S&&S.duello;if(!x||x.bitti||x.tur!==t||x.faz!=='sec')return;x.hamle=to;x.fake156=1;render();},Math.round(d.sure*1000*0.42));}}catch(e){}
 return r;};
const _dh156=duelloHTML;duelloHTML=function(){let h=_dh156.apply(this,arguments);try{const d=S.duello;if(d&&d.fake156&&d.faz==='sec')h=h.replace('<div class="dmesaj tel sal">','<div class="dmesaj tel sal">🎭 ALDATTI! ');}catch(e){}return h;};
/* ---- 3) bahis ---- */
/* (oranlar ana dosyada düşürüldü) */
/* ---- 4) devlet adı + sancak ---- */
const SR=['#b3261e','#1f5fa8','#2e7d32','#6a1b9a','#e0a800','#2b2b2b','#00838f','#e65100'],SA=['☾','★','🦅','🐺','⚔','🦁','🌹','🐉'];
const snc=()=>S.dvSancak||(S.dvSancak={r:0,a:0});
const sancakSVG=()=>{const s=snc();return `<svg viewBox="0 0 70 46" width="105" height="69" style="display:block;margin:4px auto"><rect x="2" y="2" width="66" height="42" rx="3" fill="${SR[s.r]}" stroke="#f2c75c" stroke-width="2"/><text x="35" y="32" text-anchor="middle" font-size="24" fill="#fff">${SA[s.a]}</text></svg>`;};
const temiz=t=>String(t||'').replace(/[<>&"]/g,'').replace(/\s+/g,' ').trim().slice(0,24);
document.addEventListener('input',ev=>{const t=ev.target;if(t&&t.id==='dvAd')uiG().dvAd=t.value;});
const mirasEtiket=()=>{const m=(S.devlet&&S.devlet.miras)||[];return m.length?`<p class="note">✦ ${m.map(k=>KUL_AD[k]).join(' ve ')} mirasçısı</p>`:'';};
const editor=()=>{const U=uiG(),kur=!S.devlet,val=U.dvAd!=null?U.dvAd:(S.devlet?S.devlet.ad:'');
 const oner=kur?`<div class="chips">${DEVLET_AD.slice(0,3).map((f,i)=>`<button class="chip" data-a="krl" data-t="n156" data-k="oner" data-i="${i}">💡 ${esc(f(S))}</button>`).join('')}</div>`:'';
 return `<div class="sec"><h4>🏳 ${kur?'Devletini ilan et':'Devlet adı ve sancak'}</h4>${sancakSVG()}<input type="text" id="dvAd" maxlength="24" placeholder="Devletin adı (örn. Karadeniz Hanlığı)" value="${esc(val)}" autocomplete="off">${oner}<div class="chips">${SR.map((c,i)=>`<button class="chip ${snc().r===i?'on':''}" data-a="krl" data-t="n156" data-k="renk" data-i="${i}" style="min-width:34px"><span style="display:inline-block;width:16px;height:16px;border-radius:4px;background:${c}"></span></button>`).join('')}</div><div class="chips">${SA.map((c,i)=>`<button class="chip ${snc().a===i?'on':''}" data-a="krl" data-t="n156" data-k="amb" data-i="${i}" style="min-width:34px">${c}</button>`).join('')}</div><div class="chips"><button class="chip" data-a="krl" data-t="n156" data-k="${kur?'kur':'ad'}">${kur?'🏳 Bu adla devleti kur':'✔ Adı ve sancağı kaydet'}</button></div></div>`;};
const _dv156=devletHTML;devletHTML=function(){let h=_dv156.apply(this,arguments);
 try{if(!h)return h;const L=mulkler();
  if(!S.devlet&&L.length>=3){h=h.replace(/<div class="chips"><button class="chip" data-a="devletKur"[\s\S]*?<\/div>/,'')+editor();}
  else if(S.devlet){h+=mirasEtiket()+editor();}}catch(e){}
 return h;};
const _kt156=krlTik;krlTik=function(a,b){
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='n156'){const k=b.dataset.k,i=+b.dataset.i,U=uiG();
  if(k==='renk')snc().r=i;else if(k==='amb')snc().a=i;
  else if(k==='oner'){U.dvAd=DEVLET_AD[i](S);}
  else if(k==='kur'||k==='ad'){const ad=temiz(U.dvAd!=null?U.dvAd:(S.devlet&&S.devlet.ad));
   if(ad.length<3){toast('Devlet adı en az 3 harf olmalı.');return true;}
   if(k==='kur'){if(S.devlet||mulkler().length<3)return true;S.devlet={ad,gun:S.gun};const m=`🏳 ${S.ad}, “${ad}” adıyla devletini ilan etti!`;akisEkle(m,'oyuncu');gunlukYaz(m);itibarEkle(Math.round(200/namBolen()));try{hikayeKontrol();}catch(e){}S.son={metin:m,chg:[]};}
   else if(S.devlet){S.devlet.ad=ad;S.son={metin:`🏳 Devletin adı “${ad}” olarak kaydedildi; sancak yenilendi.`,chg:[]};}
   U.dvAd=null;kaydet();}
  render();return true;}
 return _kt156.apply(this,arguments);};
/* ---- 5) devlet yıkımı: bir devletin bütün şehirleri senin olunca devlet biter ---- */
const YK=['osm','ven','alm','mos','kir','saf'];
function yik(k){S.yikik156=S.yikik156||{};if(S.yikik156[k]!=null)return;S.yikik156[k]=S.gun;
 const ad=KUL_AD[k],yag=k==='osm'?4000:2000;S.para+=yag;try{itibarEkle(k==='osm'?400:200);}catch(e){}
 try{const X=diplo(k);X.d='baris';X.dinlen=S.gun+36500;X.haraci=0;}catch(e){}
 S.devlet=S.devlet||null;
 const miras=k==='osm';
 if(miras&&!S.devlet)S.devlet={ad:'Osmanlı Devleti',gun:S.gun};
 if(S.devlet){S.devlet.miras=(S.devlet.miras||[]).concat([k]);}
 const m=`☪ ${ad} devleti yıkıldı! Son şehri de senin; artık ${ad} adında bir hükümdar kalmadı.`;try{akisEkle(m,'oyuncu');gunlukYaz(m);}catch(e){}
 const kart={baslik:`${miras?'☪':'🏴'} ${ad} devleti yıkıldı`,satir:[`Son ${ad} sancağı da indi. Divan dağıldı, defterler senin kâtiplerinin eline geçti.`,S.devlet?`Bu topraklar artık senin devletin: “${S.devlet.ad}”. ${ad} mirasçısı olarak anılacaksın.`:`Topraklar boşta; adını ve sancağını sen koy.`,`Hazineden ${yag} akçe ele geçirdin. Devletin adını ve sancağını Saray › Devlet bölümünden değiştirebilirsin.`],dugme:'Hükmet'};
 (S.kuyruk156=S.kuyruk156||[]).push(kart);}
function yikimKontrol(){S.yikik156=S.yikik156||{};YK.forEach(k=>{if(S.yikik156[k]!=null)return;const nk=Object.keys(CITIES).filter(c=>sahipOf(c)===k).length,aldi=Object.keys(S.mulk||{}).some(c=>S.mulk[c].eski===k);if(nk===0&&aldi)yik(k);});}
const _ft156=fethet;fethet=function(c){const r=_ft156.apply(this,arguments);try{yikimKontrol();}catch(e){if(window.console)console.error('yik156',e);}return r;};
window.__z156={yikimKontrol,yik,sancakSVG,editor};
})();
