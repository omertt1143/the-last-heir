/* ===== 164: YAŞAYAN ŞEHİR · rastgele olaylar, yol olayları, kayıp çocuk arayışı, lordlara ulak ===== */
(function(){
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const R_=()=>Math.random();
const erkekMi=()=>S.cins!=='kadin';
const karsi=()=>erkekMi()?'k':'e';
const kul=c=>{try{return SEHIR_KULTUR(c||S.sehir);}catch(e){return 'osm';}};
const bec=k=>(S.beceri&&S.beceri[k])||0;
const sans=(taban,bk,bol)=>Math.random()<Math.min(0.92,taban+bec(bk)/bol);
const yerAd=()=>(CITIES[S.sehir]||{}).ad||'';
const kisiP=(tip,seed,ruh,c)=>({tip,kul:kul(c),seed:String(seed),ruh:ruh||'notr'});
const SAHNE={han:'meyhane',arka:'meyhane',pazar:'pazar',arena:'arena',m_hamam:'hamam',m_ibadet:'cami',yol:'cadir',tuccar:'liman',demirci:'demirhane'};
const OL=()=>S.ol161=S.ol161||{son:{},gun:-99};

/* ---------- yeni tanış kişi ---------- */
function kisiEkle(o){const cins=o.cins||karsi();const k=Object.assign({id:'k161_'+S.gun+'_'+Math.floor(R_()*1e6),ad:o.ad||adSec(kul(o.sehir),cins),cins,kul:kul(o.sehir),sehir:o.sehir||S.sehir,yer:'han',tur:o.tur||'han',kim:o.kim||'',yas:o.yas||(19+Math.floor(R_()*8)),kis:rnd(Object.keys(KISILIK)),hediye:rnd(['kolye','kumas','ipek']),gonul:o.gonul||0,tanis:true,son:-1,konus:0},o.ek||{});S.kisiler.push(k);return k;}

/* ---------- olaylar ----------
   kur(): ilk ekran {ad,kim,p,anlat,soz,sec:[[metin,anahtar,engel?]]}
   sec(anahtar,o): sonuç → {anlat,soz,chg} | {devam:{...}} | {kavga:{...}} | {cik:true}            */
const OLAY=[];
const ekle=o=>OLAY.push(o);

/* HAN · yan gözle bakan adam */
ekle({id:'bakan',yer:['han'],w:3,kur:()=>{const ad=adSec(kul(),'e');return {ad:'Yabancı',kim:'köşedeki masada',v:{ad},p:kisiP('haydut','bk'+ad,'kizgin'),anlat:'Köşedeki masada oturan iri yarı bir adam seni yan gözle süzüyor; eli hançerinin kabzasından ayrılmıyor.',soz:'(Adam gözünü senden ayırmadan yere tükürdü.)',
  sec:[['🚪 Handan çık','cik'],['🙈 Görmezden gel','gor'],['💬 Yanına gidip konuş','kon'],['⚔ “Ne bakıyorsun?”','ust']]};},
 sec:(k,o)=>{const ad=o.v.ad;
  if(k==='cik')return {cik:true};
  if(k==='gor'){if(R_()<.55)return {anlat:'Bir süre sonra adam sıkıldı, parasını masaya atıp çıktı gitti.',soz:'(Kapı arkasından gıcırdayarak kapandı.)'};
   return {devam:{anlat:`Adam kalkıp masana dayandı. Adı ${ad}'mış; nefesi şarap kokuyor.`,soz:'Sen şu tefecinin adamı değil misin? Kardeşimin evini sizin yüzünüzden kaybettik!',sec:[['🍷 Bir içki ısmarla (5 akçe)','ic',S.para<5?'paran yok':''],['💬 Yanıldığını anlat','anlat'],['⚔ Kavgaya gir','kavga'],['🚪 Handan çık','cik']]}};}
  if(k==='kon'||k==='anlat'){if(sans(.35,'hitabet',900)){kazan('hitabet',4);const ip=haberIpucu();return {anlat:`Sakin sesin adamı yumuşattı. ${ad} eskiden sipahiymiş; savaşta yaralanınca tımarını kaybetmiş.`,soz:'Seni başkasına benzettim, kusura bakma. Al sana bir haber, karşılığı olsun: '+ip,ruh:'notr'};}
   kazan('hitabet',2);return {devam:{anlat:'Sözlerin adamı daha da kızdırdı. Masayı devirip ayağa kalktı.',soz:'Bana akıl mı veriyorsun? Çık dışarı, erkekçe konuşalım!',sec:[['⚔ Kavgaya gir','kavga'],['🚪 Handan çık','cik']]}};}
  if(k==='ic'){S.para-=5;if(R_()<.7){const ip=haberIpucu();return {anlat:'Bir kadeh şarap adamın öfkesini aldı; birkaç kadeh sonra dertleşmeye başladınız.',soz:'Haklısın, sen o heriflere benzemezsin. Bak sana bir şey söyleyeyim: '+ip};}
   return {devam:{anlat:'Adam kadehi yüzüne fırlattı.',soz:'Benim gururum bir kadeh şaraba satılmaz!',sec:[['⚔ Kavgaya gir','kavga'],['🚪 Handan çık','cik']]}};}
  if(k==='ust'||k==='kavga')return {kavga:{ad,hasar:9,can:80,ek:0}};
 }});

/* HAN · gizli hayran */
ekle({id:'hayran',yer:['han','pazar','arena'],w:2,sart:()=>S.itibar>=30&&!(OL().hayranGun>S.gun-120),kur:()=>{const c=karsi();return {ad:'Hancının çırağı',kim:yerAd(),p:kisiP('delikanli','cirak'+S.gun,'mutlu'),v:{c},anlat:'Bir çırak çocuk koşarak yanına geldi, eline katlanmış bir pusula sıkıştırdı.',soz:c==='k'?'Bir hanım verdi efendim, adını söylemedi. ‘Arenada seni gördüm; yarın akşam çeşme başında olacağım’ dedi.':'Bir efendi verdi hanımım, adını söylemedi. “Seni pazarda gördüm; yarın akşam çeşme başında olacağım” dedi.',
  sec:[['🌹 Buluşmaya git','git'],['🪙 Çırağa bahşiş ver, kim olduğunu sor (2 akçe)','sor',S.para<2?'paran yok':''],['🙈 Pusulayı at','at']]};},
 sec:(k,o)=>{OL().hayranGun=S.gun;const c=o.v.c;
  if(k==='at')return {anlat:'Pusulayı ocağa attın. Belki de birinin kalbi kırıldı.',soz:'(Kâğıt alevler içinde kıvrıldı.)'};
  const yeni=kisiEkle({cins:c,tur:'han',kim:c==='k'?'Gizli hayranın':'Gizli hayranın',gonul:k==='git'?38:22});
  if(k==='sor'){S.para-=2;return {anlat:`Çırak sırıttı: hayranının adı ${yeni.ad}’mış. Artık onu tanıyorsun; lordun salonunda, handa ve mektuplarda karşına çıkacak.`,soz:'Size yan yan bakıyordu, herkes fark etti!',ad:'Hancının çırağı',p:o.p};}
  return {anlat:`Akşam çeşme başında ${yeni.ad} seni bekliyordu. Uzun uzun konuştunuz; ayrılırken elini bir an fazla tuttu.`,soz:'Geleceğini bilmiyordum… Geldiğine sevindim. Bir dahaki sefere sen yaz bana.',ad:yeni.ad,kim:'Gizli hayranın',p:kisiP(c==='k'?'kiz':'delikanli',yeni.id+yeni.ad,'mutlu'),chg:[[`💗 ${yeni.ad} ile tanıştın · gönül ${yeni.gonul}`,true]]};
 }});

/* HAN · bilek güreşi */
ekle({id:'bilek',yer:['han','arena'],w:2,kur:()=>{const ad=adSec(kul(),'e');return {ad,kim:'Yeniçeri neferi',v:{ad},p:kisiP('delikanli','bl'+ad,'mutlu'),anlat:'Masaların birinde bilek güreşi yapılıyor; kalabalık bağırıyor. Kazanan nefer seni gösterdi.',soz:'Sen! Şu kolunda kuvvet var mı, yoksa sadece kılıç mı sallarsın? 10 akçesine!',
  sec:[['💪 Kabul et (10 akçe)','evet',S.para<10?'paran yok':''],['🙅 Gülüp geç','hayir']]};},
 sec:(k,o)=>{if(k==='hayir')return {anlat:'Kalabalık biraz yuhaladı ama çabuk unuttu.',soz:'Korktu korktu!'};
  if(sans(.3,'dovus',1100)){S.para+=10;kazan('dovus',4);itibarEkle(2);return {anlat:`Uzun bir çekişmeden sonra ${o.v.ad}’in bileği masaya yapıştı. Kalabalık seni omuzladı.`,soz:'Vay be! Bir dahakine sana kafa tutmam.'};}
  S.para-=10;kazan('dovus',2);return {anlat:'Bileğin masaya yapıştı. Kalabalık güldü ama kimse sana kötü bakmadı.',soz:'Fena değildin! Biraz daha talim et, gel yine dene.'};
 }});

/* HAN · sarhoş asker */
ekle({id:'sarhos',yer:['han'],w:2,kur:()=>{const ad=adSec(kul(),'e');return {ad,kim:'Sarhoş bir asker',v:{ad},p:kisiP('delikanli','sr'+ad,'kizgin'),anlat:'Sendeleyen bir asker kadehini masana vurdu; şarap üstüne sıçradı.',soz:'Bak şu yetime! Annen baban yok, terbiyen de yok herhalde!',
  sec:[['⚔ Hesabını sor','kavga'],['💬 Sakinleştir','sak'],['🚪 Handan çık','cik']]};},
 sec:(k,o)=>{if(k==='cik')return {cik:true};if(k==='kavga')return {kavga:{ad:o.v.ad,hasar:8,can:70,ek:0}};
  if(sans(.4,'hitabet',900)){kazan('hitabet',3);itibarEkle(1);return {anlat:'Omzuna elini koyup birkaç söz söyledin; asker birden ağlamaya başladı. Meğer oğlunu savaşta kaybetmiş.',soz:'Affet beni evlat… Şarap dilimi bağladı.'};}
  return {devam:{anlat:'Asker seni itti.',soz:'Bana nasihat mi veriyorsun?',sec:[['⚔ Kavgaya gir','kavga'],['🚪 Handan çık','cik']]}};
 }});

/* HAN/MEKÂN · derviş */
ekle({id:'dervis',yer:['han','m_hamam','m_ibadet'],w:1,kur:()=>({ad:'Gezgin derviş',kim:'Yolcu',p:kisiP('tuccar','dv'+S.gun,'notr'),anlat:'Yaşlı bir derviş yanına oturdu, avucuna uzun uzun baktı.',soz:'Senin yolun uzun evlat; ama sonunda bir taç gölgesi görüyorum. Bir lokma ekmek verirsen sana dua ederim.',
  sec:[['🪙 Sadaka ver (5 akçe)','ver',S.para<5?'paran yok':''],['🙏 Ne gördüğünü sor','sor'],['🙅 Uzaklaş','git']]}),
 sec:(k)=>{if(k==='git')return {anlat:'Derviş arkandan gülümsedi.',soz:'Yol senin, nasip Allah’ın.'};
  if(k==='ver'){S.para-=5;itibarEkle(2);return {anlat:'Derviş sadakanı aldı, ellerini açıp dua etti. Handakiler bunu gördü.',soz:'Cömert ol; cömertlik insanın kalesidir.'};}
  return {anlat:'Derviş gözlerini kapadı.',soz:'Bir yolda bir kadın göreceksin, başı dertte. Yardım edersen kaderin değişir. Edersen…',ruh:'notr'};}});

/* PAZAR · yankesici */
ekle({id:'yankesici',yer:['pazar'],w:3,sart:()=>S.para>=20,kur:()=>({ad:'Yankesici',kim:'Kalabalıkta',p:kisiP('delikanli','yk'+S.gun,'korkmus'),anlat:'Kalabalıkta biri omzuna çarptı; aynı anda bir el kesene uzandı!',soz:'(Çocuk yaşta bir delikanlı keseni çekiştiriyor.)',
  sec:[['✋ Bileğini yakala','yakala'],['📣 “Hırsız var!” diye bağır','bagir'],['🙈 Bırak gitsin','birak']]}),
 sec:(k)=>{const kayip=Math.min(60,Math.max(5,Math.round(S.para*0.08)));
  if(k==='yakala'){if(sans(.35,'dovus',1000)){kazan('dovus',3);itibarEkle(2);return {anlat:'Bileğini havada yakaladın. Delikanlı yalvarmaya başladı; kesen yerinde.',soz:'Aman ağam, açım, kardeşlerim aç… Bir daha yapmam!'};}
   S.para-=kayip;return {anlat:`Elinden kaydı; kalabalığın içinde kayboldu. Kesenden ${kayip} akçe gitti.`,soz:'(Arkasından bakakaldın.)'};}
  if(k==='bagir'){if(R_()<.5){itibarEkle(1);return {anlat:'Esnaf hırsızı yakaladı; keseni geri getirdiler.',soz:'Al efendi, kesen. Bu çarşıda hırsıza yer yok!'};}S.para-=kayip;return {anlat:`Kalabalık döndü ama hırsız çoktan gitmişti. ${kayip} akçe gitti.`,soz:'Kaçtı mel’un!'};}
  S.para-=kayip;halkGonul161(1);return {anlat:`Delikanlıya acıdın; ${kayip} akçeyi kendi rızanla bırakmış oldun.`,soz:'(Çocuk dönüp bir an sana baktı, sonra koşarak gitti.)'};}});

/* PAZAR · ekmek çalan çocuk */
ekle({id:'cocuk',yer:['pazar'],w:2,kur:()=>({ad:'Fırıncı',kim:'Tezgâhın sahibi',p:kisiP('tuccar','fr'+S.gun,'kizgin'),anlat:'Küçük bir çocuk tezgâhtan bir somun kaptı; fırıncı elinde sopayla peşinde.',soz:'Tutun şu hırsızı! Bugün ikinci oldu bu!',
  sec:[['🪙 Ekmeğin parasını öde (2 akçe)','ode',S.para<2?'paran yok':''],['🛑 Fırıncıyı durdur','dur'],['🙈 Karışma','karisma']]}),
 sec:(k)=>{if(k==='ode'){S.para-=2;itibarEkle(3);halkGonul161(2);return {anlat:'Parayı fırıncıya uzattın. Çocuk somunu göğsüne bastırıp sana baktı; çarşı esnafı başını salladı.',soz:'Sen iyi adamsın efendi. Allah razı olsun.'};}
  if(k==='dur'){if(sans(.4,'hitabet',800)){kazan('hitabet',2);return {anlat:'Fırıncıyı sakinleştirdin; çocuk bir dahaki sefere çalışıp ödeyecekmiş.',soz:'Peki, senin hatırın için. Ama bir daha görmeyeyim!'};}return {anlat:'Fırıncı seni dinlemedi; çocuğu kulağından tutup götürdü.',soz:'Sen karışma efendi, bu benim işim!'};}
  return {anlat:'Çocuğun ağlaması uzun süre kulağından gitmedi.',soz:'(Çarşı kendi telaşına döndü.)'};}});

/* PAZAR · nadir yüzük */
ekle({id:'nadir',yer:['pazar'],w:1,sart:()=>S.para>=200,kur:()=>({ad:'Seyyar satıcı',kim:'Uzak diyarlardan',p:kisiP('delikanli','ns'+S.gun,'mutlu'),anlat:'Pelerinli bir satıcı seni kenara çekti, avucunda parlayan bir yüzük gösterdi.',soz:'Sarayın hazinesinden çıkma, yakut taşlı! Kuyumcu 600 verir; sana 200. Acele et, ikinci müşteri bekliyor!',
  sec:[['💰 Al (200 akçe)','al'],['🔍 Taşı dikkatle incele','bak'],['🙅 Geç','gec']]}),
 sec:(k)=>{if(k==='gec')return {anlat:'Satıcı omuz silkip kalabalığa karıştı.',soz:'Sen bilirsin; kısmet değilmiş.'};
  if(k==='bak'){if(bec('ticaret')>=180||sans(.2,'ticaret',800)){kazan('ticaret',4);return {anlat:'Taşın içinde hava kabarcığı gördün: renkli cam! Satıcıyı yüzüne vurdun, sıvıştı.',soz:'Yanlışlık olmuş efendi, yanlışlık…'};}
   kazan('ticaret',2);return {devam:{anlat:'Taşa baktın ama bir şey anlayamadın.',soz:'Gördün mü? Hakiki yakut! 200 akçe, son söz.',sec:[['💰 Al (200 akçe)','al'],['🙅 Geç','gec']]}};}
  S.para-=200;if(R_()<.35){S.para+=520;kazan('ticaret',3);return {anlat:'Yüzüğü kuyumcuya götürdün: gerçekten yakutmuş! 520 akçeye sattın.',soz:'Bunu nereden buldun? Böylesi her gün gelmez.'};}
  kazan('ticaret',3);return {anlat:'Kuyumcu güldü: renkli cammış. 200 akçe gitti, ders kaldı.',soz:'Bu çarşıda böyle “yakut” her gün satılır, evlat.'};}});

/* ARENA · toy delikanlı */
ekle({id:'toy',yer:['arena'],w:2,kur:()=>{const ad=adSec(kul(),'e');return {ad,kim:'Toy bir delikanlı',v:{ad},p:kisiP('delikanli','ty'+ad,'mutlu'),anlat:'On beşinde ancak var, elinde tahta bir kılıç; yüzü heyecandan kıpkırmızı.',soz:'Seni dövüşürken gördüm! Bana da kılıç tutmayı öğretir misin? Param yok ama çok çalışırım!',
  sec:[['🗡 Birkaç hamle göster','ogret'],['🙅 Vaktim yok','hayir']]};},
 sec:(k,o)=>{if(k==='hayir')return {anlat:'Delikanlı boynunu büküp gitti.',soz:'Peki… Bir gün ben de senin gibi olacağım.'};
  kazan('dovus',3);itibarEkle(3);return {anlat:`${o.v.ad}’e saatlerce gard ve hamle gösterdin. Arenada herkes izledi.`,soz:'Sağ ol usta! Adını herkese anlatacağım!',chg:[['🎖 Gençler adını anıyor',true]]};}});

/* MEKÂN · dedikodu */
ekle({id:'dedikodu',yer:['m_hamam','han'],w:2,kur:()=>({ad:'Geveze tellak',kim:yerAd(),p:kisiP('tuccar','tl'+S.gun,'mutlu'),anlat:'Yanındaki adam sesini alçaltıp sana doğru eğildi.',soz:'Sana bir şey diyeceğim ama benden duymadın, tamam mı?',
  sec:[['👂 Dinle','dinle'],['🙅 Dedikodu dinlemem','hayir']]}),
 sec:(k)=>{if(k==='hayir')return {anlat:'Adam omuz silkti.',soz:'Sen bilirsin, kazanacağın parayı kaçırıyorsun.'};return {anlat:'Adam etrafa bakınıp fısıldadı.',soz:haberIpucu()};}});

/* ARKA SOKAK · haraç */
ekle({id:'harac',yer:['arka'],w:3,kur:()=>{const ad=adSec(kul(),'e');return {ad,kim:'Mahallenin kabadayısı',v:{ad},p:kisiP('haydut','hr'+ad,'kizgin'),anlat:'Dar sokakta önünü iki adam kesti. Ortadaki kabadayı parmağını göğsüne dayadı.',soz:'Bu sokaktan geçen haracını öder. Kesen dolu görünüyor, yiğidim.',
  sec:[['💰 Öde','ode'],['⚔ Dövüş','kavga'],['😠 Gözdağı ver','goz']]};},
 sec:(k,o)=>{const h=Math.min(60,Math.max(5,Math.round(S.para*0.1)));
  if(k==='ode'){S.para-=h;return {anlat:`${h} akçeyi uzattın. Kabadayı sırıttı.`,soz:'Akıllı adamsın. Bu sokakta sana kimse dokunmaz… bu hafta.'};}
  if(k==='kavga')return {kavga:{ad:o.v.ad,hasar:11,can:90,ek:1}};
  if((S.korku||0)>=30||nam()>=2){korkuEkle(1);return {anlat:'Adını söyleyince kabadayının yüzü bembeyaz oldu.',soz:'Bilemedik ağam, bilemedik… Buyur, yol senin.'};}
  return {devam:{anlat:'Kabadayı kahkahayı bastı.',soz:'Sen kim oluyorsun da bana gözdağı veriyorsun?',sec:[['⚔ Dövüş','kavga'],['💰 Öde','ode']]}};}});

/* ---------- YOL OLAYLARI ---------- */
const YOL=[];
YOL.push({id:'kadin',sart:()=>erkekMi()&&!(OL().kadinGun>S.gun-200),w:2,kur:()=>{const ad=adSec(kul(S.sehir),'k');return {ad,kim:'Yol kenarında',v:{ad},p:kisiP('kiz','yk'+ad,'korkmus'),anlat:'Yol kenarında devrilmiş bir araba; yanında genç bir kadın el sallıyor. Elbisesi yırtık, yüzü toz içinde.',soz:'Ne olur dur! Peşimde adamlar var; kocamın borcu yüzünden beni kaçırmak istiyorlar!',
  sec:[['🤝 Yardım et','yardim'],['🚶 Yoluna devam et','gec']]};},
 sec:(k,o)=>{const ad=o.v.ad;
  if(k==='gec')return {anlat:'Atını sürdün. Arkandan bir süre kadının sesi geldi, sonra kesildi.',soz:'(Yol sessizleşti.)'};
  if(k==='yardim')return {devam:{anlat:'Atını durdurdun. Az sonra tepede üç atlı göründü.',soz:'İşte geliyorlar! Kılıcın varsa şimdi lazım!',sec:[['⚔ Karşılarına çık','kavga'],['🐎 Kadını atına alıp kaç','kac']]}};
  if(k==='kac'){if(sans(.45,'atlilik',900)){kazan('atlilik',4);return {devam:gece(ad)};}return {kavga:{ad:'Alacaklının adamı',hasar:10,can:85,ek:0,sonra:'kadinGece',v:{ad}}};}
  if(k==='kavga')return {kavga:{ad:'Alacaklının adamı',hasar:10,can:85,ek:0,sonra:'kadinGece',v:{ad}}};
  if(k==='geceKal'){OL().kadinGun=S.gun;const kd=kisiEkle({ad,cins:'k',tur:'dul',kim:'Yolda kurtardığın kadın',gonul:60});if(R_()<0.6){S.pic161=S.pic161||[];S.pic161.push({kid:kd.id,ad,c:enYakinSehir(),gun:S.gun,dogum:S.gun+270,haber:S.gun+600+Math.floor(R_()*800),cins:R_()<.5?'e':'k',durum:'gebe'});}
   return {anlat:'Mum söndü; gece ikinizindi. Sabah uyandığında yanında kimse yoktu; yastıkta işlemeli bir mendil duruyordu.',soz:'(Mendilin köşesinde iğneyle işlenmiş bir ad var: '+ad+'.)',ad,kim:'Yolda kurtardığın kadın',p:kisiP('kiz','yk'+ad,'mutlu'),chg:[[`💗 ${ad} seni unutmayacak`,true]]};}
  if(k==='ayril'){OL().kadinGun=S.gun;itibarEkle(2);kisiEkle({ad,cins:'k',tur:'dul',kim:'Yolda kurtardığın kadın',gonul:40});return {anlat:'Kadını köydeki akrabalarına bıraktın. Kapıda sana uzun uzun baktı.',soz:'Seni hiç unutmayacağım. Bir gün yolun düşerse… kapım açık.',ad,kim:'Yolda kurtardığın kadın',p:kisiP('kiz','yk'+ad,'mutlu')};}
 }});
function gece(ad){return {anlat:`Akşam bir köy hanına sığındınız. ${ad} titreyen elleriyle yarana sargı sardı; ocak çatırdıyordu.`,soz:'Bu gece yalnız kalmak istemiyorum… Kalır mısın?',ad,kim:'Yolda kurtardığın kadın',p:kisiP('kiz','yk'+ad,'mutlu'),sec:[['🌙 Geceyi onunla geçir','geceKal'],['🙏 Nazikçe ayrıl, akrabalarına bırak','ayril']]};}
YOL.push({id:'ulak',w:2,kur:()=>{const cs=Object.keys(CITIES);const c=rnd(cs);const R=lordBilgi(c);return {ad:'Yaralı ulak',kim:(CITIES[c]||{}).ad+' ulağı',v:{c},p:kisiP('delikanli','ul'+c,'korkmus',c),anlat:'Yolun kenarında atı ölmüş, omzundan ok yemiş bir ulak yatıyor; göğsünde mühürlü bir kese.',soz:`Bu mektup ${R?window.ekle(R.ad,'ye'):'efendime'} gidecek… Yetiştiremezsem kellem gider. Ne olur…`,
  sec:[['🩹 Yarasını sar, mektubu teslim etmeyi üstlen','al'],['🚶 Geç','gec']]};},
 sec:(k,o)=>{if(k==='gec')return {anlat:'Ulak arkandan inledi.',soz:'Allah seni bildiği gibi yapsın…'};const c=o.v.c;S.lordIliski[c]=clamp((S.lordIliski[c]||0)+8,0,100);itibarEkle(3);kazan('hitabet',2);
  return {anlat:`Ulağın yarasını sardın, mektubu ${(CITIES[c]||{}).ad} sarayına bir kervanla yolladın. Haber hükümdara ulaştı.`,soz:'Adını söyle de efendime söyleyeyim; bu iyilik unutulmaz!',chg:[[`🤝 ${(CITIES[c]||{}).ad} hükümdarı ile ilişki +8`,true]]};}});
YOL.push({id:'kervan',w:2,kur:()=>({ad:'Tüccar',kim:'Yolda kalmış',p:kisiP('tuccar','kv'+S.gun,'korkmus'),anlat:'Bir kervanın arabası çamura saplanmış; dingili kırılmış.',soz:'Yiğidim, bir el atsan şu dingili kaldırsak… Karşılığını veririm!',
  sec:[['🔧 Yardım et','yardim'],['🚶 Geç','gec']]}),
 sec:(k)=>{if(k==='gec')return {anlat:'Kervan arkanda kaldı.',soz:'(Tüccar söylene söylene çamura gömüldü.)'};S.para+=30;kazan('ticaret',3);return {anlat:'Dingili kaldırıp kamaya bağladınız; kervan yoluna devam etti. Tüccar eline 30 akçe sıkıştırdı.',soz:'Sağ ol! Bir şehirde karşılaşırsak çarşıda sana iyi fiyat veririm.'};}});

/* ---------- yardımcılar ---------- */
function halkGonul161(n){try{if(typeof halkGonulEkle==='function')halkGonulEkle(S.sehir,n);}catch(e){}}
function enYakinSehir(){return S.sehir&&CITIES[S.sehir]?S.sehir:Object.keys(CITIES)[0];}
function haberIpucu(){try{const G=Object.keys(MALLAR).filter(g=>MALLAR[g].kat!=='hediye');for(let d=0;d<20;d++){const g=rnd(G);const cs=Object.keys(CITIES);let ucuz=null,pahali=null;
  cs.forEach(c=>{const st=(S.pazar[c]||{})[g];if(st==null)return;const r=st/Math.max(1,hedef(c,g));if(!ucuz||r>ucuz.r)ucuz={c,r};if(!pahali||r<pahali.r)pahali={c,r};});
  if(ucuz&&pahali&&ucuz.c!==pahali.c&&ucuz.r>1.3&&pahali.r<0.7)return `${window.ekle(CITIES[ucuz.c].ad,'de')} ${MALLAR[g].ad.toLocaleLowerCase('tr')} bolluğu var; ${window.ekle(CITIES[pahali.c].ad,'de')} ise kıtlık çekiliyor.`;}}catch(e){}
 return rnd(['Kuzey yollarında eşkıya çoğalmış; kervanlar yalnız gitmesin.','Sarayda vezirler arası kavga varmış; yakında kelle düşer.','Limana Venedik gemisi yanaşmış; ipek fiyatı düşecek.']);}

/* ---------- ekran ---------- */
function olayHTML(){const o=S.olay161;if(!o)return '';let por='';try{por=portre(Object.assign({},o.p||{tip:'delikanli',seed:o.ad},{konusuyor:true,uid:'ol'}));}catch(e){}
 const sec=(o.sec||[]).map(([t,k,eng],i)=>`<button class="chip" data-a="krl" data-t="ol161" data-k="${k}" ${eng?'disabled':''}>${t}${eng?`<small>${esc(eng)}</small>`:''}</button>`).join('');
 return `<div class="duelfs iknafs sohbetfs ksfs olfs">${fsArka(o.sahne||'meyhane')}<div class="dust"><div class="dad2">❖ ${esc(o.baslik||'Bir şey oluyor')}</div><span class="iktur">${esc(o.yerAd||'')}</span></div><div class="sfic"><p class="sfinfo">${esc(o.anlat||'')}</p>${diyalogHTML(por,o.ad,o.kim||'',/^\(/.test(o.soz||'')?esc(o.soz):'“'+esc(o.soz||'')+'”','o')}<div class="chips olsec">${sec}</div></div></div>`;}
function olayBaslat(E,yol){const o=E.kur();const pn=S.panel||'';Object.assign(o,{id:E.id,yol:!!yol,sahne:yol?'cadir':(SAHNE[pn]||(pn.startsWith('m_')?SAHNE[pn]||'meyhane':'meyhane')),yerAd:yol?'Yolda':yerAd(),baslik:yol?'Yolda bir karşılaşma':'Şehirde bir an'});
 S.olay161=o;OL().gun=S.gun;OL().son[E.id]=S.gun;}
function olayBitir(r,o){const E=(o.yol?YOL:OLAY).find(x=>x.id===o.id)||{};
 if(r.cik){S.olay161=null;S.panel=null;yolDevam(o);kaydet();render();return;}
 if(r.devam){Object.assign(o,{anlat:r.devam.anlat,soz:r.devam.soz,sec:r.devam.sec});if(r.devam.ad){o.ad=r.devam.ad;o.kim=r.devam.kim||o.kim;o.p=r.devam.p||o.p;}kaydet();render();return;}
 if(r.kavga){S.olay161=null;const K=r.kavga;duelloBaslat({ad:K.ad,tip:'kavga',hasar:K.hasar,can:K.can,ek:K.ek||0,odul:0,sure:3.6,yol161:o.yol,sonra161:K.sonra||null,v161:K.v||o.v||null,an154:1});kaydet();render();return;}
 S.olay161=null;S.konusma={anlat:r.anlat,soz:r.soz,chg:(r._chg||[]).concat(r.chg||[]),ad:r.ad||o.ad,kim:r.kim||o.kim,p:Object.assign({},r.p||o.p,{ruh:r.ruh||(r.p&&r.p.ruh)||'notr'})};yolDevam(o);kaydet();render();}
function yolDevam(o){if(o&&o.yol&&S.aktif&&S.aktif.durdu){S.aktif.durdu=false;try{zamanla();}catch(e){}}}

/* tıklama */
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='ol161'){const o=S.olay161;if(!o)return true;const E=(o.yol?YOL:OLAY).find(x=>x.id===o.id);if(!E){S.olay161=null;render();return true;}
  const p=snap();let r;try{r=E.sec(d.k,o)||{anlat:'',soz:''};}catch(e){r={anlat:'',soz:'…'};if(window.console)console.error('ol161',e);}
  if(!r.cik&&!r.devam&&!r.kavga)r._chg=fark(p);olayBitir(r,o);return true;}
 return _kt.apply(this,arguments);};
