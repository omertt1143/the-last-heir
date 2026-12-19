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
/* 3) "Devam et" asla takılmasın: yükleme sırasında bir ekran hata verirse yarım kalan durumlar temizlenip tekrar denenir */
(function(){if(typeof document==='undefined'||!document.body||window.__dv190)return;window.__dv190=1;
 document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="devam"]');if(!b)return;
  let k=null,yh=null;try{k=yukle();}catch(e){yh=(e&&e.message)||String(e);}
  if(!k){ev.preventDefault();ev.stopPropagation();
   /* kayıt duruyor ama yükleyici reddetti: yarım kalan sahneleri atıp bir daha dene, olmazsa sebebini söyle */
   let ham=null,nd='';try{ham=localStorage.getItem(KAYIT);}catch(e){}if(!ham){try{ham=localStorage.getItem(YEDEK);if(ham)nd=' (yedekten)';}catch(e){}}
   let o=null,bz='';try{o=ham?JSON.parse(ham):null;}catch(e){bz=': '+((e&&e.message)||'');}
   if(o&&o.ad){const yedekHam=ham;try{o.ekran='oyun';['duello','savas','sohbet','tanis','huzur','hikayeKart','son','aktif','panel','kusatma','dal','konusma','olay161','enc'].forEach(x=>{try{delete o[x];}catch(e){}});localStorage.setItem(KAYIT,JSON.stringify(o));k=yukle();}catch(e){}
    if(!k){try{localStorage.setItem(KAYIT,yedekHam);}catch(e){}}}
   if(!k){let n='kayıt bulunamadı';
    if(ham&&!o)n='kayıt okunamadı'+bz;
    else if(o&&o.v!==SURUM)n='kayıt sürümü '+o.v+', oyun sürümü '+SURUM;
    else if(o&&!o.ad)n='kayıtta karakter yok (ekran: '+o.ekran+')';
    else if(o)n='kayıt açılmıyor (ekran: '+o.ekran+', '+o.gun+'. gün)';
    if(yh)n+=' · hata: '+yh;
    try{alert('Devam edilemedi · '+n+nd+'\nKayıtlar ekranından eski bir kaydı açmayı dene.');}catch(e){}
    try{if(window.console)console.error('devam-tani',n,yh);}catch(e){}return;}
   try{if(window.console)console.warn('devam: kayıt zorlayarak açıldı');}catch(e){}}
  ev.preventDefault();ev.stopPropagation();
  const kur=()=>{S=k;if(!S.intikam){intikamKur();S.parsomen=false;}S.kisiler=S.kisiler||[];S.cocuklar=S.cocuklar||[];S.tarihDone=S.tarihDone||[];kisilerKur();UI.sekme='harita';if(S.duello&&!S.duello.bitti)duelloTur();render();};
  try{try{SFX.can();}catch(e){}kur();}
  catch(e1){if(window.console)console.error('devam',e1);
   try{k=yukle();['duello','savas','sohbet','tanis','huzur','hikayeKart','son','aktif','panel','kusatma','dal'].forEach(x=>{try{delete k[x];}catch(e){}});k.ekran='oyun';kur();try{toast('Kayıt yüklendi; yarım kalan bir sahne kapatıldı.');}catch(e){}}
   catch(e2){try{alert('Kayıt açılırken hata: '+(e2&&e2.message||e2));}catch(e){}return;}}
  try{zamanla();}catch(e){}},true);})();
/* kullanıcı isteği: üstte çıkan kırmızı bildirim (toast) her yerden kaldırıldı; sonuçlar kartlarda */
(function(){if(typeof document==='undefined'||!document.head)return;const st=document.createElement('style');st.textContent='#toast{display:none!important}';document.head.appendChild(st);})();
