/* ================= ADIM 35: KADEMELİ AÇILAN ÖZELLİKLER, ÖĞRETİCİ, İKNA MİNİ OYUNU ================= */
const KILIT=[
 {id:'ordu',i:'⚔',ad:'Ordu sekmesi',kosul:'İlk askerini topla',k:()=>orduSay()>0,
  s:['Alttaki ⚔ Ordu sekmesinde askerlerini, ücretlerini ve erzağını görürsün.','Askerler savaştıkça tecrübe kazanır; tecrübe dolunca bir üst birliğe yükseltirsin.','Erzak bitmesin: pazardan buğday, et gibi yiyecek al. Aç ordu asker kaybeder.'],git:{sekme:'ordu'}},
 {id:'tuccar',i:'🧳',ad:'Tüccar',kosul:'İlk malını sat ya da 3 gün geçir',k:()=>((S.say||{}).sat||0)>0||S.gun>=3,
  s:['Çarşı › 🧳 Tüccar.','🧵 Terzi: kıyafet al; iyi giyim saygınlık getirir.','🗣 Sohbet: başka şehirlerin fiyat dedikodusunu öğren, kârlı ticaret yolunu bul.'],git:{sehirSek:'carsi',panel:'tuccar',tucSek:'terzi'}},
 {id:'mekan',i:'🕌',ad:'Şehrin mekânları',kosul:'Handa dinlen ya da 4 gün geçir',k:()=>((S.say||{}).dinlen||0)>0||S.gun>=4||orduSay()>=10,
  s:['🕌 Mekânlar sekmesinde han dışında ibadethane, hamam ve eğlence yerleri açıldı.','Hamam canını, ibadethane ve eğlence ordunun moralini yükseltir.','Her medeniyetin kendine özgü mekânı var: Osmanlı\'da hamam, Avrupa\'da meyhane ve tiyatro.'],git:{sehirSek:'mekan'}},
 {id:'demirci',i:'⚒',ad:'Demirci',kosul:'İlk yolculuğunu yap, 250 akçe biriktir ya da 7 gün geçir',k:()=>((S.say||{}).yol||0)>0||S.para>=250||S.gun>=7,
  s:['Çarşı › ⚒ Demirci: silahlar tek elli, çift elli, mızrak ve menzilli diye ayrılmış.','Malzemeyi (demir, kömür, kereste) pazardan al; eksik kalanı demirci parayla tamamlar.','Zanaatin arttıkça kalite yükselir. Dövdüğün silahı kuşan ya da sat. 🛡 Zırhçı sekmesinden zırh al.'],git:{sehirSek:'carsi',panel:'demirci'}},
 {id:'saray',i:'🏛',ad:'Saray kapıları',kosul:()=>`Nam: ${NAM[1].ad} ol (itibar ${NAM[1].i})`,k:()=>nam()>=1,
  s:['Lordlar seni artık bahşişsiz kabul ediyor: 🏛 Saray › Lordun salonu.','Lord hizmetine girebilirsin: paralı askerlik, tımar, vasallık. Haftalık gelir ve daha büyük ordu sınırı.','Şehirlerdeki tarihî şahıslarla (⭐) tanışabilirsin; görev ve büyük itibar verirler.'],git:{sehirSek:'saray'}},
 {id:'atolye',i:'🏗',ad:'Atölye kurmak',kosul:()=>`${Math.round(ATOLYE_BEDEL*0.8)} akçe biriktir ya da 25 gün geçir`,k:()=>S.para>=ATOLYE_BEDEL*0.8||S.gun>=25,
  s:['Çarşı › 🏗 Atölye: bir atölye kur, her hafta kendiliğinden mal üretip satsın.','Çevresinde hammadde köyü olan şehirde atölye daha kârlı.','Sen yoldayken de para kazandırır.'],git:{sehirSek:'carsi',panel:'atolye'}},
 {id:'kervan',i:'🐪',ad:'Kervanlar',kosul:'1000 akçe biriktir ya da 40 gün geçir',k:()=>S.para>=1000||S.gun>=40||S.beceri.ticaret>=100,
  s:['Tüccar › 🐪 Kervanlar: bir kervanbaşı tut; iki şehir arasında senin yerine ticaret yapsın.','Muhafız koyarsan haydut riski azalır.','Kervanlar haftalık kâr getirir ama yağmalanabilir.'],git:{sehirSek:'carsi',panel:'tuccar',tucSek:'kervan'}},
 {id:'emlak',i:'🏡',ad:'Mülk ve vakıf',kosul:'1800 akçe biriktir ya da 60 gün geçir',k:()=>S.para>=1800||S.gun>=60,
  s:['🏡 Mülk sekmesi: çiftlik, maden ocağı, liman payı, han ve at çiftliği satın al.','Çiftliği ilkbaharda ek, sonbaharda hasadı ambardan sat. Kâhya tutarsan ekimi o yapar.','Vakıf kurup halkın gönlünü kazan. Savaşmadan zenginleşmenin yolu bu: servet zaferi normalde 600.000 akçe (zorluğa göre değişir).'],git:{sehirSek:'mulk'}},
 {id:'sarraf',i:'💰',ad:'Sarraf ve iltizam',kosul:()=>`3000 akçe biriktir ya da Nam: ${NAM[2].ad} ol`,k:()=>S.para>=3000||nam()>=2,
  s:['🏛 Saray sekmesinde lorda faizle borç verebilirsin (lordla ilişki 10 gerekir).','Osmanlı, Safevi ve Kırım şehirlerinde bir yılın vergisini peşin alıp (iltizam) topladıkça kazanırsın.','Büyük servet ve güçlü dostlarla vezirliğe giden siyaset yolu da buradan başlar.'],git:{sehirSek:'saray'}},
 {id:'fetih',i:'🏰',ad:'Kuşatma ve fetih',kosul:()=>`Nam: ${NAM[2].ad} ol ya da 40 askere ulaş`,k:()=>nam()>=2||orduSay()>=40,
  s:['Şehirden çıkınca haritada “🏰 Kuşat” düğmesi çıkar (50 asker ve Nam gerekir).','Kuşatmada önce surları döv, sonra hücum et. Kazanırsan şehir senin olur.','Fethettiğin şehre vali ata, vergi koy, garnizon bırak.'],git:{sekme:'harita',dunya:true}}
];
function acik(id){return !S||!S.acik||(typeof CFG!=='undefined'&&CFG.hepsiAcik)||S.acik[id]!=null;}
const kilitKosul=K=>typeof K.kosul==='function'?K.kosul():K.kosul;
function kilitKontrol(){if(!S||S.ekran!=='oyun')return;
 if(!S.acik){S.acik={};if(S.gun>0)KILIT.forEach(K=>S.acik[K.id]=-1);return;}
 S.acilisK=S.acilisK||[];
 KILIT.forEach(K=>{if(S.acik[K.id]==null&&K.k()){S.acik[K.id]=S.gun;if(!(S.ogretici&&K.id==='ordu')&&!(typeof CFG!=='undefined'&&CFG.hepsiAcik))S.acilisK.push(K.id);}});}
function sakinMi(){return !S.aktif&&!S.enc&&!S.savas&&!S.duello&&!S.ikna&&!S.ogretici&&!S.parsomen&&!S.hikayeKart&&!S.olum&&!S.esirSecim&&!S.kusatma&&!S.mola&&!S.yerOlay&&!S.ruya&&!S.dugun&&!S.yeniSilah;}
function acilisOverlay(){const L=S.acilisK||[];if(!L.length||!sakinMi())return '';const K=KILIT.find(x=>x.id===L[0]);if(!K){L.shift();return '';}
 const n=KILIT.filter(x=>acik(x.id)).length;
 return `<div class="acilisov"><div class="acilis"><div class="acikon"><span>${K.i}</span><b>🔓</b></div><p class="acust">Yeni açıldı</p><h3>${K.ad}</h3><ol>${K.s.map(x=>`<li>${x}</li>`).join('')}</ol>
 <div class="acbtn"><button class="go" data-a="acilisGit">👉 Göster</button><button class="chip" data-a="acilisTamam">Tamam</button></div><p class="note">Açılan özellikler ${n}/${KILIT.length}${L.length>1?` · sırada ${L.length-1} yeni özellik daha`:''} · hepsi evindeki Defter'de</p></div></div>`;}
function acilisGit(){const id=(S.acilisK||[]).shift(),K=KILIT.find(x=>x.id===id);if(!K)return;const g=K.git||{};
 S.son=null;S.sohbet=null;S.hanciKonus=null;S.incele=null;
 if(g.sekme&&!g.dunya){UI.sekme=g.sekme;return;}
 UI.sekme='harita';
 if(g.dunya){S.mod='dunya';S.panel=null;return;}
 S.mod='sehir';S.hedef=null;if(g.sehirSek)UI.sehirSek=g.sehirSek;S.panel=g.panel||null;if(g.tucSek)UI.tucSek=g.tucSek;}
function kilitListeHTML(){const ac=KILIT.filter(K=>acik(K.id)),kap=KILIT.filter(K=>!acik(K.id));
 return `<h4>🔓 Açılanlar (${ac.length}/${KILIT.length})</h4><p class="note">Oyun ilerledikçe yeni özellikler açılır; her biri açıldığında nasıl kullanılacağını gösteririm.</p><div class="kilitler">${ac.map(K=>`<span class="kl on">${K.i} ${K.ad}</span>`).join('')}${kap.map(K=>`<span class="kl"><b>🔒 ${K.ad}</b><small>${kilitKosul(K)}</small></span>`).join('')}</div>`;}

/* ---------- öğretici ---------- */
function ogrKul(){return S.civ?S.civ.k:'osm';}
function ogrBasla(tekrar){S.ogretici={adim:0,tekrar:!!tekrar};}
function ogrIleri(){const O=S.ogretici,kul=ogrKul();if(!O)return;
 if(O.adim===0){O.gon=Array.from({length:6},(_,i)=>({ad:erkekAd(kul),al:false}));O.adim=1;}
 else if(O.adim===1){const n=O.gon.filter(g=>g.al).length;if(n<3)return;if(!O.tekrar){askerEkle(tk('acemi',kul),n);S.acik=S.acik||{};if(S.acik.ordu==null)S.acik.ordu=S.gun;}O.alinan=n;O.adim=2;}
 else if(O.adim===2){O.hoca=(kul==='osm'?'Yaşlı sipahi ':kul==='saf'?'Yaşlı kızılbaş ':kul==='kir'?'Yaşlı mirza ':'Yaşlı asker ')+erkekAd(kul);O.adim=3;}
 else if(O.adim===3){O.reis=rnd(haydutAdlar());O.adim=4;}}