/* ekrana bas */
const _eo=ekranOyun;ekranOyun=function(){const h=_eo.apply(this,arguments);try{if(S.olay161&&!S.duello&&!S.savas&&!S.konusma)return h+olayHTML();}catch(e){}return h;};

/* tetik: bir mekâna her girişte küçük bir ihtimal */
let sonPanel=null;
const engel=()=>!S||S.ekran!=='oyun'||S.mod!=='sehir'||S.aktif||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.huzur||S.tanis||S.hanciKonus||S.dugun||S.ruya||S.parsomen||S.olay161||S.ogretici||S.olum||S.yerOlay||S.mola||S.enc;
const _r=render;render=function(){const rr=_r.apply(this,arguments);let yeni=false;try{if(S&&S.ekran==='oyun'){const pn=S.panel||null;if(pn!==sonPanel){sonPanel=pn;if(pn&&!engel()){
   const ar=aramaOlayi(pn);if(ar){S.olay161=ar;yeni=true;}
   else if(S.gun>=4&&S.gun-OL().gun>=3&&Math.random()<0.13){const L=OLAY.filter(E=>E.yer.some(y=>y===pn||(y.startsWith('m_')&&pn===y))&&S.gun-(OL().son[E.id]??-999)>=40&&(!E.sart||E.sart()));
    if(L.length){const top=L.reduce((t,E)=>t+(E.w||1),0);let x=Math.random()*top;const E=L.find(E=>(x-=(E.w||1))<0)||L[0];olayBaslat(E,false);yeni=true;}}}}}}catch(e){if(window.console)console.error('ol161 tetik',e);}
 if(yeni){kaydet();return _r.apply(this,arguments);}return rr;};

