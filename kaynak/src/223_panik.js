/* ================= ADIM 223: ZİNCİRLEME PANİK =================
   Konuşlandırmadaki her bölgenin (sol kanat, ön merkez, sağ kanat, arka) ayrı morali var.
   · Her turda kayıplar ve düşmanın niyeti bölgeleri farklı sarsar: kanattan dolanma kanatları, ok yağmuru
     piyadeyi, yığın hücum merkezi vurur. İyi emir bütün bölgeleri toparlar, kötü emir sarsar.
   · Bölge morali 25'in altına düşerse o bölge DAĞILIR: içindeki birlikler savaşmaz, komşu bölgeler −15 sarsılır,
     kanat çökerse arka da −10 (zincirleme panik).
   · Sen (⚑) bir bölgedeysen o bölge daha geç dağılır (eşik 15) ve daha az sarsılır; yoldaşlar da biraz tutar.
   · 📯 Toparla: bir tur harcar; Hitabet ve Taktik şansı artırır, yorgunluk azaltır. Başarırsa bölge 45 moralle döner.
   · Aynı korku düşmanda da var: düşman morali 30'un altına inince safları çözülür, vuruşların +%15 etkili olur. */
(function(){
if(typeof window==='undefined'||window.__pn223)return;window.__pn223=1;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));const ZN=['sol','on','sag','arka'];
const KOM={sol:['on'],sag:['on'],on:['sol','sag','arka'],arka:['on']};
const AD={sol:'Sol kanat',on:'Ön merkez',sag:'Sağ kanat',arka:'Arka saf'};
function dolu(sv){const D=sv.diz217||{},o={};for(const u of ['piyade','okcu','suvari']){const z=D[u];if(z&&ZN.includes(z))(o[z]=o[z]||[]).push(u);}return o;}
function P(sv){if(!sv.pan223){const m=cl((S.asker&&S.asker.moral)||70,30,100);sv.pan223={m:{sol:m,on:m,sag:m,arka:m},k:{}};}return sv.pan223;}
function oran(){try{return orduOran();}catch(e){return {piyade:.5,okcu:.25,suvari:.25};}}
function kacanPay(sv){const p=sv.pan223;if(!p)return 0;const d=dolu(sv),o=oran();let f=0;for(const z in p.k)if(p.k[z]&&d[z])for(const u of d[z])f+=o[u]||0;return cl(f,0,.75);}
/* güç: dağılan birlikler savaşmaz; düşman çözülürse vuruş artar */
try{const _g=orduGucHam;orduGucHam=function(){let v=_g.apply(this,arguments);try{const sv=S&&S.savas;if(sv&&!sv.bitti&&sv.pan223){v*=1-kacanPay(sv);if((sv.dmoral||100)<30)v*=1.15;}}catch(e){}return v;};}catch(e){}
function guncelle(sv){const p=P(sv),d=dolu(sv),s=sv.son||{},D=sv.diz217||{};const kb=s.bk||0,top=Math.max(1,(S.asker&&S.asker.sayi||0)+kb);
 const taban=kb/top*120;const L=[];
 for(const z of ZN){if(!d[z]||p.k[z])continue;let dm=taban;
  if(s.n==='kanat'&&(z==='sol'||z==='sag'))dm*=1.6;if(s.n==='ok'&&d[z].includes('piyade'))dm*=1.3;if(s.n==='hucum'&&z==='on')dm*=1.5;if(s.n==='siper')dm*=.6;
  dm+=s.kotu?8:s.iyi?-6:1;if(D.sen===z)dm*=.6;else if(D.yoldas===z)dm*=.8;
  p.m[z]=cl(p.m[z]-dm,0,100);}
 for(const z of ZN){if(!d[z]||p.k[z])continue;const esik=D.sen===z?15:25;if(p.m[z]<esik){p.k[z]=1;L.push(z);}}
 for(const z of L){sv.kayit.push(`⚠ ${AD[z]} dağıldı! Askerler silahlarını atıp kaçıyor.`);try{S.asker.moral=cl(S.asker.moral-6,0,100);}catch(e){}
  for(const k of KOM[z])if(d[k]&&!p.k[k])p.m[k]=cl(p.m[k]-15,0,100);if((z==='sol'||z==='sag')&&d.arka&&!p.k.arka)p.m.arka=cl(p.m.arka-10,0,100);
  for(const k of ZN){if(!d[k]||p.k[k])continue;const e2=D.sen===k?15:25;if(p.m[k]<e2){p.k[k]=1;sv.kayit.push(`⚠ Panik yayıldı: ${AD[k]} de çözüldü!`);}}}
 if((sv.dmoral||100)<30&&!p.dc){p.dc=1;sv.kayit.push('🏳 Düşmanın safları çözülüyor! Vuruşların daha etkili.');}}
