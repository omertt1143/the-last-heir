/* ================= ADIM 240: ÖĞRETİCİ SÜRESİNCE KOLAY OYUN =================
   Kullanıcı isteği: zorunlu öğretici bitene kadar oyun yeni başlayana kolay olsun, bittikten sonra normal ayarlar.
   Yalnızca YENİ oyunlarda (S.rp229z) çalışır; süren kayıtlara dokunmaz.
   · Yorulma yok: enerji hep dolu.
   · Bütün dövüşler (turnuva, sokak, haydut reisi, düello) yumuşak: rakip az vurur, çabuk pes eder, ölüm yok.
   · Al-sat: alırken ucuz, satarken pahalı; zarar etmez.
   · Ordu savaşlarında askerin %50 güçlü.
   · Krizler, kan davası, meydan okuyanlar, kavga kartları öğretici boyunca çıkmaz. */
(function(){
if(typeof window==='undefined'||window.__ok240)return;window.__ok240=1;
const ogr=()=>{try{return !!(S&&S.ekran==='oyun'&&S.rp229z&&!S.rp229serbest);}catch(e){return false;}};
window.__ogr240=ogr;
/* enerji */
try{const _e=enerjiHarca;enerjiHarca=function(){if(ogr()){S.enerji=100;return true;}return _e.apply(this,arguments);};}catch(e){}
try{const _e=enerji;enerji=function(){if(ogr())S.enerji=100;return _e.apply(this,arguments);};}catch(e){}
/* dövüş */
try{const _d=duelloBaslat;duelloBaslat=function(o){const r=_d.apply(this,arguments);try{const d=S.duello;if(d&&ogr()&&!/^(ogretici|ogrreis)$/.test(d.tip||'')&&!d.kolay240){d.kolay240=1;
 if(typeof d.hasar==='number')d.hasar=Math.max(3,Math.round(d.hasar*.5));if(typeof d.ek==='number')d.ek=0;
 if(d.kalan!=null&&!d.kolay229){d.kalan=d.gerek=Math.max(2,Math.round(d.kalan*.6));}
 if(d.sure)d.sure=Math.max(d.sure,4.2);(d.kayit=d.kayit||[]).push('🔰 Öğretici: rakipler sana karşı yumuşak.');}}catch(e){}return r;};}catch(e){}
/* ölüm yok: yenilgide can 30'un altına düşmez */
try{const _db=duelloBitir;duelloBitir=function(z){const r=_db.apply(this,arguments);try{if(ogr()&&(S.can??100)<30)S.can=30;if(ogr()&&S.olum)S.olum=null;}catch(e){}return r;};}catch(e){}
/* al-sat: alırken %15 indirim, satarken en az %20 kâr */
try{const _a=al;al=function(g,n){if(!ogr())return _a.apply(this,arguments);const p0=S.para;let r=_a.apply(this,arguments);try{const har=p0-S.para;if(har>0){const ger=Math.round(har*.15);S.para+=ger;const m=S.maliyet&&S.maliyet[g];if(m)m.t=Math.max(0,m.t-ger);if(typeof r==='string')r+=` 🔰 Acemi indirimi −${ger}.`;}}catch(e){}return r;};}catch(e){}
try{const _s=sat;sat=function(g,n){if(!ogr())return _s.apply(this,arguments);const p0=S.para,m=S.maliyet&&S.maliyet[g],ort=m&&m.a>0?m.t/m.a:0,st0=(S.stok||{})[g]||0;let r=_s.apply(this,arguments);
 try{const adet=st0-((S.stok||{})[g]||0),gel=S.para-p0,min=Math.round(ort*adet*1.2);if(adet>0&&ort>0&&gel<min){S.para+=min-gel;if(typeof r==='string')r+=` 🔰 Acemi tüccar desteği: +${min-gel} akçe, zarar etmedin.`;}}catch(e){}return r;};}catch(e){}
/* ordu */
try{const _g=orduGucHam;orduGucHam=function(){const v=_g.apply(this,arguments);return ogr()&&S.savas?v*1.5:v;};}catch(e){}
/* kesintiler */
try{const k=window.__kriz226;if(k){const w=function(){if(ogr())return;return k.apply(this,arguments);};Object.assign(w,k);window.__kriz226=w;}}catch(e){}
try{const _g=gunIsle;gunIsle=function(){const x=_g.apply(this,arguments);try{if(ogr()){S.enerji=100;S.kr226=null;S.olay161=null;if(S.cog222)S.cog222.kapali={};}}catch(e){}return x;};}catch(e){}
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent='#app .win:has(> .sec.huzur) > .sahne{display:none!important}';document.head.appendChild(st);}
try{const _r=render;render=function(){try{if(ogr()&&S.olay161)S.olay161=null;}catch(e){}return _r.apply(this,arguments);};}catch(e){}
})();

