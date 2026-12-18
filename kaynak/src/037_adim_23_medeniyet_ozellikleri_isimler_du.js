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
