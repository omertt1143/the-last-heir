# Canlı portre hazırlığı (27 Aralık)

Boydan figür (`por/boy/<ad>.webp`) canlanınca resmin kendisi hiç değişmez; yalnız iki küçük veri gerekir:

- `js/oyun_99_canli_veri.js`: yüz ölçüleri (göz, kaş, ağız yeri).
- `por/boy/derin.webp`: her kişiye 60×70'lik derinlik karesi, satırda 20 kişi. Karenin sırası ölçünün son sayısıdır.

Sıra: `nokta.py` (mediapipe ile yüz noktaları → `nok.json`, 6 MB olduğu için depoya konmadı) → `hazir.py` (ölçü + derinlik) → `agizbak.py` (gerçek dudak çizgisi → `agiz.json`) → `AG=1 hazir.py`.
Bu programlar çalışma klasöründeki yollarla yazılmıştır; yeni figür gelince yolları düzeltip çalıştır. Yüzü kayan altı kişi `alti.py` ile elle merkez verilerek bulundu.
Yeni kişi eklenince herkesin karesi yeniden dizilir: veri dosyasıyla `derin.webp` HER ZAMAN birlikte güncellenir.
