# Denge botu (yalnız araç, oyuna girmez)

Oyunu Node'da tarayıcısız açar ve bir oyuncu gibi oynar. `ortam.js` sim196'nın sahte DOM'unu kullanır, farkı **sanal saat**tir:
`setTimeout` kuyruğa girer, `Date.now` sanal saati okur. Böylece düello gerçek motorla, tepki süresiyle oynanır.

| Dosya | Ne yapar |
|---|---|
| `bot.js <tarz> <tohum> [yıl]` | 340 akçeyle başlar, hilesiz oynar. Tarzlar: gundelik, tuccar, emlakci, savasci, aile, sarraf. `EL=usta/iyi/orta/acemi` düello eli. |
| `olc_ekonomi.js <senaryo> <tohum> [gün]` | Aynı tohumla yatırım yapan ve yapmayan iki oyun (A/B): han, atölye, çiftlik, mevduat, ev. |
| `olc_duello.js <rakip> <el> <tohum> [n] [dövüş]` | Arena/sokak/reis düellosunda kazanma oranı. |
| `olc_ask.js <strateji> <tohum>` | Yüz yüze kur: kaç günde gönül 70, evlilik. `SAHNE=1` günde tek sahne. |
| `olc_mektup.js <strateji> <tohum>` | Yalnız mektupla gönül. `UZAK=6` uzak şehir. |
| `olc_yeralti.js <tohum> [para]` | Kaçak mal ve gizli atölye kârı, yasal ticaretle aynı para ve yükle. |
| `olc_yol.js <tohum> [sefer] [nam] [asker]` | Gerçek yolculukta sefer başına haydut ve olay sayısı (düğümde sefer başına bir kontrol). |
| `calistir.sh <betik> <çıktı> "<satırlar>"` | Dört işi aynı anda koşturur. |

`KOK=/başka/klon` ile başka bir dalın `js/`'i sınanır. Yolculukta yol olayları atlanır (gün geçirilir); canlı meydan savaşı WebGL istediği için ölçülmez.
