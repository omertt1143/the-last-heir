/* ================= ADIM 228: YENİ OYUNCU İÇİN BÜYÜK SADELEŞTİRME =================
   Kullanıcı: "Arkadaşım girdi, hiçbir şey anlamadı, çıktı." Yeni başlayana yük olan her şey sadeleşti:
   1) Hızlı karakter: Yeni hayat → medeniyet → aile/yol → OYUN. Ad, görünüm, çocukluk, hikâye ve özet kendiliğinden
      seçilir. İsteyen köken ekranındaki "✏ Ad, görünüm ve çocukluğu kendim seçeyim" ile eski ayrıntılı yola döner.
   2) Görevlerde tek rehber: yol görevi varken "İlk hedef" ve "Rehber" tekrarları gizli; uzun vadeli rüya hedefi
      Tanınan olunca görünür.
   3) Binalara ilk girişte otomatik "Nasıl oynanır" kartı yok (❔ düğmesi sağ altta, istenince açar).
   4) Şehir ekranı: "Burada kimler var" sırası kalktı; refah/sadakat/güvenlik tek ince satır; küçük düğmeler
      tek sıra simge (🗺 Harita ilk sırada).
   5) Ordu sekmesi: ordun ve yoldaşın yokken ordugâh görevleri ve devriye kutusu görünmez. */
(function(){
if(typeof window==='undefined'||window.__sd228)return;window.__sd228=1;
/* ---------- 2) tek rehber ---------- */
window.__sade228=function(L){const b=x=>String(x.b||'');const yol=L.some(x=>/^Yol\b/.test(b(x))),ilk=L.some(x=>/^İlk hedef/.test(b(x)));let n=0;try{n=nam();}catch(e){}
 return L.filter(x=>{const t=b(x);if(yol&&/^(İlk hedef|Rehber)/.test(t))return false;if(ilk&&/^Rehber/.test(t))return false;if(n<1&&/^Rüya/.test(t))return false;return true;});};
if(typeof document==='undefined'||!document.body)return;
/* ---------- 1) hızlı karakter ---------- */
const hizli=()=>!(S&&S.ayr228);
function bekleTikla(adim,sinir){let n=0;const f=()=>{n++;if(n>sinir||!S){perde(false);return;}const r=adim();if(r==='bitti'){perde(false);return;}setTimeout(f,r==='bekle'?140:60);};setTimeout(f,30);}
function perde(ac){let o=document.getElementById('sd228p');if(!ac){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='sd228p';o.innerHTML='<div><b>⚜</b><span>Çocukluğun geçiyor…</span></div>';document.body.appendChild(o);}}
const gor=sel=>[...document.querySelectorAll(sel)].filter(e=>e.offsetParent!==null&&!e.disabled);
window.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a],[data-sd228]');if(!b||!S)return;
 if(b.dataset.sd228==='ayr'){ev.preventDefault();ev.stopPropagation();S.ayr228=true;S.ekran='kimlik';render();try{window.scrollTo(0,0);}catch(e){}return;}
 const a=b.dataset.a;
 if(a==='yeni'||a==='yeniOyun'){S.ayr228=false;return;}
 if(a==='medIleri'&&hizli()){/* asıl işleyici kimlik ekranını açar; biz adı seçip köken ekranına geçeriz */
  setTimeout(()=>{if(!S||S.ekran!=='kimlik'||!hizli())return;if(!S.ad){const r=gor('[data-a="rastAd"]')[0];if(r)r.click();}const i=document.getElementById('ad');if(i&&!i.value&&S.ad){i.value=S.ad;}
   const k=gor('[data-a="kimlikIleri"]')[0];if(k)k.click();},40);return;}
 if(a==='kokenIleri'&&hizli()){perde(true);
  bekleTikla(()=>{const e=S.ekran;if(e==='oyun')return 'bitti';
   if(e==='cocuk'){const L=gor('[data-a="ksecim"]');if(!L.length)return 'bekle';L[Math.floor(Math.random()*L.length)].click();return 'bekle';}
   if(e==='hikaye'){const L=gor('[data-a="yer"]');const h=L.find(x=>/Kervansaray|han/i.test(x.textContent))||L[0];if(!h)return 'bekle';h.click();return 'bekle';}
   if(e==='ozet'){const s=gor('[data-a="basla"]')[0];if(!s)return 'bekle';s.click();return 'bekle';}
   return 'bekle';},120);}
},true);
/* köken ekranına kısa kimlik satırı + ayrıntılı yol bağlantısı */
try{const _k=window.ekranKoken;if(typeof _k==='function'){window.ekranKoken=function(){let h=_k.apply(this,arguments);try{if(hizli()){const ad=S.ad||'—',civ=(S.civ&&S.civ.ad)||'',sh=S.dogum&&CITIES[S.dogum]?CITIES[S.dogum].ad:'';
 const satir=`<div class="sd228k"><span>👤 <b>${esc(ad)}</b> · ${esc(civ)}${sh?' · '+esc(sh):''}</span><button data-sd228="ayr">✏ Ad, görünüm ve çocukluğu kendim seçeyim</button></div>`;
 h=h.replace(/(<button[^>]*data-a="kokenIleri")/,satir+'$1');
 h=h.replace(/İleri → çocukluğun/,'⚔ Oyuna başla');}}catch(e){}return h;};}}catch(e){}
