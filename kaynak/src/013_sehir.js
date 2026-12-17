/* ================= ŞEHİR ================= */
function sehirMetni(){const c=S.sehir,E=CITY_EK[c];
 let ucuz=null,pah=null;for(const g in MALLAR){if(MALLAR[g].ozel)continue;const r=fiyat(c,g)/MALLAR[g].b;if(!ucuz||r<ucuz.r)ucuz={g,r};if(!pah||r>pah.r)pah={g,r};}
 const koy=KOYLER[c].map(([g,k])=>`${k} (${MALLAR[g].ad.toLowerCase()})`).join(', ');
 const sk=S.sok.filter(s=>s.c===c).map(s=>s.metin);
 return `<p>${CITIES[c].ad}, ${SEHIR_GORUNUM[c].yer}. ${E.not} Şehrin efendisi ${E.unvan.toLowerCase()} ${E.lord}.</p><p class="muted">Çevredeki köyler: ${koy}. Bugün çarşıda ${MALLAR[ucuz.g].ad.toLowerCase()} ucuz, ${MALLAR[pah.g].ad.toLowerCase()} pahalı.${sk.length?' '+sk.join(' '):''}</p>`;}
function panelHTML(){const b=BINALAR.find(x=>x.k===S.panel)||mekanBina(S.panel)||BINALAR[0];const c=S.sehir;
 return `<div class="win"><h3 class="sabit"><button class="geri" data-a="panelKapat" aria-label="Geri">←</button>❖ ${b.ad} · ${CITIES[c].ad}</h3><div class="loc">📍 ${CITIES[c].ad} › ${b.ad}</div>${scene(b.sahne)}${sonHTML()}${panelIcerik(b.k)}<div class="chips"><button class="chip exit" data-a="panelKapat">🚪 ${b.k==='kapi'?'Şehre geri dön':'Dışarı çık · şehir meydanı'}</button></div></div>`;}
/* KAYIT DEFTERİ (mekân içerikleri):
   PANEL_YAP[k]=()=>html  → mekânın tüm içeriğini üretir
   PANEL_EK.push({k,yer:'son'|'bas',f:(k,h)=>html}) → içeriğin sonuna/başına bölüm ekler (sırayla) */
const PANEL_YAP={},PANEL_EK=[],PANEL_ON=[];
function panelIcerik(k){if(k!=='han'&&typeof UI!=='undefined'&&UI.hanSek)UI.hanSek=null;for(const f of PANEL_ON){try{f(k);}catch(e){}}let h=PANEL_YAP[k]?PANEL_YAP[k](k):panelIcerikTemel(k);if(typeof h!=='string')return h;
 for(const e of PANEL_EK){if(e.k!==k&&e.k!=='*')continue;try{const x=e.f(k,h);if(e.yer==='donustur'){if(typeof x==='string')h=x;else if(x!==undefined)return x;continue;}if(!x)continue;h=e.yer==='bas'?x+h:h+x;}catch(err){if(window.console)console.error('PANEL_EK '+k,err);}}return h;}