/* yolda: eşkıya karşılaşması yoksa ara sıra bir yol olayı */
const _ks=karsilasma;karsilasma=function(){const r=_ks.apply(this,arguments);if(r)return r;
 try{if(S.aktif&&S.aktif.tur==='yol'&&S.gun>=6&&Math.random()<0.14){const L=YOL.filter(E=>S.gun-(OL().son[E.id]??-999)>=30&&(!E.sart||E.sart()));if(L.length){const top=L.reduce((t,E)=>t+(E.w||1),0);let x=Math.random()*top;const E=L.find(E=>(x-=(E.w||1))<0)||L[0];olayBaslat(E,true);return true;}}}catch(e){}
 return false;};

/* kavga sonucu */
const _db=duelloBitir;duelloBitir=function(z){const d=S.duello;if(!d||d.tip!=='kavga')return _db.apply(this,arguments);const p=snap();d.bitti=true;d.zafer=z;let m;
 if(z){kazan('dovus',10);itibarEkle(3);korkuEkle(1);const g=5+Math.floor(Math.random()*20);S.para+=g;m=`${d.ad} yere serildi. Kalabalık bir an sustu, sonra alkışladı. Yerde kalan kesesinden ${g} akçe çıktı.`;}
 else{const k=Math.min(40,Math.round(S.para*0.1));S.para=Math.max(0,S.para-k);kazan('dovus',5);m=`${d.ad} seni yere indirdi. Kalkıp toparlandığında kesenden ${k} akçe eksikti.`;}
 d.sonMetin=m;d.chg=fark(p);};
