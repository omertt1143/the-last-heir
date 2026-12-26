#!/usr/bin/env python3
"""Numaralı Türkçe liste + 'n|English' satırları → en_*.txt. Kullanım: numara.py liste.txt ingilizce.txt cikti.txt"""
import sys
T=open(sys.argv[1],encoding='utf-8').read().split('\n');o=[]
for s in open(sys.argv[2],encoding='utf-8'):
    if '|' not in s:continue
    n,e=s.rstrip('\n').split('|',1);t=T[int(n)-1]
    # sondaki nokta/soru iki dilde de ekranda zaten durur
    o.append(t.replace('#','{n}')+' = '+e.rstrip('.!?').replace('#','{n}') )
open(sys.argv[3],'a',encoding='utf-8').write('\n'.join(o)+'\n');print(len(o),'satır')
