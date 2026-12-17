/* ================= ADIM 172: DÜNYAYA BAĞLI GÖREVLER — görevin hedefi haritada gerçekten durur =================
   • Haydut görevi: kabul edince o yolda gerçek bir çete belirir (altın halkalı). Onu yenince görev biter.
   • Kervan koruma (yeni): bir tüccarın kervanını komşu şehre götürürsün; kervan haritada seninle yürür, yolda baskın gelir.
   • Haritada görev hedefleri altın ünlemle işaretli. */
(function(){
if(typeof window==='undefined'||window.__dg172||typeof isUret!=='function')return;window.__dg172=1;
const f2=n=>(+n).toFixed(2);
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__dgTmp=fab(f);try{(0,eval)(ad+'=window.__dgTmp');}catch(e){}}
let _sd=987654;const R=()=>{_sd=(_sd+0x6D2B79F5)>>>0;let t=_sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
/* ---- görev üretimi: kervan koruma eklenir ---- */
bagla('isUret',f=>function(c){const l=f.apply(this,arguments);try{const K=komsular(c).filter(k=>!(typeof DENIZ_YOL!=='undefined'&&DENIZ_YOL.includes(yolAnahtar(c,k)))&&!(typeof denizOran==='function'&&denizOran(CITIES[c],CITIES[k])>=0.25));
 if(K.length){const k=K[Math.floor(R()*K.length)],gs=gunSayisi(c,k),veren=rnd(kulIsim(c).t),sayi=Math.max(10+Math.floor(R()*16),Math.round((typeof orduSay==='function'?orduSay():10)*0.6));
  l.push({id:'g'+S.gun+'_kv'+Math.floor(R()*1e6),tur:'kervan',veren:veren+' (tüccar)',sehir:c,hedef:k,sayi,odul:60+gs*12+Math.floor(R()*40),itibar:25,sure:gs*2+6,metin:`${ekle(CITIES[k].ad,'ye')} gidecek kervanımı koru; birlikte yola çıkalım. Yolda baskın olabilir.`});}}catch(e){}return l;});
/* ---- haydut görevi alınınca yolda gerçek çete ---- */
function ceteKur(g){try{const A=CITIES[g.yol[0]],B=CITIES[g.yol[1]];if(!A||!B)return;for(let i=0;i<6;i++){const t=0.35+R()*0.3,yan=(R()-0.5)*2.4,dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1;
  const x=A.x+dx*t-dy/L*yan,y=A.y+dy*t+dx/L*yan;if(typeof denizde==='function'&&denizde(x,y))continue;
  const id='cete_g'+(S.ceteSay=(S.ceteSay||0)+1);S.ceteler=S.ceteler||[];S.ceteler.push({id,c:g.yol[0],x:+x.toFixed(2),y:+y.toFixed(2),sayi:g.sayi,ad:rnd(haydutAdlar()),dog:S.gun,omur:(g.sure||25)+10,gorev:g.id});g.cete=id;if(typeof ceteSenkron==='function')ceteSenkron();return;}}catch(e){}}
bagla('gorevKabul',f=>function(id){const r=f.apply(this,arguments);try{const g=(S.gorevler||[]).find(x=>x.id===id);if(g&&g.tur==='haydut'&&!g.cete){ceteKur(g);g.metin=g.metin.replace('Yolda karşına çıkacaklar.','Çete haritada işaretli; yolda karşına çıkacaklar.');}}catch(e){}return r;});
/* görev bitince çetesi de dağılır; çete yenilince görev biter */
bagla('gorevBitir',f=>function(g){const r=f.apply(this,arguments);try{if(g&&g.cete&&typeof ceteSil==='function'){const C=(S.ceteler||[]).find(x=>x.id===g.cete);if(C&&!C.olu)ceteSil(g.cete);}}catch(e){}return r;});
bagla('ceteSil',f=>function(id){const C=(S.ceteler||[]).find(x=>x.id===id);const r=f.apply(this,arguments);try{if(C&&C.gorev){const g=(S.gorevler||[]).find(x=>x.id===C.gorev);if(g){const m=gorevBitir(g,`${g.veren} için ${C.ad} çetesini dağıttın.`);setTimeout(()=>{try{toast('📜 '+m.slice(0,120));}catch(e){}},600);}}}catch(e){}return r;});
/* ---- kervan koruma: yolculuk ---- */
const kvGorev=a=>a&&a.tur==='yol'&&(S.gorevler||[]).find(g=>g.tur==='kervan'&&g.sehir===a.from&&g.hedef===a.to&&!a.yer);
bagla('adim',f=>function(){try{const a=S&&S.aktif;if(a&&!a.durdu){const g=kvGorev(a);if(g&&!a.deniz){a.kvg=g.id;if(!a.kvBaskin&&a.p>=0.45){a.kvBaskin=1;const ad=rnd(haydutAdlar());
   S.enc={tip:'haydut',ad,sayi:g.sayi,metin:`Kervana baskın! ${ad} ve ${g.sayi} adamı arabaların önünü kesti. Tüccarlar sana bakıyor.`};S.kvSavas=g.id;
   a.durdu=true;clearInterval(TICK);UI.sekme='harita';kaydet();render();return;}}}}catch(e){}return f.apply(this,arguments);});
bagla('bitir',f=>function(){const a=S&&S.aktif;let g=null;try{g=kvGorev(a);}catch(e){}const r=f.apply(this,arguments);
 try{if(g&&(S.gorevler||[]).some(x=>x.id===g.id)){try{kazan('ticaret',8);kazan('taktik',4);}catch(e){}const m=gorevBitir(g,`Kervanı sağ salim ${ekle(CITIES[g.hedef].ad,'ye')} ulaştırdın; tüccarlar hakkını teslim etti.`);
  if(S.son&&S.son.metin)S.son.metin+=' '+m;else S.son={metin:m,chg:[]};render();}}catch(e){}return r;});
/* baskında yenilirsen kervan yağmalanır, görev düşer */
bagla('render',f=>function(){try{if(S&&S.kvSavas&&S.savas&&S.savas.sonuc){const id=S.kvSavas;S.kvSavas=null;if(['yenilgi','bozgun','kacis','cekilme'].includes(S.savas.sonuc)||S.savas.sonuc!=='zafer'){S.gorevler=(S.gorevler||[]).filter(x=>x.id!==id);try{itibarEkle(-5);gunlukYaz('Koruduğun kervan yağmalandı.');}catch(e){}setTimeout(()=>{try{toast('📜 Kervan yağmalandı; görev başarısız.');}catch(e){}},700);}}
 else if(S&&S.kvSavas&&!S.enc&&!S.savas&&!S.ikna&&!S.duello)S.kvSavas=null;}catch(e){}return f.apply(this,arguments);});
/* görev metni */
bagla('gorevMetni',f=>function(g){if(g&&g.tur==='kervan'){const kalan=g.son-S.gun;return `🐪 Kervanı ${ekle(CITIES[g.sehir].ad,'den')} ${ekle(CITIES[g.hedef].ad,'ye')} koru (${ekle(CITIES[g.sehir].ad,'den')} yola çık) · ödül ${g.odul} · <span style="color:${kalan<=3?'var(--red)':'var(--muted)'}">${kalan} gün kaldı</span>`;}
 let h=f.apply(this,arguments);try{if(g&&g.tur==='haydut'&&g.cete){const C=(S.ceteler||[]).find(x=>x.id===g.cete&&!x.olu);if(C)h=h.replace('yolundaki çeteyi dağıt',`yolundaki ${C.ad} çetesini dağıt (haritada ❗)`);}}catch(e){}return h;});
/* ---- haritada görev işaretleri ---- */
function isaretler(){let s='';const G=S.gorevler||[];const ip=(x,y)=>`<g transform="translate(${f2(x)} ${f2(y)})" pointer-events="none"><circle r="2.6" fill="#f2c75c" stroke="#3a2008" stroke-width=".35"/><text y="1.05" text-anchor="middle" font-size="3.1" font-weight="bold" fill="#3a2008" font-family="Georgia,serif">!</text></g>`;
 G.forEach(g=>{try{let x=null,y=null;
  if(g.tur==='haydut'&&g.cete){const C=(S.ceteler||[]).find(c=>c.id===g.cete&&!c.olu);if(C){s+=`<circle cx="${f2(C.x)}" cy="${f2(C.y)}" r="4.6" fill="none" stroke="#f2c75c" stroke-width=".55" stroke-dasharray="1.4 .8" class="hedefnabiz" pointer-events="none"/>`;x=C.x;y=C.y-5;}}
  else if(g.tur==='mektup'){const c=CITIES[g.hedef];x=c.x;y=c.y-6;}
  else if(g.tur==='mal'){const c=CITIES[g.sehir];x=c.x;y=c.y-6;}
  else if(g.tur==='kervan'){const c=CITIES[S.aktif&&S.aktif.kvg===g.id?g.hedef:g.sehir];x=c.x;y=c.y-6;}
  if(x!=null)s+=ip(x,y);}catch(e){}});
 /* korunan kervan senin yanında yürür */
 try{const a=S.aktif;if(a&&a.kvg&&typeof yolXY==='function'){const P=yolXY(a);s+=`<g transform="translate(${f2(P.x-3.2)} ${f2(P.y+2.2)}) scale(1.3)" pointer-events="none"><rect x="-2.1" y="-.9" width="3.2" height="1.6" rx=".5" fill="#6a4a26" stroke="#f2c75c" stroke-width=".2"/><circle cx="-1.4" cy=".9" r=".45" fill="#2a1a10"/><circle cx=".4" cy=".9" r=".45" fill="#2a1a10"/></g>`;}}catch(e){}
 return s;}
bagla('dunyaHTML',f=>function(){let h=f.apply(this,arguments);try{if(h.indexOf('<!--S1-->')>=0)h=h.replace('<!--S1-->',isaretler()+'<!--S1-->');}catch(e){}return h;});
window.__dg172={ceteKur,isaretler};
})();
