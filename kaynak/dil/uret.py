#!/usr/bin/env python3
"""kaynak/dil/en_*.txt → js/dil_en.js. Kullanım: python3 kaynak/dil/uret.py  (ardından yayin.py)"""
import pathlib,json,re
K=pathlib.Path(__file__).resolve().parent;D={};iki=[];bozuk=[]
for f in sorted(K.glob('en_*.txt')):
    for i,s in enumerate(f.read_text(encoding='utf-8').splitlines(),1):
        s=s.strip()
        if not s or s.startswith('#'):continue
        a,_,b=s.partition(' = ');b=b or a
        n=lambda x:x.replace('{n}','#')
        a,b=n(a.strip()),n(b.strip())
        for t in ('#','{}','{*}'):
            if a.count(t)!=b.count(t) and not (t=='{}' and re.search(r'\{\d\}',b)):bozuk.append(f'{f.name}:{i} {t} sayısı tutmuyor: {s[:90]}')
        # sondaki nokta gibi işaretleri kod kendisi taşır
        # başına ! konan satır işaretiyle birlikte aranır: “Sonra” düğmesi Later, “Sonra?” sorusu And then?
        if a.startswith('!'):D[a[1:]]=b;continue
        ka=re.sub(r'(?<=[\w\)}”"\'’])[.!?…:]+$','',a);kb=re.sub(r'(?<=[\w\)}”"\'’])[.!?…:]+$','',b) if ka!=a else b
        if ka in D and D[ka]!=kb:iki.append(f'{f.name}:{i} {ka[:60]} → {D[ka][:40]} / {kb[:40]}')
        D.setdefault(ka,kb)
# çok cümleli karşılıkları cümle cümle de ekle: aynı cümle başka yazının içinde geçince de çevrilsin
CUM=re.compile(r'(?<=[a-zçğıöşü”)][.!?])\s+(?=[“A-ZÇĞİÖŞÜ])')
for a,b in list(D.items()):
    if re.search(r"\{|'~|#",a):continue
    x,y=CUM.split(a),CUM.split(b)
    if len(x)<2 or len(x)!=len(y):continue
    for p,q in zip(x,y):
        p,q=re.sub(r'[.!?…]+$','',p),re.sub(r'[.!?…]+$','',q)
        if len(p)>8:D.setdefault(p,q)
(K.parent.parent/'js/dil_en.js').write_text('/* kaynak/dil/uret.py üretir, elle değiştirme */\nwindow.__DIL_EN='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
print(len(D),'karşılık')
for x in iki:print('ÇİFT',x)
for x in bozuk:print('BOZUK',x)
raise SystemExit(1 if bozuk else 0)
