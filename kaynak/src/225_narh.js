/* ================= ADIM 225: KITLIKTA NARH, STOKÇULUK, EKMEK İSYANI =================
   · Senin şehrinde bir gıda kıtlığı başlayınca kart: 📜 Narh koy (fiyat tavanı; tüccar mal getirmez, stok erir,
     karaborsa güvenliği düşürür) · 🌾 Ambarları aç (hazineden akçe; kıtlık kısalır) · 🤷 Serbest bırak (fiyat uçar).
   · Kıtlık sürdükçe şehrin isyan riski birikir (serbestte hızlı, narhta yavaş, ambar açınca düşer).
     Risk 70'i geçince 🔥 Ekmek isyanı: ambarları aç / askerleri sal / bekle.
   · Stokçuluk: kıtlık olan şehirde heybende 50+ o gıdadan varsa halk fark eder. Kart: ucuza dağıt (nam ve halkın
     gönlü) · muhafız tut · umursama (ambarın basılabilir).
   · Başka şehirlerde de ekmek isyanları çıkar; haberi akışa düşer, şehrin refahı ve güvenliği sarsılır. */
(function(){
if(typeof window==='undefined'||window.__nr225)return;window.__nr225=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};const CDE=c=>{try{return ekle(CA(c),'de');}catch(e){return CA(c)+'\'de';}};const MA=g=>{try{return MALLAR[g].ad.toLowerCase();}catch(e){return g;}};
const yemek=g=>{try{return MALLAR[g].kat==='yemek';}catch(e){return false;}};
const N=()=>{const n=S.nr225=S.nr225||{narh:{},isyan:{},soruldu:{},muh:{},stok:{}};['narh','isyan','soruldu','muh','stok'].forEach(k=>n[k]=n[k]||{});return n;};
const benim=c=>{try{return sahipOf(c)==='oyuncu'&&S.mulk&&S.mulk[c];}catch(e){return false;}};
const node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
const H=(c,k,n)=>{try{window.__sh192&&window.__sh192.etki(c,k,n);}catch(e){}};
const kitlik=c=>(S.sok||[]).filter(s=>s.c===c&&yemek(s.g)&&(s.tip==='kitlik'||s.tip==='talep')&&s.son>S.gun);
const tavan=g=>MALLAR[g].b*1.02;
/* ---------- fiyat tavanı ---------- */
try{const _f=fiyat;fiyat=function(c,g){let v=_f.apply(this,arguments);try{const n=S&&S.nr225&&S.nr225.narh[c+'|'+g];if(n&&n>S.gun)v=Math.min(v,tavan(g));}catch(e){}return v;};}catch(e){}
/* ---------- kararlar ---------- */
function narhKoy(c,g){const n=N();n.narh[c+'|'+g]=S.gun+20;n.soruldu[c+'|'+g]=S.gun;try{gunlukYaz(`📜 ${CDE(c)} ${MA(g)} için narh koydun.`);}catch(e){}return `Kadı narhı ilan etti: ${MA(g)} artık en çok ${Math.ceil(tavan(g))} akçe. Tüccarlar homurdanıyor.`;}
function ambar(c,g){const n=N();const bedel=Math.round(150+((CITY_EK[c]||{}).b||2)*120);n.soruldu[c+'|'+g]=S.gun;
 if(S.para<bedel)return `Hazinede ${bedel} akçe yok; ambarlar kapalı kaldı.`;S.para-=bedel;S.pazar[c][g]=(S.pazar[c][g]||0)+Math.round(hedef(c,g)*.6);
 (S.sok||[]).forEach(s=>{if(s.c===c&&s.g===g)s.son=Math.min(s.son,S.gun+3);});n.isyan[c]=cl((n.isyan[c]||0)-30,0,100);H(c,'sadakat',6);
 return `Ambarlar açıldı (−${bedel} akçe). Ekmek kuyrukları kısaldı, halk adını hayırla anıyor.`;}
function serbest(c,g){N().soruldu[c+'|'+g]=S.gun;return 'Fiyatlara karışmadın. Tüccarlar keyifli; yoksul mahalleler söyleniyor.';}
function isyanSec(c,k){const n=N();n.isyan[c]=k==='bekle'?60:20;const M=S.mulk[c];
 if(k==='ambar'){const g=(kitlik(c)[0]||{}).g||'bugday';return ambar(c,g);}
 if(k==='asker'){if(M){M.garnizon=Math.max(10,Math.round(M.garnizon*.9));}S.korku=(S.korku||0)+8;H(c,'sadakat',-12);try{itibarEkle(-20);}catch(e){}return 'Askerler meydanı kılıçla boşalttı. Sokaklar sustu ama kimse unutmayacak.';}
 if(M)M.garnizon=Math.max(10,Math.round(M.garnizon*.85));H(c,'sadakat',-8);H(c,'refah',-8);return 'Ayaklananlar çarşıyı yağmaladı, birkaç asker linç edildi. Kendi kendine söndü ama bedeli ağır.';}
function dagit(c,g){const n=N();const m=S.stok[g]||0;const f=Math.max(1,Math.floor(MALLAR[g].b*.8));S.para+=m*f;S.pazar[c][g]=(S.pazar[c][g]||0)+m;S.stok[g]=0;n.stok[c]=S.gun;
 try{itibarEkle(10+Math.round(m/10));}catch(e){}H(c,'sadakat',4);try{window.__sh131&&window.__sh131.halk&&window.__sh131.halk(5);}catch(e){}return `${m} ${MALLAR[g].br||'birim'} ${MA(g)} ucuzdan halka dağıttın (+${m*f} akçe). Fırıncılar adını dua ile anıyor.`;}
/* ---------- günlük / haftalık ---------- */
let KART=null;
function gunluk(){const n=N();
 for(const k of Object.keys(n.narh)){if(n.narh[k]<=S.gun){delete n.narh[k];continue;}const [c,g]=k.split('|');if(S.pazar[c]&&S.pazar[c][g]>0)S.pazar[c][g]=Math.max(0,S.pazar[c][g]-Math.max(1,Math.round(S.pazar[c][g]*.03)));if(R()<.3)H(c,'guvenlik',-1);}
 for(const c of Object.keys(S.mulk||{})){if(!benim(c))continue;const K=kitlik(c);
  if(!K.length){n.isyan[c]=Math.max(0,(n.isyan[c]||0)-2);continue;}
  const narh=K.some(s=>(n.narh[c+'|'+s.g]||0)>S.gun);n.isyan[c]=cl((n.isyan[c]||0)+(narh?1.2:3.5),0,100);
  for(const s of K){const k=c+'|'+s.g;if(n.soruldu[k]&&S.gun-n.soruldu[k]<30)continue;if(!KART){if(node()){narhKoy(c,s.g);}else KART={t:'narh',c,g:s.g};}break;}
  if(n.isyan[c]>=70&&!KART){if(node())isyanSec(c,'ambar');else if(!(window.__kriz226&&window.__kriz226('isyan',{c})))KART={t:'isyan',c};}}
 const c=S.sehir;if(c&&!S.aktif){const K=kitlik(c);for(const s of K){if((S.stok[s.g]||0)>=50&&S.gun-(n.stok[c]||-99)>20&&!KART){n.stok[c]=S.gun;if(node())break;KART={t:'stok',c,g:s.g};break;}}}}
function haftalik(){const n=N();
 const c=S.sehir;if(c){const K=kitlik(c);for(const s of K){if((S.stok[s.g]||0)>=50&&(n.muh[c]||0)<S.gun&&R()<.25){const kay=Math.round(S.stok[s.g]*(.3+R()*.3));S.stok[s.g]-=kay;try{gunlukYaz(`🔥 Aç kalabalık ambarını bastı: ${kay} ${MA(s.g)} gitti.`);toast(`🔥 Ambarın basıldı: −${kay} ${MA(s.g)}`);}catch(e){}break;}}}
 const L=[...new Set((S.sok||[]).filter(s=>yemek(s.g)&&s.son>S.gun&&!benim(s.c)).map(s=>s.c))];
 for(const x of L){if(R()<.06){H(x,'refah',-6);H(x,'guvenlik',-8);try{akisEkle(`🔥 ${CDE(x)} ekmek isyanı: aç kalabalık fırınları bastı.`,'dunya');}catch(e){}}}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{gunluk();if(S.gun%7===2)haftalik();}catch(e){}return r;};}catch(e){}
