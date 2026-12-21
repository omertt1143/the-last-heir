/* ================= GÖREVLER ================= */
function komsular(c){return ROADS.filter(r=>r.includes(c)).map(r=>r[0]===c?r[1]:r[0]);}
function isUret(c){const l=[];const id=()=>'g'+S.gun+'_'+Math.floor(Math.random()*1e6);
 /* 1) mal getir: bu şehirde pahalı olan bir mal */
 const pah=Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel&&MALLAR[g].kat!=='hayvan'&&MALLAR[g].b<=60).sort((a,b)=>fiyat(c,b)/MALLAR[b].b-fiyat(c,a)/MALLAR[a].b);
 if(pah.length){const g=pah[Math.floor(Math.random()*3)];const n=MALLAR[g].b>=30?3:MALLAR[g].b>=12?6:10;
  l.push({id:id(),tur:'mal',veren:rnd(kulIsim(c).t),sehir:c,g,n,odul:Math.round(n*MALLAR[g].b*1.7),itibar:15,sure:20,metin:`${n} ${MALLAR[g].br} ${MALLAR[g].ad.toLowerCase()} getir; bu şehirde bulunmuyor.`});}
 /* 2) mektup götür */
 const h=rnd(Object.keys(CITIES).filter(x=>x!==c));const gs=gunSayisi(c,h);
 l.push({id:id(),tur:'mektup',veren:rnd(kulIsim(c).t),sehir:c,hedef:h,odul:12+gs*5,itibar:8,sure:gs*2+6,metin:`Mühürlü bir mektubu ${ekle(CITIES[h].ad,'deki')} ortağına götür.`});
 /* 3) yol haydutları (lordun işi) */
 const k=rnd(komsular(c));
 l.push({id:id(),tur:'haydut',veren:CITY_EK[c].unvan+' '+CITY_EK[c].lord,sehir:c,yol:[c,k],sayi:Math.max(15+Math.floor(Math.random()*20),Math.round(orduSay()*0.8)),odul:90+Math.floor(Math.random()*60),itibar:40,sure:25,metin:`${CITIES[c].ad}–${CITIES[k].ad} yolundaki çeteyi dağıt. Yolda karşına çıkacaklar.`});
 if(nam()>=2){const asi=rnd(kulIsim(c).s),gz=Math.max(30,Math.round(orduSay()*0.7));l.push({id:id(),tur:'kale',veren:CITY_EK[c].unvan+' '+CITY_EK[c].lord,sehir:c,kale:ekle(asi,'in')+' kalesi',garnizon:gz,odul:300+gz*4,itibar:120,sure:40,metin:`${asi} kalesine kapanıp vergi vermiyor; kaleyi kuşatıp al. Şehir kapısından kuşatmaya çıkılır.`});}
 return l;}
function isListesi(c){const I=S.isler[c];if(!I||S.gun-I.gun>=7){S.isler[c]={gun:S.gun,liste:isUret(c)};}return S.isler[c].liste.filter(x=>!S.gorevler.some(g=>g.id===x.id));}
function gorevKabul(id){const c=S.sehir;const g=isListesi(c).find(x=>x.id===id);if(!g||S.gorevler.length>=MAX_GOREV)return null;
 const y=Object.assign({},g,{son:S.gun+g.sure,bas:S.gun});S.gorevler.push(y);S.isler[c].liste=S.isler[c].liste.filter(x=>x.id!==id);
 gunlukYaz('Görev aldın: '+y.metin);return `${y.veren} ile anlaştın: ${y.metin} Ödül ${y.odul} akçe, süre ${y.sure} gün.`;}
function gorevBitir(g,m){if(g.tur==='haydut'&&S.hizmet&&S.hizmet.lord===g.sehir)g.odul=Math.round(g.odul*1.5);S.para+=g.odul;itibarEkle(g.itibar);if(g.tur==='haydut')S.lordIliski[g.sehir]=clamp((S.lordIliski[g.sehir]||0)+8,0,100);
 S.gorevler=S.gorevler.filter(x=>x.id!==g.id);gunlukYaz('Görev tamam: '+g.metin);return m+` ${g.odul} akçe ödül aldın.`;}
function teslimEdilebilir(){const c=S.sehir;return S.gorevler.filter(g=>(g.tur==='mal'&&g.sehir===c&&(S.stok[g.g]||0)>=g.n)||(g.tur==='mektup'&&g.hedef===c));}
function gorevTeslim(id){const g=S.gorevler.find(x=>x.id===id);if(!g)return null;
 if(g.tur==='mal'){if((S.stok[g.g]||0)<g.n)return null;S.stok[g.g]-=g.n;const m=S.maliyet[g.g];if(m&&m.a>0){const o=m.t/m.a;m.a=Math.max(0,m.a-g.n);m.t=Math.max(0,m.t-o*g.n);}kazan('ticaret',10);return gorevBitir(g,`${g.veren} malları saydı, memnun kaldı.`);}
 if(g.tur==='mektup'){kazan('hitabet',5);return gorevBitir(g,'Mektubu ortağa teslim ettin; mührü sağlam.');}
 return null;}
function gorevSure(){S.gorevler.filter(g=>S.gun>g.son).forEach(g=>{itibarEkle(5*(-2));gunlukYaz('Görev süresi doldu: '+g.metin);toast('Görev başarısız: süre doldu');});S.gorevler=S.gorevler.filter(g=>S.gun<=g.son);}
function hayduttanZafer(){S.husumet=clamp((S.husumet||0)+(S.misillemeSavas?-12:4),0,100);S.misillemeSavas=false;S.say=S.say||{};S.say.haydut=(S.say.haydut||0)+1;yoldasXP(8);const a=S.aktif;if(!a)return '';const g=S.gorevler.find(x=>x.tur==='haydut'&&x.yol.includes(a.from)&&x.yol.includes(a.to));return (g?' '+gorevBitir(g,`${g.veren} için yolu temizledin.`):'')+intikamZafer()+kampGanimet();}
function gorevMetni(g){const kalan=g.son-S.gun;let d='';
 if(g.tur==='mal')d=`${ik(g.g)} ${CITIES[g.sehir].ad} hanına ${g.n} ${MALLAR[g.g].ad.toLowerCase()} getir (sende ${S.stok[g.g]||0})`;
 else if(g.tur==='mektup')d=`✉ Mektubu ${CITIES[g.hedef].ad} hanına götür`;
 else if(g.tur==='kale')d=`🏰 ${g.kale} (${CITIES[g.sehir].ad} kapısından kuşatmaya çık)`;
 else d=`⚔ ${CITIES[g.yol[0]].ad}–${CITIES[g.yol[1]].ad} yolundaki çeteyi dağıt`;
 return `${d} · ödül ${g.odul} · <span style="color:${kalan<=3?'var(--red)':'var(--muted)'}">${kalan} gün kaldı</span>`;}

/* ================= ENVANTER, ZIRH, HEDİYE ================= */
function toplaHTML(turler,baslik,not){const c=S.sehir,H=havuz(c),bos=cap()-orduSay(),mesgul=!!S.aktif;
 const l=turler.filter(t=>H[t]>0||t.startsWith('acemi')||t==='sekban').map(t=>{const A=ASKERLER[t],u=birimUcret(t),n=H[t]||0;
  return `<tr><td>${A.ik} ${A.ad}<br><span class="note">${SINIFAD[A.sinif]} · güç ${A.guc} · günde ${A.ucret} akçe${A.ust?' · terfi: '+A.ust.map(u=>ASKERLER[u].ad).join(' / '):''}</span></td><td class="r note">${n} kişi<br>${u} akçe</td><td class="r"><button class="mini" data-a="topla" data-k="${t}" data-n="1" ${n>0&&bos>0&&S.para>=u&&!mesgul?'':'disabled'}>1</button><button class="mini" data-a="topla" data-k="${t}" data-n="5" ${n>0&&bos>0&&S.para>=u&&!mesgul?'':'disabled'}>5</button></td></tr>`;}).join('');
 return `<div class="sec"><h4>${baslik}</h4><p class="note">${not} Ordu sınırında ${bos} yer var.</p><table>${l}</table></div>`;}
function hizmetHTML(gir){const c=S.sehir,E=CITY_EK[c],t=nam(),il=S.lordIliski[c]||0,H=S.hizmet,mesgul=!!S.aktif;
 let h='<div class="sec"><h4>⚜ Lordun hizmeti</h4>';
 if(H&&H.lord!==c)h+=`<p class="note">Şu an ${ekle(CITY_EK[H.lord].lord,'in')} (${CITIES[H.lord].ad}) hizmetindesin: ${HIZMET[H.tur].ad}. Başka bir lorda bağlanmak için önce ondan ayrılmalısın.</p></div>`;
 else if(H){const sonra=H.tur==='parali'?'timar':H.tur==='timar'?'zeamet':null;
  h+=`<p class="note">Durumun: <b>${HIZMET[H.tur].ad}</b>${H.koy?' · '+H.koy+' köyü':''} · ${S.gun-H.bas} gündür hizmettesin.</p><p class="note">${HIZMET[H.tur].not}</p></div><div class="chips">`;
  if(sonra){const N=HIZMET[sonra],ok=t>=N.nam&&il>=N.iliski;h+=`<button class="chip" data-a="hizmet" data-k="${sonra}" ${ok&&gir&&!mesgul?'':'disabled'}>⚜ ${sonra==='timar'?'Sadakat yemini et, tımar iste':'Zeamet iste'}<small>${N.not} Gerekli: nam ${NAM[N.nam].ad} (sende ${NAM[t].ad}), ilişki ${N.iliski} (sende ${il}).</small></button>`;}
  h+=`<button class="chip exit" data-a="hizmetBirak" ${mesgul?'disabled':''}>Hizmetten ayrıl<small>${H.tur==='parali'?'Sözleşme biter, ilişki 5 düşer.':'Yeminini bozarsın: tımar gider, ilişki 25 ve itibar 5 düşer.'}</small></button></div>`;}
 else{const P=HIZMET.parali,T=HIZMET.timar;const pOk=t>=P.nam&&gir,tOk=t>=T.nam&&il>=T.iliski&&gir;
  h+=`<p class="note">Hizmet dereceleri: Kimsesiz → bahşişle görüşme · ${NAM[1].ad} → paralı asker · ${NAM[2].ad} + ilişki 30 → tımarlı sipahi · ${NAM[3].ad} + ilişki 60 → zeamet.</p></div><div class="chips">
  <button class="chip" data-a="hizmet" data-k="parali" ${pOk&&S.para>=PARALI_HARC&&!mesgul?'':'disabled'}>⚔ Paralı asker olarak sancağına katıl · ${PARALI_HARC} akçe harç<small>${P.not}${t<P.nam?' Gerekli nam: '+NAM[1].ad+'.':''}</small></button>
  <button class="chip" data-a="hizmet" data-k="timar" ${tOk&&!mesgul?'':'disabled'}>⚜ Sadakat yemini et, vasalı ol<small>${T.not} Gerekli: nam ${NAM[2].ad} (sende ${NAM[t].ad}), ilişki 30 (sende ${il}).</small></button></div>`;}
 return h;}
function hizmetAl(k){const c=S.sehir,E=CITY_EK[c],N=HIZMET[k];if(nam()<N.nam||(S.lordIliski[c]||0)<N.iliski)return null;
 if(k==='parali'){if(S.para<PARALI_HARC)return null;S.para-=PARALI_HARC;S.hizmet={tur:'parali',lord:c,bas:S.gun};gunlukYaz(`${ekle(E.lord,'in')} sancağına paralı asker olarak katıldın.`);return `Kâtip adını deftere yazdı, ${PARALI_HARC} akçe harcı aldı. Artık ${E.unvan.toLocaleLowerCase('tr')} ${ekle(E.lord,'in')} paralı askerisin; her gün ücretin ödenecek.`;}
 const koy=S.hizmet&&S.hizmet.koy?S.hizmet.koy:rnd(KOYLER[c])[1];S.hizmet={tur:k,lord:c,bas:S.hizmet&&S.hizmet.lord===c?S.hizmet.bas:S.gun,koy};itibarEkle(5*((k==='timar'?4:6)));kazan('siyaset',20);
 gunlukYaz(`${ekle(E.lord,'ye')} sadakat yemini ettin: ${N.ad}, ${koy} köyü.`);
 return k==='timar'?`Divanda diz çöküp sadakat yemini ettin. ${E.unvan} ${E.lord} sana ${koy} köyünün tımarını bağışladı. Artık bir sipahisin: haftada ${N.gelir} akçe gelir, ordu sınırın +${N.capEk}.`:`${E.lord} sadakatini ödüllendirdi: tımarın zeamete çevrildi. Haftada ${N.gelir} akçe gelir, ordu sınırın +${N.capEk}.`;}
function hizmetBirak(){const H=S.hizmet;if(!H)return null;const E=CITY_EK[H.lord];if(H.tur==='parali'){S.lordIliski[H.lord]=clamp((S.lordIliski[H.lord]||0)-5,0,100);}else{S.lordIliski[H.lord]=clamp((S.lordIliski[H.lord]||0)-25,0,100);itibarEkle(5*(-5));}
 S.hizmet=null;gunlukYaz(`${ekle(E.lord,'in')} hizmetinden ayrıldın.`);return `${ekle(E.lord,'in')} hizmetinden ayrıldın.`;}
function askerUcret(){return birimUcret('azap')*5;}
function askerUcretEski(){const vas=S.hizmet&&S.hizmet.tur!=='parali'&&S.hizmet.lord===S.sehir;return Math.round(5*ASKER_PESIN*(S.askerCarpan||1)*(1-(S.lordIliski[S.sehir]||0)/250)*(vas?0.7:1));}
function hediyeHTML(){const c=S.sehir,l=Object.keys(MALLAR).filter(g=>MALLAR[g].kat==='hediye'&&(S.stok[g]||0)>0);
 const yakin=S.hediyeGun[c]!=null&&S.gun-S.hediyeGun[c]<7;
 if(!l.length)return `<div class="sec"><p class="note">🎁 Hediye verecek bir şeyin yok. Pazarın Hediyelik bölümünden ham ipek, kumaş, gümüş kolye ya da mücevher alabilirsin.</p></div>`;
 return l.map(g=>{const d=satis1(c,g),art=hediyeEtki(c,g);return `<button class="chip" data-a="hediye" data-g="${g}" ${S.aktif?'disabled':''}>🎁 ${MALLAR[g].ad} hediye et · değeri ${d} akçe<small>İlişki +${art}${yakin?' (bu hafta zaten hediye aldı, etkisi yarım)':''}${d>=100?', itibar +1':''}. Sende ${S.stok[g]}.</small></button>`;}).join('');}
function hediyeEtki(c,g){let n=Math.max(1,Math.round(satis1(c,g)/15));if(S.hediyeGun[c]!=null&&S.gun-S.hediyeGun[c]<7)n=Math.max(1,Math.round(n/2));return n;}
function erzakAl(gun){const p=partiSayi();if(!p)return null;const hedefB=gun?Math.max(0,Math.ceil(p*gun/ADAM_GUN_CUVAL)-yemekToplam()):Math.ceil(p*10/ADAM_GUN_CUVAL);let alinan=0,top=0;const c=S.sehir;const say={};
 for(let i=0;i<hedefB;i++){const g=YEMEKLER.filter(x=>S.pazar[c][x]>=1).sort((x,y)=>alis1(c,x)-alis1(c,y))[0];if(!g)break;const f=alis1(c,g);if(S.para<f)break;S.para-=f;S.pazar[c][g]-=1;S.stok[g]=(S.stok[g]||0)+1;maliyetEkle(g,1,f);say[g]=(say[g]||0)+1;alinan++;top+=f;}
 if(!alinan)return 'Erzak alamadın: para ya da pazarda yemek yok.';
 return `Erzak aldın: ${Object.entries(say).map(([g,n])=>n+' '+MALLAR[g].ad.toLowerCase()).join(', ')} · ${top} akçe. Erzakın artık ${erzakGun()} gün.`;}

/* ================= ARENA VE YOLDAŞLAR ================= */
function arenaHTML(){const mesgul=!!S.aktif;arenaAdla();
 return `<div class="sec"><h4>🏟 Arena</h4><p class="note">Rakibin hamlesini oku, doğru karşılığı zamanında seç. Giriş 5 akçe. Gücün dövüş, zırh, silah, taktik ve binicilikten gelir.</p><div class="chips">`+
 ARENA.map((r,i)=>`<button class="chip" data-a="arenaGir" data-i="${i}" ${S.itibar>=r.itibar&&S.para>=5&&!mesgul?'':'disabled'}>${['🥊','🤺','👑'][i]||'⚔'} ${r.ad} · ödül ${r.odul} akçe<small>itibar ${fmt(r.itibar)} gerek · ${vurusGerek([0,2,4][i])} darbe · süre ${[4,3.2,2.5][i]} sn</small></button>`).join('')+
 `<button class="chip" data-a="egitim" data-k="dovus" data-n="5" ${mesgul?'disabled':''}>📚 Dövüş dersi · ${egitimUcret('dovus',5)} akçe<small>Arena hocasından 5 puan.</small></button></div><div class="log">${S.arenaLog.slice(0,3).map(x=>`<p>${esc(x)}</p>`).join('')}</div></div>`;}
function arenaDovus(i,tarz){const r=ARENA[i];
 if(S.itibar<r.itibar)return 'Bu rakip seninle dövüşmez: itibar '+r.itibar+' gerekir.';
 if(S.para<5)return 'Giriş ücretine paran yetmiyor.';
 S.para-=5;const g=oyuncuGuc(tarz);let m;
 if(g>=r.guc){S.para+=r.odul;itibarEkle(r.nm);kazan('dovus',16);m=`${r.ad} ile dövüştün ve yendin (güç ${g} / ${r.guc}). ${r.odul} akçe ödül aldın.`;}
 else{kazan('dovus',8);m=`${r.ad} seni yere serdi (güç ${g} / ${r.guc}). Ders aldın, ama giriş ücreti gitti.`;}
 S.arenaLog.unshift(m);S.arenaLog=S.arenaLog.slice(0,6);return m;}
/* ================= DÜNYA HARİTASI ================= */
function encHTML(){const e=S.enc;let ops;
 if(e.tip==='haydut'){const need=40+e.sayi*2,dov=e.sayi*3,har=Math.max(10,Math.round(S.para*0.1));
  ops=[['konus',`🗣 Konuşarak çöz`,`Savaş tek çözüm değil: ruh hâlini oku, doğru sözü seç. Hitabetin ${S.beceri.hitabet}${S.beceri.hitabet<80?' (80 olunca ruh hâlini görürsün)':''}.`],
   ...(S.asker.sayi?[['savas',`⛺ Çadırı kur, savaş düzenine geç`,`Ordun ${Math.floor(S.asker.sayi)} kişi, karşında ${e.sayi} haydut. Araziyi gör, düzen seç, emir ver.`]]:[]),['reis',`🗡 Reisini teke tek dövüşe çağır`,`Süreli düello: ${vurusGerek(Math.floor(e.sayi/12))} darbe gerek. Kazanırsan çete dağılır; kaybedersen soyulursun.`],
   ['ode',`💰 Harçlık ver · ${har} akçe`,'Kayıp az, yol açılır.']];
  if(e.intikam)ops=ops.filter(o=>o[0]!=='konus'&&o[0]!=='ode').concat([['kac','🏃 Şimdilik geri çekil','Hazır değilsen yoluna dön; çete bu yolda kalmaya devam eder.']]);}
 else ops=e.secenek;
 return `<div class="win"><h3>❖ Yolda bir olay</h3><div class="loc">📍 ${CITIES[S.aktif.from].ad} – ${CITIES[S.aktif.to].ad} yolu</div>${scene(e.tip==='haydut'?'savas':'koy')}<div class="tx"><p>${esc(e.metin)}</p></div>
 <div class="chips">${ops.map(([k,m,n])=>`<button class="chip" data-a="encSec" data-k="${k}">${m}<small>${n}</small></button>`).join('')}</div></div>`;}

/* ================= SEKMELER ================= */
function cubuklar(){return SKILLS.map(s=>{const v=S.beceri[s.k]||0;return `<div class="sk"><span>${s.ad}</span><span class="bar"><i style="width:${v/10}%"></i></span><b>${v}</b></div>`}).join('');}
function karakterHTML(){const t=nam(),sonra=NAM[t+1];
 return `<div class="win"><h3>❖ Karakter</h3><div class="sec"><h4>${esc(S.ad)} · ${yas()} yaşında</h4>
 <p class="note">${S.civ.ad} · ${CITIES[S.dogum].ad} doğumlu · ${tarih()}, ${S.gun}. gün</p>
 <div class="sk"><span>İtibar</span><span class="bar"><i style="width:${sonra?Math.min(100,(S.itibar-NAM[t].i)/(sonra.i-NAM[t].i)*100):100}%"></i></span><b>${fmt(S.itibar)}</b></div>
 <p class="note">Nam: <b>${NAM[t].ad}</b> (ordu sınırı ${cap()})${sonra?` · ${sonra.ad} için itibar ${fmt(sonra.i)} (${fmt(sonra.i-S.itibar)} kaldı)`:''}<br>Nam yükseldikçe her zaferden gelen itibar azalır; küçük çeteleri büyük orduyla ezmek de az ün getirir.</p>
 <h4>Beceriler (0-1000)</h4>${cubuklar()}<p class="note">Yaptıkça gelişir; ilk puanlar hızlı gelir, sonra yavaşlar. Parayla ders: tüccar (ticaret), demirci (zanaat), arena (dövüş), lord (taktik).</p>
${donanimHTML()}${devletHTML()}${emlakListeHTML()}${yoldasPanelHTML()}${aileEkHTML()}
 ${aileHTML()}
 <h4>⚜ Hizmet</h4><p class="note">${S.hizmet?`${HIZMET[S.hizmet.tur].ad} · ${CITY_EK[S.hizmet.lord].unvan} ${CITY_EK[S.hizmet.lord].lord} (${CITIES[S.hizmet.lord].ad})${S.hizmet.koy?' · tımar: '+S.hizmet.koy:''}`:'Kimsenin hizmetinde değilsin.'}</p>
 <h4>🏗 Mülkler</h4><p class="note">${S.atolyeler.length?S.atolyeler.map(a=>ATOLYE_TUR[a.tur].ad+' ('+CITIES[a.sehir].ad+')').join(' · '):'Yok'}</p></div></div>`;}
function orduHTML(){const e=erzakGun();
 return `<div class="win"><h3>❖ Ordu</h3>${scene('cadir')}<div class="sec"><h4>🛡 Askerler: ${Math.floor(S.asker.sayi)} / ${cap()} · güç ≈${Math.round(orduGucHam())}</h4>
 ${S.asker.sayi?`<table><tr><th>Birlik</th><th class="r">Sayı</th><th class="r">Tecrübe</th></tr>${Object.keys(ASKERLER).filter(t=>S.ordu[t]).map(t=>{const A=ASKERLER[t];return `<tr><td>${A.ik} ${A.ad}<br><span class="note">${SINIFAD[A.sinif]} · güç ${A.guc} · günde ${A.ucret}</span>${(A.ust||[]).length?`<div class="terfiler">${A.ust.map(u=>{const U=ASKERLER[u],tn=terfiSayi(t,u);return `<button class="mini" data-a="terfi" data-k="${t}" data-u="${u}" ${tn&&!S.aktif?'':'disabled'}>→ ${U.ik} ${U.ad}<br><small>${U.egitim} akçe, ${terfiXP(u)} tecrübe${U.at?', binek atı':''}</small></button>`;}).join('')}</div>`:''}</td><td class="r">${S.ordu[t]}</td><td class="r note">${S.tecrube[t]||0}</td></tr>`;}).join('')}</table>
 <p class="note">Oran: ${Object.entries(orduOran()).map(([k,v])=>SINIFAD[k]+' %'+Math.round(v*100)).join(' · ')}. Savaşta süvari kanat saldırısını, okçular ok yağmurunu, piyade merkezi güçlendirir. Kazanılan savaşlar tecrübe verir. Asker ağacı: 🧑 acemi oğlan → 🛡 kalkanlı azap / 🏹 okçu / 🐎 akıncı → ⚔ yeniçeri / 🎯 kemankeş / 🏇 sipahi.</p>`:'<p class="note">Ordun yok. Lordun salonunda köylerden asker, handa paralı sekban toplayabilirsin.</p>'}
 <div class="sk"><span>Moral</span><span class="bar"><i style="width:${Math.round(S.asker.moral)}%"></i></span><b>${Math.round(S.asker.moral)}</b></div>
 <p class="note">Erzak: ${e===null?'ordu yok':e+' gün (envanterdeki yemek; 1 birim 20 adam-gün; ${yemekCesit()} çeşit, moral tavanı ${yemekCesit()>=3?85:yemekCesit()===2?75:70})'} · Günlük gider: ${fmt(gunlukGider())} akçe (geçim ${GECIM} + asker ${fmt(orduUcret())} + yoldaş ${fmt(S.yoldas.reduce((a,y)=>a+y.ucret,0))})</p>
 <p class="note">Ücret ödenmezse ya da erzak biterse moral düşer; moral 25'in altına inince askerler kaçar. Nam ${NAM[2].ad} ve 25+ askerle küçük çeteler yaklaşmaz; yalnız ordunu göze alan büyük çeteler saldırır.</p>
 <h4>🤝 Yoldaşlar</h4><p class="note">${S.yoldas.length?S.yoldas.map(y=>`${y.ad} (${SKAD(y.uzm)}, günde ${y.ucret} akçe)`).join(' · '):'Yok. Handa yoldaş arayanlar var.'}</p></div></div>`;}
