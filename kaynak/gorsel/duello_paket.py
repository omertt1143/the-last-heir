#!/usr/bin/env python3
"""Düello dövüşçü paketi: PAKET.<ad>={…} yazan .js → küçük ikili .bin (KAYIPSIZ; gövde bire bir aynıdır, beşte bire iner).
  python3 kaynak/gorsel/duello_paket.py k/yeni.js …        .js'i docs ve www duello3b/k içine .bin yapar, aynı addaki .js'i oradan siler
  python3 kaynak/gorsel/duello_paket.py --ac tam [klasör]  .bin'i yeniden .js yapar (varsayılan /tmp/duello_k)
Biçim: deflate( u32 başlık boyu, başlık JSON, veri ). JSON'da her dizi [sıra no]'dur, sırasıyla [anahtar, uzunluk] listesi `_`'dedir.
p/uv/f: sütun sütun fark + zikzak, önce bütün düşük baytlar sonra yüksekler; n: sütun sütun fark; si/sw: olduğu gibi. Açan: duello3b/index.html `acPaket`."""
import sys, re, json, zlib, base64, struct, pathlib
import numpy as np
KOK = pathlib.Path(__file__).resolve().parent.parent.parent
T = {'p': ('<i2', 3), 'n': ('i1', 3), 'uv': ('<u2', 2), 'f': ('<u2', 3), 'si': ('u1', 4), 'sw': ('u1', 4)}
def paketle(s):
    m = re.search(r'PAKET\.(\w+)=', s); P = json.loads(s[m.end():].strip().rstrip(';')); L, V = [], []
    for y in P['parca'].values():
        for k, (t, w) in T.items():
            a = np.frombuffer(base64.b64decode(y[k]), t); assert len(a) % w == 0, k
            x = a.reshape(-1, w).astype('i4')
            if k in ('si', 'sw'): b = a.tobytes()
            else:
                d = np.diff(x, axis=0, prepend=np.zeros((1, w), 'i4')).T.ravel()
                if k == 'n': b = d.astype('u1').tobytes()
                else:
                    d = d.astype('<i2').astype('i4'); z = ((d << 1) ^ (d >> 15)) & 65535; b = (z & 255).astype('u1').tobytes() + (z >> 8).astype('u1').tobytes()
            y[k] = [len(L)]; L.append([k, len(a)]); V.append(b)
    P['_'] = L; h = json.dumps(P, ensure_ascii=False, separators=(',', ':')).encode()
    return m[1], zlib.compress(struct.pack('<I', len(h)) + h + b''.join(V), 9)
def ac(b):
    b = zlib.decompress(b); n = struct.unpack('<I', b[:4])[0]; P = json.loads(b[4:4+n]); o = 4+n; D = []
    for k, u in P.pop('_'):
        t, w = T[k]; by = u * np.dtype(t).itemsize; r = np.frombuffer(b[o:o+by], 'u1'); o += by
        if k not in ('si', 'sw'):
            if k == 'n': d = r.astype('i4')
            else: z = r[:u].astype('i4') | r[u:].astype('i4') << 8; d = (z >> 1) ^ -(z & 1)
            r = np.cumsum(d.reshape(w, -1), axis=1).T.ravel().astype(t)
        D.append(base64.b64encode(r.tobytes()).decode())
    for y in P['parca'].values():
        for k in T: y[k] = D[y[k][0]]
    return P
if __name__ == '__main__':
    A = sys.argv[1:]
    if A[:1] == ['--ac']:
        c = pathlib.Path(A[2] if len(A) > 2 else '/tmp/duello_k'); c.mkdir(parents=True, exist_ok=True)
        (c/f'{A[1]}.js').write_text(f'PAKET.{A[1]}=' + json.dumps(ac((KOK/f'docs/duello3b/k/{A[1]}.bin').read_bytes()), ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8'); print(c/f'{A[1]}.js')
    else:
        for f in A:
            s = pathlib.Path(f).read_text(encoding='utf-8'); ad, b = paketle(s); m = re.search(r'PAKET\.\w+=', s)
            assert ac(b) == json.loads(s[m.end():].strip().rstrip(';')), f; print(ad, len(s), '->', len(b))
            for k in ('docs', 'www'):
                h = KOK/k/'duello3b'/'k'; (h/f'{ad}.bin').write_bytes(b); (h/f'{ad}.js').unlink(missing_ok=True)
