import json, glob, collections, statistics as stt
R = []
for f in glob.glob('/tmp/sim161/*.json'):
    try: R.append(json.loads(open(f).read()))
    except Exception: pass
R.sort(key=lambda d: d['F'])
print('koşu', len(R))
ark = collections.defaultdict(list)
for d in R: ark[(d['ARK'], 'destekli' if d['V'] >= 5 else 'saf')].append(d)
def med(L, k):
    v = [x[k] for x in L if isinstance(x.get(k), (int, float))]
    return round(stt.median(v), 1) if v else '-'
print('\narketip | yıl | soy tükendi(yıl) | evli% | çocuk | ev | maxPara | itibar | nam | şehir | ölüm')
for k in sorted(ark):
    L = ark[k]
    st = [x['soyTukendi'] for x in L if x.get('soyTukendi') is not None]
    print(k, med(L, 'yil'), (round(stt.median(st), 1) if st else '-'), f"{len(st)}/{len(L)}", round(100*sum(x['evli'] for x in L)/len(L)), med(L, 'cocukMax'), med(L, 'ev'), med(L, 'maxPara'), med(L, 'maxItibar'), med(L, 'nam'), med(L, 'sehirMax'), med(L, 'olum'))
H = collections.Counter(); C = collections.Counter(); T = collections.Counter(); N = collections.Counter()
for d in R:
    for k, v in d['hata'].items(): H[k] += v
    for k, v in d['cerr'].items(): C[k] += v
    for k, v in d['takil'].items(): T[k] += v
    for k, v in d['nan'].items(): N[k] += v
print('\nJS HATALARI (tıklama/render):'); [print(' ', v, k) for k, v in H.most_common(40)]
print('\nCONSOLE.ERROR:'); [print(' ', v, k) for k, v in C.most_common(30)]
print('\nTAKILMALAR (60 tıklamada çıkılamayan ekran):'); [print(' ', v, k) for k, v in T.most_common(20)]
print('\nNaN/Infinity alanları:'); [print(' ', v, k) for k, v in N.most_common(20)]
B = collections.Counter(); O = collections.Counter()
for d in R:
    for k, v in d['bas'].items(): B[k] += v
    for k, v in d.get('noop', {}).items(): O[k] += v
print('\nBASILAN farklı düğme:', len(B))
print('\nHİÇBİR ŞEY DEĞİŞTİRMEYEN düğmeler (≥30 basış, %90+ etkisiz):')
for k, v in sorted(B.items(), key=lambda x: -x[1]):
    if v >= 30 and O[k] / v >= .9: print(' ', k, v, f"{round(100*O[k]/v)}%")
print('\nzaman aşımı:', [d['F'] for d in R if d.get('zaman')])
print('eksi para görülen koşu:', [d['F'] for d in R if d.get('negPara')])
print('en zengin 5:', [(d['F'], d['ARK'], d['maxPara'], d.get('destek')) for d in sorted(R, key=lambda d: -d['maxPara'])[:5]])
