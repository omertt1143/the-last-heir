/* ================= ADIM 232: BOŞTA KALAN GÖRSELLER OYUNA GİRDİ =================
   kart/savas/alanlar.webp atlasının yeni satırları (her kare 480×320):
    20-26 gemiler ve deniz (fırtına, korsan, filo, gün batımı) · 27 ordugâh · 28 Avrupa çarşı meydanı · 29 kapalı çarşı
   · Pazar sahnesi: Doğu şehirlerinde kapalı çarşı, Avrupa şehirlerinde çarşı meydanı da sırayla görünür.
   · Ordugâh sahnesi: ikinci ordugâh resmi.
   · Deniz yolculuğu: gemin denizdeyken haritanın altında gemi resmi ("⛵ Denizdesin"); kışın fırtınalı deniz. */
(function(){
if(typeof window==='undefined'||window.__eg232)return;window.__eg232=1;
const W=480,H=320,AT='kart/savas/alanlar.webp';
const kes=(k,cls,st)=>{const cx=(k%4)*W,cy=Math.floor(k/4)*H;return `<svg class="${cls||''}" viewBox="${cx} ${cy} ${W} ${H}" preserveAspectRatio="xMidYMid slice"${st?` style="${st}"`:''}><image href="${AT}" width="${W*4}" height="${H*8}"/></svg>`;};
window.__eg232f={kes};
const DOGU=['osm','saf','kir'];
function hs(){let h=0;try{for(const ch of String(S.sehir)+String(Math.floor((S.gun||0)/30)))h=(h*31+ch.charCodeAt(0))>>>0;}catch(e){}return h;}
try{const _sc=scene;scene=function(k){try{const h=hs();
 if(k==='pazar'&&h%2===0){let kul='osm';try{kul=SEHIR_KULTUR(S.sehir);}catch(e){}return `<div class="asahne s-pazar m181 eg232">${kes(DOGU.indexOf(kul)>=0?29:28,'m181img','width:100%;height:100%;display:block')}<i class="m181toz"></i></div>`;}
 if(k==='ordugah'&&h%2===1)return `<div class="asahne s-ordugah m181 eg232">${kes(27,'m181img','width:100%;height:100%;display:block')}<i class="m181toz"></i></div>`;
}catch(e){}return _sc.apply(this,arguments);};}catch(e){}
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`#eg232d{position:fixed;left:10px;right:64px;bottom:calc(70px + env(safe-area-inset-bottom));max-width:340px;height:96px;border-radius:12px;overflow:hidden;border:1px solid rgba(232,194,90,.6);box-shadow:0 6px 18px rgba(0,0,0,.6);z-index:60;pointer-events:none}
#eg232d svg{width:100%;height:100%;display:block}#eg232d b{position:absolute;left:10px;bottom:8px;color:#fff3d8;font-size:14px;text-shadow:0 1px 4px #000}`;document.head.appendChild(css);
let SEC=null;
const _r=render;render=function(){const x=_r.apply(this,arguments);try{let d=document.getElementById('eg232d');const a=S&&S.aktif;let deniz=false;
 if(a&&a.tur==='yol'&&S.mod==='dunya'&&!S.savas){try{const p=yolXY(a);deniz=!!(p&&denizde(p.x,p.y));}catch(e){}}
 if(!deniz){if(d)d.remove();SEC=null;return x;}
 if(SEC==null){let kis=false;try{kis=mevsim()==='kis';}catch(e){}const L=kis?[20,21,22,23,26]:[24,25,22,21];SEC=L[Math.floor(Math.random()*L.length)];}
 if(!d){d=document.createElement('div');d.id='eg232d';d.innerHTML=kes(SEC)+'<b>⛵ Denizdesin</b>';document.body.appendChild(d);}
}catch(e){}return x;};
})();
