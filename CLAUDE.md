# The Last Heir — Claude için proje notları

Telefon için Bannerlord esinli, açık uçlu metin RPG'si (dönem: 1550'ler).
Oyun `docs/` (GitHub Pages) ve `www/` (telefon uygulaması) klasörlerindeki `index.html` + `js/oyun_NN.js` parçalarıdır.

## Çalışma usulü

**Özellik ekleme durdu. Bundan sonra yalnızca hata düzeltme.**
Yeni bir şey istenirse önce "bu yeni özellik, hata değil" diye uyar, sonra bekle.

## Kontrol

Eski derleme araçları (`kaynak/`, `derle.py`, `hazirla.py`, testler) 21 Aralık 2026'da kaldırıldı.
Her değişiklikten sonra en az: her parça için `node --check`, `docs/` ile `www/` kopyalarının aynı olduğunu
karşılaştır, canlıda telefon boyunda (500 px) yeni oyun aç ve değişen ekranı dene.

## Mimari

- Kod `js/oyun_NN.js` parçalarındadır; `index.html` bunları sırayla yükler.
- **Sonraki modüller öncekileri bilerek ezer** (monkey-patch). Bu mimarinin kendisidir, hata değil.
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
- Oyun tamamen çevrimdışı çalışır: harici yazı tipi, CDN veya ağ isteği yok.
- Öğretici yalnızca yeni oyunda çıkar ve sürdüğü sürece oyun kolaydır.

## Tuzaklar

- Node ile yapılan bot testleri `setTimeout`'u boşa alır; düello orada ilerlemez — **bot kısıtı, oyun hatası değil.**
  Düelloyu gerçekten sınamak için gerçek tarayıcıda oyna.

## Dosya yapısı (güncel)

Oyun kodu parçalı: `index.html` yalnızca `<script src="js/oyun_NN.js">` etiketlerini yükler.
İki kopya vardır: `docs/` (GitHub Pages, canlı site) ve `www/` (telefon uygulaması). Düzeltme yaparken ilgili
parçayı düzenle ve **aynı değişikliği iki kopyaya da uygula** (docs, www). Kod değişince `docs/sw.js` ve
`www/sw.js` içindeki `AD` sürümünü değiştir, yoksa telefonlardaki önbellek eski kodu açar.
Parçalar sıralıdır ve birbirinin işlevlerini kullanır; sırayı ve etiketleri değiştirme.

Tanıtım sayfası: asıl kopya `tanitim/`, yayındaki kopya `docs/tanitim/`. Tanıtım değişince
`rm -rf docs/tanitim && cp -r tanitim docs/tanitim` ile eşitle.

Bulut kaydı (yalnız claude.ai içinde çalışan) kaldırıldı; kayıtlar cihazda ve elle yuvalarda durur.