function panelIcerikTemel(k){const c=S.sehir,mesgul=!!S.aktif,dis=mesgul?'disabled':'';if(k==='arena')return arenaPanelHTML();if(k&&k.startsWith('m_'))return mekanHTML(k.slice(2));if(k==='lord'&&sahipOf(c)==='oyuncu')return yonetimHTML(c);
 if(k==='lord'){const E=CITY_EK[c],t=nam();const bos=Math.max(0,cap()-S.asker.sayi);  const izin=S.kabulIzin[c]===S.gun,gir=t>=1||izin;const kabulOk=gir&&(S.kabulGun[c]==null||S.gun-S.kabulGun[c]>=7);
  return `${gir?diyalogHTML(portre({tip:'lord',kul:SEHIR_KULTUR(c),seed:c+'lord',ruh:(S.lordIliski[c]||0)>=30?'mutlu':'notr'}),E.lord,E.unvan+', '+CITIES[c].ad,(S.lordIliski[c]||0)>=30?'"Hoş geldin! Senin gibi yiğitlere her zaman ihtiyacım var."':'"Söyle bakalım, beni neden rahatsız ediyorsun?"','o'):''}<div class="tx"><p>${!gir?`Kapıdaki kâtip seni süzüyor: "${E.unvan} ${E.lord} kimsesizlerle görüşmez." İtibarın ${NAM[1].i} olmadan huzura çıkamazsın; ama kâtibin avucuna birkaç akçe sıkıştırırsan bugünlük kapı aralanır.`:izin&&t<1?`Kâtip bahşişi cebine attı ve seni içeri aldı. ${E.unvan} ${E.lord} kimsesiz birine birkaç dakika ayırıyor. İlişkiniz ${S.lordIliski[c]||0}/100.`:`${E.unvan} ${E.lord} seni ${t>=3?'saygıyla':'kısa bir süreliğine'} kabul ediyor. Aranızdaki ilişki ${S.lordIliski[c]||0}/100.`}</p>
  <p class="muted">Namın: <b>${NAM[t].ad}</b> · ordu sınırın ${cap()} asker (şu an ${Math.floor(S.asker.sayi)}). Askerler türüne göre günlük ücret ve erzak ister.${(S.lordIliski[c]||0)>0?` Lordla ilişkin sayesinde asker %${Math.round((S.lordIliski[c]||0)/2.5)} ucuz.`:''}</p></div>
  ${(()=>{const sk=UI.sarSek||'huzur';const tab=`<div class="seg sarsek">${[['huzur','🤝 Huzur'],['asker','⚔ Asker ve hizmet'],['insan','👥 İnsanlar']].map(([k,a])=>`<button class="${sk===k?'on':''}" data-a="sarSek" data-k="${k}">${a}</button>`).join('')}</div>`;
  if(sk==='asker')return tab+`<div class="chips">${acik('saray')?hizmetHTML(gir):''}<button class="chip" data-b="arena" ${dis}>🏟 Arena: asker al, turnuva, eğitim<small>Asker almak, turnuvalar ve ders.</small></button></div>`;
  if(sk==='insan')return tab+(kisilerHTML('lord')||'<p class="note">Burada konuşulacak kimse yok.</p>');
  return tab+`<div class="chips">${!gir?`<button class="chip" data-a="bahsis" ${S.para>=BAHSIS&&!mesgul?'':'disabled'}>🪙 Kâtibe bahşiş ver · ${BAHSIS} akçe<small>Bugünlük huzura çıkabilirsin.</small></button>`:''}
  <button class="chip" data-a="kabul" ${kabulOk&&!mesgul?'':'disabled'}>🤝 Huzura çık, siyaset konuş<small>${!gir?'İtibar '+NAM[1].i+' ya da bahşiş gerekir.':kabulOk?'Halkın durumunu bilirsen ilişki ve siyaset artar; bilmezsen kaybedersin.':'Lord seni bu hafta zaten dinledi.'}</small></button>
  <button class="chip" data-a="hayir" ${(()=>{const n=nam(),f=400*(n+1)*(n+1);return S.para>=f&&!mesgul&&(!S.hayirGun||S.hayirGun[c]==null||S.gun-S.hayirGun[c]>=30)?'':'disabled';})()}>🕌 Hayır işi: aşevi, çeşme yaptır · ${400*(nam()+1)*(nam()+1)} akçe<small>Nam kazanmanın barışçıl yolu. Şehirde ayda bir.</small></button>
  ${hediyeHTML()}</div>`;})()}`;}
 if(k==='kapi')return `${S.gorevler.filter(g=>g.tur==='kale'&&g.sehir===c).map(g=>`<div class="chips"><button class="chip" data-a="kusatmaBas" data-id="${g.id}" ${dis}>🏰 Kuşatmaya çık: ${esc(g.kale)}<small>${g.garnizon} savunan · ödül ${g.odul} akçe · ordun ${orduSay()} kişi</small></button></div>`).join('')}<div class="tx"><p>Kapıda yolcular, kervanlar ve gümrük memurları. Yollarda haydutlar pusuda olabilir; uzun yolda her gün ${fmt(gunlukGider())} akçe gider ve ${partiSayi()?'erzak':'yiyecek'} gerekir.</p></div><div class="chips"><button class="chip" data-a="dunyayaCik" ${dis}>🧭 Dünya haritasına çık</button></div>`;
 if(k==='tuccar'){const bugun=S.sohbetGun[c]===S.gun;const sk=UI.tucSek||'terzi';if(sk==='terzi')return tuccarSekHTML()+terziHTML();if(sk==='sahaf')return tuccarSekHTML()+sahafHTML();
  if(sk==='kervan'&&acik('kervan'))return tuccarSekHTML()+kervanHTML();
  return `${tuccarSekHTML()}<div class="tx"><p>İskele ve kervan yazıhanesinde tüccarlar mal ve haber değiş tokuş ediyor. Selamlaşıp sohbet edersen başka şehirlerin haberleri sana da ulaşır; ama her söylenti doğru değildir. Ticaret becerin arttıkça kime güveneceğini daha iyi bilirsin.</p></div>
  <div class="chips"><button class="chip" data-a="sohbet" ${bugun||mesgul?'disabled':''}>🗣 Selamlaş, sohbet et<small>${bugun?'Bugün burada herkesle konuştun; yarın yine gel.':'Günde bir kez; dedikodu defterine yazılır.'}</small></button>
  <button class="chip" data-a="egitim" data-k="ticaret" data-n="5" ${dis}>📚 Yaşlı bir tüccardan ticaret dersi · 5 puan<small>${egitimUcret('ticaret',5)} akçe</small></button></div>
  <div class="sec"><h4>Son dedikodular</h4>${S.dedikodu.slice(0,4).map(d=>`<p class="note">${esc(d.mesaj)} <span class="tag">${d.durum==='?'?'doğrulanmadı':d.durum}</span></p>`).join('')||'<p class="note">Henüz kimse bir şey anlatmadı.</p>'}</div>${kisilerHTML('tuccar')}`;}
 if(k==='han')return hanHTML();
 if(k==='pazar')return pazarHTML();
 if(k==='demirci'){const sec=UI.silahSec;
  const md=UI.maden||'demir';const kart=Object.keys(SILAHLAR).filter(t=>t!=='sopa').map(t=>{const T=SILAHLAR[t],R=tarif(t,md),hazir=Object.keys(R).every(x=>(S.stok[x]||0)>=R[x]),q=silahKalite(t,md);
   return `<button class="kart ${t===sec?'on':''}" data-a="silahSec" data-k="${t}"><span class="kik">${silahSvg(t,q).replace("class='donen'","")}</span><b>${T.ad}</b><small>kalite ≈${q}${S.beceri.zanaat<T.zor?' · zanaat '+T.zor:''}</small><small style="color:${hazir?'var(--green)':'var(--muted)'}">${hazir?'✓ malzeme hazır':Object.keys(R).map(x=>ik(x)).join('')}</small><small>≈${silahFiyat(c,{t,q,m:md})} akçe</small></button>`;}).join('');
  let det='';
  if(sec){const T=SILAHLAR[sec],R=tarif(sec,md),q=silahKalite(sec,md),w={t:sec,q,m:md},st=silahStat(w);const mal=Math.round(Object.keys(R).reduce((a,x)=>a+R[x]*fiyat(c,x),0));const dur=Math.round((3+17*(1-S.beceri.zanaat/1000))*10)/10;
   const eksikU=eksikUcret(sec,md),yet=eksikU===0;
   det=`<div class="detay"><div class="mapt">${silahIkon(sec)} ${T.ad}</div>
   ${madenli(sec)?`<div class="seg">${Object.keys(MADEN).map(k2=>`<button class="${k2===md?'on':''}" data-a="madenSec" data-k="${k2}">${ik(k2)} ${MADEN[k2].ad}<br><small>+${MADEN[k2].bonus} kalite · en çok ${MADEN[k2].cap}</small></button>`).join('')}</div>`:'<p class="note">Yay maden istemez; kalitesi yalnız zanaata bağlı.</p>'}
   <table>${Object.keys(R).map(x=>{const v=S.stok[x]||0,n=R[x];return `<tr><td>${ik(x)} ${MALLAR[x].ad}</td><td class="r"><b style="color:${v>=n?'var(--green)':'var(--red)'}">${v}/${n}</b></td><td class="r note">${alis1(c,x)} akçe/birim</td></tr>`;}).join('')}</table>
   <p class="note">${T.gun} gün sürer · gereken zanaat ${T.zor}${S.beceri.zanaat<T.zor?' <b style="color:var(--red)">(seninki '+S.beceri.zanaat+')</b>':''} · beklenen kalite <b style="color:${statRenk(q)}">${q}</b> · malzeme ≈ ${mal} akçe · bu şehirde ≈ <b>${silahFiyat(c,w)}</b> akçe <b style="color:${silahFiyat(c,w)>mal?'var(--green)':'var(--red)'}">(${isaret(silahFiyat(c,w)-mal)})</b></p>
   ${STATAD.map((a,i)=>`<div class="st"><span>${a}</span><span class="bar"><i style="width:${st[i]}%;background:${statRenk(st[i])}"></i></span><b style="color:${statRenk(st[i])}">${st[i]}</b></div>`).join('')}
   <div class="row2">${yet?'':`<button class="alt" data-a="eksikAl" ${eksikU<0||S.para<eksikU||mesgul?'disabled':''}>🛒 Eksikleri pazardan al · ${eksikU<0?'pazarda yok':eksikU+' akçe'}</button>`}<button class="go" data-a="silahYap" ${yet&&!mesgul?'':'disabled'}>⚒ Döv · ${dur} sn</button></div></div>`;}
  return `<div class="tx"><p>Örsün başında usta seni süzüyor: "Malzemeni getir, ocağı kirala, silahını kendin döv." Neyin gerektiğini görmek için bir silaha dokun.</p></div>
  <div class="seg wrap tucsek"><button class="${(UI.demSek||'silah')==='silah'?'on':''}" data-a="demSek" data-k="silah">⚒ Silah dövme</button><button class="${UI.demSek==='zirh'?'on':''}" data-a="demSek" data-k="zirh">🛡 Zırhçı</button></div>${UI.demSek==='zirh'?zirhciHTML():`<div class="sec">${silahListeHTML(sec,md,det)}</div>`}
  <div class="chips"><button class="chip" data-a="egitim" data-k="zanaat" data-n="5" ${dis}>📚 Ustadan zanaat dersi · 5 puan<small>${egitimUcret('zanaat',5)} akçe</small></button></div>`;}
 if(k==='atolye'){const benim=S.atolyeler.find(a=>a.sehir===c);
  const is=`<button class="chip" data-a="calis" ${dis}>🔨 Bir atölyede gündelik çalış · 1 gün<small>${gundelik()} akçe kazanırsın (geçim düşünce ${gundelik()-GECIM}); zanaat biraz gelişir.</small></button>`;
  if(benim){const T=ATOLYE_TUR[benim.tur];const s=benim.son;
   return `<div class="tx"><p>${T.ad} senin. Büyük ölçekli çalışır: her hafta pazardan ${ATOLYE_GIRDI*ATOLYE_OLCEK} ${MALLAR[T.g].br} ${MALLAR[T.g].ad.toLowerCase()} alır, ${ATOLYE_CIKTI*ATOLYE_OLCEK} ${MALLAR[T.c].br} ${MALLAR[T.c].ad.toLowerCase()} yapıp satar; ustalara haftada ${ATOLYE_UCRET*ATOLYE_OLCEK} akçe öder.</p>
   <p class="muted">${s?`Geçen hafta: girdi ${s.alis} akçe, satış ${s.satis} akçe, kâr <b>${isaret(s.kar)}</b>.`:'İlk hafta henüz dolmadı.'} Şu anki fiyatlarla tahmini haftalık kâr: <b>${isaret(atolyeTahmin(c,benim.tur))}</b>.</p>${benim.hafta?`<p class="muted">Toplam ${benim.hafta} haftada: satış ${benim.ciro} akçe · gider ${benim.ciro-benim.top} akçe (hammadde ${benim.girdi}, ustalar ve genel gider ${benim.ciro-benim.top-benim.girdi}) · <b>net ${isaret(benim.top)} akçe</b>, haftalık ortalama ${isaret(Math.round(benim.top/benim.hafta))}.</p>`:''}</div>
   <div class="chips">${is}<button class="chip" data-a="atolyeSat" ${dis}>💰 Atölyeyi sat · ${ATOLYE_BEDEL/2} akçe</button></div>`;}
  if(!acik('atolye'))return `<div class="tx"><p>Ustaların yanında gündelik iş bulabilirsin: bir gün çalışır, akşam ücretini alırsın.</p><p class="muted">🔒 Kendi atölyeni kurmak ilerde açılacak.</p></div><div class="chips">${is}</div>`;
  const sec=Object.keys(ATOLYE_TUR).map(t=>{const T=ATOLYE_TUR[t];const koy=KOYLER[c].some(([g])=>g===T.g);const tah=atolyeTahmin(c,t);
   return `<button class="chip" data-a="atolyeAc" data-t="${t}" ${S.para>=ATOLYE_BEDEL&&!mesgul?'':'disabled'}>${T.ad} · ${ATOLYE_BEDEL} akçe<small>${koy?'Çevrede '+MALLAR[T.g].ad.toLowerCase()+' köyü var, girdi ucuz.':'Çevrede '+MALLAR[T.g].ad.toLowerCase()+' köyü yok, girdi pahalı.'} Tahmini haftalık kâr: ${isaret(tah)} akçe.</small></button>`;}).join('');
  return `<div class="tx"><p>Kiralık dükkânlar ve iş arayan ustalar. Bir atölyenin kârı çevredeki köylere bağlıdır: hammaddesi yakında üretilen atölye kazanır, uzaktan gelen hammaddeyle çalışan zarar edebilir.</p><p class="muted">Bir şehirde bir atölye açabilirsin. Kâr ya da zarar her hafta kasana işlenir.</p></div><div class="chips">${is}${sec}</div>`;}
 return '';
}
function hanHTML(){const c=S.sehir,mesgul=!!S.aktif,dis=mesgul?'disabled':'';const K=HAN_KULTUR[SEHIR_KULTUR(c)],[hn,hc]=HANLAR[c];
 const ortam=K.ortam[(S.gun+Object.keys(CITIES).indexOf(c))%K.ortam.length];const konustu=S.hanciGun[c]===S.gun;
 const tes=teslimEdilebilir().map(g=>`<button class="chip" data-a="teslim" data-id="${g.id}" ${dis}>✅ Görevi teslim et<small>${gorevMetni(g)}</small></button>`).join('');
 const isler=isListesi(c).map(g=>`<button class="chip" data-a="gorevAl" data-id="${g.id}" ${S.gorevler.length<MAX_GOREV&&!mesgul?'':'disabled'}>📜 ${esc(g.veren)}<small>${g.metin} Ödül ${g.odul} akçe, itibar +${g.itibar}, süre ${g.sure} gün.</small></button>`).join('');
 return `<div class="tx"><p><b>${hn}</b> · ${K.tur.toLowerCase()}. Ocağın başında kervancılar, paralı askerler ve iş arayan yiğitler. Mutfaktan ${K.yemek} kokusu geliyor.</p><p class="muted"><i>${ortam}</i></p></div>
 <div class="chips">${tes}<button class="chip" data-a="hanci" ${konustu||mesgul?'disabled':''}>🗣 Hancı ${hc} ile sohbet et<small>${konustu?'Bugün hancıyla zaten konuştun.':'Şehrin pazarı, lordu ve başka şehirler hakkında ne duyduysa anlatır. Günde bir kez.'}</small></button>
 <button class="chip" data-a="dinlen" ${dis}>🛏 Bir gece kal, dinlen · 1 gün<small>Geçimin ${GECIM} akçe; askerlerin morali biraz yükselir, pazar fiyatları değişir.</small></button></div>
 <div class="sec"><h4>📜 İş verenler</h4><p class="note">Hancı kimin iş verdiğini bilir. En fazla ${MAX_GOREV} görev alabilirsin (şu an ${S.gorevler.length}). Yeni işler haftada bir gelir.</p></div><div class="chips">${isler||'<p class="note">Bu hafta başka iş yok.</p>'}</div>${kisilerHTML('han')}${toplaHTML(['sekban'],'⚔ Paralı askerler','Hanın arka odasında iş bekleyen sekbanlar. Pahalıdır ama eğitimli gelir; lord ilişkisi istemez.')}${yoldasHTML()}`;}
