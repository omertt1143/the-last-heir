/* ================= ADIM 208: BANNERLORD'DAN KALANLAR =================
   1) Barış teklifi ve pazarlık: savaştaki krallık, savaşın gidişatına göre barış önerir (haraç öder ya da ister, şehir bırakır).
      Hızlı büyüyen oyuncuya komşular daha kolay savaş açar.
   2) Köy baskını: haritadaki köyü yağmala → mal, akçe; köylü, lord ve halk tepkisi; köy 60 gün üretmez, asker vermez.
   3) Yoldaş istekleri: yoldaşlar zamanla ücret artışı, ayrılmak, evlenmek ya da tımar ister.
   4) Turnuvalarda başka şehirlerden gelen namlı rakipler; şampiyonluk unvanları.
   5) Zindan: savaşta yakalanan lordlar ve esirler; fidye pazarlığı, serbest bırakma, ateşkes karşılığı değişim; esirler kaçabilir. */
(function(){
if(typeof window==='undefined'||window.__bl208)return;window.__bl208=1;
const gfn=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__b8Tmp=fab(f);try{(0,eval)(ad+'=window.__b8Tmp');}catch(e){}}
const R=()=>Math.random(),fk=n=>{try{return fmt(n);}catch(e){return String(n);}},cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ad=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const mulk=()=>{try{return mulkler();}catch(e){return [];}};
const kartlar=()=>{S.kart208=S.kart208||[];return S.kart208;};
function kartEkle(k){if(kartlar().some(x=>x.tip===k.tip&&x.k===k.k&&x.y===k.y))return;kartlar().push(k);}

/* ---------- 1) BARIŞ TEKLİFİ + GENİŞLEME KORKUSU ---------- */
function haftalik(){const L=mulk();if(!L.length)return;let K=[];try{K=krlKrallar();}catch(e){return;}
 K.forEach(k=>{const D=diplo(k);
  /* hızlı genişleme: çok şehir + yüksek nam komşuları ürkütür */
  if(D.d==='baris'&&!D.vasal&&!D.ittifak&&!D.akraba){let yak=99;try{yak=krlMesafe(k);}catch(e){}
   const korku=(L.length>=4?.03:0)+(L.length>=8?.04:0)+((S.itibar||0)>=3000?.02:0);if(yak<=8&&D.il<10&&R()<korku){D.d='savas';D.bas=S.gun;D.skor=0;D.il=Math.max(-100,D.il-20);
    try{krlHaber(`⚔ ${ad(k)} hızla büyümenden korktu ve sana savaş açtı!`);}catch(e){}kartEkle({tip:'ilan',k});}}
  /* barış teklifi */
  if(D.d==='savas'&&S.gun-(D.bas||0)>=30&&S.gun-(D.teklif208||-99)>=45&&R()<.35){D.teklif208=S.gun;const sk=D.skor||0;
   const tip=sk>=70?'sehir':sk>=30?'haracAl':sk<=-20?'haracVer':'esit';kartEkle({tip:'baris',k,y:tip,gun:S.gun});}});}
function barisHTML(c){const k=c.k,D=diplo(k),A=ad(k),L=mulk();const har=Math.max(40,Math.round(L.length*35));
 if(c.tip==='ilan')return {b:`⚔ ${esc(A)} savaş açtı`,m:`Elçi kapıya bir mızrak saplayıp gitti. ${esc(A)} senin hızla büyümenden korkuyor. Sınır şehirlerini koru.`,s:[['Anlaşıldı','tamam']]};
 const T={sehir:`Savaşı kaybettiklerini biliyorlar. Barış karşılığında bir şehirlerini bırakmayı, üstüne haftalık ${har} akçe haraç ödemeyi teklif ediyorlar.`,
  haracAl:`Savaş onlar için kötü gidiyor. Barış için haftalık ${har} akçe haraç ödemeyi öneriyorlar.`,
  esit:'İki taraf da yoruldu. Hiçbir şey ödemeden barış öneriyorlar.',
  haracVer:`Savaş senin için kötü gidiyor. Barış için senden haftalık ${har} akçe haraç istiyorlar.`}[c.y];
 const s=[['🕊 Kabul et','kabul']];if(c.y!=='haracVer')s.push(['🗣 Daha fazlasını iste','fazla']);else s.push(['🗣 Haracı indirmeye çalış','indir']);s.push(['⚔ Reddet, savaş sürsün','ret']);
 return {b:`🕊 ${esc(A)} elçisi: barış`,m:T,s};}
function barisSec(c,k){const D=diplo(c.k),A=ad(c.k),L=mulk();let har=Math.max(40,Math.round(L.length*35));
 if(k==='ret'){D.il=Math.max(-100,D.il-5);return `${A} elçisini geri gönderdin. Savaş sürüyor.`;}
 if(k==='fazla'){if((S.beceri.hitabet||0)/900+.3>R()){har=Math.round(har*1.6);try{kazan('hitabet',6);}catch(e){}}else{D.il=Math.max(-100,D.il-8);return `Elçi bu küstahlığa kızdı ve döndü. Savaş sürüyor.`;}}
 if(k==='indir'){if((S.beceri.hitabet||0)/900+.25>R()){har=Math.round(har*.5);try{kazan('hitabet',6);}catch(e){}}}
 D.d='ateskes';D.ateskeBit=S.gun+120;D.bas=S.gun;D.il=cl(D.il+15,-100,100);
 let ek='';
 if(c.y==='sehir'){D.haraci=har;D.haraciBit=S.gun+240;let cs=[];try{cs=Object.keys(CITIES).filter(x=>sahipOf(x)===c.k).sort((a,b)=>(CITY_EK[a].b||1)-(CITY_EK[b].b||1));}catch(e){}
  if(cs.length>1){const x=cs[0];try{fethet(x);D.d='ateskes';ek=` ${CITIES[x].ad} artık senin.`;}catch(e){}}}
 else if(c.y==='haracAl'){D.haraci=har;D.haraciBit=S.gun+180;}
 else if(c.y==='haracVer'){D.haraci=-har;D.haraciBit=S.gun+180;}
 try{krlHaber(`🕊 ${A} ile barış imzalandı.`);}catch(e){}
 return `${A} ile barış imzalandı.${D.haraci>0?` Haftada ${D.haraci} akçe haraç alacaksın.`:D.haraci<0?` Haftada ${-D.haraci} akçe haraç ödeyeceksin.`:''}${ek}`;}

/* ---------- 2) KÖY BASKINI ---------- */
const YG=()=>{S.yg208=S.yg208||{};return S.yg208;};
const yanik=id=>YG()[id]!=null&&S.gun<YG()[id];
bagla('koyHTML',f=>function(){let h=f.apply(this,arguments);try{const Y=YER[S.yerOlay.id];if(sahipOf(Y.c)==='oyuncu')return h;
 if(yanik(Y.id)){h=h.replace('<div class="sec">',`<p class="note" style="color:#e07a5f">🔥 Bu köy yağmalandı. ${YG()[Y.id]-S.gun} gün daha üretim yok, asker çıkmıyor.</p><div class="sec">`);
  h=h.replace(/data-k="(topla[^"]*|mal|elit[^"]*)"/g,'data-k="$1" disabled');return h;}
 const a=Math.floor((S.asker&&S.asker.sayi)||0);h=h.replace('<button class="chip exit"',`<button class="chip" data-a="yerSec" data-k="yagma" ${a<15?'disabled':''}>🔥 Köyü yağmala<small>${a<15?'en az 15 asker':'mal ve akçe · lord, halk ve köylüler unutmaz'}</small></button><button class="chip exit"`);}catch(e){}return h;});
bagla('koySec',f=>function(k){if(k!=='yagma')return f.apply(this,arguments);const O=S.yerOlay,Y=YER[O.id],c=Y.c;if(yanik(Y.id))return null;
 const a=Math.floor((S.asker&&S.asker.sayi)||0);if(a<15)return null;const g=Y.g,n=10+Math.floor(a/6),p=40+Math.floor(a*2);
 S.stok[g]=(S.stok[g]||0)+n;S.para+=p;YG()[Y.id]=S.gun+60;
 S.lordIliski=S.lordIliski||{};S.lordIliski[c]=Math.max(-100,(S.lordIliski[c]||0)-20);
 try{const k2=sahipOf(c);if(k2&&k2!=='oyuncu'){const D=diplo(k2);D.il=Math.max(-100,D.il-15);}}catch(e){}
 try{halkGonulEkle&&halkGonulEkle(c,-6);}catch(e){}try{S.pazar[c][g]=Math.round((S.pazar[c][g]||0)*.4);}catch(e){}
 try{const H=koyHavuz(Y);H.n=0;H.e=0;}catch(e){}try{S.asker.moral=Math.min(100,S.asker.moral+4);}catch(e){}
 S.yerOlay=null;if(S.aktif)S.aktif.durdu=false;try{gunlukYaz(`🔥 ${Y.ad} köyünü yağmaladın.`);}catch(e){}
 return `Köy alevler içinde kaldı. ${n} ${MALLAR[g]?MALLAR[g].ad.toLowerCase():'mal'} ve ${p} akçe topladın. ${CITIES[c].ad} lordu ve halkı bunu unutmayacak; ${CITIES[c].ad} pazarında ${MALLAR[g]?MALLAR[g].ad.toLowerCase():'mal'} kıtlığı başladı.`;});

/* ---------- 3) YOLDAŞ İSTEKLERİ ---------- */
function yoldasAy(){const Y=S.yoldas||[];if(!Y.length||R()>.35)return;const y=Y[Math.floor(R()*Y.length)];y.sad=y.sad==null?60:y.sad;
 const L=mulk();const tipler=['ucret','ucret','ayril','evlen'];if(L.length)tipler.push('timar');if(y.sad<35)tipler.push('ayril','ayril');
 kartEkle({tip:'yoldas',y:y.ad,k:tipler[Math.floor(R()*tipler.length)],gun:S.gun});}
function yoldasHTML(c){const y=(S.yoldas||[]).find(x=>x.ad===c.y);if(!y)return null;const u=Math.max(1,Math.round((y.ucret||1)*30));
 const T={ucret:[`${esc(y.ad)} çadırına geldi:`,`“Yıllardır yanındayım. Ücretimi artırmanın vakti geldi.”`,[[`💰 Artır (günde +${Math.max(1,Math.round((y.ucret||1)*.3))})`,'evet'],['🗣 İkna et, bekle','ikna'],['❌ Reddet','hayir']]],
  ayril:[`${esc(y.ad)} heybesini toplamış:`,`“Bu yol bana göre değil. Ayrılmak istiyorum.”`,[['🗣 Kalması için konuş','ikna'],[`💰 ${u*3} akçe ver, kalsın`,'para'],['👋 Bırak gitsin','hayir']]],
  evlen:[`${esc(y.ad)} utana sıkıla yanına geldi:`,`“Bir köyde gönlümü birine kaptırdım. Düğün için izin ve biraz yardım…”`,[[`💍 ${u*4} akçe düğün hediyesi`,'evet'],['🙂 İzin ver, hediye yok','izin'],['❌ İzin verme','hayir']]],
  timar:[`${esc(y.ad)} sana bir dilekçe uzattı:`,`“Sana sadık kaldım. Bir köyün tımarını bana verir misin?”`,[[`🌾 Tımar ver (ayda ${u*2} akçe gelirden vazgeç)`,'evet'],['🗣 “Zamanı gelince”','ikna'],['❌ Reddet','hayir']]]}[c.k];
 return {b:'🛡 Yoldaşın bir şey istiyor',m:T[0]+' '+T[1],s:T[2]};}
function yoldasSec(c,k){const i=(S.yoldas||[]).findIndex(x=>x.ad===c.y);if(i<0)return null;const y=S.yoldas[i];y.sad=y.sad==null?60:y.sad;const u=Math.max(1,Math.round((y.ucret||1)*30));
 const ikna=()=>(S.beceri.hitabet||0)/800+y.sad/200>R();const git=()=>{S.yoldas.splice(i,1);try{gunlukYaz(`👋 ${y.ad} yanından ayrıldı.`);}catch(e){}return `${y.ad} yanından ayrıldı.`;};
 if(c.k==='ucret'){if(k==='evet'){y.ucret=(y.ucret||1)*1.3;y.sad=cl(y.sad+15,0,100);return `${y.ad} memnun; sana daha sadık.`;}if(k==='ikna'){if(ikna()){y.sad=cl(y.sad+3,0,100);return `${y.ad} şimdilik bekleyecek.`;}y.sad-=15;return `${y.ad} kırıldı.`;}y.sad-=25;if(y.sad<20)return git();return `${y.ad} sustu ama gözlerinde bir kırgınlık var.`;}
 if(c.k==='ayril'){if(k==='ikna'){if(ikna()){y.sad=cl(y.sad+20,0,100);return `${y.ad} kalmaya karar verdi.`;}return git();}if(k==='para'){if(S.para<u*3)return null;S.para-=u*3;y.sad=cl(y.sad+25,0,100);return `${y.ad} keseyi aldı, kalıyor.`;}return git();}
 if(c.k==='evlen'){if(k==='evet'){if(S.para<u*4)return null;S.para-=u*4;y.sad=cl(y.sad+30,0,100);y.evli=true;return `${y.ad} evlendi; düğünde senin adına kadeh kaldırdılar.`;}if(k==='izin'){y.sad=cl(y.sad+8,0,100);y.evli=true;return `${y.ad} evlendi.`;}y.sad-=30;if(y.sad<25)return git();return `${y.ad} yüzünü çevirdi.`;}
 if(c.k==='timar'){if(k==='evet'){y.timar=true;y.sad=100;S.tm208=(S.tm208||0)+u*2;return `${y.ad} artık bir tımar sahibi. Ömür boyu sana bağlı.`;}if(k==='ikna'){if(ikna())return `${y.ad} sabredecek.`;y.sad-=15;return `${y.ad} hayal kırıklığına uğradı.`;}y.sad-=30;if(y.sad<25)return git();return `${y.ad} kırıldı.`;}}

/* ---------- 4) TURNUVA: NAMLI RAKİPLER + UNVAN ---------- */
const NR=()=>{if(!S.nr208){const L=[];Object.keys(CITIES).forEach(c=>{try{if((CITY_EK[c].b||1)>=3){const n=kulIsim(c).a;L.push({ad:(n[n.length-1]||'Yiğit')+' · '+CITIES[c].ad,c,nam:40+Math.floor(R()*60),gal:0});}}catch(e){}});S.nr208=L.slice(0,14);}return S.nr208;};
const UNVAN=[[1,'Turnuva Şampiyonu'],[3,'Üç Arenanın Galibi'],[5,'Meydanların Aslanı'],[8,'Arenaların Efsanesi']];
function unvan(){const n=(S.kupalar||[]).length;let u=null;UNVAN.forEach(([k,a])=>{if(n>=k)u=a;});return u;}
window.__unvan208=unvan;
bagla('turnuvaGir',f=>function(){const r=f.apply(this,arguments);try{const T=S.turnuva;if(T&&T.tur===0){const L=NR().filter(x=>x.c!==T.c).sort((a,b)=>b.nam-a.nam);
  const yarı=L[Math.floor(R()*Math.min(6,L.length))],sam=L[0];T.nr=[null,yarı,sam];if(yarı)T.rakip[1]=yarı.ad;if(sam)T.rakip[2]=sam.ad+' (namlı şampiyon)';}}catch(e){}return r;});
bagla('turnuvaTur',f=>function(){const r=f.apply(this,arguments);try{const T=S.turnuva,d=S.duello;if(T&&d&&T.nr&&T.nr[T.tur]){d.hasar=Math.round(d.hasar*(1+T.nr[T.tur].nam/400));}}catch(e){}return r;});
bagla('turnuvaSonuc',f=>function(z){const T=S.turnuva;const once=unvan();let m=f.apply(this,arguments);try{if(T&&T.nr){const x=T.nr[T.tur]||T.nr[2];
  if(z&&x){x.nam=Math.max(10,x.nam-15);}else if(!z&&x){x.nam+=5;x.gal++;}
  const u=unvan();if(z&&T.bitti&&u&&u!==once){m+=` Yeni unvanın: “${u}”!`;try{itibarEkle(60);akisEkle(`${S.ad} artık “${u}” diye anılıyor.`);}catch(e){}}}}catch(e){}return m;});

/* ---------- 5) ZİNDAN ---------- */
const ZN=()=>{S.zn208=S.zn208||{lord:[],asker:0};return S.zn208;};
bagla('savasBitir',f=>function(s){const sv=S.savas;const r=f.apply(this,arguments);try{
 if(s==='zafer'&&sv&&sv.bl207o&&R()<.55){const or=sv.bl207o;const k=(sv.dusman&&sv.dusman.ad||'').split(' · ').pop();ZN().lord.push({ad:or.lord||'Bir bey',k:or.kul||null,gun:S.gun});
  sv.kayit.push(`⛓ ${or.lord||'Düşman beyi'} esir düştü! Zindana atıldı.`);}}catch(e){}return r;});
bagla('esirSec',f=>function(k){if(k==='zindan'){const n=S.esirSecim.esir;ZN().asker+=n;S.esirSecim=null;return `${n} esir zindana atıldı. Fidye ya da değiş tokuş için tutuluyor.`;}return f.apply(this,arguments);});
bagla('esirHTML',f=>function(){let h=f.apply(this,arguments);try{h=h.replace('<button class="chip" data-a="esir" data-k="isci">','<button class="chip" data-a="esir" data-k="zindan">⛓ Zindana at<small>sonra fidye ya da değiş tokuş; kaçabilirler</small></button><button class="chip" data-a="esir" data-k="isci">');}catch(e){}return h;});
function zindanHafta(){const Z=ZN();if(Z.asker>0){const k=Math.floor(Z.asker*(.05+R()*.08));if(k>0){Z.asker-=k;try{gunlukYaz(`⛓ Zindandan ${k} esir kaçtı.`);}catch(e){}}}
 Z.lord=Z.lord.filter(l=>{if(R()<.04){try{gunlukYaz(`⛓ ${l.ad} zindandan kaçtı!`);}catch(e){}return false;}return true;});
 if(Z.lord.length&&R()<.25){const l=Z.lord[0];kartEkle({tip:'fidye',y:l.ad,k:l.k||'x',gun:S.gun});}}
function fidyeTutar(l){return 400+Math.round((S.itibar||0)*.08);}
function fidyeHTML(c){const Z=ZN();const l=Z.lord.find(x=>x.ad===c.y);if(!l)return null;const t=fidyeTutar(l);const sv=l.k&&(()=>{try{return diplo(l.k).d==='savas';}catch(e){return false;}})();
 const s=[[`💰 Fidyeyi kabul et (${fk(t)})`,'kabul'],['🗣 Daha fazla iste','fazla'],['🕊 Karşılıksız bırak','birak']];if(sv)s.splice(2,0,['🤝 Ateşkes karşılığı bırak','degis']);
 return {b:`⛓ Fidye elçisi: ${esc(l.ad)}`,m:`${esc(l.ad)} için bir elçi geldi. Kapının önünde bir sandık duruyor; ${fk(t)} akçe teklif ediyorlar.`,s};}
function fidyeSec(c,k){const Z=ZN();const i=Z.lord.findIndex(x=>x.ad===c.y);if(i<0)return null;const l=Z.lord[i];let t=fidyeTutar(l);const Dk=l.k?(()=>{try{return diplo(l.k);}catch(e){return null;}})():null;
 if(k==='fazla'){if((S.beceri.hitabet||0)/900+.3>R()){t=Math.round(t*1.7);Z.lord.splice(i,1);S.para+=t;return `Pazarlık tuttu: ${fk(t)} akçe fidye alındı. ${l.ad} serbest.`;}if(Dk)Dk.il=Math.max(-100,Dk.il-5);return `Elçi gücendi ve gitti. ${l.ad} zindanda kalıyor.`;}
 Z.lord.splice(i,1);
 if(k==='kabul'){S.para+=t;if(Dk)Dk.il=cl(Dk.il+3,-100,100);return `${fk(t)} akçe fidye alındı. ${l.ad} serbest.`;}
 if(k==='degis'&&Dk){Dk.d='ateskes';Dk.ateskeBit=S.gun+90;Dk.il=cl(Dk.il+10,-100,100);return `${l.ad} karşılığında 90 günlük ateşkes imzalandı.`;}
 if(Dk)Dk.il=cl(Dk.il+15,-100,100);try{itibarEkle(15);}catch(e){}return `${l.ad} karşılıksız serbest bırakıldı. Cömertliğin konuşuluyor.`;}

/* ---------- zamanlayıcı ---------- */
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S.gun%7===0){haftalik();zindanHafta();}if(S.gun%30===5)yoldasAy();
 if(S.gun%30===0&&S.tm208)S.para=Math.max(0,S.para-S.tm208);}catch(e){if(window.console)console.error('bl208',e);}return r;});

