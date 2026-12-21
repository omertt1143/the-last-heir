#!/usr/bin/env python3
"""Oyunun son hâlini (../tg.html) uygulama klasörüne (www/) hazırlar.
Kullanım: python3 hazirla.py  → www/index.html, www/sw.js sürümü güncellenir."""
import re, hashlib, pathlib
kok = pathlib.Path(__file__).resolve().parent
oyun = (kok.parent / 'tg.html').read_text(encoding='utf-8')
kabuk = (kok / 'uygulama_kabugu.js').read_text(encoding='utf-8')
bas = '''<meta name="theme-color" content="#0b0d14">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="The Last Heir">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/icon-180.png">
<link rel="icon" href="icons/icon-192.png">'''
assert '<meta charset="utf-8">' in oyun
oyun = oyun.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + bas, 1)
oyun = re.sub(r'<title>[^<]*</title>', '<title>The Last Heir</title>', oyun, count=1)
i = oyun.rfind('</body>')
oyun = oyun[:i] + '<script>\n' + kabuk + '\n</script>\n' + oyun[i:]
(kok / 'www' / 'index.html').write_text(oyun, encoding='utf-8')
surum = hashlib.sha1(oyun.encode()).hexdigest()[:10]
sw = (kok / 'sw_sablon.js').read_text(encoding='utf-8').replace('__SURUM__', surum)
(kok / 'www' / 'sw.js').write_text(sw, encoding='utf-8')
import shutil
for kl,kk in (('por','por'),('kart','kart'),('ses','ses'),('sinema/yayin','sinema')):
    k2=kok.parent/kl
    if k2.exists():
        if (kok/'www'/kk).exists(): shutil.rmtree(kok/'www'/kk)
        shutil.copytree(k2,kok/'www'/kk)
if (kok/'www'/'kayit').exists(): shutil.rmtree(kok/'www'/'kayit')
if (kok/'docs').exists(): shutil.rmtree(kok/'docs')
shutil.copytree(kok/'www', kok/'docs')  # GitHub Pages: iPhone'da Safari'den ana ekrana eklemek için
if (kok/'tanitim').exists(): shutil.copytree(kok/'tanitim', kok/'docs'/'tanitim')  # tanıtım sayfası (yalnız GitHub Pages)
print('hazır: www/index.html (+docs/)', len(oyun), 'bayt · sürüm', surum)
