/* ===== EK 27: asker terfi düğmeleri büyük ===== */
(function(){try{if(typeof document==='undefined'||window.__ek27)return;window.__ek27=1;
const st=document.createElement('style');st.textContent='.kc-sure{margin:6px 0;height:9px;border-radius:5px;background:#2a1a0c;overflow:hidden}.kc-sure i{display:block;height:100%;background:#e0584a}.kc-yz{text-align:center;font-weight:800;color:#e8c25a;font-size:13px;margin-top:4px}.terfiler{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.terfiler .mini{min-height:54px;padding:8px 6px;font-size:15px;line-height:1.2;border-radius:12px;border:1.5px solid rgba(224,179,84,.7);background:linear-gradient(160deg,#3d2a12,#1f1409);color:#f3e2b8;font-weight:700;white-space:normal}.terfiler .mini:disabled{opacity:.45}';document.head.appendChild(st);
}catch(e){}})();

/* ===== EK 27b: görsel bağları ===== */
(function(){try{if(window.__ek27b)return;window.__ek27b=1;const U=['acemi','azap','okcu','akinci','yeniceri','kemankes','sipahi'];
let c='.terfiler .mini[data-u],.o173p[data-u]{background-repeat:no-repeat;background-size:44px 44px;background-position:6px 50%;padding-left:56px!important;text-align:left}';
U.forEach(u=>{c+='.terfiler .mini[data-u="'+u+'"],.o173p[data-u="'+u+'"]{background-image:url(kart/terfi/'+u+'.webp)}';});
c+='[data-sh200="mulk"] i{font-size:0!important;background:url(kart/ikon/mulk.webp) center/cover no-repeat,rgba(20,12,6,.75)}';
c+='.sy-sonuc .sy-buyukik{font-size:0;width:120px;height:120px;margin:0 auto 4px;border-radius:12px;border:2px solid #6b4a1f;background:url(kart/cep/kacis4.jpg) no-repeat;background-size:480px 120px}';
c+='.sy-sonuc.iyi .sy-buyukik{background-position:0 0}.sy-sonuc.kotu .sy-buyukik{background-position:-360px 0}';
c+='.sy-olay.k::before{content:"";display:block;width:120px;height:120px;margin:0 auto 6px;border-radius:12px;border:2px solid #6b4a1f;background:url(kart/cep/kacis4.jpg) -240px 0/480px 120px no-repeat}';
c+='#kr226 .k::before{content:"";display:block;height:158px;margin:0 0 8px;border-radius:10px;background:url(kart/ikon/kriz.webp) center/cover no-repeat;border:1px solid rgba(224,96,58,.5)}';
c+='#kr226 .k.kt-veba::before{background-image:url(kart/ikon/liman.webp)}#kr226 .k.kt-pusu::before{background-image:url(kart/savas/arazi_orman.jpg)}#kr226 .k.kt-isyan::before{background-image:url(kart/ikon/isyan.webp)}#kr226 .k.kt-yara::before{background-image:url(kart/ikon/yara.webp);background-color:#fff}';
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
/* bir hamlede katmanların her biri ayrı ayrı çizmesin: hamle bitince tek çizim */
bagla('duelloCevap',f=>function(){if(window.__bekCiz)return f.apply(this,arguments);window.__bekCiz=1;try{return f.apply(this,arguments);}finally{const v=window.__bekCiz;window.__bekCiz=0;if(v===2)render();}});
/* 4) seyirci (arena) */
bagla('duelloBitir',f=>function(z){const d=S.duello;const r=f.apply(this,arguments);try{if(d&&d.tip==='arena'&&!d.seyirci280){d.seyirci280=1;const o=d.canMax?d.can/d.canMax:0;let t;
  if(z&&o>=.6){itibarEkle(2);halkGonulEkle(S.sehir,3);t='👏 Meydan seni alkışladı: temiz ve zarif bir galibiyetti. (nam +2, halkın gönlü +3)';}
  else if(z){halkGonulEkle(S.sehir,1);t='👏 Seyirciler zor bir galibiyete ayakta tezahürat etti. (halkın gönlü +1)';}
  else{t='😶 Seyirciler sessizce dağıldı; ama cesaretini gördüler.';}
  d.sonMetin+=' '+t;}}catch(e){}return r;});
/* 3) yenilene karar + ekran bilgileri */
const KARARLI=d=>d&&d.bitti&&d.zafer&&!['ogretici','ogrreis','turnuva','arena','meydan','saf'].includes(d.tip)&&!d.karar280;
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-d280]');if(!b)return;e.preventDefault();e.stopPropagation();const d=S&&S.duello;if(!KARARLI(d))return;const k=b.getAttribute('data-d280');d.karar280=k;let t;
 try{if(k==='af'){itibarEkle(3);halkGonulEkle(S.sehir,4);t=`${d.ad} dizlerinin üstünde kaldı; onu bağışladın. Çevredekiler bunu konuşacak. (nam +3, halkın gönlü +4)`;}
 else if(k==='esir'){const f=Math.max(25,Math.round((d.odul||60)*0.8+20));S.para+=f;korkuEkle(3);t=`${ekTR(d.ad,'yi')} esir aldın; adamları fidye olarak ${f} akçe gönderdi. (korku +3)`;}
 else{korkuEkle(8);halkGonulEkle(S.sehir,-4);t=`${ekTR(d.ad,'yi')} öldürdün. Haber hızla yayıldı; seni görenler yol veriyor ama gözlerini kaçırıyor. (korku +8, halkın gönlü −4)`;}}catch(x){}
 d.sonMetin+=' '+t;try{kaydet();}catch(x){}
 const ov=document.getElementById('s134');if(ov){const kr=ov.querySelector('.d280kr');if(kr)kr.remove();const p=ov.querySelector('.s134c p');if(p)p.textContent+=' '+t;const tb=ov.querySelector('#s134b');if(tb)tb.style.display='';}
 render();},true);
try{new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(!n||n.id!=='s134')return;const d=S&&S.duello;if(!KARARLI(d))return;const tb=n.querySelector('#s134b');if(!tb)return;const kr=document.createElement('div');kr.className='d280kr';kr.innerHTML='<b>Yenilene ne yapacaksın?</b><button data-d280="af">🤝 Bağışla<small>halk sever, nam artar</small></button><button data-d280="esir">⛓ Esir al<small>fidye akçesi, biraz korku</small></button><button data-d280="oldur">🗡 Öldür<small>korku artar, halk huysuzlanır</small></button>';tb.style.display='none';tb.parentNode.insertBefore(kr,tb);}));}).observe(document.body,{childList:true});}catch(e){}
const st=document.createElement('style');st.textContent='.d280kr{display:flex;flex-direction:column;gap:6px;margin-top:8px}.d280kr b{color:#f3e2b8;font-size:13px}.d280kr button{min-height:44px;border-radius:10px;border:1px solid #c9a24a;background:linear-gradient(160deg,#3a2614,#1c120a);color:#f3e2b8;font:inherit;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2px 6px}.d280kr small{font-weight:400;font-size:10px;opacity:.8}';document.head.appendChild(st);
})();
;
;(function __poz282(){
if(typeof window==='undefined'||window.__poz282||!document.body)return;window.__poz282=1;
const KR=d=>d&&d.bitti&&d.zafer&&!['ogretici','ogrreis','turnuva','arena','meydan','saf'].includes(d.tip);
try{new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(!n||n.id!=='s134')return;setTimeout(()=>{try{const d=S&&S.duello;const kr=n.querySelector('.d280kr');if(!kr||!KR(d))return;if(d.set179&&!kr.querySelector('.d282f')){const im=document.createElement('img');im.className='d282f';im.src='kart/duel/'+d.set179+'_7.webp';im.alt='';kr.insertBefore(im,kr.firstChild);}}catch(e){}},0);}));}).observe(document.body,{childList:true});}catch(e){}
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-d280]');if(!b)return;const k=b.getAttribute('data-d280');if(!/^(af|esir|oldur)$/.test(k))return;const ov=document.getElementById('s134');const ic=ov&&ov.querySelector('.s134i');if(ic){ic.innerHTML='<img class="d282k" src="kart/duel/karar_'+k+'.jpg" alt="">';}},true);
const st=document.createElement('style');st.textContent='.d282f{display:block;margin:0 auto 4px;max-height:110px;width:auto}.d282k{width:100%;border-radius:12px;display:block}.s134i:has(.d282k){font-size:0;margin-bottom:6px}';document.head.appendChild(st);
})();


