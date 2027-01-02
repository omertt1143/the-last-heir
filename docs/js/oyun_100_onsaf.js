/* ÖN SAFLAR (Ömer, 2 Ocak 2027): canlı savaşta (oyun_44) "Saflara dal" karakteri kendi gözünden ön safa koyar.
   Oku varsa önce ok faslı (onsaf/), biter ya da dalarsa kılıç faslı (duello3b/, kalabalik.js + zincir.js); oku yoksa doğrudan kılıç.
   "Ordunu yönet" dövüşü olduğu gibi bekletir, harita normal hızına döner; "Saflara dön" kaldığı yerden sürdürür.
   Zar yok: düşen her adam haritadan bir figür eksiltir, savaş kendiliğinden bitmez. Karakter düşerse savaş onsuz sürer. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__os100||typeof document==='undefined')return;
let KUTU=null,W=null,acik=false,suren=false,dus=0,BEK=0;
const X=()=>window.__sv44,cl=(x,a,b)=>x<a?a:x>b?b:x,bec=k=>(S.beceri&&S.beceri[k])||0;
/* savaş haritası → meydan resmi */
const HAR={ova:'bozkir',kopru:'bozkir',tepe:'tepe',kar:'kar',col:'col',orman:'orman',gecit:'gecit'};
/* savaş haritadaki yerinden üretildiyse (ur41) resim de o yerin: köy, kale, kıyı, nehir, kışın kar; değilse savaş haritasının adı */
const YERI={arazi_ova:'bozkir',arazi_tepe:'tepe',arazi_orman:'orman',arazi_gecit:'gecit',arazi_kar:'kar',arazi_kiyi:'kiyi',arazi_bataklik:'bataklik',arazi_kusatma:'kale',koy:'koy',kar:'koykar',col:'col'};
function saha(){try{const y=window.__d3b.saha();return {har:S.savas.ur41&&YERI[y.url.split('/').pop().slice(0,-4)],yer:{haydut:y.haydut,bayrak:y.bayrak}};}catch(e){return {yer:{}};}}
const canYuzde=()=>{const k=X().kom();return k?cl(k.can/k.can0*100,1,100):1;};
function veri(){const o=X().okb,a=X().ak,y=saha();return {bec:bec('okculuk'),dov:Math.min(1000,bec('dovus')),ok:o?o.n:0,guc:o?cl(o.has/62,.75,1.9):1,dol:o?cl(o.dol/1.8,.8,2.2):1,can:canYuzde(),har:/^ic_/.test(a)?'avlu':y.har||HAR[a]||'bozkir',yer:y.yer,per:X().per,hay:X().hay?1:0,tek:S.savas&&S.savas.tek100?1:0};}
function kur(){if(KUTU)return;KUTU=document.createElement('div');KUTU.id='os100';KUTU.innerHTML='<div class="osy"><b>Saflara dalıyorsun…</b><button type="button">Ordunun başına dön</button></div>';const f=document.createElement('iframe');f.title='Ön saflar';f.setAttribute('allow','autoplay');f.src='onsaf/index.html';KUTU.insertBefore(f,KUTU.firstChild);document.body.appendChild(KUTU);KUTU.querySelector('button').onclick=()=>{clearTimeout(BEK);if(W)W.bit();api.orduya(null);suren=false;};}
const yuk=v=>{if(KUTU)KUTU.querySelector('.osy').hidden=!v;};
function gir(){if(!acik||!W)return;if(suren&&W.devam(canYuzde(),X().okb?X().okb.n:0)){yuk(false);return;}suren=true;
 W.basla(veri()).then(()=>yuk(false),()=>{suren=false;X().yazi('Ön saf yüklenemedi');api.orduya(null);});}
function odul(){if(dus<1)return;try{kazan('dovus',Math.min(20,Math.ceil(dus/2)));}catch(e){}dus=0;}
const api={get suren(){return suren;},get acik(){return acik;},
 ac(){if(acik||!X().kom()||X().faz!=='canli')return;acik=true;kur();KUTU.hidden=false;yuk(true);X().saf(1);gir();},
 hazir(w){W=w;gir();},
 /* sayfanın sordukları */
 kalan(){const L=X().sag();return {n:L.length,reis:L.some(u=>u.rol==='k')};},
 dustu(){dus++;X().oldur();},atti(n){const o=X().okb;if(!o)return;o.n=n;o.at++;X().okEsit();},
 ses(){try{return window.__d3b?window.__d3b.ses():1;}catch(e){return 1;}},
 orduya(can){acik=false;if(KUTU)KUTU.hidden=true;X().saf(0,can);},
 bitti(can){suren=false;api.orduya(can);},
 yenildi(){suren=false;acik=false;if(KUTU)KUTU.hidden=true;X().saf(0);X().dusur();},
 /* dalga bitti ya da ordu dağıldı */
 savasBitti(){if(!acik)return;if(W)W.bit();suren=false;api.orduya(null);},
 kapat(){odul();acik=suren=false;W=null;if(KUTU){KUTU.remove();KUTU=null;}}};
window.__os100=api;
const y=document.createElement('style');y.textContent='#os100{position:fixed;inset:0;z-index:9100;background:#120c07;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}#os100[hidden],#os100 [hidden]{display:none!important}#os100 iframe{width:100%;height:100%;border:0;display:block}#os100 .osy{position:absolute;inset:0;display:flex;flex-direction:column;gap:18px;align-items:center;justify-content:center;background:#1d1712;color:#f6e7c6;font:600 20px Lora,Georgia,serif}#os100 button{min-height:50px;padding:8px 24px;font:inherit;font-size:17px;color:#fff0cc;background:#5b3718;border:1.5px solid #d9ab56;border-radius:12px}';document.head.appendChild(y);
})();