function ogrDuello(){const O=S.ogretici;duelloBaslat({tip:'ogretici',ad:O.hoca,hasar:5,sure:6,ek:4-vurusGerek(0)});}
function ogrSec(k){const O=S.ogretici;O.adim=5;O.yol=k;
 if(k==='savas'){savasBaslat({ad:O.reis,sayi:2});S.savas.ogr=true;S.savas.arazi='ova';UI.sekme='harita';}
 else if(k==='reis')duelloBaslat({tip:'ogrreis',ad:O.reis,hasar:8,sure:5,ek:5-vurusGerek(0)});
 else iknaBaslat({ad:O.reis,sayi:6,ogr:true});}
function ogrBitir(){const O=S.ogretici;S.ogretici=null;
 S.son={metin:O.tekrar?'Öğreticiyi bir kez daha tamamladın.':`Köy ağası el sallayıp uğurladı: "Gözün açık olsun." Artık kendi yolundasın. Üst şeritteki 📌 hedefleri izle; yeni özellikler açıldıkça sana göstereceğim.`,chg:[]};
 kilitKontrol();}
function miniDuel(h,yazi){const d={ad:'hoca'+h,hamle:h,faz:'sec',tip:'ogretici'};return `<div class="ogrmini"><div class="ogrmf">${rakipSVG(d)}</div><p>${yazi}</p></div>`;}
function ogreticiHTML(){const O=S.ogretici,a=O.adim,kul=ogrKul();
 const ust=`<div class="ogrust"><span>🎓 Öğretici</span><span class="steps">${[0,1,2,3,4,5].map(i=>`<span class="${i<=a?'on':''}"></span>`).join('')}</span><button class="dteslim" data-a="ogrAtla">Atla ⏭</button></div>`;
 let ic='';
 if(a===0)ic=`${scene('kapi')}<h2>Yolun başı</h2><p>Bu kısa öğretici sana oyunun temelini gösterir. Gerisi ilerledikçe, sırası gelince açılacak; her biri açıldığında ne işe yaradığını anlatacağım.</p>
  <div class="ogrlist"><p><b>🧑 1.</b> Köyden asker toplamak ve asker kademeleri</p><p><b>⚔ 2.</b> Kılıç dövüşü: sol, sağ, blok, eğil</p><p><b>🏴 3.</b> Haydutla karşılaşma: savaş, düello ya da laf</p></div>
  <button class="go" data-a="ogrIleri">▶ Başla (3 dakika)</button>`;
 else if(a===1){const n=O.gon.filter(g=>g.al).length;
  ic=`${scene('koy')}<h2>Köy meydanı</h2><p class="koc">👉 Ordu olmadan yollar tehlikeli. Köyün gençleri meydanda toplanmış. <b>Yanına almak istediklerine dokun</b> (en az 3).</p>
  <div class="gonullu">${O.gon.map((g,i)=>`<button class="gk ${g.al?'on':''}" data-a="ogrGon" data-i="${i}">${portre({tip:'delikanli',kul,seed:'gon'+i+g.ad,ruh:g.al?'mutlu':'notr',uid:'g'+i})}<b>${esc(g.ad)}</b><small>${g.al?'✓ seninle':'gönüllü'}</small></button>`).join('')}</div>
  <p class="note">Köylerden az asker çıkar (birkaç kişi); şehirlerin arenasında çok. Büyük bir ordu için köy köy dolaşman gerekir. Asker toplamak gerçek oyunda para ister; bunlar köy ağasının hediyesi.</p>
  <button class="go" data-a="ogrIleri" ${n>=3?'':'disabled'}>${n>=3?`✓ ${n} gönüllüyle devam et`:`Seçilen ${n}/3`}</button>`;}
 else if(a===2){const ad=t=>(ASKER_KUL[kul]&&ASKER_KUL[kul][t])||ASKERLER[t].ad;
  const kol=[['azap','yeniceri'],['okcu','kemankes'],['akinci','sipahi']];
  ic=`<h2>Asker kademeleri</h2><p class="koc">👉 ${O.alinan||0} acemi artık seninle. Askerler savaştıkça <b>tecrübe</b> kazanır; tecrübe dolunca ⚔ Ordu sekmesinden bir üst kademeye yükseltirsin.</p>
  <div class="kademe"><div class="kd0">${ASKERLER.acemi.ik} <b>${ad('acemi')}</b><small>güç ${ASKERLER.acemi.guc} · ucuz</small></div><div class="kdok">⬇</div>
  <div class="kdkol">${kol.map(([t1,t3])=>`<div><div class="kd1">${ASKERLER[t1].ik} <b>${ad(t1)}</b><small>${SINIFAD[ASKERLER[t1].sinif]} · güç ${ASKERLER[t1].guc}</small></div><div class="kdok">⬇</div><div class="kd3">${ASKERLER[t3].ik} <b>${ad(t3)}</b><small>güç ${ASKERLER[t3].guc}</small></div></div>`).join('')}</div></div>
  <p class="note">Üst kademe çok daha güçlüdür ama günlük ücreti ve eğitim bedeli yüksektir. Süvari açık ovada, okçu tepede, piyade dar geçitte üstündür. Bazı başkentlerin köylerinde seçkin askerler de bulunur (İstanbul'da yeniçeri gibi).</p>
  <button class="go" data-a="ogrIleri">Anladım ▶</button>`;}
 else if(a===3)ic=`<h2>Kılıç dövüşü</h2><p class="koc">👉 ${esc(O.hoca)} sana kılıç tutmayı gösterecek. Rakibin duruşunu oku, doğru karşılığı ver:</p>
  <div class="ogrminiler">${miniDuel('sol','Soldan saldırıyor → <b>🛡 Sol blok</b>')}${miniDuel('ust','Tepeden indiriyor → <b>⬇ Eğil</b>')}${miniDuel('gsol','Solunu kapatmış → <b>⚔ Sağ vuruş</b>')}${miniDuel('acik','Açık verdi → <b>⚔ Vur!</b>')}</div>
  <p class="note">Doğru blok rakibin dengesini bozar, ardından vurursun. Antrenmanda doğru düğme parlayacak; gerçek dövüşte ipucu olmayacak.</p>
  <button class="go" data-a="ogrDuello">⚔ Antrenmana başla</button>`;
 else if(a===4)ic=`${scene('savas')}<h2>Yol kesildi!</h2><p>${O.sonuc?`<span class="note">${esc(O.sonuc)}</span><br>`:''}Köyden dönerken <b>${esc(O.reis)}</b> ve 5 adamı yolunu kesti: "Keseni bırak, yolcu!"</p>
  <p class="koc">👉 Gerçek yolculuklarda da bu seçenekler çıkar. Birini seç:</p>
  <div class="ogrsec"><button class="chip" data-a="ogrSec" data-k="savas">⚔ Ordunla savaş<small>Düzen seç, emir ver. Askerlerin tecrübe kazanır.</small></button>
  <button class="chip" data-a="ogrSec" data-k="reis">🗡 Reisini düelloya çağır<small>Az önce öğrendiğin dövüş; bu kez ipucu yok.</small></button>
  <button class="chip" data-a="ogrSec" data-k="konus">🗣 Konuşarak çöz<small>Savaş tek çözüm değil. Ruh hâlini oku, doğru sözü seç.</small></button></div>`;
 else{const kap=KILIT.filter(K=>!acik(K.id));
  ic=`${scene('kapi')}<h2>Yolun açık</h2>${O.sonuc?`<p>${esc(O.sonuc)}</p>`:''}
  <p class="koc">✓ Artık açık: ⚖ Pazar · 🏚 Han · 🏟 Arena (asker, turnuva) · 🏗 Gündelik iş · 🏟 Arena · 🗺 Harita ve köyler${acik('ordu')?' · ⚔ Ordu':''}</p>
  <h4>🔒 İlerledikçe açılacak</h4><div class="kilitler">${kap.map(K=>`<span class="kl"><b>${K.i} ${K.ad}</b><small>${kilitKosul(K)}</small></span>`).join('')}</div>
  <p class="note">Ne yapacağını bilemezsen üstteki 📌 hedef şeridine bak. İstersen Menü › Ayarlar'dan bütün özellikleri baştan açabilirsin.</p>
  <button class="go" data-a="ogrBitir">🏁 Oyuna başla</button>`;}
 return `<div class="ogrfs">${ust}<div class="ogric">${ic}</div></div>`;}
function ogrKocSavas(){const sv=S.savas;if(!sv||!sv.ogr)return '';
 return `<div class="kocbar">🎓 ${!sv.duzen?'1) Kendin savaşacak mısın, çadırdan mı yöneteceksin seç. 2) Bir <b>düzen</b> seç.':'Her emir bir tur. Arazi açık ova: <b>süvari</b> burada güçlü ama senin acemilerin piyade; <b>merkezden ilerle</b> ya da okçuları dene. 3 turda bitir!'}</div>`;}