;(function __hf284(){try{if(typeof document==='undefined'||window.__hf284)return;window.__hf284=1;
const st=document.createElement('style');st.textContent='.harkap.lv1 .anit,.harkap.lv2 .anit,.harkap.lv3 .anit{display:none!important}';document.head.appendChild(st);}catch(e){}})();

/* ===== ADIM 284: şehir menüsü sadeleşti (küçük düğmeler kalktı, Mülkler düğmesi), alt mekânlar ana mekâna taşındı ===== */
/* şehir ekranı menü çubuğuna sığar: iOS tarayıcıda vh, araç çubukları yokmuş gibi büyük ölçülür; taşarsa gerçek boya göre küçültülür */
;(function(){if(typeof document==='undefined'||!document.body||!document.head||window.__sig62)return;
const olc=()=>{const g=document.querySelector('#app .win .sh200'),nv=document.getElementById('nav');if(!g||!nv||!g.offsetHeight||!nv.offsetHeight)return;const w=g.closest('.win'),k=document.body.style,sv=w.querySelector('svg.sh200sv');k.removeProperty('--sht');k.removeProperty('--shr');
 const tas=()=>w.getBoundingClientRect().bottom+(window.scrollY||0)+4-nv.getBoundingClientRect().top;let t=tas();if(t<=0)return;const b=g.querySelector('.sh200b'),h=b.offsetHeight,sira=Math.max(1,Math.round(g.offsetHeight/(h+6))),y=Math.max(66,Math.floor(h-t/sira));k.setProperty('--sht',y+'px');t=tas();if(t>0&&sv){const r=sv.getBoundingClientRect().height;k.setProperty('--shr',Math.max(96,Math.floor(r-t))+'px');}};
window.__sig62=()=>{try{olc();}catch(e){}};let z=0;const sonra=()=>{clearTimeout(z);z=setTimeout(window.__sig62,60);};
setTimeout(()=>{const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(S&&S.mod==='sehir'&&!S.panel){window.__sig62();sonra();}}catch(e){}return x;};},0);
window.addEventListener('resize',sonra);if(window.visualViewport)window.visualViewport.addEventListener('resize',sonra);})();
;(function __sh284(){try{if(typeof document==='undefined'||window.__sh284)return;window.__sh284=1;
const st=document.createElement('style');st.textContent='body.sh200on #app .win .sh200 .v88b{grid-column:1/-1!important}.sh200k,.sh200p,body.sd228 #app .win .sh200k{display:none!important}body.sh200on #app .win .sh200{padding:0 8px;margin:6px 0 10px}body.sd228.sh200on #app .win .sh200 .sh200b{height:var(--sht,clamp(66px,11.6vh,112px))!important;max-height:none!important}body.sh200on #app .win .sh200 .sh200b[data-sd228c]{grid-column:1/-1!important;background-position:center 40%}body.sh200on #app .win .sh200.evv .sh200b[data-sd228c]{grid-column:span 2!important}.p284{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px 10px 6px}.p284 button{padding:9px 4px;border-radius:12px;border:1.5px solid rgba(224,179,84,.6);background:rgba(30,18,8,.85);color:#f2dfae;font:inherit;font-size:13px;display:flex;flex-direction:column;align-items:center;gap:2px}.p284 button i{font-style:normal;font-size:20px}.p284 button:active{transform:scale(.97)}';document.head.appendChild(st);
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
const f0=gfn('render');
if(f0){window.__rTmp284=function(){const r=f0.apply(this,arguments);try{const g=document.querySelector('#app .sh200');
 if(g&&!g.querySelector('[data-b="mulk"]')){const cik=g.querySelector('[data-sd228c]');
  const h='<button class="sh200b" data-b="mulk" style="background-image:linear-gradient(180deg,rgba(10,6,3,.05) 25%,rgba(10,6,3,.88)),url(kart/mekan/hazine.jpg)"><i>🏠</i><b>Mülkler</b><small>ev, banka</small></button>';
  if(cik)cik.insertAdjacentHTML('beforebegin',h);else g.insertAdjacentHTML('beforeend',h);}
 /* ana hikâyenin bu şehirde işi varsa düğmesi en üsttedir (oyun_08 tileBilgi; eski kutular bu menüde görünmez) */
 const v88=g&&!(S.rp229z&&!S.rp229serbest)&&!g.querySelector('[data-b="varis"]')&&window.__v88&&window.__v88.tile();
 if(v88)g.insertAdjacentHTML('afterbegin','<button class="sh200b v88b" data-b="varis" '+(S.aktif?'disabled ':'')+'style="background-image:linear-gradient(180deg,rgba(10,6,3,.05) 25%,rgba(10,6,3,.88)),url(kart/mekan/divan.jpg)"><i>🗝</i><b>'+v88.ad+'</b><small>'+v88.alt+'</small></button>');
 /* evin bu şehirdeyse kapısı şehir menüsündedir */
 const e=S.ev2,var_=g&&g.querySelector('[data-b="evim"]');if(g&&e&&e.c===S.sehir&&!var_){let n=0;try{n=window.__gl159.okunmamis();}catch(x){}const m=g.querySelector('[data-b="mulk"]');
  if(m){g.classList.add('evv');m.insertAdjacentHTML('afterend','<button class="sh200b" data-b="evim" style="background-image:linear-gradient(180deg,rgba(10,6,3,.05) 25%,rgba(10,6,3,.88)),url(kart/mekan/harem.jpg)"><i>🔑</i><b>Evin</b><small>'+(e.tadilat?'tadilat sürüyor':n?n+' yeni mektup':e.kira?'kiralık ev':'dinlen, aile')+'</small></button>');}}}catch(e){}return r;};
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
 han:[['💼','İşverenler','iş, görev','data-iv="1" data-a="krl" data-t="han159" data-k="kisi" data-m285="act"'],['🗣','Hancı','sohbet','data-a="hanci" data-m285="act"'],['🛏','Dinlen','bir gece kal','data-a="dinlen" data-m285="pass"'],['🗝','Odan','kirala, elçi, mektup','data-sy79="oda"'],['👥','Kişiler','han halkı','data-alt="tanis" data-a="krl" data-t="han159" data-k="kisi" data-m285="act"'],['🕵','Muhbir','haber, casusluk','data-cs91="ac"'],['⚫','Dama','bahisli bir el','data-hn86="dama"',()=>!!window.__hn86],['🪕','Ozanlar','şiir, destan','data-hn86="ozan"',()=>!!(window.__hn86&&window.__hn86.ozanVar())],['⛓','Esirler','sat, bağışla','data-es88="ac"',()=>!!(window.__es88&&window.__es88.D().n)],['⚔','Paralı birlik','tut, öde','data-pr99="ac:0"',()=>!!(window.__pr99&&window.__pr99.varMi())]],
 /* kendi şehrinde konuşulacak lord yoktur; vergi, vali ve garnizon krallık ekranındaki şehir sayfasındadır */
 lord:[['👑','Şehri yönet','vergi, vali, garnizon','data-a="krlGit" data-k="$C"',()=>benimS()],['🤝','Konuş','sohbet, armağan, hizmet','data-a="krl" data-t="sl79" data-k="ac" data-m285="pass"',()=>!benimS()],['📜','Şehir düzeni','kim yönetir','data-dz99="$C"'],['👥','Kişiler','saray halkı','data-a="krl" data-t="lord159" data-k="kisi" data-m285="act"'],['🕌','Ulu Cami','dua, vakıf','data-b="m_ibadet" data-m285="pass"']]};
const KEEP={lord:'.lr203'},benimS=()=>sahipOf(S.sehir)==='oyuncu';
/* lordun kapısı neden kapalı? kısa neden ya da null. Düğmenin altında ve Huzur sayfasında yazar */
window.__lordEngel=function(ne){try{const c=S.sehir,n=nam(),R=window.__t152&&window.__t152.rulerOf(c),izin=S.kabulIzin&&S.kabulIzin[c]===S.gun;
 if(n<1&&!izin)return 'önce nam kazan';
 if(ne==='konus'){const g=S.kabulGun&&S.kabulGun[c];return g!=null&&S.gun-g<7?(7-(S.gun-g))+' gün sonra':null;}
 if(R&&n<R.nam)return NAM[R.nam].ad+' olmalısın';
 if(ne==='sohbet'&&window.__sb63){const d=window.__sb63.durum('lord',c);return d&&!d.ac?d.m:null;}}catch(e){}return null;};
const lordEngel=t=>/sb63/.test(t[3])?null/* konuşma hep açık: namı yetmeyeni kapıda kâtip karşılar (oyun_79) */:/"konus"/.test(t[3])?window.__lordEngel('konus'):null;
UI.m285=UI.m285||{};
const pi=gfn('panelIcerik');
if(pi){const prev=window.__pTmp284||pi;const w=function(k){const h=prev.apply(this,arguments);try{if(!M[k]||typeof h!=='string')return h;
 const tp=document.createElement('template');tp.innerHTML=h;
 tp.content.querySelectorAll('.p284').forEach(e=>e.remove());
 if(UI.m285[k]==='sec')return '<button class="m285b" data-m285="back">‹ Menü</button>'+tp.innerHTML;
 const keep=KEEP[k]&&tp.content.querySelector(KEEP[k]);
 return (keep?keep.outerHTML:'')+'<div class="m285g'+(M[k].filter(t=>!t[4]||t[4]()).length>6?' uc':'')+'">'+M[k].filter(t=>!t[4]||t[4]()).map(t=>{const en=k==='lord'?lordEngel(t):null;return '<button '+t[3].replace('$C',S.sehir)+(en?' class="engel"':'')+'><i>'+t[0]+'</i><b>'+t[1]+'</b><small>'+(en||(k==='lord'&&/sb63/.test(t[3])&&window.__sy79&&!window.__sy79.kabul(S.sehir)?'önce kapıdaki kâtip':t[2]))+'</small></button>';}).join('')+'</div>';}catch(e){return h;}};
 window.__pTmp284=w;try{(0,eval)('panelIcerik=window.__pTmp284');}catch(e){}
 try{const st=document.createElement('style');st.textContent='.m285g button.benim{position:relative;background:linear-gradient(160deg,color-mix(in srgb,var(--accent) 34%,var(--card)),var(--card))!important}.m285g button.benim small{color:#a9d98a!important;opacity:1}.m285g button.benim::before{content:"✓";position:absolute;top:6px;right:8px;font:700 13px/1 system-ui;color:#a9d98a}.mal.kervan{flex-wrap:wrap}.mal.kervan .mad{flex:1 1 70%}.mal.kervan .mfi{flex:1 1 100%;display:flex;flex-direction:row;flex-wrap:wrap;justify-content:flex-start;gap:6px;margin-top:6px}.m285g.mlk,.m285g.uc{grid-template-columns:repeat(3,1fr)!important}.m285g.uc{gap:8px}html body #app .win .m285g.uc.uc button{padding:10px 4px!important;min-height:92px!important}.m285g.uc button small{line-height:1.2}.m285g button.engel i,.m285g button.engel b{opacity:.5}.m285g button.engel small{color:#f0c98a!important}.win .note.lordned{margin:6px 0!important;padding:0 12px!important;font-size:13px}';document.head.appendChild(st);}catch(e){}}
const r0=gfn('render');
if(r0){window.__rTmp285=function(){window.__cizSay=(window.__cizSay||0)+1;try{for(const k in M)if(S.panel!==k)UI.m285[k]=null;}catch(e){}return r0.apply(this,arguments);};
 try{(0,eval)('render=window.__rTmp285');}catch(e){}}
/* hafif çizim: yalnız düğmeyi bulmak için; ekran ölçümü yapılmaz, hemen ardından asıl çizim gelir */
window.__cizSay=0;
function hafifCiz(){window.__hafif=1;try{render();}finally{window.__hafif=0;}}
window.__hafifCiz=hafifCiz;
window.addEventListener('click',function(ev){try{const b=ev.target.closest&&ev.target.closest('[data-m285]');if(!b||!M[S.panel])return;const m=b.dataset.m285,k=S.panel;
 if(m==='back'){UI.m285[k]=null;if(k==='han')UI.hanSek=null;else if(k==='lord')UI.lordSek=null;ev.stopPropagation();ev.preventDefault();render();}
 else if(m==='go'){UI.m285[k]='sec';ev.stopPropagation();ev.preventDefault();render();}
 else if(m==='act'){UI.m285[k]='sec';if(k==='han')UI.hanSek=null;ev.stopImmediatePropagation();ev.preventDefault();
  const sel=[...b.attributes].filter(a=>a.name.startsWith('data-')&&a.name!=='data-m285').map(a=>'['+a.name+'="'+a.value+'"]').join('');
  const bul=()=>[...document.querySelectorAll('#app .win '+sel)].find(e=>!e.closest('.m285g'));
  hafifCiz();const t=bul();if(!t||t.disabled){render();return;}const n0=window.__cizSay;t.click();if(b.dataset.sd203==='hediyeac')UI.m285[k]=null;/* hediye kendi penceresinde açılır; arkada ana menü kalsın */if(window.__cizSay===n0)render();}
 }catch(e){}},true);
}catch(e){}})();
;(function __mn286(){try{if(typeof document==='undefined'||window.__mn286)return;window.__mn286=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
// t: [simge,başlık,alt,seçici(gerçek düğme),mod] mod: clk=gerçek düğmeyi tıkla, grp=eşleşen düğmeleri listele
const M={
 mulk:[['🔑','Ev kirala','günlük kira','[data-t="ev159"][data-k="kira"]','clk'],['🏠','Ev satın al','kendi evin','[data-t="ev159"][data-k="al"]','clk'],['🌾','Çiftlik','toprak, ürün','[data-k="ciftlik"]','clk'],['🏚','Han','han satın al','[data-a="emAl"][data-k="han"]','clk'],['🏛','Vakıf','hayır eseri','[data-t="mk164"][data-k="vakif"]','clk'],['🏦','Banka','para, borç','[data-b="banka"]','clk']],
 banka:[['📥','Para yatır','mevduat, hesap','[data-k^="mevYatir"],[data-k="bankaAc"]','grp'],['💰','Lorda borç','lordla ilişki','[data-a="borcVer"]','grp'],['📜','İltizam','şehir vergisi','[data-a="iltizam"]','clk']]};
UI.m286=UI.m286||{};
/* Mülkler: evin, bu şehirdeki mülklerin, alınabilecek her mülk (fiyatı ve eksiğiyle), vakıf, banka */
const KISA={maden:'Maden',liman:'Liman payı',hara:'Hara'};
function mulkMenu(t,h,g){if(UI.mulkSek==='vakif')return h;const geri='<button class="m285b" data-m286="back">‹ Menü</button>',c=S.sehir,e=S.ev2,fm=n=>Math.round(n).toLocaleString('tr-TR'),L=[];
 const ev=t.querySelector('.evsec'),kart=[...t.querySelectorAll('.emlakkart')];
 const sahip=(S.emlak||[]).filter(x=>x.sehir===c),bas=(S.emlak||[]).filter(x=>x.sehir!==c&&CITIES[x.sehir]);
 if(g==='ev'&&ev)return geri+ev.outerHTML;
 if(String(g).startsWith('mlk')){const i=+g.slice(3);if(kart[i])return geri+'<div class="sec">'+kart[i].outerHTML+'</div>';}
 const oz=o=>[...o.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name+'="'+a.value+'"').join(' ');
 const al=(sec,i,ad,alt,f)=>{const o=typeof sec==='string'?t.querySelector(sec):sec;if(!o)return;const en=S.aktif?'Yoldayken alınmaz':o.disabled?fm(Math.max(1,f-S.para))+' akçe eksik':'';L.push([en?'data-m286yok="'+ad+': '+fm(f)+' akçe gerek, '+en+'."':oz(o),i,ad,alt,!!en]);};
 if(!e){al('[data-t="ev159"][data-k="kira"]','🔑','Ev kirala','günde 4 akçe',28);al('[data-t="ev159"][data-k="al"]','🏠','Ev satın al','3.000 akçe',3000);}
 else if(e.c===c)L.push(['data-b="evim"','🔑','Evine gir',e.kira?'kiralık · '+e.oda+' oda':e.oda+' oda']);
 else L.push(['data-m286="ev"','🏠','Evin',CITIES[e.c].ad+' · taşın']);
 sahip.forEach((x,i)=>{const T=EMLAK_TUR[x.tur],dolu=Object.keys(x.depo||{}).some(m=>x.depo[m]>0),ekim=x.tur==='ciftlik'&&!x.ekildi&&!x.kahya&&mevsim()==='ilkbahar';L.push(['data-m286="mlk'+i+'"',T.i,KISA[x.tur]||T.ad,ekim?'ekim zamanı!':dolu?'ambarda mal var':'senin · seviye '+x.lvl,0,1]);});
 t.querySelectorAll('[data-a="emAl"]').forEach(o=>{const k=o.dataset.k,T=EMLAK_TUR[k],f=emlakBedel(k,c);al(o,T.i,KISA[k]||T.ad,fm(f)+' akçe',f);});
 L.push(['data-a="krl" data-t="mk164" data-k="vakif"','🏛','Vakıf','hayır eseri'],['data-b="banka"','🏦','Banka','para, borç']);
 return '<div class="m285g mlk">'+L.map(x=>'<button '+x[0]+(x[4]?' class="engel"':x[5]?' class="benim"':'')+'><i>'+x[1]+'</i><b>'+x[2]+'</b><small>'+x[3]+'</small></button>').join('')+'</div>'+(bas.length?'<p class="note lordned">Başka şehirlerde: '+bas.map(x=>CITIES[x.sehir].ad+' '+(KISA[x.tur]||EMLAK_TUR[x.tur].ad).toLocaleLowerCase('tr')).join(', ')+'.</p>':'');}
/* Banka: para yatır, çek, kendi bankan, tefecilik (sermaye, mektuplar, borçlular), lorda borç, iltizam.
   Bu menü eskiden yalnız yatırma ve lorda borcu geçiriyordu: yatan para çekilemiyor, tefecilik hiç açılmıyordu (28 Aralık) */
function bankaMenu(t,g){const c=S.sehir,fm=n=>Math.round(n).toLocaleString('tr-TR'),B=S.banka||{},m=(B.mev||{})[c],bk=(B.bank||{})[c],F=window.__bk85,A=window.__tf156,T=A?A.TF():{kr:{},mek:[],serm:0,soh:0},e=x=>String(x==null?'':x).replace(/[&<>"]/g,'');
 const geri=(v,a)=>'<button class="m285b" data-m286="'+(v||'back')+'">‹ '+(a||'Menü')+'</button>',y85='data-a="krl" data-t="y85" data-k="',t156='data-a="krl" data-t="t156" data-k="',not=x=>'<p class="note bn28">'+x+'</p>';
 const kare=L=>'<div class="m285g uc bn28g">'+L.map(x=>'<button '+x[0]+(x[4]?' class="engel"':x[5]?' class="benim"':'')+'><i>'+x[1]+'</i><b>'+x[2]+'</b><small>'+x[3]+'</small></button>').join('')+'</div>';
 const yok=(ad,ne)=>'data-m286yok="'+ne.charAt(0).toLocaleUpperCase('tr')+ne.slice(1)+'"',bed=(at,ad,f,ek)=>S.para>=f?[at,0]:[yok(ad,fm(f)+' akçe gerek, '+fm(f-S.para)+' akçe eksik.'),1];
 const banka=Object.keys(B.bank||{}).length>0,kr=Object.keys(T.kr).filter(x=>T.kr[x].borc>0).sort((x,y)=>A.bag(y)-A.bag(x)),dr=b=>b<.3?'rahat':b<.7?'bağımlı':b<1?'sana muhtaç':'batık';
 if(g==='yatir')return geri()+not('Yılda %'+(F.mevOran(c)*100).toFixed(1).replace('.',',')+' faiz işler. Şehir düşerse ya da sarraf batarsa paran yanabilir.')+kare([500,2000,5000,20000].map(n=>{const q=bed(y85+'mevYatir" data-n="'+n+'"','Yatır',n);return [q[0],'📥',fm(n),'akçe yatır',q[1]];}).concat([[S.para>=200?y85+'mevYatirHepsi"':yok('Yatır','kesende yeterli akçe yok.'),'💰','Yarısı',fm(Math.floor(S.para/2/100)*100)+' akçe',S.para<200]]));
 if(g==='bank'&&bk){const mu=bk.muhafiz?0:bed(y85+'bankaMuh"','Muhafız',F.muh(c)),bu=(bk.sv||0)>=10?[yok('Şube','şube daha fazla büyümez.'),1]:bed(y85+'bankaBuyut"','Şube',F.buyut(c));
  return geri()+not('Halkın sana emaneti '+fm(bk.halk)+' akçe. Haftada yaklaşık '+fm(F.kar(c))+' akçe kazandırır.')+kare([bk.muhafiz?[yok('Muhafız','muhafızların kapıda nöbette.'),'🛡','Muhafız','kapıda nöbette',0,1]:[mu[0],'🛡','Muhafız tut',fm(F.muh(c))+' akçe',mu[1]],[bu[0],'➕','Şubeyi büyüt',(bk.sv||0)>=10?'en büyük hâli':fm(F.buyut(c))+' akçe',bu[1]]])+not('Muhafız, halkın bankaya hücum etme tehlikesini azaltır. Seviye '+(bk.sv||0)+'/10.');}
 if(g==='tef'&&banka){const n=T.mek.length;return geri()+not('Lordlar mektup yazıp borç ister, faiz her ay işler. Borç şehrin sınırına varırsa şehri kadı hükmüyle devralırsın.')+kare([['data-m286="serm"','🏦','Sermaye',fm(T.serm||0)+' akçe'],['data-m286="mek"','📨','Mektuplar',n?n+' lord bekliyor':T.aktif?'şimdilik yok':'önce sermaye koy',0,n>0],['data-m286="bor"','📒','Borçlular',kr.length?fm(kr.reduce((a,x)=>a+T.kr[x].borc,0))+' akçe':'kimse yok']])+not('Tefeci şöhretin '+T.soh.toFixed(1)+'/10.'+(T.soh>=5?' Lordlar kapıyı kapadı, şöhretin düşene dek borç istemezler.':''));}
 if(g==='serm'&&banka)return geri('tef','Tefecilik')+not('Sermayen '+fm(T.serm||0)+' akçe. '+(T.aktif?'Borçlar buradan verilir, tahsil edilen para buraya döner.':'Başlamak için en az 20.000 akçe koy.'))+kare([20000,50000,100000].map(n=>{const q=bed(t156+'serm" data-n="'+n+'"','Sermaye',n);return [q[0],'📥',fm(n),'akçe koy',q[1]];}).concat((T.serm||0)>=1?[[t156+'serm" data-n="cek"','📤','Hepsini çek',fm(T.serm)+' akçe']]:[]));
 if(g==='mek'&&banka)return geri('tef','Tefecilik')+(T.mek.length?T.mek.map((x,i)=>'<div class="bn28s"><span><b>'+e(CITY_EK[x.c].lord)+'</b><small>'+CITIES[x.c].ad+' · '+fm(x.n)+' akçe istiyor · '+Math.max(0,x.bit-S.gun)+' gün</small></span><button '+((T.serm||0)>=x.n?t156+'mekK" data-i="'+i+'"':yok('Borç','sermayen yetmiyor.')+' class="engel"')+'>Ver</button><button '+t156+'mekR" data-i="'+i+'">Reddet</button></div>').join(''):not(!T.aktif?'Mektup gelmesi için en az 20.000 akçe sermaye koy.':(T.serm||0)<2000?'Sermayen azaldı. Biraz daha koyarsan lordlar yine yazar.':'Şimdilik bekleyen mektup yok. Lordlar ayda bir yazar.'));
 if(g==='bor'&&banka)return geri('tef','Tefecilik')+(kr.length?'<div class="bn28l">'+kr.map(x=>'<button data-m286="bor:'+x+'"><b>'+CITIES[x].ad+'</b><small>'+fm(T.kr[x].borc)+' akçe · %'+Math.round(A.bag(x)*100)+' '+dr(A.bag(x))+(T.kac[x]?' ⚠':'')+'</small></button>').join('')+'</div>':not('Sana borcu olan lord yok.'));
 if(String(g).startsWith('bor:')&&banka){const x=String(g).slice(4),k=T.kr[x];if(k){const h=A.hacizHaz(x);return geri('bor','Borçlular')+not('<b>'+e(CITY_EK[x].lord)+'</b> ('+CITIES[x].ad+') sana '+fm(k.borc)+' akçe borçlu. Şehrin sınırı '+fm(A.cap(x))+' akçe.')+(T.kac[x]?not('⚠ Başka devlete sığınmak üzere, '+Math.max(0,T.kac[x].bit-S.gun)+' gün içinde haczetmezsen alacağın yanar.'):'')+kare([[t156+'tahsil" data-c="'+x+'"','💸','Tahsil et',fm(k.borc<=300?k.borc:k.borc*(A.bag(x)>=1?.15:.35))+' akçe, ilişki −8'],[h?yok('Haciz',e(h)):t156+'haciz" data-c="'+x+'"','📜','Haciz',h?'henüz olmaz':'şehri devral',!!h]])+(h?not(e(h)):'');}g='bor';return bankaMenu(t,g);}
 if(g==='borc'){const b=[...t.querySelectorAll('[data-a="borcVer"]')];if(b.length)return geri()+'<div class="chips m286c">'+b.map(o=>{o.classList.remove('sd228x');return o.outerHTML;}).join('')+'</div>';}
 const L=[['data-m286="yatir"','📥','Para yatır','yılda %'+(F.mevOran(c)*100).toFixed(1).replace('.',',')+' faiz']];
 if(m&&m.t>=1)L.push([y85+'mevCek"','📤','Paranı çek',fm(m.t)+' akçe',0,1]);
 if(bk)L.push(['data-m286="bank"','🏦','Bankan','haftada ≈'+fm(F.kar(c)),0,1]);else{const f=F.bedel(c),q=nam()<2?[yok('Banka','banka için önce '+NAM[2].ad+' olmalısın.'),1]:bed(y85+'bankaAc"','Banka',f);L.push([q[0],'🏦','Banka aç',nam()<2?NAM[2].ad+' ol':fm(f)+' akçe',q[1]]);}
 L.push(banka?['data-m286="tef"','💸','Tefecilik',T.mek.length?T.mek.length+' mektup var':'lordlara faizle borç']:[yok('Tefecilik','önce kendi bankanı aç.'),'💸','Tefecilik','önce banka aç',1]);
 const al=(S.alacak||[]).find(x=>x.sehir===c);if(al)L.push([yok('Lorda borç',fm(al.ana+al.faiz)+' akçe '+Math.max(0,al.vade-S.gun)+' gün sonra dönecek.'),'💰','Lorda borç',Math.max(0,al.vade-S.gun)+' gün sonra döner',0,1]);else if(t.querySelector('[data-a="borcVer"]'))L.push(['data-m286="borc"','💰','Lorda borç','90 gün sonra döner']);
 const il=t.querySelector('[data-a="iltizam"]'),I=(S.iltizam||[]).find(x=>x.sehir===c);if(I)L.push([yok('İltizam',(364-(S.gun-I.bas))+' gün daha iltizam sende.'),'📜','İltizam',fm(I.top)+' akçe toplandı',0,1]);else if(il){const f=iltizamBedel(c),q=nam()<1?[yok('İltizam','iltizam için önce '+NAM[1].ad+' olmalısın.'),1]:bed('data-a="iltizam"','İltizam',f);L.push([q[0],'📜','İltizam',fm(f)+' akçe',q[1]]);}
 const bas=Object.keys(B.mev||{}).filter(x=>x!==c&&B.mev[x]&&B.mev[x].t>=1&&CITIES[x]);
 return kare(L)+(bas.length?not('Başka şehirlerdeki paran: '+bas.map(x=>CITIES[x].ad+' '+fm(B.mev[x].t)).join(', ')+'.'):'');}
try{const st=document.createElement('style');st.textContent='.win .note.bn28{margin:8px 0!important;padding:0 14px!important;font-size:15px;line-height:1.4}.bn28s{display:flex;align-items:center;gap:7px;margin:8px 10px;padding:8px 10px;border-radius:13px;border:1.5px solid var(--accent);background:#0003}.bn28s span{flex:1;min-width:0}.bn28s b,.bn28s small{display:block}.bn28s b{font-size:15px}.bn28s small{font-size:13px;opacity:.9}.bn28s button{min-height:44px;padding:0 11px;border-radius:11px;border:1.5px solid var(--accent);background:var(--card);color:var(--fg);font:inherit;font-size:14px}.bn28s button.engel{opacity:.5}.bn28l{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:8px 10px}.bn28l button{min-height:50px;padding:5px 9px;text-align:left;border-radius:12px;border:1.5px solid var(--accent);background:#0003;color:var(--fg);font:inherit}.bn28l b,.bn28l small{display:block}.bn28l b{font-size:15px}.bn28l small{font-size:12.5px;opacity:.9}';document.head.appendChild(st);}catch(e){}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-m286yok]');if(!b)return;ev.stopPropagation();ev.preventDefault();toast(b.dataset.m286yok);},true);
const pi=gfn('panelIcerik');
if(pi){const prev=window.__pTmp284||pi;const w=function(k){const h=prev.apply(this,arguments);try{if(!M[k]||typeof h!=='string')return h;
 const tp=document.createElement('template');tp.innerHTML=h;
 const tp0=tp.content.cloneNode(true);
 tp.content.querySelectorAll('.p284').forEach(e=>e.remove());
 const g=UI.m286[k];
 if(k==='mulk')return mulkMenu(tp0,tp.innerHTML,g);
 if(k==='banka'&&window.__bk85)return bankaMenu(tp0,g);
 if(g!=null&&M[k][g]&&M[k][g][4]==='grp'){const bs=[...tp.content.querySelectorAll(M[k][g][3])];
  return '<button class="m285b" data-m286="back">‹ Menü</button><div class="chips m286c">'+bs.map(b=>{b.classList.remove('sd228x');return b.outerHTML}).join('')+'</div>';}
 const tx=k==='banka'?tp.content.querySelector('.tx'):null;
 return (tx?tx.outerHTML:'')+'<div class="m285g">'+M[k].map((t,i)=>{const o=tp0.querySelector(t[3]);if(!o)return '';const at=t[4]==='clk'?[...o.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name+'="'+a.value+'"').join(' '):'data-m286="'+i+'"';return '<button '+at+'><i>'+t[0]+'</i><b>'+t[1]+'</b><small>'+t[2]+'</small></button>';}).join('')+'</div>';}catch(e){return h;}};
 window.__pTmp284=w;try{(0,eval)('panelIcerik=window.__pTmp284');}catch(e){}}
const r0=gfn('render');
if(r0){window.__rTmp286=function(){try{if(S.panel!=='mulk'&&UI.mulkSek)UI.mulkSek=null;for(const k in M)if(S.panel!==k)UI.m286[k]=null;}catch(e){}return r0.apply(this,arguments);};
 try{(0,eval)('render=window.__rTmp286');}catch(e){}}
document.addEventListener('click',function(ev){try{const b=ev.target.closest&&ev.target.closest('[data-m286]');if(!b||!M[S.panel])return;const k=S.panel,v=b.dataset.m286;
 ev.stopPropagation();ev.preventDefault();
 if(v==='back'){UI.m286[k]=null;render();return;}
 UI.m286[k]=isNaN(+v)?v:+v;render();}catch(e){}},true);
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
if(r0){window.__rTmp289=function(){if(window.__bekCiz){window.__bekCiz=2;return;}try{if(UI.sekme!=='karakter')UI.kr289=null;const c=document.body.classList;c.toggle('kr289m',UI.sekme==='karakter'&&UI.kr289==null);c.toggle('kr289y',UI.sekme==='karakter'&&UI.kr289==='yol');c.toggle('kr289s',UI.sekme==='karakter'&&UI.kr289!=null&&UI.kr289!=='yol');}catch(e){}return r0.apply(this,arguments);};
 try{(0,eval)('render=window.__rTmp289');}catch(e){}}
document.addEventListener('click',function(ev){try{const b=ev.target.closest&&ev.target.closest('[data-kr289]');if(!b)return;ev.stopPropagation();ev.preventDefault();
 const v=b.dataset.kr289;UI.kr289=v==='back'?null:v==='yol'?'yol':+v;render();}catch(e){}},true);
}catch(e){}})();
;(function __tc290(){try{if(typeof document==='undefined'||window.__tc290)return;window.__tc290=1;const st=document.createElement('style');st.textContent='#app .win .m285b~.sec p.bs-kis{display:none!important}';document.head.appendChild(st);}catch(e){}})();
;(function __hz291(){try{if(typeof document==='undefined'||window.__hz291)return;window.__hz291=1;
const st=document.createElement('style');st.textContent='.harkap svg .tb211{transform-box:fill-box;transform-origin:50% 50%;transform:scale(.8)}body.harTam #hs198b,#hs198b{display:none!important}';document.head.appendChild(st);}catch(e){}})();
/* ===== TEK SAYFA (devam): karakter oluşturma, açılış alt sayfaları ve ☰ menüsü de kaymadan tek ekrana sığar ===== */
;(function __tk292(){try{if(typeof document==='undefined'||!document.body||window.__tk292)return;window.__tk292=1;
const $1=(q,k)=>(k||document).querySelector(q);
const kucult=(el,ok,L)=>{for(const z of L){el.style.setProperty('zoom',z,'important');if(ok())return true;}return false;};
const BOY=[.95,.9,.85,.8,.75,.7,.65,.6];
function kur(){if(typeof S==='undefined'||!S)return;const e=S.ekran||'';document.body.dataset.ekr=e;if(e==='oyun'){document.querySelectorAll('.dsonuc,.sfic').forEach(x=>{x.style.removeProperty('zoom');const ok=()=>x.scrollHeight<=x.clientHeight+2;if(x.clientHeight>40&&!ok())kucult(x,ok,BOY);});return;}const app=$1('#app');if(!app)return;const alt=innerHeight-(e==='baslangic'?6:18);
 if(e==='baslangic'){const g=$1('.giris.ic',app),pi=g&&$1('.g2pi',g),pb=g&&$1('.g2panel',g);if(!pi||!pb)return;g.classList.remove('gr1');pi.style.removeProperty('zoom');menuBol(pi);const ok=()=>pb.getBoundingClientRect().bottom<=alt-44;if(ok())return;g.classList.add('gr1');if(ok())return;kucult(pi,ok,BOY);return;}
 const w=$1('.win',app);if(!w)return;if(window.__tek291)window.__tek291.sifir(w);
 if(w.getBoundingClientRect().bottom<=alt)return;if(window.__tek291&&window.__tek291.yap(w,alt))return;kucult(w,()=>w.getBoundingClientRect().bottom<=alt,[.65,.6]);}
/* ☰ menüsü: Ses · Görüntü · Oyun · Kayıt */
function menuBol(c){const t=$1('.ayartab',c),ic=$1('.ayaric',c);if(!t||!ic)return;const kalan=[...c.children].filter(e=>e!==t&&e!==ic);if(!kalan.length)t.classList.add('dort');
 else if(!t.querySelector('[data-ov292]')){t.insertAdjacentHTML('beforeend','<button data-ov292="1">💾 Kayıt</button>');t.classList.add('dort');}
 const a=!!UI.ov292,m=!UI.mn293;c.querySelectorAll('.smb').forEach(e=>e.remove());t.classList.toggle('g292',!m);ic.classList.toggle('g292',m||a);[...c.children].filter(e=>e!==t&&e!==ic).forEach(e=>e.classList.toggle('g292',m||!a));if(!m){const g=document.createElement('div');g.className='smb';g.innerHTML='<button data-mn293="1">‹ Geri</button><b></b>';g.lastChild.textContent=a?'💾 Kayıt':(t.querySelector('.on')||{}).textContent||'';t.after(g);}}
let mo=null;const izle=()=>{const o=$1('#ov');if(o)mo.observe(o,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});};
function ov(){const o=$1('#ov');if(!o||o.hidden)return;const c=$1('#ovc',o),b=$1('.ovb',o);if(!c||!b)return;mo&&mo.disconnect();try{c.classList.remove('ov1');c.style.removeProperty('zoom');menuBol(c);const ok=()=>b.scrollHeight<=b.clientHeight+2;if(!ok()){c.classList.add('ov1');if(!ok())kucult(c,ok,BOY);}}catch(e){}finally{mo&&izle();}}
mo=new MutationObserver(ov);izle();
window.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-ov292],[data-mn293],[data-a="ayarSek"],[data-a="menu"],[data-a="girisSek"]');if(!b)return;
 if(b.dataset.mn293){ev.stopImmediatePropagation();ev.preventDefault();UI.mn293=0;UI.ov292=0;ov();kur();return;}
 if(b.dataset.ov292){ev.stopImmediatePropagation();ev.preventDefault();UI.ov292=1;UI.mn293=1;ov();kur();return;}
 UI.ov292=0;UI.mn293=b.dataset.a==='ayarSek'?1:0;},true);
