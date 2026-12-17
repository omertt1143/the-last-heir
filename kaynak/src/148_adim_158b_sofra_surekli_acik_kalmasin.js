/* ===== ADIM 158b: SOFRA SÜREKLİ AÇIK KALMASIN ===== */
(function(){
function secSon(h,i){let d=0,re=/<div\b|<\/div>/g,m;re.lastIndex=i;while((m=re.exec(h))){if(m[0]==='</div>'){d--;if(d===0)return m.index+6;}else d++;}return -1;}
const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(typeof h!=='string')return h;
 try{if(k!=='lord'){UI.sofraAcik=null;return h;}
  if(UI.sofraAcik&&UI.sofraAcik!==S.sehir)UI.sofraAcik=null;
  const i=h.indexOf('<div class="sec"><h4>🍽 ');if(i<0)return h;
  const e=secSon(h,i);if(e<0)return h;const sec=h.slice(i,e);
  if(sec.indexOf('data-k="takdim"')>=0||sec.indexOf('Lord seni henüz yakın')>=0)return h; /* henüz oturulmadı: tek seferlik giriş */
  const sc=h.indexOf('<div class="sfscene">');const bas=(sc>=0&&sc<i)?sc:i;
  if(UI.sofraAcik===S.sehir){return h.slice(0,e)+'<div class="chips"><button class="chip exit" data-a="krl" data-t="zs158" data-k="kalk">🚪 Sofradan kalk</button></div>'+h.slice(e);}
  const bos=`<div class="sec"><h4>🍽 Lordun sofrası</h4><div class="chips"><button class="chip" data-a="krl" data-t="zs158" data-k="sofra" ${S.aktif||S.savas||S.duello||S.enc?'disabled':''}>🍽 Sofraya otur<small>Hanımefendiyle sohbet, armağan, şiir.</small></button></div></div>`;
  return h.slice(0,bas)+bos+h.slice(e);
 }catch(x){if(window.console)console.error('sf158',x);}return h;}});
const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='zs158'){const k=b.dataset.k;
  if(k==='sofra'){UI.sofraAcik=S.sehir;render();return true;}
  if(k==='kalk'){UI.sofraAcik=null;render();return true;}}
 const r=_kt.apply(this,arguments);
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='sir135'&&b.dataset.k==='takdim'){UI.sofraAcik=S.sehir;try{render();}catch(e){}}
 return r;};
/* sekme/panel kapanınca sofradan kalkılır */
const _r=render;render=function(){try{if(S&&(S.panel!=='lord'||S.ekran!=='oyun'))UI.sofraAcik=null;}catch(e){}return _r.apply(this,arguments);};
})();
