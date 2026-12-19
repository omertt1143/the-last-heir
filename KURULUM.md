# The Last Heir — Uygulama kurulum rehberi

Bu klasör oyunu **iPhone ve Android uygulamasına** çeviren hazır projedir (Capacitor). Mac gerekmez: derleme **Codemagic** bulutunda yapılır.

## Klasörde ne var?

| Dosya | Ne işe yarar |
|---|---|
| `www/` | Uygulamanın içindeki oyun (index.html), ikonlar, çevrimdışı önbellek |
| `docs/` | Aynı oyun; GitHub Pages ile iPhone'da hemen denemek için |
| `resources/` | Uygulama ikonu (1024 px) ve açılış ekranı (2732 px) |
| `capacitor.config.json` | Uygulama adı ve kimliği: **The Last Heir · com.thelastheir.game** |
| `codemagic.yaml` | Bulut derleme tarifleri: Android APK, Google Play AAB, iOS TestFlight |
| `uygulama_kabugu.js` | Uygulamaya özel davranışlar: Android geri tuşu, arka plana geçince kayıt, durum çubuğu |

## Adım 1 — Kod deposu (ücretsiz, telefondan yapılabilir)

1. github.com'da hesap aç.
2. Sağ üstteki **+ › New repository** ile `the-last-heir` adında boş bir depo oluştur (Private olabilir).
3. claude.ai › Ayarlar › Bağlayıcılar (Connectors) › **GitHub**'ı bağla. Sonra Claude'a "depoyu oluşturdum" de; dosyaları o yükler.

## Adım 2 — iPhone'da hemen dene (ücretsiz, mağaza yok)

1. GitHub'da depo › **Settings › Pages** › Source: *Deploy from a branch* › Branch: `main`, klasör: `/docs` › Save.
2. Birkaç dakika sonra adres çıkar: `https://KULLANICIADIN.github.io/the-last-heir/`
3. iPhone'da **Safari** ile aç › Paylaş düğmesi › **Ana Ekrana Ekle**.
4. Ana ekranda The Last Heir ikonu çıkar; tam ekran açılır, bir kez açıldıktan sonra **internetsiz** de çalışır.

## Adım 3 — Android deneme APK'sı (ücretsiz)

1. codemagic.io › **GitHub ile giriş** › `the-last-heir` deposunu ekle.
2. Workflow olarak **Android deneme APK**'yı seç › *Start new build*.
3. 10–15 dakika sonra `app-debug.apk` iner. Android telefona kopyala, "bilinmeyen kaynaklardan yükleme"ye izin ver, kur.

## Adım 4 — Google Play (tek seferlik 25 $)

1. play.google.com/console'da geliştirici hesabı aç.
2. Codemagic › Teams › **Code signing identities › Android keystores** › *Generate keystore* › adı `tlh_keystore` olsun. **Bu anahtarı kaybetme**: güncellemeler hep onunla imzalanır.
3. Workflow **Android Google Play (AAB)** › derle › çıkan `.aab` dosyasını Play Console › Yeni uygulama › İç test kanalına yükle.

## Adım 5 — App Store (yılda 99 $, Mac gerekmez)

1. developer.apple.com'dan Apple Developer Program'a katıl.
2. App Store Connect › Kullanıcılar ve Erişim › **Entegrasyonlar › App Store Connect API** › anahtar oluştur (rol: App Manager).
3. Codemagic › Teams › Integrations › **Developer Portal** › bu anahtarı `tlh_app_store` adıyla ekle.
4. App Store Connect'te yeni uygulama oluştur, paket kimliği: `com.thelastheir.game`.
5. Codemagic'te **iOS App Store / TestFlight** workflow'unu çalıştır. Derleme bitince TestFlight'a kendiliğinden gider; iPhone'una TestFlight uygulamasıyla kurarsın.

## Güncelleme nasıl olur?

Oyunda bir şey değişince Claude `python3 hazirla.py` ile `www/` ve `docs/` klasörlerini yeniler ve depoya yükler. Sen Codemagic'te yeniden derlersin. iPhone'daki ana ekran sürümü kendiliğinden güncellenir.

## Bilmen gerekenler

- **Kayıtlar telefonda** tutulur. claude.ai'deki bulut kaydı uygulamada yoktur. Yedek için oyundaki **Ayarlar › Kaydı dışa aktar (kod)** kullanılabilir.
- **Hile menüsü ve hazır kayıtlar kaldırıldı** (17 Aralık 2026). İlgili modüller `SIRA.txt` dışında tutulur, derlemeye girmez.
- **Mağaza için ayrıca gerekecekler:** gizlilik politikası sayfası, ekran görüntüleri (6,7" iPhone ve Android telefon), kısa ve uzun açıklama, yaş derecelendirmesi anketi. Oyunda kan, kumar (bahis) ve yasak ilişki temaları var; Apple ve Google bunları sorar, büyük ihtimalle 12+ / 16+ çıkar.
- **Paket kimliği** (`com.thelastheir.game`) mağazaya ilk yüklemeden sonra değiştirilemez. Kendine ait bir alan adın varsa (ör. `com.senadin.thelastheir`) şimdiden söyle, değiştirelim.
