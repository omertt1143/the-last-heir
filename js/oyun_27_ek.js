/* ===== EK 27: kaçışta süre baskısı, asker terfi düğmeleri büyük ===== */
(function(){try{if(typeof document==='undefined'||window.__ek27)return;window.__ek27=1;
const st=document.createElement('style');st.textContent='.kc-sure{margin:6px 0;height:9px;border-radius:5px;background:#2a1a0c;overflow:hidden}.kc-sure i{display:block;height:100%;background:#e0584a}.kc-yz{text-align:center;font-weight:800;color:#e8c25a;font-size:13px;margin-top:4px}.terfiler{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.terfiler .mini{min-height:54px;padding:8px 6px;font-size:15px;line-height:1.2;border-radius:12px;border:1.5px solid rgba(224,179,84,.7);background:linear-gradient(160deg,#3d2a12,#1f1409);color:#f3e2b8;font-weight:700;white-space:normal}.terfiler .mini:disabled{opacity:.45}';document.head.appendChild(st);
/* yankesici kaçışı: peşindekiler yaklaşırken sokak seçmek için kısa süre var */
let son=null,t0=0;
setInterval(()=>{try{const L=document.querySelector('.sy-sokaklar');if(!L){son=null;return;}
 if(L!==son){son=L;t0=performance.now();const h=document.createElement('div');h.innerHTML='<div class="kc-sure"><i style="width:100%"></i></div><div class="kc-yz">Peşindekiler yaklaşıyor, çabuk seç!</div>';L.parentNode.insertBefore(h,L);}
 const sure=Math.min(8000,4500+(((S.beceri&&S.beceri.izsurme)||0)*6));const g=performance.now()-t0;const bar=L.parentNode.querySelector('.kc-sure i');if(bar)bar.style.width=Math.max(0,100-g/sure*100)+'%';
 if(g>=sure){const B=[...L.querySelectorAll('[data-sy="h"]')].filter(b=>!b.disabled);if(B.length){const b=B[Math.floor(Math.random()*B.length)];son=null;b.click();}}}catch(e){}},200);

/* evden kaçış: ev halkı uyanınca karar vermek için kısa süre var */
let son2=null,u0=0;
setInterval(()=>{try{const b0=document.querySelector('[data-sz="evkac"]');if(!b0){son2=null;return;}const P=b0.parentNode;
 if(P!==son2){son2=P;u0=performance.now();const h=document.createElement('div');h.innerHTML='<div class="kc-sure"><i style="width:100%"></i></div><div class="kc-yz">Ayak sesleri yaklaşıyor, çabuk karar ver!</div>';P.parentNode.insertBefore(h,P);}
 const sure=Math.min(8000,5000+(((S.beceri&&S.beceri.izsurme)||0)*6));const g=performance.now()-u0;const bar=P.parentNode.querySelector('.kc-sure i');if(bar)bar.style.width=Math.max(0,100-g/sure*100)+'%';
 if(g>=sure){const B=[...P.querySelectorAll('[data-sz="evkac"]')].filter(b=>!b.disabled);if(B.length){son2=null;B[Math.floor(Math.random()*B.length)].click();}}}catch(e){}},200);
}catch(e){}})();

/* ===== EK 27b: görsel bağları ===== */
(function(){try{if(window.__ek27b)return;window.__ek27b=1;const U=['acemi','azap','okcu','akinci','yeniceri','kemankes','sipahi'];
let c='.terfiler .mini[data-u],.o173p[data-u]{background-repeat:no-repeat;background-size:44px 44px;background-position:6px 50%;padding-left:56px!important;text-align:left}';
U.forEach(u=>{c+='.terfiler .mini[data-u="'+u+'"],.o173p[data-u="'+u+'"]{background-image:url(kart/terfi/'+u+'.webp)}';});
c+='[data-sh200="mulk"] i{font-size:0!important;background:url(kart/ikon/mulk.webp) center/cover no-repeat,rgba(20,12,6,.75)}';
c+='.sy-sonuc .sy-buyukik{font-size:0;width:120px;height:120px;margin:0 auto 4px;border-radius:12px;border:2px solid #6b4a1f;background:url(kart/cep/kacis4.jpg) no-repeat;background-size:480px 120px}';
c+='.sy-sonuc.iyi .sy-buyukik{background-position:0 0}.sy-sonuc.kotu .sy-buyukik{background-position:-360px 0}';
c+='.sy-olay.k::before{content:"";display:block;width:120px;height:120px;margin:0 auto 6px;border-radius:12px;border:2px solid #6b4a1f;background:url(kart/cep/kacis4.jpg) -240px 0/480px 120px no-repeat}';
c+='#kr226 .k::before{content:"";display:block;height:92px;margin:0 0 8px;border-radius:10px;background:url(kart/ikon/kriz.webp) center/cover no-repeat;border:1px solid rgba(224,96,58,.5)}';
c+='#kr226 .k.kt-veba::before{background-image:url(kart/ikon/liman.webp)}#kr226 .k.kt-isyan::before{background-image:url(kart/ikon/isyan.webp)}#kr226 .k.kt-yara::before{background-image:url(kart/ikon/yara.webp);background-color:#fff}';
const s=document.createElement('style');s.textContent=c;document.head.appendChild(s);}catch(e){}})();

/* savaş: haberci/nutuk penceresi gösterilmez, savaş doğrudan izlenir */
(function(){try{if(window.__ek27c)return;window.__ek27c=1;setInterval(()=>{try{const sv=(typeof S!=='undefined'&&S)?S.savas:null;if(!sv||!sv.rapor||!sv.rapor.giris||sv.rapor.duel)return;const b=document.querySelector('.srov [data-k="tamam"]');if(b)b.click();}catch(e){}},120);}catch(e){}})();

/* savaş ekranı: bilgi yazıları kaldırıldı, düğmeler küçük ve altta */
(function(){try{if(window.__ek27d)return;window.__ek27d=1;const s=document.createElement('style');s.textContent='.tv243fs>.tvhu,.tv243fs .tvhd{display:none!important}.tv243fs>.tvha{gap:3px!important;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 6px)!important}.tv243fs .tvha .tvhx{display:flex!important;gap:5px}.tv243fs .tvha .tvhx button,.tv243fs .tvha>button{min-height:34px!important;height:34px!important;font-size:12px!important;padding:2px 6px!important;white-space:nowrap}.tv243fs .tvha .tvhx button small,.tv243fs .tvha>button small{display:none!important}.tv243fs .tvha .bvact button{min-height:42px!important;font-size:13px!important;padding:2px 4px!important}';document.head.appendChild(s);}catch(e){}})();