const _dk=duelloKapat;duelloKapat=function(){const d=S.duello;const r=_dk.apply(this,arguments);
 try{if(d&&d.tip==='kavga'){if(d.sonra161==='kadinGece'&&d.zafer&&d.v161){S.son=null;olayBaslat({id:'kadin',kur:()=>Object.assign({v:d.v161},gece(d.v161.ad))},true);const o=S.olay161;Object.assign(o,gece(d.v161.ad),{v:d.v161,yol:true});kaydet();render();}
  else if(d.sonra161==='kadinGece'&&!d.zafer){/* yenildin: kadın kaçırıldı */S.son={metin:'Adamlar seni yere serip kadını atlarına aldılar. Tozun içinde yalnız kaldın.',chg:d.chg||[]};render();}
  if(d.yol161&&S.aktif&&!S.olay161){S.aktif.durdu=false;try{zamanla();}catch(e){}}}}catch(e){}
 return r;};

/* ---------- kayıp çocuk: haber ve arayış ---------- */
function picGun(){const L=S.pic161;if(!L||!L.length)return;L.forEach(x=>{
 if(x.durum==='gebe'&&S.gun>=x.haber){x.durum='haber';x.cocukAd=adSec(kul(x.c),x.cins);const yas=Math.max(0,Math.floor((S.gun-x.dogum)/365));
  const metin=`Ben ${x.ad}. Hatırlar mısın, yol kenarındaki devrik arabayı, o geceyi? Sana söylemeye cesaret edemedim: senden bir ${x.cins==='e'?'oğlum':'kızım'} oldu. Adını ${x.cocukAd} koydum; ${yas?yas+' yaşında':'daha kundakta'}. ${CITIES[x.c].ad}’dayız. Aramak istersen handa sor; hancı bizi bilir.`;
  try{window.__gl159.gelenEkle({tip:'olay',id:x.kid,ad:x.ad,kim:'Yolda kurtardığın kadın',c:x.c,metin,d:0,p:kisiP('kiz','yk'+x.ad,'notr',x.c),cevapGerek:false,tur:'haber'});}catch(e){}
  toast(`📨 Bir ulak sana mühürsüz bir mektup getirdi. ${S.ev2?'Evinde':'Handaki odanda'} okuyabilirsin.`);gunlukYaz(`Bir kadından haber geldi: ${CITIES[x.c].ad}’da bir çocuğun varmış.`);}});}