const st=document.createElement('style');st.textContent=`.g292.g292{display:none!important}
.ovb{max-height:94vh!important}.ayartab.dort{grid-template-columns:1fr 1fr!important;display:grid;gap:10px!important;margin:12px 0!important}.ayartab.dort button{min-height:84px!important;font-size:17px!important;border-radius:14px!important;border:1.5px solid rgba(224,179,84,.65)!important;background:linear-gradient(160deg,rgba(60,38,14,.92),rgba(24,14,6,.95))!important;color:#f2dfae!important}.smb{display:flex;align-items:center;gap:12px;margin:4px 0 8px}.smb b{color:#f0d48a;font-size:16px}.smb button{flex:none;width:auto!important;min-width:84px;padding:4px 14px;min-height:38px;border-radius:11px;border:1.5px solid rgba(224,179,84,.55);background:rgba(30,18,8,.85);color:#f2dfae;font:inherit;font-size:14px;font-weight:700}
#ovc.ov1 p.note,.giris.gr1 .g2pi p.note{display:none!important}#ovc.ov1 label,.giris.gr1 .g2pi label{margin:5px 0 3px!important}#ovc.ov1 button.alt{margin-top:6px!important}
#ovc.ov1 .kslot,.giris.gr1 .kslot{grid-template-columns:44px 1fr auto!important;grid-template-areas:'p b e'!important;align-items:center;padding:6px 8px!important;margin-bottom:5px!important}#ovc.ov1 .kpor,.giris.gr1 .kpor{width:44px!important;height:48px!important}#ovc.ov1 .keylem,.giris.gr1 .keylem{justify-content:flex-end;max-width:170px}#ovc.ov1 h4,.giris.gr1 .g2pi h4{margin:6px 0 4px!important}
.giris.gr1 .g2baslik,.giris.gr1 .kt-logo,.giris.gr1 .kt-slogan{display:none!important}.giris.gr1 .g2hero,.giris.gr1 .kt-hero{height:56px!important;min-height:0!important}.giris.gr1 .g2menu{padding-top:0!important;margin-top:0!important}#ovc .kp:has(.kodalan) .kslot:not(.oto),.g2pi .kp:has(.kodalan) .kslot:not(.oto){display:none!important}
@media(max-width:400px){html body .hud{gap:3px!important}html body .hud .hi{font-size:13px!important;padding:1px 6px!important;white-space:nowrap}}@media(max-height:700px){html body .sfic{zoom:.92}}
body[data-ekr="medeniyet"] #app .win>h3+.sec,body[data-ekr="koken"] #app .win>h3+.tx{display:none!important}
body[data-ekr="medeniyet"] #app .win>.chips{display:grid!important;grid-template-columns:repeat(3,1fr);gap:7px}body[data-ekr="medeniyet"] #app .win>.chips>.chip{height:76px!important;min-height:0!important;margin:0!important;width:auto!important;display:flex!important;align-items:flex-end;justify-content:center;text-align:center;font-size:13px!important;font-weight:700;line-height:1.15;padding:6px 4px!important;text-shadow:0 1px 3px #000,0 0 6px #000}body[data-ekr="medeniyet"] #app .win>.chips>.chip small{display:none!important}body[data-ekr="medeniyet"] #app .win>.chips>:not(.chip){order:9;grid-column:1/-1;margin:0!important}
body[data-ekr="koken"] #app .win>.chips{display:grid!important;grid-template-columns:1fr 1fr;gap:7px}body[data-ekr="koken"] #app .win>.chips>.chip{margin:0!important;width:auto!important;min-height:64px!important;padding:7px 9px!important}body[data-ekr="koken"] #app .win>.chips>.chip small{display:none!important}
body[data-ekr="medeniyet"] #app .win>.sec:last-child,body[data-ekr="koken"] #app .win>.sec:last-child{display:grid!important;grid-template-columns:1fr 2fr;gap:8px;align-items:center}body[data-ekr="medeniyet"] #app .win>.sec:last-child .err,body[data-ekr="koken"] #app .win>.sec:last-child .err{grid-column:1/-1}body[data-ekr="medeniyet"] #app .win>.sec:last-child .go,body[data-ekr="koken"] #app .win>.sec:last-child .go{order:3;margin:0!important;width:auto!important}body[data-ekr="medeniyet"] #app .win>.sec:last-child .mini,body[data-ekr="koken"] #app .win>.sec:last-child .link{margin:0!important}
body[data-ekr] #app .err:empty{display:none!important}
body[data-ekr="cocuk"] #app .win>.asahne{height:92px!important;min-height:0!important}body[data-ekr="cocuk"] #app .win>.asahne>*{height:100%!important;object-fit:cover}body[data-ekr="cocuk"] #app .win .tx p.muted,body[data-ekr="cocuk"] #app .win .tx p.note{display:none!important}body[data-ekr="cocuk"] #app .win>.chips>.chip{min-height:0!important;padding:7px 10px!important;margin:0 0 5px!important}
body[data-ekr]:not([data-ekr="oyun"]) #app{padding-bottom:0!important}body[data-ekr="oyun"]:not(.harTam) #app{padding-bottom:calc(50px + env(safe-area-inset-bottom,0px))!important}body[data-ekr="ozet"] #app .win .sk{margin:1px 0!important}`;document.head.appendChild(st);
const r0=render;(0,eval)('window.__rTk292=render');window.__rTk=function(){const x=r0.apply(this,arguments);try{kur();}catch(e){if(window.console)console.error('tk292',e);}return x;};(0,eval)('render=window.__rTk');
addEventListener('resize',()=>{try{kur();ov();}catch(e){}});try{kur();}catch(e){}window.__tk292f={kur,ov};
}catch(e){if(window.console)console.error('tk292',e);}})();

