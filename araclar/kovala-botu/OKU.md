# Kovalama botu (yalnız araç, oyuna girmez)

Haritadaki kovalamacayı (oyun_97) Node'da ölçer. Deneyim botunun ortamını kullanır; `AV97=1` ile oyun_97 tarayıcıdaymış gibi yüklenir.
Tarayıcıdaki gerçek süre kapısı (son olaydan 24 sn) ve yol kesenden sonraki iki temiz sefer taklit edilir.

`node olc.js <tohum> [gün=240]` · `KOK=/klon` başka dal.

Çıktı:
- `yol_asker…`: o kadar günlük gerçek yolculukta kaç kez çete peşine düştü, yakaladı, kurtuldun; `kapi` kovalamayı en çok neyin tıkadığı.
- `ordugah_asker…`: haritada dururken (ordugâh) yakında güçlü çete varsa fark edip üstüne geliyor mu.
- `av_asker…`: oyuncu çeteyi kovalayınca sonuç ve gün (tahminle birlikte).
