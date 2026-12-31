# Kadına özel sohbetler: yazım kılavuzu

Ömer (31 Aralık): "Kadınların sohbetlerinin hepsinin flörtöz ve kendine has dertleri, neşeleri, günlük hayatları olmalı; hem mektuplarda hem normal sohbetlerde."
Mektuplar (dk dosyaları) zaten kadına özeldir. Eksik olan **yüz yüze sohbettir**: burada her kadının kendi sahneleri yazılır.

Her kadın bir dosyadır: `kaynak/sohbet/metin/<ad>.txt`. Kadınlar TEK TEK yazılır: birini oku, düşün, yaz, denetle, sonra ötekine geç. Betikle, kalıpla, toplu üretimle metin çıkarılmaz.

## Önce oku
`node kaynak/sohbet/oku.js <ad>` o kadının hikâyesini, ateşini, sesini ve hitabını (sen/siz) döker. Sahneler o kadının ağzındandır: işi, evi, yanındaki insanlar, takıntısı, konuşma biçimi oradan gelir. Örnek: `kaynak/sohbet/metin/konya_s.txt`.

## Biçim
```
# kimlik | en az gönül | başlık | etiketler
~ anlatım (oyuncuya "sen" der, geçmiş zaman)
> onun sözü (parantez içinde hareketi olabilir)
- oyuncunun sözü | puan | onun karşılığı
```
Bir sahne 3 ya da 4 bölümdür. Bölüm = varsa bir `~`, bir ya da iki `>`, ardından üç `-`. Yeni `>`/`~` yeni bölümü başlatır. Bölümler art arda oynar, oyuncu ne seçerse seçsin aynı sıradaki bölüm gelir: sonraki bölüm hangi cevap verilmiş olursa olsun anlamlı olmalı.
Kullanılabilir yerler: `{ben}` oyuncunun adı, `{ad}` kadının adı, `{sehir}` bulunduğu şehir (yalın hâlde kullan). Kadının adı kişiden kişiye değişebilir, metne yazma, `{ad}` kullan.

### Evlenilebilen kadın (_l, _s): dört sahne, kimlikleri hep şunlar
- `gun`: gündelik hayatı. O gün elinde hangi iş var, neyi nasıl yapıyor; oyuncu işin içine çekilir.
- `nese`: onu ne güldürür, neyle övünür, hangi yaramazlığı vardır.
- `dert`: mektuptaki büyük hikâyeden AYRI, küçük ve gerçek bir derdi. Hikâyenin sırrını, sonunu, dönüm noktasını söyleme; çünkü oyuncu mektupların neresinde olduğunu bilmiyoruz. Hikâyenin insanlarını ve yerini kullanabilirsin, olaylarını kullanma.
- `flort` (etiketi `f b`): açık flört. Kendi huyunca kur yapar: kimi takılarak, kimi susarak, kimi işini bahane ederek.
Sırası ve gönül eşiği sana kalmış: eşikler 0, 12, 28, 45 (her biri bir sahneye). Kapalı kadın derdini en son açar, geveze ilk gün anlatır; flört 0 eşiğine konmaz.
**Dört sahnenin hepsinde flört kıvılcımı vardır**: en az bir bölümde kadın ona bakar, takılır, yakalanır, bir şeyi yarım bırakır; en az bir cevap kur yapar.

### Lordun hanımı (_h): dört sahne, ayrıca bir mektup
- `sofra1`, `sofra2` (etiket `sofra`, eşik 0 ve 20): lordun sofrası, göz önü, kocası odada. 2–3 bölüm. Gündelik hayatı ve neşesi. Flört yalnız çift anlamlı söz ve bakıştır.
- `gizli1`, `gizli2` (etiket `gizli`, eşik 60 ve 72): gizli buluşma. 3 bölüm. Yerini oyuncu seçer (bahçe, han odası, kervansaray, samanlık, kulübe): **yeri tarif etme**, mum, ay, pelerin, üşümüş el gibi her yere uyan şey kullan. Burada açıkça flörtözdür; derdini de burada söyler.
- Mektup: `kaynak/sohbet/mektup/<ad>.txt`. Hikâyenin ortasına giren, DERTSİZ, neşeli, gündelik ve ince ince flörtöz bir mektup. İlk satır `sonra 2` (hangi bölümden sonra gireceği: hikâyenin #2'si gibi, son mektuptan önce, konuyu bölmeyen yere), sonra:
```
sonra 2
> üç ya da dört kısa paragraf
- cevap|puan|bir sonraki mektubun başında yazacağı karşılık|bayrak
```
  Bayraklar: flört cevabı `f+`, ilgi `c+`, mesafe `u+`. Karşılık bir sonraki mektubun ilk paragrafı olur.
- Kocanın adı yazılmaz (lord değişir). Yaş yazılmaz. Kocasına uydurma suç, rezalet, dayak yazılmaz. Puan zor kazanılır (-4…4).
- Lordun hanımı oyuncuya "siz" der (yalnız `azak_h` "sen" der). Gizli buluşmada da "siz" sürer; siz'li flört daha güzeldir.

## Puan ve ağırlık
-4 ile 5 arası; 5 nadirdir (kadın başına en çok üç). Her sahnede en az bir cevap 0 ya da eksidir; iyi niyetli bir cevap ıska geçebilir. Kötü cevap kaba ve belli olmasın. Kadın her söze bayılmaz: kendi huyunca soğur, lafı değiştirir, takılır.

## Ses
- Her kadın ayrı konuşur. Adını kapatsan kim olduğu anlaşılmalı. Bilge sözler, özdeyişle biten paragraflar, "sustu, sonra" kalıbı, "bunu bana ilk söyleyen sensin" kalıbı, "kimse sormamıştı" kalıbı KULLANILMAZ (oyunda çok var).
- Somut ol: yemeğin adı, aletin adı, komşunun huyu. Genel güzel laf yazma. Mizah olsun, insan gibi dağınık olsun.
- Flört sıcak, takılgan, bakışlı, elli, nefesli olabilir; açık saçık olmaz, cinsel eylem yazılmaz. Kadınların hepsi yetişkindir, çocuksu yazma.
- Oyuncunun sözü en çok 66 harf, onun karşılığı en çok 170, onun sözü (`>`) en çok 260, anlatım en çok 150 harf. Bir bölümün `~` ve `>` toplamı en çok 380.
- Kısa ve doğal Türkçe. Kesme işareti ’ , tırnak “ ”. Uzun çizgi (—) kullanma. Düz ' ve " kullanma. Dönem 1550'ler: patates, domates, mısır, çay, saat dakikası, tren yok; kahve yalnız Osmanlı şehirlerinde. Kilo, maç, stres, randevu gibi yeni sözler de yok.
- Gerçek hükümdarın adı geçmez, "padişahın kızı" denmez. Din ve millet aşağılanmaz.
- Hitap tutarlı: `oku.js` "HİTAP: siz" diyorsa kadın da oyuncu da baştan sona siz'le konuşur (anlatım yine "sen" der). Değilse ikisi de sen.
- Mektuplarındaki ve ateşindeki cümleleri tekrar etme. Öteki kadınlarda olan şakayı kullanma.

## Denetle
`node kaynak/sohbet/denet.js <ad> <ad>…` hatasız bitmeli. Sonra bir kez de okur gözüyle oku: üç cevabın üçü de gerçekten başka mı, karşılık o cevaba mı verilmiş, sahne bir yere varıyor mu?
