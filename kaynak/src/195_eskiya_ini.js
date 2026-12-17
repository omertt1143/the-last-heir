/* ================= ADIM 195: EŞKIYA İNLERİ (Bannerlord'daki "hideout" gibi) =================
   Haritadaki haydut kampları artık birer EŞKIYA İNİ. İn yaşadıkça:
     · yakındaki şehrin güvenliği ve refahı her hafta düşer, çevreye yeni çeteler salar.
   İne gelince:
     🌙 Gece baskını: seçme adamlarınla sessizce girersin. Nöbetçilerle teke tek dövüşürsün, sonunda reis çıkar.
        Yanına aldığın her 4 asker bir nöbetçiyi sessizce halleder (en çok 3); en az bir nöbetçi ve reis sana kalır.
     ⚔ Ordunla saldır: eski meydan savaşı.
   İn temizlenince: yağma, kurtarılan esirler (acemi asker olur), itibar, lordun gönlü, şehrin güvenliği.
   İn 50 gün boş kalır, sonra başka bir reis yerleşir. */
(function(){
if(typeof window==='undefined'||window.__in195||typeof YER==='undefined')return;window.__in195=1;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shAd=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const BOS=50;
try{YER_TUR_AD.kamp='Eşkıya ini';YER_IK.kamp=YER_IK.kamp||'🏕';}catch(e){}
function IN(){return S.in195=S.in195||{};}
function reisAd(Y,o){const b=String(Y.ad||'').split(' kampı')[0];const r=b.replace(/['’]?n?[ıiuü]n$/,'');return o&&o.nesil?((kulIsim(Y.c).h[(hsh('rs'+Y.id+o.nesil))%kulIsim(Y.c).h.length])||r):r;}
function bilgi(Y){const I=IN();let o=I[Y.id];if(!o)o=I[Y.id]={sayi:Y.sayi,temiz:null,nesil:0,yen:0};
 if(o.temiz!=null&&(S.gun||0)-o.temiz>=BOS){o.temiz=null;o.nesil++;o.sayi=Math.round(Y.sayi*0.8);}return o;}
const aktifMi=Y=>bilgi(Y).temiz==null;
const inler=()=>Object.values(YER).filter(Y=>Y.tur==='kamp');
function sh(){return window.__sh192;}
/* ---- haftalık etki ---- */
function haftalik(){inler().forEach(Y=>{if(!aktifMi(Y))return;const o=bilgi(Y);
  try{const H=sh();if(H){H.etki(Y.c,'guvenlik',-2);H.etki(Y.c,'refah',-1);}}catch(e){}
  if(o.sayi<Y.sayi*1.6&&Math.random()<0.5)o.sayi+=1+Math.floor(Math.random()*3);
  try{if(Math.random()<0.3&&typeof ceteYeni==='function'){const C=ceteYeni(Y.c,true);if(C){S.ceteler=S.ceteler||[];C.x=+(Y.x+(Math.random()-.5)*3).toFixed(2);C.y=+(Y.y+(Math.random()-.5)*3).toFixed(2);S.ceteler.push(C);ceteSenkron();}}}catch(e){}});}
/* ---- in ekranı ---- */
function adamSay(){return Math.min(12,(S.asker&&S.asker.sayi)||0);}
function nobetSay(Y){const o=bilgi(Y);const n=o.sayi<=15?2:o.sayi<=30?3:4;return Math.max(1,n-Math.min(3,Math.floor(adamSay()/4)));}
function inHTML(Y){const o=bilgi(Y),c=Y.c,reis=reisAd(Y,o);let g=null;try{g=sh()&&sh().H(c).guvenlik;}catch(e){}
 const bg=`background-image:linear-gradient(180deg,rgba(0,0,0,.05),rgba(10,6,3,.85)),url(kart/mekan/eskiya_ini.jpg),url(kart/savas/arazi_orman.jpg)`;
 if(!aktifMi(Y)){const kal=BOS-((S.gun||0)-o.temiz);
  return `<div class="win in195"><div class="in-res" style="${bg}"><small>📍 ${esc2(shAd(c))} yakınları · Eşkıya ini</small><b>🏕 Boş in</b></div>
  <div class="tx"><p>Kül olmuş ocaklar, devrik çadır direkleri. Burayı sen temizledin; yollar şimdilik güvende. Yaklaşık ${Math.max(1,kal)} gün sonra başka bir reis yerleşebilir.</p></div>
  <div class="chips"><button class="chip exit" data-a="yerSec" data-k="devam">↩ Yoluna devam</button></div></div>`;}
 const adam=adamSay(),nb=nobetSay(Y),canAz=(S.can??100)<30;
 return `<div class="win in195"><div class="in-res" style="${bg}"><small>📍 ${esc2(shAd(c))} yakınları · Eşkıya ini</small><b>🏕 ${esc2(Y.ad)}</b></div>
 <div class="in-bil"><span>👥 ~${o.sayi} eşkıya</span><span>👑 Reis: <b>${esc2(reis)}</b></span>${g!=null?`<span>🛡 ${esc2(shAd(c))} güvenliği ${Math.round(g)}</span>`:''}</div>
 <p class="in-not">Çeteler bu inden çıkıyor; durdukça şehrin güvenliği düşer.</p>
 <div class="chips">
 <button class="chip" data-in195="baskin" data-id="${Y.id}" ${canAz?'disabled':''}>🌙 Gece baskını<small>${canAz?'Canın çok az; önce iyileş.':`${adam?`Yanına ${adam} seçme adam alırsın; nöbetçileri onlar susturur. `:'Tek başına girersin. '}Sana ${nb} nöbetçi ve reis kalır.`}</small></button>
 <button class="chip" data-a="yerSec" data-k="saldir">⚔ Ordunla saldır<small>${S.asker&&S.asker.sayi?`Ordun ${Math.floor(S.asker.sayi)} kişi; meydan savaşı.`:'Ordun yok.'}</small></button>
 <button class="chip" data-a="yerSec" data-k="gozetle">👁 Gözetle, uzaklaş<small>İz sürme becerin artar.</small></button>
 <button class="chip exit" data-a="yerSec" data-k="devam">↩ Yoluna devam</button></div></div>`;}
function baskin(id){const Y=YER[id];if(!Y||!aktifMi(Y)||!window.__sd180)return;const o=bilgi(Y);const nb=nobetSay(Y);
 const T=['kalkan','mizrak','kalkan','mizrak'].slice(0,nb).concat(['komutan']);
 const AD=['Uyuklayan nöbetçi','Bıçaklı gözcü','Kapı bekçisi','Mızraklı haydut'];const IM=['cp_c_bekci','cp_c_kolcu','cp_c_bekci','cp_c_tufekli'];
 S.yerOlay=null;
 window.__sd180.basla({mod:'in195',c:id,reis:reisAd(Y,o),dizi:T,adlar:T.map((t,i)=>t==='komutan'?'Reis '+reisAd(Y,o):AD[i]),img:T.map((t,i)=>t==='komutan'?'cp_c_sagkol':IM[i]),set:'kabadayi',bg:'kart/savas/arazi_orman.jpg'});}
function temizle(Y,ordu){const o=bilgi(Y),c=Y.c;o.temiz=S.gun||0;
 const para=Math.round(o.sayi*6+70+Math.random()*60);S.para+=para;let m=` Yağma sandıklarından ${para} akçe çıktı.`;
 if(Math.random()<0.4){S.stok=S.stok||{};S.stok.mucevher=(S.stok.mucevher||0)+1;m+=' Bir kesede mücevher buldun.';}
 const esir=3+Math.floor(Math.random()*5);let kap=0;try{kap=Math.max(0,cap()-S.asker.sayi);}catch(e){}const al=Math.min(esir,kap);
 if(al>0){try{askerEkle('acemi',al);m+=` Zincirdeki ${esir} esiri çözdün; ${al} tanesi sana katıldı.`;}catch(e){}}else m+=` Zincirdeki ${esir} esiri çözdün; köylerine döndüler.`;
 try{itibarEkle(ordu?8:15);}catch(e){}try{S.lordIliski[c]=cl((S.lordIliski[c]||0)+8,0,100);}catch(e){}
 try{const H=sh();if(H){H.etki(c,'guvenlik',15);H.etki(c,'refah',4);}}catch(e){}
 try{window.__nf193&&window.__nf193.nEkle(3);}catch(e){}
 try{akisEkle(`🏕 ${shAd(c)} yakınlarındaki eşkıya ini temizlendi; yollar rahatladı.`,'olay');}catch(e){}
 return m;}
window.__dalBitir_in195=function(D,neden,p){const Y=YER[D.c];try{S.can=cl(Math.round(D.can*100),5,100);kazan('dovus',4+D.olu*3);}catch(e){}
 let m,res;
 if(neden==='hepsi'&&Y){m=`Reis ${D.reis} dizlerinin üstüne çöktü; adamları karanlığa kaçıştı. İn senin.`+temizle(Y,false);res='zafer';}
 else if(neden==='cekil'){m=`Karanlıkta geri çekildin; ${D.olu} kişiyi yere sermiştin. Reis bu gece tetikte olacak.`;res='cekil';if(Y)bilgi(Y).sayi+=1;}
 else{const k=Math.min(S.para||0,Math.round((S.para||0)*0.2));S.para=(S.para||0)-k;m=`Reisin adamları seni yere serdi; kesene el koyup ormana attılar. ${D.olu} kişiyi düşürmüştün.${k?` −${k} akçe.`:''}`;res='yenilgi';if(Y)bilgi(Y).sayi+=3;}
 S.son=null;window.__in195son={m,res,id:D.c};
 try{if(S.aktif){S.aktif.durdu=true;}}catch(e){}
 try{kaydet();}catch(e){}render();};
function sonucHTML(R){return `<div id="in195s"><div class="nf-cagri"><div class="nf-cres" style="background-image:url(kart/mekan/${R.res==='zafer'?'sonuc_zafer':'sonuc_yenilgi'}.jpg);background-size:cover;background-position:center"></div><small>Eşkıya ini</small><b>${R.res==='zafer'?'🏕 İn temizlendi':R.res==='cekil'?'↩ Geri çekildin':'☠ Yenildin'}</b><p>${esc2(R.m)}</p><div class="sy-btn2"><button data-in195="tamam">Tamam</button><span></span></div></div></div>`;}
/* ordu savaşı ile alınırsa da in temizlenir */
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__inTmp=fab(f);try{(0,eval)(ad+'=window.__inTmp');}catch(e){}}
bagla('kampGanimet',f=>function(){const a=S.aktif,id=a&&a.kampSaldiri,Y=id&&YER[id];const r=f.apply(this,arguments);try{if(Y&&Y.tur==='kamp'&&aktifMi(Y))return r+temizle(Y,true);}catch(e){}return r;});
bagla('yerHTML',f=>function(){try{const O=S.yerOlay,Y=O&&YER[O.id];if(Y&&Y.tur==='kamp'&&!O.cevap)return inHTML(Y);}catch(e){}return f.apply(this,arguments);});
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&(S.gun||0)%7===0)haftalik();}catch(e){}return r;});
bagla('render',f=>function(){const r=f.apply(this,arguments);try{const R=window.__in195son;let el=document.getElementById('in195s');if(R&&!S.dal&&!S.duello){if(!el){document.body.insertAdjacentHTML('beforeend',sonucHTML(R));}}else if(el&&!R)el.remove();}catch(e){}return r;});
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-in195]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();
 const k=b.dataset.in195;
 if(k==='baskin')return baskin(b.dataset.id);
 if(k==='tamam'){window.__in195son=null;const el=document.getElementById('in195s');if(el)el.remove();try{if(S.aktif){S.aktif.durdu=false;zamanla();}}catch(e){}try{render();}catch(e){}}},true);
window.__in195={IN,bilgi,aktifMi,inler,haftalik,baskin,temizle,nobetSay};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent=`
.in195 .in-res{height:19vh;border-radius:12px;background-size:cover,cover,cover;background-position:center;display:flex;flex-direction:column;justify-content:flex-end;padding:10px 12px;margin-bottom:6px}
.in195 .in-res b{font-size:20px;color:#f6e7c4;text-shadow:0 2px 6px #000}.in195 .in-res small{color:#e8c25a;font-size:12px;text-shadow:0 1px 4px #000}
.in195 .chips{margin-top:4px}.in195 .in-not{font-size:13px;margin:4px 2px;opacity:.85}.in195 .in-bil{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}.in195 .in-bil span{background:rgba(0,0,0,.35);border:1px solid rgba(232,194,90,.4);border-radius:9px;padding:3px 8px;font-size:12.5px;color:#f1dfb4}
#in195s{position:fixed;inset:0;z-index:9650;display:flex;justify-content:center;align-items:center;background:rgba(8,5,3,.78)}`;document.head.appendChild(st);}
})();
