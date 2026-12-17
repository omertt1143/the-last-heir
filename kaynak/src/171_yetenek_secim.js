/* ================= ADIM 171: YETENEK SEÇİMLERİ — bir yetenek 100, 300 ve 600'e ulaşınca iki yoldan birini seçersin (Bannerlord perkleri gibi) =================
   Her yetenekte iki yol var (A/B). Her basamakta birini seçersin; aynı yolu tekrar seçmek etkisini katlar. Etkiler oyunun gerçek hesaplarına bağlıdır. */
(function(){
if(typeof window==='undefined'||window.__pk171||typeof render!=='function')return;window.__pk171=1;
const ESIK=[100,300,600];
const AD={dovus:'Dövüş',binicilik:'Binicilik',ticaret:'Ticaret',zanaat:'Zanaat',bilgi:'Bilgi',hitabet:'Hitabet',izsurme:'İz sürme',siyaset:'Siyaset',taktik:'Taktik',iase:'İaşe',muhendis:'Mühendislik',hekimlik:'Hekimlik'};
const IK={dovus:'⚔',binicilik:'🐎',ticaret:'⚖',zanaat:'⚒',bilgi:'📜',hitabet:'🗣',izsurme:'👣',siyaset:'🏛',taktik:'♟',iase:'🍞',muhendis:'🏗',hekimlik:'⚕'};
const P={
 dovus:{A:['Ağır darbe','Düelloda rakibi devirmek için 1 vuruş daha az gerekir.'],B:['Sağlam duruş','Düelloda aldığın hasar %12 azalır.']},
 binicilik:{A:['Uzun yol','Yolculuklar %8 daha kısa sürer.'],B:['Akıncı','Yol giderlerin %12 azalır.']},
 ticaret:{A:['Pazarlıkçı','Pazarda aldığın malın parasının %4\'ü cebine geri döner.'],B:['Çok satan','Pazarda sattığın mallardan %4 fazla kazanırsın.']},
 zanaat:{A:['Usta eli','Dövdüğün silahların kalitesi +4.'],B:['Gündelikçi','Ustanın yanında çalışınca %25 fazla gündelik alırsın.']},
 bilgi:{A:['Meraklı','Bütün yeteneklerin %6 daha hızlı gelişir.'],B:['Bilge','Hitabet ve siyaset %15 daha hızlı gelişir.']},
 hitabet:{A:['Tatlı dil','Lordlarla ilişkin artarken %15 fazla artar.'],B:['Gönül çelen','Kadınların gönlü artarken %15 fazla artar.']},
 izsurme:{A:['Yol bilir','Yolda rastgele olayla karşılaşma ihtimali %15 azalır.'],B:['Pusucu','Haritadaki çetelerle savaşta düşman %8 az olur.']},
 siyaset:{A:['Vergi bilir','İltizam (vergi) gelirin %10 artar.'],B:['Nüfuz','Kazandığın nam %8 artar.']},
 taktik:{A:['Pusu kurucu','Her savaşta düşman %6 az olur.'],B:['Komutan','Ordu sınırın %8 artar.']},
 iase:{A:['Tutumlu','Günlük giderin %8 azalır.'],B:['Levazımcı','Ordu sınırın 5 asker artar.']},
 muhendis:{A:['Mancınıkçı','Kuşatmada surlara verdiğin hasar %20 artar.'],B:['Sabırlı kuşatma','Kuşatmada düşman garnizonu her gün %3 erir.']},
 hekimlik:{A:['Yara sarıcı','Her gün canın 3 yenilenir.'],B:['Hekim çadırı','Düelloya %10 fazla canla başlarsın.']}};
const K=()=>{S.perk171=S.perk171||{};return S.perk171;};
const lv=(k,y)=>{try{return (K()[k]||[]).filter(x=>x===y).length;}catch(e){return 0;}};
window.__pkLv=lv;
/* ---- etkiler ---- */
const sar=(ad,yeni)=>{try{const f=(0,eval)(ad);if(typeof f!=='function')return;(0,eval)(ad+'=window.__pkTmp');}catch(e){}};
function bagla(ad,fab){try{const f=(0,eval)('typeof '+ad+'==="function"?'+ad+':null');if(!f)return;window.__pkTmp=fab(f);(0,eval)(ad+'=window.__pkTmp');}catch(e){}}
bagla('vurusGerek',f=>function(){const r=f.apply(this,arguments);return Math.max(3,r-lv('dovus','A'));});
bagla('duelloBaslat',f=>function(o){try{if(o&&o.hasar)o=Object.assign({},o,{hasar:Math.round(o.hasar*(1-0.12*lv('dovus','B')))});}catch(e){}const r=f.call(this,o);try{const n=lv('hekimlik','B');if(n&&S.duello){const e=Math.round(S.duello.canMax*0.1*n);S.duello.can+=e;S.duello.canMax+=e;}}catch(e){}return r;});
bagla('yolBilgi',f=>function(){const r=f.apply(this,arguments);try{if(r){const a=lv('binicilik','A'),b=lv('binicilik','B');if(a&&r.g)r.g=Math.max(1,Math.round(r.g*(1-0.08*a)));if(b&&r.gider)r.gider=Math.round(r.gider*(1-0.12*b));}}catch(e){}return r;});
const paraFark=(f,oran)=>function(){const p0=S.para;const r=f.apply(this,arguments);try{const o=oran();if(o){const d=S.para-p0;if(d!==0)S.para+=Math.round(Math.abs(d)*o);}}catch(e){}return r;};
bagla('al',f=>paraFark(f,()=>0.04*lv('ticaret','A')));
bagla('sat',f=>paraFark(f,()=>0.04*lv('ticaret','B')));
bagla('silahKalite',f=>function(){const r=f.apply(this,arguments);return Math.min(100,r+4*lv('zanaat','A'));});
bagla('gundelik',f=>function(){const r=f.apply(this,arguments);return Math.round(r*(1+0.25*lv('zanaat','B')));});
bagla('kazan',f=>function(k,t){let m=1+0.06*lv('bilgi','A');if(k==='hitabet'||k==='siyaset')m+=0.15*lv('bilgi','B');return f.call(this,k,typeof t==='number'?t*m:t);});
bagla('itibarEkle',f=>function(n){return f.call(this,n>0?n*(1+0.08*lv('siyaset','B')):n);});
bagla('iltizamGun',f=>paraFark(f,()=>0.10*lv('siyaset','A')));
bagla('gunlukGider',f=>function(){const r=f.apply(this,arguments);return Math.round(r*(1-0.08*lv('iase','A')));});
bagla('savasBaslat',f=>function(d){try{let m=1-0.06*lv('taktik','A');if(S.encCete)m*=1-0.08*lv('izsurme','B');if(d&&d.sayi&&m<1)d=Object.assign({},d,{sayi:Math.max(1,Math.round(d.sayi*m))});}catch(e){}return f.call(this,d);});
bagla('karsilasma',f=>function(){const r=f.apply(this,arguments);try{const n=lv('izsurme','A');if(r&&n&&S.enc&&!S.enc.intikam&&Math.random()<0.15*n){S.enc=null;S.misillemeSavas=false;return false;}}catch(e){}return r;});
bagla('kusHucum',f=>function(){const K2=S.kusatma,s0=K2?K2.sur:null;const r=f.apply(this,arguments);try{const n=lv('muhendis','A');if(n&&S.kusatma&&s0!=null&&S.kusatma.sur<s0)S.kusatma.sur=Math.max(0,Math.round(S.kusatma.sur-(s0-S.kusatma.sur)*0.2*n));}catch(e){}return r;});
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{const a=lv('hekimlik','A');if(a&&S.can!=null&&S.can<100)S.can=Math.min(100,S.can+3*a);const b=lv('muhendis','B');if(b&&S.kusatma&&S.kusatma.garnizon>1)S.kusatma.garnizon=Math.max(1,Math.round(S.kusatma.garnizon*(1-0.03*b)));}catch(e){}return r;});
window.__pkCap=()=>{try{return Math.round(NAM[nam()].cap*0.08*lv('taktik','B'))+5*lv('iase','B');}catch(e){return 0;}};
/* ilişki ve gönül artışları: değişimi izleyip artışı büyüt */
let iz=null;
function iliskiIzle(){try{const a=lv('hitabet','A'),b=lv('hitabet','B');const L=S.lordIliski||{},G={};(S.kisiler||[]).forEach(k=>G[k.id]=k.gonul||0);
 if(iz&&(a||b)){if(a)Object.keys(L).forEach(c=>{const d=(L[c]||0)-(iz.L[c]||0);if(d>=2)L[c]=Math.min(100,L[c]+Math.max(1,Math.round(d*0.15*a)));});
  if(b)(S.kisiler||[]).forEach(k=>{const d=(k.gonul||0)-(iz.G[k.id]||0);if(d>=2){k.gonul=Math.min(100,k.gonul+Math.max(1,Math.round(d*0.15*b)));}});}
 const L2={};Object.keys(S.lordIliski||{}).forEach(c=>L2[c]=S.lordIliski[c]);const G2={};(S.kisiler||[]).forEach(k=>G2[k.id]=k.gonul||0);iz={L:L2,G:G2};}catch(e){}}