(function(){try{if(window.__ek27e)return;window.__ek27e=1;const s=document.createElement('style');s.textContent='.tv243fs .tvha .tvhx button,.tv243fs .tvha>button{min-height:28px!important;height:28px!important;font-size:11px!important;padding:0 6px!important;border-radius:8px!important}.tv243fs .tvha .tvhx{gap:4px!important}.tv243fs>.tvha{gap:2px!important;padding:2px 6px calc(env(safe-area-inset-bottom,0px) + 4px)!important}.tv243fs .tvha .bvact button{min-height:38px!important;font-size:12px!important}.tv243fs .tvha .svkendin button{min-height:28px!important;height:28px!important;padding:0 4px!important}';document.head.appendChild(s);}catch(e){}})();
;(function __dt280(){
if(typeof window==='undefined'||window.__dt280||typeof duelloCevap!=='function')return;window.__dt280=1;
const OGR=['ogretici','ogrreis'];
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__dtTmp280=fab(f);try{(0,eval)(ad+'=window.__dtTmp280');}catch(e){}}
const aktif=d=>d&&!d.bitti&&!OGR.includes(d.tip);
const KISI={sabir:['🐢','Sabırlı','kalkanının ardında bekler; sen de sabırla gardını kır'],saldir:['🔥','Saldırgan','arka arkaya vurur, hamle süresi kısa; nefesin çabuk gider'],sinsi:['🎭','Sinsi','bazen yönünü son anda değiştirir; gözünü kılıçtan ayırma']};
const hash=s=>{let h=7;s=String(s||'');for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;};
const silahT=()=>{try{const w=S.donanim&&S.donanim.silah;return w?w.t:null;}catch(e){return null;}};
const salKeys=()=>Object.keys(HAMLE2).filter(k=>HAMLE2[k].k==='sal');
const korKeys=()=>Object.keys(HAMLE2).filter(k=>HAMLE2[k].k==='kor');
/* 1) rakip tipleri */
bagla('duelloBaslat',f=>function(o){let kisi=null;try{if(o&&!OGR.includes(o.tip)&&o.tip!=='turnuva'){kisi=[null,'sabir','saldir','sinsi'][hash(o.ad)%4];if(kisi==='saldir')o=Object.assign({},o,{sure:(o.sure||3.5)*0.88});else if(kisi==='sabir')o=Object.assign({},o,{sure:(o.sure||3.5)*1.1});}}catch(e){}
 const r=f.call(this,o);try{if(S.duello&&kisi)S.duello.kisi280=kisi;}catch(e){}return r;});
bagla('duelloSec',f=>function(){let k=f.apply(this,arguments);try{const d=S.duello;if(!aktif(d)||d.karsi||!d.kisi280)return k;
 if(d.kisi280==='saldir'&&HAMLE2[k].k!=='sal'&&Math.random()<.5){const L=salKeys();k=L[Math.floor(Math.random()*L.length)];}
 else if(d.kisi280==='sabir'&&HAMLE2[k].k==='sal'&&Math.random()<.4){const L=korKeys();if(L.length)k=L[Math.floor(Math.random()*L.length)];}}catch(e){}return k;});
let FT=null;
bagla('duelloSaat',f=>function(){const r=f.apply(this,arguments);try{clearTimeout(FT);const d=S.duello;if(aktif(d)&&d.kisi280==='sinsi'&&!d.karsi&&(d.hamle==='sol'||d.hamle==='sag')&&Math.random()<.35){const t=d.tur;FT=setTimeout(()=>{const x=S&&S.duello;if(!x||x.bitti||x.tur!==t||x.faz!=='sec')return;x.hamle=x.hamle==='sol'?'sag':'sol';x.yaniltti=t;try{toast('🎭 Sahte hamle! Yönünü değiştirdi.');}catch(e){}render();},Math.max(500,d.sure*1000*.42));}}catch(e){}return r;});
/* 2) silah farkı + 5) kol yarası */
bagla('duelloCevap',f=>function(c){const d=S.duello;if(!aktif(d)||d.faz!=='sec')return f.apply(this,arguments);
 const h0=d.hamle,w=silahT(),yaraKol=d.yaraKol280;
 const r=f.apply(this,arguments);
 try{const A=d.anim;if(!A||A.id!==d.tur)return r;const vurus=c==='vsol'||c==='vsag';let ek='';
  if(vurus&&A.vur>0&&yaraKol&&((c==='vsol'&&yaraKol==='sol')||(c==='vsag'&&yaraKol==='sag'))){A.vur-=1;d.kalan+=1;ek+=' 🩸 Yaralı kolun darbeyi zayıflattı.';}
  if(vurus&&A.vur>0&&w){
   if((w==='balta'||w==='cifte')&&A.vt==='agir'){A.vur+=1;d.kalan=Math.max(0,d.kalan-1);ek+=' 🪓 Çift elli ağırlık darbeyi büyüttü.';}
   if(w==='gurz'&&A.vt==='agir'&&d.sonraki!=='acik'){d.sonraki='acik';ek+=' 🔨 Gürz sarstı, dengesi bozuldu! 💫';}
   if((w==='pala'||w==='yatagan')&&A.vt==='hafif'&&d.kombo===2){A.vur+=1;d.kalan=Math.max(0,d.kalan-1);d.kombo=0;ek+=' ⚡ Seri kesiş: erken kombo!';}
  }
  if(vurus&&w==='mizrak'&&A.vt==='hafif'&&d.nefes!=null){d.nefes=Math.min(d.nefesMax,d.nefes+4);}
  if(vurus&&(w==='balta'||w==='cifte')&&A.vt==='hafif'&&d.nefes!=null){d.nefes=Math.max(0,d.nefes-4);}
  if(A.yedi>0&&A.t==='yedi'&&(h0==='sol'||h0==='sag')&&!d.yaraKol280&&Math.random()<.5){d.yaraKol280=h0;ek+=' 🩸 '+(h0==='sol'?'Sol':'Sağ')+' kolun yaralandı!';}
  if(ek){A.m+=ek;if(d.kayit&&d.kayit[0])d.kayit[0]+=ek;A.vur=Math.max(0,A.vur);render();}
 }catch(e){if(window.console)console.error('dt280',e);}
 return r;});
/* 4) seyirci (arena) */
bagla('duelloBitir',f=>function(z){const d=S.duello;const r=f.apply(this,arguments);try{if(d&&d.tip==='arena'&&!d.seyirci280){d.seyirci280=1;const o=d.canMax?d.can/d.canMax:0;let t;
  if(z&&o>=.6){itibarEkle(2);halkGonulEkle(S.sehir,3);t='👏 Meydan seni alkışladı: temiz ve zarif bir galibiyetti. (nam +2, halkın gönlü +3)';}
  else if(z){halkGonulEkle(S.sehir,1);t='👏 Seyirciler zor bir galibiyete ayakta tezahürat etti. (halkın gönlü +1)';}
  else{t='😶 Seyirciler sessizce dağıldı; ama cesaretini gördüler.';}
  d.sonMetin+=' '+t;}}catch(e){}return r;});
/* 3) yenilene karar + ekran bilgileri */
const KARARLI=d=>d&&d.bitti&&d.zafer&&!['ogretici','ogrreis','turnuva','arena','meydan','saf'].includes(d.tip)&&!d.karar280;
bagla('duelloHTML',f=>function(){let h=f.apply(this,arguments);try{const d=S.duello;if(!d)return h;
 if(aktif(d)){const kk=d.kisi280&&KISI[d.kisi280];let ch='';if(kk)ch+=`<span class="d280c">${kk[0]} ${kk[1]}</span>`;if(d.yaraKol280)ch+=`<span class="d280c y">🩸 ${d.yaraKol280==='sol'?'Sol':'Sağ'} kol yaralı</span>`;
  if(ch)h=h.replace(/(<div class="dsahne)/,'<div class="d280bar">'+ch+'</div>$1');}
}catch(e){}return h;});
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-d280]');if(!b)return;e.preventDefault();e.stopPropagation();const d=S&&S.duello;if(!KARARLI(d))return;const k=b.getAttribute('data-d280');d.karar280=k;let t;
 try{if(k==='af'){itibarEkle(3);halkGonulEkle(S.sehir,4);t=`${d.ad} dizlerinin üstünde kaldı; onu bağışladın. Çevredekiler bunu konuşacak. (nam +3, halkın gönlü +4)`;}
 else if(k==='esir'){const f=Math.max(25,Math.round((d.odul||60)*0.8+20));S.para+=f;korkuEkle(3);t=`${d.ad}'ı esir aldın; adamları fidye olarak ${f} akçe gönderdi. (korku +3)`;}
 else{korkuEkle(8);halkGonulEkle(S.sehir,-4);t=`${d.ad}'ı öldürdün. Haber hızla yayıldı; seni görenler yol veriyor ama gözlerini kaçırıyor. (korku +8, halkın gönlü −4)`;}}catch(x){}
 d.sonMetin+=' '+t;try{kaydet();}catch(x){}
 const ov=document.getElementById('s134');if(ov){const kr=ov.querySelector('.d280kr');if(kr)kr.remove();const p=ov.querySelector('.s134c p');if(p)p.textContent+=' '+t;const tb=ov.querySelector('#s134b');if(tb)tb.style.display='';}
 render();},true);
try{new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(!n||n.id!=='s134')return;const d=S&&S.duello;if(!KARARLI(d))return;const tb=n.querySelector('#s134b');if(!tb)return;const kr=document.createElement('div');kr.className='d280kr';kr.innerHTML='<b>Yenilene ne yapacaksın?</b><button data-d280="af">🤝 Bağışla<small>halk sever, nam artar</small></button><button data-d280="esir">⛓ Esir al<small>fidye akçesi, biraz korku</small></button><button data-d280="oldur">🗡 Öldür<small>korku artar, halk huysuzlanır</small></button>';tb.style.display='none';tb.parentNode.insertBefore(kr,tb);}));}).observe(document.body,{childList:true});}catch(e){}
const st=document.createElement('style');st.textContent='.d280bar{display:flex;gap:4px;flex-direction:column;align-items:flex-start;position:absolute;left:6px;top:6px;z-index:5;pointer-events:none}.d280c{background:rgba(26,18,10,.78);color:#f3e2b8;border:1px solid rgba(217,180,90,.6);border-radius:10px;padding:2px 8px;font-size:11px;font-weight:700}.d280c.y{color:#ffb3a6;border-color:#c85a4a}.d280kr{display:flex;flex-direction:column;gap:6px;margin-top:8px}.d280kr b{color:#f3e2b8;font-size:13px}.d280kr button{min-height:44px;border-radius:10px;border:1px solid #c9a24a;background:linear-gradient(160deg,#3a2614,#1c120a);color:#f3e2b8;font:inherit;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2px 6px}.d280kr small{font-weight:400;font-size:10px;opacity:.8}';document.head.appendChild(st);
})();
;(function __poz281(){
if(typeof window==='undefined'||window.__poz281||typeof rakipSVG!=='function')return;window.__poz281=1;
const gor={},tut=window.__poz281t=[];
const f=rakipSVG;
try{window.__pTmp281=function(){const o=f.apply(this,arguments);try{const m=String(o).match(/kart\/duel\/([a-z0-9]+)_\d\.webp/);if(m&&!gor[m[1]]){gor[m[1]]=1;for(let k=1;k<=7;k++){const im=new Image();im.decoding='async';im.onload=()=>{tut.push(im);};im.src='kart/duel/'+m[1]+'_'+k+'.webp';}}}catch(e){}return o;};(0,eval)('rakipSVG=window.__pTmp281');}catch(e){}
})();
;(function __poz282(){
if(typeof window==='undefined'||window.__poz282||typeof rakipSVG!=='function')return;window.__poz282=1;
const HAVE={kabadayi:[8,9],yeniceri:[8,9],korsan:[8,9],bicakci:[8,9],pehlivan:[8,9],eskrim:[8,9],arap:[8,9],dervis:[8,9],bedevi:[8,9],kizilbas:[8],landsk:[8],moskof:[8],parali:[8],tatar:[8],tatarok:[8],yumruk:[8],yumruk2:[8]};const yuk={};const tut=[];
const f=rakipSVG;
try{window.__pTmp282=function(d){let o=f.apply(this,arguments);try{const m=String(o).match(/kart\/duel\/([a-z0-9]+)_\d\.webp/);
 if(m&&d){const st=m[1],H=HAVE[st]||[];d.set280=st;
  if(H.length&&!yuk[st]){yuk[st]=1;H.forEach(k=>{const im=new Image();im.decoding='async';im.onload=()=>tut.push(im);im.src='kart/duel/'+st+'_'+k+'.webp';});}
  const A=d.faz==='sonuc'?d.anim:null;let k=0;
  if(d.bitti&&d.zafer&&H.indexOf(8)>=0)k=8;
  else if(!d.bitti&&!A&&d.hamle==='acik'&&d.kalan!=null&&d.kalan<=2&&H.indexOf(9)>=0)k=9;
  if(k)o=String(o).replace(/kart\/duel\/([a-z0-9]+)_\d\.webp/g,'kart/duel/$1_'+k+'.webp');}}catch(e){}return o;};(0,eval)('rakipSVG=window.__pTmp282');}catch(e){}
const KR=d=>d&&d.bitti&&d.zafer&&!['ogretici','ogrreis','turnuva','arena','meydan','saf'].includes(d.tip);
try{new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(!n||n.id!=='s134')return;setTimeout(()=>{try{const d=S&&S.duello;const kr=n.querySelector('.d280kr');if(!kr||!KR(d))return;const H=HAVE[d.set280]||[];if(H.indexOf(8)>=0&&!kr.querySelector('.d282f')){const im=document.createElement('img');im.className='d282f';im.src='kart/duel/'+d.set280+'_8.webp';im.alt='';kr.insertBefore(im,kr.firstChild);}}catch(e){}},0);}));}).observe(document.body,{childList:true});}catch(e){}
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-d280]');if(!b)return;const k=b.getAttribute('data-d280');if(!/^(af|esir|oldur)$/.test(k))return;const ov=document.getElementById('s134');const ic=ov&&ov.querySelector('.s134i');if(ic){ic.innerHTML='<img class="d282k" src="kart/duel/karar_'+k+'.jpg" alt="">';}},true);
const st=document.createElement('style');st.textContent='.d282f{display:block;margin:0 auto 4px;max-height:110px;width:auto}.d282k{width:100%;border-radius:12px;display:block}.s134i:has(.d282k){font-size:0;margin-bottom:6px}';document.head.appendChild(st);
})();