/* ---------- ikna: söz oyunu ---------- */
const IKNA_YOL=[['anlayis','🤝','Anlayış göster'],['ovgu','👑','Öv'],['teklif','💰','Para teklif et'],['gozdagi','😠','Gözdağı ver'],['kurnaz','🦊','Kurnazlık et']];
const IKNA_HAL={aclik:{ad:'Aç ve çaresiz',i:'🍞'},gurur:{ad:'Gururlu',i:'🦁'},korku:{ad:'Korkuyor',i:'😰'},hirs:{ad:'Açgözlü',i:'💰'},suphe:{ad:'Şüpheci',i:'🤨'}};
const IKNA_SOZ={
 aclik:['Üç gündür ağzımıza lokma girmedi. Ya kesen ya canın!','Köyde çocuklarım aç bekliyor. Başka yolum yok, anla beni.','Ağa toprağımızı elimizden aldı. Bu dağlar besliyor bizi artık.','Kış geliyor, ambarımız bomboş. Ne verirsen al, ne istersen ver!'],
 gurur:['Bu dağların aslanı benim! Kimse benim yolumdan izinsiz geçemez.','Bana yol kesen deme; ben bu sırtların beyiyim!','Benim adımı duyan titrer. Sen kim oluyorsun?','Bir zamanlar sipahiydim ben, bilesin. Bana tepeden bakma!'],
 korku:['Ç-çabuk ver ne varsa! Arkandakiler… kaç kişi onlar?','Beyin adamları peşimizde. Uzatma, çabuk ol!','(Gözü arkandaki tozda) Yanında başkaları da mı var?','Asılmak istemiyoruz… kesesini veren gitsin, o kadar.'],
 hirs:['Kesen ağır görünüyor yolcu. Hepsi bizim!','Duyduk ki tüccarmışsın. Altınların nerede?','Az değil, çok isteriz. Atını da, kılıcını da!','Bize ne kazandıracaksın, onu söyle.'],
 suphe:['Sen kimsin? Beyin casusu musun yoksa?','Yalan söylersen anlarım. Nereye gidiyorsun?','Geçen gelen de “dostum” dedi, sonra bizi sancakbeyine sattı.','Gözlerin bir şey saklıyor gibi…']};
const IKNA_ETKI={
 aclik:{anlayis:[2,0],ovgu:[0,1],teklif:[3,0],gozdagi:[0,3],kurnaz:[1,1]},
 gurur:{anlayis:[1,0],ovgu:[3,0],teklif:[0,2],gozdagi:[0,3],kurnaz:[1,1]},
 korku:{anlayis:[2,0],ovgu:[0,1],teklif:[1,0],gozdagi:[3,0],kurnaz:[2,0]},
 hirs:{anlayis:[0,2],ovgu:[1,0],teklif:[2,0],gozdagi:[0,2],kurnaz:[3,0]},
 suphe:{anlayis:[3,0],ovgu:[0,2],teklif:[1,1],gozdagi:[1,1],kurnaz:[0,3]}};
const IKNA_TEPKI={
 iyi:{aclik:'(Gözleri doldu) …Allah razı olsun senden.',gurur:'(Göğsü kabardı) Hah! Doğru söze ne denir.',korku:'(Bir adım geri attı) Peki… peki, sakin ol.',hirs:'(Gözleri parladı) Hımm… anlat bakalım.',suphe:'(Kaşları gevşedi) Dürüst birine benziyorsun.'},
 kotu:{aclik:'Karnımız aç, sen hâlâ laf mı ediyorsun?!',gurur:'Bana ders mi veriyorsun?! Kim olduğumu bilmiyorsun!',korku:'Sus! Çok konuşuyorsun!',hirs:'Masal dinlemeye vaktim yok!',suphe:'İşte yalan! Biliyordum!'},
 orta:['Hımm. Belki de haklısın.','(Adamlarına baktı) Bir dinleyelim bakalım.','Söylediğinde bir doğruluk payı var.'],
 bos:['(Omuz silkti) Hıh.','Bu laflar karın doyurmaz.','(Sakalını sıvazladı, bir şey demedi.)']};
function iknaTeklif(I){return Math.round(Math.max(10,I.sayi*4)*(1+0.5*(I.teklifN||0)));}
function iknaBaslat(o){const p=snap();const hal=Object.keys(IKNA_HAL);
 const kul=S.aktif?SEHIR_KULTUR(S.aktif.to):(S.sehir?SEHIR_KULTUR(S.sehir):'osm');
 S.ikna=Object.assign({ikna:0,ofke:o.ogr?0:2,tur:0,max:o.ogr?8:6,hedef:o.ogr?7:Math.min(18,12+Math.floor(o.sayi/8)),ana:rnd(hal),faz:'sec',teklifN:0,kul,p},o);
 iknaTur();}
function iknaTur(){const I=S.ikna;I.tur++;I.hal=Math.random()<0.6?I.ana:rnd(Object.keys(IKNA_HAL));I.soz=rnd(IKNA_SOZ[I.hal]);I.faz='sec';I.son=null;}
function iknaGozGor(){return S.beceri.hitabet>=80||(S.ikna&&S.ikna.ogr);}
function iknaSoz(k,I){const n=orduSay();
 return k==='anlayis'?rnd(['Seni anlıyorum. Kimse bu dağlara heves ederek düşmez.','Kan dökmeden de bir yolu vardır; gel, konuşalım.','Senin de bir anan, bir köyün var. Bunu ben de bilirim.'])
  :k==='ovgu'?rnd(['Adın bu dağlarda dilden dile dolaşıyor; senin gibi bir yiğit yolcu soymaya tenezzül etmez.','Duruşundan belli, sen sıradan bir eşkıya değilsin.','Senin gibi bir yiğit bir beyin sancağı altında olmalıydı.'])
  :k==='teklif'?`Al şu ${iknaTeklif(I)} akçeyi. Ekmek alın, yolumu açın.`
  :k==='gozdagi'?(n>0?`Arkamda ${n} kılıç var. Bir işaretimle hepiniz toprağa düşersiniz.`:'Ben arenada nicelerini yere serdim. Kılıcımı çektirme.')
  :rnd(['Bir saat sonra buradan beyin vergi kervanı geçecek; benimle vakit mi kaybedeceksin?','Sancakbeyinin süvarileri arkamdan geliyor; çabuk karar ver.','Benim kesem boş. Asıl zengin olan arkamdaki tüccar; o bu yoldan gelecek.']);}
function iknaSec(k){const I=S.ikna;if(!I||I.faz!=='sec')return;
 if(k==='teklif'){const t=iknaTeklif(I);if(S.para<t)return;S.para-=t;I.teklifN++;}
 let [ik,of]=IKNA_ETKI[I.hal][k];
 if(k==='gozdagi'){const r=orduSay()/Math.max(1,I.sayi);if(r>=1.5){ik+=1;of=Math.max(0,of-1);}else if(r<0.5)of+=1;}
 if(ik>0){const x=ik*(1+S.beceri.hitabet/700);ik=Math.floor(x)+(Math.random()<x%1?1:0);}
 const kat=ik>=2?'iyi':of>=2?'kotu':ik>=1&&of===0?'orta':'bos';
 if(kat==='iyi')of=Math.max(-1,of-1);else if(!I.ogr)of+=1;
 I.ikna=Math.max(0,I.ikna+ik);I.ofke=clamp(I.ofke+of,0,10);
 const tepki=kat==='iyi'||kat==='kotu'?IKNA_TEPKI[kat][I.hal]:rnd(IKNA_TEPKI[kat]);
 I.son={k,soz:iknaSoz(k,I),tepki,ik,of,kat};I.faz='sonuc';kazan('hitabet',kat==='iyi'?2:1);}
function iknaDevam(){const I=S.ikna;if(!I||I.faz!=='sonuc')return;
 if(I.ikna>=I.hedef){I.faz='son';I.sonuc='kazandi';const bos=cap()-orduSay();I.katil=Math.max(0,Math.min(Math.ceil(I.sayi*0.3),bos));if(I.ogr)I.katil=0;}
 else if(I.ofke>=10){I.faz='son';I.sonuc='kavga';}
 else if(I.tur>=I.max){I.faz='son';I.sonuc=I.ikna>=I.hedef*0.6?'ucret':'kavga';}
 else iknaTur();}
function iknaSon(sec){const I=S.ikna;if(!I||I.faz!=='son')return null;let m;const kul=I.kul;
 if(I.sonuc==='kavga'){S.ikna=null;
  if(I.ogr){if(orduSay()>0){savasBaslat({ad:I.ad,sayi:2});S.savas.ogr=true;S.savas.arazi='ova';}else duelloBaslat({tip:'ogrreis',ad:I.ad,hasar:8,sure:5,ek:5-vurusGerek(0)});return null;}
  if(I.cete&&S.aktif)S.aktif.kampSaldiri=I.cete;if(orduSay()>0)savasBaslat({ad:I.ad,sayi:I.sayi});else duelloBaslat({tip:'reis',ad:I.ad,sayi:I.sayi,hasar:16+Math.round(I.sayi/3),sure:3.5,ek:Math.floor(I.sayi/12)});
  return null;}
 if(I.sonuc==='ucret'){const u=Math.min(S.para,Math.round(I.sayi*2.5));S.para-=u;kazan('hitabet',6);m=`Sözlerin yarı yarıya tuttu. ${I.ad} homurdandı ama ${u} akçe alıp yol verdi.`;}
 else{kazan('hitabet',12);itibarEkle(Math.max(2,Math.round(I.sayi*0.4/namBolen())));S.say=S.say||{};
  if(sec==='al'&&I.katil>0){askerEkle(tk('acemi',kul),I.katil);m=`${I.ad} silahını indirdi. "Senin gibi birinin yanında ekmek de var, onur da." Adamlarından ${I.katil} kişi sana katıldı.`;}
  else m=`${I.ad} silahını indirdi: "Git yolcu, yolun açık olsun." Tek damla kan dökmeden geçtin.`;
  m+=hayduttanZafer();if(I.cete)ceteSil(I.cete);gunlukYaz(`${I.ad} çetesini sözle ikna ettin.`);}
 S.ikna=null;
 if(I.ogr){if(S.ogretici)S.ogretici.sonuc=m;return null;}
 if(S.aktif)S.aktif.durdu=false;
 S.son={metin:m,chg:fark(I.p)};return null;}