function defterHTML(){const g=UI.defterMal;
 const sat=Object.keys(S.fiyatDefteri).map(c=>({c,f:S.fiyatDefteri[c].f[g],gun:S.fiyatDefteri[c].gun})).sort((a,b)=>b.f-a.f);
 return `<div class="win"><h3>❖ Defter</h3><div class="sec"><button class="chip" data-a="sekme" data-v="ansik">📖 Bilgi ve rehber</button>${rehberHTML()}${ticaretDefterHTML()}${kilitListeHTML()}${zaferYollariHTML()}<p class="note" style="border-left:3px solid var(--accent);padding-left:8px">${intikamMetni()}</p><h4>📜 Görevler (${S.gorevler.length}/${MAX_GOREV})</h4>${S.gorevler.map(g=>`<p class="note">${gorevMetni(g)}<br><span class="muted">Veren: ${esc(g.veren)}, ${CITIES[g.sehir].ad}</span></p>`).join('')||'<p class="note">Görevin yok. Hanlarda hancıya iş soran olur.</p>'}<h4>📈 Fiyat defteri</h4><p class="note">Gördüğün pazarlarda bu malın son satış fiyatı. Fiyatlar her gün değişir; eski bilgiye güvenme.</p>
 <div class="seg wrap">${Object.keys(MALLAR).map(k=>`<button class="${k===g?'on':''}" data-a="defterMal" data-g="${k}">${MALLAR[k].ad}</button>`).join('')}</div>
 ${sat.length?`<table><tr><th>Şehir</th><th class="r">Satış</th><th class="r">Ne zaman</th></tr>${sat.map(x=>`<tr><td>${CITIES[x.c].ad}</td><td class="r">${x.f}</td><td class="r">${S.gun-x.gun===0?'bugün':(S.gun-x.gun)+' gün önce'}</td></tr>`).join('')}</table>`:'<p class="note">Henüz hiçbir pazara bakmadın.</p>'}
 <h4>🗣 Dedikodular</h4>${S.dedikodu.map(d=>`<p class="note">${d.gun}. gün, ${CITIES[d.kaynak].ad}: ${esc(d.mesaj)} <span class="tag ${d.durum==='doğru'?'bol':d.durum==='yalan'?'kit':''}">${d.durum==='?'?'doğrulanmadı':d.durum}</span></p>`).join('')||'<p class="note">Yok. Tüccarlarla sohbet et.</p>'}
 <p class="note">Bir dedikodu, o şehrin pazarına bakınca doğrulanır ya da yalanlanır.</p>
 <h4>🏗 Atölye raporları</h4>${S.raporlar.map(r=>`<p class="note">${r.gun}. gün · ${esc(r.m)}</p>`).join('')||'<p class="note">Yok.</p>'}
 <h4>📜 Olay günlüğü</h4>${S.gunluk.slice(0,15).map(r=>`<p class="note">${r.gun}. gün · ${esc(r.m)}</p>`).join('')||'<p class="note">Yok.</p>'}</div></div>`;}
function ansikHTML(){
 const sh=Object.keys(CITIES).map(c=>{const E=CITY_EK[c];const su=(SEHIR_URETIM[c]||[]).map(([g])=>MALLAR[g].ad).join(', ');
  return `<details><summary>${CITIES[c].ad}</summary><p class="note">${SEHIR_GORUNUM[c].yer}. ${E.not}<br>Efendisi: ${E.unvan} ${E.lord} · Büyüklük: ${'★'.repeat(E.b)}${'☆'.repeat(3-E.b)}<br>Köyler: ${KOYLER[c].map(([g,k])=>k+' ('+MALLAR[g].ad+')').join(', ')}${su?'<br>Şehir zanaatı: '+su:''}</p></details>`;}).join('');
 const ml=Object.keys(MALLAR).map(g=>{const yer=Object.keys(CITIES).filter(c=>uretimi(c,g)>0).map(c=>CITIES[c].ad);return `<tr><td>${MALLAR[g].ad} <span class="note">(${MALLAR[g].br})</span></td><td class="r">${MALLAR[g].b}</td><td class="note">${yer.join(', ')||'atölyelerde'}</td></tr>`;}).join('');
 return `<div class="win"><h3>❖ Ansiklopedi</h3><div class="sec">
 <h4>Ekonomi nasıl işler?</h4><p class="note">Ölçü: vasıfsız bir işçinin günlüğü ≈ 4 akçe; senin geçimin günde ${GECIM} akçe. Her şehrin pazarında her malın bir stoğu vardır. Köyler her gün mal üretir, şehir halkı her gün tüketir; kervanlar fazlası olan şehirden eksik olana taşır. Fiyat stoğa göre oluşur: mal kıtsa taban fiyatın 2 katına çıkar, bolsa yarısına iner. Sen aldıkça stok azalır ve fiyat yükselir; sattıkça düşer. Köy yağmalanırsa üretim durur ve fiyat fırlar; bereketli hasatta düşer; sefer hazırlığı ya da düğün talebi artırır. Bunları tüccarların dedikodusundan öğrenirsin.</p>
 <p class="note">Atölye her hafta ${ATOLYE_GIRDI*ATOLYE_OLCEK} birim hammaddeyi pazardan alır, ${ATOLYE_CIKTI*ATOLYE_OLCEK} birim mamul satar, ustalara ${ATOLYE_UCRET*ATOLYE_OLCEK} akçe öder. Hammaddesi çevre köylerde üretilen şehirde kâr eder.</p>
 <h4>Şehirler</h4>${sh}
 <h4>Mallar</h4><table><tr><th>Mal</th><th class="r">Taban</th><th>Üretildiği yer</th></tr>${ml}</table>
 <h4>Zırhlar</h4><table><tr><th>Zırh</th><th class="r">Koruma</th><th class="r">Taban</th></tr>${Object.values(ZIRHLAR).map(z=>`<tr><td>${z.ad} <span class="note">(${SLOTAD[z.slot].toLowerCase()}${z.buyuk?', büyük şehir':''})</span></td><td class="r">${z.z}</td><td class="r">${z.b}</td></tr>`).join('')}</table><p class="note">Her koruma puanı kişisel güce 4 ekler; kuşandığın kılıcın kalitesi de eklenir.</p>
 ${tarihHTML()}
 <h4>Asker türleri</h4>${Object.keys(ASKER_KUL).map(kl=>`<details><summary>${KUL_AD[kl]} askerleri</summary><p class="note">${Object.entries(ASKER_KUL[kl]).map(([t,a])=>a+' (güç '+ASKERLER[tk(t,kl)].guc+')').join(' · ')}</p></details>`).join('')}<table style="display:none"><tr><th>Birlik</th><th class="r">Güç</th><th class="r">Ücret</th><th>Nereden</th></tr>${Object.keys(ASKERLER).map(t=>{const A=ASKERLER[t];const from=A.pesin?(t==='sekban'?'han':t==='akinci'?'Rumeli köyleri':'köyler'):'terfi ('+Object.keys(ASKERLER).find(k=>(ASKERLER[k].ust||[]).includes(t)).replace(/^./,x=>x)+')';return `<tr><td>${A.ik} ${A.ad}</td><td class="r">${A.guc}</td><td class="r">${A.ucret}</td><td class="note">${A.pesin?from+', '+A.pesin+' akçe':'terfiyle, '+A.egitim+' akçe'+(A.at?' + at':'')}</td></tr>`;}).join('')}</table>
 <h4>Lord hizmeti</h4><table><tr><th>Derece</th><th>Şart</th><th>Getirisi</th></tr><tr><td>Görüşme</td><td class="note">Kimsesiz: ${BAHSIS} akçe bahşiş</td><td class="note">o gün huzura çıkarsın</td></tr>${Object.values(HIZMET).map(h=>`<tr><td>${h.ad}</td><td class="note">nam ${NAM[h.nam].ad}${h.iliski?', ilişki '+h.iliski:''}</td><td class="note">${h.gelir?h.gelir+' akçe/hafta, ordu +'+h.capEk:'günlük ücret'}</td></tr>`).join('')}</table>
 <h4>Nam kademeleri</h4><table><tr><th>Kademe</th><th class="r">İtibar</th><th class="r">Ordu sınırı</th></tr>${NAM.map(n=>`<tr><td>${n.ad}</td><td class="r">${n.i}</td><td class="r">${n.cap}</td></tr>`).join('')}</table>
 <h4>Medeniyetler</h4>${CIVS.map(c=>`<p class="note"><b>${c.ad}</b> · ${c.bolge}. ${CIV_EK[c.k].ozet}${CIV_EK[c.k].acik?'':' (bölgesi sonraki adımda açılacak)'}</p>`).join('')}
 </div></div>`;}

/* ================= UZUN İŞLER VE SÜRE ÇUBUĞU ================= */
function isBaslat(o){S.aktif=Object.assign({p:0,gecen:0,durdu:false,prev:snap()},o);S.son=null;kaydet();render();zamanla();}
function zamanla(){clearInterval(TICK);if(!S||!S.aktif||S.aktif.durdu)return;TICK=setInterval(adim,100);}
function bitir(){const a=S.aktif;S.aktif=null;let m='';
 if(a.tur==='yol'){S.say=S.say||{};S.say.yol=(S.say.yol||0)+1;if(a.yer&&YER[a.yer]){const gg=gunNokta(YER[a.yer],CITIES[a.to]);for(let i=0;i<gg;i++)gunIsle();}if(UI.harOto){UI.harZoom=1;UI.harOto=false;}S.sehir=a.to;S.mod='sehir';S.panel=null;S.hedef=null;S.mekan='Şehir kapısı';const bx=kazan('binicilik',Math.ceil(a.gun/2)*3);
  m=a.yer&&YER[a.yer]?`${YER[a.yer].ad} ardında kaldı; ${ekle(CITIES[a.to].ad,'ye')} döndün.`:`${ekle(CITIES[a.to].ad,'ye')} vardın. ${a.gun} gün yol gittin.`;gunlukYaz(m);}
 else if(a.tur==='kilic'){const t=a.silah||'kilic',w={t,q:silahKalite(t,a.maden),m:a.maden||undefined};S.yeniSilah=w;kazan('zanaat',20+Math.round(SILAHLAR[t].zor/20));m=`${SILAHLAR[t].gun} gün örsün başındaydın. ${silahAd(w)} hazır. Bu şehirde ≈${silahFiyat(S.sehir,w)} akçe eder.`;}
 else if(a.tur==='calis'){const u=gundelik();S.para+=u;kazan('zanaat',5);m=`Bir gün boyunca bir ustanın yanında ter döktün ve ${u} akçe kazandın.`;}
 else if(a.tur==='oku'){m=kitapBitir(a.kitap);}
 else if(a.tur==='dinlen'){enerjiYenile(75);S.can=Math.min(100,(S.can??100)+25);m=`Handa bir gün dinlendin. Çarşıdaki fiyatlar biraz değişti.`;{const rm=uykuSonu('Han odasında');if(rm)m=rm;}if(S.asker.sayi)S.asker.moral=clamp(S.asker.moral+2,0,100);}
 S.son={metin:m,chg:fark(a.prev)};kaydet();render();
}
/* handa ya da evde uyuyup uyanınca: rüya ve rüya hikâyesinin adımı burada ilerler */
function uykuSonu(yer){S.say=S.say||{};S.say.dinlen=(S.say.dinlen||0)+1;S.dn149=S.say.dinlen;S.uyku149Gun=S.gun;let m='';
 if(!S.ruyaGoruldu&&(S.itibar||0)>=60){S.ruyaGoruldu=true;S.ruya={asama:0};m=yer+' gözlerin kapandı; derin, tuhaf bir uykuya daldın…';}
 else{if(!S.hikayeKart)try{hikayeKontrol();}catch(e){if(window.console)console.error('uykuSonu',e);}
  if(!S.hikayeKart&&S.ruyaGoruldu&&Math.random()<0.04&&(S.gun-(S.ruyaGun||-99))>=30){S.ruyaGun=S.gun;S.ruya={tip:rastgeleRuya()};m='Gece yine bir rüya gördün…';}}
 return m;}
function karsilasma(){
 S.misillemeSavas=false;
 if(!(S.aktif&&S.aktif.deniz)&&(S.husumet||0)>=8&&Math.random()<Math.min(0.4,S.husumet/220)){const ord=orduSay(),ad=rnd(haydutAdlar());S.misillemeSavas=true;S.enc={tip:'haydut',ad:ad+' ve dostları',sayi:Math.max(8,Math.round(ord*0.7)+Math.round(S.husumet/4)),metin:`Öldürdüğün adamların dostları yolunu kesti: "Kanları yerde kalmayacak!" ${ad} intikam için pusu kurmuş.`};return true;}
 const gq=S.gorevler.find(x=>x.tur==='haydut'&&x.yol.includes(S.aktif.from)&&x.yol.includes(S.aktif.to));const dnz=!!(S.aktif&&S.aktif.deniz);
 if(dnz&&!intikamYolda()&&!gq){if(Math.random()<0.15){const ord=orduSay();S.enc={tip:'haydut',ad:rnd(['Cezayirli korsan reisi','Maltız korsan','Uskok korsan reisi','Kara Hasan Reis']),sayi:Math.max(10,Math.round(ord*0.6)+8),metin:'Ufukta kara yelkenler! Korsan kadırgası gemine yanaşıyor; kancalar atıldı, güvertede kılıçlar çekildi.'};return true;}return false;}
 if(intikamYolda()){const ord=orduSay();S.enc={tip:'haydut',ad:CETE.reis,sayi:Math.max(25,Math.round(ord*0.9)+10),intikam:true,metin:`${dnz?'Bir kadırga gemine yanaşıp kanca attı. ':''}Kollarında kızıl akrep dövmeleri... ${CETE.ad} çetesi! Önlerinde, ailenin katili ${CETE.reis} sırıtıyor: "Bir yetim daha mı? Ananın yanına sen de gidersin."`};izKazan();return true;}
 if(gq){const ad=rnd(haydutAdlar());S.enc={tip:'haydut',ad,sayi:gq.sayi,metin:`Aradığın çete bu! ${ad} ve ${gq.sayi} adamı ${dnz?'kadırgalarıyla gemine yanaştı':'yolu kesmiş'}.`};izKazan();return true;}
 const korkutur=nam()>=2&&S.asker.sayi>=25;const ord=orduSay();
 const olas=(korkutur?0.14:(S.yoldas.some(y=>y.uzm==='izsurme')?0.13:0.2))+(yolHaydutlu(S.aktif.from,S.aktif.to)?0.1:0);
 if(Math.random()>=olas)return false;
 if(Math.random()<(korkutur?0.5:0.6)){const ad=rnd(haydutAdlar()),sayi=Math.max([4,6,8,10,12,14][nam()]+Math.floor(Math.random()*[9,14,22,24,26,28][nam()]),Math.round(ord*(korkutur?0.8+Math.random()*0.5:0.4+Math.random()*0.6)));
  S.enc={tip:'haydut',ad,sayi,metin:`${ad} ve ${sayi} adamı yolu kesmiş. "Harçlık bırakın, yoksa kanınız dökülür!"`};}
 else{const v=rnd(['kervan','yarali','koylu']);
  if(v==='kervan')S.enc={tip:'olay',v,metin:'Yol üstünde bir kervanın arabası çamura saplanmış; tüccarlar yardım istiyor.',secenek:[['yardim','🤝 Yardım et · 1 gün','İtibar ve hitabet; bir gün kaybedersin.'],['sohbet','🗣 Tüccarlarla sohbet et','Başka şehirlerden haber alırsın.'],['gec','➡ Yoluna devam et','Hiçbir şey değişmez.']]};
  else if(v==='yarali')S.enc={tip:'olay',v,metin:'Yol kenarında yaralı bir sipahi oturuyor; atı kaçmış, birliğinden ayrı düşmüş.',secenek:[['sar','🩹 Yarasını sar, yanına al','Ordu sınırın elveriyorsa sana katılır.'],['gec','➡ Yoluna devam et','Hiçbir şey değişmez.']]};
  else S.enc={tip:'olay',v,metin:'Bir köylü yol kenarında elindeki çuvalları ucuza satmak istiyor: "Hasat bol geldi, pazara yetiştiremem."',secenek:[['al','🌾 3 çuval buğday al · 9 akçe','Erzak için işe yarar.'],['gec','➡ Yoluna devam et','Hiçbir şey değişmez.']]};}
 izKazan();return true;
}
function izKazan(){kazan('izsurme',6);}

/* ================= YOL OLAYI SEÇİMLERİ ================= */
function encSec(k){const e=S.enc;let m;
 if(e.tip==='haydut'){
  if(k==='konus'){S.enc=null;iknaBaslat({ad:e.ad,sayi:e.sayi,enc:e});return null;}
  if(k==='konus_eski'){const need=40+e.sayi*2;if(S.beceri.hitabet>=need){itibarEkle(5*(1));kazan('hitabet',10);m=`Sözlerin ${ekTR(e.ad,'yi')} yumuşattı; yol açıldı.`;}else{const k2=Math.min(S.para,5);S.para-=k2;kazan('hitabet',4);m=`Konuşma tutmadı. Seni itip kakıp ${k2} akçeni aldılar.`;}}
  else if(k==='savas'){S.enc=null;savasBaslat({ad:e.ad,sayi:e.sayi});return null;}
  else if(k==='reis'){S.enc=null;duelloBaslat({tip:'reis',ad:e.ad,sayi:e.sayi,hasar:16+Math.round(e.sayi/3),sure:3.5,ek:Math.floor(e.sayi/12)});return null;}
  else if(k==='tek'){if(kisiselGuc()>=e.sayi*3){kazan('dovus',14);itibarEkle(Math.max(1,Math.round(e.sayi*0.6/namBolen())));m=`Kılıcını çektin; ilk ikisi düşünce ötekiler dağıldı.`+hayduttanZafer();}else{const k2=Math.max(5,Math.round(S.para*0.15));S.para=Math.max(0,S.para-k2);kazan('dovus',6);m=`Tek başına baş edemedin. Dövülüp soyuldun: ${k2} akçe gitti.`;}}
  else if(k==='kac'){gunIsle();m=`${CETE.reis} arkandan kahkaha attı. Daha güçlü dönmeye yemin ederek yoluna devam ettin.`;}
  else{const h=Math.min(S.para,Math.max(5,Math.min(60,Math.round(S.para*0.08))));S.para=Math.max(0,S.para-h);m=`${h} akçe harçlık verdin; haydutlar yol verdi.`;}
 }else{
  if(k==='yardim'){gunIsle();itibarEkle(5*(2));kazan('hitabet',5);m='Bütün gün çamurla uğraştın; tüccarlar adını aklına yazdı.';}
  else if(k==='sohbet'){kazan('hitabet',4);m='Tüccarlar anlattı: '+dedikoduUret();}
  else if(k==='sar'){if(S.asker.sayi<cap()){askerEkle('sipahi',1);m='Yarasını sardın. "Sana borçluyum" dedi ve yanına katıldı.';}else{itibarEkle(5*(1));m='Yarasını sardın; ordun dolu olduğu için yoluna gitti, ama seni unutmayacak.';}}
  else if(k==='al'){if(S.para>=9){S.para-=9;S.stok.bugday=(S.stok.bugday||0)+3;maliyetEkle('bugday',3,9);m='3 çuval buğdayı 9 akçeye aldın.';}else m='Paran yetmedi.';}
  else m='Yoluna devam ettin.';
 }
 S.enc=null;if(S.aktif){S.aktif.durdu=false;}return m;
}

/* ================= ÇADIRDAN MUHAREBE ================= */
function savasBitir(s){const sv=S.savas;sv.bitti=true;sv.sonuc=s;
 if(s==='zafer'){const gm=hayduttanZafer();if(gm)sv.kayit.push(gm.trim());const esir=Math.floor(sv.ilk*0.2);sv.esir=esir;sv.ganimet=sv.ilk*3;S.para+=sv.ganimet;sv.itibar=Math.max(2,Math.round(sv.ilk*0.6*clamp(sv.ilk/Math.max(1,sv.biz||1),0.2,1.5)/namBolen()));itibarEkle(sv.itibar);kazan('taktik',3);S.asker.moral=clamp(S.asker.moral+5,0,100);for(const t in S.ordu)S.tecrube[t]=(S.tecrube[t]||0)+Math.round(S.ordu[t]*Math.min(6,2+sv.ilk/10));sv.kayit.push('Askerlerin tecrübe kazandı; Ordu sekmesinden terfi ettirebilirsin.');if(esir)S.esirSecim={esir,kaynak:sv.dusman.ad};gunlukYaz(`${sv.dusman.ad} çetesini yendin.`);}
 else if(s==='bozgun'){const k=askerKayipSv(Math.round(S.asker.sayi*0.35));const p=Math.round(S.para*0.1);S.para-=p;itibarEkle(-4);sv.kayit.push(`Ordun bozguna uğradı: ${k} asker kaçtı, ${p} akçe yağmalandı.`);gunlukYaz(sv.kus?'Yardım ordusu karşısında bozguna uğradın.':'Haydutlar karşısında bozguna uğradın.');}
 else if(s==='yenilgi'){itibarEkle(-8);const k=Math.round(S.para*0.2);S.para-=k;sv.kayit.push(`Ordun dağıldı; ${k} akçe yağmalandı.`);S.ordu={};orduSay();gunlukYaz(sv.kus?'Yardım ordusuna yenildin; kuşatma bozuldu.':'Haydutlara yenildin.');}
}
function esirHTML(){const es=S.esirSecim;
 return `<div class="win"><h3>❖ Esirler</h3><div class="tx"><p>${es.esir} esir aldın (${esc(es.kaynak)} çetesinden). Ne yapacaksın?</p></div><div class="chips">
 <button class="chip" data-a="esir" data-k="fidye">💰 Fidye için sat · ${es.esir*8} akçe</button>
 <button class="chip" data-a="esir" data-k="isci">🪵 Kerestede çalıştır · +${es.esir} kereste</button>
 <button class="chip" data-a="esir" data-k="serbest">🕊 Serbest bırak · itibar +3</button>
 <button class="chip" data-a="esir" data-k="idam">☠ İdam et · moral +5, korku +12, lord ilişkisi −5</button></div></div>`;}
function esirSec(k){const n=S.esirSecim.esir;let m;
 if(k==='fidye'){S.para+=n*8;m=`${n} esiri fidye karşılığı sattın.`;}
 else if(k==='isci'){S.stok.kereste=(S.stok.kereste||0)+n;m=`${n} esiri kerestede çalıştırdın.`;}
 else if(k==='serbest'){itibarEkle(5*(3));m='Esirleri serbest bıraktın. Halk seni konuşuyor.';}
 else{korkuEkle(12);S.husumet=clamp((S.husumet||0)+10,0,100);S.lordIliski[S.sehir]=clamp((S.lordIliski[S.sehir]||0)-5,0,100);S.asker.moral=clamp(S.asker.moral+5,0,100);m='Esirler idam edildi. Askerlerin sana daha çok çekiniyor; ama halk ve lordlar zalimliğini konuşuyor (korku +12, ilişki −5; esirlerin dostları intikam peşinde).';}
 S.esirSecim=null;S.savas=null;if(S.aktif)S.aktif.durdu=false;return m;}

/* ================= TİCARET ================= */
function maliyetEkle(g,n,t){const m=S.maliyet[g]||{a:0,t:0};m.a+=n;m.t+=t;S.maliyet[g]=m;}
function al(g,n){const c=S.sehir;let top=0,k=0;
 for(let i=0;i<n;i++){const f=alis1(c,g);if(S.para<f||S.pazar[c][g]<1)break;S.para-=f;S.pazar[c][g]-=1;top+=f;k++;}
 if(!k)return 'Alamadın: paran ya da pazardaki mal yetmedi.';
 const ind=Math.round(top*topAl(top));S.para+=ind;top-=ind;S.stok[g]=(S.stok[g]||0)+k;maliyetEkle(g,k,top);S.alisYer=S.alisYer||{};S.alisYer[g]={c,gun:S.gun,f:Math.round(top/k)};return `${k} ${MALLAR[g].br} ${MALLAR[g].ad.toLowerCase()} aldın, tanesi ort. ${Math.round(top/k)}, toplam ${top} akçe${ind>0?` (toptan indirimi −${ind})`:''}. Fiyat şimdi ${alis1(c,g)}.`;}
function sat(g,n){S.say=S.say||{};S.say.sat=(S.say.sat||0)+1;const c=S.sehir;let top=0,k=0,kar=0;const m=S.maliyet[g];
 for(let i=0;i<n;i++){if(!(S.stok[g]>0))break;const f=satis1(c,g);S.stok[g]--;S.pazar[c][g]+=1;top+=f;k++;
  if(m&&m.a>0){const ort=m.t/m.a;kar+=f-ort;m.a--;m.t-=ort;}}
 if(!k)return null;const prim=Math.round(top*topSat(top));top+=prim;kar+=prim;S.para+=top;S.toptanPrim=prim;
 if(kar>0)kazan('ticaret',Math.min(30,Math.round(kar/3)+1));
 if(kar>=50){ITIBAR_SERBEST=true;itibarEkle(Math.min(12,Math.round(kar/60)));ITIBAR_SERBEST=false;}
 const ay=S.alisYer&&S.alisYer[g],ort0=m&&k?Math.round((top-kar)/k):null;
 if(m){S.ticaret=S.ticaret||{kar:0,kayit:[]};S.ticaret.kar+=Math.round(kar);S.ticaret.kayit.unshift({gun:S.gun,g,n:k,a:ort0,s:Math.round(top/k),kar:Math.round(kar),c,n0:ay?ay.c:null});S.ticaret.kayit=S.ticaret.kayit.slice(0,40);}
 return `${k} ${MALLAR[g].br} ${MALLAR[g].ad.toLowerCase()} sattın, ${top} akçe aldın${prim>0?` (toptan primi +${prim})`:''}.${m?` ${ay&&ay.c!==c?ekle(CITIES[ay.c].ad,'da'):'Tanesini'} ${ort0} akçeye almıştın, burada ${Math.round(top/k)} akçeye sattın: ${kar>=0?'kâr':'zarar'} ${isaret(Math.round(kar))} akçe.`:''}`;}
function kilicSat(i){const w=S.kiliclar[i];if(!w)return null;const f=silahFiyat(S.sehir,w);S.kiliclar.splice(i,1);S.para+=f;S.pazar[S.sehir].kilic+=1;kazan('ticaret',4);return `${silahAd(w)} ${f} akçeye satıldı.`;}

/* ================= DÜELLO (eski oyunun süreli dövüşü: rakibin hamlesini oku, doğru karşılığı ver) ================= */
const HAMLE=[{k:'sol',m:'soldan savuruyor',d:'sol'},{k:'sag',m:'sağdan savuruyor',d:'sag'},{k:'ust',m:'kılıcını tepeden indiriyor',d:'egil'},{k:'acik',m:'nefeslenip açık veriyor',d:'saldir'}];
const CEVAP=[['sol','⬅ Soldan geleni karşıla'],['sag','Sağdan geleni karşıla ➡'],['egil','⬇ Eğil'],['saldir','⚔ Saldır']];
let DUEL_T=null;
function vurusGerek(ek){return clamp(Math.round(10-S.beceri.dovus/150-silahQ()/25),5,10)+ek;}
/* ================= ARAZİ VE DÜZEN ================= */
const ARAZI={ova:{ad:'Açık ova',ik:'🌾',not:'Süvari için ideal: kanat saldırısı +%25.'},tepe:{ad:'Tepelik',ik:'⛰',not:'Okçular yukarıdan ok yağdırır: okçu emri +%30.'},orman:{ad:'Ormanlık',ik:'🌲',not:'Süvari zorlanır (−%30); ilk turda pusu kurulabilir.'},gecit:{ad:'Dar geçit',ik:'🏞',not:'Piyade duvarı geçilmez: merkez +%25, kayıpların az.'}};
const DUZEN={hilal:{ad:'Hilal düzeni',not:'Kanatlar önde: kanat saldırısı +%20.'},kalkan:{ad:'Kalkan duvarı',not:'Piyade önde: kayıpların %25 az, saldırın %10 zayıf.'},yay:{ad:'Okçular yüksekte',not:'Okçu emri +%25.'}};

