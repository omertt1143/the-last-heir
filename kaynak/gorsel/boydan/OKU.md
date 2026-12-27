# Boydan figürler: nerede kaldık

- Oyunda: `docs/por/boy/<ad>.webp` ve `www/por/boy/` (584x776, saydam). Gösteren kod `js/oyun_99_boydan.js`.
- Yapılmayanlar: `YAPILMAYANLAR.txt`. Yeni figür gelince `python3 kaynak/gorsel/boydan/liste.py`, sonra `python3 kaynak/yayin.py` ve sınamalar.

## İkinci paket (27 Aralık): 196 kişi kodla yapıldı, kredi harcanmadı
- Betikler `ikinci/` içindedir. `esle.py` kişi → gövde ve ayar tablosu, `yap.py` baş + gövde birleştirme, `kf.py` yüz noktası/bölge/karşıya çevirme, `hepsi.py <ad…>` üretir, `sayfa.py` göz denetimi sayfası.
- Baş, seçilen hazır gövdenin kendi başı kadar büyütülür (sabit 112 px'e indirme: kafa küçük kalıyordu).
- Kadınlarda boyun ve göğüs gövdenin kendi çizimidir, portrenin boynu yapıştırılmaz. `endam` duruş, `parla` ışık. Evlenilecekler `ask.txt`'tedir. Genç duran yüzler (`GENC`) sade ve kapalı kalır, çocuklara dokunulmaz.
- Kalan tek kişi `rol_saf_pehlivan` (portresindeki lobutlar başa karışıyor).
- Yeni 196 kişinin canlı portre ölçüsü henüz yok, düz figür dururlar (`kaynak/gorsel/canli/OKU.md`).

## Betikler
Çalışma klasörü `/home/claude/is` varsayılmıştır, yollar içlerinde sabittir. `kesim.py` 3x3 sayfadan figür keser, `oyunluk.py` ölçüyü eşitler, `topla.py` ve `bak.py` göz denetimi içindir.
Repoda olmayanlar: `m/isnet.onnx` (arka plan), `m/r34.onnx` (yüz bölgeleri), `m/yuz.task` (mediapipe face landmarker), `lp/` (KlingAIResearch/LivePortrait ve ağırlıkları), `n3.json` (mediapipe yüz noktaları, `donus.py` `nokta()` ile yeniden çıkar).
İki kesim işini aynı anda çalıştırma, 8 GB bellek yetmiyor.