function hanciSohbet(){const c=S.sehir,[,hc]=HANLAR[c],E=CITY_EK[c];S.hanciGun[c]=S.gun;kazan('hitabet',4);
 let ucuz=null,pah=null;for(const g in MALLAR){if(MALLAR[g].ozel)continue;const r=fiyat(c,g)/MALLAR[g].b;if(!ucuz||r<ucuz.r)ucuz={g,r};if(!pah||r>pah.r)pah={g,r};}
 const sk=S.sok.find(x=>x.c===c);const parca=[];
 parca.push(`"Bu aralar çarşıda ${MALLAR[ucuz.g].ad.toLowerCase()} su gibi, ama ${MALLAR[pah.g].ad.toLowerCase()} arasan bulamazsın."`);
 if(sk)parca.push(`"Duydun mu? ${sk.metin}"`);
 else parca.push(rnd([`"${E.unvan} ${E.lord} ${(S.lordIliski[c]||0)>=20?'senden iyi söz ediyor':'kimsesizlere kapı açmaz; ama güzel bir hediye gönlünü yumuşatır'}."`,`"Yollar ${S.gorevler.some(g=>g.tur==='haydut')?'tehlikeli; o çeteyi kimse dağıtamadı daha':'eskisi kadar güvenli değil, eşkıya çoğaldı'}."`]));
 parca.push(`"Bir de şunu anlattılar: ${dedikoduUret()}"`);
 const ipucu=intikamIpucu(c);const isS=isListesi(c).length;
 return `Hancı ${hc} tezgâhı silerken anlattı: ${parca.join(' ')}${ipucu} ${isS?`"İş arıyorsan ${isS} kişi adam arıyor, aşağıda yazdım."`:''}`;}
