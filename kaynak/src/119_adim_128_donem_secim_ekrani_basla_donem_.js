/* ================= ADIM 128: DÖNEM SEÇİM EKRANI (başla → dönem → medeniyet) =================
 Yalnız birden fazla dönem paketi kayıtlıysa görünür. Seçimden sonra arayüz aynı kalır; içerik ve atmosfer paketten gelir. */
(function(){
if(typeof window==='undefined'||!window.DONEM||window.__donem128)return;window.__donem128=1;
const D=window.DONEM;
D.al('d1550').meta.tanitim='Krallar, tüccarlar ve korsanlar çağı: üç kıtaya yayılan imparatorluklar, hanedanlar ve entrikalar.';
const coklu=()=>typeof document.createElement==='function';
const YAKIN='';
function ekranDonem(){
 const L=D.liste().map(x=>{const p=D.al(x.id),sec=S.donem===x.id;
  return `<button class="chip ${sec?'on':''}" data-a="donemSec" data-i="${x.id}">${x.id==='d1550'?'1500’ler':p.meta.ad}<small>${p.meta.tanitim||p.meta.takvim||''}</small></button>`;}).join('');
 return `<div class="win"><h3>❖ Dönemini seç</h3><div class="sec"><p class="note">Hangi çağda yaşayacağını seç. Dönem; hikâyeyi, şehirleri, medeniyetleri ve oyunun atmosferini belirler. Oyunun işleyişi ve arayüzü aynı kalır.</p></div><div class="chips">${L}${YAKIN}</div><div class="sec"><button class="mini" data-a="donemGeri">‹ Ana menü</button></div></div>`;}
D.ekranDonem=ekranDonem;
const _r=render;
render=function(){
 try{
  if(S&&coklu()&&!S.donemOk&&(S.ekran==='kimlik'||S.ekran==='medeniyet')){let L=[];try{L=D.liste();}catch(e){}
   if(L.length===1){const id=L[0].id;try{D.uygula(id);S.donem=id;S.yil0=D.al(id).meta.yil;}catch(e){}S.donemOk=true;}else S.ekran='donem';}
  if(S&&S.ekran==='donem'){const a=document.getElementById('app');if(a){a.innerHTML=ekranDonem();window.scrollTo(0,0);return;}}
 }catch(e){}
 return _r.apply(this,arguments);};
function tikla(a,b){
 try{
  if(a==='donemSec'){const id=b&&b.dataset&&b.dataset.i;if(id&&D.al(id)&&D.al(id).meta.id===id){D.uygula(id);S.donem=id;S.yil0=D.al(id).meta.yil;S.donemOk=true;S.civ=null;S.dogum=null;S.medOk=false;S.ekran='kimlik';render();window.scrollTo(0,0);}return true;}
  if(a==='donemGeri'){S.ekran='baslangic';S.donemOk=false;render();return true;}
  if(a==='medGeri'&&coklu()){let L=[];try{L=D.liste();}catch(e){}if(L.length===1)return false;S.donemOk=false;S.ekran='donem';render();return true;}
 }catch(e){}
 return false;}
if(typeof window.addEventListener==='function'&&typeof document.addEventListener==='function')document.addEventListener('click',function(ev){const t=ev.target&&ev.target.closest?ev.target.closest('[data-a]'):null;if(!t)return;if(tikla(t.dataset.a,t)){ev.stopImmediatePropagation();ev.preventDefault();}},true);
})();
