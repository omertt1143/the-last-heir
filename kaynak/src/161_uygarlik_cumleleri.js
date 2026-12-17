/* ===== 167: UYGARLIK CÜMLELERİ · hancı, yol karşılaşmaları ve şehir olayları her uygarlıkta kendi sözleriyle ===== */
(function(){
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
const BUY=s=>s?s.charAt(0).toLocaleUpperCase('tr')+s.slice(1):s;
/* Türkçe ek: bulunma (da/de/ta/te) ve yönelme (a/e/ya/ye) */
function sesli(w){const m=w.toLocaleLowerCase('tr').match(/[aıouâûeiöüîê](?=[^aıouâûeiöüîê]*$)/);return m?m[0]:'a';}
function kalin(w){return /[aıouâû]/.test(sesli(w));}
function ayr(w){return /^[A-ZÇĞİÖŞÜ]/.test(w)?'’':'';}
function bul(w){const son=w.slice(-1).toLocaleLowerCase('tr');const sert='çfhkpsşt'.includes(son);return w+ayr(w)+(sert?'t':'d')+(kalin(w)?'a':'e');}
function yon(w){const son=w.slice(-1).toLocaleLowerCase('tr');const unlu='aıouâûeiöüîê'.includes(son);return w+(ayr(w)||'')+(unlu?'y':'')+(kalin(w)?'a':'e');}

/* uygarlık sözlüğü */
const V={
 arap:{lordIyi:'Ehlen ve sehlen! Senin gibi yiğitlere kapımız hep açık.',lordKotu:'Söyle bakalım, neden geldin, yâ garîb?',tucAnlatan:'Şamlı bir baharatçı',Ex:['Yâ Rabbi','Vallahi','Yallah'],selam:'Ehlen ve sehlen',veda:'Fî emânillâh',evlat:'yâ veled',yigit:'yâ şeyh',hE:'yâ sîdî',yemek:'ful ve sıcak ekmek',icki:'kahve',sarhos:'Arak',han:'han',carsi:'sûk',Tanri:'Allah',asker:'Memlük süvarisi',haydut:'bedevi yağmacılar',kervan:'bir deve kervanı',tuccar:'Şamlı baharatçılar',koylu:'Bir fellah',bey:'şeyhim',gun:'Cuma',anlatan:'Bir deveci',tehdit:'Dur! Develeri ve keseyi bırakın, yoksa çölde kalırsınız!',soz:['Sabır kurtuluşun anahtarıdır, derler bizde.','Önce yol arkadaşını sor, sonra yolu.','Dil kılıçtan keskindir; sözünü tart.']},
 ven:{lordIyi:'Bondì! Signoria sadık adamları unutmaz; senin gibilere her zaman ihtiyacımız var.',lordKotu:'Kısa kes, messer; Konsey beni bekliyor.',tucAnlatan:'Bir Rialto sarrafı',Ex:['Ostrega','Per Bacco','Santa Madonna'],selam:'Bondì',veda:'Addio',evlat:'fio mio',yigit:'paron',hE:'messer',yemek:'polenta ve kızarmış sardalye',icki:'şarap',sarhos:'Şarap',han:'taverna',carsi:'Rialto',Tanri:'Tanrı',asker:'stradiot atlısı',haydut:'uskok korsanları',kervan:'bir yük arabası',tuccar:'Venedikli tüccarlar',koylu:'Bir contadino',bey:'Signoria’ya',gun:'Pazar',anlatan:'Limana yanaşan bir gemici',tehdit:'Fermi là! Altınlar bize, canlar size!',soz:['Yavaş giden sağlam gider, sağlam giden uzağa gider, derler bizde.','Deniz verir, deniz alır; tüccar susar.','Önce Venedikli, sonra Hristiyan, derler.']},
 ita:{lordIyi:'Benvenuto! Kılıcı keskin dostlara sofrada her zaman yer var.',lordKotu:'Söyle bakalım signore, beni neden rahatsız ediyorsun?',tucAnlatan:'Floransalı bir bankacı',Ex:['Madonna mia','Santo cielo','Per Dio'],selam:'Buongiorno',veda:'Addio',evlat:'ragazzo',yigit:'compare',hE:'signore',yemek:'makarna ve peynir',icki:'şarap',sarhos:'Şarap',han:'osteria',carsi:'piazza',Tanri:'Tanrı',asker:'condottiero askeri',haydut:'briganti',kervan:'bir katır kervanı',tuccar:'Floransalı yün tüccarları',koylu:'Bir contadino',bey:'kontuma',gun:'Pazar',anlatan:'Roma’dan dönen bir hacı',tehdit:'Alt! Para ya da can, signori!',soz:['Elma ağacının dibine düşer, derler bizde.','Ekmeği olmayana Tanrı diş verir.','Sabahın ağzı altın taşır.']},
 alm:{lordIyi:'Willkommen! İmparatorun hizmetinde senin gibi yiğitlere her zaman ihtiyaç var.',lordKotu:'Ne istiyorsun? Kontun vakti kıymetlidir.',tucAnlatan:'Bir Hansa tüccarı',Ex:['Donnerwetter','Herrgott','Ach'],selam:'Grüß Gott',veda:'Gott befohlen',evlat:'Junge',yigit:'Kamerad',hE:'mein Herr',yemek:'sucuk, lahana turşusu ve kara ekmek',icki:'bira',sarhos:'Bira',han:'Gasthaus',carsi:'Markt',Tanri:'Tanrı',asker:'Landsknecht',haydut:'Raubritter adamları',kervan:'Nürnberg tüccarlarının arabası',tuccar:'Fugger’in adamları',koylu:'Bir Bauer',bey:'Graf’ıma',gun:'Pazar',anlatan:'Bir posta atlısı',tehdit:'Halt! Yol vergisini ödeyin, yoksa kanınız toprağa akar!',soz:['Sabahın ağzında altın vardır, derler bizde.','Düzen hayatın yarısıdır.','Ne ekersen onu biçersin.']},
 mos:{lordIyi:'Zdravstvuy, molodets! Çarın düşmanı çok; senin gibi yiğitlere her zaman ihtiyacım var.',lordKotu:'Ne istiyorsun? Boyarın vakti gezginlere harcanmaz.',tucAnlatan:'Bir Novgorodlu kürkçü',Ex:['Gospodi','Bojemoy','Nu, batyuşka'],selam:'Zdravstvuy',veda:'S Bogom',evlat:'synok',yigit:'molodets',hE:'batyuşka',yemek:'şçi çorbası ve çavdar ekmeği',icki:'kvas',sarhos:'Votka',han:'korçma',carsi:'torg',Tanri:'Tanrı',asker:'strelets',haydut:'razboynikler',kervan:'bir kızak kervanı',tuccar:'Novgorodlu kürk tüccarları',koylu:'Bir mujik',bey:'boyarıma',gun:'Pazar',anlatan:'Novgorod’dan gelen bir arabacı',tehdit:'Stoy! Keseni bırak, yoksa ormanda kemiklerin kalır!',soz:['Yavaş gidersen uzağa varırsın, derler bizde.','Kurttan korkan ormana girmez.','Tanrı yüksekte, çar uzakta.']},
 kir:{lordIyi:'Hoş keldiñ, batır! Han’ın hizmetinde senin gibi yiğitlere hep yer var.',lordKotu:'Ne istiyorsun? Mırzanın vakti az.',tucAnlatan:'Kefeli bir at tüccarı',Ex:['Ay, Tengrim','Vallahi','Hay, kardaşım'],selam:'İsänmesez',veda:'Sav bol',evlat:'balam',yigit:'batır',hE:'mırza',yemek:'çebörek ve katık',icki:'kımız',sarhos:'Buza',han:'han',carsi:'pazar',Tanri:'Allah',asker:'Tatar atlısı',haydut:'Nogay çapulcuları',kervan:'bir kağnı kervanı',tuccar:'Kefeli tüccarlar',koylu:'Bir Tatar çobanı',bey:'mırzama',gun:'Cuma',anlatan:'Bir at tüccarı',tehdit:'Toktañ! Atlarınızı ve kesenizi bırakın!',soz:['At ölür meydan kalır, yiğit ölür şan kalır, derler bizde.','Bozkırda yol sorma, yıldıza bak.','Atını bağlamayan atsız kalır.']},
 saf:{lordIyi:'Hoş âmedî! Şahın hizmetinde senin gibi pehlevanlara her zaman ihtiyaç var.',lordKotu:'Söyle bakalım, neden huzurumu bozuyorsun?',tucAnlatan:'Ermeni bir ipek tüccarı',Ex:['Ey vâh','Be-Hodâ','Yâ Ali'],selam:'Hoş âmedî',veda:'Hodâ hâfız',evlat:'pesar',yigit:'pehlevan',hE:'âğâ',yemek:'pilav ve kebap',icki:'şerbet',sarhos:'Şarap',han:'kârvansaray',carsi:'bâzâr',Tanri:'Hodâ',asker:'kızılbaş süvarisi',haydut:'Lur yağmacıları',kervan:'bir katır kervanı',tuccar:'Ermeni ipek tüccarları',koylu:'Bir rençber',bey:'hanıma',gun:'Cuma',anlatan:'Bir çarvadar',tehdit:'Dur yolcu! Bâcını öde, yoksa kanın dökülür!',soz:['Sabır acıdır ama meyvesi tatlıdır, derler bizde.','Söz gümüşse sükût altındır.','Damla damla göl olur.']},
 fra:{lordIyi:'Soyez le bienvenu! Kralın hizmetinde cesur adamlara hep yer var.',lordKotu:'Ne istiyorsunuz, monsieur? Kısa kesin.',tucAnlatan:'Lyonlu bir ipekçi',Ex:['Parbleu','Ma foi','Mon Dieu'],selam:'Bonjour',veda:'Adieu',evlat:'mon garçon',yigit:'mon brave',hE:'monsieur',yemek:'güveç ve beyaz ekmek',icki:'şarap',sarhos:'Şarap',han:'auberge',carsi:'pazar',Tanri:'Tanrı',asker:'jandarm atlısı',haydut:'brigandlar',kervan:'bir yük arabası',tuccar:'Lyonlu ipekçiler',koylu:'Bir paysan',bey:'senyörüme',gun:'Pazar',anlatan:'Bir seyyar satıcı',tehdit:'Halte-là! Keseler yere, yoksa kılıçlar konuşur!',soz:['Azar azar kuş yuvasını yapar, derler bizde.','Sonunda gülen iyi güler.','Uyuyan doyar, derler; ama ben hiç doymadım.']},
 leh:{lordIyi:'Witaj, panie bracie! Cumhuriyetin senin gibi yiğitlere ihtiyacı var.',lordKotu:'Ne istiyorsun? Voyvoda boş laf sevmez.',tucAnlatan:'Krakowlu bir tuz tüccarı',Ex:['Jezus Maria','O Boże','Psiakrew'],selam:'Witaj',veda:'Z Bogiem',evlat:'chłopcze',yigit:'panie bracie',hE:'panie',yemek:'pancar çorbası ve pirog',icki:'bal şarabı',sarhos:'Gorzałka',han:'karçma',carsi:'Rynek',Tanri:'Tanrı',asker:'hussar',haydut:'zbójler',kervan:'bir kızak kervanı',tuccar:'Krakowlu tüccarlar',koylu:'Bir chłop',bey:'voyvodama',gun:'Pazar',anlatan:'Vistül’den gelen bir salcı',tehdit:'Stój! Kese bize, kelle sana kalsın!',soz:['Misafir eve gelince Tanrı da gelir, derler bizde.','Söz uçar, yazı kalır.','İki Leh’in olduğu yerde üç fikir vardır.']}
};
function tok(kod,t){const v=V[kod];const h=hs(t);return Object.assign({},v,{Ex:v.Ex[h%v.Ex.length],soz:v.soz[(h>>>5)%v.soz.length],handa:bul(v.han),hana:yon(v.han),carsida:bul(v.carsi),carsiya:yon(v.carsi),Yigit:BUY(v.yigit),Evlat:BUY(v.evlat),Carsida:BUY(bul(v.carsi)),Icki:BUY(v.icki)});}
function doldur(tpl,T,m){return tpl.replace(/\{(\w+)\}/g,(x,k)=>T[k]!=null?T[k]:x).replace(/\$(\d)/g,(x,i)=>m[+i]||'');}

/* tam cümle kalıpları (osmanlı dışı): [düzenli ifade, kalıp] */
const C=[
 /* hancı */
 [/^"Hoş geldin yolcu! Ocak sıcak, çorba hazır\. Ne istersin, ne sorarsın\?"$/,'"{selam}, yolcu! Ocak sıcak, {yemek} hazır, {icki} soğuk. Ne istersin, ne sorarsın?"'],
 [/^"Bu aralar (.+?) su gibi, ama (.+?) arasan bulamazsın\.([\s\S]*)"$/,'"{Carsida} $1 bol, {hE}; ama $2 arasan bulamazsın.$3"'],
 [/^"Senden iyi söz ettiğini duydum\. Kapısı sana açık\."$/,'"Senden iyi söz ettiğini duydum, {hE}. Kapısı sana açık; {Tanri} işini rast getirsin."'],
 [/^"Kimsesizlere kapı açmaz; ama güzel bir hediye, hele bir kolye, gönlünü yumuşatır\.([\s\S]*)"$/,'"Kapısında bekleyen çoktur, {evlat}. Ama güzel bir hediye, hele bir kolye, gönlünü yumuşatır.$1"'],
 [/^"Bir kervancı anlattı: ([\s\S]*?)"([\s\S]*)$/,'"{anlatan} anlattı, dün gece {handa}: $1"$2'],
 [/^"Ben bildiğimi anlattım evlat\. Başka şehirlerin hancılarına sor\."$/,'"Ben bildiğimi anlattım, {evlat}. Başka şehirlerin {han} sahiplerine sor."'],
 [/^"Var tabii! (\d+) kişi adam arıyor\. Aşağıda yazdım, bir bak\."$/,'"{Ex}, var tabii! $1 kişi adam arıyor. Kapının yanına yazdırdım, bir bak."'],
 [/^"Bu hafta kimse bir şey istemedi\. Haftaya gel\."$/,'"Bu hafta kimse iş sormadı, {evlat}. {gun} günü yine uğra, belki olur."'],
 [/^"Eksik olma yiğidim!" Gülümsedi, sesini alçalttı: "Sen iyi adamsın\. Ne sorarsan doğrusunu söylerim\."$/,'"Sağlığına, {yigit}!" {Icki} bardağını kaldırdı, sesini alçalttı: "Sen iyi adamsın. Ne sorarsan doğrusunu söylerim."'],
 [/^"Bilmem ki, başka zaman\.\.\." dedi hancı, bardağı silerken\.$/,'"Bilmem ki, {hE}, başka zaman..." dedi hancı, {icki} bardağını silerken.'],
 [/^"Yeni gelene o kadar laf edilmez\." dedi, yüzünü çevirdi\.$/,'"Yeni gelene o kadar laf edilmez, {evlat}." dedi, yüzünü çevirdi.'],
 [/^"Babamdan kaldı bu ocak\.([\s\S]*)" Gülümsedi\.$/,'"Babamdan kaldı bu {han}.$1" Gülümsedi: "{soz}"'],
 [/^("Bir gece bir yolcu geldi[\s\S]*")$/,'$1 Sonra ekledi: "{soz}"'],
 /* lord ve tüccar */
 [/^"Hoş geldin! Senin gibi yiğitlere her zaman ihtiyacım var\."$/,'"{lordIyi}"'],
 [/^"Söyle bakalım, beni neden rahatsız ediyorsun\?"$/,'"{lordKotu}"'],
 [/^Bir tüccar anlattı: ([\s\S]*)$/,'{tucAnlatan} anlattı: $1'],
 /* şehir ve yol olayları */
 [/^Al efendi, kesen\. Bu çarşıda hırsıza yer yok!$/,'Al {hE}, kesen. {Carsida} hırsıza yer yok!'],
 [/^Aman ağam, açım, kardeşlerim aç… Bir daha yapmam!$/,'{Ex}, {hE}! Açım, kardeşlerim aç… Bir daha yapmam!'],
 [/^Bu sokaktan geçen haracını öder\. Kesen dolu görünüyor, yiğidim\.$/,'Bu sokaktan geçen haracını öder, {yigit}. Kesen dolu görünüyor.'],
 [/^Bilemedik ağam, bilemedik… Buyur, yol senin\.$/,'Bilemedik {hE}, bilemedik… Buyur, yol senin.'],
 [/^Bu çarşıda böyle “yakut” her gün satılır, evlat\.$/,'{Carsida} böyle “yakut” her gün satılır, {evlat}.'],
 [/^Yiğidim, bir el atsan şu dingili kaldırsak… Karşılığını veririm!$/,'{Yigit}, bir el atsan şu dingili kaldırsak… Karşılığını veririm!'],
 [/^Sağ ol! Bir şehirde karşılaşırsak çarşıda sana iyi fiyat veririm\.$/,'Sağ ol! Bir gün {carsida} karşılaşırsak sana iyi fiyat veririm.'],
 [/^Adını söyle de efendime söyleyeyim; bu iyilik unutulmaz!$/,'Adını söyle de {bey} söyleyeyim; bu iyilik unutulmaz!'],
 [/^Affet beni evlat… Şarap dilimi bağladı\.$/,'Affet beni {evlat}… {sarhos} dilimi bağladı.'],
 [/^Ne olur dur! ([\s\S]*)$/,'{Ex}! Ne olur dur! $1'],
 [/^Senin yolun uzun evlat; ([\s\S]*)$/,'Senin yolun uzun, {evlat}; $1'],
 [/^Sen karışma efendi, bu benim işim!$/,'Sen karışma {hE}, bu benim işim!'],
 [/^Yanlışlık olmuş efendi, yanlışlık…$/,'Yanlışlık olmuş {hE}, yanlışlık…'],
 /* yol karşılaşmaları (anlatım) */
 [/^(.+) ve (\d+) adamı yolu kesmiş\. "Harçlık bırakın, yoksa kanınız dökülür!"$/,'$1 ve $2 adamı yolu kesmiş: {haydut}! "{tehdit}"'],
 [/^Yol üstünde bir kervanın arabası çamura saplanmış; tüccarlar yardım istiyor\.$/,'Yol üstünde {kervan} çamura saplanmış; {tuccar} yardım istiyor.'],
 [/^Yol kenarında yaralı bir sipahi oturuyor; ([\s\S]*)$/,'Yol kenarında yaralı bir {asker} oturuyor; $1'],
 [/^Bir köylü yol kenarında elindeki çuvalları ucuza satmak istiyor: "Hasat bol geldi, pazara yetiştiremem\."$/,'{koylu} yol kenarında elindeki çuvalları ucuza satmak istiyor: "Hasat bol geldi, {carsiya} yetiştiremem, {hE}."']
];
/* cümle içi kelimeler (her yerde) */
const K=[['yiğidim','yigit'],['Yiğidim','Yigit'],['evlat','evlat'],['Evlat','Evlat'],['ağam','hE']];
function kelime(t,f,to){const re=new RegExp(`(^|[^A-Za-zÇĞİÖŞÜçğıöşüâîû])(${f})(?=$|[^A-Za-zÇĞİÖŞÜçğıöşüâîû])`,'g');return t.replace(re,(m,a)=>a+to);}
function tam(t,kod){if(!V[kod])return null;let ic=t,on='',arka='';const q=t.match(/^(“)([\s\S]*)(”)$/);if(q){on=q[1];ic=q[2];arka=q[3];}
 for(const [re,tpl] of C){const m=ic.match(re);if(m)return on+doldur(tpl,tok(kod,ic),m)+arka;}return null;}
function yerel(t,kod){if(!V[kod]||typeof t!=='string')return t;const T=tok(kod,t);K.forEach(([f,k])=>{t=kelime(t,f,T[k]);});return t;}
window.__uy167={tam,yerel,V,C,bul,yon};
/* hikâye kartlarındaki baloncuklar: yalnız konuşanın üslubu (talimat kelimelerine dokunmadan) */
if(typeof hikayeKartHTML==='function'){const _hk=hikayeKartHTML;hikayeKartHTML=function(){const h=_hk.apply(this,arguments);try{const K=S.hikayeKart;if(!K||!window.__ag166)return h;const kul=K.zk?SEHIR_KULTUR(S.sehir):(S.civ?S.civ.k:'osm');const sd=(K.kisi&&K.kisi.ad)||'yasli-bilge';
 return h.replace(/(<div class="hksatir"[^>]*><p>)([\s\S]*?)(<\/p><\/div>)/g,(m,a,t,b)=>/<|🎯|🧭|›/.test(t)?m:a+window.__ag166.agiz(t,{kul,seed:sd},{uslup:1})+b);}catch(e){return h;}};}

/* tüccar sohbeti sonucu: anlatan kişi şehrin tüccarı */
const _rd=render;render=function(){try{const so=S&&S.son;if(so&&!so.v167&&typeof so.metin==='string'&&/^Bir tüccar anlattı: /.test(so.metin)){so.v167=1;let kod=SEHIR_KULTUR(S.sehir);if(kod==='osm'&&['halep','kahire','sam','kudus','bagdat'].includes(S.sehir))kod='arap';const y=tam(so.metin,kod);if(y)so.metin=y;}}catch(e){}return _rd.apply(this,arguments);};
/* yol karşılaşması metni: bölgenin uygarlığına göre */
const _ka=karsilasma;karsilasma=function(){const r=_ka.apply(this,arguments);try{if(r&&S.enc&&S.enc.metin&&!S.enc.v167){S.enc.v167=1;const c=(S.aktif&&(S.aktif.to||S.aktif.from))||S.sehir;let kod=SEHIR_KULTUR(c);if(kod==='osm'&&['halep','kahire','sam','kudus','bagdat'].includes(c))kod='arap';const y=tam(S.enc.metin,kod);if(y)S.enc.metin=y;}}catch(e){if(window.console)console.error('uy167',e);}return r;};
})();