function aramaOlayi(pn){const L=S.pic161;if(!L||pn!=='han')return null;const x=L.find(x=>x.durum==='haber'&&x.c===S.sehir&&(S.gelen||[]).some(g=>g.id===x.kid&&g.okundu));if(!x)return null;
 const yas=Math.floor((S.gun-x.dogum)/365);const evVar=!!(S.ev2);const oda=window.__ev159?window.__ev159.odaDolu()<window.__ev159.odaKap():evVar;
 return {id:'arama',arama:x.kid,yol:false,sahne:'meyhane',yerAd:yerAd(),baslik:'Kayıp bir iz',ad:x.cocukAd,kim:`${yas} yaşında · annesi ${x.ad}`,p:kisiP(x.cins==='e'?'delikanli':'kiz','cc'+x.cocukAd,'notr',x.c),
  anlat:`Hancıya ${x.ad}’ı sordun. Seni şehrin kenarında, çeşmenin yanındaki küçük bir eve götürdü. Kapıyı ${yas} yaşlarında bir çocuk açtı; gözleri tıpkı seninkiler.`,soz:x.cins==='e'?'Sen kimsin? Annem içeride… Anne! Kapıda bir yabancı var!':'Sen kimsin? Annem içeride… Anne! Kapıda bir yabancı var!',
  sec:[['🏠 Yanına al: soyunu taşısın','al',!evVar?'önce bir ev gerekir':!oda?'evde boş oda yok':''],['💰 Annesine para bırak, uzaktan kolla (100 akçe)','para',S.para<100?'paran yok':''],['🚶 Uzaktan bak ve git','git']]};}
