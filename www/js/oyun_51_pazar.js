/* ================= PAZAR: ÇEŞİTLİ MALLAR, YENİ EKRAN, SOFRA ÇEŞİDİ VE MORAL =================
   • 21 yeni mal (MALLAR sonuna eklenir). Üreten şehirler krallığa göre seçilir (URET); üretim miktarı bütün şehirlerin tüketimine denk hesaplanır.
     Eski kayıtta yeni malların stoğu yoktur, tamamla() doldurur.
   • Pazar ekranı: resimli giriş (6 bölüm) → bölümün malları + al/sat. Al, sat, miktar, erzak düğmelerinin işi eskisi gibidir (oyun_02/03/21).
   • Sofra çeşidi: ordunu en az bir gün doyuracak kadar (SOFRA adam başı) olan her yiyecek bir çeşittir. Çeşit arttıkça moral sınırı yükselir ve moral hızlı artar.
     Kural sofraCesit()/moralTavani(); günlük artış oyun_02 günlük işleminde. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__pz51)return;window.__pz51=1;
const Y={
 peksimet:{ad:'Peksimet',b:5,t:1.5,br:'çuval',kat:'yemek',w:1},pirinc:{ad:'Pirinç',b:9,t:1.2,br:'çuval',kat:'yemek',w:1},nohut:{ad:'Nohut',b:5,t:1.1,br:'çuval',kat:'yemek',w:1},sogan:{ad:'Soğan',b:4,t:1.2,br:'çuval',kat:'yemek',w:1},
 peynir:{ad:'Peynir',b:11,t:.8,br:'tulum',kat:'yemek',w:1},incir:{ad:'Kuru incir',b:8,t:.7,br:'küfe',kat:'yemek',w:1},bal:{ad:'Bal',b:16,t:.5,br:'küp',kat:'yemek',w:1},pastirma:{ad:'Pastırma',b:18,t:.6,br:'kangal',kat:'yemek',w:1},
 pamuk:{ad:'Pamuk',b:9,t:.7,br:'balya',kat:'ham',w:1},bakir:{ad:'Bakır',b:22,t:.4,br:'külçe',kat:'ham',w:1},
 sabun:{ad:'Sabun',b:14,t:.4,br:'sandık',kat:'mamul',w:1},mum:{ad:'Balmumu mumu',b:18,t:.35,br:'deste',kat:'mamul',w:1},comlek:{ad:'Çömlek',b:9,t:.5,br:'sepet',kat:'mamul',w:1},halat:{ad:'Halat',b:12,t:.4,br:'kangal',kat:'mamul',w:1},
 nal:{ad:'Nal ve çivi',b:24,t:.3,br:'sandık',kat:'mamul',w:1},bez:{ad:'Keten bezi',b:20,t:.4,br:'top',kat:'mamul',w:1},
 baharat:{ad:'Baharat',b:75,t:.15,br:'kese',kat:'hediye',w:1},kahve:{ad:'Kahve',b:55,t:.15,br:'çuval',kat:'hediye',w:1},kehribar:{ad:'Kehribar',b:130,t:.04,br:'kese',kat:'hediye',w:0},
 deve:{ad:'Deve',b:220,t:.05,br:'baş',kat:'hayvan',w:0,kap:65},okuz:{ad:'Öküz',b:70,t:.06,br:'baş',kat:'hayvan',w:0,kap:22}};
const IK={peksimet:'🥖',pirinc:'🍚',nohut:'🫘',sogan:'🧅',peynir:'🧀',incir:'🌰',bal:'🍯',pastirma:'🥩',pamuk:'☁️',bakir:'🟤',sabun:'🧼',mum:'🕯️',comlek:'⚱️',halat:'🪢',nal:'🔨',bez:'🪡',baharat:'🌶️',kahve:'☕',kehribar:'🔶',deve:'🐪',okuz:'🐃'};
/* hangi krallıkların şehirlerinde çıkar; listedeki üç şehirden biri üretir */
const URET={peksimet:['osm','ven','ita','fra','alm','mos'],pirinc:['saf','osm','ita'],nohut:['osm','saf','fra'],sogan:['osm','leh','mos','alm'],peynir:['ita','alm','fra','kir','leh'],incir:['osm','ven','ita'],bal:['mos','leh','kir'],pastirma:['osm','kir','leh'],
 pamuk:['osm','saf'],bakir:['osm','alm','leh'],sabun:['osm','ita','fra'],mum:['leh','mos','ven'],comlek:['osm','ita','saf','fra'],halat:['ven','leh','fra'],nal:['alm','leh','mos','osm'],bez:['fra','alm','leh'],
 baharat:['osm','ven','saf'],kahve:['osm','saf'],kehribar:['leh','mos'],deve:['osm','saf','kir'],okuz:['leh','mos','fra','alm']};
