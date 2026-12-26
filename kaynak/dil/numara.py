#!/usr/bin/env python3
"""Numaralı Türkçe liste + 'n|English' satırları → en_*.txt. Kullanım: numara.py liste.txt ingilizce.txt cikti.txt"""
import sys,re
T=open(sys.argv[1],encoding='utf-8').read().split('\n');o=[]
for s in open(sys.argv[2],encoding='utf-8'):
    if '|' not in s:continue
    n,e=s.rstrip('\n').split('|',1);t=T[int(n)-1]
    if '|' in t:t=t.split('|',1)[1]
    t=re.sub(r'\{(?:[sy]#|hala|ye|yi|in|kye|kyi|adyi|adye|adin|ktyi|kryi|vzyi|cin|cyi|cye|sden|sde|syi|sye)\}',"{}'~",t);t=re.sub(r'\{[a-zA-ZçğıöşüÇĞİÖŞÜ]+#?x?\}','{}',t)
    # sondaki nokta/soru iki dilde de ekranda zaten durur
    o.append(t.replace('#','{n}')+' = '+(e if re.search(r'\.\.\.$',e) else e.rstrip('.!?')).replace('#','{n}') )
open(sys.argv[3],'a',encoding='utf-8').write('\n'.join(o)+'\n');print(len(o),'satır')
