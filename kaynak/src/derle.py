#!/usr/bin/env python3
"""Kaynak parçalarını (src/SIRA.txt sırasıyla) birleştirip tg.html üretir."""
import os
d=os.path.dirname(os.path.abspath(__file__))
sira=[x for x in open(d+'/SIRA.txt').read().split('\n') if x.strip()]
out='\n'.join(open(d+'/'+n).read() for n in sira)
# YAZI ÖLÇEĞİ: 8.5–31 px arası her CSS yazı boyu 7 basamaklı tek ölçeğe oturur (SVG birimleri <8.5 ve iri rakamlar >31 dokunulmaz).
# Yeni kodda hangi boy yazılırsa yazılsın oyunda en yakın basamağa iner; "bi büyük bi küçük" yazı bir daha olmaz.
import re
OLCEK=[(11.75,11),(13.75,13),(15.75,15),(17.75,17),(20.5,19),(25,22),(31,28)]
def _snap(m):
    v=float(m.group(1))
    if v<8.5 or v>=31:return m.group(0)
    for ust,deger in OLCEK:
        if v<ust:return 'font-size:%dpx'%deger
    return m.group(0)
out=re.sub(r'font-size:\s*([0-9]+(?:\.[0-9]+)?)px',_snap,out)
open(os.path.join(d,'..','tg.html'),'w').write(out)
print('derlendi:',len(sira),'parça,',len(out.encode()),'bayt')