function iknaVazgec(){const I=S.ikna;if(!I)return;S.ikna=null;if(I.ogr){if(S.ogretici)S.ogretici.adim=4;return;}if(I.enc)S.enc=I.enc;else if(S.aktif)S.aktif.durdu=false;}
function iknaHTML(){const I=S.ikna;
 const ruh=I.ofke>=6?'kizgin':I.ikna>=I.hedef*0.6?'mutlu':'notr';
 const por=portre({tip:'haydut',kul:I.kul,seed:'ikna'+I.ad,ruh,uid:'ik'});
 const bar=(v,m,cl)=>`<span class="bar"><i style="width:${Math.min(100,v/m*100)}%;background:${cl}"></i></span>`;
 const H=IKNA_HAL[I.hal];
 if(I.faz==='son'){const z=I.sonuc!=='kavga';
  const ic=I.sonuc==='kazandi'?`<h2>🗣 İkna ettin!</h2><p>${esc(I.ad)} kılıcını kınına soktu.</p>${I.katil>0?`<p class="koc">Adamlarından <b>${I.katil}</b> kişi sana katılmak istiyor.</p><button class="go" data-a="iknaSon" data-k="al">🤝 Yanına al (${I.katil} acemi)</button><button class="chip" data-a="iknaSon" data-k="git">Yollarına gönder</button>`:`<button class="go" data-a="iknaSon" data-k="git">Yoluna devam et</button>`}`
   :I.sonuc==='ucret'?`<h2>Yarı yarıya</h2><p>Sabrı tükendi ama öfkesi de yatıştı. Küçük bir geçiş ücreti istiyor.</p><button class="go" data-a="iknaSon" data-k="ode">💰 Öde ve geç (${Math.min(S.para,Math.round(I.sayi*2.5))} akçe)</button>`
   :`<h2>⚔ Laf bitti!</h2><p>${esc(I.ad)} kılıcını çekti: "Yeter bu kadar laf!"</p><button class="go" data-a="iknaSon" data-k="kavga">⚔ ${orduSay()>0?'Savaş düzenine geç':'Kılıcını çek'}</button>`;
  return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="iknason ${z?'z':'y'}"><div class="ikpor">${por}</div>${ic}</div></div>`;}
 const S2=I.son;
 return `<div class="duelfs iknafs">${fsArka('ikna')}
 <div class="dust"><div class="dad2">🗣 ${esc(I.ad)}</div><span class="iktur">Tur ${I.tur}/${I.max}</span><button class="dteslim" data-a="iknaVazgec">↩ Vazgeç</button></div>
 <div class="ikbar"><span>🗣 İkna</span>${bar(I.ikna,I.hedef,'linear-gradient(90deg,#3a9a4a,#8ee08a)')}<b>${I.ikna}/${I.hedef}</b></div>
 <div class="ikbar"><span>🔥 Öfke</span>${bar(I.ofke,10,'linear-gradient(90deg,#c0502a,#ff3a2a)')}<b>${I.ofke}/10</b></div>
 <div class="iksahne"><div class="ikpor ${S2?'k-'+S2.kat:''}">${por}${S2&&S2.ik?`<b class="dsayi vur">+${S2.ik} ikna</b>`:''}${S2&&S2.of>0?`<b class="dsayi yedi">+${S2.of} öfke</b>`:''}</div>
 ${S2?`<div class="ikbalon sen">Sen: “${esc(S2.soz)}”</div><div class="ikbalon o ${S2.kat}">“${esc(S2.tepki)}”</div>`:`<div class="ikbalon o">“${esc(I.soz)}”</div>`}
 <div class="ikhal">${iknaGozGor()?`${H.i} <b>${H.ad}</b> görünüyor`:'❔ Ne hissettiğini kestiremiyorsun <small>(hitabet 80 olunca görünür)</small>'}</div></div>
 ${S2?`<button class="go ikdevam" data-a="iknaDevam">▶ Devam</button>`:`<div class="ikbtn">${IKNA_YOL.map(([k,i,a])=>{const t=k==='teklif'?iknaTeklif(I):0;const dis=k==='teklif'&&S.para<t;const ip=I.ogr&&IKNA_ETKI[I.hal][k][0]>=2;return `<button class="${ip?'ipucu':''}" data-a="iknaSec" data-k="${k}" ${dis?'disabled':''}><b>${i}</b>${a}${k==='teklif'?`<small>${t} akçe</small>`:k==='gozdagi'?`<small>ordun ${orduSay()} / ${I.sayi}</small>`:''}</button>`;}).join('')}</div>`}
 <p class="dnot">${I.ogr?'Öğretici: parlayan yaklaşım bu ruh hâline uyar. ':''}Ruh hâlini oku: aç olana yardım, gururluya övgü, korkana gözdağı, açgözlüye kurnazlık, şüpheciye dürüstlük iyi gelir. Öfke 10 olursa kavga çıkar.</p></div>`;}

/* ---------- düello bitişi: öğretici dalları ---------- */
function duelloBitir(z){const d=S.duello,p=snap();d.bitti=true;d.zafer=z;let m;
 if(d.tip==='ogretici'){kazan('dovus',10);m=z?`${d.ad}: "Bileğin sağlam! Yolda bu hamleleri unutma."`:`${d.ad} seni yere indirdi ama elini uzattı: "Önce hamlesini oku, sonra karşılık ver."`;}
 else if(d.tip==='ogrreis'){if(z){kazan('dovus',12);itibarEkle(5);S.say=S.say||{};S.say.haydut=(S.say.haydut||0)+1;m=`${d.ad} toza düştü; adamları dağılıp kaçtı.`;}else{kazan('dovus',6);m=`${d.ad} seni yere serdi; ama köylüler yetişince haydutlar kaçtı.`;}}
 else if(d.tip==='turnuva'){m=turnuvaSonuc(z);}
 else if(d.tip==='arena'){if(z){S.para+=d.odul;itibarEkle(d.nm);kazan('dovus',16);m=`${d.ad} yere serildi! ${d.odul} akçe ödül aldın.`;}else{kazan('dovus',8);m=`${d.ad} seni yendi. Ders aldın, giriş ücreti gitti.`;}S.arenaLog.unshift(m);S.arenaLog=S.arenaLog.slice(0,6);}
 else{if(z){kazan('dovus',18);itibarEkle(Math.max(2,Math.round(d.sayi*0.6/namBolen())));m=`Reis ${d.ad} toza düştü; adamları dağılıp kaçtı.`+hayduttanZafer();}else{const k=Math.max(5,Math.round(S.para*0.15));S.para=Math.max(0,S.para-k);kazan('dovus',6);m=`Reise yenildin. Seni soyup bıraktılar: ${k} akçe gitti.`;}}
 d.sonMetin=m;d.chg=fark(p);}
function duelloKapat(){const d=S.duello;clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.duello=null;
 if(d.tip==='ogretici'||d.tip==='ogrreis'){if(S.ogretici){S.ogretici.sonuc=d.sonMetin;if(d.tip==='ogretici')ogrIleri();}kaydet();render();window.scrollTo(0,0);return;}
 S.son={metin:d.sonMetin,chg:d.chg||[]};if(d.tip==='turnuva'){S.mod='sehir';S.panel='arena';UI.arenaSek='turnuva';}if(d.tip==='reis'&&S.aktif){S.aktif.durdu=false;}kaydet();render();zamanla();window.scrollTo(0,0);}

function duelDogru(H,k){return H.k==='sal'?H.dogru===k:H.k==='kor'?H.acik===k:k[0]==='v';}
const KILIT_SEK={carsi:['tuccar','demirci','atolye','kervan'],saray:['saray','sarraf'],mekan:['mekan']};
function kilitIpucuHTML(sek){if(typeof CFG!=='undefined'&&CFG.hepsiAcik)return '';const K=(KILIT_SEK[sek]||[]).map(id=>KILIT.find(x=>x.id===id)).find(K=>K&&!acik(K.id));
 return K?`<div class="chip kilitli" aria-disabled="true">🔒 ${K.ad}<small>${kilitKosul(K)}</small></div>`:'';}

function binaKilit(b){return b==='mulk'?'emlak':b==='tuccar'?'tuccar':b==='demirci'?'demirci':b&&b.startsWith('m_')?'mekan':null;}
/* ---- yeni harita zemini: boyalı kabartma resmi + vektör ayrıntılar ---- */
function dunyaZeminCiz(){
 const pt=([lo,la])=>[HX(lo),HY(la)];const f=n=>n.toFixed(1);
 const yumusak=(p,kapali)=>{const q=p.map(pt);const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(kapali){let d='M'+m(q[q.length-1],q[0]).map(f).join(' ');for(let i=0;i<q.length;i++){const n=q[(i+1)%q.length],o=m(q[i],n);d+=' Q'+f(q[i][0])+' '+f(q[i][1])+' '+f(o[0])+' '+f(o[1]);}return d+' Z';}
  let d='M'+q[0].map(f).join(' ');for(let i=1;i<q.length-1;i++){const o=m(q[i],q[i+1]);d+=' Q'+f(q[i][0])+' '+f(q[i][1])+' '+f(o[0])+' '+f(o[1]);}const s=q[q.length-1];return d+' L'+f(s[0])+' '+f(s[1]);};
 const ras=zeminURL();
 const defs=`<defs>
 ${haritaSimgeDefs()}
 <radialGradient id="dz_vin" cx=".5" cy=".5" r=".72"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#140a02" stop-opacity=".5"/></radialGradient>
 <linearGradient id="dz_isik" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4d6" stop-opacity=".16"/><stop offset=".5" stop-color="#fff4d6" stop-opacity="0"/><stop offset="1" stop-color="#3a1e00" stop-opacity=".12"/></linearGradient>
 ${Object.keys(KUL_RENK).concat(['oyuncu']).map(k=>{const r=KUL_RENK[k]||'#f2c75c';return `<radialGradient id="dz_k_${k}"><stop offset="0" stop-color="${r}" stop-opacity=".26"/><stop offset=".6" stop-color="${r}" stop-opacity=".12"/><stop offset="1" stop-color="${r}" stop-opacity="0"/></radialGradient>`;}).join('')}
 </defs>`;
 const dz=DUNYA_DENIZ.map(d=>yumusak(d.pts,true));
 let s=defs+`<rect width="${HAR_W}" height="${HAR_H}" fill="#93a06a"/>`+dz.map(d=>`<path d="${d}" fill="#24587a"/>`).join('');
 if(ras)s+=`<image class="zras" href="${ras}" x="0" y="0" width="${HAR_W}" height="${HAR_H}" preserveAspectRatio="none"/>`;
 else s+=DUNYA_GOL.map(p=>`<path d="${yumusak(p,true)}" fill="#2f6a88"/>`).join('');
 s+=`<rect width="${HAR_W}" height="${HAR_H}" fill="url(#dz_isik)"/>`;
 s+=mevsimKatman();
 /* medeniyet etki alanları: hafif renk */
 s+=parselKatman(dz,DUNYA_ADA.map(p=>yumusak(p,true)));
 /* kıyı çizgisi: koyu ince hat + açık dalga çizgisi */
 s+=`<g fill="none" stroke-linejoin="round">${dz.map(d=>`<path d="${d}" stroke="#16384e" stroke-width=".38" opacity=".55"/><path d="${d}" stroke="#cfe6ee" stroke-width=".18" opacity=".35" transform="translate(.35 .35)"/>`).join('')}${DUNYA_ADA.map(p=>`<path d="${yumusak(p,true)}" stroke="#16384e" stroke-width=".3" opacity=".5"/>`).join('')}</g>`;
 /* koordinat ağı: çok hafif */
 let ag='';for(let lo=10;lo<=50;lo+=10)ag+=`<path d="M${f(HX(lo))} 0 V${HAR_H}"/>`;for(let la=35;la<=60;la+=5)ag+=`<path d="M0 ${f(HY(la))} H${HAR_W}"/>`;
 s+=`<g stroke="#fff3d0" stroke-width=".18" opacity=".18">${ag}</g>`;
 /* nehirler: koyu kenar + parlak su */
 const nh=NEHIRLER.map((p,i)=>[yumusak(p,false),i<14?0.75:0.5]);
 s+=`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${nh.map(([d,w])=>`<path d="${d}" stroke="#1d4560" stroke-width="${w+0.35}" opacity=".55"/>`).join('')}${nh.map(([d,w])=>`<path d="${d}" stroke="#5f9ec0" stroke-width="${w}"/>`).join('')}${nh.map(([d,w])=>`<path d="${d}" stroke="#bfe2f0" stroke-width="${w*0.3}" opacity=".55"/>`).join('')}</g>`;
 /* bölge ve deniz adları */
 s+=DUNYA_YAZI.map(([t,lo,la,tur,fs,rot])=>{const x=f(HX(lo)),y=f(HY(la));const deniz=tur[0]==='d';
  return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-style="italic" font-family="Cinzel,Georgia,serif" letter-spacing="${deniz?1.4:1}" fill="${deniz?'#d6ecf6':'#2e1c08'}" opacity="${deniz?.8:.62}" paint-order="stroke" stroke="${deniz?'#0f2e44':'#f2e6c4'}" stroke-width="${deniz?.5:.45}" stroke-opacity="${deniz?.5:.55}"${rot?` transform="rotate(${rot} ${x} ${y})"`:''}>${t}</text>`;}).join('');
 /* pusula gülü */
 const px=22,py=166,yon=a=>`<path d="M0 -11 Q1.4 -3 0 0 Q-1.4 -3 0 -11Z" fill="#8a1f1f" transform="rotate(${a})"/><path d="M0 -11 Q1.4 -3 0 0Z" fill="#c94a3a" transform="rotate(${a})"/>`;
 s+=`<g transform="translate(${px} ${py})" opacity=".92"><circle r="9.5" fill="#f2e6c4" opacity=".55" stroke="#5a4422" stroke-width=".45"/><circle r="7" fill="none" stroke="#5a4422" stroke-width=".25"/>
  ${[45,135,225,315].map(a=>`<path d="M0 -7 Q.9 -2 0 0 Q-.9 -2 0 -7Z" fill="#5a4422" transform="rotate(${a})"/>`).join('')}${[0,90,180,270].map(yon).join('')}<circle r="1.2" fill="#c9a24a" stroke="#3a2610" stroke-width=".25"/>
  <text y="-12.4" text-anchor="middle" font-size="4" font-family="Cinzel,Georgia,serif" fill="#2a1a08" font-weight="bold" paint-order="stroke" stroke="#f2e6c4" stroke-width=".6">K</text></g>`;
 const gb=5.8*5;s+=`<g transform="translate(40 182)"><rect width="${gb}" height="1.8" rx=".9" fill="#f2e6c4" stroke="#3a2610" stroke-width=".35"/><rect width="${gb/2}" height="1.8" rx=".9" fill="#3a2610"/><text x="${gb+3}" y="1.9" font-size="3.6" font-family="Georgia,serif" font-style="italic" fill="#f2e6c4" paint-order="stroke" stroke="#2a1a08" stroke-width=".7">≈ 5 gün yol</text></g>`;
 /* başlık kartuşu: kıvrımlı tomar */
 s+=`<g transform="translate(5 4)"><path d="M3 0 H63 Q66 0 66 3 V12 Q66 15 63 15 H3 Q0 15 0 12 V3 Q0 0 3 0Z" fill="#f2e6c4" opacity=".92" stroke="#5a4422" stroke-width=".55"/><path d="M5 1.8 H61 Q64.2 1.8 64.2 5 V10 Q64.2 13.2 61 13.2 H5 Q1.8 13.2 1.8 10 V5 Q1.8 1.8 5 1.8Z" fill="none" stroke="#a8823a" stroke-width=".35"/>
  <text x="33" y="7.3" text-anchor="middle" font-size="4.8" font-family="Cinzel,Georgia,serif" fill="#3a2610" font-weight="bold">Memâlik-i Âlem</text><text x="33" y="11.6" text-anchor="middle" font-size="3.1" font-family="Georgia,serif" font-style="italic" fill="#5a4422">Dünya ülkeleri · H. 957 / M. 1550</text></g>`;
 s+=`<rect width="${HAR_W}" height="${HAR_H}" fill="url(#dz_vin)"/><rect x=".8" y=".8" width="${HAR_W-1.6}" height="${HAR_H-1.6}" rx="1.5" fill="none" stroke="#c9a24a" stroke-width="1.4"/><rect x="2.5" y="2.5" width="${HAR_W-5}" height="${HAR_H-5}" rx="1" fill="none" stroke="#2a1a08" stroke-width=".45"/>`;
 return s;}