/* ===== TİCARET (Ömer, 25 Aralık): şehirdeki tek kapı; içinde Pazar, Demirci, Atölye, Tüccar. Yay, at ve usta işi Pazar'ın içindedir (oyun_76).
   Buradan girilen yerin geri düğmesi şehre değil Ticaret'e döner (UI.tic61). */
;(function(){if(typeof window==='undefined'||window.__tic61||typeof PANEL_YAP==='undefined')return;window.__tic61=1;
const IC=['pazar','demirci','atolye','tuccar'];
const BUY=[['pazar','⚖','Pazar','mal, yay, at, usta işi','kart/mekan/pazar.jpg'],['demirci','⚒','Demirci','silah, zırh, tamir','kart/mekan/demirhane.jpg'],['atolye','🏗','Atölye','üretim, gelir','kart/mekan/atolye.jpg'],['tuccar','🧳','Tüccar','kervan, terzi, kitap','kart/mekan/liman.jpg']];
PANEL_YAP.ticaret=()=>`<div class="tic61"><div class="b">${BUY.map(([k,i,a,n,r])=>`<button class="sh200b" data-b="${k}" ${S.aktif?'disabled':''} style="background-image:linear-gradient(180deg,rgba(10,6,3,.05) 25%,rgba(10,6,3,.88)),url(${r})"><i>${i}</i><b>${a}</b><small>${n}</small></button>`).join('')}</div></div>`;
if(typeof document==='undefined'||!document.body)return;
const st=document.createElement('style');st.textContent=`.tic61{padding:10px 10px 6px}.tic61 .b{display:grid;grid-template-columns:1fr 1fr;gap:8px}html body #app .tic61 .b .sh200b{height:var(--tich,clamp(96px,19vh,150px))!important;margin:0}html body #app .tic61 .b .sh200b b{font-size:19px!important}html body #app .tic61 .b .sh200b small{font-size:13px!important}html body #app .tic61.buyuk .b .sh200b{padding:10px 12px!important}html body #app .tic61.buyuk .b [data-b=demirci]{background-position:17% 50%!important}html body #app .tic61.buyuk .b .sh200b b{font-size:22px!important}html body #app .tic61.buyuk .b .sh200b small{font-size:14px!important;white-space:normal;line-height:1.2}html body #app .tic61.buyuk .b .sh200b i{width:40px;height:40px;font-size:23px}
html body #app .win:has(.tic61) .asahne,html body #app .win:has(.tic61) .sfscene,html body #app .win:has(.tic61) .loc{display:none!important}.pz51 .p5a:not(:has([data-a="pd30ac"])){display:none}`;document.head.appendChild(st);
/* kartlar alttaki boşluğu doldurur (Ömer, 28 Aralık). Davet kartı (#dv67) çıkarsa yeri boş bırakılır, kartların üstüne binmez */
const boy=()=>{const k=document.querySelector('#app .tic61');if(!k)return;const w=k.closest('.win'),b=k.querySelector('.sh200b');if(!w||!b)return;let alt=innerHeight;document.querySelectorAll('#app [data-a="sekme"]').forEach(x=>{const r=x.getBoundingClientRect();if(r.height&&r.top>innerHeight*.7)alt=Math.min(alt,r.top);});
 const d=document.getElementById('dv67'),u=w.getBoundingClientRect(),kay=document.scrollingElement?document.scrollingElement.scrollTop:0;if(d&&d.offsetHeight)alt-=d.offsetHeight+10;
 const h=Math.round(Math.max(96,Math.min(330,b.offsetHeight+(alt-16-u.bottom-kay)/2)));if(Math.abs(h-b.offsetHeight)>1){k.style.setProperty('--tich',h+'px');k.classList.toggle('buyuk',h>170);}};
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(S&&S.panel==='ticaret'){boy();requestAnimationFrame(boy);}}catch(e){}return r;};addEventListener('resize',boy);setInterval(()=>{if(S&&S.panel==='ticaret'&&!document.hidden)boy();},400);}
const don=()=>{UI.tic61=null;UI.pz51=null;UI.us71=null;S.panel='ticaret';S.son=null;try{kaydet();}catch(e){}render();try{window.scrollTo(0,0);}catch(e){}};
window.addEventListener('click',ev=>{try{const t=ev.target;if(!t||!t.closest||!S||S.ekran!=='oyun')return;
 const b=t.closest('.tic61 [data-b]');if(b&&S.panel==='ticaret'){UI.tic61='ic';return;}
 if(!UI.tic61||!IC.includes(S.panel))return;
 if(t.closest('#app .win [data-a="panelKapat"]')){ev.preventDefault();ev.stopImmediatePropagation();don();}}catch(e){}},true);
