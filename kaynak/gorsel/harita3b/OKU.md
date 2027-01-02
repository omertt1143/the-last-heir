# 3 boyutlu haritanın resimleri (`kart/harita3b/`)

- `arazi.py` → `arazi.png` (kıyı uzaklığı, yükseklik, yol, nehir). Girdileri `/tmp/zemin.png` ve `/tmp/su.npy`, `js/oyun_29_zemin.js`'teki zemin resmi ile su maskesidir.
- `ikon.py` oyundaki çizimleri `/tmp/ik_*.png` olarak döker, `atlas.py` bunları ve `kart/harita/*.webp`'yi tek atlasa dizer: `/tmp/atlas.png` ve `uv.js`. Atlas değişince `uv.js`'teki tablo `js/oyun_29_harita3b.js` içindeki `UV` ile birlikte değişir.