/* ================= KUŞATMA ================= */
const ASILER=['Asi sipahi Deli Hüsrev','Asi sipahi Kara Davud','Asi zaim Yahya Bey','Asi sipahi Murad Bey','Asi subaşı Kasım'];
function kusatmaBas(id){const g=S.gorevler.find(x=>x.id===id);if(!g)return null;S.kusatma={id,ad:g.kale,garnizon:g.garnizon,ilk:g.garnizon,sur:100,moral:80,gun:0,kayit:[],sizdi:false,rusvet:false};S.panel=null;return `${g.kale} önlerine vardın; çadırları kurdun. Surlar yüksek, kapılar kapalı.`;}
function kusGun(n){for(let i=0;i<n;i++){gunIsle();S.kusatma.gun++;}}
function kusHucum(){const K=S.kusatma;const o=orduOran();let r=0;
 for(;r<3&&K.garnizon>0&&orduSay()>0;r++){const biz=orduGucHam()*(S.asker.moral/100)*(1+S.beceri.taktik/1000)*(0.8+0.4*o.piyade);const onlar=K.garnizon*(1+K.sur/100)*(K.moral/100+0.5);
  const ok=Math.round(biz*0.3),bk=askerKayipSv(Math.round(onlar*0.25));K.garnizon=Math.max(0,K.garnizon-ok);K.kayit.unshift(`Hücum ${r+1}: surlarda ${ok} savunan düştü, sen ${bk} asker kaybettin.`);}
 kazan('taktik',3);S.asker.moral=clamp(S.asker.moral-4,0,100);
 if(K.garnizon<=0)return kusZafer();
 if(orduSay()<=0){K.kayit.unshift('Ordun surların dibinde eridi.');return kusBitir(false);}
 K.moral=clamp(K.moral-5,10,100);return 'Hücum püskürtüldü; savunanlar da yoruldu. Yeniden dene ya da surları zayıflat.';}
function kusZafer(){const K=S.kusatma,g=S.gorevler.find(x=>x.id===K.id);const gan=K.ilk*5;S.para+=gan;let m=`${K.ad} düştü! ${gan} akçe ganimet.`;if(K.sehir){m+=' '+fethet(K.sehir);S.sehir=K.sehir;}if(g){S.lordIliski[g.sehir]=clamp((S.lordIliski[g.sehir]||0)+15,0,100);m+=' '+gorevBitir(g,`${g.veren} zaferini kutladı.`);}
 for(const t in S.ordu)S.tecrube[t]=(S.tecrube[t]||0)+S.ordu[t]*6;gunlukYaz(`${K.ad} kuşatmayla alındı.`);return kusBitir(true,m);}
function kusBitir(z,m){const K=S.kusatma;K.bitti=true;K.zafer=z;K.sonMetin=m||(z?'Kale alındı.':'Kuşatma başarısız oldu.');if(!z)itibarEkle(-8);return K.sonMetin;}
function kusEylem(k){const K=S.kusatma;
 if(k==='hucum')return kusHucum();
 if(k==='koc'){if((S.stok.kereste||0)<6||(S.stok.demir||0)<2)return 'Koçbaşı için 6 kereste ve 2 demir gerek.';S.stok.kereste-=6;S.stok.demir-=2;kusGun(2);K.sur=Math.max(0,K.sur-40);kazan('zanaat',8);kazan('muhendis',6);return 'İki gün çalıştın; demir başlıklı koçbaşı kapıyı dövüyor. Surlar %40 zayıfladı.';}
 if(k==='mancinik'){if(muhEf()<100)return 'Mancınık kurmak için mühendislik 100 ya da bir mühendis yoldaş gerek.';if((S.stok.kereste||0)<12||(S.stok.demir||0)<4)return 'Mancınık için 12 kereste ve 4 demir gerek.';const gn=Math.max(2,4-Math.floor(muhEf()/200)),az=Math.min(90,70+Math.floor(muhEf()/25));S.stok.kereste-=12;S.stok.demir-=4;kusGun(gn);K.sur=Math.max(0,K.sur-az);kazan('zanaat',8);kazan('muhendis',14);return `${gn} günde mancınığı kurdun; taşlar surları dövüyor. Surlar %${az} zayıfladı.`;}
 if(k==='top'){if(muhEf()<300)return 'Top dökmek için mühendislik 300 ya da usta (seviye 8+) bir mühendis yoldaş gerek.';if((S.stok.demir||0)<10||(S.stok.komur||0)<4)return 'Top için 10 demir ve 4 kömür gerek.';S.stok.demir-=10;S.stok.komur-=4;kusGun(Math.max(3,6-Math.floor(muhEf()/250)));K.sur=0;K.moral=clamp(K.moral-15,10,100);kazan('zanaat',10);kazan('muhendis',20);return 'Altı günde bir balyemez döktün. Gürleyen gülleler surda gedik açtı!';}
 if(k==='abluka'){if((erzakGun()||0)<10)return 'Abluka için en az 10 günlük erzak gerek.';kusGun(10);const k2=Math.round(K.garnizon*0.3);K.garnizon-=k2;K.moral=clamp(K.moral-25,10,100);return `On gün kaleyi kuşattın; yollar kapalı. Açlık ve hastalık ${k2} savunanı götürdü, moralleri çöküyor.`;}
 if(k==='siz'){if(K.sizdi)return null;K.sizdi=true;const ok=S.beceri.izsurme>=200||S.yoldas.some(y=>y.uzm==='izsurme');kusGun(1);if(ok){K.sur=0;K.moral=clamp(K.moral-20,10,100);kazan('izsurme',15);return 'Gece bir su yolundan içeri sızdınız; kapıyı içeriden açtınız! Surlar artık engel değil.';}const kb=askerKayip(Math.round(orduSay()*0.15));return `Sızma fark edildi; ${kb} asker oklara hedef oldu. (İz sürme 200 ya da iz sürücü yoldaş gerek.)`;}
 if(k==='rusvet'){if(K.rusvet)return null;K.rusvet=true;const u=K.garnizon*12;if(S.para<u)return `Rüşvet için ${u} akçe gerek.`;if(S.beceri.hitabet>=120){S.para-=u;K.sur=0;K.garnizon=Math.round(K.garnizon*0.5);kazan('hitabet',12);return `Kapı nöbetçilerinin ağası ${u} akçeye kapıyı açmaya razı oldu; savunanların yarısı da kaçtı.`;}S.para-=Math.round(u/2);return 'Aracı paranın yarısını alıp ortadan kayboldu. (Hitabet 120 gerek.)';}
 if(k==='teslim'){if(K.garnizon<orduSay()/3||K.moral<30){K.garnizon=0;return kusZafer();}K.moral=clamp(K.moral+5,10,100);return 'Elçin geri döndü: "Kale düşmez!" diye haykırdılar.';}
 if(k==='kaldir'){const sh=K.sehir;S.kusatma=null;return sh?'Kuşatmayı kaldırdın; ordun surlardan çekildi.':'Kuşatmayı kaldırıp şehre döndün. Görev hâlâ elinde.';}
 return null;}
function kusatmaHTML(){const K=S.kusatma;
 if(K.bitti)return `<div class="win"><h3>❖ ${K.zafer?'Kale düştü!':'Kuşatma başarısız'}</h3>${scene('savas')}<div class="tx"><p>${esc(K.sonMetin)}</p><div class="log">${K.kayit.slice(0,5).map(x=>`<p>${esc(x)}</p>`).join('')}</div></div><div class="chips"><button class="go" data-a="kusKapat">Devam et</button></div></div>`;
 const e=erzakGun();const sizOk=S.beceri.izsurme>=200||S.yoldas.some(y=>y.uzm==='izsurme');
 const op=[['hucum','🪜 Merdivenlerle hücum et',`Surlar ne kadar sağlamsa savunanlar o kadar güçlü (şu an ×${(1+K.sur/100).toFixed(1)}). Piyade surda daha iyi dövüşür.`],
  ['koc','🪵 Koçbaşı yap · 2 gün',`6 kereste, 2 demir. Surlar −%40. Sende ${S.stok.kereste||0} kereste, ${S.stok.demir||0} demir.`],
  ['mancinik','🏗 Mancınık kur · 4 gün',`12 kereste, 4 demir. Mühendislik 100 ya da mühendis yoldaş gerek (şu an ${muhEf()}). Mühendislik arttıkça daha hızlı ve güçlü.`],
  ['top','💣 Balyemez top dök · 6 gün',`10 demir, 4 kömür. Mühendislik 300 gerek (şu an ${muhEf()}). Surlar yerle bir.`],
  ['abluka','⛺ Abluka · 10 gün',`10 günlük erzak gerek (sende ${e||0}). Savunanların %30'u açlıktan düşer, moralleri çöker.`],
  ['siz','🌙 Gece gizlice sız',K.sizdi?'Bir kez denendi.':`İz sürme 200 ya da iz sürücü yoldaş gerek (${sizOk?'var':'yok'}). Başarırsan kapıyı içeriden açarsın.`],
  ['rusvet','💰 Nöbetçilere rüşvet ver',K.rusvet?'Bir kez denendi.':`${K.garnizon*12} akçe, hitabet 120.`],
  ['teslim','🏳 Teslim ol çağrısı yap','Savunan senin ordunun üçte birinden azsa ya da morali 30\'un altındaysa teslim olur.'],
  ['kaldir','↩ Kuşatmayı kaldır','Şehre dönersin; görev sürer.']];
 return `<div class="win"><h3>❖ Kuşatma · ${esc(K.ad)}</h3>${scene('savas')}<div class="sec">
 <div class="sk"><span>Surlar</span><span class="bar"><i style="width:${K.sur}%;background:var(--muted)"></i></span><b>${K.sur}</b></div>
 <div class="sk"><span>Savunan</span><span class="bar"><i style="width:${K.garnizon/K.ilk*100}%;background:var(--red)"></i></span><b>${K.garnizon}</b></div>
 <div class="sk"><span>Moralleri</span><span class="bar"><i style="width:${K.moral}%"></i></span><b>${K.moral}</b></div>
 <p class="note">Senin ordun ${orduSay()} kişi (güç ≈${Math.round(orduGucHam())}), moral ${Math.round(S.asker.moral)}, erzak ${e||0} gün · kuşatmanın ${K.gun}. günü.</p></div>
 ${sonHTML()}<div class="chips">${op.map(([k,a,n])=>`<button class="chip ${k==='kaldir'?'exit':''}" data-a="kus" data-k="${k}" ${(k==='siz'&&K.sizdi)||(k==='rusvet'&&K.rusvet)?'disabled':''}>${a}<small>${n}</small></button>`).join('')}</div>
 <div class="tx"><div class="log">${K.kayit.slice(0,4).map(x=>`<p>${esc(x)}</p>`).join('')}</div></div></div>`;}

/* ================= GÖNÜL, EVLİLİK, ÇOCUK ================= */
const ADLAR={k:{ven:['Lucia','Caterina','Isabella','Bianca','Giulia'],alm:['Anna','Margarethe','Barbara','Ursula','Katharina'],mos:['Anastasia','Yelena','Mariya','Olga','Irina'],saf:['Pari','Şirin','Leyla','Mahin','Zeyneb'],kir:['Canike','Aybike','Gülsüm','Nazlı','Ayşe'],osm:['Ayşe','Fatma','Hatice','Emine','Gülbahar','Rabia','Zeynep','Saliha','Esma','Hümaşah','Şahhuban','Nilüfer'],selanik:['Eleni','Maria','Sofia'],belgrad:['Milica','Jelena','Ana']},e:{ven:['Marco','Andrea','Pietro','Giovanni','Luca'],alm:['Hans','Konrad','Matthias','Georg','Wolfgang'],mos:['Ivan','Fyodor','Dmitri','Vasili','Andrey'],saf:['Abbas','Rıza','Hüseyin','Bahram','Kasım'],kir:['Mengli','Temir','Arslan','Bahadır','Canbek'],osm:['Ahmed','Mehmed','Yusuf','Ali','Hasan','Osman','Murad','İbrahim','Mustafa','Ömer'],selanik:['Yorgo','Nikola'],belgrad:['Milan','Stefan']}};
Object.assign(ADLAR.k,{ita:['Vittoria','Giovanna','Lucrezia','Francesca','Isabella','Laura'],fra:['Marguerite','Diane','Jeanne','Louise','Anne','Claude'],leh:['Barbara','Zofia','Halszka','Anna','Katarzyna','Jadwiga'],kahire:['Fatıma','Zeynep','Hadice','Nefise'],sam:['Leyla','Nur','Hadice','Esma'],bagdat:['Leyla','Zübeyde','Rabia','Şems'],kefe:['Nazlı','Canike','Gülsüm'],sofya:['Elena','Ayşe','Raina']});
Object.assign(ADLAR.e,{ita:['Lorenzo','Giuliano','Benvenuto','Alessandro','Matteo','Niccolò'],fra:['Henri','François','Jacques','Antoine','Gaspard','Louis'],leh:['Jan','Stanisław','Mikołaj','Piotr','Krzysztof','Zygmunt'],kahire:['Ahmed','Hasan','Süleyman','Halil'],sam:['Yusuf','Halil','İbrahim','Salih'],bagdat:['Abbas','Cafer','Kasım','Ali'],kefe:['Kaya','Temir','Arslan'],sofya:['Hristo','Ahmed','Dimitar']});
const KISILIK={sakin:{ad:'Sakin',konu:'aile'},nese:{ad:'Neşeli',konu:'saka'},gurur:{ad:'Gururlu',konu:'cesaret'},bilge:{ad:'Bilgili',konu:'ilim'}};
const KONU={aile:{m:'Ailesini ve memleketini sor',ok:'Gözleri parladı; uzun uzun annesini, köyünü anlattı.'},saka:{m:'Hafif bir şaka yap',ok:'Kahkahası avluda yankılandı.'},cesaret:{m:'Yollardaki maceralarını anlat',ok:'Nefesini tutup dinledi; "Gerçekten mi?" dedi.',sart:()=>S.itibar>=100,sartN:'itibar 100'},ilim:{m:'Okuduğun bir beyti söyle',ok:'Beyti tekrarladı, sonra kendisi bir beyitle karşılık verdi.',sart:()=>S.beceri.bilgi>=25,sartN:'bilgi 25'}};
const MEHIR={lord:1500,tuccar:300,han:100,dul:150};
function adSec(c,cins){const L=ADLAR[cins];return rnd(L[c]||L.osm);}
function kisilerKur(){S.kisiler=S.kisiler||[];const ben=S.cins==='kadin'?'e':'k';let n=S.kisiler.length+1000*(S.kisiler.length?1:0);
 for(const c in CITIES){if(S.kisiler.some(x=>x.sehir===c))continue;const E=CITY_EK[c];const kul=SEHIR_KULTUR(c);const ek=ben==='k'?'kızı':'oğlu';
  S.kisiler.push({id:'k'+(n++),ad:adSec(kul,ben),cins:ben,kul,sehir:c,yer:'lord',tur:'lord',kim:`${ekle(E.lord,'in')} ${ek}`,yas:16+Math.floor(Math.random()*7),kis:rnd(Object.keys(KISILIK)),hediye:rnd(['kolye','mucevher','kumas']),gonul:0,tanis:false,son:-1,konus:0});
  const t=rnd(['han','tuccar','dul']);const [,hc]=HANLAR[c];const v=rnd(kulIsim(c).t);
  S.kisiler.push({id:'k'+(n++),ad:adSec(kul==='osm'?c:kul,ben),cins:ben,kul,sehir:c,yer:t==='tuccar'?'tuccar':'han',tur:t,kim:t==='han'?`Hancı ${ekle(hc,'in')} ${ek}`:t==='tuccar'?`${ekle(v,'in')} ${ek}`:(ben==='k'?'Genç bir dul':'Genç bir dul erkek'),yas:t==='dul'?24+Math.floor(Math.random()*6):16+Math.floor(Math.random()*7),kis:rnd(Object.keys(KISILIK)),hediye:rnd(['kolye','kumas','ipek']),gonul:0,tanis:false,son:-1,konus:0});}}
function buradakiler(yer){return (S.kisiler||[]).filter(k=>k.sehir===S.sehir&&k.yer===yer&&!k.evli);}
function kisilerHTML(yer){const l=buradakiler(yer);if(!l.length)return '';
 return `<div class="sec"><h4>💬 Burada tanışabileceğin biri</h4></div><div class="chips">${l.map(k=>{const bug=k.son===S.gun;const izin=k.tur!=='lord'||nam()>=1||S.kabulIzin[S.sehir]===S.gun;
  return `<button class="chip" data-a="sohbetAc" data-id="${k.id}" ${bug||!izin||S.aktif?'disabled':''}>💬 ${k.tanis?esc(k.ad):'Bir '+(k.cins==='k'?'genç kız':'genç adam')} · ${esc(k.kim)}<small>${!izin?'Lordun ailesiyle görüşmek için nam Tanınan ya da bahşiş gerek.':bug?'Bugün zaten konuştunuz.':k.tanis?`Gönül ${k.gonul}/100${k.konus>=2||S.beceri.hitabet>=100?' · '+KISILIK[k.kis].ad:''}`:'Henüz tanışmadınız.'}</small></button>`;}).join('')}</div>`;}
function sohbetAc(id){const k=S.kisiler.find(x=>x.id===id);if(!k||k.son===S.gun)return null;const konular=Object.keys(KONU).sort(()=>Math.random()-0.5).slice(0,3);if(!konular.includes(KISILIK[k.kis].konu)&&Math.random()<0.6)konular[0]=KISILIK[k.kis].konu;S.sohbet={id,konular,sonuc:null};return undefined;}
function sohbetSec(sec){const sh=S.sohbet,k=S.kisiler.find(x=>x.id===sh.id);let d=0,m;const p=snap();
 if(sec==='tanis'){d=6+Math.round(S.beceri.hitabet/40);k.tanis=true;m=`"Adım ${k.ad}," dedi utangaç bir gülümsemeyle.`;}
 else if(sec==='hediye'){const g=k.hediye;const l=Object.keys(MALLAR).filter(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);const ver=l.includes(g)?g:l[0];if(!ver)return;S.stok[ver]--;d=ver===g?22:8;m=ver===g?`${MALLAR[ver].ad} görünce yüzü aydınlandı: "Tam da istediğim!"`:`${MALLAR[ver].ad} için kibarca teşekkür etti.`;}
 else if(sec==='teklif'){return evlilikTeklif(k);}
 else if(sec==='turnuva'&&typeof trnKonus==='function'){const r=trnKonus(k);d=r.d;m=r.m;}/* 161: turnuva konusu hiç bağlanmamıştı (çöküyordu) */
 else if(!KONU[sec]){return;}
 else{const K=KONU[sec];if(K.sart&&!K.sart()){d=-4;m=`Konuyu açtın ama sözlerin inandırıcı gelmedi (${K.sartN} gerek).`;}else if(KISILIK[k.kis].konu===sec){d=15;m=K.ok;}else{d=Math.random()<0.5?3:-2;m=d>0?'Nazikçe dinledi.':'Pek ilgisini çekmedi; gözleri başka yerdeydi.';}}
 d+=Math.round(S.beceri.hitabet/100)+Math.round(kiyHit()/4);k.gonul=clamp(k.gonul+d,0,100);k.son=S.gun;k.konus++;kazan('hitabet',4);
 sh.sonuc={m,d};S.son={metin:m,chg:fark(p).concat([[`💗 Gönül ${isaret(d)} (${k.gonul}/100)`,d>0]])};}
function evlilikTeklif(k){const E=CITY_EK[k.sehir];const meh=MEHIR[k.tur];const p=snap();let m;
 if(S.es){m='Zaten evlisin.';}
 else if(k.gonul<70){m='Henüz gönlü yeterince yakın değil (gönül 70 gerek).';}
 else if(k.tur==='lord'&&(nam()<2||(S.lordIliski[k.sehir]||0)<40)){m=`${E.lord} kızını/oğlunu ancak Saygın namlı ve güvendiği birine verir (nam Saygın, ilişki 40 gerek).`;}
 else if(k.tur==='tuccar'&&nam()<1){m='Ailesi namı olmayan birine söz vermez (nam Tanınan gerek).';}
 else if(S.para<meh){m=`${S.cins==='kadin'?'Düğün ve çeyiz':'Mehir ve düğün'} için ${meh} akçe gerek.`;}
 else{S.para-=meh;k.evli=true;S.es=k.id;S.esGun=S.gun;let bon='';
  if(k.tur==='lord'){S.lordIliski[k.sehir]=clamp((S.lordIliski[k.sehir]||0)+25,0,100);itibarEkle(Math.round(150/namBolen()));bon=`${E.lord} artık akraban: ilişki +25.`;}
  else if(k.tur==='tuccar')bon='Eşinin ailesi tüccar: al/sat farkın %2 daralır.';
  else if(k.tur==='han')bon=`${CITIES[k.sehir].ad} hanında konaklamak artık bedava.`;
  else{S.para+=200;bon='Eşin önceki evliliğinden 200 akçe getirdi.';}
  const ipek=S.donanim.kiyafet==='ipek';if(ipek)itibarEkle(Math.round(80/namBolen()));
  m=`Düğün davulları çaldı! ${k.ad} ile evlendin. ${bon}${ipek?' İpek düğün kıyafetin sayesinde itibarın da arttı.':''}`;gunlukYaz(`${k.ad} ile evlendin (${CITIES[k.sehir].ad}).`);S.dugun={es:k.id,ipek,m};S.sohbet=null;return;}
 S.sohbet.sonuc={m,d:0};S.son={metin:m,chg:fark(p)};}
function sohbetHTML(){const sh=S.sohbet,k=S.kisiler.find(x=>x.id===sh.id);const sahne=k.yer==='lord'?'divan':k.yer==='han'?'meyhane':'liman';
 const acilis={lord:`${k.tanis?k.ad:'Lordun '+(k.cins==='k'?'kızı':'oğlu')} bahçede, ${k.cins==='k'?'nedimeleri':'muhafızları'} arasında. Seni görünce merakla bakıyor.`,han:`${k.tanis?k.ad:'Hancının '+(k.cins==='k'?'kızı':'oğlu')} ocağın başında testileri dolduruyor; göz göze geliyorsunuz.`,tuccar:`${k.tanis?k.ad:'Tüccarın '+(k.cins==='k'?'kızı':'oğlu')} babasının dükkânında kumaş topları arasında.`,dul:`${k.tanis?k.ad:'Genç dul'} kapının önünde, yolu izliyor.`}[k.tur]||'';
 let ops='';
 if(sh.sonuc)ops=`<button class="go" data-a="sohbetKapat">Ayrıl</button>`;
 else if(!k.tanis)ops=`<button class="chip" data-a="sohbetSec" data-k="tanis">🙏 Saygıyla selam ver, kendini tanıt<small>Her zaman güvenli bir başlangıç.</small></button>`;
 else{ops=sh.konular.map(c=>`<button class="chip" data-a="sohbetSec" data-k="${c}">💬 ${KONU[c].m}${KONU[c].sart?`<small>Gerekli: ${KONU[c].sartN}</small>`:''}</button>`).join('');
  const hl=Object.keys(MALLAR).filter(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);if(hl.length)ops+=`<button class="chip" data-a="sohbetSec" data-k="hediye">🎁 Hediye ver<small>${hl.includes(k.hediye)?MALLAR[k.hediye].ad+' (sende var)':MALLAR[hl[0]].ad}. Sevdiği şeyi verirsen çok daha etkili.</small></button>`;
  ops+=trnKonuHTML(k);if(k.gonul>=70&&!S.es)ops+=`<button class="chip" data-a="sohbetSec" data-k="teklif">💍 ${S.cins==='kadin'?'Evlilik için aracı gönder':'Evlenme teklif et'}<small>${S.cins==='kadin'?'Düğün ve çeyiz':'Mehir ve düğün'} ${MEHIR[k.tur]} akçe${k.tur==='lord'?' · nam Saygın, lordla ilişki 40':k.tur==='tuccar'?' · nam Tanınan':''}.</small></button>`;}
 const ptip=k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):(k.tur==='lord'?'delikanli':'delikanli');const pr=sh.sonuc?(sh.sonuc.d>=10?'mutlu':sh.sonuc.d<0?'kizgin':'notr'):(k.tanis?'notr':'utangac');
 return `<div class="win"><h3>❖ ${k.tanis?esc(k.ad):'Bir yabancı'} · ${esc(k.kim)}</h3>${diyalogHTML(portre({tip:ptip,yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:pr,konusuyor:!!sh.sonuc,uid:k.konus}),k.tanis?k.ad:'???',k.kim,sh.sonuc?esc(sh.sonuc.m):acilis,'o')}<div class="tx">${k.tanis?`<p class="muted">${k.yas} yaşında · gönül ${k.gonul}/100${k.konus>=2||S.beceri.hitabet>=100?' · '+KISILIK[k.kis].ad+' biri; en çok '+KONU[KISILIK[k.kis].konu].m.toLocaleLowerCase('tr')+' hoşuna gider':' · kişiliğini henüz çözemedin'}.</p>`:''}</div><div class="chips">${ops}</div></div>`;}
function cocukGun(){if(!S.es||S.gun%30!==0)return;const es=S.kisiler.find(x=>x.id===S.es);if(!es)return;const esYas=es.yas+Math.floor((S.gun-S.esGun)/365);
 const sonC=(S.cocuklar||[]).reduce((m,c)=>Math.max(m,c.dogum),S.esGun-300);if((S.cocuklar||[]).length<6&&esYas<40&&S.gun-sonC>=420&&S.evBirlik!=null&&S.gun-S.evBirlik<=30&&Math.random()<0.35){const cins=Math.random()<0.5?'k':'e';const ad=rnd(ADLAR[cins].osm.filter(a=>!(S.cocuklar||[]).some(c=>c.ad===a)));S.cocuklar=(S.cocuklar||[]).concat([{ad,cins,dogum:S.gun}]);gunlukYaz(`${cins==='k'?'Bir kızın':'Bir oğlun'} dünyaya geldi: ${ad}.`);toast(`👶 ${cins==='k'?'Kızın':'Oğlun'} ${ad} doğdu!`);}}
function aileHTML(){const es=S.es?S.kisiler.find(x=>x.id===S.es):null;const c=(S.cocuklar||[]);
 return `<h4>👨‍👩‍👧 Aile</h4><p class="note">${es?`Eşin <b>${esc(es.ad)}</b> (${esc(es.kim)}), ${ekle(CITIES[es.sehir].ad,'da')} yaşıyor.`:'Evli değilsin. Lord salonunda, handa ve tüccarda tanışabileceğin biri olabilir.'}</p>${c.length?`<p class="note">Çocukların: ${c.map(x=>`${x.cins==='k'?'👧':'👦'} ${x.ad} (${Math.floor((S.gun-x.dogum)/365)} yaşında)`).join(' · ')}</p>`:es?'<p class="note">Henüz çocuğunuz yok. Çocuk için evde eşinle vakit geçirmelisin.</p>':''}`;}

