/* ================= ADIM 234: GÜMRÜK VE GEÇİŞ İZNİ =================
   · Başka bir devletin şehrinde mal satarken satıştan gümrük kesilir: normalde %5, o devletle aranda
     savaş varsa %15. Kendi şehirlerinde ve hizmet ettiğin devletin şehirlerinde gümrük yok.
   · Geçiş izni: yabancı bir lordun huzurunda "📜 Geçiş izni al" (ilişki 10+, 120 akçe + şehrin büyüklüğü):
     o devlette 90 gün gümrüksüz ticaret.
   · Pazarda o şehrin gümrük oranı tek satırda yazar. */
(function(){
if(typeof window==='undefined'||window.__gm234)return;window.__gm234=1;
const G=()=>{const g=S.gm234=S.gm234||{izin:{},top:0};g.izin=g.izin||{};return g;};
const KA=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
function benimDevlet(k){if(k==='oyuncu')return true;try{if(S.hizmet&&S.hizmet.lord&&sahipOf(S.hizmet.lord)===k)return true;}catch(e){}try{const D=S.diplo&&S.diplo[k];if(D&&(D.vasal||D.ittifak))return true;}catch(e){}return false;}
function oran(c){let k;try{k=sahipOf(c);}catch(e){return 0;}if(benimDevlet(k))return 0;if((G().izin[k]||0)>S.gun)return 0;let o=.05;try{if(diplo(k).d==='savas')o=.15;}catch(e){}return o;}
try{const _s=sat;sat=function(g,n){const p0=S.para||0,c=S.sehir;const r=_s.apply(this,arguments);try{const kaz=(S.para||0)-p0;const o=oran(c);if(kaz>0&&o>0){const v=Math.max(1,Math.round(kaz*o));S.para-=v;G().top+=v;
 if(S.son&&S.son.metin)S.son.metin+=` · 🛃 Gümrük −${v} akçe (%${Math.round(o*100)})`;else{try{toast(`🛃 Gümrük −${v} akçe`);}catch(e){}}}}catch(e){}return r;};}catch(e){}
function izinAl(c){const k=sahipOf(c);const il=(S.lordIliski&&S.lordIliski[c])||0;const b=120+(((CITY_EK[c]||{}).b)||2)*40;
 if(il<10)return `${(()=>{try{return lordAd(c);}catch(e){return 'Lord';}})()} seni tanımıyor; önce ilişkini 10'a çıkar.`;if(S.para<b)return `Geçiş izni ${b} akçe; kesen yetmiyor.`;
 S.para-=b;G().izin[k]=S.gun+90;try{gunlukYaz(`📜 ${KA(k)} topraklarında 90 günlük geçiş izni aldın.`);}catch(e){}return `📜 Mühürlü berat elinde: ${KA(k)} şehirlerinde 90 gün gümrük ödemeden ticaret yapabilirsin (−${b} akçe).`;}
window.__gm234f={oran,izinAl};
if(typeof document==='undefined'||!document.body)return;
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return x;
 const pd=document.querySelector('#app .pzdur');if(pd&&S.panel==='pazar'&&!pd.querySelector('.gm234')){const o=oran(S.sehir);const k=sahipOf(S.sehir);const iz=(G().izin[k]||0)>S.gun;
  pd.insertAdjacentHTML('beforeend',` <span class="gm234" style="opacity:.8">· 🛃 ${o>0?`gümrük %${Math.round(o*100)}`:iz?'izin var':'gümrük yok'}</span>`);}
 if(S.panel==='lord'&&!document.querySelector('#app [data-gm234]')&&!(window.__ogr240&&window.__ogr240())&&!S.huzur){const k=sahipOf(S.sehir);if(!benimDevlet(k)){const w=document.querySelector('#app .win');const h=w&&w.querySelector('h3');const iz=(G().izin[k]||0)>S.gun;
  if(h)h.insertAdjacentHTML('afterend',iz?`<p class="note" data-gm234="1">📜 ${KA(k)} geçiş iznin var: ${G().izin[k]-S.gun} gün</p>`:`<button class="chip" data-gm234="al" style="margin:4px 0;min-height:32px;padding:4px 10px;font-size:12.5px;width:auto">📜 Geçiş izni · 90 gün gümrüksüz</button>`);}}
}catch(e){}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-gm234="al"]');if(!b)return;ev.preventDefault();ev.stopPropagation();S.son={metin:izinAl(S.sehir),chg:[]};try{kaydet();}catch(e){}render();},true);
})();
