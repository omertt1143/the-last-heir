/* ================= ADIM 190: KÜÇÜK DÜZELTMELER =================
   1) Aynı ekranda bir düğmeye basınca (pazarda ürün, miktar, kategori) kaydırma yukarı atmasın.
   2) Düello bitince tek sonuç: sonuç kartında "Tamam" düello ekranını da kapatır, aynı yazı bir de üstte bildirim olarak çıkmaz. */
(function(){
if(typeof window==='undefined'||window.__dz190)return;window.__dz190=1;
const anahtar=()=>{try{return [S.ekran,S.mod,S.panel,UI.sekme,!!S.duello,!!S.savas,!!S.sohbet,!!S.tanis,!!S.huzur,UI.sy185||'',UI.sz186||''].join('|');}catch(e){return '';}};
let sonAnahtar=null;
try{const _r=render;render=function(){let kayit=null;const app=document.getElementById&&document.getElementById('app');
 try{if(app&&sonAnahtar===anahtar()){kayit=[[-1,app.scrollTop,'#app']];const el=app.getElementsByTagName('*');for(let i=0;i<el.length;i++){if(el[i].scrollTop>0)kayit.push([i,el[i].scrollTop,el[i].className]);}}}catch(e){kayit=null;}
 const r=_r.apply(this,arguments);
 try{const k=anahtar();if(kayit&&k===sonAnahtar){const el=app.getElementsByTagName('*');kayit.forEach(([i,t,c])=>{if(i===-1){if(t>0)app.scrollTop=t;return;}let e=el[i];if(!e||e.className!==c){/* yapı biraz değiştiyse aynı sınıflı ilk kaydırılabilir öğe */e=[...el].find(x=>x.className===c&&x.scrollHeight>x.clientHeight+4);}if(e)e.scrollTop=t;});}sonAnahtar=k;}catch(e){}
 return r;};}catch(e){}

/* 2) düello sonucu: tek ekran */
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target;if(!b||b.id!=='s134b')return;
 setTimeout(()=>{try{const d=S.duello;if(d&&d.bitti&&typeof duelloKapat==='function'){const m=d.sonMetin;duelloKapat();if(S.son&&S.son.metin===m)S.son=null;render();}}catch(e){}},30);},true);
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='dz190css';st.textContent=`.duelfs:not(.svfs) .dsonuc .as9s{display:none}`;document.head.appendChild(st);}
})();
/* 3) "Devam et" asla takılmasın: yükleme sırasında bir ekran hata verirse yarım kalan durumlar temizlenip tekrar denenir.
   Hiçbir durumda sessizce durmaz; açamazsa sebebini sayfanın içinde gösterir (alert iframe içinde çalışmaz). */
(function(){if(typeof document==='undefined'||!document.body||window.__dv190)return;window.__dv190=1;
 const kac=t=>String(t==null?'':t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const uyar=(bas,metin)=>{try{const e0=document.getElementById('uy190');if(e0)e0.remove();
  const d=document.createElement('div');d.id='uy190';
  d.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.72);padding:18px';
  d.innerHTML='<div style="max-width:330px;background:#141210;border:1px solid #5c4a22;border-radius:12px;padding:14px 16px;color:#ece6da;font:500 15px/1.5 Georgia,serif"><b style="color:#d4a84b;display:block;margin-bottom:6px">'+kac(bas)+'</b><div style="font-size:13px;word-break:break-word">'+kac(metin)+'</div><button id="uy190k" style="margin-top:12px;width:100%;background:transparent;border:1px solid #5c4a22;color:#d4a84b;border-radius:10px;padding:9px;font:inherit">Tamam</button></div>';
  document.body.appendChild(d);const kb=d.querySelector('#uy190k');if(kb)kb.onclick=()=>{try{d.remove();}catch(e){}};}catch(e){}};
 const SAHNE=['duello','savas','sohbet','tanis','huzur','hikayeKart','son','aktif','panel','kusatma','dal','konusma','olay161','enc','aw','sofra'];
 const temizle=o=>{SAHNE.forEach(x=>{try{delete o[x];}catch(e){}});
  try{Object.keys(o).forEach(x=>{const v=o[x];if(v&&typeof v==='object'&&!Array.isArray(v)&&(v.soz||v.anlat))delete o[x];});}catch(e){}return o;};
 document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="devam"]');if(!b)return;
  ev.preventDefault();ev.stopPropagation();
  let k=null,yh=null;try{k=yukle();}catch(e){yh=(e&&e.message)||String(e);}
  if(!k){
   /* kayıt duruyor ama yükleyici reddetti: yarım kalan sahneleri atıp bir daha dene */
   let ham=null,nd='';try{ham=localStorage.getItem(KAYIT);}catch(e){}if(!ham){try{ham=localStorage.getItem(YEDEK);if(ham)nd=' (yedekten)';}catch(e){}}
   let o=null,bz='';try{o=ham?JSON.parse(ham):null;}catch(e){bz=': '+((e&&e.message)||'');}
   if(o&&o.ad){const yedekHam=ham;try{o.ekran='oyun';temizle(o);localStorage.setItem(KAYIT,JSON.stringify(o));k=yukle();}catch(e){}
    if(!k){try{localStorage.setItem(KAYIT,yedekHam);}catch(e){}}}
   if(!k){let n='kayıt bulunamadı';
    if(ham&&!o)n='kayıt okunamadı'+bz;
    else if(o&&o.v!==SURUM)n='kayıt sürümü '+o.v+', oyun sürümü '+SURUM;
    else if(o&&!o.ad)n='kayıtta karakter yok (ekran: '+o.ekran+')';
    else if(o)n='kayıt açılmıyor (ekran: '+o.ekran+', '+o.gun+'. gün)';
    if(yh)n+=' · hata: '+yh;
    try{if(window.console)console.error('devam-tani',n,yh);}catch(e){}
    uyar('Devam edilemedi',n+nd+'. Kayıtlar ekranından eski bir kaydı açmayı deneyebilirsin.');return;}}
  const kur=()=>{S=k;if(!S.intikam){intikamKur();S.parsomen=false;}S.kisiler=S.kisiler||[];S.cocuklar=S.cocuklar||[];S.tarihDone=S.tarihDone||[];kisilerKur();UI.sekme='harita';if(S.duello&&!S.duello.bitti)duelloTur();render();};
  try{try{SFX.can();}catch(e){}kur();}
  catch(e1){if(window.console)console.error('devam',e1);
   /* 1. kurtarma: yarım kalan sahneleri at */
   try{k=temizle(yukle()||{});k.ekran='oyun';kur();}
   catch(e2){if(window.console)console.error('devam2',e2);
    /* 2. kurtarma: sahneleri at, haritaya dön, paneli kapat */
    try{k=temizle(yukle()||{});k.ekran='oyun';k.mod='sehir';k.panel=null;k.yolcu=null;k.yol=null;UI.sekme='karakter';kur();}
    catch(e3){if(window.console)console.error('devam3',e3);
     uyar('Kayıt açılırken hata',((e3&&e3.message)||String(e3))+' · ilk hata: '+((e1&&e1.message)||String(e1)));return;}}}
  try{zamanla();}catch(e){}},true);})();
/* kullanıcı isteği: üstte çıkan kırmızı bildirim (toast) her yerden kaldırıldı; sonuçlar kartlarda */
(function(){if(typeof document==='undefined'||!document.head)return;const st=document.createElement('style');st.textContent='#toast{display:none!important}';document.head.appendChild(st);})();