function gundelik(){return 6+Math.min(5,Math.floor(S.beceri.zanaat/120));}
function eksikUcret(t,m){const c=S.sehir,G=tarif(t,m);let u=0;for(const x in G){const e=G[x]-(S.stok[x]||0);if(e<=0)continue;if(S.pazar[c][x]<e)return -1;let st=S.pazar[c][x];for(let i=0;i<e;i++){const h=hedef(c,x);u+=Math.max(1,Math.ceil(MALLAR[x].b*Math.pow(clamp((h+2)/(st+2),0.25,4),0.5)*(1+marj())));st--;}}return u;}
function eksikAl(t,m){const G=tarif(t,m);const al_=[];for(const x in G){const e=G[x]-(S.stok[x]||0);if(e>0){al(x,e);al_.push(e+' '+MALLAR[x].ad.toLowerCase());}}return al_.length?'Eksikleri aldın: '+al_.join(', ')+'.':null;}
function statRenk(v){return v>=70?'var(--green)':v>=40?'var(--bar)':'var(--red)';}
function silahIkon(t){return {kilic:'🗡',pala:'🗡',yatagan:'🗡',cifte:'⚔',balta:'🪓',gurz:'🔨',mizrak:'🔱',yay:'🏹',elbalta:'🪓',kargi:'🔱',ikielli:'⚔',arbalet:'🏹'}[t]||'⚔';}
function silahSvg(t,q){const bl=q>=70?'#e8eef4':q>=40?'#c7ccd2':'#9a9a96',kn='#5a3a1e',gd='#c9a24a';
 const P={
 kilic:`<path d='M47 8 L53 8 L53 66 L50 72 L47 66Z' fill='${bl}' stroke='#555' stroke-width='.8'/><path d='M50 10V64' stroke='#fff' stroke-width='.8' opacity='.6'/><rect x='38' y='66' width='24' height='4' rx='2' fill='${gd}'/><rect x='47.5' y='70' width='5' height='16' fill='${kn}'/><circle cx='50' cy='89' r='3.5' fill='${gd}'/>`,
 pala:`<path d='M46 70 C44 50 46 28 58 8 C60 30 58 52 54 70Z' fill='${bl}' stroke='#555' stroke-width='.8'/><rect x='38' y='68' width='24' height='4' rx='2' fill='${gd}'/><rect x='47.5' y='72' width='5' height='15' fill='${kn}'/><circle cx='50' cy='90' r='3.5' fill='${gd}'/>`,
 yatagan:`<path d='M47 70 C46 56 52 42 50 26 C49 18 44 12 46 6 C54 14 56 26 55 40 C54 52 52 62 53 70Z' fill='${bl}' stroke='#555' stroke-width='.8'/><rect x='44' y='70' width='12' height='3' fill='${gd}'/><path d='M47.5 73h5v13l3 4h-11l3-4z' fill='#e8dcc0'/>`,
 cifte:`<path d='M47.5 2 L52.5 2 L52.5 58 L50 63 L47.5 58Z' fill='${bl}' stroke='#555' stroke-width='.8'/><rect x='34' y='58' width='32' height='4' rx='2' fill='${gd}'/><rect x='47.5' y='62' width='5' height='30' fill='${kn}'/><circle cx='50' cy='95' r='3.5' fill='${gd}'/>`,
 balta:`<rect x='48' y='14' width='4' height='80' fill='${kn}'/><path d='M52 16 C66 14 74 22 72 36 C66 32 58 32 52 34Z' fill='${bl}' stroke='#555' stroke-width='.8'/><path d='M48 20 L40 24 L48 28Z' fill='${bl}'/>`,
 gurz:`<rect x='48' y='26' width='4' height='68' fill='${kn}'/><circle cx='50' cy='18' r='11' fill='${bl}' stroke='#555'/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<path d='M${50+9*Math.cos(a)} ${18+9*Math.sin(a)} L${50+16*Math.cos(a)} ${18+16*Math.sin(a)}' stroke='${bl}' stroke-width='3'/>`}).join('')}`,
 mizrak:`<rect x='48.5' y='22' width='3' height='76' fill='${kn}'/><path d='M50 2 C56 10 56 18 50 26 C44 18 44 10 50 2Z' fill='${bl}' stroke='#555' stroke-width='.8'/><rect x='46' y='26' width='8' height='3' fill='${gd}'/>`,
 yay:`<path d='M40 8 C52 14 56 30 50 50 C56 70 52 86 40 92 M40 8 C36 6 34 10 36 12 M40 92 C36 94 34 90 36 88' fill='none' stroke='${kn}' stroke-width='4' stroke-linecap='round'/><path d='M38 10 L38 90' stroke='#e8dcc0' stroke-width='1'/><rect x='48' y='46' width='5' height='8' fill='${gd}'/>`};
 P.elbalta=`<g transform='translate(15 20) scale(.7)'>${P.balta}</g>`;P.kargi=`${P.mizrak}<path d='M51 30 L67 34 L51 40Z' fill='#b3261e'/>`;P.ikielli=`<g transform='translate(50 50) scale(1.05 1.12) translate(-50 -52)'>${P.cifte}</g><rect x='47' y='60' width='6' height='6' fill='#8a6a3a'/>`;P.arbalet=`<rect x='47' y='20' width='6' height='72' rx='2' fill='${kn}'/><path d='M18 34 Q50 22 82 34' fill='none' stroke='${bl}' stroke-width='3.4'/><path d='M18 34 L50 50 L82 34' fill='none' stroke='#e8dcc0' stroke-width='.8'/><rect x='44' y='60' width='12' height='4' fill='${gd}'/>`;
 return `<svg viewBox='0 0 100 100' class='donen'>${P[t]||P.kilic}</svg>`;}
function incelemeHTML(){const w=S.kiliclar[S.incele];S.yeniSilah=w;const h=yeniSilahHTML().replace('Örsten çıktı','İnceleme').replace(/<div class="chips">[\s\S]*<\/div><\/div>$/,'<div class="chips"><button class="go" data-a="inceleKapat">Kapat</button></div></div>');S.yeniSilah=null;return h;}
function dovmeFaz(a){const md=a.maden?MADEN[a.maden].ad.toLocaleLowerCase('tr'):'malzemeyi';const g=a.gecen,n=a.gun;
 if(g===0)return `1. gün: körüğü basıyorsun; ${md} ocakta kor gibi kızarıyor.`;
 if(g<n-1)return `${g+1}. gün: çekiç örse iniyor, kıvılcımlar uçuşuyor; ağzı inceltip katlıyorsun.`;
 return `${n}. gün: su veriyorsun, tıslayan buhar yükseliyor; biley taşında ağzı açıp kabzayı takıyorsun.`;}
function yeniSilahHTML(){const w=S.yeniSilah,T=SILAHLAR[w.t],st=silahStat(w);
 return `<div class="win"><h3>❖ Örsten çıktı · ${T.ad}</h3><div class="ors"><div class="orsl"><div class="donsar">${silahSvg(w.t,w.q).replace("class='donen'",'')}</div><div class="kivilcim"></div></div><div class="orsr">
 <div class="mapt">${T.ad}</div><div class="kal" style="color:${statRenk(w.q)}">Kalite ${w.q}/100 · ${'★'.repeat(Math.max(1,Math.round(w.q/20)))}${'☆'.repeat(5-Math.max(1,Math.round(w.q/20)))}</div>
 ${STATAD.map((a,i)=>`<div class="st" style="animation-delay:${(1.2+i*0.2).toFixed(1)}s"><span>${a}</span><span class="bar"><i style="width:${st[i]}%;background:${statRenk(st[i])}"></i></span><b style="color:${statRenk(st[i])}">${st[i]}</b></div>`).join('')}
 <div class="note">Silah gücü ${silahGucu(w)} · bu şehirde ≈ ${silahFiyat(S.sehir,w)} akçe</div></div></div>
 <div class="chips"><button class="chip" data-a="silahKusanYeni">🗡 Hemen kuşan</button><button class="go" data-a="silahTamam">Çantaya koy</button></div></div>`;}
function atolyeTahmin(c,t){const T=ATOLYE_TUR[t];return Math.round((ATOLYE_CIKTI*fiyat(c,T.c)*0.92-ATOLYE_GIRDI*fiyat(c,T.g)*1.05-ATOLYE_UCRET)*ATOLYE_OLCEK);}
function topFiyat(c,g,n,yon){let st=S.pazar[c][g],t=0,k=0;const h=hedef(c,g),m=marj();
 for(let i=0;i<n;i++){if(yon>0&&st<1)break;const f=MALLAR[g].b*Math.pow(clamp((h+2)/(st+2),0.25,4),0.5);const v=yon>0?Math.max(1,Math.ceil(f*(1+m))):Math.max(1,Math.floor(f*(1-m)));if(yon>0&&t+v>S.para)break;t+=v;k++;st+=yon>0?-1:1;}return [k,t];}
function enIyiSatis(g){let en=null;for(const c in S.fiyatDefteri){if(c===S.sehir)continue;const f=S.fiyatDefteri[c].f[g];if(f&&(!en||f>en.f))en={c,f,gun:S.gun-S.fiyatDefteri[c].gun};}return en;}
function pazarHTML(){const c=S.sehir,mesgul=!!S.aktif;pazarGor(c);const kat=UI.pazarKat||'yemek';const e=erzakGun();
 const satir=Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel&&MALLAR[g].kat===kat).map(g=>{const sa=S.stok[g]||0,a=alis1(c,g),s=satis1(c,g),[bt,bc]=bolluk(c,g),koy=KOYLER[c].some(([k])=>k===g),sec=UI.malSec===g;
  const r=fiyat(c,g)/MALLAR[g].b,ok=r<0.85?'▼':r>1.15?'▲':'';
  return `<button class="mal ${sec?'on':''}" data-a="malSec" data-g="${g}"><span class="mik">${ik(g)}</span><span class="mad"><b>${MALLAR[g].ad}</b><small>${koy?'<span class="tag">köy</span>':''}${bt?`<span class="tag ${bc}">${bt}</span>`:''}${sa?`<span class="tag" style="color:var(--fg)">sende ${sa}</span>`:''}${sa&&S.maliyet[g]&&S.maliyet[g].a>0?(()=>{const d=s-S.maliyet[g].t/S.maliyet[g].a;return `<span class="tag" style="color:${d>=0?'var(--green)':'var(--red)'}">tanesi ${isaret(Math.round(d))}</span>`;})():''}</small></span><span class="mfi"><span>Al <b>${a}</b></span><span>Sat <b>${s}</b></span><small style="color:${r<0.85?'var(--green)':r>1.15?'var(--red)':'var(--muted)'}">${ok} taban ${MALLAR[g].b}</small></span></button>${sec?malDetay(g):''}`;}).join('');
 const kl=S.kiliclar.length?`<div class="sec"><h4>⚔ Silahların</h4>${S.kiliclar.map((w,i)=>`<button class="mini" data-a="kilicSat" data-i="${i}" ${mesgul?'disabled':''}>${silahIkon(w.t)} ${silahAd(w)} → ${silahFiyat(c,w)} akçe</button>`).join(' ')}</div>`:'';
 return `${elimdekilerHTML(c)}<div class="tx"><p class="muted">💰 ${fmt(S.para)} akçe · 🍞 yemeğin ${yemekToplam()} çuval${e!==null?' ('+e+' gün)':''} · 🎒 yük ${Math.round(yuk())}/${Math.round(kapasite())}${yuk()>kapasite()?' · <span style="color:var(--red)">fazla yük, yolculuk uzar</span>':''} · al/sat farkı %${Math.round(marj()*100)}</p></div>
 ${partiSayi()?`<div class="chips"><button class="chip" data-a="erzakAl" ${mesgul?'disabled':''}>🍞 Kısayol: 10 günlük erzak al<small>Erzakın şu an ${e} gün. En ucuz yemekler alınır; 3 çeşit yemek morali yükseltir.</small></button></div>`:''}
 <div class="sec"><div class="seg wrap">${KATLAR.map(([k,a])=>`<button class="${k===kat?'on':''}" data-a="pazarKat" data-k="${k}">${a}</button>`).join('')}</div>
 <p class="note">Bir mala dokun: miktar seç, toplam fiyatı ve başka şehirde kaça satıldığını gör. ▼ ucuz, ▲ pahalı (taban fiyata göre).</p>
 ${kat==='hayvan'?'<p class="note">Yük beygiri 45, katır 30 yük taşır. Binek atı yolculuğu %15 kısaltır. Hayvanlar yemek yemez.</p>':''}${kat==='hediye'?'<p class="note">Hediyelik mallar lordlara verilir; ilişki, malın o şehirdeki değerine göre artar.</p>':''}
 <div class="mlist">${satir}</div></div>${kl}${pazarGiysiHTML()}`;}
function malDetay(g){const c=S.sehir,mesgul=!!S.aktif,n=UI.miktar||1,sa=S.stok[g]||0;
 const [ka,ta]=topFiyat(c,g,n,1),[ks,ts]=topFiyat(c,g,Math.min(n,sa),-1);const m=S.maliyet[g]&&S.maliyet[g].a>0?S.maliyet[g].t/S.maliyet[g].a:null;
 const en=enIyiSatis(g);const dd=S.dedikodu.find(d=>d.g===g&&d.durum!=='yalan'&&S.gun-d.gun<20);
 const kat=MALLAR[g].w?`her biri ${MALLAR[g].w} yük`:MALLAR[g].kap?`+${MALLAR[g].kap} taşıma kapasitesi`:'yük tutmaz';
 return `<div class="detay"><div class="satir"><span>Pazarda ≈ ${Math.floor(S.pazar[c][g])} ${MALLAR[g].br}</span><span>${kat}</span></div>
 ${sa?`<div class="satir"><span>Sende ${sa}</span><span>${m?'alış ort. '+Math.round(m)+' akçe':''}</span></div>`:''}
 <div class="satir"><span>${en?`En iyi bilinen satış: <b>${CITIES[en.c].ad} ${en.f}</b> <span class="note">(${en.gun?en.gun+' gün önce':'bugün'})</span>`:'Başka pazar fiyatı bilmiyorsun.'}</span></div>
 ${dd?`<div class="satir note">🗣 ${esc(dd.mesaj)}</div>`:''}
 <div class="adet"><button class="mini" data-a="miktar" data-v="-5">−5</button><button class="mini" data-a="miktar" data-v="-1">−1</button><b>${n}</b><button class="mini" data-a="miktar" data-v="1">+1</button><button class="mini" data-a="miktar" data-v="5">+5</button><button class="mini" data-a="miktar" data-v="max">En çok</button></div>
 <div class="row2"><button class="go" data-a="al" data-t="${g}" data-n="${n}" ${ka>0&&!mesgul?'':'disabled'}>Al ${ka} · ${ta} akçe</button><button class="alt" style="margin-top:0" data-a="sat" data-t="${g}" data-n="${n}" ${ks>0&&!mesgul?'':'disabled'}>Sat ${ks} · ${ts} akçe${m&&ks?` (${isaret(Math.round(ts-m*ks))})`:''}</button></div>
 <p class="note">Fiyat her birimde değişir: aldıkça pahalanır, sattıkça ucuzlar. Gösterilen toplam bunu hesaba katar.</p></div>`;}
