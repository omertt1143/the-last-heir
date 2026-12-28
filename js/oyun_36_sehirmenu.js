/* HARİTADA ŞEHİR MENÜSÜ: bulunduğun şehre dokununca Pazar · Asker al · Şehre gir · Limana git (çevrimiçi oyundaki menünün eşi).
   Şehirden haritaya çıkınca da açılır. Buradan açılan pazar ya da arena kapanınca haritaya dönülür. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__sm36)return;window.__sm36=1;
var mesgul=function(){return !!(S.aktif||S.enc||S.savas||S.duello||S.kusatma||S.esirSecim||S.hikayeKart||S.olum||S.dugun||S.ruya||S.parsomen||S.mola||S.yerOlay||S.yeniSilah||S.kov218||S.konusma||S.sohbet);};
var haritada=function(){return !!(S&&S.ekran==='oyun'&&S.mod==='dunya'&&(UI.sekme||'harita')==='harita'&&!S.panel&&!mesgul()&&!S.poz218&&!UI.nokta218&&!(S.rp229z&&!S.rp229serbest));}; /* öğretici sürerken menü çıkmaz */
var kac=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var st=document.createElement('style');
st.textContent='#sm36{position:fixed;left:0;right:0;bottom:0;z-index:29;display:flex;justify-content:center;padding:0 8px calc(env(safe-area-inset-bottom,0px) + 74px);pointer-events:none}'+
'#sm36 .k{pointer-events:auto;width:100%;max-width:440px;background:var(--card);border:1px solid var(--line);border-top:2px solid var(--accent);border-radius:14px;box-shadow:0 8px 26px rgba(0,0,0,.5);padding:8px;color:var(--fg)}'+
'#sm36 .h{display:flex;align-items:center;gap:7px;margin:0 2px 6px}#sm36 .h b{font-size:16px;color:var(--accent)}#sm36 .h small{flex:1;color:var(--muted);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'#sm36 .x{background:none;border:0;color:var(--muted);width:40px;height:34px;font-size:17px}'+
'#sm36 .l{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#sm36 .l button{display:flex;flex-direction:column;align-items:center;gap:1px;min-width:0;min-height:72px;justify-content:center;padding:7px 2px;background:rgba(255,255,255,.04);border:1px solid var(--line);border-radius:10px;color:var(--fg);font:inherit;line-height:1.2}'+
'#sm36 .l4{grid-template-columns:repeat(4,1fr)}#sm36 .l4 b{font-size:13px}'+
'#sm36 .l button:active{transform:scale(.97)}#sm36 .l i{font-style:normal;font-size:22px}#sm36 .l b{font-size:14px}#sm36 .l small{font-size:11px;color:var(--muted)}#sm36 .l .on{border-color:var(--accent)}'+
'#sm36 .ks{display:flex;flex-direction:column;gap:6px;margin-top:6px}#sm36 .ks .chip{width:100%;min-height:48px;text-align:left;font-size:14px;padding:7px 10px}#sm36 .ks small{display:block;font-size:12px;white-space:normal}#sm36 .ks p,#sm36 .ks .note{margin:0;font-size:12px;color:var(--muted)}'+
'body.sm36v .harsheet{display:none!important}';
document.head.appendChild(st);
/* kuşatma düğmeleri: haritadaki eski alt kâğıt yalnız başka şehir seçiliyken göründüğü için bulunduğun şehri kuşatma düğmesi kaybolmuştu (28 Aralık) */
function kus(){var h='';try{h=kusatmaSartHTML(S.sehir)||'';}catch(e){}try{(S.gorevler||[]).forEach(function(g){if(g.tur==='kale'&&g.sehir===S.sehir)h+='<button class="chip savasac" data-a="kusatmaBas" data-id="'+kac(g.id)+'" '+(S.aktif?'disabled':'')+'>🏰 Kuşatmaya çık: '+kac(g.kale)+'<small>'+kusSavunan(g.garnizon)+' savunan · ödül '+g.odul+' akçe · ordun '+orduSay()+' kişi</small></button>';});}catch(e){}return h?'<div class="ks">'+h+'</div>':'';}
function ciz(){var o=document.getElementById('sm36'),g=haritada()&&UI.sm36===S.sehir&&!S.hedef&&!S.hedefYer;document.body.classList.toggle('sm36v',!!g);
  if(!g){if(o)o.remove();return;}
  if(!o){o=document.createElement('div');o.id='sm36';document.body.appendChild(o);}
  var hk=null;try{hk=window.__v88&&window.__v88.tile();}catch(e){}
  var trn=false,un='',dnz=!!(window.__dnz&&window.__dnz.var(S.sehir));try{trn=!!turnuvaBurada(S.sehir);}catch(e){}try{un=CITY_EK[S.sehir].unvan||'';}catch(e){}
  var h='<div class="k" role="dialog" aria-label="'+kac(CITIES[S.sehir].ad)+' şehir menüsü"><div class="h"><span>🏙</span><b>'+kac(CITIES[S.sehir].ad)+'</b><small>'+kac(un)+'</small><button class="x" data-sm36="kapat" aria-label="Kapat">✕</button></div><div class="l'+(dnz?' l4':'')+'">'+
  '<button data-sm36="pazar"><i>⚖️</i><b>Pazar</b><small>al, sat</small></button><button data-sm36="asker"><i>🧑</i><b>Asker al</b><small>sancağa yazdır</small></button>'+
  '<button data-a="sehreDon"'+(trn||hk?' class="on"':'')+'><i>'+(hk?'🗝':'🏰')+'</i><b>Şehre gir</b><small>'+(hk?kac(hk.ad):trn?'turnuva var!':'bütün yerler')+'</small></button>'+(dnz?'<button data-sm36="deniz"><i>⚓</i><b>Limana git</b><small>gemi, tersane</small></button>':'')+'</div>'+kus()+'</div>';
  if(o.__h!==h){o.__h=h;o.innerHTML=h;}}