window.__nr225f={narhKoy,ambar,serbest,isyanSec,dagit,kitlik,gunluk,haftalik};
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`#nr225{position:fixed;inset:0;z-index:9744;background:rgba(10,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#nr225 .k{width:100%;max-width:420px;background:#2a1d0e;border:1px solid #d49a3a;border-radius:14px;padding:14px;color:#f6e6c8;text-align:center}#nr225 h3{margin:0 0 6px;font-size:19px}#nr225 p{font-size:14.5px;line-height:1.45;margin:6px 0 12px}
#nr225 .b{display:flex;flex-direction:column;gap:7px}#nr225 .b button{min-height:48px;border-radius:11px;border:1px solid rgba(212,154,58,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}#nr225 .b button small{display:block;font-weight:600;font-size:11.5px;opacity:.75}`;document.head.appendChild(css);
const mesgul=()=>!!(S.savas||S.duello||S.olum||S.konusma||S.hikayeKart||S.esirSecim||S.kusatma||S.kov218||S.son||S.yk224||S.svn219||document.getElementById('bl208')||document.getElementById('sy220'));
function ov(h){let o=document.getElementById('nr225');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='nr225';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
function kartHTML(K){const c=K.c,g=K.g;const b=Math.round(150+((CITY_EK[c]||{}).b||2)*120);
 if(K.t==='narh')return `<div class="k"><h3>🌾 ${CDE(c)} kıtlık</h3><p>Pazara ${MA(g)} gelmiyor; fiyat her gün biraz daha çıkıyor. Kadı kapında: "Narh koyalım mı efendim?"</p><div class="b">
 <button data-nr="narh">📜 Narh koy<small>fiyat en çok ${Math.ceil(tavan(g))} akçe · tüccar getirmez, karaborsa doğar</small></button><button data-nr="ambar" ${S.para<b?'disabled':''}>🌾 Ambarları aç<small>−${b} akçe · kıtlık kısalır, halk sever</small></button><button data-nr="serbest">🤷 Serbest bırak<small>fiyat uçar · isyan riski hızla artar</small></button></div></div>`;
 if(K.t==='isyan')return `<div class="k"><h3>🔥 ${CDE(c)} ekmek isyanı</h3><p>Aç kalabalık fırınları basıyor, subaşının konağına taş atılıyor. Ne emredersin?</p><div class="b">
 <button data-nr="i_ambar">🌾 Ambarları aç<small>akçe · isyan söner, sadakat +</small></button><button data-nr="i_asker">⚔ Askerleri sal<small>korku + · sadakat −12 · nam −</small></button><button data-nr="i_bekle">⏳ Bekle, kendi söner<small>garnizon ve refah zarar görür</small></button></div></div>`;
 return `<div class="k"><h3>👀 Halk ambarına göz dikti</h3><p>Kıtlık var ve senin heybende ${S.stok[g]||0} ${MA(g)} duruyor. Çarşıda "Stokçu!" diye fısıldaşıyorlar.</p><div class="b">
 <button data-nr="dagit">🤲 Ucuza dağıt<small>taban fiyatın altında sat · nam ve halkın gönlü</small></button><button data-nr="muh" ${S.para<60?'disabled':''}>🛡 Muhafız tut<small>−60 akçe · 2 hafta ambar güvende</small></button><button data-nr="umur">🤷 Umursama<small>ambarın basılabilir</small></button></div></div>`;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{
 if(KART&&S&&S.ekran==='oyun'&&!mesgul())ov(kartHTML(KART));else if(!KART)ov(null);
 const pd=document.querySelector('.pzdur');if(pd&&S&&S.sehir){const K=kitlik(S.sehir);if(K.length&&!pd.querySelector('.nr2s')){const n=N();const s=K[0];const nh=(n.narh[S.sehir+'|'+s.g]||0)>S.gun;
  const sp=pd.querySelector('span');const h=`<span class="nr2s" style="color:#e8a24a">🌾 Kıtlık: ${MA(s.g)}${nh?` · narh ≤${Math.ceil(tavan(s.g))}`:''}</span>`;if(sp)sp.outerHTML=h;else pd.insertAdjacentHTML('beforeend',' · '+h);}}
}catch(e){}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-nr]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 const K=KART;KART=null;ov(null);if(!K)return;const v=b.dataset.nr;let m='';
 if(v==='narh')m=narhKoy(K.c,K.g);else if(v==='ambar')m=ambar(K.c,K.g);else if(v==='serbest')m=serbest(K.c,K.g);
 else if(v.startsWith('i_'))m=isyanSec(K.c,v.slice(2));else if(v==='dagit')m=dagit(K.c,K.g);
 else if(v==='muh'){S.para-=60;N().muh[K.c]=S.gun+14;m='İki iri yarı bekçi ambarının önüne dikildi.';}else m='Fısıltılara kulak asmadın.';
 if(m)S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();},true);
})();