/* ================= TARİH (1550-1574, gerçek olaylar) ================= */
const TARIH=[
 {y:1550.6,m:"İstanbul'da Mimar Sinan, Kanuni Sultan Süleyman adına Süleymaniye Camii'nin inşasına başladı.",sok:{c:'istanbul',g:'kereste',gun:40}},
 {y:1553.6,m:"Nahçıvan seferi: padişahın ordusu Anadolu üzerinden doğuya yürüyor; Konya ve Halep'te at ve buğday aranıyor.",sok:{c:'konya',g:'bugday',gun:40},sok2:{c:'halep',g:'at',gun:40}},
 {y:1553.8,m:"Konya Ereğlisi'ndeki ordugâhta Şehzade Mustafa, babası Kanuni Sultan Süleyman'ın emriyle boğduruldu. Askerler arasında derin bir öfke var."},
 {y:1553.9,m:"Sadrazam Rüstem Paşa görevden alındı; mühür Kara Ahmed Paşa'ya verildi."},
 {y:1555.4,m:"Amasya Antlaşması: Osmanlılar ile Safeviler arasında barış imzalandı; doğu sınırı bir süre sakinleşecek."},
 {y:1555.7,m:"Kara Ahmed Paşa idam edildi; Rüstem Paşa yeniden sadrazam oldu."},
 {y:1557.8,m:"Süleymaniye Camii tamamlandı; İstanbul'un yedi tepesinden biri artık Sinan'ın kubbesiyle taçlanıyor."},
 {y:1558.3,m:"Hürrem Sultan vefat etti."},
 {y:1559.4,m:"Konya önlerinde şehzadeler Selim ile Bayezid'in kuvvetleri çarpıştı; Bayezid yenilip İran'a kaçtı.",sok:{c:'konya',g:'kilic',gun:30}},
 {y:1561.5,m:"Sadrazam Rüstem Paşa öldü; yerine Semiz Ali Paşa geçti."},
 {y:1561.7,m:"Şehzade Bayezid, Safeviler tarafından teslim edildikten sonra Kazvin'de idam edildi."},
 {y:1565.4,m:"Sokollu Mehmed Paşa sadrazam oldu."},
 {y:1565.7,m:"Malta kuşatması başarısız oldu; ünlü denizci Turgut Reis kuşatma sırasında öldü."},
 {y:1566.3,m:"Zigetvar seferi: padişah ordusuyla Edirne ve Belgrad üzerinden Macaristan'a yürüyor; silah ve at aranıyor.",sok:{c:'belgrad',g:'kilic',gun:50},sok2:{c:'edirne',g:'at',gun:50}},
 {y:1566.7,m:"Kanuni Sultan Süleyman, Zigetvar kuşatması sırasında otağında vefat etti; II. Selim tahta çıktı."},
 {y:1570.6,m:"Kıbrıs seferi başladı; Lefkoşa alındı. Tersaneler kereste istiyor.",sok:{c:'istanbul',g:'kereste',gun:40},sok2:{c:'izmir',g:'bugday',gun:40}},
 {y:1571.6,m:"Magosa düştü; Kıbrıs'ın fethi tamamlandı."},
 {y:1571.8,m:"İnebahtı'da Osmanlı donanması Kutsal İttifak'a ağır yenildi."},
 {y:1574.7,m:"Tunus Osmanlılarca alındı."},
 {y:1574.95,m:"II. Selim öldü; III. Murad tahta çıktı."}
];
TARIH.push(
 {y:1551.6,m:"Turgut Reis ile Sinan Paşa Trablusgarp'ı şövalyelerden aldı; Akdeniz'de Osmanlı donanması güç kazanıyor.",sok:{c:'izmir',g:'kereste',gun:30}},
 {y:1552.8,m:"Moskova çarı IV. İvan Kazan Hanlığı'nı ele geçirdi; İdil boyu artık Moskova'nın.",sok:{c:'moskova',g:'kilic',gun:40}},
 {y:1553.0,m:"Yaşlı kaptan ve haritacı Pîrî Reis, Kahire'de idam edildi."},
 {y:1556.5,m:"IV. İvan Astrahan'ı da aldı; Hazar ticaret yolu Moskova'nın eline geçti.",sok:{c:'kazvin',g:'kurk',gun:40}},
 {y:1556.6,m:"Şair Fuzûlî Kerbelâ'da vebadan öldü."},
 {y:1559.5,m:"Fransa kralı II. Henri bir mızrak turnuvasında gözünden yaralanıp öldü; kâhin Nostradamus'un bunu önceden söylediği konuşuluyor."},
 {y:1564.1,m:"Michelangelo Roma'da seksen dokuz yaşında öldü; Aziz Petrus kubbesi onsuz tamamlanacak."},
 {y:1566.5,m:"Nostradamus öldü; kehanetleri yüzyıllar boyu tartışılacak."},
 {y:1569.5,m:"Lublin Birliği: Lehistan ile Litvanya tek bir devlet oldu.",sok:{c:'krakow',g:'at',gun:30}},
 {y:1569.7,m:"Sokollu'nun Don-İdil kanalı ve Astrahan seferi başarısız oldu; ordu kışın bozkırdan geri döndü.",sok:{c:'kefe',g:'bugday',gun:40}},
 {y:1571.4,m:"Kırım hanı Devlet Giray Moskova'yı yaktı; kürk ve deri fiyatları fırladı.",sok:{c:'moskova',g:'kereste',gun:60},sok2:{c:'novgorod',g:'bugday',gun:40}},
 {y:1572.6,m:"Paris'te Saint-Barthélemy katliamı: binlerce Protestan öldürüldü."}
);
const SAHSIYET=[
 {ad:'Kanuni Sultan Süleyman',r:'Padişah (1520-1566)',olum:1566.7,not:'Kanunları ve seferleriyle ünlü; Zigetvar kuşatmasında vefat etti.'},
 {ad:'Hürrem Sultan',r:'Padişahın eşi (Haseki)',olum:1558.3,not:'Sarayın en güçlü kadınlarından; 1558\'de öldü.'},
 {ad:'Şehzade Mustafa',r:'Padişahın büyük oğlu',olum:1553.8,not:'Askerin sevdiği şehzade; 1553\'te Ereğli ordugâhında boğduruldu.'},
 {ad:'Şehzade Selim (II. Selim)',r:'Şehzade, 1566\'dan sonra padişah',olum:1574.95,not:'Kardeşi Bayezid\'i 1559\'da Konya önlerinde yendi.'},
 {ad:'Şehzade Bayezid',r:'Şehzade',olum:1561.7,not:'Taht kavgasında İran\'a sığındı; 1561\'de idam edildi.'},
 {ad:'Rüstem Paşa',r:'Sadrazam (1544-1553, 1555-1561)',olum:1561.5,not:'Hazineyi zenginleştiren, Kanuni\'nin damadı.'},
 {ad:'Mimar Sinan',r:'Mimarbaşı',olum:1588.3,not:'Süleymaniye\'yi 1550-1557 arasında yaptı.'},
 {ad:'Ebussuud Efendi',r:'Şeyhülislam (1545-1574)',olum:1574.6,not:'Fetvalarıyla hukuku şekillendiren âlim.'},
 {ad:'Sokollu Mehmed Paşa',r:'Sadrazam (1565\'ten itibaren)',olum:1579.8,not:'Üç padişaha sadrazamlık yapacak devlet adamı.'},
 {ad:'Turgut Reis',r:'Kaptan, Trablusgarp beylerbeyi',olum:1565.5,not:'Akdeniz\'in korkulan denizcisi; Malta\'da öldü.'}
];
const yilNow=()=>S.yil0+S.gun/365;
function tarihGun(){S.tarihDone=S.tarihDone||[];TARIH.forEach((t,i)=>{if(!S.tarihDone.includes(i)&&yilNow()>=t.y){S.tarihDone.push(i);gunlukYaz('📜 '+t.m);akisEkle('📜 '+t.m,'tarih');S.haberler=[{gun:S.gun,m:t.m}].concat(S.haberler||[]).slice(0,10);
  [t.sok,t.sok2].filter(Boolean).forEach(x=>{if(!sokBul(x.c,x.g))S.sok.push({c:x.c,g:x.g,tip:'talep',son:S.gun+x.gun,bas:S.gun,metin:t.m});});
  if(S.ekran==='oyun')toast('📜 '+t.m.split(';')[0].slice(0,80));}});}
function tarihHTML(){const yl=yilNow();
 return akisHTML()+sahislarAnsikHTML()+`<h4>📜 Tarih (yaşadıkların)</h4>${(S.tarihDone||[]).slice().reverse().map(i=>`<p class="note"><b>${Math.floor(TARIH[i].y)}</b> · ${TARIH[i].m}</p>`).join('')||'<p class="note">Henüz büyük bir olay yaşanmadı. Tarih kendi akışında ilerliyor.</p>'}
 <h4>👑 Tarihî şahsiyetler</h4>${diyalogHTML(portre({tip:'padisah',seed:'kanuni-suleyman'}),'Kanuni Sultan Süleyman','Padişah-ı Âlem',yl>=1566.7?'Zigetvar önlerinde vefat etti; tahtta artık II. Selim var.':'Üç kıtaya hükmeden padişah. Divanda konuştuğunda sarayın mermerleri bile susar.','o')}${SAHSIYET.map(p=>`<p class="note"><b>${p.ad}</b> · ${p.r} · ${yl>=p.olum?'<span style="color:var(--red)">vefat etti</span>':'<span style="color:var(--green)">hayatta</span>'}<br>${p.not}</p>`).join('')}`;}

/* ================= DÖNEMİN İNSANLARI: TARİHÎ KARŞILAŞMALAR ================= */
/* sehir: bulunduğu şehir (yıla göre değişebilir), bas/son: yaşadığı ya da orada bulunduğu yıllar, nam: kabul için gereken nam derecesi */
const SAHISLAR=[
 {id:'mustafa',ad:'Şehzade Mustafa',unvan:'Amasya sancakbeyi, padişahın büyük oğlu',sehir:'amasya',son:1553.7,nam:1,p:{tip:'lord',kul:'osm',seed:'sehzade-mustafa',elb:'#1f5a3a',yas:38},
  giris:'"Sancağıma hoş geldin yiğit. Askerlerim adını duymuş. Söyle bakalım, bu topraklarda ne ararsın?"',
  sec:[{m:'Sana kılıcımı sunarım şehzadem.',o:'"Kılıcın kınında kalsın; vakti gelince çağırırım. Al şu keseyi, adamlarına dağıt. Unutma: bu ülkenin adaleti tek bir adamın keyfine bırakılmamalı."',e:{para:250,itibar:40,beceri:{dovus:10}}},
   {m:'Babanızla aranızdaki dedikodular doğru mu?',o:'Şehzade bir an sustu. "Saray dedikodu kuyusudur. Ben babamın kuluyum; ama kuyunun dibinde yılanlar var." Sesi yorgundu. Bu sözleri kimseye söylememeye yemin ettin.',e:{itibar:20,beceri:{siyaset:18}}},
   {m:'Muhlisî mahlasıyla şiir yazdığınızı duydum.',o:'Yüzü aydınlandı. "Demek şiirimi bilen var!" Bir beyit okudu, sonra kendi eliyle yazdığı bir varakla birlikte sana ipek bir kumaş hediye etti.',e:{itibar:30,beceri:{hitabet:15},stok:{kumas:2}}}]},
 {id:'sinan',ad:'Mimar Sinan',unvan:'Mimarbaşı',sehir:'istanbul',son:1588.3,nam:0,p:{tip:'tuccar',kul:'osm',seed:'mimar-sinan',yas:62},
  giris:'Tozlu bir kaftanla iskelenin dibinde, elinde bir pergel. "Yolunu kaybetmiş gibisin evlat. Burada taş konuşur, insan susar. Ne istersin?"',
  sec:[{m:'Kubbenin ayakta durmasının sırrı nedir?',o:'"Yük yalnız aşağı inmez, yana da kaçar. Onu yarım kubbelerle, payelerle, ağırlık kulelerle toplarsın. Gözün göremediği yüke saygı duymayan kubbe çöker." Avucuna bir kâğıt parçasına çizdiği bir kesit bıraktı.',e:{beceri:{bilgi:20,zanaat:10}}},
   {m:'Şantiyede bir hafta çalışmak isterim.',o:'Sinan seni taş ustalarının yanına verdi. Bir hafta boyunca kireç taşıdın, kalıp çaktın. Ellerin nasır tuttu, ama keseye de bir şeyler girdi.',e:{para:90,beceri:{zanaat:18,dovus:4},gun:7}},
   {m:'Sana kereste getirdim, ustam. (10 kereste)',need:{kereste:10},o:'"Tersane de istiyor, cami de. Allah razı olsun." Kâtibine seslendi; keresten piyasanın iki katına alındı ve adın inşaat defterine yazıldı.',e:{para:200,itibar:35}}]},
 {id:'ebussuud',ad:'Ebussuud Efendi',unvan:'Şeyhülislam',sehir:'istanbul',son:1574.6,nam:2,p:{tip:'tuccar',kul:'osm',seed:'ebussuud-efendi',yas:60},
  giris:'Kitaplarla dolu bir odada, gözlüğünü indirip seni süzdü. "Derdini kısa söyle evladım; kapıda bekleyen yüz fetva var."',
  sec:[{m:'Bir lordun haksız vergisine karşı ne yapmalı?',o:'"Kanun padişahındır, ama şeriat Allah\'ın. Haksızlığı kadıya götür; kadı dinlemezse divana. Kılıçla değil, kalemle." Sözleri sende derin iz bıraktı.',e:{beceri:{siyaset:20,hitabet:10}}},
   {m:'Ticarette kâr nereye kadar helal?',o:'"Malın gerçek değerini gizlersen haram, hünerinle kazanırsan helal. Para vakfı caizdir; parayı işletmek tembel bırakmaktan iyidir." Bu fetva tüccarlar arasında sana kapı açar.',e:{beceri:{ticaret:18},itibar:15}},
   {m:'Medreseye 100 akçe bağışlamak isterim.',m2:100,o:'"Hayrın kabul olsun." Adın vakıf defterine yazıldı; ulema arasında sözün artık dinleniyor.',e:{para:-100,itibar:60}}]},
 {id:'mihrimah',ad:'Mihrimah Sultan',unvan:'Padişahın kızı',sehir:'istanbul',son:1578.1,nam:3,p:{tip:'kiz',kul:'osm',seed:'mihrimah-sultan',elb:'#5a2a7a',ruh:'mutlu'},
  giris:'Bir kafesin ardından yumuşak ama buyurgan bir ses: "Babamın serhatlerinde adını duyduğum kişi sen misin? Anlat bakalım, dünya nasıl bir yer?"',
  sec:[{m:'Seferleri ve şehirleri anlattım.',o:'Uzun uzun dinledi, sorular sordu. "Benim gözüm burada, kulağım sende. Hazineden sana bir hilat çıkarılsın."',e:{itibar:50,beceri:{hitabet:15},para:150}},
   {m:'Vakfınız için Üsküdar\'daki camiye yardım edeyim. (300 akçe)',m2:300,o:'"Sinan ağa iyi iş çıkarıyor; senin gibi hayır sahipleri olunca daha da iyi." Sarayda adın artık iyi anılıyor.',e:{para:-300,itibar:110}}]},
 {id:'sokollu',ad:'Sokollu Mehmed Paşa',unvan:'Rumeli beylerbeyi, sonra vezir',sehir:()=>yilNow()<1555.5?'sofya':'istanbul',son:1579.8,nam:2,p:{tip:'lord',kul:'osm',seed:'sokollu-mehmed',elb:'#7a1f1f',yas:44},
  giris:'Uzun boylu, ağır başlı bir paşa. Önünde haritalar. "Gel bakalım. Sınırları bilen adam bana lazım. Ne gördün, ne duydun?"',
  sec:[{m:'Düşman sınırlarında gördüklerimi anlattım.',o:'Haritaya birkaç işaret koydu. "Gözün keskin. Sana bir ferman yazdırıyorum; Rumeli kalelerinde ekmeğin ve suyun hazır olsun."',e:{itibar:45,beceri:{taktik:15}}},
   {m:'Don ile İdil\'i bir kanalla birleştirmek mümkün mü?',o:'Gözleri parladı. "Sen de mi düşündün bunu? Bir gün o kanalı kazacağım; gemilerimiz Hazar\'a çıkacak." Seni hatırlayacak.',e:{itibar:30,beceri:{bilgi:15,siyaset:10}}}]},
 {id:'matrakci',ad:'Matrakçı Nasuh',unvan:'Nakkaş, matematikçi, silahşor',sehir:'istanbul',son:1564.1,nam:0,p:{tip:'tuccar',kul:'osm',seed:'matrakci-nasuh',yas:70},
  giris:'Yaşlı ama dimdik bir adam; bir elinde fırça, diğerinde matrak sopası. "Gel! Kılıç mı öğrenmek istersin, şehir resmi mi?"',
  sec:[{m:'Bana matrak oyununu öğret.',o:'Bir öğleden sonra boyunca sopalarla seni avluda koşturdu. "Gözün kılıçtan önce gitsin!" Akşam her yerin morarmıştı, ama hamlelerin hızlandı.',e:{beceri:{dovus:22,binicilik:5}}},
   {m:'Sefer menzillerini nasıl çiziyorsun?',o:'Beyân-ı Menâzil\'den sayfalar gösterdi: her konak, her köprü, her kale kuş bakışı. "Yolu bilen, yarı yolu yürümüştür." Yolculukların artık daha kısa sürecek.',e:{beceri:{izsurme:15,bilgi:10},ozel:'harita'}}]},
 {id:'piri',ad:'Pîrî Reis',unvan:'Kaptan ve haritacı',sehir:'kahire',son:1553.0,nam:1,p:{tip:'tuccar',kul:'osm',seed:'piri-reis',yas:80},
  giris:'Seksenini aşmış bir denizci, masasında eski bir harita. "Bu harita Kolomb\'un haritasından kopyalandı, bilir misin? Otur, yaşlı bir reisin hikâyesini dinle."',
  sec:[{m:'Kitab-ı Bahriye\'yi anlatır mısın?',o:'Saatlerce limanları, rüzgârları, sığlıkları anlattı. "Deniz affetmez, ama bilene yol gösterir." Defterine bir sürü not aldın.',e:{beceri:{bilgi:25,izsurme:10}}},
   {m:'Bir kopya harita satın alayım. (200 akçe)',m2:200,o:'Titreyen elleriyle bir deri parçasına Akdeniz ve Karadeniz kıyılarını çizdi. Bu harita yollarını kısaltacak.',e:{para:-200,ozel:'harita',itibar:10}}]},
 {id:'fuzuli',ad:'Fuzûlî',unvan:'Şair',sehir:'bagdat',son:1556.0,nam:0,p:{tip:'tuccar',kul:'osm',seed:'fuzuli-sair',yas:60},
  giris:'Kerbelâ yolunda yorgun bir şair. "Padişahın verdiği dokuz akçelik maaşı alamadım. Selam verdim, rüşvet değildir diye almadılar. Halimi kimse sormaz; sen mi soracaksın?"',
  sec:[{m:'Maaşını kendi kesemden vereyim. (50 akçe)',m2:50,o:'Gözleri doldu. "Bu dünyada vefa kalmış." Senin için bir gazel söyledi; Bağdat\'ın kahvehanelerinde adın onunla anılacak.',e:{para:-50,itibar:35,beceri:{hitabet:10}}},
   {m:'Leylâ ile Mecnûn\'dan bir şey oku.',o:'Okudu. Aşkın acısını ilk kez bu kadar yakından duydun. Söz ustalığın arttı.',e:{beceri:{hitabet:20}}}]},
 {id:'michelangelo',ad:'Michelangelo Buonarroti',unvan:'Heykeltıraş ve mimar',sehir:'roma',son:1564.1,nam:2,p:{tip:'tuccar',kul:'ita',seed:'michelangelo-b',yas:76},
  giris:'Toz içinde, kır sakallı, aksi bir ihtiyar. "Bir Türk mü? Sultan Bayezid bir zamanlar beni Haliç\'e köprü yapmaya çağırmıştı. Gitmedim. Belki de gitmeliydim. Ne istiyorsun?"',
  sec:[{m:'Aziz Petrus kubbesi nasıl gidiyor?',o:'"Papalar ölür, kubbe kalır. Ben ölmeden kasnağı bitireceğim." Çizimlerini gösterdi; taşın içindeki heykeli nasıl gördüğünü anlattı.',e:{beceri:{zanaat:15,bilgi:15}}},
   {m:'Bir eskiz satın alayım. (300 akçe)',m2:300,o:'Homurdanarak bir kâğıda bir el çizdi ve imzaladı. Bu kâğıt Avrupa saraylarında kapı açar.',e:{para:-300,itibar:90}}]},
 {id:'tiziano',ad:'Tiziano Vecellio',unvan:'Ressam',sehir:'venedik',son:1576.6,nam:1,p:{tip:'lord',kul:'ita',seed:'tiziano-v',elb:'#1a1a1a',yas:62},
  giris:'Atölyesi boya ve terebentin kokuyor. "Kanuni\'nin portresini benim atölyem yaptı, biliyor musun? Şimdi de imparatorlar sıra bekliyor. Sen ne istersin, yolcu?"',
  sec:[{m:'Portremi yap. (400 akçe)',m2:400,o:'Üç gün poz verdin. Tuvalde gördüğün adam senden daha cesur bakıyordu. Portren Venedik\'te konuşuluyor.',e:{para:-400,itibar:120,ozel:'portre',gun:3}},
   {m:'Renkleri nasıl bu kadar canlı yapıyorsun?',o:'"Kat kat. Sabırla. Bazen parmakla." Gülümsedi. Sabrın sanatını öğrendin.',e:{beceri:{zanaat:10,hitabet:5}}}]},
 {id:'cellini',ad:'Benvenuto Cellini',unvan:'Kuyumcu ve heykeltıraş',sehir:'floransa',son:1571.1,nam:1,p:{tip:'delikanli',kul:'ita',seed:'cellini-b',yas:52},
  giris:'Kibirli bir sırıtışla tezgâhından baktı. "Perseus\'u gördün mü? Dünyada eşi yok. Benim yaptığım bir yüzüğe ancak krallar layık. Paran var mı?"',
  sec:[{m:'Bir mücevherli yüzük al. (260 akçe)',m2:260,o:'"Bu fiyata kimseye vermem; ama yüzün hoşuma gitti." Avucuna altın ve yakuttan bir yüzük bıraktı.',e:{para:-260,stok:{mucevher:1}}},
   {m:'Perseus\'un dökümünü anlat.',o:'Fırının nasıl çöktüğünü, evdeki bütün kalay tabakları nasıl erittiğini anlattı. Yarısı yalan olsa da zanaatın hakkında çok şey öğrendin.',e:{beceri:{zanaat:20}}}]},
 {id:'cosimo',ad:'I. Cosimo de\' Medici',unvan:'Floransa dükü',sehir:'floransa',son:1574.3,nam:2,p:{tip:'lord',kul:'ita',seed:'cosimo-medici',elb:'#7a1f1f',yas:34},
  giris:'Soğuk bakışlı genç dük, defterlerini kapattı. "Floransa\'da her şey bir hesaptır. Sen hangi hanede durursun?"',
  sec:[{m:'Levant ticaretinde ortaklık öneririm.',o:'"Tüccarlarım Osmanlı limanlarına girmek istiyor. Sen kapı olursan ben de sana kapı olurum." Bankasından bir poliçe verdi.',e:{para:200,beceri:{ticaret:15},itibar:25}},
   {m:'Bankacılığın sırlarını sorarım.',o:'"Para hiç uyumaz; uyuyan para ölür." Çift kayıtlı defter tutmayı gösterdi.',e:{beceri:{ticaret:20,bilgi:5}}}]},
 {id:'doria',ad:'Andrea Doria',unvan:'Amiral, Cenova\'nın efendisi',sehir:'cenova',son:1560.9,nam:1,p:{tip:'lord',kul:'ita',seed:'andrea-doria',elb:'#1f3a5a',yas:84},
  giris:'Seksenini geçmiş, aksakallı bir amiral. "Barbaros\'la denizde yıllarca kovalaştık. Bir Türk\'ün buraya kadar gelmesi... cesaret mi, ahmaklık mı?"',
  sec:[{m:'Preveze\'yi kendi ağzından anlat.',o:'Gözleri sertleşti. "Rüzgâr onun yanındaydı. Bir daha olsa yine çekilirdim; gemi bir kere batar." Deniz savaşının mantığını öğrendin.',e:{beceri:{taktik:22}}},
   {m:'Kılıç kılıca bir ders isterim.',o:'Yaşına rağmen bileği demir gibiydi. Seni üç kez yere indirdi, sonra kahkahayla elini uzattı.',e:{beceri:{dovus:15},itibar:20}}]},
 {id:'nostradamus',ad:'Nostradamus',unvan:'Hekim ve kâhin',sehir:'marsilya',son:1566.5,nam:1,p:{tip:'tuccar',kul:'fra',seed:'nostra-damus',yas:48},
  giris:'Salon\'dan Marsilya\'ya gelmiş bir hekim; bir kâsede su, bir bakır üçayak. "Yıldızlar senden söz ediyor, yolcu. Bir sorun mu var, bir kaderin mi?"',
  sec:[{m:'Geleceği söyle. (50 akçe)',m2:50,o:'kehanet',e:{para:-50,ozel:'kehanet'}},
   {m:'Vebaya karşı ilacın ne?',o:'"Gül yaprağı, temiz su, kaynamış çarşaf, ölüleri yakmak." Sihir değil, temizlik. Hekimliğe dair çok şey öğrendin.',e:{beceri:{bilgi:18}}}]},
 {id:'henri',ad:'II. Henri',unvan:'Fransa kralı',sehir:'paris',son:1559.5,nam:3,p:{tip:'padisah',kul:'fra',seed:'henri-ii'},
  giris:'Louvre\'un salonunda, siyah beyaz giysili, uzun yüzlü bir kral. "Sultan Süleyman\'ın dostlarına Fransa\'nın kapısı açıktır. Ne getirdin bize?"',
  sec:[{m:'Padişahın serhatlerinden haber getirdim.',o:'Kral dikkatle dinledi. "Habsburglara karşı aynı gemideyiz." Sana bir altın zincir taktı.',e:{itibar:80,stok:{kolye:1}}},
   {m:'Majeste, mızrak turnuvalarından uzak durun.',o:'Kral güldü. "Bir kâhin de böyle demişti. Ama kral olan atından inmez." Yine de sözlerini unutmayacak.',e:{itibar:40,ozel:'uyari'}}]},
 {id:'catherine',ad:'Catherine de\' Medici',unvan:'Fransa kraliçesi',sehir:'paris',son:1589.0,nam:3,p:{tip:'kiz',kul:'ita',seed:'caterina-medici',elb:'#1a1a1a'},
  giris:'Siyah giysili, keskin zekâlı bir kraliçe. "Kocam turnuvalarla, ben de insanlarla oynarım. Sen hangi taşsın?"',
  sec:[{m:'Saray entrikalarında bana yol göster.',o:'"Kimseye bütün gerçeği söyleme; herkese biraz söyle." Siyaset üstüne öyle şeyler öğrendin ki ürperdin.',e:{beceri:{siyaset:25}}},
   {m:'Floransa\'dan haber getirdim.',o:'Memleketini anınca yüzü yumuşadı. Seni sarayın dostları arasına yazdırdı.',e:{itibar:50,beceri:{hitabet:8}}}]},
 {id:'ivan',ad:'IV. İvan',unvan:'Moskova çarı',sehir:'moskova',son:1584.2,nam:2,p:{tip:'padisah',kul:'mos',seed:'ivan-grozny'},
  giris:'Kremlin\'in loş salonunda delici gözlü genç bir çar. "Kazan\'ı aldım, sırada Astrahan var. Tatarların ve Türklerin dili bende. Sen kimin adamısın?"',
  sec:[{m:'Kimsenin. Ama size kürk ticareti öneririm.',o:'"Kürkün değerini bilen adam!" Hazinedarına işaret etti; elinde bir deste samur kürküyle çıktın.',e:{stok:{kurk:2},beceri:{ticaret:10},itibar:30}},
   {m:'Ordunuzun strelets tüfekçilerini görmek isterim.',o:'Çar seni talim meydanına götürdü. Tüfekçilerin dizi dizi ateşini izledin; ateşli silahların gücünü anladın.',e:{beceri:{taktik:20},itibar:20}}]},
 {id:'tahmasp',ad:'Şah Tahmasp',unvan:'Safevi şahı',sehir:()=>yilNow()<1555?'tebriz':'kazvin',son:1576.4,nam:2,p:{tip:'padisah',kul:'saf',seed:'sah-tahmasp'},
  giris:'İpek halılarla döşeli bir divanhanede, tacının kızıl külahı göğe uzanan şah. "Rum\'dan gelen bir yolcu. Söyle, Süleyman benim hakkımda ne diyor?"',
  sec:[{m:'Barıştan yanayım, Şahım.',o:'"Barış... Amasya\'da bir gün imzalanabilir." Sana Kâşan işi bir halı hediye etti.',e:{stok:{hali:1},itibar:40,beceri:{siyaset:10}}},
   {m:'Nakkaşhanenizi görmek isterim.',o:'Sultan Muhammed\'in, Ağa Mirek\'in minyatürlerini gördün. Şah, Şehnâme\'sinden sayfalar çevirdi. Gözün inceliğe alıştı.',e:{beceri:{zanaat:12,bilgi:12}}}]},
 {id:'ferdinand',ad:'I. Ferdinand',unvan:'Roma kralı, Habsburg arşidükü',sehir:'viyana',son:1564.5,nam:2,p:{tip:'padisah',kul:'alm',seed:'ferdinand-i'},
  giris:'Hofburg\'da sakallı, yorgun bir hükümdar. "Macaristan için Sultan\'a her yıl haraç ödüyorum. Bir Osmanlı tebaası burada ne arar?"',
  sec:[{m:'Barış elçilerinize yol göstermek isterim.',o:'"Busbecq zaten İstanbul\'da. Ama sınırdaki gözler hiçbir zaman fazla değildir." Bir mühürlü mektup ve kese verdi.',e:{para:180,itibar:30}},
   {m:'Viyana surlarını gezmek isterim.',o:'1529\'dan beri yenilenen tabyaları gezdin. Kuşatma bilgin arttı.',e:{beceri:{taktik:18}}}]},
 {id:'zygmunt',ad:'II. Zygmunt August',unvan:'Lehistan kralı',sehir:'krakow',son:1572.5,nam:2,p:{tip:'padisah',kul:'leh',seed:'zygmunt-august'},
  giris:'Wawel\'de matemli bir kral; karısı Barbara\'yı yeni kaybetmiş. "Sevdiğini kaybetmenin ne demek olduğunu bilir misin yabancı?"',
  sec:[{m:'Bilirim. Ben de ailemi kaybettim.',o:'Uzun bir sessizlik oldu. "Demek ikimiz de yas tutuyoruz." Sana kendi atlarından birini verdi.',e:{stok:{binek:1},itibar:40,beceri:{hitabet:8}}},
   {m:'Lehistan ile Osmanlı arasında ticaret önerim var.',o:'"Ermeni tüccarlarım zaten Lviv\'den İstanbul\'a gidiyor. Sen de katıl." Bir geçiş izni yazdırdı.',e:{beceri:{ticaret:15},itibar:25}}]},
 {id:'devlet',ad:'Devlet Giray',unvan:'Kırım hanı',sehir:'bahcesaray',bas:1551.3,son:1577.5,nam:1,p:{tip:'padisah',kul:'kir',seed:'devlet-giray'},
  giris:'Bahçesaray\'ın çeşmeli avlusunda bir han. "Bozkırda at, kılıç ve söz sayılır. Hangisi sende var?"',
  sec:[{m:'At.',o:'"Göster bakalım!" Seninle yarıştı, kaybettin; ama gülerek sana bozkırın en iyi atlarından birini hediye etti.',e:{stok:{binek:1},beceri:{binicilik:15}}},
   {m:'Kılıç.',o:'Muhafızlarından biriyle seni dövüştürdü. Yenilmedin. "Bu adamı unutmayın!" diye bağırdı.',e:{beceri:{dovus:15},itibar:35}}]},
 {id:'sachs',ad:'Hans Sachs',unvan:'Ayakkabıcı ve usta şarkıcı',sehir:'nurnberg',son:1576.0,nam:0,p:{tip:'tuccar',kul:'alm',seed:'hans-sachs',yas:56},
  giris:'Tezgâhında bir çizme, kulağının arkasında bir kalem. "Gel otur! Bir çizme diker, bir de şiir yazarım. Hangisini istersin?"',
  sec:[{m:'Bir şarkı söyle.',o:'Lonca ustalarının şarkı okulunun kurallarıyla, Türklerle savaş üstüne bir şarkı söyledi. Söz ve ölçü üstüne çok şey kaptın.',e:{beceri:{hitabet:15}}},
   {m:'Deri işçiliğini göster.',o:'Bir öğleden sonra deri kesip diktin. "Kötü değil," dedi, "ama şairliğe daha yatkınsın."',e:{beceri:{zanaat:12}}}]}
];
const SAHIS_NAM=['Kimsesiz','Tanınan','Saygın','Nam salmış'];
function sahisSehir(P){return typeof P.sehir==='function'?P.sehir():P.sehir;}
function sahisVar(P){const y=yilNow();return y<P.son&&y>=(P.bas||0);}
function buradakiSahislar(){S.tanisilan=S.tanisilan||{};return SAHISLAR.filter(P=>sahisVar(P)&&sahisSehir(P)===S.sehir&&!S.tanisilan[P.id]);}
function sahisChipHTML(){const mesgul=!!S.aktif;return buradakiSahislar().filter(P=>nam()>=P.nam).map(P=>{return `<button class="chip sahis" data-a="tanisAc" data-id="${P.id}" ${mesgul?'disabled':''}>🪑 Yanına otur: ${P.ad}<small>${P.unvan} · sohbet et, soru sor</small></button>`;}).join('');}
function sonrakiTarih(){S.tarihDone=S.tarihDone||[];let en=null;TARIH.forEach((t,j)=>{if(!S.tarihDone.includes(j)&&t.y>yilNow()&&(!en||t.y<en.y))en=t;});return en;}
function tanisSec(i){const T=S.tanis,P=SAHISLAR.find(x=>x.id===T.id),C=P.sec[i];if(!C||T.secildi!=null)return null;
 if(C.m2&&S.para<C.m2)return null;if(C.need&&!Object.keys(C.need).every(g=>(S.stok[g]||0)>=C.need[g]))return null;
 const e=C.e||{};let o=C.o;
 if(C.need)Object.keys(C.need).forEach(g=>{S.stok[g]-=C.need[g];});
 if(e.para)S.para+=e.para;if(e.itibar)itibarEkle(e.itibar);
 if(e.beceri)Object.keys(e.beceri).forEach(k=>kazan(k,e.beceri[k]));
 if(e.stok)Object.keys(e.stok).forEach(g=>{S.stok[g]=(S.stok[g]||0)+e.stok[g];});
 if(e.gun)for(let d=0;d<e.gun;d++)gunIsle();
 S.ozel=S.ozel||{};
 if(e.ozel==='harita')S.ozel.harita=true;
 if(e.ozel==='portre')S.ozel.portre=true;
 if(e.ozel==='uyari')S.ozel.uyari=true;
 if(e.ozel==='kehanet'){const t=sonrakiTarih();o=t?`Nostradamus suya uzun uzun baktı, sonra kapalı dizelerle konuştu. Sözleri çözdüğünde şunu anladın: <b>${Math.floor(t.y)} yılında</b> ${t.m}`:'Nostradamus suya baktı, ama hiçbir şey görmedi. "Senin önünde tarih değil, yalnız sen varsın."';
  if(t){gunlukYaz('🔮 Kehanet: '+Math.floor(t.y)+' yılında '+t.m);if(t.sok)S.dedikodu=[{gun:S.gun,kaynak:S.sehir,mesaj:'Kehanet: '+t.m.split(';')[0],durum:'bekliyor'}].concat(S.dedikodu||[]).slice(0,12);}}
 T.secildi=i;T.cevap=o;S.tanisilan[P.id]={gun:S.gun,yil:Math.floor(yilNow()),sec:i};
 gunlukYaz(`⭐ ${P.ad} ile tanıştın.`);
 return `${P.ad} ile karşılaşman tarih defterine yazıldı.`;}