/* dönem paketi (oyun_11) yeni oyunda MALLAR ve SEHIR_URETIM'i baştan doldurur: uretimKur() eksikse yeniden ekler */
function malEkle(){let d=false;for(const g in Y){if(!MALLAR[g]){MALLAR[g]=Y[g];d=true;}IKON[g]=IK[g];if(Y[g].kat==='yemek'&&!YEMEKLER.includes(g))YEMEKLER.push(g);}return d;}
malEkle();
const EKLE={kagit:['ita','ven','alm','fra'],havyar:['mos','kir','leh'],demir:['alm','leh','osm'],komur:['alm','leh','fra'],celik:['alm','osm','saf'],dimisk:['osm','saf'],boynuz:['kir','osm','leh'],katir:['osm','ita','fra'],binek:['osm','kir','saf'],cam:['ven','ita','alm'],hali:['saf','osm'],saat:['alm','fra','ita'],kurk:['mos','leh'],bira:['alm','leh','fra']};
/* atölye ham maddesi: açığı kalan mal pazarda tükeniyor, bira dükkânı ile yağhane hep zarar ediyordu (Ömer, 28 Aralık) */const BOL={demir:1.1,arpa:1.35,zeytin:1.12};
const hs=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;};
let uretK='';function uretimKur(){const C=Object.keys(CITIES).filter(c=>CITY_EK[c]),k=C.length+'';const d=malEkle(),im=Object.values(SEHIR_URETIM).some(L=>L.some(x=>x[2]));if(uretK===k&&!d&&im)return;uretK=k;const top=C.reduce((a,c)=>a+CITY_EK[c].b,0);
 C.forEach(c=>{const L=SEHIR_URETIM[c];if(L)SEHIR_URETIM[c]=L.filter(x=>!x[2]);});
 for(const g in Y){
  let L=C.filter(c=>URET[g].includes(CITY_EK[c].kul)).sort((a,b)=>hs(a+g)-hs(b+g));L=L.slice(0,Math.max(4,Math.ceil(L.length/3)));if(!L.length)continue;
  const f=(MALLAR[g].kat==='mamul'?.62:1.08)*top/L.length;L.forEach(c=>{(SEHIR_URETIM[c]=SEHIR_URETIM[c]||[]).push([g,Math.round(f*10)/10,1]);});}
 /* eskiden beri tüketimi üretiminden çok olan mallar (kâğıt, havyar, demir, çelik, bira…) zamanla bütün şehirlerde bitiyordu: açık, üreten şehirlere bölünür */
 for(const g in MALLAR){const M=MALLAR[g];if(Y[g]===M||M.ozel)continue;const u=c=>uretimi0(c,g)/M.t,ac=(BOL[g]||.92)*top-C.reduce((a,c)=>a+u(c),0);if(ac<=0)continue;
  let L=C.filter(c=>u(c)>CITY_EK[c].b*.5+1);if(L.length<6)L=L.concat(C.filter(c=>!L.includes(c)&&(!EKLE[g]||EKLE[g].includes(CITY_EK[c].kul))).sort((a,b)=>hs(a+g)-hs(b+g)).slice(0,6-L.length));
  if(g==='demir')L=L.concat(C.filter(c=>!L.includes(c)).sort((a,b)=>hs(a+g)-hs(b+g))).slice(0,20);/* demir altı şehirde kalıyor, öteki pazarlarda bitiyordu; nalbant yalnız Viyana'da kazandırıyordu (28 Aralık) */
  L.forEach(c=>{(SEHIR_URETIM[c]=SEHIR_URETIM[c]||[]).push([g,Math.round(ac/L.length*10)/10,1]);});}
 for(const o of [_UR,_HD,_PT])for(const x in o)delete o[x];}
