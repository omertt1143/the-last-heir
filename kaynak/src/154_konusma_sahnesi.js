/* ================= ADIM 159u: KONUŞMA SAHNESİ — bir konuşma sonucu artık köşede yazı olarak değil, tam ekran sohbet olarak gelir ================= */
(function(){
const LORD_T=['k154','h152','b155','y152','sf143','vs143'];
const ARKA={lord:'divan',banka:'divan',m_hamam:'hamam',han:'meyhane',arka:'meyhane',tuccar:'liman',pazar:'pazar',demirci:'demirhane',arena:'arena',kapi:'kapi',mulk:'koy',atolye:'pazar',m_ibadet:'cami'};
function arka(){if(S.mod==='dunya'||S.aktif)return 'cadir';return ARKA[S.panel]||'eglence';}
function ayir(m){/* "Kişi «konu» konusunu açtı: “söz”" → anlatım + söz */
 m=String(m).replace(/"([^"]{4,})"/g,'“$1”');
 const i=m.indexOf('“');if(i<0){const k=m.match(/^(.{2,80}?(?:anlattı|dedi|sordu|fısıldadı|söyledi|konuşuyor|anlatıyor|söylüyordu|anlatıyordu|diyordu)):\s*(.+)$/);if(k)return {anlat:k[1],soz:k[2]};return {anlat:'',soz:m};}const j=m.lastIndexOf('”');const soz=m.slice(i+1,j>i?j:undefined).trim();let anlat=(m.slice(0,i)+(j>i?m.slice(j+1):'')).replace(/[:\s]+$/,'').trim();return {anlat,soz};}
function konusan(t,anlat){const c=S.sehir;let RA='';try{const R=window.__t152&&window.__t152.rulerOf(c);RA=R?R.ad:CITY_EK[c].lord;}catch(e){}
 if(S.panel==='lord'||LORD_T.includes(t)||(RA&&(anlat||'').indexOf(RA)>=0)){let ad='',kim='';try{const R=window.__t152&&window.__t152.rulerOf(c);ad=R?R.ad:CITY_EK[c].lord;kim=R?(R.unvan||CITY_EK[c].unvan||''):CITY_EK[c].unvan;}catch(e){}return {ad,kim,por:o=>portre(Object.assign({tip:'lord',kul:SEHIR_KULTUR(c),seed:c+'lord'},o))};}
 if(S.panel==='han')return {ad:'Hancı',kim:CITIES[c].ad+' hanı',por:o=>portre(Object.assign({tip:'hanci',kul:SEHIR_KULTUR(c),seed:c+'hanci'},o))};
 const m=(anlat||'').replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü]+/,'').match(/^([A-ZÇĞİÖŞÜ][^«:,.]{1,34}?)(?: «| seni| sana| sordu| anlattı| dedi| fısıldadı| konusunu| söyl| \d|[:;,]|$)/);const ad=m?m[1].trim():'Muhatabın';
 const tip=S.panel==='tuccar'||/tüccar/i.test(ad)?'tuccar':S.panel==='arka'?'haydut':'delikanli';return {ad,kim:'',por:o=>portre(Object.assign({tip,kul:SEHIR_KULTUR(c),seed:'ks'+ad},o))};}
function kart(){const K=S.konusma;if(!K)return '';const k=K.ad?{ad:K.ad,kim:K.kim||'',por:o=>portre(Object.assign({},K.p||{tip:'delikanli',seed:K.ad},o))}:konusan(K.t,K.anlat);let por='';try{por=k.por({ruh:'notr',konusuyor:true,uid:'ks'});}catch(e){}
 const chg=(K.chg||[]).map(([t,iyi])=>`<span class="kschg ${iyi?'iyi':'kotu'}">${esc(String(t))}</span>`).join('');
 return `<div class="duelfs iknafs sohbetfs ksfs">${fsArka(arka())}<div class="dust"><div class="dad2">💬 ${esc(k.ad)}</div>${k.kim?`<span class="iktur">${esc(k.kim)}</span>`:''}</div><div class="sfic">${K.anlat?`<p class="sfinfo">${esc(K.anlat)}</p>`:''}${diyalogHTML(por,k.ad,k.kim,'“'+esc(K.soz)+'”','o')}${chg?`<div class="kschgs">${chg}</div>`:''}<button class="go" data-a="krl" data-t="ks159" data-k="tamam">Devam</button></div></div>`;}
window.__ks159={kart};
const _eo=ekranOyun;ekranOyun=function(){const h=_eo.apply(this,arguments);try{if(S.konusma&&!S.savas&&!S.duello)return h+kart();}catch(e){if(window.console)console.error('ks159',e);}return h;};
const _kt=krlTik;krlTik=function(a,b){
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='ks159'){S.konusma=null;kaydet();render();return true;}
 return _kt.apply(this,arguments);};
/* tüm eylemler: sonuç bir konuşmaysa (tırnaklı söz ya da "X anlattı: …") tam ekran konuşma sahnesine çevir */
const KON_RE=/(?:anlattı|dedi|sordu|fısıldadı|söyledi|konuşuyor|anlatıyor|söylüyordu|anlatıyordu|diyordu):\s|[.!]\s*"[^"]{8,}"\s*$|[:,]\s*"[^"]{8,}"|"[^"]{8,}"\s*(?:dedi|diye)/;
const _r=render;render=function(){try{const s=S&&S.son;if(s&&!s._ks&&S.ekran==='oyun'&&typeof s.metin==='string'&&!S.konusma&&!S.savas&&!S.duello&&!S.huzur&&!S.tanis&&!S.sohbet&&!S.hanciKonus&&!S.dugun&&!S.hikayeKart&&!S.parsomen&&!S.ruya&&(/“[^”]{8,}/.test(s.metin)||KON_RE.test(s.metin))){s._ks=1;const p=ayir(s.metin);if(p.soz.length>15&&p.anlat.length<140){S.konusma={t:S.panel||'',anlat:p.anlat,soz:p.soz,chg:s.chg||[]};S.son=null;}}}catch(e){if(window.console)console.error('ks159 r',e);}return _r.apply(this,arguments);};
try{const st=document.createElement('style');st.textContent='.ksfs{z-index:120}.ksfs .sfic{justify-content:center}.kschgs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.kschg{padding:4px 10px;border-radius:999px;background:rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.15);font-size:12.5px}.kschg.iyi{color:#8fe0a0;border-color:#4a8a5a}.kschg.kotu{color:#f09080;border-color:#8a4a3a}.ksfs .balon p{font-size:15px;line-height:1.45}';document.head.appendChild(st);}catch(e){}
})();