function tanisHTML(){const T=S.tanis,P=SAHISLAR.find(x=>x.id===T.id);const por=o=>portre(Object.assign({uid:'ts'},P.p,o||{}));
 let h=`<div class="win"><h3>⭐ ${P.ad}</h3><div class="loc">📍 ${CITIES[S.sehir].ad} › ${P.unvan}</div><div class="tx">`;
 h+=diyalogHTML(por({konusuyor:T.secildi==null}),P.ad,P.unvan,P.giris,'o');
 if(T.secildi!=null){const C=P.sec[T.secildi];h+=diyalogHTML(oyuncuPortre(),S.ad,'Sen',C.m,'sen')+diyalogHTML(por({ruh:'mutlu',konusuyor:true}),P.ad,P.unvan,T.cevap,'o');}
 h+=`</div>${sonHTML()}<div class="chips">`;
 if(T.secildi==null)h+=P.sec.map((C,i)=>{const ok=(!C.m2||S.para>=C.m2)&&(!C.need||Object.keys(C.need).every(g=>(S.stok[g]||0)>=C.need[g]));return `<button class="chip" data-a="tanisSec" data-i="${i}" ${ok?'':'disabled'}>💬 ${C.m}${C.m2?`<small>${C.m2} akçe${ok?'':' · paran yetmiyor'}</small>`:''}${C.need&&!ok?'<small>Elinde yeterince yok</small>':''}</button>`;}).join('');
 h+=`<button class="chip exit" data-a="tanisKapat">🚪 ${T.secildi==null?'Saygıyla geri çekil':'Veda et'}</button></div></div>`;return h;}
function sahislarAnsikHTML(){S.tanisilan=S.tanisilan||{};const y=yilNow();
 return `<h4>⭐ Dönemin insanları (${Object.keys(S.tanisilan).length}/${SAHISLAR.length} tanıştın)</h4><p class="note">Şehirleri gezdikçe dönemin gerçek insanlarına rastlarsın. Her biriyle bir kez konuşabilirsin; kimi namını, kimi keseni ister.</p><div class="sahisliste">`+SAHISLAR.map(P=>{const t=S.tanisilan[P.id],ol=y>=P.son,once=y<(P.bas||0);
  const durum=t?`✅ ${t.yil} yılında tanıştın`:ol?'✝ Artık hayatta değil ya da şehirden ayrıldı':once?'⏳ Henüz sahnede değil':`📍 ${CITIES[sahisSehir(P)].ad} · nam ${NAM[P.nam].ad}`;
  return `<div class="sahiskart ${t?'tanis':''}${ol&&!t?' gecti':''}">${portre(Object.assign({uid:'an'},P.p))}<div><b>${P.ad}</b><small>${P.unvan}</small><span>${durum}</span></div></div>`;}).join('')+`</div>`;}

/* ================= HİKÂYE: PARŞÖMEN, İNTİKAM, RÜYA ================= */
const CETE={ad:'Kızıl Akrep',reis:'Kanlı Bekir'};
function intikamKur(){if(!S.intikam)S.intikam={asama:0,sorulan:[],yol:null,bitti:false};}
function parsomenHTML(){const sh=CITIES[S.dogum||S.sehir].ad;
 const satir=[`Ben ${esc(S.ad)}, ${ekle(sh,'da')} doğmuş, ${S.civ?S.civ.ad:'Osmanlı'} topraklarının kimsesiz bir evladı.`,
 `O gece köyün itleri sustuğunda kapımız kırıldı. Kızıl akrep işaretli adamlar evimizi yağmaladı; anamı ve babamı gözümün önünde kılıçtan geçirdiler. Ocağımız söndü, kapımız kül oldu.`,
 `Ben saman yığınının altında saklanıp sağ kaldım. Elimde ne bir evim, ne bir dostum kaldı; yalnız biriktirdiğim 400 akçe ve içimde sönmeyen bir ateş.`,
 `Anamın mezarı başında yemin ettim: Bu kanı yerde bırakmayacağım. O çeteyi bulacak, reislerini kendi elimle yere sereceğim.`,
 `Bu parşömeni, unutmamak için kendi elimle yazdım.`];
 return `<div class="psar"><div class="parsomen"><div class="pbas">❖ Yemin ❖</div>${satir.map((t,i)=>`<p style="animation-delay:${(0.9+i*1.3).toFixed(1)}s">${t}</p>`).join('')}<div class="muhur" style="animation-delay:${(0.9+satir.length*1.3).toFixed(1)}s">✦</div></div>
 <div class="pgorev" style="animation-delay:${(1.4+satir.length*1.3).toFixed(1)}s"><b>Ana görev: İntikam yemini</b><br>Ailenin katillerini bul. Hancılar çok şey duyar; farklı şehirlerin hancılarıyla konuş.</div>
 <button class="go pgorev" style="animation-delay:${(1.6+satir.length*1.3).toFixed(1)}s" data-a="yemin">🗡 Yemin ediyorum</button></div>`;}
function intikamIpucu(c){const I=S.intikam;if(!I||I.asama!==0||I.sorulan.includes(c))return '';I.sorulan.push(c);const n=I.sorulan.length;
 if(n===1)return ` Sonra sesini alçalttı: "Senin köyü yakanları soruyorsun, değil mi? ${CETE.ad} diye bir çeteden bahsediyorlar. Kollarında kızıl bir akrep dövmesi varmış. Başka hancılara da sor."`;
 if(n===2)return ` Kulağına eğildi: "${CETE.ad}... Reislerine ${CETE.reis} diyorlarmış. Köyleri yakıp yıkan, çocukları bile esirgemeyen biri. Bir şehirde daha sor, yerlerini bilen çıkar."`;
 const kl=SEHIR_KULTUR(S.dogum||S.sehir);const yl=ROADS.filter(r=>SEHIR_KULTUR(r[0])===kl&&SEHIR_KULTUR(r[1])===kl);const r=rnd(yl.length?yl:ROADS);I.yol=r;I.asama=1;gunlukYaz(`İntikam: ${CETE.ad} çetesi ${CITIES[r[0]].ad}–${CITIES[r[1]].ad} yolunda.`);toast('🗡 Katillerin izini buldun!');
 return ` Gözlerini kıstı: "${CETE.reis} ve adamları en son ${CITIES[r[0]].ad} ile ${CITIES[r[1]].ad} arasındaki yolda görülmüş. Yalnız gitme evlat; kalabalıklar."`;}
function intikamYolda(){const I=S.intikam,a=S.aktif;return I&&I.asama===1&&a&&I.yol.includes(a.from)&&I.yol.includes(a.to);}
function intikamZafer(){if(!intikamYolda())return '';const I=S.intikam;I.asama=2;I.bitti=true;itibarEkle(Math.round(200/namBolen()));gunlukYaz(`İntikam alındı: ${CETE.reis} öldü, ${CETE.ad} dağıldı.`);toast('🗡 Yeminini yerine getirdin');
 return ` ${CETE.reis} kanlar içinde yere yığıldı. Kolundaki kızıl akrebe bakıp anana ve babana fısıldadın: "Yeminimi tuttum." Ailenin intikamını aldın.`;}
function intikamMetni(){const I=S.intikam;if(!I)return '';if(I.asama===0)return `🗡 <b>İntikam yemini:</b> Ailenin katillerini bul. Farklı şehirlerin hancılarıyla konuş (${I.sorulan.length}/3).`;
 if(I.asama===1)return `🗡 <b>İntikam yemini:</b> ${CETE.ad} çetesi ve reisi ${CETE.reis}, ${CITIES[I.yol[0]].ad}–${CITIES[I.yol[1]].ad} yolunda. O yolda yolculuk et ve onları yen.`;
 return `🗡 <b>İntikam yemini:</b> Tamamlandı. ${CETE.reis} öldü.`+(S.ruyaGoruldu?'<br>👑 <b>Büyük hedef:</b> Rüyadaki yaşlı adamın dediği gibi, bütün dünyaya hükmet (nam Efsane, kendi devletin: ileriki adımlar).':'');}
const RUYA=['Uzun bir yoldan geliyorsun, evlat. Ayaklarındaki toz, yüreğindeki ateşi örtemez.','İntikam bir başlangıçtır; ama yolun sonu değildir.','Sen geleceğin hükümdarı, tüm toprakların hakanı olacaksın.','Bir gün sancağın Tuna\'dan Fırat\'a dalgalanacak. Krallar kapında bekleyecek.'];
function ruyaHTML(){const R=S.ruya;
 const yaslı=`<g class="${R.asama?'yaslisabit':'yasli'}"><ellipse cx="160" cy="150" rx="26" ry="5" fill="#000" opacity=".35"/><path d="M146 150 L150 92 Q160 84 170 92 L174 150 Z" fill="#d9d4c4"/><path d="M150 100 Q160 96 170 100 L172 120 Q160 126 148 120Z" fill="#c4bca8"/><circle cx="160" cy="82" r="9" fill="#e8c9a8"/><path d="M151 84 Q160 110 169 84 Q160 92 151 84Z" fill="#f4f1ea"/><path d="M150 78 Q160 66 170 78 Q160 74 150 78Z" fill="#f4f1ea"/><line x1="178" y1="70" x2="182" y2="150" stroke="#6b4a2a" stroke-width="3"/><circle cx="178" cy="68" r="3" fill="#cfe4ff" class="isik"/></g>`;
 const svg=`<svg viewBox="0 0 320 170" class="ruyasvg"><defs><radialGradient id="rgk" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#3a3f7a"/><stop offset="1" stop-color="#0a0b1e"/></radialGradient><radialGradient id="rgi"><stop offset="0" stop-color="#cfe4ff" stop-opacity=".5"/><stop offset="1" stop-color="#cfe4ff" stop-opacity="0"/></radialGradient></defs><rect width="320" height="170" fill="url(#rgk)"/>${Array.from({length:40},(_,i)=>`<circle class="yld" style="animation-delay:${(i%7)*0.4}s" cx="${(i*83)%320}" cy="${(i*37)%100}" r="${i%4?0.7:1.3}" fill="#fff"/>`).join('')}<circle cx="160" cy="110" r="70" fill="url(#rgi)"/>${yaslı}<ellipse class="sis" cx="80" cy="150" rx="140" ry="16" fill="#cfd8ff" opacity=".18"/><ellipse class="sis2" cx="240" cy="160" rx="150" ry="14" fill="#cfd8ff" opacity=".14"/></svg>`;
 if(R.asama===0)return `<div class="win ruya"><h3>❖ Rüya</h3>${svg}<div class="tx">${RUYA.map((t,i)=>`<p class="rsatir" style="animation-delay:${(2+i*2.6).toFixed(1)}s">“${t}”</p>`).join('')}</div><div class="chips"><button class="go rsatir" style="animation-delay:${(2.2+RUYA.length*2.6).toFixed(1)}s" data-a="ruyaSor">Peki… sen kimsin?</button></div></div>`;
 if(R.asama===1)return `<div class="win ruya"><h3>❖ Rüya</h3>${svg}<div class="tx"><p class="rsatir" style="animation-delay:.6s">Yaşlı adam yüzüne eğildi. Gözlerinde kendi gözlerini gördün; yılların yorduğu ama hâlâ yanan aynı bakışı.</p><p class="rsatir buyuk" style="animation-delay:2.6s">“Ben seni… yıllardır bekliyordum. Adımı vakti gelince öğreneceksin. Kanın, benim kanımdır.”</p></div><div class="chips"><button class="go rsatir" style="animation-delay:4.4s" data-a="ruyaUyan">Uyan</button></div></div>`;
 return '';}

/* ================= PORTRELER ================= */
function tohum(str){let h=0;for(const ch of String(str))h=(h*31+ch.charCodeAt(0))>>>0;return h;}
function diyalogHTML(p,ad,unvan,metin,kim){return `<div class="diyalog"><div class="dport">${p}<div class="dad">${esc(ad)}<small>${esc(unvan)}</small></div></div><div class="balon ${kim==='sen'?'sen':''}"><p>${metin}</p></div></div>`;}

/* ================= HANCIYLA KONUŞMA ================= */
function hanciAc(){const c=S.sehir,[,hc]=HANLAR[c];S.hanciGun[c]=S.gun;S.hanciKonus={c,sorulan:[],keyif:false,ruh:'notr',satir:[{kim:'o',m:`"Hoş geldin yolcu! Ocak sıcak, çorba hazır. Ne istersin, ne sorarsın?"`}]};}
function hanciKonu(k){const H=S.hanciKonus,c=H.c,E=CITY_EK[c];if(H.sorulan.includes(k))return;H.sorulan.push(k);kazan('hitabet',3);let sen,o,ruh='notr';
 let ucuz=null,pah=null;for(const g in MALLAR){if(MALLAR[g].ozel)continue;const r=fiyat(c,g)/MALLAR[g].b;if(!ucuz||r<ucuz.r)ucuz={g,r};if(!pah||r>pah.r)pah={g,r};}
 if(k==='haber'){sen='Çarşıda ne var ne yok?';const sk=S.sok.find(x=>x.c===c);o=`"Bu aralar ${MALLAR[ucuz.g].ad.toLowerCase()} su gibi, ama ${MALLAR[pah.g].ad.toLowerCase()} arasan bulamazsın.${sk?' Duydun mu? '+sk.metin:''}${H.keyif?` Sana bir sır: ${KOYLER[c][0][1]} köyünden yarın yeni mal gelecekmiş.`:''}"`;}
 else if(k==='lord'){sen=`${E.unvan} ${E.lord} nasıl biridir?`;const il=S.lordIliski[c]||0;o=il>=30?`"Senden iyi söz ettiğini duydum. Kapısı sana açık."`:`"Kimsesizlere kapı açmaz; ama güzel bir hediye, hele bir kolye, gönlünü yumuşatır.${H.keyif?' Kâtibine on beş akçe sıkıştır, gerisi kolay.':''}"`;}
 else if(k==='dedikodu'){sen='Başka şehirlerden ne haber?';let m=dedikoduUret();if(H.keyif){const d=S.dedikodu[0];if(d)d.guvenilir=true;}o=`"Bir kervancı anlattı: ${m}"${H.keyif?' Kadehini kaldırdı: "Bu doğrudur, ben derim."':''}`;}
 else if(k==='intikam'){sen=S.intikam&&S.intikam.asama===0?'Kollarında kızıl akrep dövmesi olan adamları duydun mu?':`${CETE.ad} çetesi hâlâ orada mı?`;ruh='kizgin';
  if(S.intikam.asama===0){const ip=intikamIpucu(c);o=ip?ip.trim():`"Ben bildiğimi anlattım evlat. Başka şehirlerin hancılarına sor."`;}else o=`"${CETE.reis} ve adamları hâlâ ${CITIES[S.intikam.yol[0]].ad} ile ${CITIES[S.intikam.yol[1]].ad} arasındaki yolda. Allah yardımcın olsun."`;}
 else if(k==='is'){sen='İş arayan var mı?';const n=isListesi(c).length;o=n?`"Var tabii! ${n} kişi adam arıyor. Aşağıda yazdım, bir bak."`:`"Bu hafta kimse bir şey istemedi. Haftaya gel."`;}
 else if(k==='ismarla'){if(S.para<3)return;S.para-=3;H.keyif=true;ruh='mutlu';sen='Hancı, kendine de bir şerbet doldur, benden!';o=`"Eksik olma yiğidim!" Gülümsedi, sesini alçalttı: "Sen iyi adamsın. Ne sorarsan doğrusunu söylerim."`;}
 H.ruh=ruh;H.satir.push({kim:'sen',m:sen},{kim:'o',m:o});}
function hanciKonusHTML(){const H=S.hanciKonus,c=H.c,[hn,hc]=HANLAR[c];const son=H.satir[H.satir.length-1];
 const konular=[['haber','🧺 Çarşıdan haber sor'],['lord','🏛 Lordu sor'],['dedikodu','🗣 Başka şehirlerden haber'],...(S.intikam&&!S.intikam.bitti?[['intikam','🗡 Kızıl akrepli adamları sor']]:[]),['is','📜 İş arayan var mı?'],...(H.keyif?[]:[['ismarla','🍵 Hancıya şerbet ısmarla · 3 akçe']])];
 const gecmis=H.satir.slice(0,-1).slice(-4).map(x=>`<p class="note">${x.kim==='sen'?'<b>Sen:</b> ':`<b>${hc}:</b> `}${x.m}</p>`).join('');
 return `<div class="win"><h3>❖ ${hn} · Hancı ${hc}</h3>${scene('meyhane')}${diyalogHTML(portre({tip:'hanci',kul:SEHIR_KULTUR(c),seed:c+'hanci',ruh:H.ruh,konusuyor:true,uid:H.satir.length}),'Hancı '+hc,hn,son.m,'o')}
 <div class="tx">${gecmis}</div><div class="chips">${konular.map(([k,a])=>`<button class="chip" data-a="hanciKonu" data-k="${k}" ${H.sorulan.includes(k)||(k==='ismarla'&&S.para<3)?'disabled':''}>${a}</button>`).join('')}<button class="chip exit" data-a="hanciKapat">👋 Hoşça kal de</button></div></div>`;}

