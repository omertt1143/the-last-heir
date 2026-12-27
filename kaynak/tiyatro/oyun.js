/* ---------- OYUN METİNLERİ ----------
   Adım: ['gir',kim,yer] ['cik',kim] [kim,'söz',ruh] ['dovus'] ['dus',kim] ['kalk',kim] ['kovala'] ['gul',1-3] ['fon',ad]
   Sıra (cue): {k: soran, s: soru, c: [[cevap, puan 1-3, karşılık veren, karşılık]]} */
var OYUN={
zafer:{ad:'Yüz Kişiye Karşı Bir Bıyık',fon:'s_bozkir_yol',her:'at',don:'Cenk kazandın',
 acilis:['usta','Hoş geldiniz! Bugünkü oyunumuz: “Yüz Kişiye Karşı Bir Bıyık.” Gerçek olaylara dayanır. Çok yaslanmayın, devrilir.','memnun'],
 A:[['gir','bey',.3],['gir','her',.62],
  ['bey','Ben geldim! Düşman nerede? Abdulsamet, önce şu atı sustur, benden çok konuşuyor.','kizgin'],
  ['her','Abdulsamet burada değil, ben atım. Bu rol için üç yıl çalıştım.','supheli'],['gul',2],
  ['gir','dus',.84],['dus','Teslim ol! Yüz seksen kişiyiz! Yüz yetmiş dokuzu dışarıda bekliyor, sahne dar.','kizgin'],
  ['gir','suf',.95],['suf','Şşşt! Yanlış söyledin! “Seni hep sevdim” diyeceksin!','supheli'],['dus','Ozan, o yarınki oyun!','kizgin'],['gul',3],['cik','suf'],
  ['bey','Biz de yüz yirmi kişiyiz! Hepsi kaftanın içinde.','memnun'],['gul',2],['dovus'],
  ['dus','Ah! Vuruldum! Çok kötü vuruldum! Anama selam söyleyin, borcumu ona sorsunlar!','uzgun'],['dusur','dus'],['gul',3],
  ['usta','Ve beyimiz kazandı! Gerçekte de böyle oldu. Yalnız at daha iyi oynadı.','memnun']],
 fark:'Durun, durun! Şu arkada duran… Aslı burada! Bıyığı küçükmüş, ama kendisi!',
 S:[{k:'dus',s:'Demek asıl bey sensin! Söyle bakalım, o gün benden korktun mu?',c:[['Korktum. Ama önce sen kaçtın.',3,'dus','Kaçmadım, haber vermeye gittim!'],['Ben hiç korkmam!',1,'her','Ben oradaydım. Dizleri birbirine selam veriyordu.'],['Kılıcımdan korktum, ters tutuyordum.',3,'dus','Ben de ona yenildim işte, utanıyorum.']]},
  {k:'her',s:'Efendim, zaferi beraber kazandık. Sonra bana ne verdin, onu da anlat.',c:[['Yarım elma. Öteki yarısını ben yedim.',3,'her','Büyük yarısını! Söyle, büyük yarısını!'],['At konuşmaz!',1,'her','Sen dinlemezsin, o ayrı.'],['Hakkını yedim. Gel, bu gece ahır benden.',2,'her','Duydunuz! Şahidim bütün çarşı!']]},
  {k:'usta',s:'Son söz senin, efendim. Bu şehir seni nasıl ansın?',c:[['Ölenlerin adıyla ansın. Ben yalnız oradaydım.',3,'usta','Buna perde kapatılmaz. Buna susulur.'],['Adımı taşa yazsınlar!',1,'usta','Taşımız var, efendim. Yazacak yer az.'],['Bıyığımla ansınlar, en çok ona emek verdim.',2,'bey','Bunu geri vermiyorum ama!']]}]},
yenilgi:{ad:'Geri Geri Kahramanlık',fon:'s_yanik_mabet',her:'at',don:'Cenk kaybettin',
 acilis:['usta','Hoş geldiniz! Oyunumuzun adı: “Geri Geri Kahramanlık.” Gülmek serbest, isim vermek yasak.','memnun'],
 A:[['gir','her',.7],['her','Ben önden geldim. Beyimiz arkada, geri geri geliyor.','supheli'],['gir','bey',.34],
  ['bey','Kaçmıyorum! Düşmana sırtımı gösteriyorum ki yüzümü tanımasın.','supheli'],['gul',2],
  ['gir','suf',.95],['suf','Şşşt! Şimdi öleceksin!','supheli'],['bey','Ozan, daha yeni geldim!','kizgin'],['gul',2],['cik','suf'],
  ['gir','dus',.88],['dus','Dur! Nereye? Daha savaş başlamadı!','kizgin'],
  ['bey','Biliyorum! Erken çıkayım dedim, sonra yol kalabalık oluyor.','memnun'],['gul',3],['kovala'],
  ['dus','Kaftanını düşürdün!','supheli'],['bey','Sende kalsın! Sana daha çok yakıştı!','memnun'],['gul',2],
  ['usta','Ve beyimiz eve sağ döndü. Gülün, ama şunu unutmayın: Dönen, bir daha gelir.','sakin']],
 fark:'Şişt! Yavaş gülün… Şu arkada duran, o. Ta kendisi. Bizi de duydu.',
 S:[{k:'dus',s:'Asıl bey gelmiş! Halkın önünde söyle: Neden kaçtın?',c:[['Adamlarım ölmesin diye. Olsa yine kaçarım.',3,'dus','Bu cevabı ezberlememiştik. Ben ne diyeceğim şimdi?'],['Kaçmadım!',1,'her','Ben de at değilim zaten.'],['Kaçmadım, dünya yuvarlak. Arkandan dolaşıyordum.',3,'dus','Ben de üç gündür arkama bakıyorum!']]},
  {k:'her',s:'Peki ben yorulunca kimi sırtına aldın? Anlat, utanma.',c:[['Seni aldım ya! Belim hâlâ ağrıyor.',3,'her','Hayatımın en güzel yolculuğuydu.'],['Yalan söylüyor bu at!',1,'her','Atlar yalan söylemez. Biniciler söyler.'],['Kimseyi. Onu da unutmuyorum.',2,'her','Tamam, bu sefer kişnemiyorum.']]},
  {k:'usta',s:'Son bir soru, efendim. O meydana bir daha döner misin?',c:[['Dönerim. Bu sefer ön ön giderim.',3,'usta','Yazın bunu! İkinci oyunun adı belli oldu!'],['Asla!',1,'usta','O zaman bu oyunu uzun süre oynarız.'],['Kaftanımı almaya dönerim.',2,'dus','Yıkattım bile, gel al.']]}]},
dugun:{ad:'Herkes Evlendi, Damat Şaşırdı',fon:'avlu',her:'gelin',don:'Evlendin',
 acilis:['usta','Hoş geldiniz! Oyunumuzun adı: “Herkes Evlendi, Damat Şaşırdı.” Çeyiz toplamıyoruz, ama getiren getirsin.','memnun'],
 A:[['gir','bey',.3],['bey','Bugün evleniyorum! Kiminle olduğunu söylemediler, sürprizmiş.','memnun'],
  ['gir','her',.6],['her','Benim. Sesim kalın çıkıyor, düğünde üşüttüm.','supheli'],['gul',3],
  ['gir','dus',.86],['dus','Ben de kaynananım! Geçen oyunda düşmandım, sakalı kesmeye vakit olmadı.','kizgin'],['gul',3],
  ['bey','Ömer, kaynana sen misin? Ben kılıcımı neden evde bıraktım?','supheli'],
  ['her','Düğün hediyesi isterim! Bir ev, bir bahçe, bir de sakız!','kizgin'],['bey','Sakız mı? Çok istedin!','kizgin'],['gul',2],
  ['gir','suf',.95],['suf','Şşşt! Alperen, “Evet” de! De ki bitsin, karnım acıktı!','supheli'],['bey','Evet!','memnun'],['gul',3],['cik','suf'],
  ['usta','Nikâh kıyıldı! Damat önce “evet” dedi, sonra soruyu sordu.','memnun']],
 fark:'Durun hele! Şu arkadaki… Asıl damat gelmiş! Hâlâ şaşkın, belli!',
 S:[{k:'dus',s:'Demek asıl damat sensin! Kızıma iyi bakıyor musun?',c:[['O bana bakıyor. Ben yalnız çorbayı övüyorum.',3,'dus','Akıllı çocuk. Beğendim, ama belli etmem.'],['Sen karışma!',1,'dus','Karışmam. Yanınıza taşınırım.'],['Her gün bakıyorum. Bıkmadım.',2,'her','Ay! Duvağım nerede, ağlayacağım!']]},
  {k:'her',s:'Beni ilk gördüğünde ne düşündün? Doğru söyle.',c:[['Düşünemedim. Hâlâ da düşünemiyorum.',3,'her','İşte bunu dedi! Evet dediğim gün buydu!'],['Evde yemek var mı diye düşündüm.',2,'her','Vardı. Sen de yedin. Hepsini.'],['Çeyizi düşündüm.',1,'dus','Bana bakma, ben söylemiştim.']]},
  {k:'usta',s:'Son söz senin, damat bey. Şu halka bir öğüt ver.',c:[['Haklıyken sus. Haksızken zaten susarsın.',3,'usta','Evliler yazsın, bekârlar ezberlesin!'],['Evlenmeyin!',1,'her','Bu gece ahırda yatarsın.'],['İki kaşık alın, biri hep kayboluyor.',2,'bey','Bizde ikisi de kayboldu.']]}]},
genel:{ad:'Bey Çarşıda',fon:'carsi',her:'at',don:'Yeni haber yok',
 acilis:['usta','Hoş geldiniz! Bu mevsim defterimize cenk de düğün de yazılmadı. Biz de beyimizin boş gününü oynuyoruz: “Bey Çarşıda.”','memnun'],
 A:[['gir','bey',.3],['gir','her',.62],['bey','Bugün hiçbir işim yok! Nereden başlasam?','memnun'],
  ['her','Suyumdan başla. Üç gündür susuzum.','supheli'],['gul',2],
  ['gir','dus',.84],['dus','Karpuz! Taze karpuz! Beye iki kat fiyat!','memnun'],['bey','Neden iki kat?','supheli'],
  ['dus','Biri karpuzun, öteki seni görmenin parası.','memnun'],['gul',3],
  ['gir','suf',.95],['suf','Şşşt! Burada savaş var, çek kılıcını!','supheli'],['bey','Ozan, karpuza mı?','kizgin'],['gul',2],['cik','suf'],
  ['bey','Ver bir tane. Atım seçsin.','sakin'],['her','Ben içini bilirim. Şu üçüncüsü… Yok, o da kabak.','supheli'],['gul',2],
  ['usta','Ve beyimiz akşama kadar karpuz taşıdı. Savaşsız gün de bir gündür.','memnun']],
 fark:'Durun, durun! Şu arkada, elinde karpuzla duran… Aslı burada!',
 S:[{k:'dus',s:'Asıl bey geldi! Söyle bakalım, karpuz iyi miydi?',c:[['Kabaktı, ama belli etmedim.',3,'dus','Ben de parayı alırken belli etmedim.'],['Hesabını sorarım!',1,'her','Karpuz için asker mi çağıracak?'],['Atım yedi, ona sor.',2,'her','İyiydi. Kabuğu biraz sertti.']]},
  {k:'her',s:'Boş gününde ne yaparsın? Doğru söyle.',c:[['Seninle gezerim. Konuşmayan bir tek sen varsın.',3,'her','Bundan sonra da konuşmam. Söz.'],['Benim boş günüm yoktur!',1,'usta','Öyleyse şu an ne yapıyorsun, efendim?'],['Uyurum. Uyanınca bir daha uyurum.',2,'her','Sonunda ortak bir yanımız çıktı.']]},
  {k:'usta',s:'Son söz senin, efendim. Gelecek panayırda neyi oynayalım?',c:[['Barışı oynayın. Daha zor bir oyun.',3,'usta','Zor, ama ucuz. Kılıç da istemez.'],['Beni kahraman yapın!',1,'dus','O zaman iki kat para isteriz.'],['Karpuzcuyu oynayın, hak etti.',2,'dus','Sonunda başrol!']]}]}
};
/* oyundaki gerçek sayılar ve kadın karakter: metin burada uyarlanır. v={k:kadın mı,n:bizim kişi,m:onların kişi} */
function uyarla(v){var t=JSON.stringify([OYUN,LAF,LAF2]),D=[],sy=function(n){return Number(n).toLocaleString('tr-TR')};
 if(v.m>=2){D.push(['Yüz Kişiye Karşı',sy(v.m)+' Kişiye Karşı'],['Yüz seksen kişiyiz! Yüz yetmiş dokuzu dışarıda',sy(v.m)+' kişiyiz! '+sy(v.m-1)+' kişi dışarıda']);D.push(['Biz de yüz yirmi kişiyiz! Hepsi kaftanın içinde.',v.n>1?'Biz de '+sy(v.n)+' kişiyiz! Hepsi kaftanın içinde.':'Ben tek başımayım! Kaftan bile geniş duruyor.'])}
 if(v.k)D.push(['Karşı Bir Bıyık','Karşı Bir Taç'],['Bıyığı küçükmüş','Tacı küçükmüş'],['Bıyığımla ansınlar, en çok ona emek verdim.','Tacımla ansınlar, boynum çok ağrıdı.'],['Bıyığım o kadar büyük değil!','Tacım o kadar büyük değil!'],['Damat Şaşırdı','Gelin Şaşırdı'],
  ['Benim. Sesim kalın çıkıyor, düğünde üşüttüm.','Benim. Bıyığım takma, sevgim gerçek.'],['Ben de kaynananım!','Ben de kaynananım!'],['Asıl damat gelmiş','Asıl gelin gelmiş'],['asıl damat sensin! Kızıma','asıl gelin sensin! Oğluma'],['Duvağım nerede','Mendilim nerede'],['damat bey','gelin hanım'],['Damat önce','Gelin önce'],['Akıllı çocuk.','Akıllı kız.'],['Çeyizi düşündüm.','Hediyeleri düşündüm.'],['Bey Çarşıda','Hanım Çarşıda'],['beyimizin','hanımımızın'],['beyimiz','hanımımız'],['Beyimiz','Hanımımız'],['Beye iki','Hanıma iki'],['asıl bey','asıl hanım'],['Asıl bey','Asıl hanım'],['Gelini daha çok','Damadı daha çok']);
 D.forEach(function(x){t=t.split(x[0]).join(x[1])});t=JSON.parse(t);OYUN=t[0];LAF=t[1];LAF2=t[2]}
var LAF=[['Bıyığım o kadar büyük değil!','bey','Haklısın efendim, bunu küçülttük. Aslı kapıdan sığmadı.'],['Bunu kim yazdı?','usta','Şehir yazdı, efendim. Biz yalnız ezberledik.'],['Atı daha çok konuşturun!','her','Sonunda sanattan anlayan biri!']];
var LAF2=['Gelini daha çok konuşturun!','her','Sonunda sanattan anlayan biri!'];

var SUF=['Şşşt! “Gemiler yakıldı” de!','Şşşt! “Anne, ben geldim” de!','Şşşt! Ben de unuttum, kendin bul!'];
