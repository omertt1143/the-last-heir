/* ================= ADIM 29: MÜLKLER — ÇİFTLİK, MADEN, LİMAN, HAN, AT ÇİFTLİĞİ ================= */
const LIMANLI=c=>['liman','korfez','haliç'].includes((SEHIR_GORUNUM[c]||{}).tip)||['venedik','izmir','selanik','istanbul','napoli','cenova','marsilya','kefe','trabzon','zara','kandiye'].includes(c);
const TARIM_MAL=['bugday','arpa','uzum','zeytin','ipek','yun'];
const EMLAK_TUR={
 ciftlik:{ad:'Çiftlik',i:'🌾',b:6000,acik:'Köylülerden toprak alırsın. İlkbaharda ekersin, sonbaharda hasat ambarına girer. Kâhya tutarsan ekimi o yapar.',uygun:c=>KOYLER[c].some(([g])=>TARIM_MAL.includes(g)),urunler:c=>[...new Set(KOYLER[c].map(([g])=>g).filter(g=>TARIM_MAL.includes(g)).concat(['bugday']))]},
 maden:{ad:'Maden ocağı',i:'⛏',b:12000,acik:'Ocak her hafta cevher çıkarır; işçi ücreti haftalık ödenir. Zanaatin verimi artırır.',uygun:c=>KOYLER[c].some(([g])=>['demir','tuz','komur'].includes(g))||['sofya','erzurum','viyana','prag','krakow','smolensk'].includes(c),urunler:c=>{const l=KOYLER[c].map(([g])=>g).filter(g=>['demir','tuz','komur'].includes(g));return l.length?[...new Set(l)]:['demir','komur'];}},
 liman:{ad:'İskele ve liman payı',i:'⚓',b:15000,acik:'Limandaki iskeleden haftalık gümrük payı alırsın; iskelen olan limanda gemi alıp deniz ticareti yaparsın.',uygun:c=>LIMANLI(c)},
 han:{ad:'Han',i:'🏚',b:8000,acik:'Han senin olur: yolculardan haftalık gelir; bu şehirde yoldaşlar %30 ucuz tutulur.',uygun:c=>true},
 hara:{ad:'At çiftliği (hara)',i:'🐎',b:10000,acik:'Tay yetiştirirsin; her ay binek atı ve yük beygiri doğar, ambara girer.',uygun:c=>KOYLER[c].some(([g])=>g==='at')||['kir','leh'].includes(SEHIR_KULTUR(c))||['edirne','belgrad','budin','erzurum','bagdat'].includes(c)}};
const emlakBedel=(t,c)=>Math.round(EMLAK_TUR[t].b*(0.7+CITY_EK[c].b*0.15)*(sahipOf(c)==='oyuncu'?0.7:1));
const emlakYukselt=e=>Math.round(EMLAK_TUR[e.tur].b*0.8*e.lvl);
const emlakBurada=(c,t)=>(S.emlak||[]).find(e=>e.sehir===c&&e.tur===t);
function emlakAl(t,c,urun){S.emlak=S.emlak||[];const T=EMLAK_TUR[t],f=emlakBedel(t,c);if(!T||!T.uygun(c)||emlakBurada(c,t)||S.para<f)return null;
 if(t!=='liman'&&t!=='han'&&T.urunler&&!T.urunler(c).includes(urun))urun=T.urunler(c)[0];
 S.para-=f;const e={id:'em'+S.gun+'_'+Math.floor(Math.random()*1e5),tur:t,sehir:c,lvl:1,urun,depo:{},top:0,ekildi:false,kahya:false,bas:S.gun};S.emlak.push(e);
 gunlukYaz(`${CITIES[c].ad}: ${T.ad} satın aldın.`);akisEkle(`🏡 ${S.ad}, ${ekle(CITIES[c].ad,'da')} ${T.ad.toLowerCase()} satın aldı.`,'oyuncu');
 return `${T.ad} artık senin (${f} akçe). ${t==='ciftlik'?(mevsim()==='ilkbahar'?'Tam ekim zamanı!':'İlkbaharda ekmeyi unutma.'):''}`;}
