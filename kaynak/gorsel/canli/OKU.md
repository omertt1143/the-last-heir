# Canlı portre hazırlığı (27 Aralık)

Boydan figür (`por/boy/<ad>.webp`) canlanınca resmin kendisi hiç değişmez; yalnız iki küçük veri gerekir:

- `js/oyun_99_canli_veri.js`: yüz ölçüleri (göz, kaş, ağız yeri).
- `por/boy/derin.webp`: her kişiye 60×70'lik derinlik karesi, satırda 20 kişi. Karenin sırası ölçünün son sayısıdır.

Sıra: `nokta.py` (mediapipe ile yüz noktaları → `nok.json`, 6 MB olduğu için depoya konmadı) → `hazir.py` (ölçü + derinlik) → `agizbak.py` (gerçek dudak çizgisi → `agiz.json`) → `AG=1 hazir.py`.
Bu programlar çalışma klasöründeki yollarla yazılmıştır; yeni figür gelince yolları düzeltip çalıştır. Yüzü kayan altı kişi `alti.py` ile elle merkez verilerek bulundu.
Yeni kişi eklenince herkesin karesi yeniden dizilir: veri dosyasıyla `derin.webp` HER ZAMAN birlikte güncellenir.

## Sonradan gelen figürler (27 Aralık, 196 kişi): `ikinci/`
Eskilere dokunmadan sona ekler: `nokta2.py` (ölçüsü olmayanları bulur; yüz noktaları npm `@mediapipe/face_mesh` + `yuz3.html`, GPU ve model indirmek gerekmez) → bulunamayanlara `tek2.py` ile elle merkez → gözü kayanlara `tek3/tek4.py` → `hazir2.py` (ölçü ve derinlik kareleri; `elle_ag.json` ağız çizgisi düzeltmesi) → `denetim.py` (hepsini ağzı açık, gözü kapalı çizer, gözle bak).
Çıkan `veri.js` ile `derin.webp` birlikte kopyalanır. Derinlik ortak kafa kubbesidir. `x_alperen` ölçüsünü kendi dosyasında taşır, eklenmez.

## Ev kıyafetleri (27 Aralık, 756 figür): `ev/`
Ayrı dosyadadır, öteki ölçülere dokunmaz: `js/oyun_99_canli_veri_ev.js` + `por/boy/derin_ev.webp` (ikisi birlikte güncellenir). Sıra: `nokta_ev.py 0|1` → tutarsız çıkanlara ve büyük çizilmiş yüzlere `ince2.py 0|1` → `hazir_ev.py` → `denetim_ev.py`. Bir hanımın ev kıyafeti yeniden çizilirse ölçüsü de yenilenir; yoksa ağız ve göz kayar.

## Ağızlar yeniden modellendi (29 Aralık): `agiz/`
Ömer bazı kişilerin ağız oynatmasını yapmacık buldu. Bütün yüzler (674 + 756 ev kıyafeti) konuşurken çizdirilip bakıldı. İki neden vardı: kesik çizgisi bazı yüzlerde dudak arasından geçmiyordu; motor da ağzı köşeden köşeye açıp hep düz beyaz diş gösteriyordu.
- `iz.py [ev]` gerçek dudak arasını resimden izler (`iz.json`, `iz_ev.json`), `disler.py` resimde kendi dişi görünenleri bulur (`dis.json`; bayrak 128, motor ikinci diş sırası çizmez, çizgi dişin altındadır), `elle.json` yana dönük yüzler gibi elle ölçülenlerdir, `veriyaz.py` hepsini veri dosyasının ağız alanına yazar. Yalnız ağzın ilk beş sayısı değişir.
- `iz`, `dis` ve `elle` sayıları **c7b3d9f'deki eski ağız çizgisine göredir**: bugünkü veri üstünde yeniden çalıştırma, iki kez kayar. Yeni figür eklenince önce eski yol (`hazir2.py`), sonra yalnız yeni kişiler için `iz.py`.
- `ciz.py` herkesi, `yakin.py` seçilenleri ağzı kapalı / a / o pozunda çizer; bozuk var mı diye buna bakılır.
- Motorda ağız açıldıkça yanlardan daralır, üst dudak da kalkar, diş yalnız yeterince açılınca görünür. `kaynak/tiyatro/motor.js` aynı motorun kopyasıdır, ağız kodu ikisinde birlikte değişir.
