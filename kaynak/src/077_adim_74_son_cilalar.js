/* ===== Adım 74: son cilalar ===== */
(function(){
 try{const st={};st.t='.arenasek,.trnsat,.trnaktif,.log p,.chip small{min-width:0;overflow-wrap:anywhere}.arenasek{max-width:100%}.trnsat>span:nth-child(2){min-width:0}.defmal,[class*="defter"] .row,[class*="defter"] .mal{min-width:0;overflow-wrap:anywhere}@media(max-width:340px){.trnsat{flex-wrap:wrap}.chip{max-width:100%}}';
  const el=document.createElement('style');el.textContent=st.t;document.head.appendChild(el);}catch(e){}
 /* öğretici atlama bandı yalnız bir kez */
 if(document.body)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="ogrAtla"]');if(!b||!S)return;
  if(S.ogrAtlaBandi){ev.stopImmediatePropagation();ev.preventDefault();if(S.ogretici&&!(S.duello||S.ikna||S.savas))S.ogretici=null;kaydet();render();return;}
  S.ogrAtlaBandi=true;},true);
})();