function depoEkle(e,g,n){e.depo[g]=(e.depo[g]||0)+n;}
function emlakGun(){const L=S.emlak||[];if(!L.length)return;const d=(S.gun+75)%365,hafta=S.gun%7===0,ay=S.gun%30===0;let gelir=0,rap=[];
 L.forEach(e=>{const c=e.sehir;if(e.tur==='ciftlik'){
   if(!e.ekildi&&e.kahya&&d>=59&&d<151){const t=Math.round(emlakTohum(e));if(S.para>=t){S.para-=t;e.ekildi=true;rap.push(`${CITIES[c].ad} çiftliğini kâhyan ekti (${t} akçe tohum)`);}}
   if(d===243&&e.ekildi){const n=Math.round(18000*e.lvl*(1+S.beceri.zanaat/2000)/MALLAR[e.urun].b);depoEkle(e,e.urun,n);e.ekildi=false;rap.push(`${CITIES[c].ad} çiftliğinde hasat: ${n} ${MALLAR[e.urun].ad.toLowerCase()} ambara girdi`);toast(`🌾 Hasat: ${n} ${MALLAR[e.urun].ad.toLowerCase()}`);}}
  else if(hafta&&e.tur==='maden'){const n=Math.round((6+e.lvl*5)*10*(1+S.beceri.zanaat/1000)),u=Math.min(Math.max(0,S.para),100*e.lvl);S.para-=u;gelir-=u;depoEkle(e,e.urun,n);}
  else if(hafta&&e.tur==='liman'){const g=Math.round(emlakBedel('liman',c)*0.1*e.lvl*(1+S.beceri.ticaret/1000)*ticSans());S.para+=g;gelir+=g;e.top+=g;}
  else if(hafta&&e.tur==='han'){const g=Math.round(emlakBedel('han',c)*0.1*e.lvl*ticSans());S.para+=g;gelir+=g;e.top+=g;}
  else if(ay&&e.tur==='hara'){depoEkle(e,'binek',e.lvl*5);depoEkle(e,'at',e.lvl*5);rap.push(`${CITIES[c].ad} harasında ${e.lvl*5} tay büyüdü`);}});
 if(hafta&&(gelir||rap.length)){S.raporlar.unshift({gun:S.gun,m:`🏡 Mülkler: ${gelir?isaret(gelir)+' akçe':''}${rap.length?(gelir?' · ':'')+rap.join(' · '):''}`});S.raporlar=S.raporlar.slice(0,14);}
 else if(rap.length){S.raporlar.unshift({gun:S.gun,m:'🏡 '+rap.join(' · ')});S.raporlar=S.raporlar.slice(0,14);}}
