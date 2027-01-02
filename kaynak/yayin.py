#!/usr/bin/env python3
"""js/ içindeki değişikliği docs/ ve www/ kopyalarına taşır, önbellek sürümünü yeniler, testler için tek dosyalık kopya üretir.
Kullanım: python3 kaynak/yayin.py   (hiçbir klasörü silmez)"""
import re, hashlib, pathlib, shutil
kok = pathlib.Path(__file__).resolve().parent.parent
html = (kok/'index.html').read_text(encoding='utf-8')
L = re.findall(r'<script[^>]*src="(js/[^"?]+)', html)
# deniz haritası ayrı bir sayfadır: kodu deniz/ içinde, resim ve sesleri docs/deniz ile www/deniz içindedir
DN = [str(f.relative_to(kok/'deniz')) for f in sorted((kok/'deniz').rglob('*')) if f.is_file()]
# panayırdaki tiyatro da ayrı sayfadır (üretimi: python3 kaynak/tiyatro/kur.py); resimleriyle birlikte kopyalanır
# 3 boyutlu kuşatma da öyle: kodu kusatma3b/ içinde, resim ve sesleri docs/kusatma3b/r ile www/kusatma3b/r içindedir (three.js deniz/js'ten)
KS = [str(f.relative_to(kok)) for f in sorted((kok/'kusatma3b').rglob('*')) if f.is_file()]
# 3 boyutlu düello: kodu duello3b/ içinde, dövüşçüler (ağır oldukları için peşin inmez) docs/duello3b/k ile www/duello3b/k içindedir
KS += [str(f.relative_to(kok)) for f in sorted((kok/'duello3b').rglob('*')) if f.is_file()]
# paketlerin sürümü köprüye yazılır: paket değişmedikçe telefondaki kullanılır (sw.js 'tlhk')
h = hashlib.sha256()
for f in sorted((kok/'docs'/'duello3b'/'k').iterdir()): h.update(f.name.encode() + f.read_bytes())
p = kok/'js'/'oyun_99_duello3b.js'; s = p.read_text(encoding='utf-8'); y, n = re.subn(r"const KV='[0-9a-f]+'", f"const KV='{h.hexdigest()[:10]}'", s); assert n == 1
# düello kodunun sürümü: çerçevenin ve içindeki betiklerin adresine eklenir, köprü ile sayfa hep aynı sürümden olur
h = hashlib.sha256()
for f in sorted((kok/'duello3b').rglob('*')):
    if f.is_file(): h.update(f.name.encode() + f.read_bytes())
DV = h.hexdigest()[:10]; y, n = re.subn(r"const DV='[0-9a-f]+'", f"const DV='{DV}'", y); assert n == 1
if y != s: p.write_text(y, encoding='utf-8')

# ön saflar: kodu onsaf/ içinde, dövüşçü kareleri docs/onsaf ile www/onsaf içindedir
KS += [str(f.relative_to(kok)) for f in sorted((kok/'onsaf').rglob('*')) if f.is_file()]
TY = [str(f.relative_to(kok)) for f in sorted((kok/'tiyatro').rglob('*')) if f.is_file()]
for k in ('docs', 'www'):
    (kok/k/'tiyatro').mkdir(exist_ok=True)
    for f in TY: shutil.copy2(kok/f, kok/k/f)
    (kok/k/'kusatma3b'/'js').mkdir(parents=True, exist_ok=True)
    (kok/k/'duello3b'/'js').mkdir(parents=True, exist_ok=True)
    (kok/k/'onsaf').mkdir(parents=True, exist_ok=True)
    for f in KS: shutil.copy2(kok/f, kok/k/f)
    (kok/k/'duello3b'/'index.html').write_text(re.sub(r'src="(js/[a-z_.]+\.js)"', rf'src="\1?v={DV}"', (kok/'duello3b'/'index.html').read_text(encoding='utf-8')), encoding='utf-8')
    for f in L: shutil.copy2(kok/f, kok/k/f)
    for f in DN: shutil.copy2(kok/'deniz'/f, kok/k/'deniz'/f)
o = hashlib.sha256(html.encode())
for f in L + ['deniz/' + x for x in DN] + TY + KS: o.update((kok/f).read_bytes())
surum = o.hexdigest()[:10]
for k in ('docs', 'www'):
    p = kok/k/'sw.js'; s = p.read_text(encoding='utf-8')
    # İngilizce sözlük önbelleğe peşin alınmaz: yalnız İngilizce oynayan indirir (ağdan geldiğinde sw zaten saklar)
    eksik = [f for f in L + ['deniz/' + x for x in DN] + TY + KS if './'+f not in s and f != 'js/dil_en.js']
    assert not eksik, f'{k}/sw.js listesinde yok: {eksik}'
    s, n = re.subn(r"const AD = 'tlh-[0-9a-f]+'", f"const AD = 'tlh-{surum}'", s); assert n == 1
    p.write_text(s, encoding='utf-8')
for k in ('docs', 'www'):
    eksik = [f for f in L if f'src="{f}' not in (kok/k/'index.html').read_text(encoding='utf-8')]
    assert not eksik, f'{k}/index.html içinde yok: {eksik}'
son = [m.end() for m in re.finditer(r'<script[^>]*src="js/[^"]+"[^>]*></script>', html)][-1]
kod = ''.join('<script>' + (kok/f).read_text(encoding='utf-8').replace('</script', '<\\/script') + '</script>\n' for f in L)
tek = re.sub(r'<script[^>]*src="js/[^"]+"[^>]*></script>', '', html[:son]) + kod + html[son:]
(kok.parent/'tg.html').write_text(tek, encoding='utf-8')
print('sürüm', surum, '·', len(L), 'parça · test kopyası', kok.parent/'tg.html')