function tamamla(s){if(!s||!s.pazar)return;const c0=Object.keys(s.pazar)[0];if(!c0||Object.keys(Y).every(g=>typeof s.pazar[c0][g]==='number'))return;
 for(const c in s.pazar)if(CITY_EK[c])for(const g in Y)if(typeof s.pazar[c][g]!=='number'||!isFinite(s.pazar[c][g]))s.pazar[c][g]=hedef(c,g)*(uretimi(c,g)>0?1.6:.75)*(.85+Math.random()*.3);}
const _pk=pazarKur;pazarKur=function(){uretimKur();return _pk.apply(this,arguments);};
const _yk=yukle;yukle=function(){const r=_yk.apply(this,arguments);try{uretimKur();tamamla(r);}catch(e){if(window.console)console.error('pz51',e);}return r;};
/* ---- sofra çeşidi ---- */
const kisi=()=>Math.max(1,Math.ceil((partiSayi()||0)/20));
const sofra=()=>YEMEKLER.filter(g=>(S.stok[g]||0)>=kisi()).length;
yemekCesit=sofra;
moralTavani=n=>{n=n==null?sofra():n;return n>=10?100:n>=8?97:n>=6?94:n===5?91:n===4?88:n===3?85:n===2?75:70;};
moralArtis=()=>{const n=sofra();return n>=8?3:n>=5?2:1;};
/* karışık erzak: her seferinde elde en az olan ucuz yiyecekten alır */
erzakSec=(c)=>YEMEKLER.filter(x=>S.pazar[c][x]>=1).sort((x,y)=>{const a=(S.stok[x]||0)<kisi()&&alis1(c,x)<=20?0:1,b=(S.stok[y]||0)<kisi()&&alis1(c,y)<=20?0:1;return a-b||alis1(c,x)-alis1(c,y);})[0];
if(typeof document==='undefined'||!document.body)return;
/* ---- ekran ---- */
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const BL=[['yemek','Yiyecek','oda_mutfak.jpg','62% 60%'],['ham','Ham madde','oda_kiler.jpg','30% 70%'],['mamul','Mamul','oda_dukkan.jpg','10% 80%'],['hediye','Hediyelik','oda_sandik.jpg','20% 70%'],['hayvan','Hayvan',0,'50% 75%'],['el','Elimdekiler','yuk_teslim.jpg','20% 70%']];
const resim=()=>{const k=(S.pazar&&CITY_EK[S.sehir]&&CITY_EK[S.sehir].kul)||'osm';return `kart/yer/pazar_${/^(osm|ven|alm|mos|kir|saf|ita|fra|leh)$/.test(k)?k:'osm'}.jpg`;};
const durum=()=>{const e=erzakGun();return `<div class="p5d"><span>💰 <b>${fmt(S.para)}</b></span><span${yuk()>kapasite()?' class="u"':''}>🎒 <b>${Math.round(yuk())}/${Math.round(kapasite())}</b></span><span>🍞 <b>${e!==null?e+' gün':yemekToplam()}</b></span><span>🍲 <b>${sofra()} çeşit</b></span></div>`;};
const bul=(c,ucuz)=>Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel&&S.pazar[c][g]>=2).map(g=>[g,fiyat(c,g)/MALLAR[g].b]).filter(x=>ucuz?x[1]<.85:x[1]>1.15).sort((a,b)=>ucuz?a[1]-b[1]:b[1]-a[1]).slice(0,3);
function giris(){const c=S.sehir,u=bul(c,1),p=bul(c,0),at=window.__at203?window.__at203():null;let say=0;for(const g in S.stok)if(S.stok[g]>0&&MALLAR[g]&&!MALLAR[g].ozel)say++;
 return `<div class="pz51"><div class="p5r" style="background-image:url(${resim()})">${durum()}</div>
 <div class="p5f">${S.rp229z&&!S.rp229serbest?''/* öğretici sürerken ucuz/pahalı ipucu görevle çelişiyordu (eleştirmen, 30 Aralık) */:(u.length?`<div class="y">▼ Ucuz: ${u.map(x=>ik(x[0])+' '+MALLAR[x[0]].ad).join(', ')}</div>`:'')+(p.length?`<div class="k">▲ Pahalı: ${p.map(x=>ik(x[0])+' '+MALLAR[x[0]].ad).join(', ')}</div>`:'')}</div>
 <div class="p5g">${BL.map(([k,a,r,y])=>`<button data-pz51="${k}"><i style="background-image:url(${r?'kart/cep/'+r:'kart/arka/koy.jpg'});background-position:${y}">${k==='hayvan'?'<u>🐎🐪</u>':''}</i><b>${a}</b><small>${k==='el'?(say?say+' çeşit mal':'boş'):Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel&&MALLAR[g].kat===k).length+' mal'}</small></button>`).join('')}</div>
 <div class="p5a"><button data-b="tuccar">🧳<small>Tüccar</small></button><button data-b="demirci">⚒<small>Demirci</small></button>${window.__ok62?'<button data-ok62="ac">🏹<small>Yay, ok</small></button>':''}<button data-b="atolye">🏗<small>Atölye</small></button>${at?`<button data-sd203="atpazar">🐴<small>Binek</small></button>`:''}${window.__cm30f?'<button data-a="pd30ac">📒<small>Defter</small></button>':''}</div></div>`;}