/* ================= SAVAŞ ALANI ANİMASYONU ================= */
function askerFig(x,y,renk,sinif,cls,st){const s=sinif==='suvari',biz=renk==='#2a4a8a',f=n=>(+n).toFixed(2);const ky=karisR(renk,'#000',.45),ac=karisR(renk,'#fff',.25);
 const bas=biz?`<ellipse cx="${f(x)}" cy="${f(y-(s?6.4:5.4))}" rx="1.5" ry="1" fill="#f2ece0"/>`:`<path d="M${f(x-1.4)} ${f(y-(s?5.6:4.6))} Q${f(x)} ${f(y-(s?7.6:6.6))} ${f(x+1.4)} ${f(y-(s?5.6:4.6))}Z" fill="#4a4a52"/>`;
 let at='';if(s)at=`<path d="M${f(x-3.6)} ${f(y+4.4)} v2.2 M${f(x-2.4)} ${f(y+4.4)} v2.2 M${f(x+2.2)} ${f(y+4.4)} v2.2 M${f(x+3.4)} ${f(y+4.4)} v2.2" stroke="#3a2414" stroke-width=".55" stroke-linecap="round"/><path d="M${f(x-4.6)} ${f(y+3)} Q${f(x-4.4)} ${f(y+1.4)} ${f(x-2.6)} ${f(y+1.5)} L${f(x+2.6)} ${f(y+1.5)} Q${f(x+3.6)} ${f(y+1.2)} ${f(x+4.4)} ${f(y-.6)} L${f(x+5.4)} ${f(y-1)} L${f(x+5.6)} ${f(y+.4)} Q${f(x+4.6)} ${f(y+1.4)} ${f(x+4.2)} ${f(y+3)} Q${f(x+3.6)} ${f(y+4.6)} ${f(x+2)} ${f(y+4.6)} L${f(x-2.6)} ${f(y+4.6)} Q${f(x-4.6)} ${f(y+4.6)} ${f(x-4.6)} ${f(y+3)}Z" fill="#6a4426"/><path d="M${f(x-4.6)} ${f(y+2.4)} q-1.4 .6 -1.2 2.6" stroke="#2a1a0a" stroke-width=".6" fill="none"/>`;
 const yy=s?y-1:y;
 const govde=`${s?'':`<path d="M${f(x-.8)} ${f(yy+1.4)} l-.3 2.6 M${f(x+.8)} ${f(yy+1.4)} l.3 2.6" stroke="#2a1a0a" stroke-width=".7" stroke-linecap="round"/>`}<path d="M${f(x-1.9)} ${f(yy+1.8)} Q${f(x-2.2)} ${f(yy-2.2)} ${f(x-1.1)} ${f(yy-3.2)} Q${f(x)} ${f(yy-3.7)} ${f(x+1.1)} ${f(yy-3.2)} Q${f(x+2.2)} ${f(yy-2.2)} ${f(x+1.9)} ${f(yy+1.8)}Z" fill="${renk}"/><path d="M${f(x+.4)} ${f(yy-3.3)} Q${f(x+2.2)} ${f(yy-2.2)} ${f(x+1.9)} ${f(yy+1.8)} L${f(x+.6)} ${f(yy+1.8)}Z" fill="${ky}"/><path d="M${f(x-1.7)} ${f(yy-.6)} H${f(x+1.7)}" stroke="#c9a24a" stroke-width=".35"/><circle cx="${f(x)}" cy="${f(yy-4.5)}" r="1.25" fill="#e2b48e"/>${bas.replace(/y-\(s\?[^)]*\)/g,'')}`;
 const silah=sinif==='okcu'?`<path d="M${f(x+2.3)} ${f(yy-4.8)} q2.2 2.8 0 5.6" fill="none" stroke="#3a2414" stroke-width=".55"/><path d="M${f(x+2.3)} ${f(yy-4.8)} V${f(yy+.8)}" stroke="#d8ccb0" stroke-width=".2"/>`:`<path d="M${f(x+2.2)} ${f(yy+2)} L${f(x+2.2)} ${f(yy-(s?11:9.5))}" stroke="#5a3a1e" stroke-width=".5"/><path d="M${f(x+1.8)} ${f(yy-(s?11:9.5))} l.4 -1.6 l.4 1.6Z" fill="#c8ccd0"/>${sinif==='piyade'?`<ellipse cx="${f(x-1.9)}" cy="${f(yy-.6)}" rx="1.3" ry="2" fill="${ac}" stroke="${ky}" stroke-width=".3"/><circle cx="${f(x-1.9)}" cy="${f(yy-.6)}" r=".4" fill="#c9a24a"/>`:''}`;
 return `<g class="${cls||''}" style="${st||''}"><g transform="translate(${x} ${y}) scale(1.75) translate(${-x} ${-y})"><ellipse cx="${f(x+.6)}" cy="${f(y+(s?6.6:4.3))}" rx="${s?5:2.4}" ry=".8" fill="#1a1006" opacity=".3"/>${at}${govde}${silah}</g></g>`;}
function savasAlaniSVG(sv,ciplak){const A=sv.arazi||'ova',an=sv.anim||'';const zemin={ova:'#8a9a52',tepe:'#7d8a4a',orman:'#5f7a3a',gecit:'#9a8a62'}[A];
 const o=S.ordu,toplam=orduSay()||1;const bizN=Math.min(42,Math.max(4,Math.round(toplam/1.4))),dN=Math.min(42,Math.max(2,Math.round(sv.dusman.sayi/1.4))),ilkD=Math.min(42,Math.max(2,Math.round(sv.ilk/1.4)));
 const oran=orduOran();const sN=Math.round(bizN*oran.suvari),okN=Math.round(bizN*oran.okcu),pN=Math.max(1,bizN-sN-okN);
 let g='';
 const kat=(n,x0,y0,renk,sinif,cls,cols)=>{let h='';for(let i=0;i<n;i++){const cx=x0+Math.floor(i/cols)*-9+(i%2)*2,cy=y0+(i%cols)*10;h+=askerFig(cx,cy,renk,sinif,cls);}return h;};
 const bizRenk='#2a4a8a',dRenk='#6a3a22';
 /* senin ordun */
 const pCls=an==='merkez'||an==='yedek'?'ilerle':'',sCls=an==='kanat'?'hucum':'';
 g+=`<g class="${pCls}">${kat(pN,128,62,bizRenk,'piyade','',6)}</g>`;
 g+=`<g>${kat(okN,70,64,bizRenk,'okcu','',5)}</g>`;
 g+=`<g class="${sCls}">${kat(Math.ceil(sN/2),120,50,bizRenk,'suvari','',1)}${kat(Math.floor(sN/2),120,128,bizRenk,'suvari','',1)}</g>`;
 if(sv.kendin)g+=`<g class="${pCls} kahraman"><g transform="translate(152 92) scale(1.9) translate(-152 -92)"><rect x="150.2" y="88" width="3.6" height="6" rx="1" fill="#d4a84b"/><circle cx="152" cy="86.3" r="1.7" fill="#e8c39e"/><path d="M154.5 94 V80" stroke="#3a2a1a" stroke-width=".6"/><path d="M154.5 80 h5 l-1.5 1.5 1.5 1.5 h-5z" fill="#b3261e"/></g></g>`;
 if(an&&sv.sonKayip){const nk=Math.min(10,Math.max(1,Math.round(sv.sonKayip/1.4)));for(let i=0;i<nk;i++)g+=askerFig(146+(i%2)*6,60+i*8,bizRenk,'piyade','dus',`animation-delay:${(1.2+i*0.07).toFixed(2)}s`);}
 if(an==='yedek')g+=`<g class="yedekgel">${kat(6,40,70,bizRenk,'piyade','',3)}</g>`;
 if(an==='pusu')g+=`<g class="pusucik">${kat(6,200,22,bizRenk,'piyade','',3)}</g>`;
 /* düşman */
 let dh='';for(let i=0;i<ilkD;i++){const cx=200+Math.floor(i/7)*9+(i%2)*2,cy=60+(i%7)*10;const dus=i>=dN;dh+=askerFig(cx,cy,dRenk,'piyade',dus?(an?'dus':'olu'):'',dus&&an?`animation-delay:${(1+(i%6)*0.08).toFixed(2)}s`:'');}
 g+=`<g class="${an&&(sv.sonNiyet==='hucum'||sv.sonNiyet==='kanat')?'dsaldir':an==='merkez'?'karsila':''}">${dh}</g>`;
 if(an&&sv.sonNiyet==='ok'){for(let i=0;i<20;i++){const x0=236+(i%4)*5,y0=56+(i%6)*4,dx=-(130+((i*37)%40)),dy=((i*13)%40)-14;g+=`<line class="ok" x1="-4" y1="0" x2="4" y2="0" transform="translate(${x0} ${y0})" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${(0.3+i*0.045).toFixed(2)}s" stroke="#3a0a06" stroke-width="1.3"/>`;}}
 /* bayraklar */
 g+=`<g class="bayrak"><line x1="140" y1="40" x2="140" y2="60" stroke="#3a2a1a"/><path d="M140 40 h12 l-3 3 3 3 h-12z" fill="#b3261e"/></g><g class="bayrak"><line x1="262" y1="40" x2="262" y2="60" stroke="#3a2a1a"/><path d="M262 40 h-12 l3 3 -3 3 h12z" fill="#3a3a3a"/></g>`;
 /* ok yağmuru */
 if(an==='okcu'||an==='pusu'){for(let i=0;i<26;i++){const x0=68+(i%4)*5,y0=56+(i%6)*4,dx=150+((i*37)%40),dy=((i*13)%40)-14;g+=`<line class="ok" x1="-4" y1="0" x2="4" y2="0" transform="translate(${x0} ${y0})" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${(i*0.045).toFixed(2)}s" stroke="#1a0f08" stroke-width="1.3"/>`;}}
 if(an)g+=Array.from({length:5},(_,i)=>`<ellipse class="toz" cx="${170+i*10}" cy="${70+i*12}" rx="14" ry="6" fill="#d8c8a0" style="animation-delay:${(0.8+i*0.1).toFixed(2)}s"/>`).join('');
 if(an==='merkez'||an==='kanat'||an==='yedek')g+=Array.from({length:8},(_,i)=>`<circle class="kv3" cx="${190+(i%3)*6}" cy="${52+i*7}" r="1.6" fill="#ffd27a" style="animation-delay:${(1+i*0.07).toFixed(2)}s"/>`).join('');
 return `${ciplak?'':oranBarHTML(sv)}<svg viewBox="0 0 320 150" class="savasalan"${ciplak?' preserveAspectRatio="xMidYMid slice"':''}><defs>${boyaDefs('sa',320,150,{sc:2})}</defs><g transform="translate(160 75) scale(1.02) translate(-160 -75)"><g filter="url(#sab)">${araziSVG(A)}</g></g>${g}<rect width="320" height="150" fill="url(#sa_vg)"/>${boyaUst('sa',320,150,{doku:.15,vin:.3})}</svg>`;}

/* ================= RASTGELE RÜYALAR ================= */
const RUYALAR={
 anne:{baslik:'Annen',fig:'kadin',satir:['Ocağın başında annen oturuyor; saçları hep olduğu gibi örülü.','“Ellerin büyümüş, oğlum. Ama yüreğin hâlâ o saman yığınının altında saklanıyor.”','“İntikam seni de yakmasın. Bizi yaşatmak istiyorsan, iyi bir insan ol.”'],etki:()=>{S.asker.moral=clamp(S.asker.moral+5,0,100);return 'Gözlerin yaşlı uyandın; içinde garip bir huzur var. (Ordunun morali +5)';}},
 kurt:{baslik:'Boz kurt',fig:'kurt',satir:['Karlı bir bozkırdasın. Uzakta gümüş tüylü bir boz kurt seni bekliyor.','Kurt bir tepeye tırmanıyor, dönüp sana bakıyor. Peşinden gidiyorsun.','Tepeden bakınca bütün yollar ayaklarının altında; hangisinin nereye çıktığını biliyorsun.'],etki:()=>{kazan('izsurme',12);kazan('binicilik',8);return 'Uyandığında yolları rüyada görmüş gibisin. (İz sürme ve binicilik gelişti)';}},
 savas:{baslik:'Kızıl gök',fig:'savas',satir:['Gök kızıl. Binlerce atlı bir ovada karşı karşıya duruyor.','Davullar susuyor. Herkes sana bakıyor; emri sen vereceksin.','Elini kaldırıyorsun ve uyanıyorsun.'],etki:()=>{kazan('taktik',12);return 'Kalbin hızla çarparak uyandın. (Taktik gelişti)';}},
 hazine:{baslik:'Altın kuyu',fig:'yasli',satir:['Kuru bir kuyunun dibinde bir şey parlıyor.','Yaşlı adam yine orada: “Altın yerin altında değil evlat, yolların üstünde. Benim çağımda da ipek, Tabgaç’tan kervanlarla gelirdi. Ucuz al, pahalı sat.”','Gülüyor ve kayboluyor.'],etki:()=>{kazan('ticaret',12);return 'Uyandığında aklında fiyatlar dönüyor. (Ticaret gelişti)';}}
};
function ruyaFig(f){if(f==='kadin')return `<g class="yasli"><ellipse cx="160" cy="150" rx="24" ry="5" fill="#000" opacity=".35"/><path d="M144 150 Q146 104 160 96 Q174 104 176 150Z" fill="#7a2e4a"/><circle cx="160" cy="86" r="9" fill="#ecc9a6"/><path d="M150 84 Q150 70 160 70 Q170 70 170 84 Q172 104 166 112 L160 100 L154 112 Q148 104 150 84Z" fill="#e8e0d0" opacity=".9"/></g>`;
 if(f==='kurt')return `<g class="yasli"><path d="M130 140 Q134 118 150 116 L176 114 Q188 106 192 98 L196 106 Q200 104 200 112 L190 120 Q186 140 182 142 L178 128 Q160 132 148 128 L144 142Z" fill="#c8ccd4"/><circle cx="194" cy="104" r="1.2" fill="#ffd27a"/></g>`;
 if(f==='savas')return `<g class="yasli">${Array.from({length:12},(_,i)=>`<path d="M${70+i*16} 140 l3 -12 l3 12z" fill="#1a0f12"/>`).join('')}</g>`;
 return `<g class="yasli"><path d="M146 150 L150 92 Q160 84 170 92 L174 150 Z" fill="#d9d4c4"/><circle cx="160" cy="82" r="9" fill="#e8c9a8"/><path d="M151 84 Q160 110 169 84 Q160 92 151 84Z" fill="#f4f1ea"/><line x1="178" y1="70" x2="182" y2="150" stroke="#6b4a2a" stroke-width="3"/></g>`;}
function ruyaSvg(fig){return `<svg viewBox="0 0 320 170" class="ruyasvg"><defs><radialGradient id="rgk2" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="${fig==='savas'?'#6a1f1f':'#3a3f7a'}"/><stop offset="1" stop-color="#0a0b1e"/></radialGradient></defs><rect width="320" height="170" fill="url(#rgk2)"/>${Array.from({length:30},(_,i)=>`<circle class="yld" style="animation-delay:${(i%7)*0.4}s" cx="${(i*83)%320}" cy="${(i*37)%90}" r="${i%4?0.7:1.3}" fill="#fff"/>`).join('')}${ruyaFig(fig)}<ellipse class="sis" cx="80" cy="152" rx="140" ry="16" fill="#cfd8ff" opacity=".16"/><ellipse class="sis2" cx="240" cy="162" rx="150" ry="14" fill="#cfd8ff" opacity=".12"/></svg>`;}
function rastgeleRuya(){let l=Object.keys(RUYALAR);if(S.intikam&&S.intikam.bitti)l=l.filter(k=>k!=='anne');return rnd(l);}
function ruyaRastHTML(){const R=RUYALAR[S.ruya.tip];return `<div class="win ruya"><h3>❖ Rüya · ${R.baslik}</h3>${ruyaSvg(R.fig)}<div class="tx">${R.satir.map((t,i)=>`<p class="rsatir" style="animation-delay:${(1.5+i*2.4).toFixed(1)}s">${t}</p>`).join('')}</div><div class="chips"><button class="go rsatir" style="animation-delay:${(1.8+R.satir.length*2.4).toFixed(1)}s" data-a="ruyaRastUyan">Uyan</button></div></div>`;}