/* ---------- kart penceresi ---------- */
function kartHTML(c){if(c.tip==='baris'||c.tip==='ilan')return barisHTML(c);if(c.tip==='yoldas')return yoldasHTML(c);if(c.tip==='fidye')return fidyeHTML(c);return null;}
function kartSec(c,k){if(c.tip==='ilan')return null;if(c.tip==='baris')return barisSec(c,k);if(c.tip==='yoldas')return yoldasSec(c,k);if(c.tip==='fidye')return fidyeSec(c,k);return null;}
window.__bl208={haftalik,yoldasAy,zindanHafta,kartlar,unvan,NR,ZN};
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`#bl208{position:fixed;inset:0;z-index:9740;background:rgba(8,5,2,.78);display:flex;align-items:center;justify-content:center;padding:14px}
#bl208 .k{background:var(--card,#241a10);border:1px solid var(--accent,#c9a227);border-radius:14px;padding:14px;width:100%;max-width:420px;color:var(--ink,#f3e6c8)}
#bl208 h3{margin:0 0 6px;text-align:center;font-size:20px}#bl208 p{font-size:14.5px;line-height:1.45;text-align:center;margin:6px 0 10px}
#bl208 .b{display:flex;flex-direction:column;gap:7px}#bl208 .b button{min-height:46px;border-radius:11px;border:1px solid rgba(201,162,39,.45);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:700;font-size:15px}
.un208{display:inline-block;margin:4px 0 8px;padding:3px 10px;border-radius:12px;background:rgba(201,162,39,.18);border:1px solid var(--accent,#c9a227);font-size:13px}`;document.head.appendChild(css);
function ov(h){let o=document.getElementById('bl208');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='bl208';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-b8]');if(!b)return;ev.preventDefault();ev.stopPropagation();const c=kartlar()[0];if(!c)return;
 let m=null;try{m=kartSec(c,b.dataset.b8);}catch(e){}kartlar().shift();if(m)S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();},true);
const mesgul=()=>!!(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.son||S.olay161||S.esir207||S.yerOlay||S.kusatma||S.esirSecim);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{
 if(S&&S.ekran==='oyun'&&kartlar().length&&!mesgul()){let c=kartlar()[0],K=kartHTML(c);while(!K&&kartlar().length>1){kartlar().shift();c=kartlar()[0];K=kartHTML(c);}if(!K){kartlar().shift();ov(null);}
  else ov(`<div class="k"><h3>${K.b}</h3><p>${K.m}</p><div class="b">${K.s.map(([t,k])=>`<button data-b8="${k}">${t}</button>`).join('')}</div></div>`);}else ov(null);
 if(UI.sekme==='karakter'&&!S.panel){const u=unvan();const app=document.getElementById('app');if(u&&app&&!app.querySelector('.un208')){const h3=app.querySelector('.win h3');if(h3){const d=document.createElement('div');d.className='un208';d.textContent='🏆 '+u;h3.after(d);}}}
}catch(e){if(window.console)console.error('bl208 ui',e);}return x;};
})();