/* mala dokununca bir tane alınır/satılır, basılı tutunca hızlanır (__dk); kip altta: Al | Sat */
const satK=()=>UI.pz51m==='sat';
function kart(c,g,sec){const sa=S.stok[g]||0,r=fiyat(c,g)/MALLAR[g].b,k=satK();return `<button class="p5m${sec?' on':''}${(k?!sa:S.pazar[c][g]<1)?' yok':''}" data-a="pzsec" data-dk="pazar" data-g="${g}"><i>${window.__rs76&&__rs76.malR?__rs76.malR(g)||ik(g):ik(g)}</i><b>${MALLAR[g].ad}</b><small class="${r<.85?'y':r>1.15?'k':''}">${r<.85?'▼':r>1.15?'▲':''}${k?satis1(c,g):alis1(c,g)}</small>${sa?`<em>${sa}</em>`:''}</button>`;}
/* hepsini al: akçe ve pazardaki mal yeter, yük sınırı da aşılmaz */
function enCok(c,g){let n=999;const w=MALLAR[g].w;if(!MALLAR[g].kap&&w>0)n=Math.max(0,Math.floor((kapasite()-yuk())/w));return topFiyat(c,g,Math.min(999,n),1);}
function detay(c,g){const mes=!!S.aktif,M=MALLAR[g],sa=S.stok[g]||0,k=satK(),[n,t]=k?topFiyat(c,g,sa,-1):enCok(c,g),m=S.maliyet[g]&&S.maliyet[g].a>0?S.maliyet[g].t/S.maliyet[g].a:null;let en=null;try{en=enIyiSatis(g);}catch(e){}
 const not=k?[sa?`sende ${sa}${m?`, ort. ${Math.round(m)} akçeye aldın`:''}`:'sende yok',en?`${CITIES[en.c].ad} ${en.f} veriyor`:'']:[`pazarda ${Math.floor(S.pazar[c][g])} ${M.br}`,M.kap?`+${M.kap} yük taşır`:'',sa?`sende ${sa}`:'',en?`${CITIES[en.c].ad} ${en.f} veriyor`:''];
 return `<div class="p5p"><p class="p5i"><b>${M.ad}</b> ${not.filter(Boolean).slice(0,3).join(' · ')}</p><div class="p5s"><div class="p5t"><button data-pz51m="al" class="${k?'':'on'}">Al</button><button data-pz51m="sat" class="${k?'on':''}">Sat</button></div>
 <button class="${k?'sa':'al'}" data-a="${k?'sat':'al'}" data-t="${g}" data-n="${Math.max(1,n)}" ${n>0&&!mes?'':'disabled'}>Hepsini ${k?'sat':'al'}<small>${n>0?`${n} ${M.br}${!k&&!M.kap&&M.w>0&&S.pazar[c][g]>n&&n>=Math.floor((kapasite()-yuk())/M.w)?' (yükün dolar)':''}, ${fmt(t)} akçe${k&&m?` (${isaret(Math.round(t-m*n))})`:''}`:k?'sende yok':S.para<alis1(c,g)?'akçen yetmez':S.pazar[c][g]<1?'pazarda kalmadı':'yükün dolu'}</small></button></div></div>`;}
