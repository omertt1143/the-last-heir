# The Last Heir — Claude için proje notları

Telefon için tek dosyalık, Bannerlord esinli, açık uçlu metin RPG'si (dönem: 1550'ler).
Çıktı tek bir HTML dosyasıdır: `kaynak/tg.html` (~3.76 MB).

## Çalışma usulü

**Ana iş artık çevrimiçi mod.** Hikâye modu olduğu gibi kalır ve yalnızca hata düzeltmesi alır.
Ortak oyun kuralları (savaş, düello, ticaret, kervan, turnuva) sunucuda da çalışabilsin diye ekran kodundan ayrılacak.
Hikâye modu için yeni bir şey istenirse önce "bu yeni özellik, hata değil" diye uyar, sonra bekle.

## Komutlar

```bash
python3 kaynak/src/derle.py        # kaynak/src/*.js → kaynak/tg.html  (SIRA.txt sırasıyla)
bash test/hepsi.sh                 # 12 birim testi + sweep + bekçi (önce kendi derler)
python3 hazirla.py                 # tg.html → www/ + docs/ (uygulama kabuğu + sw sürümü)
```

Testler `/home/claude` altında `src/`, `test/` ve `tg.html` bekler (yollar `hepsi.sh` içinde sabit).
Depoda bunlar `kaynak/src`, `kaynak/test`, `kaynak/tg.html` olduğu için önce bağ kur:

```bash
ln -sfn "$PWD/kaynak/src" /home/claude/src
ln -sfn "$PWD/kaynak/test" /home/claude/test
cp kaynak/tg.html /home/claude/tg.html
mkdir -p /tmp/sim196                       # yoksa sim kayıtları sessizce yazılmaz
```

`hazirla.py` oyunu `<depo>/../tg.html` adresinde arar: çalıştırmadan önce
`cp kaynak/tg.html /home/claude/tg.html` gerekir. Kendisi `docs/`'u silip `www/`'dan yeniden üretir.

## Her değişiklikten sonra çalıştırılacak testler

| Test | Beklenen |
|---|---|
| `bash test/hepsi.sh` | 12/12 ✓ |
| `python3 test/bekci.py /home/claude/tg.html 414 794` | 95 ekran · 0 hata |
| `python3 test/bekci.py /home/claude/tg.html 414 736` | 95 ekran · 0 hata |
| `python3 test/eski_kayit.py` | 0 sorunlu |
| `node test/sim196.js <0-9> 30` | `nan {}`, `hata {}`, `cerr {}` |
| `python3 test/konusma_tara.py` | tarama temiz |

## Mimari

- `kaynak/src/NNN_ad.js` — numaralı modüller, sırası `kaynak/src/SIRA.txt`. Derleyici bunları birleştirir.
- **Sonraki modüller öncekileri bilerek ezer** (monkey-patch). Bu mimarinin kendisidir, hata değil.
- Yeni modül: `209`'dan sonra, `202_donem_tazele`'den önce. `202` sonda kalır.
- Kayıt defterleri: `SEHIR_EK` (şehir düğmeleri), `PANEL_YAP` / `PANEL_EK` / `PANEL_ON` (mekân içerikleri).
- **Motor / dönem ayrımı:** çekirdek sistemler (savaş, kuşatma, şehir, düello) dönem içeriğinden ayrıdır;
  dönem verisi `window.DONEM` paketlerinde (`d1550`). Yeni dönem eklenebilsin diye bu ayrım bozulmamalı.
- Kayıt göçü `gocEt23()` (eksik alanlara varsayılan) ve `yukle()` içinde yapılır.

## Değişmez kurallar

- Oyuncu kendi çıkmadıkça hiçbir olay onu başka yere götürmez.
- Tek ekran: hiçbir yerde kaydırma yok, uzun içerik `‹ 1/3 ›` sayfalanır. Yanlamasına kayan menü/sekme yok.
  Yalnızca Pazar dikey kayabilir.
- Aynı anda tek pencere açık olur.
- Üst çubukta sadece akçe, nam, ordu, erzak.
- 736 px'te bile taşma olmaz (bekçi 736 ve 794'te sınanır).
- Eski kayıtlar her zaman açılır.
- Hile menüsü ve hazır kayıtlar yok. `197_hazir_kayit.js` ve hile modülü `SIRA.txt` dışıdır; geri eklenmez.
- Zar yok: sonucu beceri belirler.
- Nam azalmaz; kötü işler korku, lord ilişkisi ve halkın gönlü üzerinden karşılık bulur.
- Hikâye modu çevrimdışı oynanabilir kalır: harici yazı tipi veya CDN yok. Ağ isteği yalnızca çevrimiçi modda ve bulut kaydında yapılır.
- Öğretici yalnızca yeni oyunda çıkar ve sürdüğü sürece oyun kolaydır.

## Tuzaklar

- `derle.py` bütün `font-size:Npx` değerlerini 7 basamaklı tek ölçeğe oturtur (8.5–31 px arası).
  Yeni kodda hangi boy yazılırsa yazılsın en yakın basamağa iner.
- Node testleri (`sim196`, `dgn`, `d34`…) `setTimeout`'u boşa alır. Düello fazlarını zamanlayıcı ilerlettiği için
  bu testlerde düello ilerlemez ve `takil: duello` görünür — **bot kısıtı, oyun hatası değil.**
  Düelloyu gerçekten sınamak için Playwright ile gerçek tarayıcıda oyna.
- Artifact 512/512 dosya ile dolu. Yeni görsel eklenemez; mevcut atlaslara (`kart/`, `savas/`, `alanlar.webp`) girer.
- Artifact'taki `index.html`, `kaynak/tg.html` ile birebir aynıdır; küçük düzeltmeler `edit_version` ile yamanır.
- Yayın sırası: `derle.py` → testler → `hazirla.py` → commit + push → artifact yaması.

## Dosya yapısı (güncel)

Oyun kodu artık parçalı: `index.html` yalnızca `<script src="js/oyun_NN.js">` etiketlerini yükler;
kod `js/oyun_01.js … oyun_26.js` içindedir (aynısı `docs/js/` ve `www/js/` altında). Düzeltme yaparken ilgili
parçayı düzenle ve **aynı değişikliği üç kopyaya da uygula** (kök, www, docs). `hazirla.py` ve `kaynak/src`
eski tek dosyalı düzene aittir, canlı oyunu üretmez; kullanma.
Parçalar sıralıdır ve birbirinin işlevlerini kullanır; sırayı ve etiketleri değiştirme.