/* mevsimler: kar örtüsü yukarıdan iner, renkler değişir */
function mevsimKatman(){const a=ayNo();
 let s='<defs><linearGradient id="mvkar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f9fc" stop-opacity=".88"/><stop offset=".55" stop-color="#eef3f8" stop-opacity=".72"/><stop offset=".85" stop-color="#e8eef4" stop-opacity=".35"/><stop offset="1" stop-color="#e8eef4" stop-opacity="0"/></linearGradient>'+
 ['#6aa84a','#c8762a','#d8b050','#f2f6fa'].map((r,i)=>`<radialGradient id="mvr${i}"><stop offset="0" stop-color="${r}" stop-opacity="1"/><stop offset=".7" stop-color="${r}" stop-opacity=".4"/><stop offset="1" stop-color="${r}" stop-opacity="0"/></radialGradient>`).join('')+'</defs>';
 const kar=[46,47,52,58,64,64,64,64,64,63,54,48][a];
 if(kar<62){const h=HY(kar);s+=`<path d="M0 0 H${HAR_W} V${(h-3).toFixed(1)} ${Array.from({length:17},(_,i)=>{const x=HAR_W-(i+1)*HAR_W/17;return `Q${(x+HAR_W/34).toFixed(1)} ${(h+((i*37)%7)-1).toFixed(1)} ${x.toFixed(1)} ${(h-2+((i*53)%5)).toFixed(1)}`;}).join(' ')} Z" fill="url(#mvkar)"/>`;}
 const E=(lo,la,rx,ry,i,op)=>`<ellipse cx="${HX(lo).toFixed(1)}" cy="${HY(la).toFixed(1)}" rx="${rx}" ry="${ry}" fill="url(#mvr${i})" opacity="${op}"/>`;
 if(a<=1||a===11)s+=E(36,39.5,70,22,3,.4)+E(46,38,40,18,3,.36)+E(24,43,30,14,3,.28);
 if(a>=2&&a<=4)s+=E(30,40,90,30,0,.26)+E(20,44,60,24,0,.24)+E(10,46,50,24,0,.2)+E(48,36,40,18,0,.18);
 if(a>=5&&a<=7)s+=E(36,35,110,26,2,.26)+E(16,39,70,20,2,.2);
 if(a>=8&&a<=10)s+=E(14,50,90,34,1,.34)+E(30,52,60,26,1,.28)+E(40,55,50,22,1,.24)+E(30,40,50,18,2,.18);
 return s;}

