# Eksik: çanta resimleri (Ömer'den bekleniyor)

**Durum:** 4 resim eksik. Ömer bunları başka bir hesaptan üretecek; hangi sohbete atarsa o sohbet yerleştirir. Yerleşince bu dosyadaki kutuyu işaretle ve `CLAUDE.md`'deki satırı güncelle.

Gelene kadar oyun bu eşyaları emoji ya da düz çizimle gösterir, bir şey bozulmaz. Silah ve zırhların çoğu zaten resimlidir (`oyun_76` `CS`/`CZ`).

## Hangi resim nereye

| Bitti | Resim | Dosya (hem `docs/` hem `www/` içine) |
|---|---|---|
| [ ] | 1. resim | `kart/usta/mal_yiyecek.webp` |
| [ ] | 2. resim | `kart/usta/mal_ham.webp` |
| [ ] | 3. resim | `kart/usta/mal_hediye.webp` |
| [ ] | 4. resim | `kart/usta/mal_hayvan.webp` |

Hepsi 4 sütun × 4 satır. Boyu 672×672 webp'ye indir (hücre 168 px, öteki usta atlaslarıyla aynı). Kare sırası soldan sağa, yukarıdan aşağıya 0–15'tir. Üretilen resimde eşyalar yer değiştirmiş olabilir: önce resme bak, sıra tutmuyorsa tabloyu resme göre düzelt.

## Kare → eşya

### 1. `mal_yiyecek`

| Kare | Eşya | Kod adı |
|---|---|---|
| 0 | Buğday | `MALLAR.bugday` |
| 1 | Tuzlu balık | `MALLAR.balik` |
| 2 | Zeytin | `MALLAR.zeytin` |
| 3 | Üzüm | `MALLAR.uzum` |
| 4 | Peksimet | `MALLAR.peksimet` |
| 5 | Pirinç | `MALLAR.pirinc` |
| 6 | Nohut | `MALLAR.nohut` |
| 7 | Soğan | `MALLAR.sogan` |
| 8 | Peynir | `MALLAR.peynir` |
| 9 | Kuru incir | `MALLAR.incir` |
| 10 | Bal | `MALLAR.bal` |
| 11 | Pastırma | `MALLAR.pastirma` |
| 12 | Şarap | `MALLAR.sarap` |
| 13 | Bira | `MALLAR.bira` |
| 14 | Zeytinyağı | `MALLAR.zeytinyagi` |
| 15 | Havyar | `MALLAR.havyar` |

### 2. `mal_ham`

| Kare | Eşya | Kod adı |
|---|---|---|
| 0 | Arpa | `MALLAR.arpa` |
| 1 | Yün | `MALLAR.yun` |
| 2 | Deri | `MALLAR.deri` |
| 3 | Demir | `MALLAR.demir` |
| 4 | Kömür | `MALLAR.komur` |
| 5 | Kereste | `MALLAR.kereste` |
| 6 | Tuz | `MALLAR.tuz` |
| 7 | Çelik | `MALLAR.celik` |
| 8 | Dımışk çeliği | `MALLAR.dimisk` |
| 9 | Boynuz ve sinir | `MALLAR.boynuz` |
| 10 | Pamuk | `MALLAR.pamuk` |
| 11 | Bakır | `MALLAR.bakir` |
| 12 | Sahtiyan | `MALLAR.sahtiyan` |
| 13 | Kâğıt | `MALLAR.kagit` |
| 14 | Nal ve çivi | `MALLAR.nal` |
| 15 | Halat | `MALLAR.halat` |

### 3. `mal_hediye`

| Kare | Eşya | Kod adı |
|---|---|---|
| 0 | Sabun | `MALLAR.sabun` |
| 1 | Balmumu mumu | `MALLAR.mum` |
| 2 | Çömlek | `MALLAR.comlek` |
| 3 | Keten bezi | `MALLAR.bez` |
| 4 | Ham ipek | `MALLAR.ipek` |
| 5 | Kumaş | `MALLAR.kumas` |
| 6 | Gümüş kolye | `MALLAR.kolye` |
| 7 | Mücevherli yüzük | `MALLAR.mucevher` |
| 8 | Murano camı | `MALLAR.cam` |
| 9 | Samur kürkü | `MALLAR.kurk` |
| 10 | İran halısı | `MALLAR.hali` |
| 11 | Nürnberg saati | `MALLAR.saat` |
| 12 | Baharat | `MALLAR.baharat` |
| 13 | Kahve | `MALLAR.kahve` |
| 14 | Kehribar | `MALLAR.kehribar` |
| 15 | Öküz | `MALLAR.okuz` |

### 4. `mal_hayvan`

| Kare | Eşya | Kod adı |
|---|---|---|
| 0 | Yük beygiri | `MALLAR.at` |
| 1 | Katır | `MALLAR.katir` |
| 2 | Binek atı | `MALLAR.binek` |
| 3 | Deve | `MALLAR.deve` |
| 4 | Deri başlık | `ZIRHLAR.deribas` |
| 5 | Keçe külah | `ZIRHLAR.kecekulah` |
| 6 | Keçe zırh | `ZIRHLAR.kece` |
| 7 | Gambeson | `ZIRHLAR.gambeson` |
| 8 | Deri kolçak | `ZIRHLAR.derikol` |
| 9 | Deri manşet | `ZIRHLAR.derimanset` |
| 10 | Zincir kolluk | `ZIRHLAR.zinckol` |
| 11 | Deri tozluk | `ZIRHLAR.derizeyl` |
| 12 | Zincir bacaklık | `ZIRHLAR.zincbac` |
| 13 | Tahta kalkan | `ZIRHLAR.tahtakal` |
| 14 | Deri kaplı kalkan | `ZIRHLAR.derikal` |
| 15 | Tahta kılıç | `SILAHLAR.sopa` |

## Koda ekleme (`js/oyun_76_resim.js`, `CS`/`CZ` tablolarının altı)

1. Mallar için `CM` tablosu: `{bugday:['mal_yiyecek',0], …}` (yukarıdaki sıra).
2. `CZ` yalnız `zirh` atlasını bilir (sayı tutar). Hafif zırhlar için değeri dizi yap (`deribas:['mal_hayvan',4]`) ve `zirhR` içinde `Array.isArray` ise doğrudan `hucre(...)` ver. Tahta kılıç: `CS.sopa=[['mal_hayvan',15]]`.
3. `bul76(id)` içine `m_` ile başlayan kimlik ekle: `CM[id.slice(2)]` varsa `hucre(CM[...])`.
4. Aynı resimler Pazar'daki mal kartlarında da kullanılabilir (`oyun_51` `kart()`, `<i>${ik(g)}</i>`).
5. Yeni dosyalar `docs/sw.js` ve `www/sw.js` listesine **eklenmez** (öteki `kart/` resimleri de listede yok, açılınca önbelleğe girer).
6. `python3 kaynak/yayin.py`, sonra `python3 kaynak/test/canta.py` ve `ticaret.py`.

## Ömer'in resim aracına yapıştıracağı metinler

Aynısı `kaynak/gorsel/canta_resim_istekleri.txt` dosyasındadır.