/* ---- seçim kartı ---- */
function bekleyen(){if(!S||!S.beceri)return null;for(const k of Object.keys(P)){const v=S.beceri[k]||0,ul=ESIK.filter(e=>v>=e).length,sec=(K()[k]||[]).length;if(sec<ul)return {k,esik:ESIK[sec]};}return null;}
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CSS=`#pk171{position:fixed;inset:0;z-index:9600;display:flex;align-items:center;justify-content:center;background:rgba(6,4,2,.66);padding:14px}
#pk171 .k{width:100%;max-width:400px;background:linear-gradient(180deg,#3a2418,#1c110a);border:1.5px solid #c99a3c;border-radius:16px;padding:14px;color:#f3e6c6;box-shadow:0 10px 30px rgba(0,0,0,.7);text-align:center}
#pk171 .ik{font-size:42px;line-height:1.1}
#pk171 h4{margin:4px 0 2px;font-family:'Cinzel',Georgia,serif;color:#f6dc9a;font-size:18px}
#pk171 p{margin:0 0 10px;font-size:13px;color:#d8c49a}
#pk171 button{display:block;width:100%;text-align:left;margin:8px 0 0;padding:12px;border-radius:12px;border:1px solid #c99a3c;background:linear-gradient(180deg,#6e121c,#3e080e);color:#f8e9c4;font:inherit}
#pk171 button b{display:block;font-family:'Cinzel',Georgia,serif;font-size:16px;color:#f6dc9a}
#pk171 button small{display:block;font-size:13px;line-height:1.35;margin-top:2px;color:#f3e6c6}
#pk171 button em{font-style:normal;font-size:11.5px;color:#e8c25a}
.pk-liste{margin:10px 4px 0;font-size:12.5px;color:#e6d4ae}
.pk-liste b{color:#f6dc9a}`;
if(document.head){const st=document.createElement('style');st.id='pk171css';st.textContent=CSS;document.head.appendChild(st);}
function kartGoster(){const B=bekleyen();if(!B||document.getElementById('pk171'))return;const k=B.k,T=P[k];
 const sec=y=>{const n=lv(k,y);return `<button data-pk="${y}" data-k="${k}"><b>${esc(T[y][0])}${n?` <em>(${n+1}. kez: etkisi katlanır)</em>`:''}</b><small>${esc(T[y][1])}</small></button>`;};
 const d=document.createElement('div');d.id='pk171';d.innerHTML=`<div class="k"><div class="ik">${IK[k]}</div><h4>${AD[k]} ${B.esik}'e ulaştı</h4><p>Ustalığın bir yol ayrımına geldi. Birini seç; bu seçim kalıcıdır.</p>${sec('A')}${sec('B')}</div>`;document.body.appendChild(d);}