/* ================= ADIM 202: DÖNEM VERİSİ TAZELEME =================
   Hata: 1550 dönem paketi, modüllerin yarısı yüklenmişken (ADIM 117) anlık kopya alıyordu. Dönem seçilince (her yeni oyunda)
   bu eski kopya geri yazılıyor, sonradan eklenen içerik (🏠 Evin yapısı, yeni kitaplar, yeni yapı/eşya listeleri) siliniyordu:
   "Evin" lord salonunu açıyor, sahafta bilinmeyen kitap yüzünden ekran çöküyordu. Çözüm: bütün modüller yüklendikten sonra kopyayı yeniden al.
   Bu dosya derleme sırasında hep EN SONA yakın kalmalı. */
(function(){try{const D=window.DONEM;if(D&&D.al&&D.veriAl&&D.al('d1550')){D.al('d1550').veri=D.veriAl();}}catch(e){if(window.console)console.error('donem tazele',e);}})();


/* DÜZELTME: harita yavaşlarsa (FPS<40) dekoratif animasyonlar otomatik kapanır */
(function(){try{if(typeof document==='undefined'||window.__lowfx)return;window.__lowfx=1;
const st=document.createElement('style');st.textContent='body.lowfx .harkap *,body.lowfx .harsheet *{animation:none!important;transition:none!important}body.lowfx .harkap svg [filter]{filter:none!important}';document.head.appendChild(st);
let n=0,t0=0,dusuk=0;function f(t){if(!t0)t0=t;n++;if(t-t0>=2000){const fps=n*1000/(t-t0);const harita=document.body.classList.contains('harTam');if(harita){if(fps<40){if(++dusuk>=2)document.body.classList.add('lowfx');}else dusuk=0;}n=0;t0=t;}requestAnimationFrame(f);}
requestAnimationFrame(f);}catch(e){}})();

/* YANKESİCİLİK: son hamle zamanlama oyunu (beceri belirler, şans değil) */
(function(){try{if(typeof document==='undefined'||window.__cepTm0)return;window.__cepTm0=1;
const st=document.createElement('style');st.textContent='#cmg{position:fixed;inset:0;z-index:400;background:rgba(0,0,0,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:18px;color:#f3e2b8;text-align:center}#cmg h3{margin:0}#cmg .cb{position:relative;width:min(88vw,360px);height:34px;border:2px solid #c9a227;border-radius:17px;background:#2a1a0c;overflow:hidden}#cmg .cz{position:absolute;top:0;bottom:0;background:rgba(80,200,90,.55)}#cmg .cm{position:absolute;top:-2px;width:6px;bottom:-2px;background:#fff;box-shadow:0 0 8px #fff}#cmg button{padding:14px 34px;font-size:20px;border-radius:12px;border:2px solid #c9a227;background:#c9a227;color:#2b1a08;font-weight:800}';document.head.appendChild(st);
let gec=0;
window.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sy="h"]');if(!b)return;const k=b.dataset.k;if(!/^(kes|suz|carp)$/.test(k))return;const C=UI&&UI.cp185;if(!C||C.faz!=='cek'||gec)return;
ev.stopImmediatePropagation();ev.preventDefault();
const dik=(C.h&&C.h.dik)||2,w={kes:.14,suz:.22,carp:.3}[k]-dik*.015,c=.2+Math.random()*.6,hiz=1500-dik*120;
const o=document.createElement('div');o.id='cmg';o.style.background='linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.85)),url(kart/cep/el_'+k+'.jpg) center/cover #000';o.innerHTML='<h3>'+({kes:'✂ İpi kes',suz:'🤏 Cebi süz',carp:'💥 Omuzla çarp'}[k])+'</h3><p>Beyaz işaret yeşil bölgedeyken dokun. Ne kadar ortada, o kadar temiz iş.</p><div class="cb"><div class="cz" style="left:'+((c-w/2)*100)+'%;width:'+(w*100)+'%"></div><div class="cm"></div></div><button>DOKUN</button><p class="cs"></p>';
document.body.appendChild(o);const m=o.querySelector('.cm');let t0=performance.now(),p=0,bit=0;
function fr(t){if(bit)return;const u=((t-t0)/hiz)%2;p=u<1?u:2-u;m.style.left='calc('+(p*100)+'% - 3px)';requestAnimationFrame(fr);}requestAnimationFrame(fr);
function son(){if(bit)return;bit=1;const d=Math.abs(p-c);const sk=d<=w/2?0.75+0.25*(1-d/(w/2)):Math.max(0,0.7-(d-w/2)*2.5);C.tm=sk;o.querySelector('.cs').textContent=sk>.9?'Mükemmel!':sk>.7?'Temiz.':sk>.4?'Biraz sert oldu…':'Kaçırdın!';setTimeout(()=>{o.remove();gec=1;try{b.click();}catch(e){}gec=0;},650);}
o.querySelector('button').addEventListener('click',son);o.addEventListener('pointerdown',e=>{if(e.target.tagName!=='BUTTON')son();});
}catch(e){window.__cepErr=String(e&&e.stack||e).slice(0,240);}},true);}catch(e){}})();