/* çeşit → moral satırı ve karışık erzak düğmesi */
function sofraSatir(){const n=sofra(),t=moralTavani(n),so=[2,3,4,5,6,8,10].find(x=>x>n);return `<div class="p5c"><div><b>🍲 ${n} çeşit · moral sınırı ${t}</b><small>${so?`${so} çeşitte ${moralTavani(so)} olur · her çeşitten en az ${kisi()}`:'Sofra tam, asker mutlu'}</small></div>${partiSayi()?`<button data-a="erzakAl" ${S.aktif?'disabled':''}>Karışık erzak<small>10 günlük</small></button>`:''}</div>`;}
/* bölümün üst satırı: geri + yük ve çeşit (akçe ile erzak zaten üst çubukta) */
const ust=()=>`<div class="p5u"><button class="m285b" data-pz51="">‹ Pazar</button><span${yuk()>kapasite()?' class="u"':''}>🎒 <b>${Math.round(yuk())}/${Math.round(kapasite())}</b></span><span>🍲 <b>${sofra()} çeşit</b></span></div>`;
/* Elimdekiler: yiyecek, öteki mal ve silah ayrı bölümlerdir; hepsi bir arada olunca pencere küçülüp yazılar okunmuyordu (Ömer, 25 Aralık) */
function bolum(k){const c=S.sehir,el=k==='el',kl=el?(S.kiliclar||[]):[];let L=el?Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel&&(S.stok[g]||0)>0).sort((a,b)=>S.stok[b]*satis1(c,b)-S.stok[a]*satis1(c,a)):Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel&&MALLAR[g].kat===k),bar='',silah=false;
 if(el){const yl=L.filter(g=>MALLAR[g].kat==='yemek'),ml=L.filter(g=>MALLAR[g].kat!=='yemek'),B=[['mal','Mallar',ml.length],['yemek','Yiyecek',yl.length],['silah','Silahlar',kl.length]].filter(x=>x[2]);
  let e=UI.pz51e;if(!B.some(x=>x[0]===e))e=L[0]?(MALLAR[L[0]].kat==='yemek'?'yemek':'mal'):B[0]?B[0][0]:null;UI.pz51e=e;silah=e==='silah';L=e==='yemek'?yl:e==='mal'?ml:[];
  if(B.length>1)bar=`<div class="p5e">${B.map(x=>`<button data-pz51e="${x[0]}" class="${x[0]===e?'on':''}">${x[1]} <b>${x[2]}</b></button>`).join('')}</div>`;}
 if(silah){const n=kl.length;return `<div class="pz51 ic">${ust()}${bar}<div class="p5k">${kl.map((w,i)=>[w,i]).sort((a,b)=>silahFiyat(c,b[0])-silahFiyat(c,a[0])).slice(0,8).map(([w,i])=>`<button data-a="kilicSat" data-i="${i}" ${S.aktif?'disabled':''}><i>${silahIkon(w.t)}</i><span>${silahAd(w)}</span><b>${silahFiyat(c,w)} akçe</b></button>`).join('')}</div><p class="note">Dokununca satılır.${n>8?` ${n-8} silah daha var, sattıkça görünür.`:''}</p></div>`;}
 const T=el?L.slice(0,12):L;if(!T.includes(UI.malSec)){UI.malSec=T[0]||null;UI.miktar=1;}
 return `<div class="pz51 ic">${ust()}${bar}${k==='yemek'?sofraSatir():''}<div class="p5l">${T.map(g=>kart(c,g,g===UI.malSec)).join('')||'<p class="note">Satılacak malın yok. Ucuz mal alıp başka şehirde sat.</p>'}</div>
 ${L.length>T.length?`<p class="note">${L.length-T.length} çeşit daha var, sattıkça görünür.</p>`:''}${UI.malSec?detay(c,UI.malSec):''}</div>`;}