/* 168: lord kapısındaki kâtip ve düğün: her uygarlıkta kendi töreniyle */
const KATIP={arap:['kâtib','kimsesizlerle görüşmez, yâ garîb.'],ven:['segretario','adı sanı olmayanla görüşmez, messer.'],ita:['segretario','tanınmayan yabancıları kabul etmez, signore.'],alm:['Schreiber','her yolcuyu huzura almaz, mein Herr.'],mos:['d’yak','her gezgini kabul etmez, batyuşka.'],kir:['bitikçi','tanımadığı yolcuyla görüşmez, mırza.'],saf:['münşî','nâmı olmayanı huzura kabul etmez, âğâ.'],fra:['secrétaire','her yabancıyı kabul etmez, monsieur.'],leh:['pisarz','tanımadığı kişilerle görüşmez, panie.']};
const DUGUN={arap:['Zılgıtlar yükseliyor, def ve ud çalıyor; {sehir} sokaklarında kuzular çevriliyor.','Zılgıtlar yükseldi, kadı nikâhınızı kıydı!'],
 ven:['Gondollar çiçeklerle süslendi, kilise çanları çalıyor; {sehir} kanallarında şarap fıçıları açılıyor.','Kilise çanları çaldı, papaz nikâhınızı kıydı!'],
 ita:['Kilise çanları çalıyor, mandolinler susmuyor; {sehir} meydanında uzun masalar kuruldu.','Kilise çanları çaldı, papaz nikâhınızı kıydı!'],
 alm:['Kilise çanları çalıyor, kemanlar ve gaydalar inliyor; {sehir} meydanında bira fıçıları açılıyor.','Kilise çanları çaldı, papaz nikâhınızı kıydı!'],
 mos:['Kilise çanları çalıyor; {sehir} sokaklarında zilli kızaklar dolaşıyor, sofralarda börek ve bal.','Papaz taçları başınıza koydu; kilise çanları çaldı!'],
 kir:['Davullar ve kurailar çalıyor; {sehir} ovasında at yarışları var, kazanlarda et kaynıyor.','Davullar çaldı, molla nikâhınızı kıydı!'],
 saf:['Nakkareler ve neyler çalıyor; {sehir} bahçelerinde çırağan, kazanlarda zafranlı pilav.','Nakkareler çaldı, molla nikâhınızı kıydı!'],
 fra:['Kilise çanları çalıyor, kemanlar dans ettiriyor; {sehir} meydanında şarap su gibi akıyor.','Kilise çanları çaldı, papaz nikâhınızı kıydı!'],
 leh:['Kilise çanları çalıyor, kemanlar susmuyor; {sehir} karçmalarında bal şarabı akıyor, polonez başladı.','Kilise çanları çaldı, papaz nikâhınızı kıydı!']};
