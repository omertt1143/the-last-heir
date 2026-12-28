# The Last Heir — Claude için proje notları

Telefon için tek dosyalık, Bannerlord esinli, açık uçlu metin RPG'si (dönem: 1550'ler).
Oyun `index.html` + `js/oyun_NN*.js` parçalarından oluşur.

## Çalışma usulü

**Özellik ekleme durdu. Bundan sonra yalnızca hata düzeltme.**
Yeni bir şey istenirse önce "bu yeni özellik, hata değil" diye uyar, sonra bekle.
Tek istisna `LISTE.md`'dir (Ömer, 26 Aralık: "Sırayla başla"). Yapılış sırası: 2.1 · 1 · 2 · 7 · 3 · 5 · 4 · 6 (dedikodu öne alındı, 3.3 ve 4.12 ona dayanır). Bitenin başına ✅ konur.

## İki sohbet aynı anda çalışıyor (Ömer aracılık etmez, bunu Claude'lar kendisi halleder)

- İşe başlarken ve her push'tan hemen önce `git fetch`; `origin/main`'de yeni commit varsa önce birleştir, testleri yeniden çalıştır, sonra gönder. `--force` kullanma.
- `docs/sw.js` ve `www/sw.js` çakışırsa bir tarafı al, `python3 kaynak/yayin.py` sürümü yeniden yazar. `CLAUDE.md` çakışırsa iki tarafın notunu da tut.
- Ötekinin eklediğini geri alma ya da baştan yazma; önce `git log -5 origin/main` ile ne yaptığına bak.
- Son durum (25 Aralık 01:40): Ticaret, Pazar girişi, Mülkler, Evin, çanta, Görevler, terfi ve lord salonu nedenleri yayında (`a8cb98c`). Lordun **Hizmet** sayfası öteki sohbette, bu sohbet ona dokunmaz. 
- 4 çanta resmi yerleşti (25 Aralık): `kart/usta/mal_{yiyecek,ham,hediye,hayvan}.webp`. Ömer'in gönderdiği 11 yedek 4×4 resim (at, çiftlik hayvanı, silah, okçuluk, eşya, yiyecek, takı) `kaynak/gorsel/yedek/` içindedir, oyunda kullanılmıyor.

## Mod seçimi (Ömer, 25 Aralık)
- Oyun açılınca önce Hikâye / Online seçilir (`oyun_35_giris.js` `mod()`, `modSec`). Online ayrı sitedir (`omertt1143/Heir-oda-`, kaynağı `the-last-heir-online`); oradaki "Hikâye modu" düğmesi `#hikaye` ile döner ve seçim ekranını atlar.
- İki oyun aynı adrestedir ama kayıtları karışmaz: çevrimiçi oyun bütün depo adlarına `tlo:` ön eki koyar.

- Açılış perdesi `#perde` (`index.html`, `docs/` ve `www/` kopyalarıyla): parçalar inerken eski menü çizilir, perde onu örter ve hepsi yüklenince kalkar. Kaldırma.

## Komutlar

```bash
python3 kaynak/yayin.py     # js/ → docs/ + www/, önbellek sürümü, testler için /home/claude/tg.html
ln -sfn "$PWD/kaynak/test" /home/claude/test; mkdir -p /tmp/sim196    # testler bu yolları bekler (bir kez)
```

## Her değişiklikten sonra çalıştırılacak testler

| Test | Beklenen |
|---|---|
| `node --check` (değişen parçalar) | hatasız |
| `python3 kaynak/test/bekci.py /home/claude/tg.html 414 794` ve `414 736` | 81 ekran · 0 hata |
| `python3 kaynak/test/eski_kayit.py` | 0 sorunlu |
| `node kaynak/test/sim196.js <0-9> 30` | `nan {}`, `hata {}`, `cerr {}` |

Kayıt sınamaları: `kaynak/test/kayit_sil.py` (silinen karakter yedekten dönmez), `kaynak/test/kayit_yuva.py` (yeni hayatta eski oyun 1–5 arası bir yuvaya yedeklenir).
Yuvalar 1–5'tir, 0 yoktur. Mal adını küçültürken `toLocaleLowerCase('tr')` kullan. Hikâyede `['… (60 akçe)','düğüm','60']` yalnız paran yetiyor mu diye bakar; parayı düğümün `{para:-60}` etkisi keser.
25 Aralık kod okumasının sınaması: `kaynak/test/hata25.py` (`TEMİZ` bitmeli). Dönem paketi `NAM` ve `CITY_EK`'i baştan yazar; bunlara getter kuran kod `DONEM.turet`'e de eklenir. Aynı gün aynı pazarda alınan mal kârla satılamaz (`S.al55`, `oyun_55`).
Köken ailesi (`oyun_06` `soyGun`) baştan işler ve `gunIsle`'ye bağlıdır (Ömer, 25 Aralık); `yasGun`'a bağlama. Esirlerdeki eski "Zindana at" düğmesi kaldırıldı; zindana bağışlama artık `oyun_88`'dedir (Ömer istedi).
26 Aralık kalan işler: `kaynak/test/kalan1.py`. Ordudan asker ölünce `askerKayip(n)` (ya da doğrudan eksiltiyorsan yanında `vasKayip(önceki, kayıp)`) çağrılır ki vassal kendi payını kaybetsin; garnizona ya da başkasına verilen asker `askerKayip(n,1)`'dir.
- Kalan işler, bölüm 2 ve 3 (26 Aralık): sınamalar `kaynak/test/kalan2.py` (adların ekleri, ödüller, kale bırakma uyarısı) ve `kaynak/test/kalan3.py`. Kuşatmada günün kalan atışı `S.kusatma.bm41` içinde durur, kapatıp açınca yenilenmez. Aynı rütbenin namı bir kez verilir (`S.vs227.enr`). Soy devralınınca eş olan yoldaş kadrodan çıkar. Hancının çocuğunun hikâyesi sürerken başkasıyla evlenilirse hikâye kapanır. Denizde gemisi kalmayan haritaya dönmez, kıyıya çıkar. Android geri tuşu önce açık pencerenin Kapat ya da Geri düğmesine basar.
- Ömer'in kararları (26 Aralık, sınama `kaynak/test/kalan4.py`): lord ilişkisi −100 ile 100 arasındadır, eksiye düşebilir (yeni kodda da taban −100 yazılır; aylık kendiliğinden soğuma 0'da durur). Kervan baskınında reise düelloda yenilen görevi ve ödülü kaybeder. Miras geçince eski hükümdarın öteki çocukları `S.kardes` listesine geçer, `S.cocuklar` yalnız yeni oyuncunun çocuklarıdır; çocuk yoksa 16 yaşını geçmiş kardeş mirasçı olabilir.
- `kaynak/test/kalan5.py`: harita, ekran kartı belleği silinince (`webglcontextrestored`) baştan kurulur (oyun_29 `yenidenKur`; `sehirler` gibi `kur()` dışındaki kayıtlar eski haritanın parçasını tutmamalı). Miras öteki cinsten çocuğa geçince `S.yz` yenilenir. Nam azalmadığı için hiçbir düğmeye "nam −" yazılmaz.
Node'da WebGL olmadığı için sim196 `cerr` içinde yalnız `gl29` satırları çıkabilir; başka satır hatadır.

## Mimari

- Parçalar sıralıdır (`index.html`'deki etiket sırası); birbirinin işlevlerini kullanır, sırayı değiştirme.
- **Sonraki modüller öncekileri bilerek ezer** (monkey-patch). Bu mimarinin kendisidir, hata değil.
- Kayıt defterleri: `SEHIR_EK` (şehir düğmeleri), `PANEL_YAP` / `PANEL_EK` / `PANEL_ON` (mekân içerikleri).
- **Motor / dönem ayrımı:** çekirdek sistemler (savaş, kuşatma, şehir, düello) dönem içeriğinden ayrıdır;
  dönem verisi `window.DONEM` paketlerinde (`d1550`). Yeni dönem eklenebilsin diye bu ayrım bozulmamalı.
- Kayıt göçü `gocEt23()` (eksik alanlara varsayılan) ve `yukle()` içinde yapılır.

## Değişmez kurallar

- Oyuncu kendi çıkmadıkça hiçbir olay onu başka yere götürmez.
- Tek ekran: hiçbir yerde kaydırma da ikinci sayfa (`‹ 1/3 ›`) da yok. Sığmayan pencereyi `tekYap()` (`oyun_20`) sığdırır:
  resim kalkar → seçili öğeye odaklanır → sıkışır → bölümlere ayrılır → biraz küçülür.
- Sekme çubuğu yok: 2 bölüm → içerik + düğme, 3 ve fazlası → düğmeli menü; içeride yalnız `‹ Geri` (`sekmeBar()`, `oyun_20`).
- Aynı anda tek pencere açık olur.
- Üst çubukta sadece akçe, nam, ordu, erzak.
- 736 px'te bile taşma olmaz (bekçi 736 ve 794'te sınanır).
- Eski kayıtlar her zaman açılır.
- Hile menüsü ve hazır kayıtlar yok; geri eklenmez.
- Zar yok: sonucu beceri belirler.
- Düşman, ekranda yazan sayıda gelir. Zorluk savaşta sayıyı değil düşmanın gücünü değiştirir (`S.savas.zg`).
- Nam azalmaz; kötü işler korku, lord ilişkisi ve halkın gönlü üzerinden karşılık bulur.
- Oyun tamamen çevrimdışı çalışır: harici yazı tipi, CDN veya ağ isteği yok.
- Öğretici yalnızca yeni oyunda çıkar ve sürdüğü sürece oyun kolaydır.
- Gönül, buluşma ve evlilik işleri 18 yaşından sonra açılır (`resit()`, `oyun_03`): oyuncu, adaylar ve evlendirilen çocuklar için. Kaldırılmaz.

## Tuzaklar

- Node testleri (`sim196`, `dgn`, `d34`…) `setTimeout`'u boşa alır. Düello fazlarını zamanlayıcı ilerlettiği için
  bu testlerde düello ilerlemez ve `takil: duello` görünür — **bot kısıtı, oyun hatası değil.**
  Düelloyu gerçekten sınamak için Playwright ile gerçek tarayıcıda oyna.
- Artifact 512/512 dosya ile dolu. Yeni görsel eklenemez; mevcut atlaslara (`kart/`, `savas/`, `alanlar.webp`) girer.
- Yayın sırası: `git fetch` → değişiklik → `yayin.py` → testler → commit + push (GitHub Pages kendiliğinden yayınlar).

- Düzenli ifadede emojiyi isteğe bağlı yapmak için `(?:🥊)?` yaz; `🥊?` emojiyi zorunlu yapar (u bayrağı yok).
- `yumruk2`, `pehlivan`, `kabadayi`, `bicakci` düello resimleri silahlıdır; eli boş olan yalnız `yumruk`. Yumruk dövüşünün düğmeleri `ik/dugme_y.webp`.
- Yol görevindeki arena galibiyeti `duelloBitir`'den sayılır, `arenaLog` yazısından değil.

- Aile ve karakter kurma ekranlarının resimleri `oyun_54_gorsel.js` (yalnız görünüm, çizimden sonra giydirir): düğme arkası `kap()`, üst bölüm arkası `zemin()`, boş kalan yere `bant()`. Yeni aile düğmesi eklenince resmi `R` tablosuna yazılır.

## Hız kuralları

- Karakterin yüzü/bedeni `oyun_33_yuz.js`: seçimler `S.yz`, parçalar `kart/yz/*.webp` atlaslarında, yerleri aynı dosyadaki `HARITA`'da (taban 493×1219).
  Yaratma ekranı, envanter mankeni ve `oyuncuPortre` aynı çizimi kullanır. Eski `S.kk` kayıtları `goc()` ile çevrilir. Saç/sakal gridir, renk çizimde verilir.
- Kişilerin yüz çeşitliliği ve asker resimleri `oyun_34_yuzler.js`: yüz, kişinin adından seçilir ve değişmez; portreler `por/x_*.jpg`, askerler `kart/asker/ask.webp` (16×4).
- Pazar `oyun_51_pazar.js`: resimli giriş (`[data-pz51]` bölümler), mallar, al/sat; 21 ek mal (`Y`, `IK`, `URET`), üretim dengesi (`uretimKur`), sofra çeşidi → moral sınırı (`moralTavani`). Dönem paketi MALLAR'ı baştan doldurur, `malEkle()` yeniden ekler. Öğretici parmağı bu düğmeleri `oyun_23` `pazarAl/pazarSat`'ta arar.
  Aynı dosya çevrimiçi oyunda da vardır; değişiklik ikisine de yapılır. Yeni js parçası `index.html`, `docs/` ve `www/` içindeki `index.html` + `sw.js` listelerine elle eklenir.
- Aile ekranı `oyun_52_aile.js` (`window.__a52`): eşler, evliliğin katkısı, eş görevleri, çocuklar, harem dairesi, bekâr için şartlar. Eski `haremEkran` (oyun_14) yalnız mektup/ev ve hata yedeği içindir.
  En çok 4 eş (`EN_COK`). Her eşin tek gönlü vardır: `k.gonul` ile `ask9.hr[].gonul` `esit()` ile eşlenir. Görevler `S.evl.is[id]`, şans `40 + gönül/2`. Başka eş adına eski eylem `yerine(id, …)` ile çalışır.
  Evlilik ve gönül işleri yalnız 18+: oyuncu 18 yaşında başlar, adaylar ve evlendirilen çocuklar en az 18'dir; bu sınır düşürülmez.
- Hane olayları `oyun_53_hane.js` (`window.__h53`): eşi orduya alma (yoldaş yeri tutar, `y.es`), çocuğu sancağa (`mulk[c].vali`, `cocuk`) ya da göreve (`c.gor`) gönderme, çocuk bağlılığı (`c.bag`), ev içi hikâyeler (`L` listesi).
  Hikâyeler `oyun_15`'in portreli sahnesinde açılır, sırası `S.hane`'dedir (`bek` bekleyen, `kuy` zincirin devamı). Zar yoktur: sonuç beceriye, eğitime, bağlılığa bakar. Yeni hikâye `L.push({id,ara,sart,ctx,kur,sec})` ile eklenir; `p.duz` yerel ağız süslemesini kapatır.
