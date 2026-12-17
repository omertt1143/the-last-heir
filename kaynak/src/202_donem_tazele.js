/* ================= ADIM 202: DÖNEM VERİSİ TAZELEME =================
   Hata: 1550 dönem paketi, modüllerin yarısı yüklenmişken (ADIM 117) anlık kopya alıyordu. Dönem seçilince (her yeni oyunda)
   bu eski kopya geri yazılıyor, sonradan eklenen içerik (🏠 Evin yapısı, yeni kitaplar, yeni yapı/eşya listeleri) siliniyordu:
   "Evin" lord salonunu açıyor, sahafta bilinmeyen kitap yüzünden ekran çöküyordu. Çözüm: bütün modüller yüklendikten sonra kopyayı yeniden al.
   Bu dosya derleme sırasında hep EN SONA yakın kalmalı. */
(function(){try{const D=window.DONEM;if(D&&D.al&&D.veriAl&&D.al('d1550')){D.al('d1550').veri=D.veriAl();}}catch(e){if(window.console)console.error('donem tazele',e);}})();