OLAY.push({id:'arama',yer:[],w:0,kur:()=>({}),sec:(k,o)=>{const x=(S.pic161||[]).find(x=>x.kid===o.arama);if(!x)return {anlat:'',soz:''};
 if(k==='git'){x.durum='haber';return {anlat:'Kapının önünde bir süre durdun, sonra döndün. Belki bir gün…',soz:'(Arkandan kapı kapandı.)'};}
 const A=window.__as9&&window.__as9.A9&&window.__as9.A9();
 if(k==='para'){S.para-=100;x.durum='bulundu';try{A.gc=A.gc||[];A.gc.push({id:'gc'+x.kid,ad:x.cocukAd,cins:x.cins,dogum:x.dogum,anne:x.ad,c:x.c,durum:'uzakta'});}catch(e){}
  return {anlat:`${x.ad} parayı ağlayarak aldı. ${x.cocukAd} artık senin gizli çocukların arasında; ara sıra haber alacaksın.`,soz:'Bize kızmadın… Bu yeter. Onu sana layık büyüteceğim.',ad:x.ad,kim:'Çocuğunun annesi',p:kisiP('kiz','yk'+x.ad,'mutlu',x.c)};}
 x.durum='bulundu';S.cocuklar=S.cocuklar||[];S.cocuklar.push({ad:x.cocukAd,cins:x.cins,dogum:x.dogum,anne:x.ad,disari161:true});itibarEkle(-5);
 return {anlat:`${x.cocukAd}’ı evine götürdün. Artık soyunu taşıyor; bir gün vârisin olabilir. Şehirde dedikodusu yapılacak elbet.`,soz:'Baba… Sana böyle diyebilir miyim?',chg:[['👶 Çocukların arasına katıldı',true],['🗣 İtibar −5 (dedikodu)',false]]};}});