- Kadınlarla sohbet ve mektup `oyun_54_flort.js` (`window.__fl54`, durum `S.yz54`): yüz yüze sahneler, ulak, evden yazma. Metinler `oyun_55_soz1…4.js`, `soz6.js` ve `soz7.js`'te (`r` etiketli yedek sahneler: aynı karakterden ilk kadına açılmaz, sonrakilere ve eşe kalır), biçimi `soz1`'in başında; yeni metin aynı biçimle eklenir, kod değişmez.
  **Görülen metin bir daha çıkmaz** (başka kadında bile): sahneler `S.yz54.gl`, tek cümleler `S.yz54.gd` ile işaretlenir; metin bitince tekrar edilmez, söz biter. Yeni metin eklerken aynı cümleyi iki yere yazma. Biten konuşmanın satırları silinir.
  Konuşma balonu yalnız yüz yüzedir. Mektup kâğıtta tek tek okunur (`t.mkt`), `onunMektubu`/`benimMektubum` onu `oyun_55_soz5.js`'teki parçalardan kurar; gidiş + 1 gün yazma + dönüş mesafeye göre gün alır (`yolaVer`).
  Ulak yolda, şehirde, kuşatmada gün geçince ve savaş bitince gelir (en sık 2 günde bir, aynı anda en çok 3 yazışma). O an cevaplanmayan mektup yalnız evdeki (evi yoksa kiralık) odadan cevaplanır.
  Yazışma geçmişi kayar: tek ekran kuralının tek istisnasıdır. Gönül günde en çok 16 artar. Metinler romantiktir, cinsel içerik yazılmaz. Eski sohbet ekranı "Armağan, evlilik ve öteki işler" düğmesiyle açılır.
  **Yazışmanın yaşı** (`asama()`, 0–3): `t.ms` mektup sayısı ile `t.ilk` ilk mektubun gününden çıkar (3 = en az 90 gün ve 12 mektup). Selam, "aramız" paragrafı, asıl söz ve kapanış ona göre `oyun_63_soz_mektup.js`'ten (`FL_ASM` kadın, `FL_BENM` oyuncu) seçilir; yeni tanışılana "canım", "özledim" yazılmaz. `{alinti}`/`{onun}` karşı tarafın gerçekten yazdığı eski cümledir (`t.sz`, `t.os`), her biri bir kez kullanılır.
  Yüz yüze sahne bitince sohbet `uzat()` ile sürer: önce `oyun_63_soz_ara.js`'teki tanışıklığa uyan ek bölümler (en çok iki), onlar bitince sıradaki sahne.
- Lord, hancı ve tüccarla uzun sohbet `oyun_63_sohbet.js` (`window.__sb63`, durum `S.sb63`), metinler `oyun_63_soz_sohbet.js`. Lordun dört hâlinden (sert, hesap, bilge, sen) her biri tek lorda verilir ve üç sahnesi ilişkiyle (0/15/35) açılır; öteki lordlar `genel` sahneleri paylaşır, onlar oyunda bir kez çıkar. Hancı ve tüccar hikâyesi ilk oturulan kişiye aittir. Aynı kişiyle 3 günde bir. Salondaki düğme `oyun_27_ek` `M.lord` listesindedir.
  Yeni lord sahnesi `genel`'e aynı biçimle eklenir. Sınama: `python3 kaynak/test/sohbet.py`.