/* ---- harita simgeleri: kuş bakışı şehirler, köyler, ordular, özel yerler ---- */
const F2=n=>(+n).toFixed(2);
const MI={
 golge:(x,y,rx,ry,op)=>`<ellipse cx="${F2(x)}" cy="${F2(y)}" rx="${F2(rx)}" ry="${F2(ry)}" fill="#1a0e04" opacity="${op||.3}"/>`,
 flama:(x,y,h,renk,w)=>{w=w||1;const t=y-h;return `<path d="M${F2(x)} ${F2(y)} V${F2(t)}" stroke="#2a1d0e" stroke-width="${F2(.22*w)}" stroke-linecap="round"/><path d="M${F2(x)} ${F2(t)} Q${F2(x+1.3*w)} ${F2(t-.4*w)} ${F2(x+2.6*w)} ${F2(t+.3*w)} Q${F2(x+1.5*w)} ${F2(t+.55*w)} ${F2(x+2.3*w)} ${F2(t+1.15*w)} Q${F2(x+1.1*w)} ${F2(t+.95*w)} ${F2(x)} ${F2(t+1.15*w)}Z" fill="${renk}" stroke="#2a1d0e" stroke-width="${F2(.09*w)}"/>`;},
 ev:(x,y,w,h,rot,gi)=>`<g transform="translate(${F2(x)} ${F2(y)}) rotate(${rot})"><rect x="${F2(-w/2+.16)}" y="${F2(-h/2+.2)}" width="${F2(w)}" height="${F2(h)}" rx=".1" fill="#1a0e04" opacity=".38"/><rect x="${F2(-w/2)}" y="${F2(-h/2)}" width="${F2(w)}" height="${F2(h)}" rx=".1" fill="url(#dz_rf${gi})"/></g>`,
 kilic:(r,a)=>`<path d="M${F2(-r)} ${F2(r)} Q${F2(-r*.1)} ${F2(r*.2)} ${F2(r*.9)} ${F2(-r*.95)} Q${F2(r*.05)} ${F2(r*.05)} ${F2(-r*.8)} ${F2(r*1.05)}Z" fill="#e8eef4" stroke="#4a4a52" stroke-width=".06" transform="rotate(${a})"/>`
};
const CATI={isl:[0,1,2],rus:[3,4,5],avr:[6,7,8]};
const CATI_RENK=[['#ecd8b4','#b88a5c'],['#e2c098','#a87048'],['#f0e2c8','#c0a07a'],['#b8a088','#6a5440'],['#c0a890','#7a6048'],['#a8b89a','#5a6e4a'],['#d8805a','#8a3a22'],['#c8704e','#7a321e'],['#e0906a','#9a4a2e']];
function haritaSimgeDefs(){return CATI_RENK.map(([a,b],i)=>`<linearGradient id="dz_rf${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".48" stop-color="${a}"/><stop offset=".52" stop-color="${b}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')+
 `<radialGradient id="dz_kubbe" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#eef4f8"/><stop offset=".45" stop-color="#8aa4b8"/><stop offset="1" stop-color="#3a5064"/></radialGradient>
 <radialGradient id="dz_altin" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff4c0"/><stop offset=".5" stop-color="#d8a838"/><stop offset="1" stop-color="#6a4a10"/></radialGradient>
 <radialGradient id="dz_yer" cx=".48" cy=".45" r=".55"><stop offset="0" stop-color="#e2d2a6" stop-opacity=".78"/><stop offset=".6" stop-color="#cdb98c" stop-opacity=".5"/><stop offset="1" stop-color="#b8a478" stop-opacity="0"/></radialGradient>
 <radialGradient id="dz_ates"><stop offset="0" stop-color="#fff2a0"/><stop offset=".35" stop-color="#ff9a2a" stop-opacity=".9"/><stop offset="1" stop-color="#ff5a00" stop-opacity="0"/></radialGradient>
 <radialGradient id="dz_cadir" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fbf4e4"/><stop offset="1" stop-color="#b8a888"/></radialGradient>
 <radialGradient id="dz_pin" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient>
 <radialGradient id="dz_rozet" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#6a2018"/><stop offset="1" stop-color="#2a0a06"/></radialGradient>`;}
function evPoly(x,y,w,h,rot,y0,y1,dx,dy){const a=rot/57.2958,c=Math.cos(a),sn=Math.sin(a),P=[[-w/2,y0],[w/2,y0],[w/2,y1],[-w/2,y1]].map(([px,py])=>[(x+(dx||0)+px*c-py*sn).toFixed(2),(y+(dy||0)+px*sn+py*c).toFixed(2)]);return 'M'+P.map(p=>p.join(' ')).join('L')+'Z';}
function evToplu(evler){/* evler: [x,y,w,h,rot,gi] -> az sayıda path */const gol=[],ac={},ko={};evler.forEach(([x,y,w,h,r,gi])=>{gol.push(evPoly(x,y,w,h,r,-h/2,h/2,.16,.2));(ac[gi]=ac[gi]||[]).push(evPoly(x,y,w,h,r,-h/2,0));(ko[gi]=ko[gi]||[]).push(evPoly(x,y,w,h,r,0,h/2));});
 return `<path d="${gol.join('')}" fill="#1a0e04" opacity=".38"/>`+Object.keys(ac).map(gi=>`<path d="${ac[gi].join('')}" fill="${CATI_RENK[gi][0]}"/><path d="${ko[gi].join('')}" fill="${CATI_RENK[gi][1]}"/>`).join('');}
function kusBakisi(k,lv){const c=CITIES[k],E=CITY_EK[k],kul=E.kul,rk=sahipRenk(k),b=E.b,s=1.9+b*0.75+(lv>=3?0.3:0),h=hsh(k);
 const isl=['osm','saf','kir'].includes(kul),rus=kul==='mos',cat=isl?CATI.isl:rus?CATI.rus:CATI.avr;
 const EV=[];const n=6+b*3+(lv>=3?6:0);
 for(let i=0;i<n;i++){const a=((h>>>(i%24))%360)/57.3+i*2.39,d=s*(0.32+0.6*(((h>>>((i*7)%27))%100)/100)),x=c.x+Math.cos(a)*d,y=c.y+Math.sin(a)*d*0.8;
  const w=0.72+((h>>>(i%20))%3)*0.2,hh=w*(0.62+((h>>>(i%17))%3)*0.1);EV.push([x,y,w,hh,((h>>>(i%13))%50)-25,cat[i%3]]);}const ev=evToplu(EV);
 let sur='';if(b>=2){const kule=`<path d="${Array.from({length:6+b*2},(_,i)=>{const a=i/(6+b*2)*6.283,x=c.x+Math.cos(a)*s,y=c.y+Math.sin(a)*s*0.82;return `M${F2(x-.42)} ${F2(y)}a.42 .42 0 1 0 .84 0a.42 .42 0 1 0 -.84 0`;}).join('')}" fill="#e4d8b8" stroke="#4a3a24" stroke-width=".12"/>`;
  sur=`<ellipse cx="${F2(c.x+.15)}" cy="${F2(c.y+.25)}" rx="${F2(s)}" ry="${F2(s*0.82)}" fill="none" stroke="#1a0e04" stroke-width=".7" opacity=".35"/><ellipse cx="${F2(c.x)}" cy="${F2(c.y)}" rx="${F2(s)}" ry="${F2(s*0.82)}" fill="none" stroke="#4a3a24" stroke-width=".72"/><ellipse cx="${F2(c.x)}" cy="${F2(c.y)}" rx="${F2(s)}" ry="${F2(s*0.82)}" fill="none" stroke="#e8dcbc" stroke-width=".42"/>${kule}`;}
 const R=0.5+b*0.2;let mz;
 if(isl)mz=`<circle cx="${F2(c.x+.2)}" cy="${F2(c.y+.15)}" r="${F2(R+.12)}" fill="#1a0e04" opacity=".35"/><rect x="${F2(c.x-R*1.1)}" y="${F2(c.y-R*0.2)}" width="${F2(R*2.2)}" height="${F2(R*1.1)}" rx=".15" fill="#e8dcc4" stroke="#6a5a40" stroke-width=".08"/><circle cx="${F2(c.x)}" cy="${F2(c.y-.1)}" r="${F2(R)}" fill="url(#dz_kubbe)" stroke="#2a3a48" stroke-width=".08"/>${b>=2?[-1,1].map(q=>`<path d="M${F2(c.x+q*R*1.35)} ${F2(c.y+.2)} l.55 .45" stroke="#1a0e04" stroke-width=".2" opacity=".3"/><circle cx="${F2(c.x+q*R*1.35)}" cy="${F2(c.y+.2)}" r=".24" fill="#f6f0e2" stroke="#5a4a30" stroke-width=".07"/>`).join(''):''}`;
 else if(rus)mz=[[-0.5,0.1,0.8],[0.45,0,0.65],[0,-0.55,0.55]].map(([dx,dy,r])=>`<circle cx="${F2(c.x+dx+.15)}" cy="${F2(c.y+dy+.18)}" r="${F2(r*R)}" fill="#1a0e04" opacity=".3"/><circle cx="${F2(c.x+dx)}" cy="${F2(c.y+dy)}" r="${F2(r*R)}" fill="url(#dz_altin)" stroke="#5a3a08" stroke-width=".06"/>`).join('');
 else mz=`<g transform="translate(${F2(c.x)} ${F2(c.y)}) rotate(-12)"><rect x="${F2(-R*1.5+.18)}" y="${F2(-R*0.42+.22)}" width="${F2(R*3)}" height="${F2(R*0.84)}" rx=".1" fill="#1a0e04" opacity=".35"/><rect x="${F2(-R*0.42+.18)}" y="${F2(-R*1.1+.22)}" width="${F2(R*0.84)}" height="${F2(R*2.1)}" rx=".1" fill="#1a0e04" opacity=".35"/><rect x="${F2(-R*1.5)}" y="${F2(-R*0.42)}" width="${F2(R*3)}" height="${F2(R*0.84)}" rx=".1" fill="url(#dz_rf7)"/><rect x="${F2(-R*0.42)}" y="${F2(-R*1.1)}" width="${F2(R*0.84)}" height="${F2(R*2.1)}" rx=".1" fill="url(#dz_rf6)"/><circle cx="${F2(-R*1.45)}" cy="0" r="${F2(R*0.38)}" fill="#6a5a4a" stroke="#2a1d0e" stroke-width=".06"/></g>`;
 return `<g class="city" data-c="${k}">${MI.golge(c.x+.4,c.y+.5,s+.7,s*0.82+.6,.22)}<ellipse cx="${F2(c.x)}" cy="${F2(c.y)}" rx="${F2(s+.9)}" ry="${F2(s*0.82+.8)}" fill="url(#dz_yer)"/>${ev}${sur}${mz}${MI.flama(c.x+s*0.45,c.y-s*0.5,2.6+b*0.3,rk,0.85+b*0.1)}</g>`;}
function koylerSVG(){let s='';Object.values(YER).filter(Y=>Y.tur==='koy').forEach(Y=>{const x=Y.x,y=Y.y,sec=S.hedefYer===Y.id,h=hsh(Y.id);
 const tarla={bugday:'#d8b84a',arpa:'#c8b860',uzum:'#6a3a5a',zeytin:'#6a7a3a',ipek:'#7aa04a',yun:'#e8e0c8',at:'#8a6a3a',balik:'#3a7a9a'}[Y.g]||'#a8a05a';
 const kul=SEHIR_KULTUR(Y.c),cat=['osm','saf','kir'].includes(kul)?CATI.isl:kul==='mos'?CATI.rus:CATI.avr;const r=(h%40)-20;
 s+=`<g class="koy" data-y="${Y.id}"><path d="${evPoly(x-1.15,y+.95,2.1,1.3,r,-.65,.65)}${evPoly(x+1.1,y+1.05,1.8,1.1,r,-.55,.55)}" fill="${tarla}" opacity=".72"/>
 ${evToplu([[x-.7,y-.35,.7,.5,r/2,cat[0]],[x+.35,y-.6,.62,.45,-r/3,cat[1]],[x+.1,y+.05,.55,.42,r/4,cat[2]]])}
 ${Y.elit?`<circle cx="${F2(x)}" cy="${F2(y)}" r="2.2" fill="none" stroke="#e8c25a" stroke-width=".22" stroke-dasharray=".5 .35"/>`:''}${sec?`<circle cx="${F2(x)}" cy="${F2(y)}" r="2.8" fill="none" stroke="#f2c75c" stroke-width=".35"/>`:''}<text x="${F2(x)}" y="${F2(y+2.9)}" class="klbl">${Y.ad}</text></g>`;});return s;}
function askerKumesi(x,y,renk,n,sc){sc=sc||1;let s='';for(let i=0;i<n;i++){const cx=x+((i%3)-1)*0.75*sc,cy=y+Math.floor(i/3)*0.6*sc;s+=`<ellipse cx="${F2(cx+.12)}" cy="${F2(cy+.32*sc)}" rx="${F2(.34*sc)}" ry="${F2(.14*sc)}" fill="#1a0e04" opacity=".35"/><ellipse cx="${F2(cx)}" cy="${F2(cy)}" rx="${F2(.3*sc)}" ry="${F2(.36*sc)}" fill="${renk}" stroke="#1a0e04" stroke-width="${F2(.06*sc)}"/><circle cx="${F2(cx)}" cy="${F2(cy-.42*sc)}" r="${F2(.18*sc)}" fill="#e8c8a0"/>`;}return s;}
function ordularSVG(){let s='';Object.keys(CITIES).filter(k=>CITY_EK[k].b>=2).forEach(k=>{const c=CITIES[k],h=hsh('ordu'+k),a=(h%360)/57.3+S.gun*0.04,d=5.2+CITY_EK[k].b,x=clamp(c.x+Math.cos(a)*d,5,315),y=clamp(c.y+Math.sin(a)*d*0.8,22,186),rk=KUL_RENK[CITY_EK[k].kul],n=(60+(h%9)*20)*CITY_EK[k].b;
 s+=`<g class="lordordu">${askerKumesi(x-.2,y-.2,rk,6,1)}${MI.flama(x+1.4,y+.6,3.2,rk,.9)}<text x="${x}" y="${(y+2.6).toFixed(2)}" class="klbl ordulbl">${CITY_EK[k].lord.split(' ').slice(-1)[0]} · ${n}</text></g>`;});return s;}
function haydutlarSVG(){let s='';ROADS.forEach(([p,q])=>{if(!yolHaydutlu(p,q))return;const A=CITIES[p],B=CITIES[q],t=0.4+(hsh(p+q)%20)/100,x=A.x+(B.x-A.x)*t,y=A.y+(B.y-A.y)*t;
 s+=`<g class="hay"><circle cx="${F2(x+.15)}" cy="${F2(y+.2)}" r="1.35" fill="#1a0e04" opacity=".35"/><circle cx="${F2(x)}" cy="${F2(y)}" r="1.3" fill="url(#dz_rozet)" stroke="#d8483a" stroke-width=".22"/><g transform="translate(${F2(x)} ${F2(y)})">${MI.kilic(.85,0)}${MI.kilic(.85,90)}</g><text x="${F2(x)}" y="${F2(y+3)}" class="klbl haylbl">haydutlar</text></g>`;});return s;}
function yerSimge(Y,lv){const x=Y.x,y=Y.y,t=Y.tur;let g='';if(t==='cete')return ceteSimge(Y);
 if(t==='kamp')g=`<circle cx="${F2(x)}" cy="${F2(y+.3)}" r="1.4" fill="url(#dz_ates)"/>${[[-0.9,0],[0.8,-0.3]].map(([dx,dy])=>`<path d="M${F2(x+dx-1)} ${F2(y+dy+.7)} Q${F2(x+dx-.45)} ${F2(y+dy+.1)} ${F2(x+dx)} ${F2(y+dy-.9)} Q${F2(x+dx+.45)} ${F2(y+dy+.1)} ${F2(x+dx+1)} ${F2(y+dy+.7)}Z" fill="#8a6a44" stroke="#2a1a08" stroke-width=".08"/><path d="M${F2(x+dx)} ${F2(y+dy-.9)} Q${F2(x+dx+.45)} ${F2(y+dy+.1)} ${F2(x+dx+1)} ${F2(y+dy+.7)} L${F2(x+dx)} ${F2(y+dy+.7)}Z" fill="#5a4024"/>`).join('')}${MI.flama(x+.2,y-.6,1.8,'#8a1a12',.6)}`;
 else if(t==='kacak')g=`<circle cx="${F2(x)}" cy="${F2(y)}" r="1.5" fill="url(#dz_ates)"/><path d="M${F2(x-.6)} ${F2(y+.4)} l1.2 -.3 M${F2(x-.5)} ${F2(y-.1)} l1 .5" stroke="#3a2410" stroke-width=".18"/><ellipse cx="${F2(x-1.3)}" cy="${F2(y+.5)}" rx=".5" ry=".22" fill="#5a4a3a"/><ellipse cx="${F2(x+1.2)}" cy="${F2(y+.6)}" rx=".5" ry=".22" fill="#6a5a44"/>`;
 else if(t==='harabe')g=`${[[-1,0,1.2],[-.2,-.1,.7],[.7,0,1]].map(([dx,dy,hh])=>`<rect x="${F2(x+dx-.22+.15)}" y="${F2(y+dy-hh+.2)}" width=".44" height="${F2(hh)}" fill="#1a0e04" opacity=".3"/><rect x="${F2(x+dx-.22)}" y="${F2(y+dy-hh)}" width=".44" height="${F2(hh)}" rx=".08" fill="#e6dcc4" stroke="#6a5a40" stroke-width=".07"/>`).join('')}<path d="M${F2(x-1.2)} ${F2(y-1.2)} Q${F2(x-.6)} ${F2(y-1.9)} ${F2(x)} ${F2(y-1.3)}" stroke="#d8ccb0" stroke-width=".3" fill="none"/><rect x="${F2(x+.2)}" y="${F2(y+.3)}" width=".9" height=".4" rx=".1" fill="#cfc4aa" transform="rotate(14 ${F2(x+.6)} ${F2(y+.5)})"/>`;
 else if(t==='oba')g=[[-0.9,0.2,0.6],[0.5,-0.2,0.7],[0.2,0.8,0.5]].map(([dx,dy,r])=>`<circle cx="${F2(x+dx+.15)}" cy="${F2(y+dy+.2)}" r="${r}" fill="#1a0e04" opacity=".3"/><circle cx="${F2(x+dx)}" cy="${F2(y+dy)}" r="${r}" fill="url(#dz_cadir)" stroke="#6a5a3a" stroke-width=".07"/><circle cx="${F2(x+dx)}" cy="${F2(y+dy)}" r="${F2(r*.3)}" fill="#8a6a44"/>`).join('');
 else g=`<ellipse cx="${F2(x)}" cy="${F2(y+.2)}" rx="1.7" ry="1.1" fill="#8a7050"/><ellipse cx="${F2(x-.3)}" cy="${F2(y-.1)}" rx="1.2" ry=".7" fill="#a88a64"/><path d="M${F2(x-.5)} ${F2(y+.6)} Q${F2(x-.5)} ${F2(y-.3)} ${F2(x)} ${F2(y-.3)} Q${F2(x+.5)} ${F2(y-.3)} ${F2(x+.5)} ${F2(y+.6)}Z" fill="#1a0e04"/><rect x="${F2(x+.8)}" y="${F2(y+.5)}" width=".7" height=".4" rx=".1" fill="#5a4024"/>`;
 return g;}
function yerlerSVG(lv){return Object.values(YER).filter(Y=>Y.tur!=='koy'&&!Y.olu).map(Y=>{const sec=S.hedefYer===Y.id,son=S.yerGun&&S.yerGun[Y.id]!=null&&S.gun-S.yerGun[Y.id]<60;
 return `<g class="yer${son?' son':''}" data-y="${Y.id}"><circle cx="${F2(Y.x)}" cy="${F2(Y.y)}" r="${lv>=3?2.4:2}" fill="#f2e6c4" opacity=".28"/>${yerSimge(Y,lv)}${sec?`<circle cx="${F2(Y.x)}" cy="${F2(Y.y)}" r="2.6" fill="none" stroke="#f2c75c" stroke-width=".4"/>`:''}${lv>=3||Y.tur==='cete'?`<text x="${F2(Y.x)}" y="${F2(Y.y+3.4)}" class="klbl yerlbl${Y.tur==='cete'?' haylbl':''}">${Y.tur==='cete'?esc(Y.ad.replace(/ çetesi$/,''))+' · '+ceteGoster(Y):Y.ad}</text>`:''}</g>`;}).join('');}
function kervanlarSVG(){return (S.kervanlar||[]).map(kv=>{const A=CITIES[kv.from],B=CITIES[kv.to],p=1-kv.kalan/Math.max(1,kv.toplamGun),x=A.x+(B.x-A.x)*p,y=A.y+(B.y-A.y)*p;
 return `<g class="kvsvg" transform="translate(${F2(x)} ${F2(y)})"><circle r="2" fill="#6fd18a" opacity=".25"/>${kv.gemi?gemiCiz(0.45,'#2f8a4a'):deveCiz(0.75)}</g>`;}).join('');}
function deveCiz(sc,yuk){sc=sc||1;return `<g transform="scale(${sc})"><ellipse cy="1.25" rx="2.4" ry=".45" fill="#1a0e04" opacity=".3"/><path d="M-1.8 .9 V-.1 M-1.1 .9 V0 M1 .9 V0 M1.6 .9 V-.1" stroke="#6a4a2a" stroke-width=".3" stroke-linecap="round"/><path d="M-2 -.1 Q-2.1 -.9 -1.4 -1 Q-1 -2 -.3 -1.1 Q.3 -2.1 .9 -1.1 Q1.5 -1 1.8 -.6 Q2.3 -1.4 2.5 -2 Q2.8 -2.3 3.1 -2.05 L3.2 -1.8 L2.8 -1.7 Q2.6 -.9 2 -.1 Q1 .35 -.2 .3 Q-1.6 .35 -2 -.1Z" fill="#c8a06a" stroke="#5a3a1a" stroke-width=".12"/><path d="M-1.1 -1.05 Q-.3 -1.4 .6 -1.1 L.4 -.5 L-1 -.5Z" fill="${yuk||'#9a2a1e'}" stroke="#3a1a0a" stroke-width=".08"/></g>`;}
function gemiCiz(sc,renk){sc=sc||1;return `<g transform="scale(${sc})"><path d="M-5.2 .5 Q0 1.3 5.2 .5 Q4.6 2.7 0 2.8 Q-4.6 2.7 -5.2 .5Z" fill="#6a4424" stroke="#2a180c" stroke-width=".2"/><path d="M-4.6 1.2 Q0 1.9 4.6 1.2" stroke="#c8a06a" stroke-width=".25" fill="none"/><path d="M0 .7 V-7" stroke="#3a2414" stroke-width=".35"/><path d="M.3 -6.6 Q4.6 -4 4 -1 Q2.2 -.5 .3 -.5Z" fill="#f2eada" stroke="#8a7a5a" stroke-width=".15"/><path d="M-.3 -5.4 Q-3.4 -3.4 -3 -1.1 Q-1.6 -.7 -.3 -.8Z" fill="#e4d8bc" stroke="#8a7a5a" stroke-width=".12"/>${MI.flama(0,-6.6,1.3,renk||'#c0392b',.6)}</g>`;}
function gemiSVG(){return `<g class="gemi">${gemiCiz(1,KUL_RENK[S.civ?S.civ.k:'osm']||'#c0392b')}<path class="dalgacik" d="M-6 3.2 q1.5 -1 3 0 t3 0 t3 0 t3 0" stroke="#cfe8f4" stroke-width=".35" fill="none"/></g>`;}
function birlikSVG(a){const P=yolXY(a),rk=KUL_RENK[S.civ?S.civ.k:'osm']||'#c0392b';
 return `<g id="birlik" class="${a.deniz&&denizde(P.x,P.y)?'gemide':'karada'}" transform="translate(${P.x.toFixed(2)} ${P.y.toFixed(2)})">${a.deniz?gemiSVG():''}<g class="byon" transform="scale(${P.sol?-1:1} 1)">
 <circle class="toz t1" cx="-4.5" cy="1.6" r="1.2" fill="#d8c8a0" opacity=".7"/><circle class="toz t2" cx="-6.5" cy="1.2" r="1" fill="#d8c8a0" opacity=".6"/><circle class="toz t3" cx="-8" cy="1.8" r=".8" fill="#d8c8a0" opacity=".5"/>
 <ellipse cx="0" cy="2.7" rx="4" ry=".85" fill="#1a0e04" opacity=".4"/>
 <g class="bzipla"><path class="bac b1" d="M-1.9 .5 L-2.5 2.6" stroke="#3a2414" stroke-width=".55" stroke-linecap="round"/><path class="bac b2" d="M1.9 .5 L2.5 2.6" stroke="#3a2414" stroke-width=".55" stroke-linecap="round"/><path class="bac b3" d="M-1.2 .6 L-1 2.6" stroke="#2a180c" stroke-width=".55" stroke-linecap="round"/><path class="bac b4" d="M1.2 .6 L1 2.6" stroke="#2a180c" stroke-width=".55" stroke-linecap="round"/>
 <path d="M-2.9 -.1 Q-3.9 .3 -3.8 1.7 Q-3.3 .9 -2.6 .5" fill="#2a180c"/>
 <path d="M-2.8 -.2 Q-2.7 -1.3 -1.1 -1.25 L1.5 -1.3 Q2.3 -1.4 2.8 -2.3 L3.4 -3 Q4.1 -3.2 4.4 -2.5 L4.2 -1.9 Q3.7 -1.6 3.3 -.9 Q3 .55 1.7 .6 L-1.7 .7 Q-2.9 .75 -2.8 -.2Z" fill="#7a4e2a" stroke="#2a180c" stroke-width=".14"/><path d="M-2 -1 Q0 -1.55 2.3 -1.6" stroke="#a87448" stroke-width=".35" fill="none" opacity=".7"/>
 <path d="M3 -2.6 Q3.4 -3.6 4 -3.1" stroke="#2a180c" stroke-width=".35" fill="none"/>
 <path d="M-.9 -1.2 Q-1 -2.9 .1 -3 Q1.1 -2.9 1 -1.2Z" fill="#9a1f1f" stroke="#2a0c08" stroke-width=".1"/><circle cx=".05" cy="-3.6" r=".7" fill="#e6c09a" stroke="#5a3a1a" stroke-width=".08"/><ellipse cx=".05" cy="-4.15" rx=".8" ry=".5" fill="#f6f0e2" stroke="#8a7a5a" stroke-width=".07"/>
 <path d="M-.5 -2.2 L-.5 -8.4" stroke="#3a2414" stroke-width=".3" stroke-linecap="round"/><path class="bayrak" d="M-.5 -8.4 Q1.2 -8.9 2.9 -8 Q1.7 -7.6 2.6 -6.9 Q1 -7.1 -.5 -6.8Z" fill="${rk}" stroke="#2a1d0e" stroke-width=".12"/></g></g></g>`;}

function ambiyansSVG(lv){const hf=Math.floor(S.gun/7),sz=lv>1?0.75:1;let s='';
 const kara=ROADS.filter(([p,q])=>!DENIZ_YOL.includes(yolAnahtar(p,q))),deniz=ROADS.filter(([p,q])=>DENIZ_YOL.includes(yolAnahtar(p,q)));
 const yol=(A,B)=>`M${A.x.toFixed(1)} ${A.y.toFixed(1)} L${B.x.toFixed(1)} ${B.y.toFixed(1)}`;
 for(let i=0;i<9;i++){const r=kara[hsh('kv'+hf+i)%kara.length],[p,q]=i%2?r:[r[1],r[0]],A=CITIES[p],B=CITIES[q],L=Math.hypot(B.x-A.x,B.y-A.y),d=(L*1.1).toFixed(0);
  s+=`<g class="amb"><animateMotion dur="${d}s" repeatCount="indefinite" begin="-${(hsh('b'+i+hf)%d)}s" path="${yol(A,B)}"/><g transform="scale(${sz})">${deveCiz(.8)}<g transform="translate(-4.2 .2)">${deveCiz(.7,"#2a5a8a")}</g></g></g></g>`;}
 const buyuk=Object.keys(CITIES).filter(c=>CITY_EK[c].b>=2);
 for(let i=0;i<5;i++){const c=buyuk[hsh('or'+hf+i)%buyuk.length],kom=komsular(c).filter(x=>!DENIZ_YOL.includes(yolAnahtar(c,x)));if(!kom.length)continue;const h=kom[hsh('oh'+i+hf)%kom.length],A=CITIES[c],B=CITIES[h],d=(Math.hypot(B.x-A.x,B.y-A.y)*1.6).toFixed(0),rk=sahipRenk(c);
  s+=`<g class="amb"><animateMotion dur="${d}s" repeatCount="indefinite" begin="-${hsh('ob'+i)%d}s" path="${yol(A,B)} L${A.x.toFixed(1)} ${A.y.toFixed(1)}"/><g transform="scale(${sz})">${askerKumesi(0,0,rk,6,.9)}${MI.flama(1.6,.8,3.6,rk,.8)}</g></g></g>`;}
 for(let i=0;i<Math.min(4,deniz.length);i++){const r=deniz[(hf+i)%deniz.length],[p,q]=i%2?r:[r[1],r[0]],A=CITIES[p],B=CITIES[q],d=(Math.hypot(B.x-A.x,B.y-A.y)*0.9).toFixed(0);
  s+=`<g class="amb"><animateMotion dur="${d}s" repeatCount="indefinite" begin="-${hsh('gs'+i)%d}s" path="${yol(A,B)}"/><g transform="scale(${sz})">${gemiCiz(.5,"#efe6d2")}</g></g></g>`;}
 if(S.sehir&&!(S.aktif&&S.aktif.tur==='yol')){const kom=komsular(S.sehir).filter(x=>!DENIZ_YOL.includes(yolAnahtar(S.sehir,x)));if(kom.length>=1){const a=CITIES[kom[hf%kom.length]],m=CITIES[S.sehir],b=CITIES[kom[(hf+1)%kom.length]],rk=sahipRenk(kom[hf%kom.length]);
  s+=`<g class="amb gecen"><animateMotion dur="40s" repeatCount="indefinite" path="M${a.x.toFixed(1)} ${a.y.toFixed(1)} L${(m.x+2).toFixed(1)} ${(m.y+3).toFixed(1)} L${b.x.toFixed(1)} ${b.y.toFixed(1)}"/><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.1;.85;.95;1" dur="40s" repeatCount="indefinite"/><g transform="scale(${sz*1.1})">${askerKumesi(0,0,rk,6,1)}${MI.flama(1.8,.9,4.2,rk,.9)}</g></g></g>`;}}
 return s;}
/* yeni silahlar ve demirci listesi */

function sehirNokta(k,ben){const c=CITIES[k],E=CITY_EK[k],r=2.2+E.b*0.55;return `<g class="city" data-c="${k}">${MI.golge(c.x+.35,c.y+.45,r+.3,r+.2,.35)}${E.b>=3?`<circle cx="${c.x}" cy="${c.y}" r="${F2(r+1.3)}" fill="none" stroke="#f2d27a" stroke-width=".55" opacity=".9"/><circle cx="${c.x}" cy="${c.y}" r="${F2(r+1.3)}" fill="none" stroke="#2a1a08" stroke-width=".18" opacity=".7"/>`:''}<circle cx="${c.x}" cy="${c.y}" r="${F2(r)}" fill="${sahipRenk(k)}" stroke="${ben?'#fff':'#2a1a08'}" stroke-width="${ben?1.1:0.55}"/><circle cx="${c.x}" cy="${c.y}" r="${F2(r)}" fill="url(#dz_pin)"/></g>`;}

Object.assign(SILAHLAR,{
 elbalta:{ad:'El baltası',girdi:{maden:1,kereste:1,komur:1},zor:0,gun:2,b:60,s:[72,10,40,68,40]},
 kargi:{ad:'Süvari kargısı',girdi:{maden:1,kereste:4,komur:1},zor:60,gun:3,b:95,s:[10,96,22,48,100]},
 ikielli:{ad:'İki elli kılıç (Zweihänder)',girdi:{maden:4,komur:2,kereste:1,deri:1},zor:260,gun:5,b:260,s:[97,55,38,35,92]},
 arbalet:{ad:'Arbalet',girdi:{kereste:3,maden:1,boynuz:1},zor:120,gun:4,b:150,s:[0,95,0,32,96]}});