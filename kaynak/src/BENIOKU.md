# The Last Heir — kaynak
- Asıl kaynak bu klasör. `tg.html` buradan üretilir: `python3 src/derle.py`
- Parça sırası `SIRA.txt` içinde. Yeni modül: yeni dosya ekle + SIRA.txt'ye (999_son.html'den önce) yaz.
- Kayıt defterleri: `SEHIR_EK` (şehir butonları), `PANEL_YAP` / `PANEL_EK` / `PANEL_ON` (mekân içerikleri).
- Testler: `bash test/hepsi.sh` (önce derler; birim testleri + tarama + bekçi). Yeniden düzenlemede ayrıca:
  `python3 test/aynilik.py eski.html tg.html` (mekân içerikleri birebir aynı mı).