const kodOf=c=>{let k=SEHIR_KULTUR(c);if(k==='osm'&&['halep','kahire','sam','kudus','bagdat'].includes(c))k='arap';return k;};
PANEL_EK.push({k:'lord',yer:'donustur',f:(k,h)=>{try{const kod=kodOf(S.sehir);const K=KATIP[kod];if(!K)return h;return h.replace(/Kapıdaki kâtip seni süzüyor: "([^"]*?) kimsesizlerle görüşmez\."/,(m,a)=>`Kapıdaki ${K[0]} seni süzüyor: "${a} ${K[1]}"`);}catch(e){return h;}}});
if(typeof dugunHTML==='function'){const _dg=dugunHTML;dugunHTML=function(){let h=_dg.apply(this,arguments);try{const D=S.dugun,k=D&&S.kisiler.find(x=>x.id===D.es);if(!k)return h;const kod=kodOf(k.sehir);if(['osm','arap','saf','kir'].includes(kod))h=h.replace('Herkes yeni çiftin mutluluğuna kadeh kaldırıyor.','Herkes yeni çiftin mutluluğu için dua ediyor.');const T=DUGUN[kod];if(!T)return h;const ad=(CITIES[k.sehir]||{}).ad||'';
 if(['arap','saf','kir'].includes(kod))h=h.replace('Herkes yeni çiftin mutluluğuna kadeh kaldırıyor.','Herkes yeni çiftin mutluluğu için dua ediyor.');h=h.replace(/Davullar, zurnalar çalıyor; [^;]*? meydanında kazanlar kaynıyor\./,T[0].replace('{sehir}',ad)).replace('Düğün davulları çaldı!',T[1]);}catch(e){}return h;};}
/* 167: kısa ekranlarda aile ekranı sığsın */
(function(){try{const st=document.createElement?document.createElement('style'):null;if(st&&document.head){st.textContent='@media (max-height:760px){.win .asahne.s-ev{height:54px!important;overflow:hidden}.win .sec .cprow{display:none}}';document.head.appendChild(st);}}catch(e){}})();
