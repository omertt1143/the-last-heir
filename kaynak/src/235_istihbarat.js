/* ================= ADIM 235: İSTİHBARAT AĞI VE SAHTE SANCAK =================
   · Handa "🕵 Muhbir tut" (haftalık 15 akçe): o şehirden ve o devletten gelen haberler 🟢 kesin sayılır;
     muhbir her hafta şehrin çevresindeki orduları sana yazar. Her hafta %3 yakalanma riski var
     (muhbir gider, o şehrin lordu küser).
   · Sahte sancak: yolculukta ⏸ düğmelerinin yanında "🏳". 7 gün başka bir devletin sancağını taşırsın:
     peşine düşen düşman orduları seni çoğu zaman kendi adamları sanıp geçer (İz sürmesi yüksek beyler fark
     edebilir; fark edilirse hile duyulur). */
(function(){
if(typeof window==='undefined'||window.__is235)return;window.__is235=1;
const R=Math.random;const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};const KA=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const I=()=>{const i=S.is235=S.is235||{m:{},s:null};i.m=i.m||{};return i;};
/* 221'e: muhbirli şehir ya da devlet haberleri kesin */
try{if(window.__bil221)window.__bil221.ek((e,m,t,L)=>{try{const M=I().m;const ks=Object.keys(M).map(c=>sahipOf(c));if(L.some(c=>M[c]||ks.indexOf(sahipOf(c))>=0))return Math.max(e,3);}catch(x){}return e;});}catch(e){}
function haftalik(){const M=I().m;for(const c of Object.keys(M)){if(S.para>=15){S.para-=15;}else{delete M[c];try{gunlukYaz(`🕵 ${CA(c)} muhbirine para ödeyemedin; işi bıraktı.`);}catch(e){}continue;}
  if(R()<.03){delete M[c];try{S.lordIliski[c]=Math.max(-100,((S.lordIliski||{})[c]||0)-10);}catch(e){}try{akisEkle(`🕵 ${CA(c)}'deki muhbirin yakalandı! Lord seni sordu (ilişki −10).`,'oyuncu');}catch(e){}continue;}
  try{const C=CITIES[c];const L=((S.npc169&&S.npc169.or)||[]).filter(p=>{const A=CITIES[p.from],B=CITIES[p.to];if(!A||!B)return false;const x=A.x+(B.x-A.x)*p.t,y=A.y+(B.y-A.y)*p.t;return Math.hypot(x-C.x,y-C.y)<15;});
   if(L.length){const p=L[0];try{akisEkle(`🕵 ${CA(c)} muhbirin yazdı: ${KA(p.kul)} ordusu (${p.sayi} kişi) ${CA(p.to)} yönüne gidiyor.`,'oyuncu');}catch(e){}}}catch(e){}}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S.gun%7===6)haftalik();
 const s=I().s;if(s&&S.gun>s.bit)I().s=null;
 if(S.kov218&&I().s){const iz=.25+R()*.1;if(R()>iz){const K=S.kov218;S.kov218=null;const a=S.aktif;if(a){a.durdu=false;try{zamanla();}catch(e){}}try{toast(`🏳 ${K.ad} sahte sancağına aldandı, yanından geçip gitti.`);}catch(e){}}
  else{try{itibarEkle(-20);}catch(e){}I().s=null;try{gunlukYaz('🏳 Sahte sancağın fark edildi! Hilen diğer sancaklara duyuldu.');}catch(e){}}}}catch(e){}return r;};}catch(e){}
window.__is235f={I,haftalik};
if(typeof document==='undefined'||!document.body)return;
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return x;
 if(S.panel==='han'&&!document.querySelector('#app [data-is235]')&&!S.ruya&&!S.hikayeKart&&!S.konusma&&!S.sohbet&&!S.tanis&&!S.duello&&!S.savas&&!S.kusatma&&!S.dugun&&!S.olum){const w=document.querySelector('#app .win');const ch=w&&(w.querySelector('.chips')||w.querySelector('h3'));const var_=I().m[S.sehir];
  if(ch)ch.insertAdjacentHTML('afterend',var_?`<p class="note" data-is235="1">🕵 Bu şehirde muhbirin var (haftalık 15 akçe) · <button class="chip" data-is235="birak">Bırak</button></p>`:`<button class="chip" data-is235="tut" style="margin:4px 0">🕵 Muhbir tut · haftalık 15 akçe (haberler kesinleşir)</button>`);}
 const h=document.getElementById('sd218h');if(h&&!h.querySelector('[data-is235]')){const s=I().s;h.insertAdjacentHTML('beforeend',`<button data-is235="sancak" class="${s?'on':''}" title="Sahte sancak">🏳</button>`);}
}catch(e){}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-is235]');if(!b||!b.dataset.is235||b.dataset.is235==='1')return;ev.preventDefault();ev.stopPropagation();const a=b.dataset.is235;
 if(a==='tut'){if(S.para<15){try{toast('15 akçen yok');}catch(e){}return;}S.para-=15;I().m[S.sehir]=S.gun;S.son={metin:`🕵 Hancının yeğeni artık senin gözün kulağın: ${ekTR(CA(S.sehir),'den')} ve ${KA(sahipOf(S.sehir))} topraklarından gelen haberler kesinleşecek.`,chg:[]};}
 else if(a==='birak'){delete I().m[S.sehir];}
 else if(a==='sancak'){if(I().s){I().s=null;try{toast('🏳 Kendi sancağını geri astın');}catch(e){}}else{I().s={bit:S.gun+7};try{toast('🏳 Yabancı sancak 7 gün: peşine düşenler seni kendinden sanabilir');}catch(e){}}}
 try{kaydet();}catch(e){}render();},true);
})();