/* ADIM 283 — düello ikonları, efektler, seyirci şeridi, yeni arka planlar */
(function(){
if(typeof window==='undefined'||window.__ik283)return;window.__ik283=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__dtTmp283=fab(f);try{(0,eval)(ad+'=window.__dtTmp283');}catch(e){}}
const hs=s=>{let h=7;s=String(s||'');for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;};
const IK='kart/duel/ik/',FX='kart/duel/fx/';
const im=(n,c)=>`<img class="${c||'d283i'}" src="${IK}${n}.webp" alt="">`;
const SIL={kilic:'kilic',yatagan:'yatagan',yay:'yay',pala:'pala',mizrak:'mizrak',gurz:'gurz',balta:'balta',cifte:'cifte'};
const TIP={'Sabırlı':'sabir','Saldırgan':'saldir','Sinsi':'sinsi'};
let yuk=0;
function onyukle(){if(yuk)return;yuk=1;['vurus','blok','kan','yildiz'].forEach(k=>{const i=new Image();i.src=FX+k+'.webp';});}
bagla('duelloHTML',f=>function(){let h=f.apply(this,arguments);try{const d=S.duello;if(!d)return h;onyukle();
 /* rozet ikonları */
 h=h.replace(/<span class="d280c">[^<\s]+ (Sabırlı|Saldırgan|Sinsi)<\/span>/,(m,a)=>`<span class="d280c">${im('tip_'+TIP[a])}${a}</span>`);
 h=h.replace(/<span class="d280c y">[^<]*(Sol|Sağ) kol yaralı<\/span>/,(m,a)=>`<span class="d280c y">${im('yara_'+(a==='Sol'?'sol':'sag'))}${a} kol yaralı</span>`);
 /* silah rozeti */
 if(!d.bitti&&d.tip!=='ogretici'&&d.tip!=='ogrreis'){let w=null;try{w=S.donanim&&S.donanim.silah;}catch(e){}
  if(w&&SIL[w.t]&&h.indexOf('d283sil')<0){const ad=(SILAHLAR[w.t]||{}).ad||w.t;const chip=`<span class="d280c d283sil">${im('sil_'+SIL[w.t])}${ad}</span>`;
   if(h.indexOf('class="d280bar"')>=0)h=h.replace('<div class="d280bar">','<div class="d280bar">'+chip);else h=h.replace(/(<div class="dsahne)/,'<div class="d280bar">'+chip+'</div>$1');}}
 /* efektler */
 const A=d.anim;let fx='';
 if(A&&A.id===d.tur){
  if(A.t==='blok')fx+=`<img class="d283fx blok" src="${FX}blok.webp" alt="">`;
  else if(A.vur>0)fx+=`<img class="d283fx vurus" src="${FX}vurus.webp" alt=""><img class="d283fx kan" src="${FX}kan.webp" alt="">`;
  if(A.yedi>0)fx+=`<img class="d283fx kanB" src="${FX}kan.webp" alt="">`;}
 else if(!A&&d.karsi&&d.hamle==='acik'&&!d.bitti)fx+=`<img class="d283fx yildiz" src="${FX}yildiz.webp" alt="">`;
 if(fx)h=h.replace(/(<div class="dsahne[^"]*"[^>]*>)/,'$1'+fx);
 /* seyirci şeridi + arka plan çeşitleri */
 const t=d.tip;
 if(h.indexOf('sd180bg')>=0){
  const v=hs(S.sehir);let yeni=null;
  let kis=false;try{kis=mevsim()==='kis';}catch(e){}
  const col=S.sehir==='halep';
  if(t==='arena')yeni=['','arena_kalabalik','cati_meydan'][v%3];
  else if(t==='turnuva')yeni=['','turnuva_loca'][v%2];
  else if(t==='cetelider'||t==='cetekapi')yeni=['gece_baskin','gece_kale'][v%2];
  else if(t==='kale'||t==='kusatma')yeni=['kale_duel','kale_top'][v%2];
  else if(t==='reis')yeni='tersane';
  else if(t==='lordmey')yeni='avlu';
  else if(t==='varis')yeni='harabe';
  else if(t==='kavga')yeni='han';
  else if(t==='meydan')yeni='carsi';
  else if(t==='sokak')yeni=col?'col':kis?'kar':['','carsi','han'][v%3];
  else if(t!=='ogretici'&&t!=='ogrreis')yeni=col?'col':kis?'kar':['','orman'][v%2];
  if(yeni)h=h.replace(/url\(kart\/arka\/[a-z_]+\.jpg\)/,`url(kart/arka/${yeni}.jpg)`);
  if(t==='arena'||t==='turnuva'||t==='meydan'){const kotu=d.bitti?!d.zafer:(d.canMax&&d.can/d.canMax<.4);
   h=h.replace(/(<div class="sd180bg[^>]*><\/div>)/,`$1<div class="d283sey ${kotu?'sonuk':''}" style="background-image:url(kart/arka/${kotu?'sey_sonuk':'sey_coskulu'}.jpg)"></div>`);}}
}catch(e){}return h;});
const st=document.createElement('style');st.textContent=
'.d283i{width:18px;height:18px;vertical-align:-4px;margin-right:4px;display:inline-block}'+
'.dsahne{position:relative}.dsahne .dkivilcim{display:none}'+
'.d283fx{position:absolute;pointer-events:none;z-index:7;height:auto;opacity:0}'+
'.d283fx.vurus{width:46%;left:27%;top:30%;animation:d283pop .55s ease-out forwards}'+
'.d283fx.kan{width:36%;left:48%;top:42%;animation:d283pop .8s .05s ease-out forwards}'+
'.d283fx.kanB{width:30%;left:6%;bottom:6%;transform:scaleX(-1);animation:d283pop .8s ease-out forwards}'+
'.d283fx.blok{width:52%;left:24%;top:26%;animation:d283pop .6s ease-out forwards}'+
'.d283fx.yildiz{width:44%;left:28%;top:-1%;opacity:1;animation:d283don 2.2s linear infinite}'+
'@keyframes d283pop{0%{opacity:0;transform:scale(.4)}25%{opacity:1;transform:scale(1.08)}100%{opacity:0;transform:scale(1.2)}}'+
'.d283fx.kanB{--s:-1}@keyframes d283don{0%{transform:translateY(0) scale(1)}50%{transform:translateY(4px) scale(1.05)}100%{transform:translateY(0) scale(1)}}'+
'.d283sey{position:absolute!important;z-index:0!important;left:0;right:0;top:0;height:26%;background-size:cover;background-position:center 30%;opacity:.88;-webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent);pointer-events:none;transition:opacity .4s}'+
'.d283sey.sonuk{opacity:.7;filter:saturate(.7)}';
document.head.appendChild(st);
})();

;(function __hf284(){try{if(typeof document==='undefined'||window.__hf284)return;window.__hf284=1;
const st=document.createElement('style');st.textContent='.harkap.lv1 .anit,.harkap.lv2 .anit,.harkap.lv3 .anit{display:none!important}';document.head.appendChild(st);}catch(e){}})();

/* ===== ADIM 284: şehir menüsü sadeleşti (küçük düğmeler kalktı, Mülkler düğmesi), alt mekânlar ana mekâna taşındı ===== */
;(function __sh284(){try{if(typeof document==='undefined'||window.__sh284)return;window.__sh284=1;
const st=document.createElement('style');st.textContent='.sh200k,.sh200p,body.sd228 #app .win .sh200k{display:none!important}body.sh200on #app .win .sh200 .sh200b[data-sd228c]{grid-column:1/-1!important;height:46px!important;max-height:46px!important;min-height:0!important;padding:4px 12px!important;flex-direction:row!important;align-items:center!important;gap:10px}#app .sh200 .sh200b[data-sd228c] small{display:none}#app .sh200 .sh200b[data-sd228c] i{position:static!important;width:28px;height:28px;font-size:17px}#app .sh200 .sh200b[data-sd228c] b{font-size:15px}.p284{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px 10px 6px}.p284 button{padding:9px 4px;border-radius:12px;border:1.5px solid rgba(224,179,84,.6);background:rgba(30,18,8,.85);color:#f2dfae;font:inherit;font-size:13px;display:flex;flex-direction:column;align-items:center;gap:2px}.p284 button i{font-style:normal;font-size:20px}.p284 button:active{transform:scale(.97)}';document.head.appendChild(st);
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
const f0=gfn('render');
if(f0){window.__rTmp284=function(){const r=f0.apply(this,arguments);try{const g=document.querySelector('#app .sh200');
 if(g&&!g.querySelector('[data-b="mulk"]')){const cik=g.querySelector('[data-sd228c]');
  const h='<button class="sh200b" data-b="mulk" style="background-image:linear-gradient(180deg,rgba(10,6,3,.05) 25%,rgba(10,6,3,.88)),url(kart/mekan/hazine.jpg)"><i>🏠</i><b>Mülkler</b><small>ev, banka</small></button>';
  if(cik)cik.insertAdjacentHTML('beforebegin',h);else g.insertAdjacentHTML('beforeend',h);}}catch(e){}return r;};
 try{(0,eval)('render=window.__rTmp284');}catch(e){}}
const B=(k,i,ad)=>`<button data-b="${k}"><i>${i}</i>${ad}</button>`;
const EKP={pazar:'<div class="p284">'+B('tuccar','🧳','Tüccar')+B('demirci','⚒','Demirci')+B('atolye','🏗','Atölye')+'</div>',mulk:'<div class="p284">'+B('banka','🏦','Banka')+'</div>',lord:'<div class="p284">'+B('m_ibadet','🕌','Ulu Cami')+'</div>'};
const pi=gfn('panelIcerik');
if(pi){window.__pTmp284=function(k){const h=pi.apply(this,arguments);try{if(typeof h==='string'&&EKP[k]&&h.indexOf('p284')<0)return h+EKP[k];}catch(e){}return h;};try{(0,eval)('panelIcerik=window.__pTmp284');}catch(e){}}
}catch(e){}})();

/* ===== ADIM 284b: Arena sekme şeridi yerine düğme menüsü ===== */
;(function __ar284(){try{if(typeof document==='undefined'||window.__ar284)return;window.__ar284=1;
const st=document.createElement('style');st.textContent='.arenasek,body #app .win .arenasek.seg,body.sd228 #app .win .arenasek{display:none!important}.a284g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 10px}.a284g button{padding:14px 6px;border-radius:14px;border:1.5px solid rgba(224,179,84,.65);background:linear-gradient(160deg,rgba(60,38,14,.92),rgba(24,14,6,.95));color:#f2dfae;font:inherit;display:flex;flex-direction:column;align-items:center;gap:4px}.a284g button i{font-style:normal;font-size:26px}.a284g button b{font-size:16px}.a284g button small{font-size:11px;opacity:.75}.a284g button:active{transform:scale(.97)}.a284b{display:inline-flex;align-items:center;gap:6px;margin:8px 10px 2px;padding:6px 12px;border-radius:12px;border:1.5px solid rgba(224,179,84,.6);background:rgba(30,18,8,.85);color:#f2dfae;font:inherit;font-size:13px}';document.head.appendChild(st);
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
const menuMu=()=>UI.arenaAna284!==false&&!(UI.arenaSek==='turnuva'&&S.turnuva&&!S.turnuva.bitti&&UI.arenaAna284==null&&window.__arGir284);
const pi=gfn('panelIcerik');
if(pi){const prev=window.__pTmp284||pi;const w=function(k){const h=prev.apply(this,arguments);try{if(k!=='arena'||typeof h!=='string')return h;
 if(UI.arenaAna284!==false){const t=(typeof turnuvaBurada==='function'&&turnuvaBurada(S.sehir))?' •':'';
  return '<div class="a284g"><button data-a="arenaGit284" data-k="turnuva"><i>🏆</i><b>Turnuva'+t+'</b><small>şöhret, ödül</small></button><button data-a="arenaGit284" data-k="asker"><i>🧑</i><b>Asker al</b><small>sancağa yazdır</small></button><button data-a="arenaGit284" data-k="egitim"><i>🎖</i><b>Eğitim</b><small>talim, ders</small></button><button data-a="arenaGit284" data-k="dovus"><i>🥊</i><b>Dövüş</b><small>arena maçı</small></button></div>';}
 return '<button class="a284b" data-a="arenaAna284">‹ Arena menüsü</button>'+h;}catch(e){return h;}};
 window.__pTmp284=w;try{(0,eval)('panelIcerik=window.__pTmp284');}catch(e){}}
const r0=gfn('render');
if(r0){const prevR=r0;window.__rTmp284b=function(){try{if(S.panel!=='arena')UI.arenaAna284=null;
  else if(UI.arenaAna284==null&&UI.arenaSek==='turnuva'&&S.turnuva&&!S.turnuva.bitti&&window.__arDon284)UI.arenaAna284=false;}catch(e){}return prevR.apply(this,arguments);};
 try{(0,eval)('render=window.__rTmp284b');}catch(e){}}
document.addEventListener('click',function(ev){try{const b=ev.target.closest&&ev.target.closest('[data-a="arenaGit284"],[data-a="arenaAna284"]');if(!b)return;ev.stopPropagation();ev.preventDefault();
 if(b.dataset.a==='arenaGit284'){UI.arenaSek=b.dataset.k;UI.arenaAna284=false;}else{UI.arenaAna284=true;}render();}catch(e){}},true);
}catch(e){}})();
;(function __mn285(){try{if(typeof document==='undefined'||window.__mn285)return;window.__mn285=1;
const st=document.createElement('style');st.textContent='.m285g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 10px}.m285g button{padding:14px 6px;border-radius:14px;border:1.5px solid rgba(224,179,84,.65);background:linear-gradient(160deg,rgba(60,38,14,.92),rgba(24,14,6,.95));color:#f2dfae;font:inherit;display:flex;flex-direction:column;align-items:center;gap:4px}.m285g button i{font-style:normal;font-size:26px}.m285g button b{font-size:16px}.m285g button small{font-size:11px;opacity:.75}.m285g button:active{transform:scale(.97)}.m285b{display:inline-flex;align-items:center;gap:6px;margin:8px 10px 2px;padding:6px 12px;border-radius:12px;border:1.5px solid rgba(224,179,84,.6);background:rgba(30,18,8,.85);color:#f2dfae;font:inherit;font-size:13px}';document.head.appendChild(st);
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
// t: [simge, başlık, alt yazı, öznitelikler, mod] mod: go=bölüm aç, act=bölüm aç + eylemi çalıştır, pass=yalnız eylem
const M={
 pazar:[['🛒','Al / Sat','yemek, ham, mamul','data-m285="go"'],['🧳','Tüccar','kıyafet, zırh','data-b="tuccar" data-m285="pass"'],['⚒','Demirci','silah, zırh dövme','data-b="demirci" data-m285="pass"'],['🏗','Atölye','üretim','data-b="atolye" data-m285="pass"'],['🐴','At pazarı','at, katır','data-sd203="atpazar" data-m285="act"'],['📦','Elimdekiler','sat, bak','data-pz205="el" data-m285="act"']],
 han:[['💼','İşverenler','iş, görev','data-iv="1" data-a="krl" data-t="han159" data-k="kisi" data-m285="act"'],['🗣','Hancı','sohbet','data-a="hanci" data-m285="act"'],['🛏','Dinlen','bir gece kal','data-a="dinlen" data-m285="pass"'],['👥','Kişiler','han halkı','data-a="krl" data-t="han159" data-k="kisi" data-m285="act"'],['🕵','Muhbir','haftalık 15 akçe','data-is235="tut" data-m285="act"']],
 lord:[['🤝','Konuş','lordla görüş','data-sd203="konus" data-m285="act"'],['🎁','Hediye','gönül kazan','data-sd203="hediyeac" data-m285="act"'],['⚔','Hizmet','sancak, görev','data-sd203="hizmet" data-m285="act"'],['👥','Kişiler','saray halkı','data-a="krl" data-t="lord159" data-k="kisi" data-m285="act"'],['🕌','Ulu Cami','dua, vakıf','data-b="m_ibadet" data-m285="pass"']]};
const KEEP={lord:'.lr203'};
UI.m285=UI.m285||{};
const pi=gfn('panelIcerik');
if(pi){const prev=window.__pTmp284||pi;const w=function(k){const h=prev.apply(this,arguments);try{if(!M[k]||typeof h!=='string')return h;
 const tp=document.createElement('template');tp.innerHTML=h;
 tp.content.querySelectorAll('.p284').forEach(e=>e.remove());
 if(UI.m285[k]==='sec')return '<button class="m285b" data-m285="back">‹ Menü</button>'+tp.innerHTML;
 const keep=KEEP[k]&&tp.content.querySelector(KEEP[k]);
 return (keep?keep.outerHTML:'')+'<div class="m285g">'+M[k].map(t=>'<button '+t[3]+'><i>'+t[0]+'</i><b>'+t[1]+'</b><small>'+t[2]+'</small></button>').join('')+'</div>';}catch(e){return h;}};
 window.__pTmp284=w;try{(0,eval)('panelIcerik=window.__pTmp284');}catch(e){}}
const r0=gfn('render');
if(r0){window.__rTmp285=function(){try{for(const k in M)if(S.panel!==k)UI.m285[k]=null;}catch(e){}return r0.apply(this,arguments);};
 try{(0,eval)('render=window.__rTmp285');}catch(e){}}
document.addEventListener('click',function(ev){try{const b=ev.target.closest&&ev.target.closest('[data-m285]');if(!b||!M[S.panel])return;const m=b.dataset.m285,k=S.panel;
 if(m==='back'){UI.m285[k]=null;ev.stopPropagation();ev.preventDefault();render();}
 else if(m==='go'){UI.m285[k]='sec';ev.stopPropagation();ev.preventDefault();render();}
 else if(m==='act'){UI.m285[k]='sec';ev.stopPropagation();ev.preventDefault();
  const sel=[...b.attributes].filter(a=>a.name.startsWith('data-')&&a.name!=='data-m285').map(a=>'['+a.name+'="'+a.value+'"]').join('');
  render();const t=[...document.querySelectorAll('#app .win '+sel)].find(e=>!e.closest('.m285g'));if(t)t.click();}
 }catch(e){}},true);
}catch(e){}})();
;(function __mn286(){try{if(typeof document==='undefined'||window.__mn286)return;window.__mn286=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
// t: [simge,başlık,alt,seçici(gerçek düğme),mod] mod: clk=gerçek düğmeyi tıkla, grp=eşleşen düğmeleri listele
const M={
 mulk:[['🔑','Ev kirala','günlük kira','[data-t="ev159"][data-k="kira"]','clk'],['🏠','Ev satın al','kendi evin','[data-t="ev159"][data-k="al"]','clk'],['🌾','Çiftlik','toprak, ürün','[data-k="ciftlik"]','clk'],['🏚','Han','han satın al','[data-a="emAl"][data-k="han"]','clk'],['🏛','Vakıf','hayır eseri','[data-t="mk164"][data-k="vakif"]','clk'],['🏦','Banka','para, borç','[data-b="banka"]','clk']],
 banka:[['📥','Para yatır','mevduat, hesap','[data-k^="mevYatir"],[data-k="bankaAc"]','grp'],['💰','Lorda borç','lordla ilişki','[data-a="borcVer"]','grp'],['📜','İltizam','şehir vergisi','[data-a="iltizam"]','clk']]};
UI.m286=UI.m286||{};
const pi=gfn('panelIcerik');
if(pi){const prev=window.__pTmp284||pi;const w=function(k){const h=prev.apply(this,arguments);try{if(!M[k]||typeof h!=='string')return h;
 const tp=document.createElement('template');tp.innerHTML=h;
 const tp0=tp.content.cloneNode(true);
 tp.content.querySelectorAll('.p284').forEach(e=>e.remove());
 const g=UI.m286[k];
 if(g!=null&&M[k][g]&&M[k][g][4]==='grp'){const bs=[...tp.content.querySelectorAll(M[k][g][3])];
  return '<button class="m285b" data-m286="back">‹ Menü</button><div class="chips m286c">'+bs.map(b=>{b.classList.remove('sd228x');return b.outerHTML}).join('')+'</div>';}
 const tx=k==='banka'?tp.content.querySelector('.tx'):null;
 return (tx?tx.outerHTML:'')+'<div class="m285g">'+M[k].map((t,i)=>{const o=tp0.querySelector(t[3]);if(!o)return '';const at=t[4]==='clk'?[...o.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name+'="'+a.value+'"').join(' '):'data-m286="'+i+'"';return '<button '+at+'><i>'+t[0]+'</i><b>'+t[1]+'</b><small>'+t[2]+'</small></button>';}).join('')+'</div>';}catch(e){return h;}};
 window.__pTmp284=w;try{(0,eval)('panelIcerik=window.__pTmp284');}catch(e){}}
const r0=gfn('render');
if(r0){window.__rTmp286=function(){try{for(const k in M)if(S.panel!==k)UI.m286[k]=null;}catch(e){}return r0.apply(this,arguments);};
 try{(0,eval)('render=window.__rTmp286');}catch(e){}}
document.addEventListener('click',function(ev){try{const b=ev.target.closest&&ev.target.closest('[data-m286]');if(!b||!M[S.panel])return;const k=S.panel,v=b.dataset.m286;
 ev.stopPropagation();ev.preventDefault();
 if(v==='back'){UI.m286[k]=null;render();return;}
 UI.m286[k]=+v;render();}catch(e){}},true);
}catch(e){}})();
;(function __bz287(){try{if(typeof document==='undefined'||window.__bz287)return;window.__bz287=1;const st=document.createElement('style');st.textContent='#harFab,.harhud #harFab,body.harHareket .harhud button#harFab{display:none!important}';document.head.appendChild(st);}catch(e){}})();
;(function __mn288(){try{if(typeof document==='undefined'||window.__mn288)return;window.__mn288=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
const M={tuccar:{s:'[data-a="tucSek"]',alt:{terzi:'kıyafet, başlık',kervan:'mal, yolculuk',sahaf:'kitap, bilgi',haber:'söylenti'}},demirci:{s:'[data-a="demSek"]',alt:{silah:'silah dövme',zirh:'zırh, kalkan'}}};
UI.m288=UI.m288||{};
const pi=gfn('panelIcerik');
if(pi){const prev=window.__pTmp284||pi;const w=function(k){const h=prev.apply(this,arguments);try{if(!M[k]||typeof h!=='string')return h;
 const tp=document.createElement('template');tp.innerHTML=h;
 const bs=[...tp.content.querySelectorAll(M[k].s)];if(!bs.length)return h;
 if(UI.m288[k]==='sec'){const sg=bs[0].closest('.seg');if(sg)sg.remove();return '<button class="m285b" data-m288="back">‹ Menü</button>'+tp.innerHTML;}
 return '<div class="m285g">'+bs.map(b=>{const tx=b.innerText.trim().split(/\s+/);const ic=tx.shift();const at=[...b.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name+'="'+a.value+'"').join(' ');return '<button '+at+' data-m288="act"><i>'+ic+'</i><b>'+tx.join(' ')+'</b><small>'+(M[k].alt[b.dataset.k]||'')+'</small></button>';}).join('')+'</div>';}catch(e){return h;}};
 window.__pTmp284=w;try{(0,eval)('panelIcerik=window.__pTmp284');}catch(e){}}
const r0=gfn('render');
if(r0){window.__rTmp288=function(){try{for(const k in M)if(S.panel!==k)UI.m288[k]=null;}catch(e){}return r0.apply(this,arguments);};
 try{(0,eval)('render=window.__rTmp288');}catch(e){}}
document.addEventListener('click',function(ev){try{const b=ev.target.closest&&ev.target.closest('[data-m288]');if(!b||!M[S.panel])return;const k=S.panel;
 if(b.dataset.m288==='back'){UI.m288[k]=null;ev.stopPropagation();ev.preventDefault();render();}else{UI.m288[k]='sec';setTimeout(()=>{try{if(UI.m288[k]==='sec'&&!document.querySelector('.m285b'))render();}catch(e){}},30);}}catch(e){}},true);
}catch(e){}})();
;(function __kr289(){try{if(typeof document==='undefined'||window.__kr289)return;window.__kr289=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
const IK={Beceriler:'🎓'};const st=document.createElement('style');st.textContent='.m289g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:10px 10px 6px}.m289g button{padding:10px 4px;border-radius:12px;border:1.5px solid rgba(224,179,84,.65);background:linear-gradient(160deg,rgba(60,38,14,.92),rgba(24,14,6,.95));color:#f2dfae;font:inherit;display:flex;flex-direction:column;align-items:center;gap:2px}.m289g button i{font-style:normal;font-size:22px}.m289g button b{font-size:13px}.kr289m .yl-kk,.kr289s .yl-kk,.kr289s .at203c,.kr289s .eg204,.kr289y .at203c,.kr289y .eg204{display:none!important}.kr289m .win>.sec>p.note,.kr289m .win>.sec>h4{display:none}.kr289m .win>.sec{padding-top:2px;padding-bottom:2px}.kr289m .at203c{display:none!important}.k289w{display:grid;grid-template-columns:1fr 1fr;gap:4px 12px}.k289w>*{min-width:0}.k289w>h4,.k289w>p,.k289w>table,.k289w>button{grid-column:1/-1}';document.head.appendChild(st);
UI.kr289=null;
const f=gfn('karakterHTML');
if(f){window.__kTmp289=function(){const h=f.apply(this,arguments);try{if(typeof h!=='string')return h;
 const tp=document.createElement('template');tp.innerHTML=h;const win=tp.content.querySelector('.win');if(!win)return h;
 const sec=[...win.children].find(c=>c.classList.contains('sec')&&c.querySelectorAll('h4').length>2);if(!sec)return h;
 const gr=[];let cur=null,lead=[];
 [...sec.children].slice(3).forEach(e=>{if(e.tagName==='H4'){cur={h:e,els:lead.concat([e])};lead=[];gr.push(cur);}else if(cur)cur.els.push(e);else lead.push(e);});
 const ek=[...win.children].find(c=>c.classList.contains('win'));const yk=[...win.children].find(c=>c.classList.contains('yl-kk'));
 const all=gr.map(g=>({t:g.h.textContent.trim(),els:g.els}));
 if(ek){all.push({t:(ek.querySelector('h3')||{textContent:'📚 Düzenler'}).textContent.trim(),els:[ek],ek:1});}
 const nm=all.map(g=>{const p=g.t.split(/\s+/);let ic=/^[A-Za-zÇĞİÖŞÜçğıöşü]/.test(p[0])?(IK[p[0]]||'📜'):p.shift();if(/^[A-Za-zÇĞİÖŞÜçğıöşü]/.test(ic)){ic=IK[p[0]]||'📜';}
  return {ic:ic,t:p.join(' ').split(/[·(]/)[0].trim()};});
 const i=UI.kr289;
 if(i==='yol')return '<div class="win"><h3>❖ Karakter</h3><button class="m285b" data-kr289="back">‹ Karakter</button></div>';
 if(i!=null&&all[i]){const g=all[i];g.els.forEach(e=>e.classList&&e.classList.remove('pg203h'));
  const box=document.createElement('div');box.className='sec'+(g.els.filter(e=>e.classList&&e.classList.contains('sk')).length>=6?' k289w':'');g.els.forEach(e=>box.appendChild(e));
  return '<div class="win"><h3>❖ Karakter</h3><button class="m285b" data-kr289="back">‹ Karakter</button>'+box.outerHTML+'</div>';}
 gr.forEach(g=>g.els.forEach(e=>e.remove()));if(ek)ek.remove();if(yk)yk.remove();
 const grid='<div class="m289g"><button data-kr289="yol"><i>🧭</i><b>Yol ve görev</b></button>'+all.map((g,k)=>'<button data-kr289="'+k+'"><i>'+nm[k].ic+'</i><b>'+nm[k].t+'</b></button>').join('')+'</div>';
 sec.insertAdjacentHTML('afterend',grid);
 return tp.innerHTML;}catch(e){return h;}};
 try{(0,eval)('karakterHTML=window.__kTmp289');}catch(e){}}
const r0=gfn('render');
if(r0){window.__rTmp289=function(){try{if(UI.sekme!=='karakter')UI.kr289=null;const c=document.body.classList;c.toggle('kr289m',UI.sekme==='karakter'&&UI.kr289==null);c.toggle('kr289y',UI.sekme==='karakter'&&UI.kr289==='yol');c.toggle('kr289s',UI.sekme==='karakter'&&UI.kr289!=null&&UI.kr289!=='yol');}catch(e){}return r0.apply(this,arguments);};
 try{(0,eval)('render=window.__rTmp289');}catch(e){}}
document.addEventListener('click',function(ev){try{const b=ev.target.closest&&ev.target.closest('[data-kr289]');if(!b)return;ev.stopPropagation();ev.preventDefault();
 const v=b.dataset.kr289;UI.kr289=v==='back'?null:v==='yol'?'yol':+v;render();}catch(e){}},true);
}catch(e){}})();
;(function __hb285(){try{
if(typeof document==='undefined'||window.__hb285||!window.__cam242)return;window.__hb285=1;
const K=9.6,TX=3,TY=2,W=320,H=190;
const st=document.createElement('style');st.textContent='.harkap.hb285on svg #harS{opacity:0!important}.harkap>canvas.hb285{position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none;will-change:transform;max-width:none}#hl285{position:fixed;left:0;top:0;pointer-events:none;will-change:transform;transform-origin:0 0}';document.head.appendChild(st);
let baked=null,baking=0,curSv=null,curSig='',sigDirty=true,lastMove=0,lastTf='',lastWH='',lblKey='',lc=null,lg=null,mo=null;
const acik=()=>{try{return CFG.hb===true&&CFG.hbv===2;}catch(e){return false;}};
const kapBul=()=>document.querySelector('#app .harwin .harkap');
const lvOf=kp=>{const m=/\blv(\d)\b/.exec(kp.className);return m?+m[1]:1;};
function hash(s){let h=2166136261;for(let i=0;i<s.length;i+=3){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36)+s.length;}
function sigOf(sv){const hs=sv.querySelector('#harS');if(!hs)return '';return hash(hs.innerHTML.replace(/<text[\s\S]*?<\/text>/g,'').replace(/blob:[^"')]+/g,''));}
function izle(sv){try{if(mo)mo.disconnect();mo=new MutationObserver(l=>{for(const m of l){const t=m.target;if(t&&t.tagName&&(t.tagName==='text'||t.tagName==='tspan'||(t.closest&&t.closest('text'))))continue;if(m.type==='attributes'&&m.attributeName==='style'&&t.tagName==='svg')continue;sigDirty=true;return;}});mo.observe(sv,{subtree:true,childList:true,attributes:true});}catch(e){}}
function ekran(){if(lc)return;lc=document.createElement('canvas');lc.id='hl285';const y=document.getElementById('yh240');if(y&&y.parentNode){y.parentNode.insertBefore(lc,y);try{lc.style.zIndex=getComputedStyle(y).zIndex;}catch(e){}}else document.body.appendChild(lc);lg=lc.getContext('2d');}
function baglan(kp,sv){if(!acik())return false;if(!baked||sv.getAttribute('viewBox')!=='0 0 320 190'||!sv.querySelector('#harS'))return false;
 const c=baked.cv;if(c.parentNode!==kp){kp.insertBefore(c,sv);}if(sv!==curSv){curSv=sv;sigDirty=true;izle(sv);lastTf='';lastWH='';lblKey='';}
 if(!sv.style.transform||!sv.style.width){kp.classList.remove('hb285on');lastTf='';lastWH='';return false;}
 esle(sv);kp.classList.add('hb285on');return true;}
function kapat(){if(lc)lc.style.display='none';}
function esle(sv){const tf=sv.style.transform,wh=sv.style.width+'|'+sv.style.height,c=baked.cv;if(tf!==lastTf){c.style.transform=tf;lastTf=tf;}if(wh!==lastWH){c.style.width=sv.style.width;c.style.height=sv.style.height;lastWH=wh;}}
let dr=null,lastDraw=0;const MG=100;
function etiket(r){if(!baked||!baked.lab)return;ekran();lc.style.display='';
 const cmp=()=>{const d=dr;if(!d||d.id!==baked.id||d.iw!==innerWidth||d.ih!==innerHeight)return 2;const sc=r.width/d.w,dx=r.left-d.l,dy=r.top-d.t;if(Math.abs(sc-1)<.004&&Math.abs(dx)<MG-8&&Math.abs(dy)<MG-8)return 0;return 1;};
 const c=cmp(),now=performance.now();
 if(c===0){const dx=r.left-dr.l,dy=r.top-dr.t,tf='translate3d('+(dx-MG).toFixed(1)+'px,'+(dy-MG).toFixed(1)+'px,0)';if(lc.style.transform!==tf)lc.style.transform=tf;return;}
 if(c===1&&now-lastDraw<110){const sc=r.width/dr.w,tf='translate3d('+r.left.toFixed(1)+'px,'+r.top.toFixed(1)+'px,0) scale('+sc.toFixed(4)+') translate('+(-MG-dr.l).toFixed(1)+'px,'+(-MG-dr.t).toFixed(1)+'px)';if(lc.style.transform!==tf)lc.style.transform=tf;return;}
 lastDraw=now;dr={l:r.left,t:r.top,w:r.width,id:baked.id,iw:innerWidth,ih:innerHeight};
 const R=Math.min(2,Math.max(1,window.devicePixelRatio||1));const cw=innerWidth+2*MG,ch=innerHeight+2*MG,w=Math.round(cw*R),h=Math.round(ch*R);
 lc.style.width=cw+'px';lc.style.height=ch+'px';lc.style.left='0';lc.style.top='0';lc.style.transform='translate3d('+(-MG)+'px,'+(-MG)+'px,0)';
 if(lc.width!==w||lc.height!==h){lc.width=w;lc.height=h;}
 lg.setTransform(R,0,0,R,0,0);lg.clearRect(0,0,cw,ch);
 const s=r.width/W,F=Math.pow(s/baked.s0,.2);
 lg.textBaseline='alphabetic';lg.lineJoin='round';
 for(const t of baked.lab){const X=r.left+t.x*s+MG,Y=r.top+t.y*s+MG;if(X<-120||X>cw+120||Y<-30||Y>ch+30)continue;const fs=t.fs*F;if(fs<3)continue;
  lg.font=t.st+' '+t.fw+' '+fs.toFixed(1)+'px '+t.ff;lg.textAlign=t.an;lg.globalAlpha=t.op;if('letterSpacing' in lg)lg.letterSpacing=(t.ls*Math.hypot(0,0)||0)?'0px':(t.ls?(t.ls*t.fs*F/Math.max(t.fu0,1e-6)).toFixed(2)+'px':'0px');
  if(t.rot){lg.save();lg.translate(X,Y);lg.rotate(t.rot);}const xx=t.rot?0:X,yy=t.rot?0:Y;
  if(t.sk&&t.sk!=='none'&&t.sw>0){lg.strokeStyle=t.sk;lg.lineWidth=t.sw*t.fs*F/Math.max(t.fu0,1e-6);lg.strokeText(t.s,xx,yy);}
  lg.fillStyle=t.fl;lg.fillText(t.s,xx,yy);if(t.rot)lg.restore();}
 lg.globalAlpha=1;}
const U0=window.__cam242.uygula;
window.__cam242.uygula=function(){const r=U0.apply(this,arguments);try{const kp=kapBul();if(kp&&r&&acik()){const sv=kp.querySelector('svg');if(sv&&baked&&kp.classList.contains('hb285on')){esle(sv);etiket(r);}if(kp.__tf!==sv.style.transform){kp.__tf=sv.style.transform;lastMove=performance.now();}}else kapat();}catch(e){}return r;};
const bos=ms=>new Promise(r=>setTimeout(r,ms));
async function pişir(sv,kp,sig,lv){
 baking=1;const t0=performance.now();
 try{
 const bekle=async()=>{while(document.body.classList.contains('harHareket')||performance.now()-lastMove<900){await bos(250);if(!sv.isConnected)throw 0;}};
 await bekle();
 const cl=sv.cloneNode(true);
 const A=[...sv.querySelectorAll('*')],B=[...cl.querySelectorAll('*')];if(A.length!==B.length)throw 0;
 const dsA=new Set(sv.querySelectorAll('defs, defs *'));
 const P=['fill','fill-opacity','fill-rule','stroke','stroke-width','stroke-opacity','stroke-linecap','stroke-linejoin','stroke-dasharray','opacity','mix-blend-mode'];
 const rm=[],lab=[],sc=sv.getCTM?null:null;
 for(let i=0;i<A.length;i++){
  const n=A[i],m=B[i];
  if(!dsA.has(n)){const tag=n.tagName,cs=getComputedStyle(n);
   if(tag==='text'){ if(cs.display!=='none'&&cs.visibility!=='hidden'&&n.closest('#harS')){let s=n.textContent.replace(/\s+/g,' ').trim();if(cs.textTransform==='uppercase')s=s.toLocaleUpperCase('tr');if(s){try{const M=sv.getScreenCTM().inverse().multiply(n.getScreenCTM()),x0=parseFloat((n.getAttribute('x')||'0').split(/[ ,]/)[0])||0,y0=parseFloat((n.getAttribute('y')||'0').split(/[ ,]/)[0])||0;
     const px=M.a*x0+M.c*y0+M.e,py=M.b*x0+M.d*y0+M.f;const fu=parseFloat(cs.fontSize)||3;
     lab.push({ls:parseFloat(cs.letterSpacing)||0,s,x:px,y:py,fs:fu*Math.hypot(M.a,M.b)*window.__cam242.C.s,an:cs.textAnchor==='middle'?'center':cs.textAnchor==='end'?'right':'left',fl:cs.fill,sk:cs.stroke,sw:parseFloat(cs.strokeWidth)||0,fu0:fu,fw:cs.fontWeight,st:cs.fontStyle,ff:cs.fontFamily,op:+cs.opacity||1,rot:Math.abs(M.b)>.001?Math.atan2(M.b,M.a):0});}catch(e){}}}
    rm.push(m);}
   else if(cs.display==='none'||n.id==='sinKat'||n.classList.contains('np169')||n.classList.contains('oyuncu')||n.classList.contains('here'))rm.push(m);
   else{let s='';for(const p of P){const v=cs.getPropertyValue(p);if(v)s+=p+':'+v+';';}m.setAttribute('style',s);}}
  if(i%450===449){await bos(0);if(!sv.isConnected)throw 0;await bekle();}
 }
 rm.forEach(e=>e.parentNode&&e.parentNode.removeChild(e));
 const im=cl.querySelector('image.zras');
 if(im){const src=await new Promise((r,e)=>{const I=new Image();I.onload=()=>r(I);I.onerror=e;I.src=im.getAttribute('href');});
  const c=document.createElement('canvas');c.width=src.naturalWidth;c.height=src.naturalHeight;c.getContext('2d').drawImage(src,0,0);im.setAttribute('href',c.toDataURL('image/webp',.92));}
 const inner=[...cl.childNodes].map(x=>new XMLSerializer().serializeToString(x)).join('');
 const cv=document.createElement('canvas');cv.className='hb285';cv.width=Math.round(W*K);cv.height=Math.round(H*K);const g=cv.getContext('2d');
 const tw=W/TX,th=H/TY,ov=1;
 for(let j=0;j<TY;j++)for(let i=0;i<TX;i++){await bekle();if(!sv.isConnected&&!kapBul())throw 0;
  const x0=i*tw-ov,y0=j*th-ov,w=tw+2*ov,h=th+2*ov;
  const s='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="'+x0+' '+y0+' '+w+' '+h+'" width="'+Math.round(w*K)+'" height="'+Math.round(h*K)+'">'+inner+'</svg>';
  const url=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}));
  const img=await new Promise((r,e)=>{const I=new Image();I.onload=()=>r(I);I.onerror=e;I.src=url;});
  g.save();g.beginPath();g.rect(i*tw*K,j*th*K,tw*K,th*K);g.clip();g.drawImage(img,x0*K,y0*K,w*K,h*K);g.restore();URL.revokeObjectURL(url);await bos(30);}
 baked={cv,sig,lv,lab,s0:window.__cam242.C.s,id:Math.random(),ms:Math.round(performance.now()-t0)};lblKey='';lastTf='';lastWH='';dr=null;
 const kp2=kapBul();if(kp2){const sv2=kp2.querySelector('svg');if(sv2&&baglan(kp2,sv2)){esle(sv2);const r=window.__cam242.rect();etiket(r);}}
 }catch(e){if(e&&e.message&&window.console)console.warn('hb285',e.message);}
 baking=0;}
function tick(){try{const kp=kapBul();if(!kp){kapat();return;}
 if(!acik()){kp.classList.remove('hb285on');const c=kp.querySelector('canvas.hb285');if(c)c.remove();kapat();return;}const sv=kp.querySelector('svg');if(!sv||!sv.querySelector('#harS')){kapat();return;}
 if(baked)baglan(kp,sv);else if(sv!==curSv){curSv=sv;sigDirty=true;izle(sv);}
 if(baking)return;
 const lv=lvOf(kp);
 if(sigDirty&&!document.body.classList.contains('harHareket')){curSig=sigOf(sv);sigDirty=false;}
 if(!baked||baked.sig!==curSig||baked.lv!==lv)pişir(sv,kp,curSig,lv);}catch(e){}}
setInterval(tick,300);
const r0=(0,eval)('typeof render==="function"?render:null');
if(r0){window.__rTmp285b=function(){const x=r0.apply(this,arguments);try{const kp=kapBul();if(kp&&baked){const sv=kp.querySelector('svg');if(sv)baglan(kp,sv);}}catch(e){}return x;};try{(0,eval)('render=window.__rTmp285b');}catch(e){}}
window.__hb285info=()=>baked?{ms:baked.ms,labs:baked.lab.map(t=>t.s+'@'+Math.round(t.fs)).slice(0,300).join(','),lab:baked.lab.length,sig:baked.sig,lv:baked.lv}:null;
}catch(e){}})();
;(function __tc290(){try{if(typeof document==='undefined'||window.__tc290)return;window.__tc290=1;const st=document.createElement('style');st.textContent='#app .win .m285b~.sec p.bs-kis{display:none!important}';document.head.appendChild(st);}catch(e){}})();
;(function __bl290(){try{if(typeof document==='undefined'||window.__bl290)return;window.__bl290=1;return;
const st=document.createElement('style');st.textContent='#bl290{position:fixed;left:0;top:0;width:100vw;height:100vh;overflow:hidden;pointer-events:none}#bl290 i{position:absolute;left:0;top:-10%;width:300%;height:120%;background-repeat:repeat-x;background-size:33.333% 100%;opacity:.16;will-change:transform;animation:bl290 150s linear infinite}@keyframes bl290{from{transform:translate3d(0,0,0)}to{transform:translate3d(-33.333%,0,0)}}body.harHareket #bl290 i{animation-play-state:paused}';document.head.appendChild(st);
let el=null,url='';
function resim(){if(url)return url;const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');g.filter='blur(34px)';g.fillStyle='#0a1018';
 const B=[[120,150,170,60],[360,330,210,70],[560,120,150,50],[760,380,190,66],[920,210,120,48],[40,400,130,48]];
 B.forEach(([x,y,w,h])=>{[[0,0,1],[.5,.3,.7],[-.4,-.2,.6]].forEach(([dx,dy,k])=>{[0,1024,-1024].forEach(o=>{g.beginPath();g.ellipse(x+dx*w+o,y+dy*h,w*k,h*k,0,0,6.283);g.fill();});});});
 try{url=c.toDataURL('image/webp',.7);}catch(e){url='';}return url;}
function gor(){try{const kp=document.querySelector('#app .harwin .harkap');if(!kp){return false;}
 const az=(typeof CFG!=='undefined'&&(CFG.az||CFG.fx==='d'));return !az;}catch(e){return false;}}
function tick(){try{const v=gor();if(!v){if(el)el.style.display='none';return;}
 if(!el||!el.isConnected){const e0=document.createElement('div');e0.id='bl290';const i=document.createElement('i');e0.appendChild(i);const y=document.getElementById('hl285')||document.getElementById('yh240');if(!y||!y.parentNode)return;y.parentNode.insertBefore(e0,y);el=e0;try{el.style.zIndex=getComputedStyle(y).zIndex;}catch(e){}const u=resim();if(u)i.style.backgroundImage='url('+u+')';}
 el.style.display='';}catch(e){if(window.console)0;}}
setInterval(tick,700);
}catch(e){}})();

;(function __hz291(){try{if(typeof document==='undefined'||window.__hz291)return;window.__hz291=1;
const st=document.createElement('style');st.textContent='.harkap svg .tb211{transform-box:fill-box;transform-origin:50% 50%;transform:scale(.8)}body.harHareket .harkap svg #harS .city>*:nth-child(n+3){display:none}body.harTam #hs198b,#hs198b{display:none!important}';document.head.appendChild(st);}catch(e){}})();
