#!/usr/bin/env python3
"""kaynak/kadinlar.md'de yazılmış hikâyelerin satırına ✓ koyar; listede olmayanı, yazılmayanı söyler. Kullanım: python3 kaynak/kadin_isaret.py"""
import re,glob,os
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
yaz={'edirne_s','nurnberg_s','istanbul_l'}
for f in glob.glob(K+'/js/oyun_99_soz_dk*.js'):
    for c,t in re.findall(r'(?m)^@(\w+)\|(\w+)',open(f).read()):yaz.add(c+{'lord':'_l','hanim':'_h'}.get(t,'_s'))
p=K+'/kaynak/kadinlar.md';s=open(p).read();var=set()
def g(m):
    var.add(m[1]);return '- '+m[1]+(' ✓ ' if m[1] in yaz else ' ')
s=re.sub(r'(?m)^- (\w+_[lsh]) (?:✓ )?',g,s);open(p,'w').write(s)
print(len(yaz),'yazıldı,',len(var-yaz),'kaldı; listede yok:',sorted(yaz-var));print('kalan:',' '.join(sorted(x for x in var-yaz if x[-1]!='h')))