const _pi=panelIcerik;panelIcerik=function(k){if(k!=='pazar'||!S||!S.pazar||!S.pazar[S.sehir])return _pi.apply(this,arguments);
 try{pazarGor(S.sehir);if(UI.pd30ac&&window.__cm30f)/* pazar defteri (çevrim içi, oyun_30) */return `<div class="pz51 ic">${window.__cm30f.pazarDefterHTML()}</div>`;return UI.pz51==='yayok'&&window.__ok62?window.__ok62.html():UI.pz51?bolum(UI.pz51):giris();}catch(e){if(window.console)console.error('pz51',e);return _pi.apply(this,arguments);}};
const _r=render;render=function(){try{uretimKur();tamamla(S);if(S&&S.panel!=='pazar')UI.pz51=null;}catch(e){}return _r.apply(this,arguments);};
document.addEventListener('click',ev=>{const e=ev.target.closest&&ev.target.closest('[data-pz51e]');if(e&&S&&S.panel==='pazar'){ev.preventDefault();ev.stopImmediatePropagation();UI.pz51e=e.dataset.pz51e;UI.malSec=null;render();return;}const q=ev.target.closest&&ev.target.closest('[data-pz51m]');if(q&&S&&S.panel==='pazar'){ev.preventDefault();ev.stopImmediatePropagation();UI.pz51m=q.dataset.pz51m;render();return;}const b=ev.target.closest&&ev.target.closest('[data-pz51]');if(!b||!S||S.panel!=='pazar')return;ev.preventDefault();ev.stopImmediatePropagation();UI.pz51=b.dataset.pz51||null;UI.pz51e=null;UI.pz51m=UI.pz51==='el'?'sat':'al';UI.malSec=null;if(UI.pz51&&UI.pz51!=='el')UI.pazarKat=UI.pz51;render();},true);
/* ---- DOKUN: [data-dk="<iş>"] taşıyan düğmeye dokununca iş bir kez yapılır, basılı tutunca hızlanarak sürer. IS[iş](veri, adet) → false dönerse durur ---- */
{const IS={},bas={d:null,z:0,n:0,tut:0,x:0,y:0};
 const dur=()=>{clearTimeout(bas.z);bas.z=0;bas.d=null;};
 const yap=(o,n)=>{try{return IS[o.dk]&&IS[o.dk](o,n)!==false;}catch(e){if(window.console)console.error('dk',e);return false;}};
 const tekrar=()=>{if(!bas.d)return;bas.tut=1;bas.n++;if(!yap(bas.d,bas.n>16?5:bas.n>7?2:1))return dur();bas.z=setTimeout(tekrar,bas.n>5?120:190);};
 window.addEventListener('pointerdown',ev=>{const b=ev.target.closest&&ev.target.closest('[data-dk]');bas.tut=0;dur();if(!b||b.disabled||ev.button>0)return;Object.assign(bas,{d:Object.assign({},b.dataset),n:0,x:ev.clientX,y:ev.clientY});bas.z=setTimeout(tekrar,430);
  /* ekran yeniden çizilince düğme sayfadan kalkar; bırakma yine ona bildirilir */['touchend','touchcancel','pointerup','pointercancel'].forEach(k=>ev.target.addEventListener(k,dur,{once:true}));},true);
 window.addEventListener('pointermove',ev=>{if(bas.d&&Math.hypot(ev.clientX-bas.x,ev.clientY-bas.y)>14)dur();},true);
 ['pointerup','pointercancel'].forEach(k=>window.addEventListener(k,dur,true));window.addEventListener('blur',ev=>{if(ev.target===window)dur();});
 window.addEventListener('contextmenu',ev=>{if(ev.target.closest&&ev.target.closest('[data-dk]'))ev.preventDefault();},true);
 window.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-dk]');if(bas.tut&&ev.isTrusted){bas.tut=0;if(b){ev.preventDefault();ev.stopImmediatePropagation();return;}}if(!b||b.disabled)return;ev.preventDefault();ev.stopImmediatePropagation();dur();yap(b.dataset,1);},true);
 /* oyunun kendi düğmesine basılmış gibi yapar: vergi, öğretici, ses gibi dinleyiciler çalışır */
 const tikla=v=>{const b=document.createElement('button');Object.assign(b.dataset,v);b.hidden=true;document.getElementById('app').appendChild(b);b.click();b.remove();};
 IS.pazar=(o,n)=>{const c=S.sehir,g=o.g,k=satK();if(S.panel!=='pazar'||!MALLAR[g])return false;UI.malSec=g;const m=S.aktif?0:k?Math.min(n,S.stok[g]||0):topFiyat(c,g,n,1)[0];if(m<1){render();return false;}tikla({a:k?'sat':'al',t:g,n:m});return true;};
 IS.asker=(o,n)=>{const H=havuz(S.sehir),m=Math.min(n,H[o.k]||0,cap()-orduSay(),Math.floor(S.para/birimUcret(o.k)));if(S.aktif||!(m>0))return false;tikla({a:'topla',k:o.k,n:m});return true;};
 window.__dk={IS,tikla,dur};}