/* hedef şeridinde arayış */
const _ah=aktifHedef;aktifHedef=function(){try{const x=(S.pic161||[]).find(x=>x.durum==='haber'&&(S.gelen||[]).some(g=>g.id===x.kid&&g.okundu));if(x&&S.mod==='sehir'&&S.sehir!==x.c||x&&S.mod!=='sehir')return {i:'👶',m:`${CITIES[x.c].ad}: çocuğunu ara`,ip:`${x.ad} handa sorulursa bulunur.`};if(x)return {i:'👶',m:'Handa çocuğunu sor',ip:`${x.ad} bu şehirde.`};}catch(e){}return _ah.apply(this,arguments);};

/* ---------- ULAK: tanıştığın lordlara mektup ---------- */
const UQ=()=>S.ulak161=S.ulak161||[];
function lordBilgi(c){let R=null;try{R=window.__t152&&window.__t152.rulerOf(c);}catch(e){}if(R)return R;const E=CITY_EK[c]||{};return E.lord?{id:'l_'+c,ad:E.lord,unvan:(E.unvan||'Bey')+' · '+((CITIES[c]||{}).ad||'')}:null;}
const lordlar=()=>{const K=new Set([...Object.keys(S.kabulGun||{}),...Object.keys(S.lordIliski||{}).filter(c=>S.lordIliski[c]),]);
 return [...K].filter(c=>CITIES[c]).map(c=>{const R=lordBilgi(c);return R?{c,R,il:S.lordIliski[c]||0}:null;}).filter(Boolean).sort((a,b)=>b.il-a.il);};
const ULT={hurmet:{ad:'✉ Hürmet mektubu',ek:0,il:2,s:'selam ve saygı'},hediye:{ad:'🎁 Armağanla',ek:150,il:6,s:'+150 akçelik armağan'},haber:{ad:'📰 Haber iste',ek:0,il:0,s:'çarşı ve savaş haberi'},hizmet:{ad:'🛡 Hizmet teklif et',ek:0,il:3,s:'kılıcını sun'},tehdit:{ad:'⚠ Gözdağı ver',ek:0,il:-8,s:'korku artar, ilişki düşer'}};
function ucretL(c){try{return window.__mk159&&typeof ucret==='function'?ucret(c):15+mesafe161(c)*6;}catch(e){return 15+mesafe161(c)*6;}}
function mesafe161(c){if(!c||c===S.sehir)return 1;try{return Math.max(1,yolBilgi(c).g||3);}catch(e){return 4;}}
function lordHTML(){const L=lordlar(),dis=S.aktif?'disabled':'';const sec=UI.ulakLord;
 if(sec&&CITIES[sec]){const x=L.find(x=>x.c===sec)||(lordBilgi(sec)?{c:sec,R:lordBilgi(sec),il:S.lordIliski[sec]||0}:null);if(!x)return '';const u=15+mesafe161(sec)*6;const yolda=UQ().find(m=>m.c===sec);
  return `<div class="lordalt"><button class="chip" data-a="krl" data-t="ul161" data-k="liste">←</button><b>👑 ${esc(x.R.ad)}</b></div><p class="note">${esc(x.R.unvan||'')} · ${esc(CITIES[sec].ad)} · 🤝 ilişki ${x.il}</p>`+
   (yolda?`<p class="note">🕊 Ulağın yolda · cevap ~${Math.max(0,yolda.g-S.gun)} gün sonra</p>`:`<div class="chips tilegrid">${Object.entries(ULT).map(([k,t])=>{const top=u+t.ek;const eng=S.para<top?'paran yetmez':k==='hizmet'&&nam()<1?'Nam: Tanınan gerek':'';return `<button class="chip" data-a="krl" data-t="ul161" data-k="yaz" data-n="${sec}|${k}" ${dis||eng?'disabled':''}>${t.ad}<small>${eng||top+' akçe · '+t.s}</small></button>`;}).join('')}</div>`);}
 if(!L.length)return '<p class="note">👑 Henüz huzuruna çıktığın bir hükümdar yok. Lordun salonunda huzura çıktıkların burada görünür.</p>';
 return `<p class="note">🕊 Ulağın mektubunu hükümdara ulaştırır; cevap yol süresinin iki katı kadar sonra ${S.ev2?'evine':'handaki odana'} gelir.</p><div class="chips tilegrid">${L.slice(0,9).map(x=>{const yolda=UQ().some(m=>m.c===x.c);return `<button class="chip" data-a="krl" data-t="ul161" data-k="sec" data-n="${x.c}">👑 ${esc(x.R.ad)}<small>${esc(CITIES[x.c].ad)} · 🤝 ${x.il}${yolda?' · 🕊 yolda':''}</small></button>`;}).join('')}</div>`;}
