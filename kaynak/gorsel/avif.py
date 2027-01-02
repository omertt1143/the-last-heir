#!/usr/bin/env python3
"""Resimleri AVIF'e çevirir; dosya adı ve uzantısı DEĞİŞMEZ (tarayıcı türü içerikten anlar, koddaki adlar aynı kalır).
Her resim için gözle fark edilmeyen en küçük kaliteyi arar (ssimulacra2 en az HEDEF; saydamlar koyu ve açık zeminde ölçülür).
Zaten AVIF olanı, veri taşıyan dokuları (kabartma, derinlik, maske) ve kazancı az olanı atlar: bir resim İKİ KEZ sıkıştırılmaz.
  python3 kaynak/gorsel/avif.py docs/por/yeni.jpg …     verilen dosyalar (yeni çizim ekleyince)
  python3 kaynak/gorsel/avif.py --hepsi [commit]        bütün docs; commit verilirse kaynak resim o commit'teki hâlidir
Ölçer: cargo install ssimulacra2_rs --no-default-features --root /home/claude/arac ; sonuç www'ye de yazılır."""
import sys, os, io, re, subprocess, tempfile, pathlib
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
KOK = pathlib.Path(__file__).resolve().parent.parent.parent
OLCER = os.environ.get('OLCER', '/home/claude/arac/bin/ssimulacra2_rs')
HEDEF, ALT, UST = 80, 46, 90
ATLA = re.compile(r'^docs/(tanitim|icons|kart/derinlik|duello3b/k)/|/derin[^/]*$|_(n|p|kabart|metal|alfa)\.webp$|logo_agac\.png$|deniz/gemi/(su|kara)\.webp$')
def kodla(im, q, hiz=7):
    b = io.BytesIO(); im.save(b, 'AVIF', quality=q, speed=hiz, max_threads=1); return b.getvalue()
def ser(im, zemin):
    if im.mode != 'RGBA': return im
    z = Image.new('RGBA', im.size, zemin + (255,)); z.alpha_composite(im); return z.convert('RGB')
def isle(a):
    yol, commit = a; p = KOK/yol; simdi = p.read_bytes(); ham = simdi
    if simdi[4:12] == b'ftypavif': return yol, len(simdi), len(simdi), 'zaten'
    if commit:
        r = subprocess.run(['git', '-C', str(KOK), 'show', f'{commit}:{yol}'], capture_output=True)
        if r.returncode == 0: ham = r.stdout
    im = Image.open(io.BytesIO(ham))
    if getattr(im, 'is_animated', False): return yol, len(simdi), len(simdi), 'hareketli'
    if Image.open(io.BytesIO(simdi)).size != im.size: im = Image.open(io.BytesIO(simdi))
    im = im.convert('RGBA' if 'A' in im.getbands() or 'transparency' in im.info else 'RGB')
    if im.mode == 'RGBA' and im.getchannel('A').getextrema()[0] == 255: im = im.convert('RGB')
    if min(im.size) < 16: return yol, len(simdi), len(simdi), 'küçük'
    Z = [(34, 29, 24), (214, 203, 182)] if im.mode == 'RGBA' else [(0, 0, 0)]
    with tempfile.TemporaryDirectory(dir='/dev/shm') as d:
        for i, z in enumerate(Z): ser(im, z).save(f'{d}/a{i}.png', compress_level=1)
        def puan(b):
            y = Image.open(io.BytesIO(b)).convert(im.mode); s = 100
            for i, z in enumerate(Z):
                ser(y, z).save(f'{d}/b.png', compress_level=1)
                s = min(s, float(subprocess.run([OLCER, 'image', f'{d}/a{i}.png', f'{d}/b.png'], capture_output=True, text=True, check=True).stdout.split()[-1]))
            return s
        lo, hi, q, iyi = ALT, UST, 64, None
        while lo <= hi:
            b = kodla(im, q); s = puan(b)
            if s >= HEDEF:
                iyi = (b, q, s); hi = q - 1
                if s < HEDEF + 1: break
            else: lo = q + 1
            q = max(lo, min(hi, round(q + (HEDEF + .3 - s) * .9) if abs(HEDEF - s) > 1 else (lo + hi) // 2))
            if hi - lo < 2 and iyi: break
        if iyi:  # arama hızlı kodlamayla, son hâl yavaş ve daha küçük kodlamayla
            b = kodla(im, iyi[1], 6)
            if len(b) < len(iyi[0]) and (s := puan(b)) >= HEDEF - .2: iyi = (b, iyi[1], s)
    if not iyi or len(iyi[0]) > len(simdi) * .93: return yol, len(simdi), len(simdi), 'kazanç az'
    for k in ('docs', 'www'):
        f = KOK/k/yol[5:]
        if k == 'docs' or f.exists(): f.write_bytes(iyi[0])
    return yol, len(simdi), len(iyi[0]), f'q{iyi[1]} {iyi[2]:.1f}'
if __name__ == '__main__':
    A = sys.argv[1:]; commit = None
    if A and A[0] == '--hepsi':
        commit = A[1] if len(A) > 1 else None
        A = sorted((str(f.relative_to(KOK)) for f in (KOK/'docs').rglob('*') if f.suffix in ('.webp', '.jpg', '.jpeg', '.png')), key=lambda f: -(KOK/f).stat().st_size)
    A = [a for a in A if not ATLA.search(a)]; e = y = 0
    with ProcessPoolExecutor(os.cpu_count()) as H:
        for n, (f, a, b, t) in enumerate(H.map(isle, [(a, commit) for a in A], chunksize=1), 1):
            e += a; y += b; print(f'{n}/{len(A)}', f, a, b, t, flush=True)
    print(f'TOPLAM {e/1e6:.1f} MB -> {y/1e6:.1f} MB')