- Beceriler `oyun_55_beceri.js`: 18 beceri, 6 özellik, odak ve yetenek ağacı. Karakter → Beceriler düğmesi açar; ekran kendi gölge kökündedir (oyun CSS'i ve `boya` karışmaz). Resimler `kart/beceri/`.
  Seçimler `S.bc54`'tedir; eski `S.perk171` ilk açılışta oraya taşınır. Ekranı kaplayan seçim kartı kaldırıldı, geri eklenmez; bildirim yalnız Karakter sekmesindeki ve düğmedeki altın sayıdır.
  Etki yazarken `__bcV(ad)` (yetenek 0–2 kez), `__bcP(beceri)` (25'lik kademe), `__bcM(ad)` (çarpan, `CARP`) kullanılır. Öteki dosyalardaki `window.__bc…` çağrıları bu ağaca bağlıdır. Etki sınaması: `python3 kaynak/test/beceri.py` (hiçbir satır `AYNI` olmamalı) ve `python3 kaynak/test/yetenek.py` (yalnız `Doğru haber` `AYNI` çıkar).
  Şehir savunması yetenekleri `__bcSavun()` ile `K.bc`'ye alır (oyun_50 → oyun_48; varsayılanı 1, kayda yazılmaz). Yeni savaş/kuşatma ekranı yazılınca ağaca ayrıca bağlanmalıdır.
- Haritadaki şehir menüsü (Pazar · Asker al · Şehre gir) `oyun_36_sehirmenu.js`; öğretici sürerken çıkmaz, buradan açılan yer kapanınca haritaya dönülür.
- Haritadaki haydutlar `oyun_29_harita`: çete yürüyen gruptur (`ceteKoy`, sayıya göre 3 boy), kamp çadırlıdır (`kampYap`), haydutlu yolda kurukafalı direk vardır (`pusuKoy`). Yalnız görünüm; kural `S.ceteler`/`YER`'dedir. Çevrimiçi oyunda da aynısı vardır.
- Yolda gece ve gündüz `oyun_37_gece.js` (kural: kamp / gece yürüyüşü / pusu, `S.aktif` üstünde); karartma ve ışıkları `oyun_29_harita` çizer (`geceCiz`). Öğreticide sorulmaz, kamp kurulur.
- Yol kesen haydut ekranı `oyun_38_haydut.js` (yalnız görünüm; seçenekleri eski `encHTML`'den okur). Reisin kılığı düellodakiyle aynıdır (`__dl30.kiyafet`).
- Yol üstü yerlerin sahneleri `oyun_39_yolsahne.js`: eski `yerHTML`/`molaHTML`/`encHTML` çıktısındaki yazı ve düğmeleri okuyup dizer. Yeni seçenek eski ekrana eklenince kendiliğinden görünür.
- Şehir içi sahneler `oyun_40_salon.js`: lordun salonu ve huzuru, handaki iş verenler, sarraf. `.diyalog` kutusunu oda sahnesine çevirir; düğmelerin `data-*` nitelikleri değişmez.
- Meydan savaşı canlıdır (`S.savas`): `oyun_41_savas_harita.js` (7 büyük harita, engel kareleri; resimler `kart/savas/hrt_*.webp`), `oyun_42_savas_cizici.js` (WebGL),
  `oyun_43_savas_akil.js` (düşman komutanı), `oyun_44_savas.js` (motor, ekran, oyuna bağlantı). Ödül ve sonuç yine `savasBitir`'den geçer; kayıp her dalga sonunda `kayipIsle()` ile işlenir ve kaydedilir.
  Sahaya sığan asker `SIGAR`'da (açık harita 500, dar geçit 150). Fazlası dalga olur ya da bir figür birkaç asker sayılır. Telefon yetişemezse `KADEME` artar, figür azalır.
  Denge `savasOku()`'da: birlik gücü (`ASKERLER.guc`), moral, taktik, erzak. Haydut ve 20 kişiden küçük düşman plansız saldırır, ordular komutanlıdır.
  Yedek kuvvet (taktik 50; ordunun dörtte biri, girince %35 güçlü) ve vassal desteği (100+ düşman) sağdaki sütundadır; düğme yalnız kullanılabilirken görünür.
  Eski emirli savaş (`oyun_05`…`oyun_26`) yalnız WebGL açılmazsa ve node testlerinde çalışır. Tarayıcıda sınamak için: `window.__canliSavas`.
- **Meydanda taktik ve medeniyet farkı** (Ömer, 27 Aralık; yeni özellik, "direkt oyuna ekle" dedi): taktik menüden seçilen bir güç DEĞİLDİR, sahada yapılan harekettir (Ömer: "seçenek değil"); taktik düğmesi ya da hazır bonus ekleme. Bedeller ve ödüller `oyun_44` `TK` tablosunda: arkadan vuruş, moral ve bozulma (`mor`, `bozul`), geri çekilenin peşine takılıp hattından kopan düşman (`u.dag`, turuncu nokta), ağaçlıkta saklanma (`u.giz`, `ormanKur`), duvarın ardındaki okçunun siperi (`u.sip`), yüksek yer, su. Emir askerin üstündedir (`u.mod`, `u.dv`), `İkiye böl` birliği iki ayrı kola ayırır (`u.kl`, `yar`), `Geri çek` = `geriCek`.
  Medeniyet tablosu `MED` (`oyun_43` başı): figür başına ordudaki gerçek türe göre (`turBilgi`, `birlikTip`); usta askerin fazlası `MED_USTA`. Düşmanınki `dusmanMed` ile adından, şehrinden bulunur ve `sv.dmed`'e yazılır. Kıyafetler atlastan boyanır (`birlikAtlasi`), yeni resim yoktur.
  Düşman komutanı zar atmaz, bir oyun seçer (`planSec`: hilal, yuklen, savun, sahte, pusu); dizilişte izci söyler. Tek formül her düşmana yetmemeli: denge değişince `python3 kaynak/test/taktik.py`.
  **Atlı ve yaya** (Ömer, 27 Aralık; tek başına akıncı yığmak her düşmanı yeniyordu): atlının gücü hızındadır. Çarptıktan sonra yayanın içine saplanırsa az vurur, çok yer (`TK.sap/sapy`); uzun mızrağa önden çarpan yaralanır (`miz`, `mMiz`, `sapm`); önden çarpma yandan ve arkadan çarpmadan zayıftır (`on`); çarpma korkusu üst üste binmez (`carpSars`).
  **Savaş kitapları** `KITAP_SAVAS` (`oyun_43`): okunan her savaş kitabı meydanda bir şeyi değiştirir (`bilir(...)`, `oyun_44`); yeni savaş kitabı eklenince satırı da eklenir.
  Kuşatma hücumunda savunanlar senin yığıldığın yere kayar (`savunanKay`, `dk`), sura dayanmışken geri çekilen birliğin peşinden kapı açılabilir (`h.tz`, `CK.kes`); aynısı `kusatma3b/js/hucum.js`'tedir, ikisi birlikte değişir. Savunmada düşman kolu şaşırtma yapar (`k.sas`), yan baskın ya da ağır kayıp kolu dağıtır (`kolBoz`, `oyun_48`).
- Kuşatma iki aşamalıdır, `S.kusatma.asama43`: `abluka` → `kamp`. Gün geçmiş ya da aleti olan eski kuşatmalar `kamp`tan açılır.
  Abluka ekranı `oyun_47_abluka.js` (`window.__ab43`); oradaki işlerin mini oyunları `oyun_46_isler.js` (`window.__gv42.ISLER`: her biri `kur/adim/ciz/bas/surukle/birak/uygula`).
  Her işin oynanışı ayrıdır, aynısını ikinci işte kullanma: kuyu gizlenme · sabotaj ateşli ok · sızma sur tırmanışı · rüşvet terazi · lağım kazı · yol pususu birlik yönetme · teslim konuşma · izci dürbün. Seçilen birliğin kalitesi (`Q`) işi kolaylaştırır.
  Kamp ve hücum sahası `oyun_45_kusatma.js` (WebGL, `window.__kf41f`); kural yine `kusEylem`/`kusGun`/`kusZafer`'dedir. Resimler `kart/kusatma/`, kale ölçüleri `oyun_22` içindeki `KAL`.
  Hücumda sahadaki figürler ordunun bir kısmıdır (`SAHA`); düşen ve içeri girenin yerine takviye gelir. Kapı/gedik açılınca birlikler `yolAcildi()` ile oraya akar; `b.yedek` geride kalır ve baskını karşılar.
  Eski kuşatma ekranı ve mini oyunları (ADIM 214/215/216/219B/236) silindi, geri eklenmez. `oyun_11` kuralları tutar; oradaki düz `kusatmaHTML` listesi yalnız test botu içindir. `oyun_22` ADIM 216 yalnız kalenin durumu ve ölçüleridir.
  Kuşatmadan açılan her savaş, nedenini yazan kartla başlar (`brif()`, `oyun_44`).
  Sur ya da kapı aşılınca şehir içi savaş canlı savaş ekranında açılır (`sv.ic41`; haritalar `ic_*`, `oyun_41_savas_harita` sonunda; zemin `kart/mekan/avlu_*.webp`). Sonuç `icSonuc()` ile kuşatmaya döner.
- **3 boyutlu kuşatma ve savunma** (Ömer, 27 Aralık) `oyun_99_kusatma3b.js` (`window.__k3b`) + `kusatma3b/` (ayrı sayfa, çerçevede; three.js `deniz/js`'ten). Kod kökteki `kusatma3b/`'de değişir, `yayin.py` kopyalar; resim ve sesler yalnız `docs/kusatma3b/r` ile `www/kusatma3b/r`'dedir, yeni dosya `sw.js` listelerine elle eklenir.
  Kural kopyası yoktur: sayfa her sayıyı `parent.__k3b`'den okur (`gercek.js`), sonucu yine oyun_11/45/46/48/50 yazar (hücum `__kf41f.bitir3`, savunma `U3A`). Kuşatmada bir kural değişirse iki ekranda da geçerlidir; hücumun sahadaki adımı `kusatma3b/js/hucum.js`'te ayrıca vardır, oyun_45 `hucumAdim` değişirse o da değişmeli.
  Abluka işlerinden pusu ve tahkim 3B oynanır, ötekiler `oyun_46`'nın 2B oyunlarıdır. Kale içi ve yardım ordusu savaşı oyunun kendi savaş ekranıdır (Ömer'in isteği), savunmada gece oyunları, huruç ve meydan savaşı `oyun_50` ekranında açılır. Meydanda top yoktur, içeri giren düşman 2,35 kat ile sınırlıdır.
  Eski 2B ekranlar yedektir (WebGL2 ya da importmap yoksa, dosya:// ile açılınca, sayfa yüklenemezse, Ayarlar › Görüntü › 3 boyutlu kuşatma kapalıysa); silinmez. Eski ekranın sınamaları `window.__k3yok=1` ile çalışır (`ortak70`). Sınama: `python3 kaynak/test/kusatma3b.py [en boy]`.
- Şehir savunması: kendi şehrin (`S.mulk[c].kusat`) ya da içine girdiğin dost şehir (`S.vs227.ks`, `ic`) kuşatılınca savunmayı oyuncu yönetir. `oyun_48_savunma_kural.js` kurallar (DOM yok, tohumlu, 1/30 sn adım, bütün komutlar `emir()`'den geçer; çevrimiçi maç için böyle, bozma),
  `oyun_49_savunma_olay.js` abluka oyunları, `oyun_50_savunma.js` ekran ve oyuna bağlantı (`window.__sv50`). Akış: 3 gece (tek olay → iki olay birden → sıra oyuncuda) → top savaşı ve hücum → surlar aşılırsa şehir içi savaş.
  Her gece `gunIsle()` ile bir gün geçer. Hâli `kusat.sv50` içinde kayıtlıdır; çıkıp girince kaldığı geceden sürer. Figür sayısı en çok ~100'e 300'dür, `K.per` bir figürün kaç asker olduğudur; ekranda hep gerçek sayı yazar.
  Son gün oyuncu şehirdeyse `krlKusatCoz` sonucu bu savaşa bırakır (`son50`); şehirde değilse, WebGL yoksa ya da node testinde eskisi gibi kendiliğinden sonuçlanır. Resimler `kart/kusatma/sv_*.webp`.
  Eski "surlara çık" ekranı (ADIM 219, `S.svn219`) silindi, geri eklenmez.
- Gizli işler (`oyun_56_gizli.js` çerçeve + `oyun_57` sokak · `oyun_58` çete · `oyun_59` efsane; `window.__gz52`): sekiz iş, her biri `OY[k]` içinde `kur/adim/ciz/bas/surukle/birak`, tuvalde çizilir. İş tablosu `IS` (rütbe `r`, taban para, aranma), enerji `ENRJ`, büyük işlerin bekleme günü `BEK`, aynı gün tekrar kazancı `pay()`.
  İşler sokak rütbesiyle, zorluk kazandıkça açılır; hâli `S.gz52` (`lv` yıldız, `bk` bekleme, `gs` günlük sayı). Oyunlar `o.k,L,t,W,H,para,taban,ust,tk,pr,yz,bitti` alanlarını ezmez.
  Sahte belge şehre göre değişir: çizgiler `AMB`, kâğıt `kart/cep/fr_<kültür>.webp` (yazısı resmin içinde), mühür `fr_m_*`. Çatı kaçışının manzarası `ct_gece_<kültür>.jpg`. Yeni kültür eklenirse üçü de gerekir.
  Taban paralar savaş ganimetine göre ayarlıdır (düşman başına 3 akçe; 100 kişilik ordu 300): kese 50 … saray 5000. Yükseltirken buna bak.
  Eli boş biten iş ödül vermez (`bos`). Kayıkta gün ağarır (`o.safak`): kürek çekmeyen yetişemez. Yüzükte yedi el ≈ 10 kat (`KATLA`), aynı gün üçüncü oyundan sonra bahis sınırlanır (`izin`).
  Gizlilik yetenekleri (`__bcM` kese/ev/barbut/ceza) sonuç ekranında `yet()` ile uygulanır.
  Eski yankesicilik, ev soyma, kaçakçılık, sahte evrak, barbut ve şantaj ekranları (ADIM 185–188) silindi, geri eklenmez.
- Harita dokunuşu (`oyun_29_harita.js` `dokun`): şehrin üstündeki kervan/ordu/çete dokunuşu çalmaz, şehir seçilir. Zaten gidilen yere dokunmak yolculuğu baştan başlatmaz. Sınama: `kaynak/test/harita_dokun.py`. Haritada "yola çık" düğmesi gizlidir; "şuraya git" diyen her yeni düğme `window.__git25(şehir)` çağırır, yalnız `S.hedef` yazmak yola çıkarmaz.
- Düelloda blok ve açığa vuruş zar değil zamanlamadır (`duelloGec`, `blokTutar`/`rakipBlok` süre oranıdır, çubuk kızarınca geç). iOS'ta `vh` büyük ölçülür; şehir ekranını `__sig62` gerçek boya sığdırır. Sınama: `kaynak/test/duello.py`.
- Okçuluk (`oyun_62_okculuk.js`, `window.__ok62`): karakterin yayı sırt yuvasındadır, oklar `S.oklar`. Yay çeşitleri ve denge `YAY` tablosunda (menzil, hasar, dolum); hangi krallıkta satıldığı `kul`. Pazarda "Yay, ok" düğmesi.
  Meydan savaşı (`oyun_44` `benOk/okuAt`), kuşatma hücumu (`oyun_45` `BN/okAtis`) ve şehir savunması (`oyun_48` `benok` emri, `K.okb`) aynı özeti (`savas()`) kullanır. "Ok at" açıkken nişanı oyuncu alır, kapalıyken karakter kendi atar (hasar ×0,7, daha seyrek).
- Küçük oyunlar (`oyun_61_minik.js`, `window.__mk61`): **tek tuşla biten, sonucu gizli zarla belirlenen olay bırakma; görünce kısa bir oyuna çevir** (kullanıcının isteği). `OYUN[olay id]` = `kur/adim/ciz/nasil`; sonuç `o.v.mk` ile `oyun_15`'teki olayın `sec()`'ine gider. İlk örnek bilek güreşi.
- Yolda gece `ARA` (3) günde bir gelir ve kamp/yürüyüş yalnız ilk kez sorulur; seçim `S.gece37`'dedir, haritadaki ☀️/🌙 düğmesi değiştirir (`oyun_37_gece.js`).
- Deniz (`oyun_60_deniz.js`, `window.__dnz`): liman şehirlerinin harita menüsündeki "Denize açıl" düğmesi `deniz/index.html`'i tam ekran çerçevede açar. Deniz haritası, filo, tersane ve deniz savaşı orada, kendi dosyalarındadır (`deniz/js/`: `deniz` harita kuralı, `harita` çizimi, `kural` savaş, `liman` tersane, `ekran` ekranlar, `gemi`/`sahne` three.js).
  Kod kökteki `deniz/` içinde değiştirilir, `yayin.py` kopyalar; resim ve sesler yalnız `docs/deniz` ile `www/deniz` içindedir. Yeni dosya `docs/sw.js` ve `www/sw.js` listelerine elle eklenir.
  Akçe, beceri, yetenek, savaş hâli ve kayıt `__dnz.api`'den geçer; hâl `S.dnz`'dedir (`l` filo, `h` harita, `yolda`). Denizdeki günler limana yanaşınca `varis()` içinde `gunIsle()` ile işler (haritada 2 gün = oyunda 1 gün). `yolda` iken kapanan oyun denizde açılır. Ganimet ve onarım ölçeği `OLCEK` (`ekran.js` başı).
  **Deniz haritası da ilk boyunun 7 katıdır** (Ömer, 25 Aralık; `harita.js` `OLC`: açılış 60, en uzak eski boy 8,6). Gemi uçmasın diye zaman beşte bir akar (`YAVAS`, `ekran.js`; düğme 1x/2x/4x), yolların gün sayısı aynıdır. Zemin `zeminKur` ile tampona çizilir.
  Kara ve su ayrı resimdir (`gemi/kara.webp`, `gemi/su.webp`), kıyı çizgisi `kiyi.js`, kural ızgarası (`SU64`) ve demir yerleri aynı çizgiden çıkar: hepsini `kaynak/gorsel/deniz_kiyi.py kaynak/gorsel/deniz_harita.webp` üretir, elle değiştirme.
  **Deniz savaşının görünüşü** (Ömer, 26 Aralık; hepsi yalnız görüntüdür, savaş kuralına dokunmaz): Gerstner dalgası (`sahne.js` `GER`, su yüksekliği `dalga()`), kaldırma kuvveti (`ekran.js` `yuzdur`, top tepmesi ve isabet `darbe`), kumaş (`gemi.js` `Bez`), PBR haritaları (`docs|www/deniz/gemi/*_n.webp` kabartma, `*_p.webp` yeşil pürüz ve mavi metal), hareket bulanıklığı ve parlama (`sahne.js` `bas`), gece ışıkları (`kandiller`, `isikEk`, `parla`).
  Su rengi bölgeye göredir (`sahne.js` `bolge`, `TON`): Karadeniz yeşil, Ege ve Adriyatik soluk turkuaz, Batı Akdeniz koyu, gerisi doğal; parlak mavi istenmiyor. Gece `deniz.js` `gece()`: üç oyun gününde bir; geceleyin girilen savaş gece geçer. Filo en çok 5 gemidir, tek bakış vardır (alçak kamera denendi, istenmedi).
  "Efekt kalitesi" ve "Animasyonlar" ayarı `__dnz.api.veri()` `fx`/`az` ile geçer; telefon yetişemezse önce çözünürlük, sonra gölge, en son bulanıklık ve parlama kapanır.
  Sınama: `python3 kaynak/test/deniz.py`.
- İsyan eden oğul `oyun_70_isyan.js` (`window.__is70`, durum `S.is70`): sahneler `__h53.ekle({id,sahne,sart,kur,sec})` ile oyun_53 düzenine eklenir. Oğlun kırgınlıkları `c.kn` (`KIN`), güzel hatıraları `c.iy` (`IYI`) ev hikâyelerindeki cevaplardan yazılır (`DEF`).
  Sancaktaki oğul 60 günden uzun uğranmazsa bağlılığı düşer. İsyanda şehir `S.mulk`'tan çıkar (`I.mulk`'ta saklanır), barışınca `geriAl()` ile döner. `c.asi` (1 | 'bey') ve `c.surg` (dönüş günü) çocuğun yeridir (`cYer`). Tahtı bırakmak `varisSec` ile oyuncuyu oğul yapar.
- Gönül defteri `oyun_71_gonul.js` (`window.__gd71`): küsme (`SINIR`, `TRIP`), dost ve düşman sayfası, savaş lafları (`LAF`). Yakınlık değişiminin nedenini `izle()` kendisi yazar; özel neden için `__gd71.yaz(anahtar, metin, değişim)`. Sohbet açan her yeni ekran önce `__gd71.kesti(anahtar)` sorar (true = küs, sohbet açılmaz).
- Kazanılan yoldaşlar `oyun_72_yoldas.js` (`y.ozel`): dört zincir, ücretsiz, sınıra sayılmaz, kendiliğinden ayrılmaz; yenilgide biri geride kalabilir (`y_geride`) ve ölebilir (`y_yas`). Elle seçilmiş yüz `p.res` ile verilir (`oyun_68`).
- Yabancı prenses `oyun_73_prenses.js` (`S.prn`): suçlu (`suc`) evlilikte belirlenir, tuzakta üç kişiye üç yer söylenir; oyuncuya kime ne dediği hatırlatılmaz, bilerek.
- Kadın oyuncunun sohbeti de `oyun_54`'tür: `oyun_74_soz_erkek.js` ortak metinleri süzer (`FL_ERK.sert`), kelimeleri çevirir (`cev`) ve erkek adaylara özel sahneleri tutar (`FL_SOZ_E`). Ortak dosyalara kadına özgü yeni kelime yazınca `sert` ya da `cev`'e de ekle.
- 70 ve sonrası sınamalar `kaynak/test/ortak70.py`'yi kullanır: `isyan.py`, `gonul.py`, `yoldaslar.py`, `prenses.py`, `kadin.py`, `siklik.py` (hikâyeler oyuncuyu ne sıklıkta bölüyor). Hepsi `TEMİZ` bitmeli.
- Krallığa özel savaş müziği `oyun_28` `KRL_SAVAS`: meydan savaşı ve kuşatmada, hizmet edilen lordun krallığına (yoksa doğulan krallığa) göre çalar; dosya `docs/` ve `www/` içinde `ses/muzik/savas_<krallık>.mp3`. Şimdilik yalnız Osmanlı var (Ömer'in müziği), ötekiler ortak havuzdan.
- Ses etkileri `oyun_27`'de çözülmüş WebAudio tamponundan çalar. `<audio>.cloneNode()` kullanma: iPhone'da kareyi 4 FPS'e düşürüyordu.
- Bir düğmede ekranı yalnız bir kez çiz. Yalnız düğme bulmak için gereken ara çizimde `window.__hafifCiz()` kullan (ekran ölçümü yapmaz).
- `duelloCevap` içindeki bütün `render()` çağrıları hamle sonunda tek çizime iner (`window.__bekCiz`).
- render sarmalarında ölçüm (`offsetHeight`, `getBoundingClientRect`, `scrollTop`) her çizimde pahalıdır; değişmediyse ölçme.
- Harita ekranı `oyun_29_*` (WebGL) parçalarındadır.
- Düello ekranı `oyun_31_duello.js` (WebGL): yalnız çizer, kural içermez. Düello sürerken `render()` sayfayı kurmaz, "değişti" işareti bırakır.
  Kıyafet (`kiyafet`), arka plan (`fonSec`) ve bekleyen manga (`mangaSec`) seçimi de oradadır. Eski SVG düello ekranı silindi; `duelloHTML` artık yalnız bu modülde tanımlı.
  Bağlam kaybolursa tuval yeniden kurulur; WebGL hiç açılmazsa resimsiz sade düello (`sadeHTML`) çalışır.
- Krallık görünümleri `js/oyun_32_krallik.js` (yalnız görünüm, kural içermez; en sonda yüklenir). Tek tema vardır: şehirde şehrin, yolda oyuncunun krallığı; Ayarlar'da tema seçici yoktur.
  Öteki modüllerdeki elle yazılmış eski kahve/kızıl/altın CSS renkleri aynı dosyadaki renk çevirici (`boya`) ile krallığın rengine döner; can/tehlike kırmızısına ve parşömene dokunmaz.
  Açılış ekranı, ayarlar, kayıtlar ve ☰ menüsü `js/oyun_35_giris.js`'tedir; renk ve süslemeyi oyun_32'nin `--k-*` değişkenlerinden alır, düğmelerin işi oyun_06/07'dedir (oradaki eski `ekranBaslangic`, `ayarlarHTML`, `kayitlarHTML` görünümü artık kullanılmaz).
  Düello (`oyun_31`) renklerini `window.__krallik.simdi()`'den alır.
- `kart/duel/*_2` (soldan) ve `*_3` (sağdan) 720×470'tir; öteki duruşlar 360×470. `_8` ve `_9` dövüşçüye benzemediği için kullanılmaz.
- Boydan giysiler `xc_eRC` / `xc_kRC` (`kiy7`–`kiy11`): `ELY`'de kol ağzı yeri vardır, eller oradan çıkar; `_o` parçası yakanın önüdür ve boynun üstüne çizilir.
  Şapkalar `shRC` (`bas3`), kadın saçları `h_kRC` (`sac3`); `_a` parçası başın arkasına çizilir. Yeni 4×4 resim paketini kesen betikler `kaynak/gorsel/` içindedir (çalışma klasörü `/tmp/up`).
- Sonradan gelen yüzler `oyun_34`'te yalnız `EK`/`EKR`/`EKK`/`HAY` listelerine eklenir; tanınan kişilerin yüzü `S.yuz35`'te kayıtlıdır, değişmez.

## Karşılaşmalar, küçük oyunlar, uzun hikâyeler (Ömer, 24 Aralık)
- **Haber önce gelir:** şehir ve yol olayları birden açılmaz; altta kart çıkar (`#dv67`, "Yanına git / Şimdi değil", yolda "Yaklaş / Yoluna devam et"). Yanına kendi gelenler `GELEN` listesindedir (`js/oyun_67_zincir.js`). Reddedilen karşılaşma 40 gün sonra yine çıkabilir, hikâye 3 gün sonra yeniden haber verir.
- **Derin resim** `js/oyun_99_derin_resim.js` (`window.__dr99`; Ömer, 28 Aralık): ekran ve düğmeler yerinde kalır, üstteki resim derin ve kaydırılan bir tablodur. Şimdilik yalnız lordun ekranı (kendi sarayın hariç). Tablolar `kart/tablo/` (kaynak ve yapılışı `kaynak/gorsel/tablo/yap.py`); çizdirirken tahtı boş, saraylıları uzak ve yüzsüz iste, hükümdar yıla göre değişir. Resimdeki işaretler ekrandaki düğmelere basar. Kesik figürleri resme oturtma ve bütün ekranı odaya çevirme denemeleri bırakıldı, geri getirme. Aynı dosyada: üst simgeler 44 piksel, `#dv67` daveti düğmelerin değil resmin üstüne gelir. Çizen `oyun_99_oda_cizer.js`. Sınama `kaynak/test/derin99.py [en boy]`.
- **Konuşma görünüşü** `js/oyun_68_tamekran.js`: mekân bütün ekranı kaplar (`.fon68`, `resim()` şehrin krallığına göre seçer; hikâye düğümü `fon:'arka/harabe.jpg'` verebilir), kişi çerçeveli küçük portredir (`.boy68`). **Portreyi tam ekrana büyütme**: 480×560'lık resimler pikselleşir (Ömer, 24 Aralık). Bir önceki söz ve oyuncunun cevabı soluk durur (`.gec68`). Mesaj balonu yapma. Mektup kâğıdı ayrıdır. Harita kipinde `#app` altındaki sahneler gizlenir; `.tam68` bunun dışındadır.
- **Küçük oyunlar** `oyun_64_minik_ek.js` (testi atışı, taş sektirme, huysuz at, üç fincan, davul, halat; çerçeve oyun_61). Zorluk: `node kaynak/test/minik_denge.js`.
- **Karşılaşmalar** `oyun_65_rastla.js`: aynı oyunun değişik hikâyeleri ve sohbetler. Her hayatta bir kısmı vardır (`S.rs65.t` tohumu), sıklık olağandır; amaç hepsinin bir hayatta görülmemesi. Kamp sohbetleri de burada.
- **Dama** `oyun_66_dama.js`: `__dama66.ac({ad,zor:1-3,yuz,bitti})`, Türk daması kuralı.
- **Uzun hikâyeler** `oyun_67_zincir.js` `ZN`: hancının kızı (dama, kaçma, baskın, bayılıp handa uyanma, arama, barışma; kadın oyuncuda hancının oğlu), yarım harita, kefil. `oyun_69_zincir2.js`: kulağı kesik at, rakip, mühürlü mektup, okuma bilmeyen asker. Yeni hikâye `__zn67.ekle` ile aynı düğüm biçiminde eklenir; aynı anda en çok bir yan hikâye sürer. Cevabın 4. alanı şarttır: hikâyeler birbirine böyle bağlanır (kılıç ustası, bezzaz, rakip başka hikâyede yardıma gelir). `etki.oyun` küçük oyun açar, `hay:'at'|'mektup'` çizim portredir (oyun_68). Gönül hikâyesi `resit()` ister. Bayılınca en yakın hana düşmek Ömer'in isteğidir; başka olaylar oyuncuyu taşımaz.
- Test: `python3 kaynak/test/hikaye.py [en boy]`.
- **Bağlı hikâyeler 3** `oyun_70_zincir3.js`: anasının perdesi, eğik serviler, denizcinin alacaklısı, komşu reis (kazanınca o şehrin yeraltı da oyuncunun). `{s2}` "Şam'da" diye okunur, yalın ad için `{a2}`, `{s3}`, `{ev}` kullan. `etki.gitf(v)` sonraki düğümü seçer.

## Şehir ustaları, eskime, tamir, demirci ustası (Ömer, 24 Aralık)
- `oyun_71_usta.js` (`window.__us71`, durum `S.us71`): her şehrin usta silahı, zırhı ve malı `IS` tablosunda; yeni şehir eklenince satırı da eklenir. Usta zırhları `ZIRHLAR['us_<şehir>']`, sayılmaz (enumerable değil), yoksa zırhçı listeleri 62 satır uzar.
  Eskime `w.a` (silah) ve `S.us71.z` (zırh), 0–100; hiçbir şey kırılıp yok olmaz. Şehirde tam tamir, köyde (`tamir71`) yarım ve en çok 30'a kadar. Tanışıklık `S.us71.t[şehir]`: fiyat iner, dövme kalitesi artar. `S.us71.bd[şehir]` o ustada tamir bedava.
- `oyun_72_zincir4.js` `usta` hikâyesi: usta "Tanıdık" olunca başlar, beş sonu vardır (`v.son`), yalnız ikisinde kılıç çıkar; görülen son telefonda `tlh_usta_son`'da tutulur ki yeni oyunda başkası gelsin. Örs oyunu `r_ors` (`oyun_64`).
- Test: `python3 kaynak/test/usta.py [en boy]`.

## Yoldaş sohbetleri, yeni zincirler, ana hikâye ekleri (Ömer, 24 Aralık)
- **Yoldaşlar** (parayla tutulanlar; özel dört yoldaş `oyun_72_yoldas.js`'tedir, `y.ozel`) `oyun_73_yoldas.js` (`window.__yl73`, durum `S.yl73`): uzmanlığa göre altı kişilik (`KIM`), işe alma konuşması (`al`), bağla açılan dört bölüm, küslük, savaş sonrası sözler; görülen metin bir daha çıkmaz. Aynı uzmanlıktan sonraki kişiler kendi adlarına yazılmış üç bölümlük hikâyeyi yaşar (`OZ`, metin `oyun_73_soz_yoldas.js`, bölümler `h1`–`h3`; `{1:x|y}` önceki cevabı hatırlar), aralarda `ORTAK` sohbetler. `KUL_ISIM`'e yeni yoldaş adı eklenince hikâyesi de yazılır. Test: `python3 kaynak/test/yoldas_oz.py [en boy]`. Dört yoldaşın sırrı zincir başlatır (`zincir`).
- **Zincirler 5** `oyun_74_zincir5.js`: tepe, kuskanat, kopru, salgin (yoldaş sırları), sahte, mezar, sandik. `ana:1` olan hikâye üç yan hikâye sınırına sayılmaz; `yl:1` yoldaşın yüzünü getirir; `kos(v)` şart sağlanana kadar düğümü bekletir.
- **Ana hikâye** `oyun_75_soy.js`: ninni (14. gün), öteki varis ve Kara Kâtip (varislik kabul edilince, bölümler `S.varis.asama`'yı bekler), miras (ilandan sonra). `oyun_08`'deki ana görevin kuralı değişmedi.
- Test: `python3 kaynak/test/yoldas.py [en boy]`.

## Ömer'in resimleri (24 Aralık)
- `oyun_76_resim.js` (`window.__rs76`) **en son yüklenir** (portre çizen `oyun_68`'den sonra). `H` tablosu: hikâye düğümü → [kişi `por/z_*.jpg`, sahne `kart/arka/s_*.jpg`, yanda duran eşya]. Yeni resim gelince oraya bir satır eklenir; dosyalar hem `docs/` hem `www/` içine konur.
- Parayla tutulan yoldaşın resmi uzmanlığına göredir ve yalnız o uzmanlığın hikâyesini taşıyanındır; aynı uzmanlıktan ikinci kişi genel yüzünde kalır.
- Usta silahı, zırhı, malı ve yaylar 4×4 atlaslardadır (`kart/usta/*.webp`, hücre 168 px); şehir → hücre eşlemesi aynı dosyadadır, yeni şehir eklenince satırı eklenir.
- Örs çekici, davul ve dama tahtası da `kart/usta/` içindedir; resim yüklenmezse eski çizim görünür.
- Test: `python3 kaynak/test/resim.py [en boy]`.
- Kadın yüzleri `por/x_{dog,kir,mos,leh,alm,bat,bab}NN.jpg` (`oyun_34` `EK.genc_kadin`); taçlılar yalnız prensesindir (`oyun_76` `TAC`). **Çerçeveli, kemerli, hilalli eski çizimler (`<krallık>_genc_kadin`, `_lord`, `_tuccar`, `oyuncu_*`…) kaldırıldı; hiçbir kişiye verilmez, tanıdıklarda da yenilenir (`oyun_34` `yeniMi`).** Yeni yüz seçerken geri ekleme. Yalnız bebekler ve adlı tarihî kişiler (`01_…`–`70_…`) o tarzda kaldı, yerlerine resim bekliyor.
- İkinci paket (24 Aralık gece): `x_{sar,har,sul,seh,efe,baj,mey,koy,hal,val,asi,asb,asc,tac}NN.jpg`. efe Osmanlı beyleri, baj batı beyleri, val ve sul yaşlı hanımlar ile taçlılar, mey/koy/hal halk kadınları. Birbirinin aynısı ve çocuksu duran hücreler bilerek kesilmedi.

## Ekran kaydından düzeltilenler (24 Aralık)
- `python3 kaynak/test/video24.py [en boy]` telefon ölçüsünde (402×704, dokunmatik) sınar: yaş sınırı, yenilgide tek soygun, düelloda yenilen çete, savaş düğmelerindeki sayı, çantanın sığması, yuvaya dokunup takma, mühürlü mektup. `TEMİZ` bitmeli.
- Yazışma ve buluşma `resit()` ister (`oyun_54` `kucuk()`; `oyun_15` `hayran`, `kadin`). Yeni gönül olayı yazınca şartına ekle.
- Çanta kutuları karedir, pencereyi küçültmek yer açmaz; `tekYap()` sütun sayısını (`--kk`) artırır.

## Görevler penceresi ve tanışma sohbeti (Ömer, 25 Aralık)
- Görev kartı alanları (`oyun_20` `gorevHTML`): `st` şartlar, `ya` aynı hedefe giden öteki yollar (`[tamam mı, yazı]`), `ipucu:1` altta ayrı durur ve rozette sayılmaz, `git` + `k` "Git" düğmesi. Sayılar `__yl199.iler(ad, değer, hedef)` ile yazılır. Rüya hedeflerinin şartları `oyun_21` `__ruyaDurum`'dadır; `HIKAYE` değişince orası da değişir. Sığmazsa `gorevSig()` önce ipuçlarını eksiltir.
- Tarihî kişilerle sohbetten her an çıkılır; güven turu yarıda kalırsa `S.tanisYarim`'dan sürer (çıkıp girerek şans yenilenmez). Balonda hep son cevap yazar.
- Test: `python3 kaynak/test/gorevler.py [en boy]`.
- Asker terfisi (`oyun_17` `terfiHTML`, `eksik()`): tecrübe birliğin ortak havuzudur; satırda `tec. 5/10`, hazır olunca ok parlar ve sayı yazar, eksik olan pencerede söylenir. Test: `python3 kaynak/test/terfi.py [en boy]`.
- **Üst bildirim (`#toast`) gizlidir**; `toast()` yalnız `oyun_23` `RED` kalıbına uyan yazıları alttaki balonda (`#tk238`) gösterir. Düğme "olmaz" diyorsa yazısı bu kalıba uymalı ya da nedeni düğmenin üstünde yazmalı; yoksa oyuncu düğmeyi bozuk sanır.
- Lordun salonu: konuşmadaki kapalı "Şehrin hâli" ve "Dertleşelim" seçeneklerinin nedeni `window.__lordEngel`'den (`oyun_27_ek`) gelir, `oyun_79` kullanır. "Denizdesin" şeridi `SAHNE` listesindeki sahnelerde çıkmaz (`oyun_23`). Yol sahnelerinin resmi `sigdir()` ile kalan yere göre kısalır (`oyun_39`; iPhone'da `100vh` görünenden büyüktür). Test: `python3 kaynak/test/salon.py [en boy]`.
- **Ev ve Mülkler:** evin bu şehirdeyse şehir menüsünde "Evin" düğmesi çıkar (`oyun_27_ek` `__sh284`, `.sh200.evv`). Eski `SEHIR_EK` düğmeleri 6 kapılı yeni menüde **görünmez**; yeni şehir yeri eklenince bu menüye de konur. Mülkler menüsü `mulkMenu()` (`oyun_27_ek`) eski sayfadaki düğmeleri okur: alınabilir her mülk, alınan mülk (yeşil işaretli, dokununca yönetim kartı; listeden hiç kalkmaz), vakıf. Test: `python3 kaynak/test/mulk.py [en boy]`.
- **Ticaret** (Ömer'in isteği): şehirde Pazar yerine `ticaret` paneli; içinde yalnız Pazar, Demirci, Atölye, Tüccar (`oyun_27_ek` sonu, `UI.tic61` geri dönüş yeri). Usta işi (en üstte), yay ve at dükkânı Pazar girişindedir (`oyun_76` sonu, `.us76`, `.dk76`). Öğretici `binaya()` (`oyun_23`) önce Ticaret'i gösterir. Test: `python3 kaynak/test/ticaret.py [en boy]`.
- **Çanta** (`oyun_76`): silah ve zırh resimleri `CS`/`CZ` tablolarında usta atlaslarından; mallar `CM` tablosunda (`__rs76.malR(mal)`, Pazar kartları da bunu kullanır); yeni mal eklenince satırı eklenir, yoksa emoji görünür. Eşyaya dokununca ayrıntı `#ed76` kartında açılır. Test: `python3 kaynak/test/canta.py [en boy]`.

## Gizli işler kapısı: kaçak mal, atölye, kara borsa (Ömer, 25 Aralık)
- `oyun_77_kacak.js` (`window.__kc77`, durum `S.kc77`, ekran `UI.kc77`): arka sokağın "Gizli işler" kapısının (`UI.ak201==='is'`) bütün içeriğini çizer; en son yüklenir. Para, mal, ürün ve aranma kuralı `oyun_08` `islem()`'dedir, oraya `krlTik` ile gidilir ki korku, okul ve devriye etkileri işlesin.
- Bu ekranda zar yok: "sokağın gözü" (`goz`) alışverişle dolar, günde 30 söner; dolunca devriye oyunu (`kc_dev`) açılır, sonucu `d.yk` ile kurala gider. `d.yk` verilmezse (test botu) eski zarlı kural çalışır.
- Siparişi veren şehirde o mal teslimata kadar satılmaz (`yokMal`; Ömer, 25 Aralık). Sipariş 10 günde bir yenilenir (`siparis()`), alıcılar 5 günde bir (`alicilar()`; yeni alıcı `KIM`, sözü `ISTE`). Alıcının gizli üst sınırı `a.lk`'dir, ekrana yazılmaz.
- Atölye geliştirmeleri `A.lv` (`AT_SV`), ürün kalitesi `y.kal[ürün]` fiyatı çarpar (çırak 1, oyuncu 0,9 / 1,15 / 1,35). Oyunlar: `kc_kiv` (ocak) ve `kc_vur` (tezgâh).
- `.kc77` içinde uzun yazıyı `p` yapma, oyunun kısaltıcısı "devamı" ekler; `div.kcnot` kullan. Kalan boşluğu `doldur()` `--ek` ile sahneye verir.
- Test: `python3 kaynak/test/kacak.py [en boy]`.

## Dokunarak alma ve okunur yazı (Ömer, 25 Aralık)
- Artı eksi ve miktar paneli yok: karta dokununca 1 alınır/satılır, basılı tutunca hızlanır, yanında yalnız "Hepsini al/sat" durur. Ortak düzen `window.__dk` (`oyun_51`): düğmeye `data-dk="iş"`, kurala `__dk.IS.iş=(veri,adet)=>…` (false dönerse durur). Pazar, arenada asker alma ve kaçak mal kullanır.
- Yazılar küçülmesin: ekran sığmıyorsa pencereyi küçültmek yerine bölüme ayır. Ömer'in telefonunda oyun alanı 414×726'dır; yeni ekranı bu ölçüde sına, en küçük yazı 13 px. Pazarda "Elimdekiler" bu yüzden Mallar, Yiyecek, Silahlar diye ayrıldı.
- Rastgele olaylar seyrektir (Ömer, 25 Aralık: "habire yeni görev, çok darlıyor"; asıl oyun savaş, asker, ticarettir). Şehirde en az 15 gün arayla; aynı anda **bir** yan hikâye, yenisi 30 günde bir; yoldaş haberi 21, lord mektubu 25, savaş çağrısı 30–38 günde bir. Sıklaştırma. Araya giren her yeni şey `__yt78.izin(dk)` sorar (rastgele olay 15, süren hikâye 8, belli şehre çağıran 2). Ölçüm: `python3 kaynak/test/seyrek.py` (iki saatte en çok 24 bölünme; önce 59'du, şimdi ~14).
- Karakterdeki "Ün ve korku" bölümü kaldırıldı, korku Beceriler'dedir.
- Test: `python3 kaynak/test/pazar_dokun.py [en boy]`.

## Hatıra, saray, gerçek süre, deniz haritası (Ömer, sesli görüşme, 25 Aralık)
- **Gerçek süre** `oyun_78_hatira.js` `window.__yt78`: yol olayları, molalar ve mektuplar oyun gününe değil oynanan süreye bağlıdır (en az 15 dakikada bir). Yeni yol olayı eklerken `__yt78.yol()`/`izin(dk)` sorulur. Yere ya da savaşa bağlı sahneler (`oyun_53` `ac`) beklemez. `kapali` yalnız sınamalar içindir.
- **Mektup ve hatıra** `__ht78` (metinler `oyun_78_soz_hatira.js`): 60 gönülden sonra dil olgunlaşır, hitap değişir, kâğıtta iz, hatıra eşyası, davet, kıskançlık. Cevapsız mektup gönlü yavaş düşürür. Kadın başına mektup arşivi ve hatıra kutusu Karakter menüsünde.
- **Lord** konuşmasının ekranı `oyun_79_salon.js`'tedir (`__sl79`, aşağıda); siyaset, emir, emanet mektup ve hükümdar konularının kuralı `oyun_79_saray.js` `__sy79`'da (`konu`/`sorCevap`), kapıdaki kâtip de oradadır. `__sb63.ac('lord',c)` salona yönlenir, uzun sohbet için üçüncü değer 1 verilir. İkinci bir lord ekranı açma. Tek "Konuş" düğmesi; siyaset, hizmet, himaye, emir onun içindedir. Namı yetmeyeni kapıda kâtip karşılar, verdiği iş bitince huzur kalıcı açılır. "Sohbet" ile "Huzura çık" yeniden ayrılmaz.
- **Görev listesi** yalnız kabul edilen işleri, süren hikâyeleri ve sözleri gösterir (en çok 5). Rehber, "yolun", ilk hedef, rüya hedefi ve ipuçları listeye GERİ KONMAZ; Ömer "hepsini kaldır" dedi. Tek istisna, öğretici sonrası en alttaki tek satırlık **ufuk** hedefidir (`oyun_84`, Ömer istedi); rozette ve harita pusulasında sayılmaz, ikincisi eklenmez. `oyun_20` ve `oyun_21`'deki şart satırları kodda durur, `__sade228eski` ile sınanır.
- `#toast` gizlidir; oyuncunun görmesi gereken kısa haber `__sy79.bil(yazı)` ile verilir.
- **Deniz**: gemi yoksa denize açılınmaz, "Limana git" harita şehir menüsündedir (şehrin içinde değil). Deniz haritası ana haritanın renk ve simgelerini kullanır (`oyun_29` `API.ikon`, `API.yazilar`).
- `kaynak/test/hatira.py` bunları, `kaynak/test/erisim.py` menülerden varılamayan yapı kalıp kalmadığını sınar. Menü sadeleştirince `erisim.py` çalıştır: handaki oda ve evin düğmesi böyle kaybolmuştu.
- Hamam, banya, kahvehane/eğlence mekânları ile camide vaaz, söylenti, tövbe ve derviş SİLİNDİ (Ömer, 25 Aralık), geri eklenmez. Hamam resimleri hikâye arka planı olarak durur. Handa inziva yalnız menüden kapalıdır.

## Lordun savaş çağrısı, davetler (Ömer, 25 Aralık)
- `oyun_78_sefer.js` (`window.__sf78`, durum `S.sf78`): hizmetindeki lord mektupla savaşa çağırır (`CAGRI`), arada kısa mektup yazar (`MEK`). Emir kaydı `S.vs227.emir` `t:'sefer'`'dir (kural ve puan `oyun_23`). Paralı askere 30–38 günde bir, tımarlıya öteki emirlerin arasında gelir. Düşman sayısı çağrı anındaki orduya göredir ve yazdığı sayıda gelir.
- Mektup yalnız oyuncu şehirde ya da haritada boştayken açılır (`mesgul()`); mekân içinde araya girmez. Yeni tam ekran pencere eklenince kimliği `mesgul()` listesine de yazılır.
- Karakter › Hizmet bölümünü bu dosya çizer (`hizmetEk`), hizmetten ayrılma da oradadır.
- Görevler'e buradan eklenir (`__vs227g` sarması): savaş çağrısı, ziyafet daveti (`__lh175.Q().dvt`), kadının daveti (`S.yz54.dav`). **Süresi olan her davet Görevler'de yeri, günü ve "Yola çık" düğmesiyle durur.**
- Kadın mektubunun altında nerede olduğu ve "Yanına yola çık" yazar; arası iyi olan (gönül 25+) mektubun sonunda çağırır (`DAV`, `oyun_54`), en sık 18 günde bir.
- Test: `python3 kaynak/test/sefer.py [en boy]`.

## Lordun salonu konuşmadır (Ömer, 25 Aralık)
- `oyun_79_salon.js` (`window.__sl79`, durum `S.sl79`), metinler `oyun_79_soz_salon.js` (`SAL`). Salonda üç düğme vardır: Konuş, Kişiler, ibadethane; yeni düğme ekleme. Armağan, hizmet (gir, tımar, zeamet, ayrıl), geçiş izni, hayır işi, hükümdara sorular "Konuş" içindeki seçeneklerdir, lord dört ağızdan biriyle kabul eder ya da reddeder ve eksik olanı söyler.
  Eski bölümün düğmesi kaybolmasın diye `topla(bölüm)` onları okur, `secB` gerçek düğmeye basar. Savaş beyi (`__d155`) lord değildir, Kişiler'dedir.
- **Lordun hanımı lordla sohbette geçmez** (Ömer), Kişiler'dedir (`hanimKart`). Tek kişidir: `ask9.sv['l:'+şehir]`; sofradaki eş (`sir135`) ve saray hanımları listesinin başı ona eşitlenir (`hanim()`).
  Tanışma: ilişki 15 olunca lordun sofrası ya da `SAL.yol`'daki on iki yoldan biri (dadı, eldiven, at, kitap, satranç, papağan, arena, peçe, terzi, pusula, ozan, çuval). Önce haber kartı çıkar. Aynı yol bir hayatta iki kez çıkmaz, şehirlerin dörtte birinde hiç yoktur. Yeni yol `SAL.yol`'a aynı biçimde eklenir.
  Buluşma yeri seçilir (`yerSec`, tablo `BY`: ücret, risk, gereken gönül; samanlık 70, kulübe 80). Her yerin bir ilk sahnesi, bir kısa ikinci gelişi, üçüncü gelişte bir uzun sahnesi daha var; sonrası kısa konuşmalardır (`SAL.byer`, sayaç `d.by`); eski yedi sahne "Yeri sen seç"tedir ve bitince o düğme kalkar. Saray bahçesi batıda `arka/bahce_gece`, doğuda `arka/bahce_dogu_gece`.
  Gizli buluşma gönül 60 ister, zar yoktur: saklanma oyunu (`kc_dev`, sonucu `__as9.zk`), sonra bir kez görülen sahne (`SAL.bulus`).
- **Olaylar çeşitli girer** (Ömer: "bütün olayları böyle yap"): `oyun_80_cesit.js` tekrar gelebilen olaylara başka başlangıçlar verir; yeni tekrar eden olay yazınca oraya en az iki giriş ekle.
- Test: `python3 kaynak/test/lord_konus.py [en boy]`.

## Hatırlatma, yeni hikâyeler, ev (Ömer, sesli görüşme, 25 Aralık)
- **Hatırlatma** `oyun_82_ozet.js` (`window.__oz82`): iki bölümün arası 10 günden uzunsa sahne "İki ay önce, Edirne pazarında…" diye özetle ve kişinin kendi hatırlatmasıyla açılır, "Hatırlıyorum." asıl sahneye geçirir. Yer ve gün `z.on`'dadır. **Her yeni hikâye düğümüne `oz:[anlatım, söz]` yazılır** (ilk düğüm hariç), hangi cevapla gelinirse gelinsin doğru olmalıdır.
- Görev listesinde hikâye kendi adıyla durur (`Z.isim` ya da `AD`), her bölümün nereye uğranacağı `ipucu`'dadır (eksikler `EK`).
- **Yeni hikâyeler** `oyun_81_zincir6.js` (on zincir): oyuncunun yaptıklarından doğar (`S.z81`: savaş zaferi, yenilgi, arena galibiyeti). Ömer hikâyenin olabildiğince çoğalmasını istiyor, araya girme sıklığının artmasını istemiyor: yeni hikâye eklenir, bekleme süreleri değişmez. Devamı 25 günden uzak hikâye sırayı tutmaz (`surer`, `oyun_67`).
- **Ev** `oyun_83_ev.js`: tek ekran, "Kendi odan" kaldırıldı, geri eklenmez. Her iş tek düğmededir; satın alma, kira ve büyütme `UI.evSek='bina'`. "Eski kayıtlar" Ulaklar sayfasındadır. Aile ekranının yazı boyları da buradadır.
- Test: `python3 kaynak/test/ozet.py [en boy]`.

## Mekanikleri birbirine bağlama (Ömer, sesli görüşme, 25 Aralık öğleden sonra; "yeni özellik değil, revize" dedi)
- **Ufuk** `oyun_84_yol.js` (`window.__uf84`, durum `S.uf84`): öğretici bitince yol silinmez, tek satır hedef olur (`YOL[yol]`: ticaret, kılıç, saray, sokak). Son adım hepsinde dünya hâkimiyetidir. Hedefin karşılığı akçe değil, dünyadan biridir: adımın `zn`'si `ana:1` zinciri başlatır (`ufortak` tüccar ortaklığı, `ufborc` darda kalan lord → tefecilik, `ufcagri` "al bu yirmi adamı", `ufsaray` söz götürme).
  Ödünç asker `odunc(şehir, sayı, görev)`: aylıkları lorddan, iş bitince sağ kalanlar döner; lordun "emir" işinde ordusu 20'den az olana da verilir (`oyun_79_saray` `emirDe`).
  Zincirdeki işin görevi `gorevEkle({uf:'<zincir>'})` ile açılır, başarı `oldu('<zincir>')`'dan okunur, sonraki düğüm `kos` ile görevin bitmesini bekler.
- **Ticaret öğreticisi** mal al → 3 asker tut → yolda iki haydut → sat (`oyun_23` `ZN.kervan=3`). Öğreticide harcanan `denkle()` ile bir kez geri döner, sebebi dünyadandır. Haritada parmak `sehirEl()` ile şehrin yerini gösterir (WebGL haritada şehir düğmesi yoktur).
- **Âlim kökeni** yeni oyunda seçilemez (`YOLU`), `KOKEN`'de durur: eski kayıtlar çalışır, saray yoluna bağlıdır.
- **Arka sokak reisi** `oyun_85_reis.js` (`window.__rs85`, durum `S.rs85`): arka sokağın ilk ekranında kendi kapısı vardır (`kapi()`, `oyun_20` `uygula` çizer). Konuşma, adamı olma, haritaya çıkaran iki iş (`isVer`: beyin atölyesini susturma, yol çetesi; on ödünç adam `__uf84.odunc(...,'reis')`). Ün (`unum`) reisinkini (`onun`) geçince adamları `reisad` zinciriyle en az 18 gün arayla kayar; kayan her adam meydan okurken kapıdan çekilir (`cekilen`, `oyun_18`). Ani yapma, Ömer "tatlı tatlı hissettirsin" dedi. Test: `python3 kaynak/test/reis.py [en boy]`. Konuşmanın zincir adı `reisk`'tir; `reis` oyun_70'teki komşu reis hikâyesinindir (26 Aralık'a kadar aynı addaydılar ve hikâye hiç çıkmıyordu). **Yeni hikâye adı daha önce kullanılmamış olmalı**, denetimi `kaynak/test/hikaye_ad.py`.
- **Han** `oyun_86_han.js` (`window.__hn86`): ozanların (`oyun_11` `oz133`) menü sadeleşince kaybolan düğmesi ve bahisli dama. İkisi de oyuncu isterse açılır. Han menüsü `oyun_27_ek` `M.han`'dır; beşinci alan düğmenin görünme şartıdır. Altıdan çok düğme üç sütuna dizilir (`.uc`) ki **hanın resmi ekranda kalsın**: pencere sığmazsa `tekYap()` ilk önce resmi kaldırır. Muhbir tutma yalnız Muhbir penceresindedir. Sokak okulu (`oyun_11` ADIM 134) menüde yoktur, geri eklenmez (Ömer: "derse gerek yok"). Test: `python3 kaynak/test/han86.py [en boy]`.
- **Liman** `oyun_87_liman.js` (`window.__lm87`, durum `S.lm87`): "Limana git" liman penceresini açar; deniz sayfasına oradan girilir. Deniz kervanı (`gemi:true`) kara kervanının 2,5 katıdır, korsanı zar değil kuraldır (`tehditGun`: reisi, gücü, 10 günü yazar; en sık 28 günde bir). Filonun gücü `guc()` `S.dnz.l`'den okunur; şehirdeki tersane anıtı artırır. Liman şehri kuşatmasında filo yeterliyse (`gerek`) ambar çabuk biter, değilse kaleye denizden erzak girer. Test: `python3 kaynak/test/liman.py [en boy]`.
- **Esirler** `oyun_88_esir.js` (`window.__es88`, durum `S.es88`): "Yanına al" ile ordunun yanında yürürler. Sınır (`sinir`) asker sayısı × nam payıdır. Ordu sayfası ve handaki "Esirler" aynı pencereyi açar: satış, zindana bağış (bey ilişkisi, 10 günde bir), tarla/ocak işi (haftada kişi başı 6 akçe), odun, bırakma. Kaldıkça kaçarlar (`oran`, zar yok, yarınki kayıp yazar). 60+ kişilik ordu yenilince komutan yakalanır (`km`): fidye, selam, ateşkes ya da saflarına katma (`ikna` ≥ `esik`). Küçük pencereler için ortak görünüm `.pn88`. Test: `python3 kaynak/test/esir88.py [en boy]`.
- **Vezir** `oyun_89_vezir.js` (`window.__vz89`, durum `S.vz89`): her beyin yanındaki vezir Salon › Kişiler'dedir (salona yeni düğme konmaz). Beyin derdini, hazineyi, kalenin gücünü söyler. Vasal şartları tutunca (`eksik`) `vezirlik` zinciri mührü getirir; divan defterinde 12 günde bir karar (`IS`). İlişki 35'in altına inerse ya da hizmet biterse mühür geri alınır. Başvezirlik (siyasi zafer) divan defterinde de görünür. Test: `python3 kaynak/test/vezir89.py [en boy]`.
- **Atölye orduya çalışır** `oyun_90_donat.js` (`window.__at90`): atölye sayfasında pazar/ordu seçimi (`a.ordu`). Dokuma ve tabakhane askeri giydirir (`carp`, `orduGucHam`'a işler, canlı savaş da okur), içki moral verir, yağhane alet malzemesini azaltır (`kusMalz(k)`, `oyun_11`; sabit sayı yazma). Test: `donat90.py`.
- **Casusluk** `oyun_91_casus.js` (`window.__cs91`): handaki Muhbir'in penceresi. 6 günde ambar ve yardım yolu, 18 günde kapı nöbetçisi; ablukada "Adamın kapıyı açsın". Yakalanması zar değil, `saklan()` günüdür.
- **Mevsimler** `oyun_92_mevsim.js` (`window.__mv92`): kışın yiyecek ×1,35 (güzün ×0,85), kuşatmada moral ve hastalık, denizde uzun yol. Etki girilmeden önce yazar (kuşat düğmesi, pazar, liman). Sıcak şehirler (`SICAK`) etkilenmez. Test: `casus91.py`.
- **Akşam düzeltmeleri (Ömer, 25 Aralık):** arenanın her bölümünün resmi ayrıdır (`arenaSahne181`, `oyun_18` `MEKAN.ar*`). Sonuç ekranında yer darsa yazı değil resim küçülür (`oyun_17`), ganimet ikinci kez yazılmaz. Yoldaş kavgası en az 90 gün arayla çıkar (`ARA237`, `S.kav237`, `oyun_23`). Haritada bir gün her yolda 5 sn'dir (harita büyüyünce at hızlı görünmesin; en çok 150 sn), ⏩ yalnız o yolculukta geçerlidir (`oyun_37_gece`), hızlandıranlar üst üste binince yol en çok %40 kısalır (`oyun_55`). Test: `python3 kaynak/test/hata26.py [en boy]`.
- **Sis ve görüş** (Ömer, 25 Aralık akşam) `oyun_93_sis.js` (`window.__ss93`, durum `S.sis93`, base64 bit ızgarası): gidilmeyen yer kapalıdır, yalnız şehirler görünür; gezdikçe açılır, açılan kapanmaz. Açılmış yerdeki çete, kamp, kervan, ordu hep görünür (yalnız yakındakini gösterme: Ömer "kayboldular" dedi), kapalı yerdeki görünmez; görevin çetesi ve hedef her zaman. Şehrin çevresinde en az dört çete dolaşır (`ceteGun`), dünyada 110 çete vardır; çete ve inler şehre 6 birimden yakın durmaz, 14 birimden uzağa gitmez. Yalnız görünümdür, kural değişmez. Çizim `oyun_29_harita` `gorSenk/gorCiz/sisCiz`; görünmeyene (`gz===false`) dokunulmaz.
- **Basılan kamp** haritadan kalkar, 50 gün (`BOS`, `oyun_20`) sonra aynı şehrin çevresinde başka yerde, başka reisle kurulur (yeri `S.in195[id].x/y`, `yerlestir`). Dağıtılan çetenin yeri 20 gün boş kalır (`S.ceteOl`, `oyun_05`). Harita ilk hâlinin 7 katıdır (varsayılan z=28, eşikler buna göre; Ömer, 25 Aralık: "Karadeniz bir deniz kadar büyük olsun"), kale simgeleri onunla büyür (`c.px`, `kale`); köşelerindeki rozetler (`rozSenk`): taç büyük şehir, çapa liman, yıldız oyuncunun şehri. Bursa bilerek güneydedir (İstanbul'a yapışıyordu), gerçek yerine çekme, en uzak görünüm dünyanın yarısıdır (`sinirla`); yol günleri aynı kaldı. Test: `python3 kaynak/test/sis93.py [en boy]`.
- Test: `python3 kaynak/test/ufuk.py [en boy]` (parmağın gösterdiği yere basa basa öğreticiyi de yürür).
- **Harita figürleri** (Ömer, 25 Aralık gece; çizimler onun) `oyun_29_harita` sonu (`resimKur`): kamp, yıkık kamp ve haydut kalesi `kart/harita/*.webp` (bayrak ayrı parça, dalgalanır); ordu, çete, kervan ve görev figürleri savaş atlasından dört kareye dizilir (`grupYap`). Resim inmezse eski çizimler kalır. En kalabalık beş in kale olarak görünür (`__in195.kaleMi`, yalnız görünüm). Basılan kampın yıkıntısı 3 gün durur, dokunulmaz (`yikF`). Kabul edilen her görev haritada yürüyen figürdür (`gorevSenk`, `gorF`): yeni görev türü eklenince oraya satırı yazılır. Test: `python3 kaynak/test/harita_figur.py [en boy]`.
- **Harita şehirleri, atlı, kervan** (Ömer'in ikinci paketi, 25 Aralık gece): `kart/harita/sehir_{i,o,v,k,kk}.webp` (İslam, Rus, Venedik/İtalya, batı büyük, batı küçük; `sehirT` seçer), `atli.webp`, `atli_k.webp` (kadın oyuncu, `atliSec`) ve `kervan.webp` dokuz karelik şerittir (ilk kare durma, sekizi yürüyüş; `seritDoku`, `kareSec`). PNG'leri kesen ve bacak/tekerleği oynatan betik `kaynak/gorsel/harita_kes.py`. Oyuncu şehirdeyken atlı kapının önünde küçük çizilir (`kapiK`), yeri değişmez.
- **Olay pencerelerinin resmi** (Ömer, 26 Aralık) `oyun_94_pencere.js` (`window.__pn94`): düz yazı duran pencerelerin üstüne sahne, yanına kişinin yüzü. Pencereyi çizen kod karta `data-g94="iş:ayrıntı:kişi"` yazar, sahnesi `SH` tablosundadır; yeni pencerede kimlik `ID`'ye eklenir. Sığmazsa resim kısalır. Test: `python3 kaynak/test/pencere.py [en boy]`.
- **Üretilen dünya** (Ömer, 26 Aralık; önce yapıt olarak denedi, "bu oyuna gidebilir" dedi). Kıyı, şehir, yol günü ve hikâye değişmez, boş arazi tohumdan doldurulur:
  `oyun_29_uretim.js` kural (`window.URETIM`, DOM yok; arazi zemin resminin renginden okunur), `oyun_29_atlas.js` resimler (`window.__at29`), `oyun_29_dolgu.js` haritaya çizim (`window.__ur29`, `oyun_29_harita` `kur()` içinden `UR`). Tohum `S.ur29`; eski kayıt ilk açılışta alır.
  Yalnız görünümdür, yol ve kural değişmez. Arazi ilk karelerde azar azar kurulur; resim inmezse ya da hata olursa harita eski hâliyle çalışır. Telefon yetişemezse `sade` artar (çözünürlük, sonra otlar).
  Resimleri `kaynak/gorsel/boya.py` (ağaç, dağ) ve `kaynak/gorsel/kale.py` (kale, ev, cami, kilise) üretir; betikler `../site/js/*.js` yazar, kare tablosu elle `oyun_29_atlas`'a, resim `kart/harita/agac_dag.webp` ve `kaleler.webp`'ye konur.
- **Kaleler haritada** (Ömer istedi): `YER`'deki 188 kale (`tur:'koy'`) z≥8'den itibaren kendi görseliyle durur; görünüş `Y.kale` + yöre (`kaleYore`), bayrak şehrin sahibinin. Suya ya da yola değenler `KALE_YER` ile kaydırıldı (`oyun_29_uretim` sonu). Sis kuralı ötekilerle aynıdır.
- **Üretilen savaş alanı** `oyun_41_savas_uret.js` (`window.__su41`): meydan savaşının alanı haritadaki yerden çıkar (köy, kale, kıyı, nehir, geçit, orman, çöl, kışın kar). Yer bilgisi `S.savas.ur41`'dedir, kayıttan aynı alan kurulur. Öğretici ve kale içi (`ic41`) hazır haritaları kullanır; üretim olmazsa eski 7 harita. Dizilme satırları `DZ`/`DA`, sığan asker `BUYUK`.
  Test: `python3 kaynak/test/uretilen.py [en boy]`.
- **Harita canlıdır, varış haritadadır** (Ömer'in videosu, 26 Aralık): çeteler yerlerinin çevresinde devriye yürür (`ceteYuru`, yalnız görünüm); kervan ve ordular günlük yolunu bütün güne yayar, oyuncu haritada dururken de yavaşça ilerler (`h.p.t`, en çok .95; varış yine gün geçince).
  Yolculuk bitince şehrin içi değil haritadaki şehir menüsü açılır (`oyun_36_sehirmenu` `bitir` sarması); "Varınca" bir yer seçildiyse orası, öğreticide şehir açılır. Şehrin dibinden dönüş beklemez (`kisalt`, `oyun_37_gece`).
  Asker resimleri 4096 px atlastan küçük parçaya kesilir (`hucre`, `oyun_34`), yoksa iPhone'da her alışta kararır. Test: `python3 kaynak/test/varis94.py [en boy]`.
- **Uzun yol boş geçmez** (Ömer, 26 Aralık: "İstanbul'dan Varşova'ya gittim, tek bir haydut önümü kesmedi") `oyun_17` `adim` sarması: 10 gün ve üstü kara yolunda en az bir çete yol keser (`yolCetesi`), bir yolda en çok bir, 24 günden uzunda iki. Ordunun %45'inden küçük çete yine kaçar ama haberi `__sy79.bil` ile görünür; büyük orduya çeteler birleşip gelir (en çok 160). Kısa yollar ve hikâye sıklığı değişmedi.
  Yolda `S.panel` boştur (`oyun_22` render sarması): mekân açıkken yola çıkılınca kalıyor, ⏸ ⏩ ⛺ düğmelerini gizliyordu. Test: `python3 kaynak/test/yol26.py [en boy]`.
- **Kovalamaca** (Ömer istedi, 26 Aralık; yeni özellik olduğu söylendi, onayladı) `oyun_97_av.js` (`window.__av97`), en son yüklenir. Avlanma `S.av97`: yolculuk (`S.aktif`) yoktur, `S.poz218` yürür, gün 5 sn'dir. Kovalanma `S.aktif.kv97`: yolculuk sürer, bir yolda en çok bir kez; şehre varan kurtulur, yarıda durana yetişilir (`kova`).
  **Zar yok:** hızı binicilik, süvari oranı, binek ve kalabalık belirler (`hizO`, `hizH`), kaçan yoruldukça yavaşlar; kartta kaç günde yetişileceği yazar (`tahmin`). Dövüş ve ganimet eski kurallardadır (`savasBaslat`, `__bl207.kervanSoy`, `__bl207o`); karttaki eski "hemen soy / saldır" düğmeleri kapalıdır. Yakalanınca `S.kov218` kartı `av` alanıyla açılır (savaş, haraç, teslim).
  Kaçan çete bir gün kovalanınca en yakın dolu ine koşar (`inBul`, 45 birim içinde; görev çetesi hariç). Yetişilmeden girerse adamları inin sayısına eklenir (`S.in195[id].sayi`, en az `KOVAN` 40), sis orada açılır ve ine gitme kartı çıkar (`inKart`): bas ya da kovalamayı bırak. Pusu gibi ek düzen istemedi, "çok karışık olur" dedi.
  Takipteki figürün yeri `p.av`'dadır; harita (`ceteYuru`, `hareketli`) onu izler, `ilerle` dokunmaz, `sal()` yoluna geri koyar. Kervan soyana 12 gün sonra uzun yolda adam takılır (`S.avk97`). Barıştaki lorda saldırmak iki kez sorulur ve savaş açar; dost, vasal, müttefik ve hizmet edilen krallığa düğme çıkmaz. Test: `python3 kaynak/test/av97.py [en boy]`.

## LISTE.md işleri (26 Aralık)
- **Evlenme teklifi** `oyun_98_nikah.js` (`window.__nk98`): gönül 70 olunca `#fl54` altında "Evlenme teklif et" hep durur (`evlDg`, `oyun_54`), sayfası eksik şartı yazar. Zar ve ikna turu yok; şartlar tamamsa babasının sınavı oynanır (`SINAV`: lord huysuz at, tüccar üç fincan, hancı bilek güreşi, dulda yok; geçen %25 indirim alır, kalan 7 gün bekler ya da %150 öder, `S.ak99.a[key].raz/ag/sb`). Tuzlu kahve dönemin âdeti değildir, eklenmez (Ömer). Kural `evlilikTeklif` ve `haremAl`'dadır. Yeni evlilik şartı eklenince `sartlar()`'a da yazılır. Test: `python3 kaynak/test/nikah98.py [en boy]`.
- **Vassallık** `oyun_98_vasal.js` (`window.__vs98`, durum `S.vs98`): nam 3. basamakta (`nam()>=2`) en çok 4 şehirli krallık (`KUCUK`; bugün Venedik, İtalya, Fransa) ulakla çağırır, ilişki aranmaz. Ötekiler ilişki 40 ister (`HIZMET.timar.iliski`); hitabetle geçme yalnız hükümdar olmayan beylerde. Lordun işi `gorevIl(g)` ile +2…+5, kaçarsa −3; efendinin emri `EIL` (`oyun_23`), kaçarsa −4. Test: `python3 kaynak/test/vasal98.py [en boy]`.
- **Âşık dili, görücü, kaçırma, yakalanan mektup** `oyun_99_ask.js` (`window.__ak99`, durum `S.ak99`), metinler `oyun_99_soz_ask.js`. Yeni pencere yoktur: aile sözü onun mektubunda (`t.ol={t:'ak'}`) ya da yüz yüze sohbetin başında (`ht|ak|…`) gelir. Sıra kişiye göre görücü/yasak, sonra "beni kaçır"; aynı anda tek kişide, en sık 45 günde bir. Hiçbir şey yapılmazsa başkasına verilir (`k.baska`; süresi Görevler'de yazar).
  Görücü geldiyse talibe meydan okunur (`dovus`, düello `tip:'talip99'`; yalnız erkek oyuncuda): yenince ailesi razı olur, yenilince 15 gün kalır. Kaçırma `kc_dev` oyunudur; `k.kacti` olan eşin ailesinin katkısı (lord akrabalığı, han, al/sat) işlemez. Kardeş `S.ak99.kar`, `S.avk97 {kar:1}` ile oyun_97'nin takibini kullanır, üç denemeden sonra ya da yenilince vazgeçer.
  Mektup tehlikesi zar değildir: `t.tk` (aşk) ve `S.ak99.sy` (siyasi, `oyun_15` ulak) birikir, 100'e varan mektup yakalanır ve bu mühürden önce yazar. Test: `python3 kaynak/test/ask99.py [en boy]`.
- **Dedikodu ve mektupta "Bugün olanları anlat"** `oyun_99_dedi.js` (`window.__dd99`, durum `S.dd99`: `o` olaylar, en çok 10; `y` mektupta yazılanlar). Haber olduğu yerden yol günüyle yayılır (`varis`), uzakta sayı büyür. Lord ("Konuş"un başında, cevabı ilişkiyi değiştirir), hancı, tüccar ve sevgili (gönül 40+) söyler; yeni pencere açılmaz, bir olayı herkes bir kez söyler. Eski `g_laf` sahnesi artık çağrılmaz.
  Mektupta olay olduğu gibi, büyüterek ya da gizlenerek yazılır; yalan haber oraya varınca yüze vurulur (`yuzune`), haber mektuptan önce varacaksa ilk cevapta anlaşılır, kâğıdın altında gün yazar. Yeni olay `__dd99.olay(tür, veri)` ile yazılır, sözü `T`'ye, mektubu `ANL`'ye eklenir. Test: `python3 kaynak/test/dedi99.py [en boy]`.
- **Yüksek nam, az asker** (`oyun_17` `window.__snl5`): nam 4. basamak ve asker 30 ya da altıysa 3 gün ve üstü yolda çete çıkar, yola çıkarken uyarı gelir (30 günde bir). Test: `python3 kaynak/test/nam5.py [en boy]`.
- **Kitaplar** `oyun_99_kitap.js` (`window.__kt99`, durum `S.kt99`), veri `oyun_99_soz_kitap.js` (81 kitap; `DONEM.turet`'e bağlıdır, dönem paketi `KITAPLAR`'ı silmesin). Ev, han, kamp ve kuşatmada okunur, 20 gün üstü yolda mola vardır; lord okuduğunu sorar, mektupta alıntı, şiir ve hediye olur, oyuncu kendi kitabını yazar. Yeni kitap `KITAP_VERI`'ye aynı biçimde eklenir. Test: `python3 kaynak/test/kitap99.py [en boy]`.
- **Paralı birlikler** `oyun_99_parali.js` (`window.__pr99`, durum `S.pr99`): altı bölük (`BL`) `GOC` günde bir şehir değiştirir (`yer`), handan, haritadaki figüründen (`cete_p_<id>`, `prl`) ve ordu sayfasından tutulur. Askerleri normal birliğe katılır; günlük aylıkları geri verilir, parası haftalıktır. Ödenmezse üç gün mühlet, sonra huyuna göre (hain · kötü · sadık) gider; hain olan 97'nin takibiyle peşe düşer. Zar yok, kartta huyu yazar. Onlarla savaş kimseyle ilişkiyi değiştirmez. Test: `python3 kaynak/test/parali99.py [en boy]`.
- **Gizli hikâyeler** `oyun_99_sir.js`: içeriği Ömer'e ANLATILMAZ, buraya, `LISTE.md`'ye ve commit mesajına yazılmaz; oyunda kendisi keşfedecek. Yalnız çalışıp çalışmadığı söylenir. Test: `python3 kaynak/test/sir99.py [en boy]` (içerik yazdırmaz).
- Araya giren yeni pencere önce `!__sf78.dolu()` ve `__yt78.izin()` sorar.

## Net hatalar (27 Aralık gecesi, denge ve telefon taraması)
- Şehir gideri `sehirGider(c)`, kasaya giren pay `MULK_PAY` (`oyun_04`): `mulkGun`, `krlNet`, şehir yönetimi ve `oyun_12` aynı yerden okur. Şehir gelirine yeni bir kesinti ya da ek gelirse `krlNet` de değişir.
- `atolyeTahmin` yarım yılı hesaplar: pazarın ham maddeyi ne kadar yerine koyabildiği sayılır. Zeytin ve arpanın üretimi `BOL`'dadır (`oyun_51`, Ömer 28 Aralık: yağhane ve bira dükkânı hep zarar ediyordu, artık kâr eder).
- Süreli olay (`S.kr226`) savaşta, düelloda, kuşatmada, savunmada, denizde ekrana gelmez ve süresi işlemez (`mesgul226`, `oyun_23`); iş bitince açılır.
- Envanter ve Ordu küçük ekranda yazıyı küçültmek yerine sıkışır (`.win.teky` kuralları, `oyun_17`).
- Sınama: `python3 kaynak/test/net_hata27.py`.

## İngilizce (Ömer istedi, 26 Aralık)
- `oyun_00_dil.js` (`window.__dil`, seçim `localStorage.tlh_dil`) en başta yüklenir. **Kod, kayıt ve metinler Türkçe kalır**; İngilizce seçiliyse yazı ekrana basılırken sözlükten çevrilir (innerHTML, textContent, tuval; WebGL harita adları `DIL()`). Türkçede hiçbir şeye dokunmaz. Kod `textContent` okuyunca yine Türkçesini görür, o yüzden `/Pazar/.test(...)` gibi denetimler bozulmaz.
- Sözlük `kaynak/dil/en_*.txt` (`Türkçe = English`; sayı `{n}`, değişen ad `{}`, virgüllü liste `{*}`, ad eki `'~`). Değişince `python3 kaynak/dil/uret.py`, sonra `yayin.py`. `js/dil_en.js` elle değiştirilmez.
- Sözlükte olmayan yazı Türkçe görünür, hata vermez. Yeni menü yazısı eklenince karşılığı da eklenir. Eksikler: `window.__dil.eksik=new Map()` deyip gezince orada birikir; `dil.py` bunları `/tmp/dil_eksik.txt`'ye yazar.
- Çevrilenler: açılış, ayarlar, karakter yaratma, menüler, mallar, askerler, şehirler, öğretici, ufuk hikâyeleri (`oyun_84`), lordla konuşma, arka sokak reisi, düello ve meydan savaşı ekranı. uzun hikâyelerin hepsi (47; `dil_hikaye.py` `TAMAM` listesi), ana hikâye, esirler penceresi, vezir ve divan defteri. karşılaşmalar ve kamp ateşi (`oyun_65`), şehir ve yol olayları (`oyun_15`, `20`, `80`), lord sayfası, hizmet ve savaş mektupları (`oyun_78_sefer`). aile olayları, isyan eden oğul, prenses, kazanılan yoldaşlar, lordun hanımı (`en_15_aile.txt`, sınaması `dil_aile.py`), küçük oyunlar (`nasil` satırı sözlüğe `<b>` etiketiyle bütün yazılır). gizli işler, kaçak mal, sokak yolu (`en_16_gizli.txt`), krallık, diplomasi, köyler, yolculuk, mülkler (`en_17_krallik.txt`). parayla tutulan yoldaşların sohbetleri (`en_18_yoldas.txt`, sınaması `dil_yoldas.py`). lord, hancı ve tüccarla uzun sohbet, dost ve düşman defteri (`en_19_sohbet.txt`, sınaması `dil_sohbet.py`). **Çevrilmeyenler: kadınlarla (ve erkek adaylarla) sohbet, mektup ve hatıralar (`oyun_54`, `55_soz*`, `63_soz_ara`, `63_soz_mektup`, `74_soz_erkek`, `78`), çevrimiçi oyun.** Kuşatma, şehir savunması, liman ve deniz sayfası çevrildi (`en_14_kusatma.txt`); deniz ayrı sayfadır, dil dosyalarını `deniz/index.html` başındaki küçük betik yükler. Sınamaları `kaynak/test/dil_kusatma.py` ve `kaynak/test/dil_deniz.py`. Tuvalde satıra bölünen söz bölünmeden önce `__dil.cevir`'den geçirilir. Bu yüzden düğmede "beta" yazar.
- Test: `python3 kaynak/test/dil.py [en boy]`.
- Kişi karşı cinstense zamir `«she|he»` yazılır (ilki oyuncu erkekken, ikincisi kadınken). Adların sırası değişirse İngilizcede `{1}`, `{2}`. Hikâye çevrilince adı `kaynak/test/dil_hikaye.py` `TAMAM` listesine eklenir; bu sınama her bölümü iki cinsiyetle kurup çevrilmemiş cümleyi söyler (`--hepsi` durumu sayar). **Türkçe hikâye cümlesi değişince `kaynak/dil/en_11_hikaye.txt`'teki karşılığı da değişmelidir**, yoksa o cümle Türkçe görünür.
- Olayların sınaması `kaynak/test/dil_olay.py` (her olayı kurar, bütün cevaplarını dener) ve `kaynak/test/dil_rastla.py` (`oyun_65`). Yeni olay yazınca ya da cümlesi değişince karşılığı `kaynak/dil/en_13_olay.txt`'e yazılır. Sözlükte tırnak ya da parantezle başlayan cümlenin baştaki işareti yazılmaz.
- `DIL=en python3 kaynak/test/<sınama>.py` ortak70 sınamalarını İngilizce yürütür, çevrilmemiş yazıları `/tmp/dil_topla/`'ya yazar. Yazıyı `inner_text` ile okuyan denetimler İngilizcede ✗ verir, bu hata değildir. Uzun metin için `kaynak/dil/numara.py`.

## İzle-kazan reklamları (Ömer istedi, 26 Aralık; yeni özellik olduğu söylendi, onayladı)
- `oyun_95_reklam.js` (`window.__rk95`), en son yüklenir. **Şimdilik deneme reklamıdır, mağaza sürümünden önce gerçeği bağlanır:** yalnız `__rk95.saglayici` (`hazir()`, `goster(yazı, bitti)`) değişir, ağ isteği yalnız orada olur. Tarayıcı sürümünde AdMob çalışmaz.
- Üç yer: yorgunluk kartı `#tk238k` (+40 enerji, 10 gerçek dakikada bir, `S.rk95.e`), savaşta yaralanma, savaş sonucu (ganimet +%50 ya da kaybın %30'u; savaş başındaki ordu `S.savas.rk0`). Bir savaşta tek ödül (`S.savas.rk95`).
- Reklam yalnız düğmeyle açılır; kendiliğinden çıkan reklam ve afiş yok. Hikâye, sohbet, harita, savaş ve düello içine konmaz. Nam, beceri, hikâye sonucu reklamla verilmez. Öğreticide ve internet yokken düğme görünmez.
- **Reklamsız sürüm** (Ömer, 26 Aralık): Ayarlar › Reklamsız sürüm (`AYAR.rk`, `oyun_35`; sayfa `__rk95.sayfa()`). Alan, aynı ödülleri aynı sınırlarla izlemeden alır, internet gerekmez. Şimdilik **deneme mağazasıdır**, mağazadan önce yalnız `__rk95.satici` (`sahip, fiyat, al, geriYukle`) değişir. Sahiplik oyun kaydına yazılmaz, mağazadan okunur; deneme izi (`tlh_rksiz_deneme`) gerçek satıcıda okunmaz. "Satın alımı geri yükle" düğmesi kaldırılmaz (Apple ister).
- Test: `python3 kaynak/test/reklam95.py [en boy]`.
- **Günün hediyesi** `oyun_96_hediye.js` (`window.__hd96`, durum `S.hd96`): şehir ekranındaki düğme, gerçek günde bir (gün hem kayıtta hem `tlh_hediye_gun`'da). Dokuz gün 20–60 akçe, onuncuda Altın Varis Kılıcı (kalite 45, `w.hd`; `w.us` yazma, o düelloda güç verir). Kılıcın farkı yalnız görünüştür: altın resim (`kart/usta/altin.webp`, Ömer'in çizimi) ve düelloda altın iz (`oyun_31` `altin`). **Pay-to-win yok** (Ömer): reklam ya da para güç satmaz, para vermeyen aynı şeyi izleyerek alır. Test: `python3 kaynak/test/hediye96.py [en boy]`.

## Derinlik (paralaks) ve küçük animasyonlar (Ömer, 26 Aralık: "her tarafa uygula")
- `oyun_98_derinlik.js` (`window.__dr98`), en son yüklenir; verisi `oyun_98_harita.js` (`DRN98`) ve `kart/derinlik/{d,h,i}0.webp` (derinlik, hareket, ateş). **Yalnız görünüştür.** Tek WebGL tuvali o an ekranda olan mekân resminin (`SEC` listesi) üstüne taşınır; alttaki düz resim durur, harita yoksa ya da bir şey yüklenmezse o görünür.
- Yeni mekân resmi gelince haritası üretilir: `python3 kaynak/gorsel/derinlik.py <MiDaS model-small.onnx>` (model repoda değildir), sonra `yayin.py`. Yeni bir yerde mekân resmi gösterilince seçicisi `SEC`'e, kendi sahnesini çizen yeni tam ekran pencere `TAM`'a eklenir.
- Kar, yağmur, yaprak, toz, duman, kıvılcım, kuş, yıldız resmin adından ve haritasından seçilir (`huy()`). "Animasyonlar" kapalıysa ya da efekt kalitesi düşükse çalışmaz, ortadaysa uçuşan parçalar yoktur. Telefon yetişemezse önce çözünürlük iner, sonra kapanır.
- `.drn98` tuvalindeki `opacity:.999` kaldırılmaz: tarayıcı opak tuvali kestirmeden basınca lordla konuşmada resmin yarısı siyah kalıyordu. Öndeki kişiler CSS `translate` ile kayar, `transform`'a dokunulmaz.
- Düello aynı haritayı kendi tuvalinde kullanır (`oyun_31` `derKur`).
- Test: `python3 kaynak/test/derinlik98.py [en boy]`.

## Ayakta duran kişiler (Ömer istedi, 27 Aralık; yeni özellik)
- `oyun_99_boydan.js` (`window.__bd99`): konuşma ekranında (`.boy68`) çerçeveli portre yerine kişi boydan durur. Resimler `por/boy/<portre adı>.webp`; listede olmayan ya da resmi inmeyen kişi eskisi gibi portredir. Yalnız görünümdür. Portreyi (480×560) büyütme kuralı sürüyor, bu figürler ayrı ve daha büyük çizimdir.
- İkinci paket (27 Aralık): 196 kişi daha kodla yapıldı, `rol_saf_pehlivan` dışında herkesin figürü var. Betikler `kaynak/gorsel/boydan/ikinci/`. Genç duran yüzler sade ve kapalı giyinir, değiştirme.
- Yeni figür: dosyayı `docs/por/boy/`'a koy, `python3 kaynak/gorsel/boydan/liste.py`, sonra `yayin.py`. Kalanların listesi ve yapılış yolu `kaynak/gorsel/boydan/OKU.md`.
- **Ev hâli** `oyun_99_evhali.js` (`window.__evh99`; Ömer, 27 Aralık, yeni özellik): evlenilen hanım evdeki sohbette ev kıyafetiyle durur, eve girince evin ilk ekranında öyle karşılar (`kars()`, `oyun_83`), lordun hanımı gizli buluşmaya öyle gelir (`oyun_79_salon` `AC.ev`). Her hanımın dört kıyafeti vardır (`por/boy/<ad>_ev1…4.webp`), üç günde bir değişir; huyu bellidir (`C` cesur, `U` utangaç; karşılama sözleri ona göre). Yalnız görünümdür. Listede olmayan 50 hanım (yüzü genç duranlar ve peçeli olan) bilerek yoktur, eklenmez; kıyafetler zarif kalır. Yapılışı `kaynak/gorsel/boydan/evhali/OKU.md`. Sınama `kaynak/test/evhali99.py`.
- `oyun_99_canli.js` (`window.__cp99`; motor `oyun_99_canli_motor.js`, ölçüler `oyun_99_canli_veri.js`): konuşma ekranında boydan figürün yüzü canlanır, söz ağzıyla birlikte akar (hız Ayarlar → Oyun). Kıyafet ve gövde çizimdeki gibi kalır, değiştirme (Ömer, 27 Aralık). Olay ve hikâye ekranında (`.olfs`) da canlıdır (Ömer, 27 Aralık; kapatmak için `HIKAYE=0`). Sınama `kaynak/test/canli99.py`, yeni figür ekleme `kaynak/gorsel/canli/OKU.md`. 639 kişinin hepsinin ölçüsü var. Ev kıyafetlerinin (756 figür) ölçüsü ayrı `oyun_99_canli_veri_ev.js` ve `por/boy/derin_ev.webp`'dedir; eve girince karşılayan eş (`.kar99>.fg99`) de konuşur. Ev kıyafeti yeniden çizilirse ölçüsü de yenilenir (`kaynak/gorsel/canli/OKU.md`). Ölçüsü olmayan kişi düz figürdür.
- `oyun_99_sahne.js` (`window.__ks99`): konuşma ekranının katmanları: arkada mekân, ortada kişi, önde eşya (`.boy68>.on99`, resimler `kart/on/`). Yalnız görünümdür. Eşya kişinin değil mekânındır. Masa mekân resminin içindeyse (`YERLI`) resim, kişi o masanın arkasında kalacak yere kaydırılır; değilse (`KOY`) eşya öne konur. Hükümdar üç günde bir taht önü, masa başı ya da salonda karşılar (`sec`). Kişinin ışığı mekânın renginden gelir. Kayma `oyun_98_derinlik` `kisiBul`'dadır, resmin yeri `data-r99` ile verilir.
- **Mizaç** (`oyun_99_canli` `MZ`, `KUR`, `mizacSec`; Ömer, 27 Aralık): kişinin dururkenki yüzü ve konuşma temposu rolünden gelir (resim adı, unvan, `p.tip`, sonra addan). 13 mizaç vardır; yeni rol `KUR`'a eklenir. Cümlenin duygusu üstüne biner.
- **Vakit** (`oyun_99_sahne` `vakit`, `karart`; Ömer, 27 Aralık): oyunda saat yoktur, günün vakti `S.gun`'dan çıkar (o gün her yerde aynı; yarısı gündüz, çeyreği akşam, çeyreği gece), yolda `__gece37`'den. Yalnız görünüştür. `.vk99` çarpma katmanıdır; ateş ve mum (`MUM`) çevresi aydınlık kalır. Gece çizilmiş resimler `GECE`, açık yerler `ACIK` listesindedir. Sınamada `__ks99.vakitSabit=0|1|2`.
- Kuşbakışı şehir resimlerinde kişi mazgalın ardındadır (`mazgal`); Venedik pazarı konuşmada `yer/liman_ven`'dir.
- Ömer'in 27 Aralık çizimleri: ön eşya `tezgah`, `mazgal`, `cit`, `kamp`; göz hizasından mekân `arka/pazar_{ita,mos,leh}`, `arka/kapi_{dogu,bati,saf,mos,ven}` (konuşmada `YERINE` tablosuyla kuşbakışı resmin yerine geçer; şehir ekranı eski resmi kullanır). Kesim `kaynak/gorsel/onesya/dokuz.py`.
- Gizli iş ve ev içi resimleri (Ömer, 27 Aralık): `arka/mahzen` (kaçakçı, kaçak mal), `arka/cete_ini` (reisle konuşma), `arka/kacak_iskele_gece` (Kaçak kayığı), `arka/ev_{kucuk,kosk,yatak,calisma}_{dogu,bati}`. Hangi ev resminin çıkacağını yalnız `evR()` (`oyun_68`, `__fon68.ev`) seçer; ev ekranının başlığı da onu okur (`oyun_32` `resimler`). Konaklarda eski `yer/ev_<krallık>` kalır. Mahzen ve ine gece perdesi inmez (`GECE`). On resmin ikinci hâli vardır (`…2.jpg`); hangisinin çıkacağını şehrin adı belirler (`__fon68.ces`), CSS'e elle yazılan resim de `ces()`'ten geçer. `kumar_gece` (Yüzük oyunu), `sahte_oda_gece` (sahte belge), `muhbir_gece` (muhbir penceresi).
- Derinlik atlası 256 kareyi geçti: `d1/h1/i1.webp` açıldı, `derinlik_ek.py` ikisini de yazar.
- Yeni ön eşya: saydam webp'yi `docs/kart/on/` ve `www/kart/on/`'a koy, `E` tablosuna yaz (son iki sayı: kişinin durduğu x, masanın arka kenarı y), `sw.js` listelerine ekle. Kesim betikleri `kaynak/gorsel/onesya/`. Sınama `python3 kaynak/test/sahne99.py [en boy]`.
- **Soytarı Alperen** `oyun_99_alperen.js` (`window.__al99`, durum `S.al99`; Ömer'in ev arkadaşı, 27 Aralık): yalnız oyuncunun kendi şehrinde, girerken ya da haritaya çıkarken kapıda konuşur. İlk şehir alınana kadar ve başkasının şehrinde hiç çıkmaz (Ömer'in kuralı). Olağan söz en sık 7 günde bir, önemli haber (komplo, yenilgi, taç, kuşatma, öfke) 2 gün sonra; görülen söz bir daha gelmez. Söyledikleri gerçek değerlerdir. Resmi `por/boy/x_alperen.webp`, yüz ölçüsü kendi dosyasındadır (`hazir.py` yeniden çalışsa da kaybolmaz). Sınama `kaynak/test/alperen99.py`.
- **Vakanüvis Ömer** `oyun_99_vakanuvis.js` (`window.__om99`, durum `S.om99`; Ömer'in kendisi, 27 Aralık): en sık 30 günde bir handa, çarşıda, cenkten sonra ya da yolda çıkar, her sahne bir hayatta bir kez. İlk karakter ölünce miras geçtikten sonra Vefat Kaydı'nı kendisi okur, sonraki ölümlerde yalnız kâğıt gelir. Defterdeki her satır gerçek kayıttır (cenk, şehir, evlilik, evlat, para); tutulmayan şey yazılmaz. Başka kart açıkken bekler, Alperen'le aynı gün çıkmaz. Sınama `kaynak/test/vakanuvis99.py`.
- **Ev halkı ve hikâye kadınları** `oyun_99_kadin.js` (`window.__kd99`, durum `S.kd99`), metinler `oyun_99_soz_kadin.js`; 27 kadın, çizimler Ömer'in (27 Aralık, yeni özellik, onayladı). Dokuz krallığın birer kâhyası oyuncunun kendi (kiralık olmayan) evinde karşılar, eş evdeyse çıkmaz; 18 kadın handa, pazarda ya da haritada en sık 21 günde bir çıkar ve `__yt78.izin(15)` sorar. Biten hikâye tekrar çıkmaz, yarıda kapatılan sonra baştan gelir. `dv` ile günler sonra devamı ya da mektubu gelir; Gülfem ile Dadı Safiye (`iz.boncuk`), Gerda ile Halina, Bogna ile Jadwiga, Emine ile Aybike birbirine bağlıdır. Etki yazıları `etki()`'nin gerçekten değiştirdiğidir, metne elle sayı yazılmaz. Önlerine ön eşya konmaz (`oyun_99_sahne` `x_kd_`): ellerindeki eşya görünsün. Kıyafetler kapalı ve zariftir; geceliğe benzeyen, yırtmaçlı ya da genç yüzlü çizim kullanılmadı, eklenmez. İngilizcesi `kaynak/dil/en_z_kadin.txt`'tedir; Türkçe cümle değişirse karşılığı da değişmelidir, kadın oyuncunun `CEV` hâlleri (beyim→hanımım) ayrıca yazılıdır; sınaması `python3 kaynak/test/en_kadin99.py`. Çizimi kesen betikler `kaynak/gorsel/kadin/`. Sınama `python3 kaynak/test/kadin99.py [en boy]`. Öteki sınamalarda `__kd99.kapali=1`'dir (`ortak70` `kur`).
  Portre motorunun yüzeyi genişletildi (`ex-1000*r`): yüzden uzağa taşan tepsi ve sepet kırpılıyordu.
- **Panayır ve Gezgin Kumpanya** (Ömer, 27 Aralık) `oyun_99_panayir.js` (`window.__pan99`, durum `S.pan99`): yılda iki kez, bahar ve güz ortasında 12 gün; 30 gün önce duyurulur. Yeri en az kuşatılmış şehirlerden, oyuncuya yakın 12'sinden biridir; kuşatma altındaysa başka şehre kayar. Kuşatmalar `S.pan99.kus` içinde sayılır (sayım bu parçayla başladı, eski kayıtta sıfırdan gider). Yeni bir kuşatma yolu eklenirse `kusatmalar()`'a da konur.
  Sahne ayrı sayfadır: `tiyatro/index.html` elle düzenlenmez, kaynağı `kaynak/tiyatro/` (metinler `oyun.js`), üretimi `python3 kaynak/tiyatro/kur.py`, sonra `yayin.py`. Tek çizim motoru vardır, konuşana geçer (beş motor iPhone'da kişiyi kaybediyordu). Sınama: `python3 kaynak/test/panayir99.py [en boy]`.
  Alperen, Vakanüvis Ömer, panayır ve tiyatronun İngilizcesi `kaynak/dil/en_20_kumpanya.txt`'tedir; sınaması `python3 kaynak/test/en99.py` (her cümleyi iki cinsiyette dener). Tiyatro sayfası çeviriyi oyundan alır (`__pan99.sahne.cevir`). Portre motorundaki büzülme (`kY*1.25`) gerçek harf değerleriyle on yüzde denendi, bozulma yok, değiştirilmez.

## Para ve birlik ayarı, ikinci tur (Ömer onayladı, 28 Aralık)
- Dörtten çok mülkün freni tek yerdedir: `mulkFren()` (`oyun_04`). Mülk ekranı, mülkün toplamı, haftalık rapor ve kese aynı payı kullanır; başka yerde ikinci kez kırpma.
- Demir 20 şehirde üretilir (`oyun_51`, `BOL.demir`), nalın değeri 59'dur. Mal bir şehirde tükenince fiyat tavanda kalır: yalnız üretimi artırmak işe yaramaz, üreten şehir sayısına bak.
- Deniz kervanı zayıf değildir: korsanla ilgilenilirse yılda 27-34 bin (kara kervanı 18 bin), ilgilenilmezse gemi kaybedilir. Ölçerken `S.lm87.t` tehdidini hesaba kat.
- Venedik zırhlı fantisi `can:1.2, vur:1.12` (`oyun_43`). 100 kişilik ölçüde Osmanlı ordusuna konunca en zayıf parçaydı.
- Şehir gelirinin çokluk freni şehir başına %1,5'tir (`mulkGelir`, `oyun_04`; önce %3'tü). %3'te 12 şehirden sonra gelir düşüyor, 25 şehir 5 şehirden az kazandırıyordu.
- Korsanın süresi en yakın limana yol + 4 gündür (en az 10; `yolSure`, `oyun_87`), son üç günde ikinci haber gelir.
- Alman ordusu ölçüldü, bilerek değiştirilmedi: eşit güçte her taktikle yenilir, 1,6 kat güçlüyken piyade ağırlıklı ordu (atlısız, bekle sonra yüklen) yener. Atlı ağırlıklı ordu kaybeder.
- Oyunun başı ölçüldü, değiştirilmedi: aklı başında tüccar ilk ay ~1.100, birinci yıl ~4.500, ikinci yıl ~10.000 akçeye varır; 10 acemi 10 haydudu yener.

## Pazar ve banka düzeltmeleri (28 Aralık)
- `topFiyat` (`oyun_02`) düğmede yazan toplamdır; `al()` ve `sat()` ile aynı fiyatı, toptan payını, yeteneği ve gümrüğü kullanır. Fiyat kuralı değişince burada ayrıca formül yazma.
- Banka ekranını `bankaMenu` (`oyun_27_ek`) çizer: yatır, çek, kendi bankan, tefecilik (sermaye, mektuplar, borçlular), lorda borç, iltizam. **Menüye bağlanmayan düğme oyuncuya görünmez:** para çekme ve tefecilik bu yüzden bir süre hiç açılamadı. `oyun_08` ve `oyun_14`'e yeni banka işi eklenirse buraya da eklenir.
- Kendi bankasının kârı `bankaKar`, büyütme bedeli `bankaBuyutBedel` (`oyun_08`, dışarıya `__bk85`). Şehri oyuncunun kendisi alırsa banka ve mevduat yerinde kalır.
- Tefecilik sermayesi servete ve hazine masrafına sayılır.

## Krallık (28 Aralık)
- Krallık › Özet ekranını `oyun_99_krallik.js` (`window.__kr99`) çizer; kural içermez, eski `krallikHTML` bölümlerini başlığına göre kutulara dağıtır. Yeni bölüm h4 ya da h5 başlıkla eklenirse kendi kutusu olur. Acil işler (kuşatma, koalisyon, komplo, talep) en üstte durur.
- Kuşatma kuralı `krlKusatBasla` (`oyun_04`): yeni alınan şehre 45 gün gelinmez, bir devlet aynı anda tek şehri kuşatır, iki kuşatma arası en az 20 gün; tek ve iki şehirli beye gelen ordu küçüktür. Ekranda yazan güç `kusatGuc(c)`'dir, ordu bunu aşmaz. İki yıl başıboş ölçüm: 5 şehir, 180 garnizon, valili → 2-4 şehir kalır.
- Vergi anahtarları `dusuk`, `orta`, `yuksek`'tir (`az` diye anahtar yoktur, oyunu bozuyordu).
- `oyun_06`'daki harita tıklaması yalnız `data-a` taşımayan `[data-c]` ve `[data-y]` öğeleridir: `data-a` düğmesinde `data-c` olabilir.
- Bulunduğun şehri kuşatma ve kale görevinin kuşatma düğmesi haritadaki şehir menüsündedir (`oyun_36` `kus()`); eski alt kâğıt (`.harsheet`) yalnız başka yer seçiliyken görünür, oraya tek başına düğme konmaz. Kuşatmadan önce yazılan savunan sayısı `kusSavunan()`'dan geçer (×1,4).
- Kendi şehrinde Saray menüsünde "Konuş" yerine "Şehri yönet" durur (`oyun_27_ek`, `krlGit`).
- Bina menüleri (`m285/m286/m288`) ham paneldeki düğmeleri gizler: panele yeni düğme eklenince menüden ulaşıldığı denenir.
- **Yeraltı (baronluk) ekranı** `oyun_99_baron.js` (`window.__br99`; Ömer, 28 Aralık: "arka sokaklarda baronluk, krallık ekranı detaylı işlensin"): kural içermez. Çetesi olan ama şehri olmayanın alt menüsünde Krallık yerine Yeraltı durur (`yerAlti()`, `oyun_20`), şehir sahibi Krallık › Yeraltı'nda bulur, kendi çetesinin arka sokağında da kapısı vardır. İsyanın şartı ve gücü iki ekranda birdir (`__baron138.ek`, `sartI`): 10 adam, öfke 50, silah 40, aranma en çok 80, can 40 üstü.