const engel=()=>S.savas||S.duello||S.konusma||S.sohbet||S.enc||S.huzur||S.dugun||S.parsomen||S.ikna||S.tanis||S.hanciKonus||(S.aktif&&!S.aktif.durdu)||document.getElementById('sinema')||document.getElementById('nm170')||document.getElementById('sonkart');
const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&document.body&&document.querySelector){iliskiIzle();if(!engel()&&bekleyen())setTimeout(()=>{try{if(!engel())kartGoster();}catch(e){}},500);}}catch(e){}return r;};
if(document.body)document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;const b=t.closest('[data-pk]');if(!b)return;ev.stopImmediatePropagation();ev.preventDefault();
 const k=b.dataset.k,y=b.dataset.pk;K()[k]=K()[k]||[];const B=bekleyen();if(!B||B.k!==k)return;K()[k].push(y);const e=document.getElementById('pk171');if(e)e.remove();
 try{toast(`${IK[k]} ${P[k][y][0]} seçildi.`);}catch(x){}try{kaydet();}catch(x){}render();},true);
/* nam merdiveni ekranının altına seçimlerin listesi */
try{if(window.__nm170){const m0=window.__nm170.merdiven;window.__nm170.merdiven=function(){m0.apply(this,arguments);try{const k=document.querySelector('#nm170 .k');const L=Object.keys(K()).filter(x=>(K()[x]||[]).length);if(k&&L.length){const h=`<div class="pk-liste"><b>🎖 Yetenek seçimlerin:</b> ${L.map(x=>`${IK[x]} ${AD[x]}: ${['A','B'].filter(y=>lv(x,y)).map(y=>P[x][y][0]+(lv(x,y)>1?' ×'+lv(x,y):'')).join(', ')}`).join(' · ')}</div>`;k.querySelector('.tm').insertAdjacentHTML('beforebegin',h);}}catch(e){}};}}catch(e){}
window.__pk171={P,lv,bekleyen,kartGoster};
})();
