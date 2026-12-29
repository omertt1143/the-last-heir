#!/usr/bin/env python3
"""Mektup hikâyelerinin dengesini ölçer: cevap puanları ve ünlem yoğunluğu.  python3 kaynak/dert_olc.py [ad ...]
Ölçü (dk1-dk2 düzeyi): ortalama 4,3-5,0 · 7 puan en çok %12 · 3 ve altı en az %15. Lordun hanımları (dk5, dk6): ortalama 1-2,3 · en çok 4."""
import re,sys,glob
def oku():
    H={}
    for f in sorted(glob.glob('js/oyun_99_soz_dk[0-9].js')):
        ad=None
        for l in open(f,encoding='utf8'):
            if l.startswith('@'):
                a=l[1:].strip().split('|');ad=a[0].strip()+('_l' if a[1].strip()=='lord' else '_h' if a[1].strip()=='hanim' else '_s');H[ad]=dict(f=f[-6:-3],p=[],b=[],t='');k=None;continue
            if not ad:continue
            if l.startswith('`'):ad=None;continue
            if l[0]=='#':H[ad]['b'].append([l.split()[0],[]])
            if re.match(r'- .+\|-?\d',l):
                p=int(l.split('|')[1]);H[ad]['p'].append(p);H[ad]['b'][-1][1].append(p)
            H[ad]['t']+=l
    return H
def oz(L):
    P=[p for h in L for p in h['p']];t=''.join(h['t'] for h in L);n=len(P) or 1
    B=[b[1] for h in L for b in h['b'] if len(b[1])>2 and b[1]]
    return '%5.2f  7:%%%2d  ≤3:%%%2d  ünlem %.1f  ıskasız mektup %d/%d'%(sum(P)/n,100*sum(p>=7 for p in P)/n,100*sum(p<=3 for p in P)/n,1000*t.count('!')/max(1,len(t)),sum(min(b)>3 for b in B),len(B))
if __name__=='__main__':
    H=oku();A=sys.argv[1:]
    for d in sorted({h['f'] for h in H.values()}):print(d,oz([h for h in H.values() if h['f']==d]))
    for a in A or []:
        for ad in (H if a=='hepsi' else [a]):print('%-14s'%ad,oz([H[ad]]),'' if ad[-2:]!='_h' else '0 ve altı %%%d '%(100*sum(p<=0 for p in H[ad]['p'])/max(1,len(H[ad]['p']))),' '.join(b+':'+','.join(map(str,p)) for b,p in H[ad]['b']))
