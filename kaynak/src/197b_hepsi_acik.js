/* ================= ADIM 197b: HER ŞEY BAŞTAN AÇIK =================
   Hazır kayıtlar kaldırılınca bu kısım da yanlışlıkla gitmişti; geri geldi: hikâye zinciri, kademeli açılma ve öğretici yok. */
(function(){
if(typeof window==='undefined'||window.__ha197b)return;window.__ha197b=1;
/* Bannerlord gibi: her şey baştan açık, kademeli açılan hikâye zinciri yok (Ayarlar › Özellikler'den geri alınabilir) */
/* Kullanıcı isteği: kademeli açılma, hikâye zinciri ve başlangıç öğreticisi TAMAMEN kalktı; oyunun başından her şey açık. */
try{if(typeof CFG!=='undefined'){if(CFG.hepsiAcik!==true||!CFG.bl197){CFG.hepsiAcik=true;CFG.bl197=1;cfgKaydet();}}}catch(e){}
function zincirTemizle(){try{if(typeof S==='undefined'||!S||S.ekran!=='oyun')return;let deg=false;
 if(S.zincir){const zk=S.hikayeKart&&S.hikayeKart.zk;S.zincir=null;if(zk)S.hikayeKart=null;deg=true;}
 if(S.ogretici&&!S.duello&&!S.ikna&&!S.savas){S.ogretici=null;deg=true;}
 if(S.acik&&typeof KILIT!=='undefined'){try{KILIT.forEach(K=>{if(S.acik[K.id]==null){S.acik[K.id]=S.gun||0;deg=true;}});}catch(e){}}
 if(deg){try{kaydet();}catch(e){}}}catch(e){}}
try{const _rz=render;render=function(){zincirTemizle();try{if(typeof CFG!=='undefined')CFG.hepsiAcik=true;}catch(e){}return _rz.apply(this,arguments);};}catch(e){}
if(document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="hepsiAcik"]');if(b){ev.stopImmediatePropagation();ev.preventDefault();}},true);
if(document.head){const s2=document.createElement('style');s2.textContent='.seg:has([data-a="hepsiAcik"]),label:has(+ .seg [data-a="hepsiAcik"]){display:none!important}';document.head.appendChild(s2);}
})();