/* mektup menüsünün başına: Hanımlar / Lordlar */
const _mh=mektupHTML_al();function mektupHTML_al(){try{return window.__mk159.mektupHTML;}catch(e){return null;}}
function ulakHTML(){const t=UI.ulak161||'lord';const bas=`<div class="chips tilegrid k2 ulsek"><button class="chip ${t==='lord'?'on':''}" data-a="krl" data-t="ul161" data-k="tab" data-n="lord">👑 Lordlar</button><button class="chip ${t==='k'?'on':''}" data-a="krl" data-t="ul161" data-k="tab" data-n="k">🌹 Tanıdıklar</button></div>`;
 return bas+(t==='lord'?lordHTML():(window.__mk159?window.__mk159.mektupHTML():''));}
window.__ul161={ulakHTML,lordlar};
/* evdeki "Elçi yolla" ve han odasındaki "Elçi işleri" artık Ulak menüsü */
const _py=PANEL_YAP.evim;PANEL_YAP.evim=function(){let h=_py.apply(this,arguments);try{if(UI.evSek==='yolla'||UI.evSek==='elci'){const i=h.indexOf('</div>')+6;h=h.slice(0,i).replace(/✉ Elçi yolla|✉ Elçi işleri/,'🕊 Ulak')+ulakHTML();}}catch(e){}return h;};
try{const _hh=hanHTML;hanHTML=function(){let h=_hh.apply(this,arguments);try{if(UI.hanSek==='oda'&&UI.hanOdaSek==='elci'){const i=h.indexOf('</div>')+6;h=h.slice(0,i).replace('✉ Elçi işleri','🕊 Ulak')+ulakHTML();}}catch(e){}return h;};}catch(e){}
const _kt2=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='ul161'){
  if(d.k==='tab'){UI.ulak161=d.n;UI.ulakLord=null;}
  else if(d.k==='sec')UI.ulakLord=d.n;else if(d.k==='liste')UI.ulakLord=null;
  else if(d.k==='yaz'){const [c,k]=String(d.n).split('|');const t=ULT[k];if(!t||UQ().some(m=>m.c===c))return true;const top=15+mesafe161(c)*6+t.ek;if(S.para<top)return true;S.para-=top;if(k==='tehdit')korkuEkle(2);
   UQ().push({c,k,g:S.gun+mesafe161(c)*2+1});toast(`🕊 Ulağın ${CITIES[c].ad} yoluna çıktı.`);kaydet();}
  render();return true;}
 /* lord mektubu okununca ilişki değişimini göster */
 if(a==='krl'&&d&&d.t==='gl159'&&d.k==='oku'){const g=(S.gelen||[]).find(x=>x.no===+d.n);const r=_kt2.apply(this,arguments);try{if(g&&g.tur==='lord'&&S.konusma&&g.il){S.konusma.chg=(S.konusma.chg||[]).concat([[`🤝 İlişki ${g.il>0?'+':''}${g.il} (${S.lordIliski[g.id]||0})`,g.il>0]]);render();}}catch(e){}return r;}
 return _kt2.apply(this,arguments);};
const CEVAP={hurmet:['Mektubunu aldık; hürmetine hürmetle karşılık veririz. Yolun açık olsun.','Sözlerin hoşumuza gitti. Divanımızda adın iyilikle anılıyor.'],hediye:['Armağanın hazinemize girdi; böyle cömert dostlar az bulunur.','Gönderdiğin hediye için teşekkür ederiz. Bir gün bu iyiliği öderiz.'],hizmet:['Kılıcını bize sunman makbule geçti. Huzuruma gel, konuşalım.','Teklifini divanda okuttum. Sana uygun bir iş bulunursa haber gönderirim.'],tehdit:['Bize gözdağı vermek ha? Ulağını sağ bıraktık; bir dahakine bırakmayız.','Mektubunu okuyunca güldük. Adın artık defterimizde kara mürekkeple yazılı.']};
function ulakGun(){const Q=UQ();if(!Q.length)return;for(let i=Q.length-1;i>=0;i--){const m=Q[i];if(S.gun<m.g)continue;Q.splice(i,1);const R=lordBilgi(m.c);if(!R)continue;
 const t=ULT[m.k]||ULT.hurmet;let il=t.il;if(m.k==='hizmet'&&(S.lordIliski[m.c]||0)<20)il=1;S.lordIliski[m.c]=clamp((S.lordIliski[m.c]||0)+il,0,100);
 const metin=m.k==='haber'?'İstediğin haberi yazıyorum: '+haberIpucu():rnd(CEVAP[m.k]||CEVAP.hurmet);
 try{window.__gl159.gelenEkle({tip:'lord',id:m.c,ad:R.ad,kim:R.unvan||'Hükümdar',c:m.c,metin,d:0,p:{tip:'lord',kul:kul(m.c),seed:m.c+'lord',ruh:il<0?'kizgin':'notr'},cevapGerek:false,tur:'lord',il});}catch(e){}}
 toast('🕊 Bir hükümdardan cevap geldi.');}
const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'){picGun();ulakGun();}}catch(e){if(window.console)console.error('ol161 gün',e);}return r;};

/* stil */
try{const st=document.createElement?document.createElement('style'):null;if(st){st.textContent=`.olfs .olsec{display:grid;grid-template-columns:1fr;gap:6px;margin:10px 4px 4px}.olfs .olsec .chip{min-height:44px;font-size:15px;justify-content:flex-start;text-align:left;padding:8px 12px}.olfs .olsec .chip small{display:block;font-size:11px;opacity:.75}.ulsek{margin:4px 0 6px!important}`;document.head&&document.head.appendChild(st);}}catch(e){}
/* 164: Mülk ekranı tek sayfa: vakıf eserleri ayrı bir alt ekranda */
PANEL_YAP.mulk=()=>{const c=S.sehir;try{if(UI.mulkSek==='vakif')return `<div class="lordalt"><button class="chip" data-a="krl" data-t="mk164" data-k="">←</button><b>🏛 Vakıf eserleri</b></div><div class="sec">${vakifHTML(c)}</div>`;
 const n=((S.vakif&&S.vakif[c])||[]).length;return `<div class="sec">${emlakSehirHTML(c)}</div><div class="chips tilegrid k2"><button class="chip" data-a="krl" data-t="mk164" data-k="vakif">🏛 Vakıf eserleri<small>${n?n+' eserin var':'çeşme, cami, külliye…'}</small></button></div>`;}catch(e){return '<p class="note">Mülk bilgisi yok.</p>';}};
PANEL_ON.push(k=>{if(k!=='mulk')UI.mulkSek=null;});
{const _k3=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='mk164'){UI.mulkSek=b.dataset.k||null;render();try{window.scrollTo(0,0);}catch(e){}return true;}return _k3.apply(this,arguments);};}
window.__ol161={OLAY,YOL,olayBaslat,aramaOlayi,picGun,ulakGun};
})();