const css=document.createElement('style');css.textContent=`
html body #app .win:has(.pz51) .asahne,html body #app .win:has(.pz51) .sfscene,html body #app .win:has(.pz51) .loc{display:none!important}
html body #app .win:has(.pz51) .chip[data-sd203],html body #app .win:has(.pz51) .chips:has(>.chip[data-sd203]:only-child),html body #app .win:has(.pz51.ic) .chips:has([data-s36]),html body #app .win:has(.pz51.ic) .chip.exit{display:none!important}
.pz51{display:flex;flex-direction:column;gap:8px;padding:8px 10px 6px;color:var(--fg)}.pz51 button{font:inherit;color:inherit;margin:0}
.p5r{height:112px;border-radius:12px;background-size:cover;background-position:50% 62%;border:1px solid var(--accent);display:flex;align-items:flex-end;overflow:hidden}
.p5d{display:grid;grid-template-columns:repeat(4,auto);justify-content:space-around;width:100%;padding:6px 4px;font-size:13px;background:rgba(6,10,22,.72);color:#f4e8cc}.pz51.ic .p5d{border-radius:9px;background:rgba(0,0,0,.28);box-sizing:border-box}.p5d .u b{color:#ff9a86}
.p5f{font-size:12.5px;line-height:1.45;text-align:center}.p5f>div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pz51 .y{color:#8fe08a}.pz51 .k{color:#ffa08c}
.p5g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.p5g button{padding:0 0 6px;border:1.5px solid var(--accent);border-radius:12px;background:var(--card);overflow:hidden;display:flex;flex-direction:column;align-items:center;min-width:0}.p5g i{display:flex;align-items:center;justify-content:center;width:100%;height:62px;background-size:cover;margin-bottom:4px;font-style:normal}.p5g u{text-decoration:none;font-size:26px;text-shadow:0 2px 5px #000}.p5g b{font-size:15px;line-height:1.2}.p5g small{font-size:11.5px;color:var(--muted)}.p5g button:active,.p5m:active{filter:brightness(1.25)}
.p5a{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px}.p5a button{min-height:46px;border:1px solid var(--line);border-radius:10px;background:var(--card);font-size:18px;line-height:1.1;display:flex;flex-direction:column;align-items:center;justify-content:center}.p5a small{font-size:12px}
.p5c{display:flex;gap:8px;align-items:center;border:1px solid var(--line);border-radius:10px;padding:5px 8px;background:rgba(0,0,0,.2)}.p5c>div{flex:1;min-width:0}.p5c b{display:block;font-size:14.5px}.p5c small{display:block;font-size:13px;color:var(--muted);line-height:1.25}.p5c button{min-height:42px;padding:3px 10px;border-radius:9px;border:1px solid var(--accent);background:var(--card);font-weight:700;font-size:13px}.p5c button small{font-weight:400}
.p5l{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}.p5l .note{grid-column:1/-1}.p5m{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-width:0;min-height:78px;padding:4px 2px;border:1px solid var(--line);border-radius:10px;background:var(--card)}.p5m i{font-style:normal;font-size:27px;line-height:1.1}.p5m b{font-size:13.5px;font-weight:600;line-height:1.1;text-align:center;max-width:100%}.p5m small{font-size:14.5px;font-weight:700;color:var(--accent)}.p5m em{position:absolute;top:2px;right:3px;font:700 12.5px/18px system-ui;background:var(--accent);color:#1a1208;border-radius:8px;padding:0 5px}.p5m.on{border-color:var(--accent);box-shadow:inset 0 0 0 1.5px var(--accent);background:rgba(212,168,75,.18)}.p5m.yok{opacity:.5}
.p5p{border:1px solid var(--accent);border-radius:12px;background:var(--card);padding:7px 9px;display:flex;flex-direction:column;gap:6px}.p5i{margin:0;font-size:14px;line-height:1.3;color:var(--muted)}.p5i b{color:var(--fg);font-size:16px;margin-right:3px}
html body #app .akbtn.ak1{display:grid!important;grid-template-columns:1fr 1.9fr!important;gap:6px!important}html body #app .akbtn.ak1 button{min-height:50px!important;padding:3px 2px!important;font-size:15.5px!important;font-weight:700;line-height:1.15!important}html body #app .akbtn.ak1 small{display:block;font-size:13px!important;font-weight:400}.akresim[data-dk]:active,.p5m:active{filter:brightness(1.3)}
[data-dk]{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation}
.p5s{display:grid;grid-template-columns:1fr 1.25fr;gap:8px}.p5s button{min-height:50px;border-radius:10px;font-weight:700;font-size:17px;line-height:1.15}.p5s small{display:block;font-weight:400;font-size:13.5px}.p5s .al{border:1px solid #e0b354;background:linear-gradient(180deg,#d9a83f,#9c7020);color:#1d1407}.p5s .sa{border:1px solid var(--accent);background:rgba(255,255,255,.08)}.p5s [disabled]{opacity:.45}
.p5t{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--accent);border-radius:11px;overflow:hidden}.p5t button{border:0;border-radius:0;background:rgba(0,0,0,.25)}.p5t .on{background:rgba(212,168,75,.36);box-shadow:inset 0 -3px 0 var(--accent)}
.p5k{display:grid;gap:7px}.p5k button{display:flex;align-items:center;gap:10px;min-height:48px;padding:4px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);font-size:15.5px;text-align:left}.p5k i{font-style:normal;font-size:22px}.p5k span{flex:1;min-width:0}.p5k b{color:var(--accent)}
.p5u{display:flex;align-items:center;gap:14px;font-size:15px}html body #app .win .p5u .m285b{margin:0!important;width:auto!important;flex:0 0 auto;min-height:36px;padding:3px 16px!important}.p5u .m285b+span{margin-left:auto}.p5u .u b{color:#ff9a86}
.p5e{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px}.p5e button{min-height:40px;padding:2px 4px;border:1px solid var(--line);border-radius:10px;background:var(--card);font-size:15px}.p5e b{color:var(--accent)}.p5e .on{border-color:var(--accent);background:rgba(212,168,75,.22);box-shadow:inset 0 0 0 1px var(--accent)}.pz51.ic .note{font-size:14px;margin:0}
.pz51 .pd30 .seg .on,.pz51 .pd30 .seg .on *,.pz51 .pd30 .mini{color:#fff!important}
@media(max-height:770px){.p5m{padding:3px 2px}.pz51.ic{gap:6px;padding:6px 10px 2px}.p5p{gap:5px;padding:6px 8px}}@media(max-height:700px){.p5r{height:76px}.p5g i{height:44px}.p5m{min-height:58px}.p5m i{font-size:19px}.pz51{gap:6px}}`;document.head.appendChild(css);
window.__pz51f={Y,URET,uretimKur,tamamla,sofra,moralTavani};
})();
