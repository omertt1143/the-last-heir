# Deneyim botu (yalnız araç, oyuna girmez)

Oyunu Node'da açar ve bir oyuncu gibi oynar: yolculuk gerçekten yürünür (mola, yol kesen, haydutla konuşma), açılan sahneler kapatılmaz, düğmesine basılır.
Her basış 2,5 sn, yeni yazı saniyede 25 harf (ekran başına en çok 25 sn), iş ve yol çubuğu gerçek süresiyle "oyuncu saniyesi" sayılır.

`node deneyim.js <tarz> <tohum> [dakika=120]` · tarzlar: yeni, tuccar, arenaci, gundelik, seferci, aile · `EL=usta|iyi|orta|acemi` düello eli · `KOK=/klon` başka dal · `DEFTER=1` para defteri.
`calistir.sh <çıktı> <dakika> "tarz:tohum ..."` hepsini koşturur (`PAR` aynı anda kaç iş).

Çıktı: ilk 10 dk / ilk saat / orta için dakikada basış, dakikada ödül, ölü an yüzdesi (iki ödül arası 2 dk'dan uzun), en uzun boşluk, en çok tekrarlanan iş ve payı,
onay ve geri basışı payı; hedeflere (500 akçe, nam, ordu, evlilik, 1 yıl…) kaç dakikada varıldığı; boş basışlar ve oyunun verdiği uyarı; hangi işte ne kadar zaman geçtiği.
Bilinen sınırlar: canlı meydan savaşı ve harita WebGL ister (node'da eski savaş açılır, haritaya tıklama yalnız şehir seçer); bot fiyatları her şehirde bilir; "har140", "cete_" boş basışları botun kendisidir.

## Yazı taraması (`tara/metin.js`)
Ekranda görünen yazıda biçim hatası arar: kalıntı (undefined, NaN, {ad}), noktalamadan önce boşluk, virgülden sonra boşluk yok, boş ya da dengesiz parantez ve tırnak, "i̇" (Türkçesiz küçük harf), çift sözcük, noktalı ondalık, çift cümle.
sim196'nın bir kopyasında `cizer()` içine `require('./tara/metin.js').denetle(ekranKey(), el('#app').innerHTML)` eklenerek çalıştırılır; bulgular `BUL` içinde toplanır.