/* SAVAŞ EKRANI: sprite'lı canlı sahne, sık ok yağmuru, isabet ve hasar sayıları */
(function(){try{if(typeof document==='undefined'||window.__bv0)return;window.__bv0=1;
/* savaş sahnesini oyun_26 (tv243) çizer; burada yalnız emir çubuğu kaldı */
window.bvBar=function(sv){if(window.__bvSv!==sv){window.__bvSv=sv;window.__bvDz='kalkan';window.__bvPause=0;}const dz=window.__bvDz||'kalkan';
 const T=[['kalkan','🛡 Kalkan Duvarı'],['okcu','🏹 Okçu Hattı'],['kanat','🌙 Hilal'],['merkez','↔ Böl']];
 return '<div class="bvtab">'+T.map(x=>'<button data-bv="dz" data-k="'+x[0]+'" class="'+(dz===x[0]?'on':'')+'">'+x[1]+'</button>').join('')+'</div><div class="bvmsg"></div><div class="bvact"><button class="bvs" data-bv="saldir">⚔ SALDIR</button><button class="bvg" data-bv="cek">🏳 GERİ ÇEKİL</button><button class="bvd" data-bv="duraklat">'+(window.__bvPause?'▶ DEVAM':'⏸ DURAKLAT')+'</button></div><p class="svnot">Parmağınla birliği sürükle. Dizilim emri seçer, Saldır uygular.</p>';};
const cs=document.createElement('style');cs.textContent='.bvtab{display:grid;grid-template-columns:repeat(4,1fr);background:#ead9ad;border:2px solid #8a6a2a;border-radius:10px;margin:6px 0;overflow:hidden}.bvtab button{background:none;border:0;padding:9px 2px;color:#3a2610;font-weight:700;font-size:12px}.bvtab button.on{background:#d9b865}.bvact{display:grid;grid-template-columns:1.1fr 1.1fr .9fr;gap:6px;margin-bottom:6px}.bvact button{padding:12px 4px;border-radius:10px;border:2px solid #3a2610;color:#fff;font-weight:800;font-size:14px}.bvs{background:linear-gradient(#c8372d,#8e1d16)}.bvg{background:linear-gradient(#2f9a4a,#1c6b30)}.bvd{background:linear-gradient(#d99a2b,#a56a12)}.svfs.bvon .svbtn,.svfs.bvon .chip.exit{display:none}.bvmsg{text-align:center;font-size:12px;color:#f3c6b4;min-height:14px}canvas.bvc{touch-action:none}';document.head.appendChild(cs);
window.addEventListener('click',e=>{try{const b=e.target&&e.target.closest&&e.target.closest('[data-bv]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();const f=b.closest('.svfs')||document,k=b.dataset.bv;
 if(k==='dz'){window.__bvDz=b.dataset.k;f.querySelectorAll('.bvtab button').forEach(x=>x.classList.toggle('on',x===b));const m=f.querySelector('.bvmsg');if(m)m.textContent='';}
 else if(k==='duraklat'){window.__bvPause=window.__bvPause?0:1;b.textContent=window.__bvPause?'▶ DEVAM':'⏸ DURAKLAT';}
 else if(k==='cek'){const x=f.querySelector('[data-a="emir2"][data-k="cek"]');if(x)x.click();}
 else if(k==='saldir'){const x=f.querySelector('[data-a="emir2"][data-k="'+(window.__bvDz||'kalkan')+'"]');if(x&&!x.disabled)x.click();else if(x){const m=f.querySelector('.bvmsg');if(m)m.textContent='🔒 Bu dizilim için taktik becerin yetmiyor; başka dizilim seç.';}}
}catch(x){}},true);
}catch(e){}})();

