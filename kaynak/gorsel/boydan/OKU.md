# Boydan figürler: nerede kaldık

- Oyunda: `docs/por/boy/<ad>.webp` ve `www/por/boy/` (584x776, saydam). Gösteren kod `js/oyun_99_boydan.js`.
- Yapılmayanlar: `YAPILMAYANLAR.txt`. Yeni figür gelince `python3 kaynak/gorsel/boydan/liste.py`, sonra `python3 kaynak/yayin.py` ve sınamalar.

## Kalanlar için yol (kodla, kredi harcamadan; Ömer'in kararı)
1. Portreyi `docs/por/<ad>.jpg`'den al. Başı biraz dönükse LivePortrait ile karşıya çevir (`cevir.py`, `donus.py`).
2. **Gövdeyi `docs/por/boy/` içindeki hazır figürlerden seç** (cinsiyet, yaş, millet, rütbe ve kıyafeti en yakın olan; saçı omza düşmeyen figür daha temiz olur). Bu yöntem planlandı, henüz denenmedi. Eski yöntem oyunun `kart/yz/kiy*.webp` kıyafetlerini kullanıyordu (`uret.py`, ayarları `g4`–`g8.py`), sonucu daha sadedir.
3. Portrenin başını (saç, başlık, sakal; boyun ve kumaş hariç) gövdeye yüz boyuna göre oturt. Boyun ve ellerin tenini yüze, kumaşı portredeki renge boya; sırma ve beyazı boyama.
4. Çıktı 584x776 saydam webp, yüz öteki figürlerle aynı boyda (alın–çene 112 px, `oyunluk.py`).
5. Önce 5–10 kişi yapıp Ömer'e göster. Dikiş, renk farkı, omuz kayması, boşluk olanı kullanma.

Yasak: portrenin alt kenarındaki kumaşı aşağı uzatma, aynalama, bulanıklaştırma. Uzun örgü, tül ve çocuklarda sonuç kötüyse zorlamadan listesini ver.

## Betikler
Çalışma klasörü `/home/claude/is` varsayılmıştır, yollar içlerinde sabittir. `kesim.py` 3x3 sayfadan figür keser, `oyunluk.py` ölçüyü eşitler, `topla.py` ve `bak.py` göz denetimi içindir.
Repoda olmayanlar: `m/isnet.onnx` (arka plan), `m/r34.onnx` (yüz bölgeleri), `m/yuz.task` (mediapipe face landmarker), `lp/` (KlingAIResearch/LivePortrait ve ağırlıkları), `n3.json` (mediapipe yüz noktaları, `donus.py` `nokta()` ile yeniden çıkar).
İki kesim işini aynı anda çalıştırma, 8 GB bellek yetmiyor.
