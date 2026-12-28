"""Derin resim tabloları (Ömer, 28 Aralık: "kredi kullan, istediğin gibi yap"): ElevenLabs'te (seedream 5.5, 16:9) çizdirildi; akış D2fz0WrdHW1l4L361iXl.
Buradaki 1024'lük önizlemeler ESRGAN ile 3 kat büyütülüp (/tmp/up/buyut.py) docs|www/kart/tablo/<ad>.webp olur. Tam boy (2720x1536) indirilebilirse onunla değiştirilir."""
import cv2,sys
from PIL import Image
for ad,src in[a.split('=') for a in sys.argv[1:]]:
    im=cv2.imread(src);im=cv2.resize(im,(2400,1350),interpolation=cv2.INTER_AREA)
    for k in('docs','www'):Image.fromarray(im[...,::-1]).save(f'{k}/kart/tablo/{ad}.webp',quality=82,method=6)