const emlakTohum=e=>Math.round(1800*e.lvl/12*10);
function emlakSat(e,g,n){const c=S.sehir;if(e.sehir!==c)return null;n=Math.min(n,e.depo[g]||0);if(n<=0)return null;let top=0;for(let i=0;i<n;i++){top+=satis1(c,g);S.pazar[c][g]=(S.pazar[c][g]||0)+1;}S.para+=top;e.depo[g]-=n;e.top+=top;return `Ambardan ${n} ${MALLAR[g].ad.toLowerCase()} ${top} akçeye satıldı.`;}
function emlakAl2Stok(e,g,n){n=Math.min(n,e.depo[g]||0);if(n<=0||e.sehir!==S.sehir)return null;e.depo[g]-=n;S.stok[g]=(S.stok[g]||0)+n;return `Ambardan ${n} ${MALLAR[g].ad.toLowerCase()} yüklendi.`;}
function emlakSehirHTML(c){const mesgul=!!S.aktif,dis=mesgul?'disabled':'';S.emlak=S.emlak||[];let h='';
 const sahip=S.emlak.filter(e=>e.sehir===c);
 h+=sahip.map(e=>{const T=EMLAK_TUR[e.tur],dep=Object.keys(e.depo).filter(g=>e.depo[g]>0),mv=mevsim();
  let durum='';if(e.tur==='ciftlik')durum=`${ik(e.urun)} ${MALLAR[e.urun].ad} · ${e.ekildi?'🌱 ekili, sonbaharda hasat':mv==='ilkbahar'?'⚠ ekim zamanı!':'boş tarla; ilkbaharda ekilir'}${e.kahya?' · kâhya var':''}`;
  else if(e.tur==='maden')durum=`${ik(e.urun)} haftada ≈${Math.round((6+e.lvl*5)*10*(1+S.beceri.zanaat/1000))} ${MALLAR[e.urun].ad.toLowerCase()} · işçi ücreti haftada ${100*e.lvl}`;
  else if(e.tur==='liman')durum=`haftalık gümrük payı ortalama ≈${Math.round(emlakBedel('liman',c)*0.1*e.lvl*(1+S.beceri.ticaret/1000))} akçe (haftadan haftaya değişir)`;
  else if(e.tur==='han')durum=`haftalık gelir ortalama ≈${Math.round(emlakBedel('han',c)*0.1*e.lvl)} akçe (haftadan haftaya değişir) · yoldaşlar %30 ucuz`;
  else durum=`her ay ${e.lvl*5} binek atı ve ${e.lvl*5} yük beygiri`;
  return `<div class="emlakkart"><div class="ekbas"><b>${T.i} ${T.ad}</b><span class="note">seviye ${e.lvl}/3 · toplam ${isaret(e.top)} akçe</span></div><p class="note">${durum}</p>
  ${dep.length?`<div class="depo">${dep.map(g=>`<span>${ik(g)} ${e.depo[g]} ${MALLAR[g].ad.toLowerCase()} <button class="mini" data-a="emSat" data-id="${e.id}" data-g="${g}" ${dis}>Sat · ${satis1(c,g)*Math.min(e.depo[g],1)}/ad</button><button class="mini" data-a="emYukle" data-id="${e.id}" data-g="${g}" ${dis}>Yükle</button></span>`).join('')}</div>`:''}
  <div class="ebt">${e.tur==='ciftlik'&&!e.ekildi&&mv==='ilkbahar'?`<button class="mini" data-a="emEk" data-id="${e.id}" ${S.para>=emlakTohum(e)&&!mesgul?'':'disabled'}>🌱 Ek · ${emlakTohum(e)} akçe</button>`:''}${e.tur==='ciftlik'&&!e.kahya?`<button class="mini" data-a="emKahya" data-id="${e.id}" ${S.para>=150&&!mesgul?'':'disabled'}>Kâhya tut · 150</button>`:''}${e.tur==='ciftlik'&&!e.ekildi?EMLAK_TUR.ciftlik.urunler(c).filter(g=>g!==e.urun).map(g=>`<button class="mini" data-a="emUrun" data-id="${e.id}" data-g="${g}">${ik(g)} ${MALLAR[g].ad} ek</button>`).join(''):''}${e.lvl<3?`<button class="mini" data-a="emYuk" data-id="${e.id}" ${S.para>=emlakYukselt(e)&&!mesgul?'':'disabled'}>⬆ Geliştir · ${emlakYukselt(e)}</button>`:''}${e.tur==='liman'?`<button class="mini" data-a="gemiAl" ${S.para>=15000&&nam()>=1&&(S.kervanlar||[]).length<kervanMax()&&!mesgul?'':'disabled'}>⛵ Gemi al · 15000</button>`:''}<button class="mini" data-a="emSatis" data-id="${e.id}" ${dis}>Mülkü sat · ${Math.round(emlakBedel(e.tur,c)*0.6*e.lvl)}</button></div></div>`;}).join('');
 const al=Object.keys(EMLAK_TUR).filter(t=>EMLAK_TUR[t].uygun(c)&&!emlakBurada(c,t));
 h+=al.length?`<h5 class="tgrup">Satın alınabilir</h5><div class="chips tilegrid">`+al.map(t=>{const T=EMLAK_TUR[t],f=emlakBedel(t,c);const ur=T.urunler?T.urunler(c):null;
  return `<button class="chip" data-a="emAl" data-k="${t}" data-u="${ur?ur[0]:''}" ${S.para>=f&&!mesgul?'':'disabled'}>${T.i} ${T.ad} · ${fmt(f)}<small>${T.acik}${ur?` Ürün: ${ur.map(g=>MALLAR[g].ad).join(', ')}.`:''}</small></button>`;}).join('')+'</div>':'';
 return `<div class="sec"><h4>🏡 ${CITIES[c].ad} mülklerin</h4><p class="note">Savaşmadan zenginleşmenin yolu: toprak, ocak, liman ve han. Ürünler mülkün ambarına girer; şehirdeyken satar ya da yüklersin. ${MEVSIM_AD[mevsim()]} mevsimindesin.</p></div>${h||'<p class="note">Bu şehirde alınabilecek mülk yok.</p>'}`;}
function emlakListeHTML(){const L=S.emlak||[];if(!L.length)return '';return `<h4>🏡 Mülklerin (${L.length})</h4>${L.map(e=>`<p class="note">${EMLAK_TUR[e.tur].i} ${EMLAK_TUR[e.tur].ad} · ${CITIES[e.sehir].ad} · sv ${e.lvl} · kazanç ${isaret(e.top)}${Object.keys(e.depo).some(g=>e.depo[g]>0)?' · ambarda: '+Object.keys(e.depo).filter(g=>e.depo[g]>0).map(g=>e.depo[g]+' '+MALLAR[g].ad.toLowerCase()).join(', '):''}</p>`).join('')}`;}
function gemiAl(){const c=S.sehir;if(!emlakBurada(c,'liman')||S.para<15000||nam()<1||(S.kervanlar||[]).length>=kervanMax())return null;S.para-=15000;S.kervanlar=S.kervanlar||[];const ad=rnd(kulIsim(c).t);
 const kv={id:'gm'+S.gun+'_'+Math.floor(Math.random()*1e5),ad,ev:c,muh:15,from:c,top:0,sefer:0,bas:S.gun,gemi:true};kervanHedef(kv);S.kervanlar.push(kv);gunlukYaz(`${CITIES[c].ad} iskelesinde bir kalyon aldın; kaptanı ${ad}.`);
 return `${ad} kaptanlığında bir kalyon denize açıldı. Deniz ticareti kervandan kârlıdır ama korsan riski taşır.`;}