const _r=render;render=function(){try{if(S&&UI.tic61&&S.panel!=='ticaret'&&!IC.includes(S.panel))UI.tic61=null;}catch(e){}return _r.apply(this,arguments);};
})();

/* ===== Menü ekranlarında kutular alttaki boşluğu doldurur (Ömer, 28 Aralık: Ticaret'teki gibi) =====
   Karakter, Ansiklopedi menüsü, Mülkler. Yazı sayfalarına dokunmaz.
   Boşluk yoksa hiçbir şey değişmez. Davet kartının (#dv67) yeri boş bırakılır. */
;(function(){if(typeof document==='undefined'||!document.body||!document.head||window.__dol62||typeof render!=='function')return;window.__dol62=1;
const YER=[[()=>UI.sekme==='karakter'&&!S.panel,'.m289g>button',150],[()=>UI.sekme==='ansik','.tilegrid>.chip[data-k="sek"]',130],[()=>S.panel==='mulk','.mlk>button',220]];
const st=document.createElement('style');st.textContent=`html body #app#app#app .win .dol62{min-height:var(--dol)!important;justify-content:center!important}html body #app .win .dol62.iri b{font-size:16px!important}html body #app .win .dol62.iri>i:not(.bc54r),html body #app .win .dol62.iri>.ti{font-size:28px!important}html body #app .win .dol62.iri small{font-size:13px!important}`;document.head.appendChild(st);
const sil=()=>document.querySelectorAll('#app .dol62').forEach(b=>b.classList.remove('dol62','iri'));
const olc=()=>{const y=YER.find(q=>{try{return q[0]();}catch(e){return false;}});if(!y)return;const B=[...document.querySelectorAll('#app .win '+y[1])].filter(b=>b.offsetHeight||b.classList.contains('dol62'));if(!B.length)return;
 sil();try{window.__resimGeri32&&__resimGeri32();}catch(e){}
 const w=B[0].closest('.win'),sat=new Map();B.forEach(b=>{const r=b.getBoundingClientRect(),k=Math.round(r.top);sat.set(k,Math.max(sat.get(k)||0,r.height));});
 let alt=innerHeight;document.querySelectorAll('#app [data-a="sekme"]').forEach(x=>{const r=x.getBoundingClientRect();if(r.height&&r.top>innerHeight*.7)alt=Math.min(alt,r.top);});
 const d=document.getElementById('dv67');if(d&&d.offsetHeight)alt-=d.offsetHeight+10;
 const bos=alt-16-w.getBoundingClientRect().bottom-(document.scrollingElement?document.scrollingElement.scrollTop:0);if(bos<8)return;
 let top=0;sat.forEach(v=>top+=v);const en=Math.max(...sat.values()),h=Math.floor(Math.min(y[2],(top+bos)/sat.size));if(h<=Math.min(...sat.values()))return;
 B.forEach(b=>{b.style.setProperty('--dol',h+'px');b.classList.add('dol62');if(h>=Math.max(92,en+14))b.classList.add('iri');});
 if(w.getBoundingClientRect().bottom>alt-4)B.forEach(b=>b.classList.remove('iri'));};
const g=()=>{try{if(S&&S.ekran==='oyun'&&!document.hidden)olc();}catch(e){}};window.__dol62={sil,yap:g};
const _r=render;render=function(){const r=_r.apply(this,arguments);g();requestAnimationFrame(g);return r;};addEventListener('resize',g);setInterval(g,600);
})();