function ac(p){var kid=null;try{kid=binaKilit(p);if(kid&&!acik(kid)){var K=KILIT.find(function(x){return x.id===kid;});toast('🔒 '+K.ad+': '+kilitKosul(K));return;}}catch(e){}
  UI.sm36=null;UI.sm36don=1;S.hedef=S.hedefYer=null;S.mod='sehir';S.panel=p;S.son=null;kaydet();render();try{window.scrollTo(0,0);}catch(e){}}
var once=null,vardi=0;
/* yolculuk bitince şehrin içine değil haritadaki şehir menüsüne varılır (Ömer, 26 Aralık). "Varınca" bir yer seçilmişse orası açılır; öğreticide eskisi gibi */
try{var _b=bitir;bitir=function(){var a=S&&S.aktif,y=!!(a&&a.tur==='yol'&&!a.nokta),N=S&&S.niyet211;window.__varis36=y&&!(N&&N.c===a.to&&N.p&&N.p!=='kapi')&&!(S.rp229z&&!S.rp229serbest)?1:0;var r;try{r=_b.apply(this,arguments);}finally{window.__varis36=0;}vardi=0;if(y&&S.mod==='sehir'&&!S.aktif&&S.ekran==='oyun'){vardi=1;render();}return r;/* bitir kendi çiziminde şehri gösterir; aynı anda haritaya çevrilir */};}catch(e){}
var _r=render;render=function(){
  try{if(S&&S.ekran==='oyun'){
    /* menüden açılan yer kapandı: şehir meydanına değil haritaya dön */
    if(UI.sm36don&&S.mod==='sehir'&&!S.panel&&!mesgul()&&(UI.sekme||'harita')==='harita'){UI.sm36don=0;S.mod='dunya';UI.sm36=S.sehir;}
    if(vardi&&(S.mod!=='sehir'||S.panel||S.aktif||(S.rp229z&&!S.rp229serbest)))vardi=0;
    if(vardi&&S.niyet211&&S.niyet211.c===S.sehir&&S.niyet211.p&&S.niyet211.p!=='kapi')vardi=0;
    if(vardi&&!mesgul()&&(UI.sekme||'harita')==='harita'){vardi=0;S.mod='dunya';UI.sm36=S.sehir;S.hedef=S.hedefYer=null;S.niyet211=null;if(S.son&&typeof S.son.metin==='string'&&S.son.metin.length<160&&/vardın|döndün/.test(S.son.metin))S.son=null;}
    if(S.mod==='dunya'){UI.sm36don=0;if(once==='sehir'&&!S.aktif)UI.sm36=S.sehir;if(S.aktif)UI.sm36=null;}
    once=S.mod;}else once=null;}catch(e){}
  var r=_r.apply(this,arguments);try{ciz();}catch(e){}return r;};
document.addEventListener('click',function(ev){try{var t=ev.target;if(!t||!t.closest||!S||S.ekran!=='oyun')return;
  var m=t.closest('[data-sm36]');
  if(m){ev.stopImmediatePropagation();ev.preventDefault();if(!haritada())return;var k=m.dataset.sm36;
    if(k==='deniz'){if(window.__dnz)window.__dnz.ac();return;}
    if(k==='kapat'){UI.sm36=null;render();return;}
    if(k==='asker'){UI.arenaSek='asker';UI.arenaAna284=false;ac('arena');return;}
    ac(k);return;}
  /* şehir kuşatması savaş açar: ilk dokunuş sorar, ikincisi başlatır */
  var ku=t.closest('#sm36 [data-a="sehirKusat"]');if(ku&&!ku.dataset.emin){ev.stopImmediatePropagation();ev.preventDefault();ku.dataset.emin=1;ku.style.borderColor='#d9534f';ku.firstChild.textContent='⚔ Emin misin? Bir daha dokun, kuşatma başlar';return;}
  if(t.closest('#sm36 [data-a="sehreDon"]')){UI.sm36=null;UI.sm36don=0;return;}
  var c=t.closest('[data-c]');
  if(c&&haritada()&&c.dataset.c===S.sehir&&t.closest('#app')){ev.stopImmediatePropagation();ev.preventDefault();S.hedef=S.hedefYer=null;UI.sm36=S.sehir;render();}
}catch(e){}},true);
})();
