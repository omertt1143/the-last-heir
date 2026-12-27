from yap import *;from esle import T
for k in sys.argv[1:]:
    try:cv2.imwrite(f'cik/{k}.webp',yap(k,T[k]),[cv2.IMWRITE_WEBP_QUALITY,84])
    except Exception as e:print('HATA',k,repr(e)[:200],flush=True)
print('bitti')