try{const _e=savasEmir2;savasEmir2=function(k){const sv=S.savas;const id0=sv&&sv.son?sv.son.id:0;const r=_e.apply(this,arguments);
 try{const s2=S.savas;if(s2&&s2.diz217&&s2.faz!=='konus'&&s2.son&&s2.son.id!==id0&&!s2.bitti)guncelle(s2);}catch(e){}return r;};}catch(e){}
function toparla(){const sv=S.savas;if(!sv||sv.bitti||!sv.pan223)return null;const p=sv.pan223,d=dolu(sv);
 const z=ZN.filter(z=>p.k[z]&&d[z]).sort((a,b)=>(a==='on'?-1:0)-(b==='on'?-1:0))[0];if(!z)return null;
 const sans=cl(.3+((S.beceri.hitabet||0)+(S.beceri.taktik||0))/2400-(sv.yor217||0)/250+((sv.diz217||{}).sen===z?.15:0),.1,.85);
 sv.tur=(sv.tur||0)+1;sv.yor217=cl((sv.yor217||0)+6,0,90);try{kazan('hitabet',3);}catch(e){}
 if(Math.random()<sans){p.k[z]=0;p.m[z]=45;sv.kayit.push(`📯 Borazanlar öttü, sancak kalktı: ${AD[z]} yeniden saf tuttu.`);try{S.asker.moral=cl(S.asker.moral+4,0,100);}catch(e){}}
 else{for(const k of ZN)if(d[k]&&!p.k[k])p.m[k]=cl(p.m[k]-5,0,100);sv.kayit.push(`📯 Toparlamaya çalıştın ama kaçanlar dinlemedi.`);}
 try{kaydet();}catch(e){}render();return true;}
window.__pn223f={guncelle,toparla,kacanPay,dolu};
/* ---------- savaş ekranında bölge moral çubukları + Toparla ---------- */
try{const _st=savasTamHTML;savasTamHTML=function(){let h=_st.apply(this,arguments);try{const sv=S.savas;if(sv&&sv.diz217&&sv.faz!=='konus'&&!sv.bitti){const p=P(sv),d=dolu(sv);
 const IK={sol:'⬅',on:'⬆',sag:'➡',arka:'⬇'};
 const bar=ZN.filter(z=>d[z]).map(z=>{const m=Math.round(p.m[z]),k=p.k[z];return `<span class="pn2z${k?' k':''}">${IK[z]}<i><u style="width:${k?100:m}%;background:${k?'#a02a20':m<40?'#e0604a':m<65?'#e8c25a':'#7ad48a'}"></u></i></span>`;}).join('');
 const kac=ZN.some(z=>p.k[z]&&d[z]);
 const s=`<div class="pn2st">${bar}${kac?'<button class="pn2b" data-pn223="1">📯 Toparla</button>':''}</div>`;
 if(h.indexOf('class="kn2st"')>=0)h=h.replace(/(<div class="kn2st">[\s\S]*?<\/span><\/div>)/,'$1'+s);}}catch(e){}return h;};}catch(e){}
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`.pn2st{display:flex;gap:5px;align-items:center;padding:0 6px;margin:1px 0 2px;font-size:11.5px;color:#f3e2b8}
.pn2z{flex:1;display:flex;align-items:center;gap:3px;min-width:0}.pn2z i{flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden;display:block}.pn2z u{display:block;height:100%}
.pn2z.k{animation:pn2y .8s infinite}@keyframes pn2y{50%{opacity:.35}}
.pn2b{flex:none;min-height:28px;padding:0 9px;border-radius:8px;border:1px solid #e8c25a;background:#6a2a14;color:#ffe6a8;font:inherit;font-weight:800;font-size:12px}`;document.head.appendChild(css);
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-pn223]');if(!b)return;ev.preventDefault();ev.stopPropagation();toparla();},true);
})();