/* ---------- 4-5) şehir ve ordu ---------- */
const css=document.createElement('style');css.textContent=`

.sd228a{grid-column:1/-1;padding:8px 10px;border-radius:10px;border:1px dashed rgba(224,179,84,.45);font-size:12.5px;opacity:.85;line-height:1.35}
#sd228p{position:fixed;inset:0;z-index:99990;background:#0b0806;display:flex;align-items:center;justify-content:center;color:#e8c25a;font-size:16px}
#sd228p div{display:flex;flex-direction:column;align-items:center;gap:10px}#sd228p b{font-size:44px;animation:sd228d 1.2s ease-in-out infinite}@keyframes sd228d{50%{opacity:.35;transform:scale(.9)}}
.sd228k{display:flex;flex-direction:column;gap:6px;margin:4px 0 10px;padding:8px 10px;border-radius:11px;border:1px solid rgba(224,179,84,.4);background:rgba(255,255,255,.04);font-size:14px}
.sd228k button{background:none;border:none;color:#e8c25a;font:inherit;font-size:13px;text-decoration:underline;text-align:left;padding:2px 0}
body.sd228 #app .ks-kim .ks-kis{display:none!important}
body.sd228 #app .ks-kim>p{margin:2px 0!important;font-size:12px;justify-content:flex-end!important}body.sd228 #app .ks-kim>p>span{display:none!important}
body.sd228 #app .sh-serit{margin:2px 0 4px!important;padding:3px 6px!important;font-size:11px!important;min-height:0!important}
body.sd228 #app .sh-serit *{font-size:11px!important}
body.sd228 #app .sh200k{display:grid!important;grid-template-columns:repeat(7,1fr)!important;gap:4px!important}
body.sd228 #app .sh200k button{flex-direction:column!important;justify-content:center!important;gap:1px!important;min-height:46px!important;padding:3px 1px!important;text-align:center!important}
body.sd228 #app .sh200k i{font-size:17px!important}body.sd228 #app .sh200k span{font-size:9.5px!important;font-weight:700;max-width:100%}
body.sd228 #app .sh200k [data-a="dunyayaCik"]{order:-1;border-color:#e8c25a!important;background:linear-gradient(160deg,#5a3c14,#2a1a08)!important}
body.sd228 #app .sh200:has(+.sh200k) .sh200b{height:clamp(86px,15vh,130px)!important}body.sd228 #app .sh200:has(+.sh200k) .sh200b b{font-size:16px!important}body.sd228 #app .sh200:has(+.sh200k) .sh200b small{font-size:11px!important}
body.sd228.sh200on #app .win:has(.sh200k)>svg.sh200sv{height:clamp(130px,24vh,200px)!important}
body.sd228bos #app .o173h,body.sd228bos #app .o173r,body.sd228yol #app .w207d{display:none!important}`;document.head.appendChild(css);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{const B=document.body;B.classList.add('sd228');
 let bos=false,yol=false;try{bos=orduSay()===0&&!(S.yoldas||[]).length;yol=!(S.yoldas||[]).length;}catch(e){}B.classList.toggle('sd228bos',bos);B.classList.toggle('sd228yol',yol);
 if(yol){document.querySelectorAll('#app button').forEach(b=>{if(/Yoldaşı devriyeye gönder/.test(b.textContent||''))b.classList.add('w207d');});}
 try{const A=[...document.querySelectorAll('#app [data-a="atolyeAc"]')];if(A.length&&S.para<ATOLYE_BEDEL*.5&&!document.querySelector('#app .sd228a')){A.forEach(b=>b.style.display='none');const p=A[0].parentNode;if(p)p.insertAdjacentHTML('beforeend',`<div class="sd228a">🔒 ${A.length} çeşit atölye açılabilir · her biri ${fmt(ATOLYE_BEDEL)} akçe (sende ${fmt(S.para)}). Önce gündelik çalış, ticaretle sermaye biriktir.</div>`);}}catch(e){}
 const k=document.querySelector('#app .sh200k');if(k&&k.children.length>7){k.style.gridTemplateColumns='repeat('+Math.min(8,k.children.length)+',1fr)';}
}catch(e){}return x;};
})();
