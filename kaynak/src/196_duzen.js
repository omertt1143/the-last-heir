/* ================= ADIM 196: DÜZEN — TEK TİP YAZI VE DÜĞME =================
   Kullanıcı isteği: "bi yazılar büyük bi küçük, butonlar bi oturuyor bi oturmuyor" bir daha olmasın.
   1) Yazı boyları derleyicide (src/derle.py) 7 basamaklı ölçeğe oturtulur: 11 · 13 · 15 · 17 · 19 · 22 · 28.
   2) Düğme yazısı hiçbir ekranda 13 px'in altına inmez; açıklama (small) 11 px. Sıkışık ekran modu da bunu küçültemez.
   3) Kare düğme ızgaraları (.tilegrid) düğme sayısına göre kendini dizer, satır hep dolu olur:
        1 düğme → tam genişlik · 2 ve 4 → ikili · 3, 5, 6+ → üçlü; son satırda artan düğmeler satırı paylaşır.
   4) Aynı satırdaki düğmeler aynı yüksekliktedir.
   test/bekci.py her ekranda bunları ölçer (taşan yazı, eşit olmayan satır, 11 px altı yazı). */
(function(){
if(typeof document==='undefined'||!document.head||window.__dz196)return;window.__dz196=1;
const st=document.createElement('style');st.id='dz196';st.textContent=`
body .chips.tilegrid{display:grid!important;grid-template-columns:repeat(6,1fr)!important;gap:7px!important;align-items:stretch!important}
body .chips.tilegrid>.chip{grid-column:span 2;min-width:0!important;margin:0!important;font-size:13px!important;line-height:1.2!important;height:auto!important}
body .chips.tilegrid>.chip.exit{grid-column:1/-1!important}
body .chips.tilegrid>.chip small{font-size:11px!important}
body .chips.tilegrid>.chip .ti{width:34px!important;height:34px!important;font-size:19px!important;flex:none!important}
body.panelkomp #app .win .chips.tilegrid .chip,body.sehirkomp .win .chips.tilegrid .chip,.harsheet .chips.tilegrid .chip{font-size:13px!important;min-height:58px!important}
body.panelkomp #app .win .chips.tilegrid .chip .ti,body.sehirkomp .tilegrid .chip .ti,.harsheet .chips.tilegrid .chip .ti{width:30px!important;height:30px!important;font-size:17px!important}
body .chip{font-size:max(13px,1em)}
html body .seg button,html body #app .win .seg button,html body #app .win .seg.wrap button,html body #app .win .seg.segtile button,html body.panelkomp #app .win .seg button,html body.sehirkomp #app .win .seg button{font-size:13px!important}
html body #app .win .chips.tilegrid>.chip,html body.panelkomp #app .win .chips.tilegrid>.chip,html body.sehirkomp #app .win .chips.tilegrid>.chip,html body .kbt .chip,html body #app .win .kbt .chip,html body.tekuzun #app .kmal .kbt .chip,html body #app .win .chips>.chip{font-size:13px!important}
html body .chip small,html body #app .win .chip small,html body .seg button small{font-size:11px!important}
/* sığmayan ekranda önce açıklamalar gizlenir, kareler kısalır (yazı boyu değişmez) */
html body.dzkisa #app .win .chips.tilegrid>.chip small:not(.fy){display:none!important}
html body.dzkisa #app .win .chips.tilegrid>.chip{min-height:50px!important;padding:6px 3px!important;gap:2px!important}
html body.dzkisa #app .win .chips.tilegrid>.chip .ti{width:28px!important;height:28px!important;font-size:16px!important}
/* sığmayan ekranda sahne resmi GİZLENMEZ: ince şerit olur (görsel kalsın) */
html body.teksahne #app .win .asahne,html body.teksahne.panelkomp #app .win .asahne,html body.teksahne #app .win .sfscene,html body.teksahne.panelkomp #app .win .sfscene{display:block!important;height:74px!important;min-height:0!important;max-height:74px!important;overflow:hidden!important;background-size:cover!important;background-position:center 45%!important;margin:2px 0 4px!important}
html body.teksahne #app .win .asahne>*,html body.teksahne #app .win .sfscene>*{height:100%!important;max-height:74px!important;object-fit:cover}
html body #app .win .asahne.m181{max-height:180px;overflow:hidden}
html body #app .win .asahne.m181>img.m181img{width:100%;height:100%;object-fit:cover;display:block}
html body.dzdiyalog #app .win .diyalog{display:none!important}
.kr196{height:110px;margin:0 0 6px;border-radius:10px;background:linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(20,12,6,.85)),url(kart/mekan/divan.jpg) center 35%/cover;border:1px solid rgba(232,194,90,.35)}
html body.teksahne .kr196{height:70px}
`;document.head.appendChild(st);
/* ızgarayı düğme sayısına göre diz */
function diz(){try{document.querySelectorAll('.chips.tilegrid').forEach(g=>{const L=[...g.children].filter(c=>c.classList&&c.classList.contains('chip')&&!c.classList.contains('exit')&&c.offsetParent!==null&&getComputedStyle(c).display!=='none');
  const n=L.length;if(!n)return;const kol=n===1?1:(n===2||n===4)?2:3;const tam=Math.floor(n/kol)*kol,art=n-tam;
  if(g.style.getPropertyValue('grid-template-columns')!=='repeat(6, 1fr)')g.style.setProperty('grid-template-columns','repeat(6, 1fr)','important');
  L.forEach((c,i)=>{let sp=6/kol;if(i>=tam&&art)sp=6/art;const v='span '+sp;if(c.style.getPropertyValue('grid-column')!==v+' / '+v&&c.style.getPropertyValue('grid-column')!==v)c.style.setProperty('grid-column',v,'important');});});}catch(e){}}
/* krallık sekmesi: üstte taht odası resmi */
function krallikResim(){try{if(typeof UI==='undefined'||UI.sekme!=='krallik')return;const w=document.querySelector('#app .win');if(!w||w.querySelector('.kr196'))return;const h=w.querySelector('h3');if(!h)return;
 const d=document.createElement('div');d.className='kr196';h.insertAdjacentElement('afterend',d);}catch(e){}}
let bek=false;const planla=()=>{if(bek)return;bek=true;requestAnimationFrame(()=>{bek=false;diz();krallikResim();});};
try{new MutationObserver(planla).observe(document.body,{childList:true,subtree:true});}catch(e){}
window.__dz196={diz};
})();
/* giriş ekranı: "Devam et" portresi görünsün, yazı kaymasın; "Yeni hayat" sıkışmasın */
(function(){if(typeof document==='undefined'||!document.head)return;const st=document.createElement('style');st.textContent=`
html body .giris.g2.kt .g2btn.devam{min-height:76px!important;height:auto!important;padding:8px 26px 8px 86px!important;justify-content:flex-start!important}
html body .giris.g2.kt .g2btn.devam .g2por{display:block!important;position:absolute!important;left:30px!important;top:50%!important;transform:translateY(-50%)!important;width:46px!important;height:56px!important;flex:none!important;z-index:3}
html body .giris.g2.kt .g2btn.devam .g2por svg{width:100%!important;height:100%!important}
html body .giris.g2.kt .g2btn.devam .g2m{align-items:flex-start!important;text-align:left!important;min-width:0;flex:1;gap:1px!important}
html body .giris.g2.kt .g2btn.devam .g2m b{font-size:19px!important;white-space:nowrap}
html body .giris.g2.kt .g2btn.devam .g2m em,html body .giris.g2.kt .g2btn.devam .g2m small{font-size:13px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;display:block}
html body .giris.g2.kt .g2btn.yeni:not(.bas){min-height:56px!important;height:auto!important;padding:7px 30px!important}
html body .giris.g2.kt .g2btn.yeni:not(.bas) .g2m{gap:2px!important}
`;document.head.appendChild(st);})();
/* ---- düello resmi: iPhone büyük resimleri bellekten atabiliyor; düello başlarken rakibin resim şeridi çözülüp elde tutulur ---- */
(function(){if(typeof document==='undefined'||!document.body)return;const CEP=new Map();
 function tut(u){if(CEP.has(u)){const im=CEP.get(u);CEP.delete(u);CEP.set(u,im);return im.ok;}const im=new Image();im.ok=false;CEP.set(u,im);while(CEP.size>3){CEP.delete(CEP.keys().next().value);}
  im.onload=()=>{const bitir=()=>{im.ok=true;try{if(S&&S.duello)render();}catch(e){}};if(im.decode)im.decode().then(bitir,bitir);else bitir();};
  im.onerror=()=>{CEP.delete(u);setTimeout(()=>{try{if(S&&S.duello)render();}catch(e){}},700);};im.src=u;return false;}
 setInterval(()=>{try{if(typeof S==='undefined'||!S||!S.duello)return;document.querySelectorAll('.duelfs image').forEach(e=>{const u=e.getAttribute('href')||e.getAttribute('xlink:href');if(u&&/kart\/duel\//.test(u))tut(u);});}catch(e){}},400);})();