/* ================= GERÇEKÇİ ARAZİ ================= */
function araziSVG(A){const L=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');const R=i=>((i*9301+49297)%233280)/233280;
 const gok=`<linearGradient id="sa_gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${A==='orman'?'#9fb8c8':'#8fb4d8'}"/><stop offset="1" stop-color="#e9dcc0"/></linearGradient>`;
 const yer={ova:['#a4ad62','#6f7f3a'],tepe:['#9aa060','#5f6a34'],orman:['#7f9a52','#3f5a2a'],gecit:['#8e9258','#5c6234']}[A];
 let d=`<defs>${gok}<linearGradient id="sa_yer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${yer[0]}"/><stop offset="1" stop-color="${yer[1]}"/></linearGradient>
 <linearGradient id="sa_dag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a8e9a"/><stop offset="1" stop-color="#5a5e66"/></linearGradient>
 <linearGradient id="sa_kaya" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a8a6e"/><stop offset=".55" stop-color="#7a6a50"/><stop offset="1" stop-color="#4a3e2e"/></linearGradient>
 <linearGradient id="sa_tepe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a8b06a"/><stop offset=".5" stop-color="#76843e"/><stop offset="1" stop-color="#3a4620"/></linearGradient><linearGradient id="sa_duv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e5e48"/><stop offset=".7" stop-color="#4a3c2c"/><stop offset="1" stop-color="#2a2016"/></linearGradient><linearGradient id="sa_duv2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#5e5040"/><stop offset=".7" stop-color="#3e3224"/><stop offset="1" stop-color="#9a8462"/></linearGradient>
 <radialGradient id="sa_vg"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient></defs>`;
 let g=`<rect width="320" height="38" fill="url(#sa_gok)"/>`;
 /* uzak dağlar */
 const DG=sirt(38,320,30,12,hsh('sadag'+A),1);const uzak=A==='tepe'||A==='gecit'?`<path d="${DG.d}" fill="url(#sa_dag)" opacity=".88"/>${DG.p.filter((q,i)=>i%2&&q[1]<24).map(q=>`<path d="M${(q[0]-7).toFixed(1)} ${(q[1]+6).toFixed(1)} Q${(q[0]-2).toFixed(1)} ${q[1].toFixed(1)} ${q[0].toFixed(1)} ${(q[1]+.4).toFixed(1)} Q${(q[0]+3).toFixed(1)} ${q[1].toFixed(1)} ${(q[0]+8).toFixed(1)} ${(q[1]+7).toFixed(1)} Q${q[0].toFixed(1)} ${(q[1]+4).toFixed(1)} ${(q[0]-7).toFixed(1)} ${(q[1]+6).toFixed(1)}Z" fill="#f4f6fa" opacity=".9"/>`).join('')}`
  :`<path d="M0 38 Q40 26 80 32 T160 28 T240 31 T320 27 V38Z" fill="#7d93a0" opacity=".7"/>`;
 g+=uzak+`<rect y="36" width="320" height="114" fill="url(#sa_yer)"/>`;
 /* çimen dokusu */
 g+=L(90,i=>{const x=R(i)*320,y=40+R(i+300)*108,h=1.5+R(i+600)*2.5;return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l-1 -${h.toFixed(1)} M${(x+1.2).toFixed(1)} ${y.toFixed(1)} l.6 -${(h*1.2).toFixed(1)}" stroke="${y>100?'#4a5a28':'#6a7a3a'}" stroke-width=".6" opacity=".7"/>`;});
 if(A==='ova'){g+=`<path d="M0 98 Q120 90 180 100 T320 96" fill="none" stroke="#b8a878" stroke-width="5" opacity=".55"/>`+L(5,i=>{const x=20+i*70+R(i)*20,y=44+R(i+9)*6;return `<rect x="${x}" y="${y-8}" width="1.6" height="8" fill="#4a3424"/><ellipse cx="${x+0.8}" cy="${y-10}" rx="5" ry="4" fill="#4f6a2e"/><ellipse cx="${x-0.5}" cy="${y-11}" rx="2.5" ry="2" fill="#6f8a3e"/>`;})+L(30,i=>`<path d="M${(R(i+50)*320).toFixed(0)} ${(110+R(i+80)*38).toFixed(0)} q1 -5 2 0" stroke="#c9b06a" stroke-width=".8" fill="none"/>`);}
 if(A==='tepe'){g+=`<path d="M0 150 L0 58 Q44 40 86 50 Q124 60 146 100 Q160 128 172 150Z" fill="url(#sa_tepe)"/><path d="M86 50 Q124 60 146 100 Q160 128 172 150 L150 150 Q140 118 124 92 Q108 66 86 50Z" fill="#2e3818" opacity=".35"/><path d="M0 58 Q44 40 86 50 Q124 60 146 100" fill="none" stroke="#d4d8a0" stroke-width="1.4" opacity=".6"/>`+L(9,i=>{const x=10+i*14+R(i)*6,y=70+R(i+4)*50;return `<ellipse cx="${x+7}" cy="${y-2}" rx="7" ry="3.6" fill="#7a7466"/><ellipse cx="${x+5.5}" cy="${y-3.2}" rx="4" ry="2" fill="#b8b2a4"/>`;})+L(4,i=>`<rect x="${20+i*28}" y="${54+i*4}" width="1.4" height="6" fill="#3a2a1a"/><circle cx="${20.7+i*28}" cy="${52+i*4}" r="3.5" fill="#3f5a2a"/>`)+`<path d="M220 150 Q246 118 290 112 Q314 112 320 118 V150Z" fill="#5e6a32" opacity=".85"/>`;}
 if(A==='gecit'){let ust='M0 36',alt='M0 150';for(let x=0;x<=320;x+=10){const k=Math.abs(160-x)/9;ust+=` L${x} ${(62+k+(x%30===0?7:x%20===0?-3:2)).toFixed(0)}`;alt+=` L${x} ${(124-k+(x%30===10?-6:x%20===0?3:0)).toFixed(0)}`;}ust+=' L320 36Z';alt+=' L320 150Z';
  g+=`<path d="M0 104 Q80 98 160 106 T320 100" fill="none" stroke="#5a8aa8" stroke-width="4" opacity=".75"/><path d="M0 104 Q80 98 160 106 T320 100" fill="none" stroke="#d8eef8" stroke-width="1" opacity=".7"/><path d="${ust}" fill="url(#sa_duv)"/><path d="${alt}" fill="url(#sa_duv2)"/>`+L(16,i=>`<path d="M${i*20+R(i)*8} 38 l${(R(i+5)-0.5)*6} ${18+R(i+9)*14}" stroke="#2e241a" stroke-width=".8" opacity=".5"/><path d="M${i*20+R(i+20)*8} 148 l${(R(i+25)-0.5)*6} ${-14-R(i+29)*10}" stroke="#2e241a" stroke-width=".8" opacity=".5"/>`)+L(12,i=>`<ellipse cx="${i*28+R(i)*10+5}" cy="${R(i+3)>0.5?70:116}" rx="5.5" ry="2.8" fill="#9a8a6a"/><ellipse cx="${i*28+R(i)*10+4}" cy="${(R(i+3)>0.5?70:116)-1}" rx="3" ry="1.4" fill="#c4b494"/>`)+`<path d="${ust}" fill="none" stroke="#c4b08a" stroke-width=".8" opacity=".4"/>`;}
 if(A==='orman'){const agac=(x,y,s,koy)=>koy?`<rect x="${x-0.8*s}" y="${y-1}" width="${1.6*s}" height="${3.5*s}" fill="#3a2414"/><path d="M${x} ${y} Q${x-7*s} ${y+.5} ${x-5.5*s} ${y-4*s} Q${x-6.5*s} ${y-5*s} ${x-4*s} ${y-8*s} Q${x-4.6*s} ${y-9*s} ${x-2.4*s} ${y-12*s} Q${x-1*s} ${y-16*s} ${x} ${y-18*s} Q${x+1*s} ${y-16*s} ${x+2.4*s} ${y-12*s} Q${x+4.6*s} ${y-9*s} ${x+4*s} ${y-8*s} Q${x+6.5*s} ${y-5*s} ${x+5.5*s} ${y-4*s} Q${x+7*s} ${y+.5} ${x} ${y}Z" fill="#2a4a2e"/><path d="M${x} ${y-18*s} Q${x+1*s} ${y-16*s} ${x+2.4*s} ${y-12*s} Q${x+4.6*s} ${y-9*s} ${x+4*s} ${y-8*s} Q${x+6.5*s} ${y-5*s} ${x+5.5*s} ${y-4*s} Q${x+7*s} ${y+.5} ${x} ${y}Z" fill="#14281a" opacity=".55"/><path d="M${x-1.5*s} ${y-12*s} Q${x-2.5*s} ${y-9*s} ${x-3.4*s} ${y-7*s}" stroke="#4a7a46" stroke-width="${.8*s}" fill="none" opacity=".7"/>`
   :`<rect x="${x-0.9*s}" y="${y-6*s}" width="${1.8*s}" height="${9*s}" fill="#4a3020"/><circle cx="${x}" cy="${y-10*s}" r="${7*s}" fill="#3f6a30"/><circle cx="${x-3*s}" cy="${y-12*s}" r="${4*s}" fill="#5a8a3e"/><circle cx="${x+3*s}" cy="${y-8*s}" r="${4.5*s}" fill="#2f5426"/>`;
  g+=`<rect y="36" width="320" height="18" fill="#2a4a2a" opacity=".6"/>`+L(26,i=>agac(i*12.5+R(i)*6,44+R(i+40)*8,0.8+R(i+90)*0.4,i%3!==0))+L(22,i=>agac(i*15+R(i+11)*8,150+R(i+70)*2,1.2+R(i+5)*0.5,i%2===0))+`<rect y="36" width="320" height="114" fill="#0a1a08" opacity=".12"/>`;}
 if(A==='gecit'){const duvar=(ust)=>{const y0=ust?36:150,dir=ust?1:-1;let p=`M0 ${y0}`;for(let x=0;x<=320;x+=16){const yy=y0+dir*(ust?20:20)+dir*((x/16)%3===0?8:((x/16)%3===1?2:5))+dir*Math.abs(160-x)/20;p+=` L${x} ${yy.toFixed(0)}`;}p+=` L320 ${y0}Z`;return `<path d="${p}" fill="url(#sa_kaya)"/>`+L(6,i=>`<path d="M0 ${y0+dir*(6+i*3)} Q160 ${y0+dir*(10+i*3)} 320 ${y0+dir*(6+i*3)}" fill="none" stroke="#3a2e20" stroke-width=".6" opacity=".35"/>`);};
  g+=duvar(true)+duvar(false)+`<path d="M0 104 Q80 98 160 106 T320 100" fill="none" stroke="#6a9ab8" stroke-width="3" opacity=".7"/><path d="M0 104 Q80 98 160 106 T320 100" fill="none" stroke="#cfe6f4" stroke-width="1" opacity=".6"/>`+L(10,i=>`<ellipse cx="${34+i*30}" cy="${(R(i+3)>0.5?65:123)}" rx="4.5" ry="2.4" fill="#8a7a60"/>`);}
 return d+g;}
function oranBarHTML(sv){const p=sv.bitti?(sv.sonuc==='zafer'?100:0):kazanmaOrani(sv);
 return `<div class="oranbar"><div class="obust"><span>🛡 Sen %${p}</span><span class="note">Kazanma ihtimali${sv.bitti?'':' (tahmini)'}</span><span>%${100-p} ${esc(sv.dusman.ad)} ⚔</span></div><div class="obar"><i style="width:${p}%"></i></div></div>`;}

/* ================= KIYAFET, MANKEN, DÜĞÜN ================= */
const KIYAFET={
 entari:{e:'Köylü entarisi',k:'Köylü entarisi',renk:'#8a7a5a',hit:0,b:0},
 kaftan:{e:'Tüccar kaftanı',k:'Yün ferace',renk:'#2f6a4a',hit:3,b:60},
 sipahi:{e:'Sipahi kaftanı',k:'Kadife kaftan',renk:'#8a1f1f',hit:6,b:180},
 ipek:{e:'İpek düğün kaftanı',k:'İpek gelinlik',renk:'#c9a24a',hit:8,b:400,dugun:true},
 samur:{e:'Samur kürklü kaftan',k:'Samur kürklü ferace',renk:'#3a2a6a',hit:12,b:1200,kurk:true}
};
const kiyAd=k=>KIYAFET[k][S.cins==='kadin'?'k':'e'];
function oyuncuPortre(ruh,uid){const K=KIYAFET[S.donanim.kiyafet||'entari'];return portre({tip:S.cins==='kadin'?'kiz':'delikanli',kul:S.civ?S.civ.k:'osm',seed:'oyuncu-'+S.ad,ruh:ruh||'notr',elb:K.renk,uid:uid||'o'});}
function dugunHTML(){const D=S.dugun,k=S.kisiler.find(x=>x.id===D.es);const ptip=k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli';
 const fener=Array.from({length:14},(_,i)=>`<span class="fener" style="left:${(i*7.3)%100}%;animation-delay:${(i*0.37)%4}s"></span>`).join('');
 return `<div class="win dugun"><h3>❖ Düğün · ${esc(k.ad)}</h3><div class="dugunsahne">${fener}<div class="ciftler"><div>${oyuncuPortre('mutlu','d1')}<div class="dad">${esc(S.ad)}<small>${kiyAd(S.donanim.kiyafet||'entari')}</small></div></div><div class="kalp">❤</div><div>${portre({tip:ptip,yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:'mutlu',elb:k.cins==='k'?'#b3263e':'#8a1f1f',uid:'d2'})}<div class="dad">${esc(k.ad)}<small>${esc(k.kim)}</small></div></div></div></div>
 <div class="tx"><p>Davullar, zurnalar çalıyor; ${CITIES[k.sehir].ad} meydanında kazanlar kaynıyor. ${D.ipek?'İpek düğün kıyafetinle göz kamaştırdın; misafirler adını dilden dile dolaştırıyor.':'Herkes yeni çiftin mutluluğuna kadeh kaldırıyor.'}</p><p class="olay">${esc(D.m)}</p></div><div class="chips"><button class="go" data-a="dugunKapat">Devam et</button></div></div>`;}

/* ================= RENDER ================= */
function render(){
 const e={baslangic:ekranBaslangic,medeniyet:window.ekranMedeniyet,kimlik:ekranKimlik,koken:window.ekranKoken,cocuk:ekranCocuk,hikaye:ekranHikaye,ozet:ekranOzet,oyun:ekranOyun}[S.ekran]||ekranBaslangic;
 if(S&&S.ekran==='oyun'&&S.aktif&&S.aktif.durdu&&!S.aktif.bekle218&&!S.kov218&&!S.kr226&&!S.enc&&!S.savas&&!S.esirSecim&&!S.duello&&!S.mola&&!S.yerOlay&&!S.kusatma&&!S.olum&&!S.hikayeKart&&!S.dugun&&!S.ruya&&!S.parsomen){S.aktif.durdu=false;setTimeout(zamanla,0);}
 if(S&&S.ekran==='oyun'&&S.ceteler)ceteSenkron();
 if(S&&S.ekran==='oyun'){lordUygula();rehberKontrol();kilitKontrol();if(S.intikam&&S.intikam.bitti&&!S.hikayeAcildi)hikayeKontrol();}
 $('#app').innerHTML=e();
 harKaydir();
}
function hata(m){const h=$('#hata');if(h)h.textContent=m;}
/* ================= ADIM 23: MEDENİYET ÖZELLİKLERİ, İSİMLER, DÜNYA AKIŞI, YENİ ENVANTER ================= */
Object.assign(SLOTAD,{bas:'Miğfer',kafa:'Başlık',kiyafet:'Üstlük',alt:'Şalvar',ayak:'Ayakkabı'});
const ZIRH_EK={deribas:[3,2,1],migfer:[8,7,2],tolga:[13,12,3],kece:[5,7,2],zincir:[16,9,4],pullu:[24,20,6],cicak:[17,16,3],korazin:[20,17,5],krug:[30,28,8],derikol:[2,1,1],demirkol:[5,4,1],dizcek:[4,4,2]};
for(const k in ZIRH_EK){const [a,b,c]=ZIRH_EK[k];Object.assign(ZIRHLAR[k],{kes:a,del:b,ag:c});}
Object.assign(ZIRHLAR,{
 kulahhud:{ad:'Kulahhud (Safevi miğferi)',slot:'bas',z:16,b:300,kul:'saf',kes:17,del:13,ag:2},
 cahar:{ad:'Çahar-âyine (dört ayna)',slot:'govde',z:27,b:720,kul:'saf',kes:28,del:24,ag:5},
 bazuband:{ad:'Bazuband kolçak',slot:'kol',z:8,b:190,kul:'saf',kes:9,del:6,ag:1},
 safdiz:{ad:'Safevi dizliği',slot:'bacak',z:7,b:170,kul:'saf',kes:7,del:6,ag:2},
 armet:{ad:'Armet şövalye miğferi',slot:'bas',z:21,b:560,kul:'fra',buyuk:1,kes:22,del:20,ag:4},
 jandarm:{ad:'Jandarm levha zırhı',slot:'govde',z:34,b:1500,kul:'fra',buyuk:1,kes:36,del:32,ag:10},
 levhadiz:{ad:'Levha bacaklık',slot:'bacak',z:9,b:260,kul:'fra',kes:10,del:9,ag:3},
 karacena:{ad:'Karacena hüsar zırhı',slot:'govde',z:28,b:900,kul:'leh',kes:29,del:22,ag:7},
 sisak:{ad:'Şişak miğferi',slot:'bas',z:15,b:320,kul:'leh',kes:15,del:14,ag:3},
 bekhter:{ad:'Bekhter pullu zırh',slot:'govde',z:22,b:520,kul:'mos',kes:23,del:17,ag:6},
 morion:{ad:'Morion miğferi',slot:'bas',z:12,b:210,kul:'alm',kes:12,del:12,ag:2},
 celata:{ad:'Celata miğferi',slot:'bas',z:13,b:240,kul:['ven','ita'],kes:13,del:13,ag:2},
 brigandin:{ad:'Brigandin',slot:'govde',z:18,b:380,kul:['ven','ita'],kes:18,del:15,ag:4}
});
Object.keys(KIYAFET).forEach(k=>KIYAFET[k].slot='kiyafet');
Object.assign(KIYAFET,{
 safkaba:{slot:'kiyafet',e:'Safevi kabası',k:'Safevi ipek kabası',renk:'#1f7a7a',hit:7,b:240,kul:'saf'},
 cekmen:{slot:'kiyafet',e:'Tatar çekmeni',k:'Tatar kaftanı',renk:'#6a4a2a',hit:4,b:110,kul:'kir'},
 dublet:{slot:'kiyafet',e:'Yırtmaçlı Landsknecht dubleti',k:'Kadife Alman elbisesi',renk:'#b0302a',hit:9,b:260,kul:'alm',desen:'yirtmac'},
 patrisyen:{slot:'kiyafet',e:'Kürklü patrisyen cüppesi',k:'Kürklü patrisyen elbisesi',renk:'#1c1c2c',hit:13,b:640,kul:'alm',kurk:true},
 toga:{slot:'kiyafet',e:'Venedik togası',k:'Venedik ipek elbisesi',renk:'#7a1a1a',hit:10,b:420,kul:'ven'},
 kadife:{slot:'kiyafet',e:'Floransa kadifesi',k:'Floransa kadife elbise',renk:'#5a1a4a',hit:11,b:480,kul:'ita'},
 pourpoint:{slot:'kiyafet',e:'İpek pourpoint',k:'Fransız saray elbisesi',renk:'#2a3a7a',hit:10,b:420,kul:'fra'},
 kontus:{slot:'kiyafet',e:'Kontuş',k:'Kontuş elbise',renk:'#8a1f2a',hit:9,b:300,kul:'leh'},
 boyar:{slot:'kiyafet',e:'Boyar kürkü',k:'Kürklü sarafan',renk:'#4a2a1a',hit:12,b:700,kul:'mos',kurk:true},
 takke:{slot:'kafa',e:'Keçe takke',k:'Yemeni',renk:'#7a2a2a',hit:1,b:12,sekil:'takke'},
 sarik:{slot:'kafa',e:'Beyaz sarık',k:'İpek yazma',renk:'#efe6d2',hit:3,b:45,kul:'osm',sekil:'sarik'},
 kavuk:{slot:'kafa',e:'Kallavi kavuk',k:'İncili hotoz',renk:'#f4efe2',hit:6,b:160,kul:'osm',sekil:'kavuk'},
 tac:{slot:'kafa',e:'Kızılbaş tâcı',k:'Safevi örtüsü',renk:'#b3261e',hit:5,b:90,kul:'saf',sekil:'tac'},
 bere:{slot:'kafa',e:'Kadife bere',k:'İncili file',renk:'#2a1a3a',hit:4,b:70,kul:['ven','ita'],sekil:'bere'},
 lsapka:{slot:'kafa',e:'Tüylü Landsknecht şapkası',k:'Tüylü kadın şapkası',renk:'#b0302a',hit:7,b:120,kul:'alm',sekil:'tuylu'},
 kalpak:{slot:'kafa',e:'Samur kalpak',k:'Kokoşnik',renk:'#3a2a1a',hit:6,b:200,kul:'mos',sekil:'kalpak',kurk:true},
 kolpak:{slot:'kafa',e:'Tüylü kołpak',k:'Tüylü başlık',renk:'#8a1f2a',hit:5,b:110,kul:'leh',sekil:'kolpak'},
 toque:{slot:'kafa',e:'Kadife toque',k:'Fransız başlığı',renk:'#151515',hit:6,b:120,kul:'fra',sekil:'bere'},
 bork:{slot:'kafa',e:'Kürk börk',k:'Kürk börk',renk:'#5a3a22',hit:3,b:50,kul:'kir',sekil:'kalpak',kurk:true},
 salvar:{slot:'alt',e:'Bez şalvar',k:'Bez şalvar',renk:'#6a5a3a',hit:0,b:0},
 cuha:{slot:'alt',e:'Çuha şalvar',k:'Çuha şalvar',renk:'#2a3a5a',hit:2,b:35},
 ipekcorap:{slot:'alt',e:'İpek çorap, kısa pantolon',k:'İpek iç etek',renk:'#c9a24a',hit:4,b:120,kul:['ven','ita','fra']},
 pluder:{slot:'alt',e:'Kabarık pluderhose',k:'Kabarık etek',renk:'#b0302a',hit:5,b:140,kul:'alm',desen:'kabarik'},
 carik:{slot:'ayak',e:'Çarık',k:'Çarık',renk:'#5a3a22',hit:0,b:0},
 cizme:{slot:'ayak',e:'Deri çizme',k:'Deri çizme',renk:'#3a2414',hit:1,b:40},
 mest:{slot:'ayak',e:'Sarı mest',k:'Sarı mest',renk:'#d4a84b',hit:2,b:70,kul:'osm'},
 sahtiyan:{slot:'ayak',e:'Kırmızı sahtiyan çizme',k:'Kırmızı sahtiyan çizme',renk:'#9a1f1f',hit:4,b:150,kul:['leh','kir','mos']}
});
const GIYSI_SLOT=['kafa','kiyafet','alt','ayak'],GIYSI_VARS={kiyafet:'entari',alt:'salvar',ayak:'carik',kafa:null};
const kulVar=(x,c)=>!x.kul||(Array.isArray(x.kul)?x.kul.includes(SEHIR_KULTUR(c)):x.kul===SEHIR_KULTUR(c));
const kulEtiket=x=>!x.kul?'':(Array.isArray(x.kul)?x.kul:[x.kul]).map(k=>KUL_AD[k]).join(', ');
const KUL_OZ={
 osm:{i:'🗡',ad:'Kılıç ustaları',m:'Demircide dövülen kılıç, pala ve yatağanın kalitesi +10; kılıç tavanı da 10 yükselir. Terzide sarık, kavuk ve mest.'},
 alm:{i:'🧵',ad:'Terziler loncası',m:'Terzide en gösterişli Avrupa kıyafetleri (dublet, patrisyen cüppesi, pluderhose); bütün kıyafetler %15 ucuz.'},
 saf:{i:'🛡',ad:'Zırh ustaları',m:'Zırhçıda Safevi zırhları (çahar-âyine, kulahhud, bazuband); bütün zırhlar %20 ucuz.'},
 ven:{i:'⚖',ad:'Tüccar cumhuriyeti',m:'Pazarda alış-satış farkı %40 daha dar; toga, bere, celata ve brigandin burada.'},
 mos:{i:'🦊',ad:'Kürkçüler',m:'Kürk ve kürklü kıyafetler %25 ucuz; boyar kürkü, samur kalpak ve bekhter zırhı.'},
 kir:{i:'🐎',ad:'Bozkır atları',m:'Binek atı, yük beygiri ve katır %30 ucuz; Tatar çekmeni ve kürk börk.'},
 ita:{i:'🤺',ad:'Eskrim okulları',m:'Dövüş dersleri %40 ucuz; Floransa kadifesi, celata ve brigandin.'},
 fra:{i:'🏰',ad:'Şövalye zırhçıları',m:'Zırhçıda armet miğferi, levha bacaklık ve jandarm levha zırhı; terzide ipek pourpoint.'},
 leh:{i:'🪽',ad:'Hüsar atölyeleri',m:'Zırhçıda karacena hüsar zırhı ve şişak; atlar %15 ucuz; kontuş ve kołpak.'}};
function kulOzHTML(c){const O=KUL_OZ[SEHIR_KULTUR(c)];return O?`<div class="kuloz">${O.i} <b>${KUL_AD[SEHIR_KULTUR(c)]} özelliği · ${O.ad}</b><small>${O.m}</small></div>`:'';}
function marjC(c){return marj()*(SEHIR_KULTUR(c)==='ven'?0.6:1)*Z().marj;}
function alisCarpan(c,g){const k=SEHIR_KULTUR(c),M=MALLAR[g]||{};if(M.kat==='hayvan')return k==='kir'?0.7:k==='leh'?0.85:1;if(g==='kurk'&&k==='mos')return 0.75;return 1;}
function alis1(c,g){return Math.max(1,Math.ceil(fiyat(c,g)*(1+marjC(c))*alisCarpan(c,g)));}
function satis1(c,g){return Math.max(1,Math.floor(fiyat(c,g)*(1-marjC(c))));}
function silahKalite(t,m){const M=madenli(t)?MADEN[m||'demir']:{bonus:0,cap:100};const osm=S&&S.sehir&&SEHIR_KULTUR(S.sehir)==='osm'&&['kilic','pala','yatagan'].includes(t)?10:0;return clamp(Math.round(30+(S.beceri.zanaat-SILAHLAR[t].zor)*0.07+M.bonus+osm),5,Math.min(100,M.cap+osm));}
function egitimUcret(k,n){let u=0;for(let i=0;i<n;i++)u+=egitimFiyat(S.beceri[k]+i);if(k==='dovus'&&S.sehir&&SEHIR_KULTUR(S.sehir)==='ita')u=Math.round(u*0.6);return u;}
function zirhFiyat(c,k){return Math.round(ZIRHLAR[k].b*Math.sqrt(fiyat(c,'demir')/18)*(SEHIR_KULTUR(c)==='saf'?0.8:1));}
function kiyFiyat(c,k){const K=KIYAFET[k],ku=SEHIR_KULTUR(c);return Math.round(K.b*Math.sqrt(fiyat(c,'kumas')/35)*(ku==='alm'?0.85:1)*(ku==='mos'&&K.kurk?0.75:1));}
const kiyHit=()=>Math.round(GIYSI_SLOT.reduce((a,s)=>a+(S.donanim[s]&&KIYAFET[S.donanim[s]]?KIYAFET[S.donanim[s]].hit:0),0)*0.6)+(S.temizGun!=null&&S.gun-S.temizGun<=3?4:0);
function yuk(){let y=0;for(const g in S.stok)y+=(S.stok[g]||0)*((MALLAR[g]||{w:0}).w);return Math.round(y+S.kiliclar.length*0.5+S.canta.reduce((a,k)=>a+((ZIRHLAR[k]&&ZIRHLAR[k].ag)||3),0)+(S.kiyafetler||[]).length*0.2);}

/* ---- kültüre göre isimler ---- */
const KUL_ISIM={
 osm:{y:['Kara Halil','Emine Hatun','Mustafa Çavuş'],h:['Eşkıya Yusuf','Haydut Kara Mehmed','Çete reisi Hasan','Yol kesen Ali','Deli Bekir'],a:['Kasabalı pehlivan','Yiğit Ahmed','Başpehlivan Kara Yusuf'],t:['Hacı Ömer','Bezzaz Davud','Tüccar Rıdvan','Kervanbaşı Yakub','Attar Salih'],s:['Asi sipahi Deli Hüsrev','Asi sipahi Kara Davud','Asi zaim Yahya Bey','Asi subaşı Kasım']},
 ven:{y:['Marco il Rosso','Lucia la Volpe','Cavaliere Bruno'],h:['Bandito Gaspare','Il Lupo','Masnadiero Rocco','Brigante Tonio'],a:['Lottatore del borgo','Spadaccino Fabio','Campione Ercole'],t:['Mercante Zorzi','Messer Alvise','Banchiere Contarini','Mercante Bembo'],s:['Capitano ribelle Ottavio','Condottiero rinnegato Sforzino','Corsaro Nicolò']},
 ita:{y:['Lorenzo il Nero','Caterina la Volpe','Cavaliere Orsini'],h:['Brigante Marco Sciarra','Il Lupo di Sabina','Masnadiero Pietro','Bandito Ghino'],a:['Lottatore del villaggio','Spadaccino Agrippa','Campione Achille Marozzo'],t:['Banchiere Strozzi','Mercante Rucellai','Messer Capponi','Setaiolo Bardi'],s:['Barone ribelle Colonna','Condottiero rinnegato Vitelli','Capobanda Ranuccio']},
 alm:{y:['Hans der Schwarze','Gretel Spürnase','Ritter Konrad'],h:['Raubritter Kunz','Wegelagerer Utz','Landsknecht Veit','Schnapphahn Jörg'],a:['Dorfringer Michel','Fechter Joachim','Fechtmeister Liechtenauer'],t:['Kaufmann Welser','Faktor der Fugger','Händler Paumgartner','Krämer Imhoff'],s:['Raubritter Götz','Bauernführer Jäcklein','Söldnerhauptmann Kaspar']},
 mos:{y:['Ivan Medved','Darya Volkova','Boyar Fyodor'],h:['Razboynik Styopka','Ataman Kudeyar','Brodyaga Grishka','Razboynik Vaska'],a:['Köy güreşçisi Mitka','Kulakçı Savva','Bogatır Ilya'],t:['Kupets Stroganov','Kupets Afanasy','Torgovets Lukyan','Kupets Nikitin'],s:['Asi boyar Kurbski','Kazak atamanı Ivan Koltso','Asi knez Shuisky']},
 kir:{y:['Kara Temir','Canike','Mirza Ahmet'],h:['Bozkır haydudu Kaplan','Nogay Arslan','Yol kesen Tokta','Kara Bora'],a:['Bozkır güreşçisi','Yiğit Tugay','Başpehlivan Batur'],t:['Tüccar Kemal','Kürkçü Mamay','Kervancı Aydar','Tuzcu Seyit'],s:['Asi mirza Kasım','Nogay beyi İsmail','Asi kalgay Adil']},
 saf:{y:['Kızılbaş Rüstem','Peri Hanım','Sipehsalar Behram'],h:['Yağmacı Ferhad','Dağlı Şeref','Haydut İsfendiyar','Yol kesen Nadir'],a:['Köy pehlivanı','Zurhane ustası Puryay','Pehlivan-ı Âzam Rüstem'],t:['Tâcir Mirza Kâsım','İpekçi Hacı Abbas','Bezzaz Nasır','Kervansaray sahibi Hüsrev'],s:['Asi han Ulame','Asi beg Sam Mirza','Kızılbaş reisi Tekelü']},
 fra:{y:['Jean le Noir','Margot la Rusée','Chevalier Gaspard'],h:['Brigand Guillot','Routier Pierre','Coupe-jarret Colin','Écorcheur Thibaut'],a:['Lutteur du village','Maître d\'armes Sainct-Didier','Champion Bayard le Jeune'],t:['Marchand Guillaume','Banquier Gadagne','Drapier Antoine','Soyeux Turquet'],s:['Seigneur rebelle de Montbrun','Capitaine huguenot La Noue','Baron des Adrets']},
 leh:{y:['Jan Zbój','Zofia Lisica','Rotmistrz Piotr'],h:['Zbójnik Maciek','Hajduk Wojtek','Rozbójnik Bartek','Opryszek Iwan'],a:['Wiejski zapaśnik','Szermierz Marcin','Mistrz Zawisza'],t:['Kupiec Boner','Ormianin Bogdan','Kupiec Seweryn','Kupiec Montelupi'],s:['Kozak buntownik Dmytro','Warchoł Stadnicki','Hetman zbuntowany Łaski']}};
const kulIsim=c=>KUL_ISIM[SEHIR_KULTUR(c)]||KUL_ISIM.osm;
function yoldasAday(c){const L=kulIsim(c).y,ind=(S.emlak||[]).some(e=>e.sehir===c&&e.tur==='han')?0.7:1;return ADAY_YOLDAS.map((a,i)=>Object.assign({},a,{ad:L[i],bedel:Math.round(a.bedel*ind)}));}
function haydutAdlar(){const c=(S.aktif&&S.aktif.to)||S.sehir;return kulIsim(c).h;}
function arenaAdla(){const L=kulIsim(S.sehir).a;ARENA.forEach((r,i)=>r.ad=L[i]);}
function yoldasHTML(){const A=yoldasAday(S.sehir),mesgul=!!S.aktif;const bos=A.map((a,i)=>[a,i]).filter(([a])=>!S.yoldas.some(y=>y.ad===a.ad));
 return `<div class="sec"><h4>🤝 Yoldaş arayanlar</h4><p class="note">En fazla 3 yoldaş. Günlük ücretlerini her gün ödersin; para biterse ayrılırlar. Her şehirde o diyarın insanları yoldaşlık arar.</p></div><div class="chips">`+
 (bos.map(([a,i])=>`<button class="chip" data-a="yoldasTut" data-i="${i}" ${S.para>=a.bedel&&S.yoldas.length<3&&!mesgul?'':'disabled'}>🤝 ${a.ad} · ${SKAD(a.uzm)}<small>${a.not} Katılım ${a.bedel} akçe, günde ${a.ucret} akçe.</small></button>`).join('')||'<p class="note">Buradaki herkes zaten yanında.</p>')+`</div>`;}

/* ---- dünya akışı: dünyada olup bitenler ---- */
const DUSMANLAR=[['osm','alm'],['osm','saf'],['osm','ven'],['osm','alm'],['osm','saf'],['mos','kir'],['mos','leh'],['fra','alm'],['fra','ita'],['kir','leh'],['osm','ita'],['mos','saf']];
const DOSTLAR=[['osm','fra'],['osm','kir'],['alm','ita'],['ven','ita'],['alm','leh'],['ven','alm']];
const kulSehir=k=>Object.keys(CITIES).filter(c=>CITY_EK[c].kul===k);
const lordAd=c=>CITY_EK[c].unvan+' '+CITY_EK[c].lord;
const erkekAd=k=>rnd((ADLAR.e[k]||ADLAR.e.osm||['Ali']));
function akisEkle(m,t){S.akis=[{gun:S.gun,m,t:t||'dunya'}].concat(S.akis||[]).slice(0,60);}
function akisUret(){const tur=rnd(['savas','savas','savas','kusatma','duello','duello','akin','korsan','dugun','olum','ticaret','isyan','salgin','zafer']);
 const [k1,k2]=rnd(DUSMANLAR),A=rnd(kulSehir(k1)),B=rnd(kulSehir(k2).sort((x,y)=>gunSayisi(A,x)-gunSayisi(A,y)).slice(0,2));if(!A||!B)return;
 const kaz=Math.random()<0.5?A:B,kay=kaz===A?B:A,koy=rnd(KOYLER[kay])[1],n=50+Math.floor(Math.random()*30)*20;
 let m;
 if(tur==='savas')m=`⚔ ${lordAd(A)} (${CITIES[A].ad}) ile ${lordAd(B)} (${CITIES[B].ad}) ${koy} yakınında çarpıştı. Meydan ${lordAd(kaz)} tarafında kaldı; ${n} kişi öldü.`;
 else if(tur==='kusatma')m=`🏰 ${lordAd(kaz)}, ${CITIES[kay].ad} topraklarındaki ${koy} palankasını kuşattı; ${Math.random()<0.5?'palanka on iki gün sonra düştü':'kuşatma kış gelince kaldırıldı'}.`;
 else if(tur==='duello'){const a1=erkekAd(CITY_EK[kaz].kul),a2=erkekAd(CITY_EK[kay].kul);m=`🗡 ${ekle(lordAd(kaz),'in')} sancaktarı ${a1}, iki ordu arasında ${CITIES[kay].ad} yiğidi ${a2} ile teke tek dövüştü ve onu öldürdü.`;}
 else if(tur==='akin'){const kr=Math.random()<0.5,ak=rnd(kr?kulSehir('kir'):['belgrad','budin','sofya','edirne']),hed=rnd(kr?kulSehir(rnd(['mos','leh'])):['viyana','prag','zara','lviv','krakow']);m=`🐎 ${CITIES[ak].ad} akıncıları ${ekle(CITIES[hed].ad,'in')} köylerine akın etti; ${rnd(KOYLER[hed])[1]} yakıldı, sürüler götürüldü.`;}
 else if(tur==='korsan'){const L=['venedik','zara','kandiye','izmir','selanik','cenova','napoli','marsilya','kahire'].filter(c=>CITIES[c]);const c=rnd(L);m=`⛵ ${rnd(['Cezayirli korsanlar','Malta şövalyeleri','Uskok korsanları','Turgut Reis\'in kadırgaları','Doria\'nın kalyonları'])} ${CITIES[c].ad} açıklarında yüklü bir gemiyi ele geçirdi.`;}
 else if(tur==='dugun'){const [d1,d2]=rnd(DOSTLAR),X=rnd(kulSehir(d1)),Y=rnd(kulSehir(d2));if(!X||!Y)return;m=`💍 ${ekle(lordAd(X),'in')} kızı ${rnd(ADLAR.k[CITY_EK[X].kul]||ADLAR.k.osm)}, ${ekle(lordAd(Y),'in')} yeğeniyle evlendi; iki hane arasında ittifak kuruldu.`;}
 else if(tur==='olum'){const c=rnd(Object.keys(CITIES));m=`✝ ${ekle(lordAd(c),'in')} yaşlı danışmanı ${erkekAd(CITY_EK[c].kul)} ${ekle(CITIES[c].ad,'da')} vefat etti; yerine kimin geçeceği konuşuluyor.`;}
 else if(tur==='ticaret'){const X=rnd(Object.keys(CITIES)),Y=rnd(Object.keys(CITIES).filter(c=>c!==X)),g=rnd(KOYLER[X])[0];m=`📦 ${rnd(kulIsim(X).t)} büyük bir kervanla ${ekle(CITIES[X].ad,'den')} ${ekle(CITIES[Y].ad,'ye')} ${MALLAR[g].ad.toLowerCase()} taşıdı.`;}
 else if(tur==='isyan'){const c=rnd(Object.keys(CITIES));m=`🔥 ${rnd(kulIsim(c).s)}, ${CITIES[c].ad} yakınında isyan etti; ${lordAd(c)} üstüne asker gönderdi.`;}
 else if(tur==='salgin'){const c=rnd(Object.keys(CITIES));m=`☠ ${ekle(CITIES[c].ad,'da')} veba görüldü; pazarda ekmek fiyatı fırladı.`;if(!sokBul(c,'bugday'))S.sok.push({c,g:'bugday',tip:'talep',son:S.gun+20,bas:S.gun,metin:m});}
 else m=`🎉 ${lordAd(kaz)} ${ekle(CITIES[kaz].ad,'ye')} zaferle döndü; şehirde üç gün şenlik yapıldı.`;
 akisEkle(m);}
function akisGun(){S.akis=S.akis||[];if(!S.akis.length)for(let i=0;i<6;i++)akisUret();else if(Math.random()<0.45)akisUret();}
function akisSeritHTML(){const L=(S.akis||[]).slice(0,7);if(!L.length)return '';const t=L.map(x=>`<span>${x.m}</span>`).join('<i>✦</i>');const sure=Math.max(30,L.reduce((a,x)=>a+x.m.length,0)/7);
 return `<div class="akis" data-a="sekme" data-v="ansik"><b>📜</b><div class="akisk"><div class="akist" style="animation-duration:${sure.toFixed(0)}s;animation-delay:-${((Date.now()/1000)%sure).toFixed(1)}s">${t}</div></div></div>`;}
function akisHTML(){const L=S.akis||[];return `<h4>📜 Dünya akışı</h4><p class="note">Dünyada olup bitenler: savaşlar, düellolar, kuşatmalar, düğünler. Yeni haberler gün geçtikçe gelir; üstteki şeritte de akar.</p><div class="akisliste">${L.slice(0,40).map(x=>`<p><span class="note">${x.gun}. gün</span> ${x.m}</p>`).join('')||'<p class="note">Henüz haber yok.</p>'}</div>`;}

/* ---- dünya haritasında kültüre göre şehir listesi ---- */
function harListeHTML(){const f=UI.harKul||'hepsi',bur=SEHIR_KULTUR(S.sehir);
 const kuller=Object.keys(KUL_RENK).sort((a,b)=>(a===bur?-1:b===bur?1:0));
 const sek=`<div class="seg wrap harkul"><button class="${f==='hepsi'?'on':''}" data-a="harKul" data-k="hepsi">Hepsi</button>${kuller.map(k=>`<button class="${f===k?'on':''}" data-a="harKul" data-k="${k}"><i class="kn" style="background:${KUL_RENK[k]}"></i>${KUL_AD[k]} <small>${kulSehir(k).length}</small></button>`).join('')}</div>`;
 const grup=kuller.filter(k=>f==='hepsi'||f===k).map(k=>{const L=kulSehir(k).filter(c=>c!==S.sehir).sort((a,b)=>gunSayisi(S.sehir,a)-gunSayisi(S.sehir,b));if(!L.length)return '';
  return `<div class="hargrup"><h5><i class="kn" style="background:${KUL_RENK[k]}"></i> ${KUL_AD[k]} şehirleri <span class="note">${KUL_OZ[k]?KUL_OZ[k].i+' '+KUL_OZ[k].ad:''}</span></h5>`+L.map(k2=>{const YB=yolBilgi(k2),g=YB.g,sn=YB.sinir;
   return `<div class="hrow"><button class="chip ${S.hedef===k2?'on':''}" data-c="${k2}">${CITY_EK[k2].b>=3?'🏙':CITY_EK[k2].b>=2?'🏘':'🏠'} ${CITIES[k2].ad} · ${g} gün · ≈${YB.gider} akçe${YB.deniz?' · ⛵':''}<small>${sahipOf(k2)!==CITY_EK[k2].kul?`🏴 ${sahipAd(k2)} elinde · `:''}${sn?`🛂 sınır: ${SINIR_HARC} akçe, nam ${NAM[1].ad} · `:''}${KOYLER[k2].map(([gg])=>MALLAR[gg].ad).join(', ')}${S.fiyatDefteri[k2]?' · fiyatlarını '+(S.gun-S.fiyatDefteri[k2].gun)+' gün önce gördün':''}</small></button><button class="mini git" data-a="gitDirek" data-k="${k2}" ${S.para>=YB.gider?'':'disabled'}>🧭<br>Git</button></div>`;}).join('')+`</div>`;}).join('');
 return sek+grup;}

/* ---- yeni envanter: kutu kutu eşyalar, manken, parça parça giyinme ---- */
function kademe(b){return b<50?'k0':b<200?'k1':b<600?'k2':b<1200?'k3':'k4';}
function giysiIkon(K){const r=K.renk,s=K.slot;let p;
 if(s==='kafa')p=K.sekil==='sarik'||K.sekil==='kavuk'?`<ellipse cx="16" cy="17" rx="11" ry="${K.sekil==='kavuk'?10:8}" fill="${r}" stroke="#8a7a5a"/><path d="M6 16 Q16 10 26 16 M6 20 Q16 14 26 20" stroke="#b8a888" fill="none"/>`:K.sekil==='tac'?`<path d="M8 24 L11 8 Q16 2 21 8 L24 24Z" fill="${r}"/><rect x="5" y="22" width="22" height="4" rx="2" fill="#efe6d2"/>`:K.sekil==='kalpak'?`<path d="M7 24 Q6 8 16 7 Q26 8 25 24Z" fill="${r}"/><path d="M7 24 Q16 20 25 24" stroke="#000" opacity=".3" fill="none"/>`:K.sekil==='tuylu'||K.sekil==='kolpak'?`<ellipse cx="16" cy="20" rx="12" ry="5" fill="${r}"/><path d="M8 20 Q16 10 24 20Z" fill="${r}"/><path d="M20 16 Q28 8 25 2" stroke="#f4f1ea" stroke-width="2.4" fill="none"/>`:K.sekil==='bere'?`<ellipse cx="16" cy="18" rx="13" ry="6" fill="${r}"/><path d="M5 19 Q16 14 27 19" stroke="#f2d27a" fill="none"/>`:`<path d="M8 22 Q8 10 16 10 Q24 10 24 22Z" fill="${r}"/>`;
 else if(s==='kiyafet')p=`<path d="M10 5 L22 5 L28 12 L25 15 L23 12 L24 29 L8 29 L9 12 L7 15 L4 12Z" fill="${r}"/><path d="M16 5 V29" stroke="#f2d27a" stroke-width="1"/>${K.kurk?'<path d="M10 5 L13 18 L16 6 L19 18 L22 5" fill="#f2ece0"/>':''}${K.desen==='yirtmac'?'<path d="M10 14 v8 M13 14 v8 M19 14 v8 M22 14 v8" stroke="#f2d27a" stroke-width="1.4"/>':''}`;
 else if(s==='alt')p=K.desen==='kabarik'?`<path d="M7 5 H25 L28 19 L20 21 L16 12 L12 21 L4 19Z" fill="${r}"/><path d="M8 21 L7 28 H13 L13 21 M19 21 L19 28 H25 L24 21" fill="#d8c8a8"/>`:`<path d="M8 5 H24 L26 28 L18 28 L16 13 L14 28 L6 28Z" fill="${r}"/><path d="M8 7 H24" stroke="#000" opacity=".3"/>`;
 else p=`<path d="M10 4 H18 V20 L27 23 Q28 28 24 28 H8 Q7 22 10 18Z" fill="${r}"/><path d="M8 25 H27" stroke="#000" opacity=".35"/>`;
 return `<svg viewBox="0 0 32 32" class="eikon"><g stroke="#e8dcc0" stroke-opacity=".4" stroke-width=".7">${p}</g></svg>`;}
function zirhIkon(Z){const m=Z.kes>=25?'#d4d9e0':Z.kes>=12?'#a8aeb6':Z.kes>=5?'#8a8f96':'#8a6a44',k=Z.kul==='saf'||Z.ad.includes('Yaldız')?'#e8c25a':'#5a5e66';let p;
 if(Z.slot==='bas')p=`<path d="M6 22 Q6 4 16 4 Q26 4 26 22Z" fill="${m}"/><path d="M5 22 H27" stroke="${k}" stroke-width="2.4"/><path d="M15 22 v6 h2 v-6" fill="${k}"/><path d="M16 4 v-3" stroke="${k}" stroke-width="2"/>`;
 else if(Z.slot==='govde')p=`<path d="M7 5 Q16 2 25 5 L27 27 Q16 31 5 27Z" fill="${m}"/>${[0,1,2,3].map(i=>`<path d="M7 ${10+i*5} Q16 ${13+i*5} 25 ${10+i*5}" stroke="${k}" fill="none"/>`).join('')}`;
 else if(Z.slot==='kol')p=`<path d="M9 6 L21 4 L24 26 L12 28Z" fill="${m}"/><path d="M10 12 L22 10 M11 18 L23 16" stroke="${k}"/>`;
 else p=`<path d="M10 4 H22 L21 28 H11Z" fill="${m}"/><circle cx="16" cy="13" r="4.5" fill="${k}"/>`;
 return `<svg viewBox="0 0 32 32" class="eikon">${p}</svg>`;}
function esyalar(){const L=[];
 S.kiliclar.forEach((w,i)=>L.push({id:'w'+i,tur:'silah',slot:'silah',ad:silahAd(w),ik:`<span class="eemo">${silahIkon(w.t)}</span>`,kd:w.q>=80?'k4':w.q>=65?'k3':w.q>=50?'k2':w.q>=35?'k1':'k0'}));
 S.canta.forEach((k,i)=>{const Z=ZIRHLAR[k];if(Z)L.push({id:'z'+i,tur:'zirh',slot:Z.slot,ad:Z.ad,ik:zirhIkon(Z),kd:kademe(Z.b)});});
 const giyili=GIYSI_SLOT.map(s=>S.donanim[s]);
 (S.kiyafetler||[]).forEach(k=>{const K=KIYAFET[k];if(!K||giyili.includes(k))return;L.push({id:'k_'+k,tur:'kiy',slot:K.slot,ad:kiyAd(k),ik:giysiIkon(K),kd:kademe(K.b)});});
 KATLAR.forEach(([kat])=>Object.keys(MALLAR).filter(g=>MALLAR[g].kat===kat&&(S.stok[g]||0)>0).forEach(g=>L.push({id:'m_'+g,tur:'mal',slot:null,ad:MALLAR[g].ad,ik:`<span class="eemo">${ik(g)}</span>`,n:S.stok[g],kd:MALLAR[g].kat==='hediye'?'k3':'k0'})));
 return L;}
function giyiliBilgi(s){const v=S.donanim[s];if(!v)return null;
 if(s==='silah')return {ad:silahAd(v),ik:`<span class="eemo">${silahIkon(v.t)}</span>`,kd:v.q>=80?'k4':v.q>=65?'k3':v.q>=50?'k2':v.q>=35?'k1':'k0'};
 if(GIYSI_SLOT.includes(s)){const K=KIYAFET[v];return K?{ad:kiyAd(v),ik:giysiIkon(K),kd:kademe(K.b),vars:GIYSI_VARS[s]===v}:null;}
 const Z=ZIRHLAR[v];return Z?{ad:Z.ad,ik:zirhIkon(Z),kd:kademe(Z.b)}:null;}
function statSatir(ad,v,mx,renk){return `<div class="sk"><span>${ad}</span><span class="bar"><i style="width:${Math.min(100,v/mx*100)}%;${renk?'background:'+renk:''}"></i></span><b>${v}</b></div>`;}
function sehirdeMi(){return S.mod==='sehir'&&!S.aktif&&!S.enc&&!S.savas;}
function esyaDetay(id){const c=S.sehir,mesgul=!!S.aktif,sat=sehirdeMi();let h='',bt='';
 const slotGiyili=s=>S.donanim[s];
 if(id.startsWith('s_')){const s=id.slice(2),v=S.donanim[s];if(!v)return `<div class="edetay"><b>${SLOTAD[s]}</b><p class="note">Bu yuva boş. Aşağıda yeşil yanan eşyalardan birine dokunup giyebilirsin.</p></div>`;
  if(s==='silah'){const st=silahStat(v);h=`<b>${silahIkon(v.t)} ${silahAd(v)}</b><small>Kuşanılmış silah · güç ${silahGucu(v)}</small>`+['Kesme','Delme','Ezme','Hız','Erişim'].map((a,i)=>statSatir(a,st[i],100)).join('');}
  else if(GIYSI_SLOT.includes(s)){const K=KIYAFET[v];h=`<b>${kiyAd(v)}</b><small>${SLOTAD[s]} · giyili${K.kul?' · '+kulEtiket(K)+' işi':''}</small>`+statSatir('Görünüş',K.hit,14,'#c9a24a');}
  else{const Z=ZIRHLAR[v];h=`<b>${Z.ad}</b><small>${SLOTAD[s]} · giyili${Z.kul?' · '+kulEtiket(Z)+' işi':''}</small>`+statSatir('Koruma',Z.z,36)+statSatir('Kesmeye karşı',Z.kes,36)+statSatir('Oka, delmeye karşı',Z.del,36)+statSatir('Ağırlık',Z.ag,10,'#b3261e');}
  const vars=GIYSI_SLOT.includes(s)&&GIYSI_VARS[s]===v;
  bt=vars?'<p class="note">Bu temel giysi; çıkarılamaz, başka bir parça giyince yerine geçer.</p>':`<button class="mini" data-a="envCikar" data-s="${s}" ${mesgul?'disabled':''}>Çıkar</button>`;
  return `<div class="edetay">${h}<div class="ebt">${bt}</div></div>`;}
 if(id[0]==='w'){const i=+id.slice(1),w=S.kiliclar[i];if(!w)return '';const st=silahStat(w);h=`<b>${silahIkon(w.t)} ${silahAd(w)}</b><small>Silah · güç ${silahGucu(w)}${S.donanim.silah?` (elindeki ${silahGucu(S.donanim.silah)})`:''}</small>`+['Kesme','Delme','Ezme','Hız','Erişim'].map((a,j)=>statSatir(a,st[j],100)).join('');
  bt=`<button class="mini" data-a="envGiy" data-id="${id}" ${mesgul?'disabled':''}>⚔ Kuşan</button><button class="mini" data-a="incele" data-i="${i}">İncele</button>${sat?`<button class="mini" data-a="kilicSat" data-i="${i}" ${mesgul?'disabled':''}>Sat · ${silahFiyat(c,w)} akçe</button>`:''}`;}
 else if(id[0]==='z'){const i=+id.slice(1),k=S.canta[i],Z=ZIRHLAR[k];if(!Z)return '';const g=slotGiyili(Z.slot)&&ZIRHLAR[slotGiyili(Z.slot)];
  h=`<b>${Z.ad}</b><small>${SLOTAD[Z.slot]}${Z.kul?' · '+kulEtiket(Z)+' işi':''}${g?` · şu an ${g.ad} (koruma ${g.z})`:''}</small>`+statSatir('Koruma',Z.z,36)+statSatir('Kesmeye karşı',Z.kes,36)+statSatir('Oka, delmeye karşı',Z.del,36)+statSatir('Ağırlık',Z.ag,10,'#b3261e');
  bt=`<button class="mini" data-a="envGiy" data-id="${id}" ${mesgul?'disabled':''}>🛡 Giy</button>${sat?`<button class="mini" data-a="envSat" data-id="${id}" ${mesgul?'disabled':''}>Sat · ${Math.round(zirhFiyat(c,k)/2)} akçe</button>`:''}`;}
 else if(id.startsWith('k_')){const k=id.slice(2),K=KIYAFET[k];if(!K)return '';const g=S.donanim[K.slot]&&KIYAFET[S.donanim[K.slot]];
  h=`<b>${kiyAd(k)}</b><small>${SLOTAD[K.slot]}${K.kul?' · '+kulEtiket(K)+' işi':''}${K.kurk?' · kürklü':''}${K.dugun?' · düğün kıyafeti':''}${g?` · şu an ${kiyAd(S.donanim[K.slot])} (görünüş ${g.hit})`:''}</small>`+statSatir('Görünüş',K.hit,14,'#c9a24a');
  bt=`<button class="mini" data-a="envGiy" data-id="${id}" ${mesgul?'disabled':''}>👘 Giy</button>${sat&&K.b>0?`<button class="mini" data-a="envSat" data-id="${id}" ${mesgul?'disabled':''}>Sat · ${Math.round(kiyFiyat(c,k)/2)} akçe</button>`:''}`;}
 else if(id.startsWith('m_')){const g=id.slice(2),M=MALLAR[g],n=S.stok[g]||0;if(!n)return '';
  h=`<b>${ik(g)} ${M.ad}</b><small>${n} ${M.br} · ${M.w?`her biri ${M.w} yük`:M.kap?`+${M.kap} taşıma`:'yük tutmaz'}${sat?` · burada tanesi ${satis1(c,g)} akçe, hepsi ≈${fmt(satis1(c,g)*n)}`:''}</small>`;
  bt=sat?`<button class="mini" data-a="sat" data-t="${g}" data-n="1" ${mesgul?'disabled':''}>1 sat</button><button class="mini" data-a="sat" data-t="${g}" data-n="${n}" ${mesgul?'disabled':''}>Hepsini sat</button>`:'<p class="note">Satmak için bir şehirde ol.</p>';}
 return `<div class="edetay">${h}<div class="ebt">${bt}</div></div>`;}
function envanterHTML(){const sec=UI.envSec||null,slot=UI.envSlot||null,mesgul=!!S.aktif;
 const yuva=s=>{const g=giyiliBilgi(s),on=slot===s;return `<button class="yuva ${g?g.kd:''} ${on?'on':''}" data-a="envSlot" data-s="${s}">${g?g.ik:`<span class="ybos">${{bas:'⛑',govde:'🛡',kol:'🧤',bacak:'🦿',kafa:'👳',kiyafet:'👘',alt:'👖',ayak:'👢',silah:'⚔',sol:'🛡',sirt:'🏹'}[s]}</span>`}<small>${SLOTAD[s]}</small></button>`;};
 const L=esyalar();const y=Math.round(yuk()),kp=Math.round(kapasite());
 const kutular=L.map(e=>{const uy=slot&&e.slot===slot,sn=sec===e.id;return `<button class="kutu ${e.kd} ${uy?'uyar':''} ${slot&&!uy?'sonuk':''} ${sn?'sec':''}" data-a="envSec" data-id="${e.id}" title="${esc(e.ad)}">${e.ik}${e.n?`<b class="kn2">${e.n>999?'999+':e.n}</b>`:''}</button>`;}).join('');
 const bosK=Math.max(0,(Math.ceil((L.length+1)/5)*5)-L.length);
 const det=sec?esyaDetay(sec):slot?esyaDetay('s_'+slot):'';
 return `<p class="note"><b>${esc(S.ad)}</b> · zırh ${zirh()} · görünüş ${kiyHit()} · güç ${kisiselGuc()}</p><h4>🧍 Üzerindekiler</h4>
 <div class="envust"><div class="ykol">${['bas','govde','kol','bacak'].map(yuva).join('')}</div><div class="mankenkutu">${mankenSVG()}<div class="benbas">${oyuncuPortre('notr','mb')}</div></div><div class="ykol">${['kafa','kiyafet','alt','ayak'].map(yuva).join('')}</div></div>
 <div class="ysilah">${yuva('silah')}${yuva('sol')}${yuva('sirt')}<p class="note">Bir yuvaya dokun: ona uyan eşyalar aşağıda <span style="color:#6fd18a">yeşil</span> yanar. Eşyaya dokun: adı, statları ve düğmeler çıkar.</p></div>
 ${det}
 <h4>🎒 Çanta · yük ${y}/${kp}</h4><div class="bar"><i style="width:${Math.min(100,y/kp*100)}%;${y>kp?'background:var(--red)':''}"></i></div>
 <div class="kutugrid">${kutular}${'<span class="kutu bos"></span>'.repeat(bosK)}</div>
 <p class="note">${y>kp?'Fazla yük: yolculuklar uzar (en çok 2 kat). ':''}Kapasite: 25 + asker ve yoldaş başına 5 + yük beygiri 45, katır 30, binek atı 10. Zırhlar ağırlıkları kadar yük tutar. Şehirdeyken eşyaya dokunup satabilirsin.</p>`;}
function envGiy(id){
 if(id[0]==='w'){const i=+id.slice(1),w=S.kiliclar[i];if(!w)return null;S.kiliclar.splice(i,1);if(S.donanim.silah)S.kiliclar.push(S.donanim.silah);S.donanim.silah=w;UI.envSec='s_silah';return `${silahAd(w)} kuşandın.`;}
 if(id[0]==='z'){const i=+id.slice(1),k=S.canta[i];if(!k)return null;const sl=ZIRHLAR[k].slot;S.canta.splice(i,1);if(S.donanim[sl])S.canta.push(S.donanim[sl]);S.donanim[sl]=k;UI.envSec='s_'+sl;return `${ZIRHLAR[k].ad} giydin.`;}
 if(id.startsWith('k_')){const k=id.slice(2),K=KIYAFET[k];if(!K||!(S.kiyafetler||[]).includes(k))return null;S.donanim[K.slot]=k;UI.envSec='s_'+K.slot;return `${kiyAd(k)} giydin.`;}
 return null;}
function envCikar(s){const v=S.donanim[s];if(!v)return null;
 if(s==='silah'){S.kiliclar.push(v);S.donanim.silah=null;return `${silahAd(v)} çantana koydun.`;}
 if(GIYSI_SLOT.includes(s)){if(GIYSI_VARS[s]===v)return null;S.donanim[s]=GIYSI_VARS[s];return `${kiyAd(v)} çıkardın.`;}
 S.canta.push(v);S.donanim[s]=null;return `${ZIRHLAR[v].ad} çıkarıp çantana koydun.`;}
function envSat(id){if(!sehirdeMi())return null;const c=S.sehir;
 if(id[0]==='z'){const i=+id.slice(1),k=S.canta[i];if(!k)return null;const f=Math.round(zirhFiyat(c,k)/2);S.canta.splice(i,1);S.para+=f;UI.envSec=null;return `${ZIRHLAR[k].ad} ${f} akçeye satıldı.`;}
 if(id.startsWith('k_')){const k=id.slice(2),K=KIYAFET[k];if(!K||!K.b||GIYSI_SLOT.some(s=>S.donanim[s]===k))return null;const f=Math.round(kiyFiyat(c,k)/2);S.kiyafetler.splice(S.kiyafetler.indexOf(k),1);S.para+=f;UI.envSec=null;return `${kiyAd(k)} ${f} akçeye satıldı.`;}
 return null;}
function pazarGiysiHTML(){const c=S.sehir,mesgul=!!S.aktif;const z=S.canta.map((k,i)=>ZIRHLAR[k]?`<button class="mini" data-a="envSat" data-id="z${i}" ${mesgul?'disabled':''}>🛡 ${ZIRHLAR[k].ad} → ${Math.round(zirhFiyat(c,k)/2)} akçe</button>`:'').join(' ');
 const k=(S.kiyafetler||[]).filter(k=>KIYAFET[k]&&KIYAFET[k].b>0&&!GIYSI_SLOT.some(s=>S.donanim[s]===k)).map(k=>`<button class="mini" data-a="envSat" data-id="k_${k}" ${mesgul?'disabled':''}>👘 ${kiyAd(k)} → ${Math.round(kiyFiyat(c,k)/2)} akçe</button>`).join(' ');
 return z||k?`<div class="sec"><h4>🛡 Zırh ve kıyafet sat</h4><p class="note">Giymediğin zırhlar ve kıyafetler yarı fiyatına satılır. Üzerindekileri önce Envanter'den çıkar.</p>${z} ${k}</div>`:'';}
function donanimHTML(){const sl=['bas','govde','kol','bacak','silah','kafa','kiyafet','alt','ayak'];
 const satir=sl.map(s=>{const g=giyiliBilgi(s);return `<tr><td class="note">${SLOTAD[s]}</td><td>${g?g.ad:'—'}</td></tr>`;}).join('');
 return `<h4>🛡 Üzerindekiler · zırh ${zirh()} · görünüş ${kiyHit()} · kişisel güç ${kisiselGuc()}</h4><table>${satir}</table><button class="mini" data-a="sekme" data-v="envanter">🎒 Envanterde giyin, çıkar</button>`;}
function gocEt23(k){k.yoldas=k.yoldas||[];k.asker=k.asker||{sayi:0,moral:70};k.stok=k.stok||{};k.sok=k.sok||[];k.donanim.kafa=k.donanim.kafa===undefined?null:k.donanim.kafa;if(!k.donanim.alt)k.donanim.alt='salvar';if(!k.donanim.ayak)k.donanim.ayak='carik';
 k.kiyafetler=k.kiyafetler||['entari'];['entari','salvar','carik'].forEach(x=>{if(!k.kiyafetler.includes(x))k.kiyafetler.push(x);});
 (k.kisiler||[]).forEach(p=>{if(p.tur==='tuccar'&&SEHIR_KULTUR(p.sehir)!=='osm'&&VEREN_TUCCAR.some(v=>(p.kim||'').startsWith(v)))p.kim=ekle(rnd(kulIsim(p.sehir).t),'in')+' '+(p.cins==='k'?'kızı':'oğlu');});
 return k;}

