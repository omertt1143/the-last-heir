import re,collections
def kontrol(rows,kul):
    XN={'ven','ita','alm','mos','fra','leh'}
    YABANCI=r'batyuşka|matuşka|golubuşka|Gospodi|Bojemoy|korçma|messer|Rialto|Ostrega|Per Bacco|mein Herr|Gasthaus|Donnerwetter|monsieur|Parbleu|auberge|panie|Psiakrew|karçma|Jezus|âğâ|Be-Hodâ|kârvansaray|bâzâr|mırza|Tengrim|kımız|yâ sîdî|Yallah|sûk|signore|osteria|Madonna mia|Zdravstvuy|Grüß Gott|Bondì|Bonjour|Witaj|İsänmesez|Hoş âmedî|Ehlen'
    sorun=collections.defaultdict(list)
    lordT=collections.defaultdict(set)
    for c,kay,t in rows:
        if kay=='lord':lordT[c].add(t)
    def ek(t,neden,r):sorun[neden].append(r)
    for c,kay,t in rows:
        r=(c,kul.get(c),kay,t)
        if kay.startswith('HATA'):ek(t,'JS hatası',r);continue
        if not t.strip():ek(t,'boş metin',r);continue
        if kay!='lord' and t in lordT[c]:ek(t,'yanlış yerde (lord sözü başka ekranda)',r)
        if kay.startswith('sohbet') and re.search(r'(^|[^A-Za-zçğıöşü])(Gerekli|gerek\))',t) and not t.startswith('('):ek(t,'sistem notu konuşma gibi',r)
        o=re.sub(r'^Sen: “[^”]*” — ','',t)  # oyuncunun sözü hariç
        if re.search(r'\{[a-zA-Z]+\}|\$\d|undefined|NaN|\[object|null',o):ek(t,'doldurulmamış / bozuk',r)
        k=kul.get(c)
        if kay.startswith('yol-ulak'):k='osm' if not re.search(YABANCI,o) else None
        if k in XN and re.search(r'(^|[^A-Za-zçğıöşü])(Allah|inşallah|İnşallah|maşallah|Maşallah|Vallahi|vallahi|camide|camiye|cami|imam)([^A-Za-zçğıöşü]|$)',o) and not kay.startswith('tuccar'):ek(t,'Hristiyan şehirde İslami söz',r)
        if k!='osm' and re.search(r'(^|[^A-Za-zçğıöşü])([Ee]fendi|[Ee]fendim)([^A-Za-zçğıöşü]|$)',o) and not re.search(r'[A-ZÇĞİÖŞÜ][a-zçğıöşü]+ Efendi',o):ek(t,'Osmanlı dışında "efendi"',r)
        if k in XN|{'kir'} and re.search(r'(^|[^A-Za-zçğıöşü])şerbet',o) and 'hanci-ismarla' not in kay:ek(t,'yanlış içki (şerbet)',r)
        if k=='osm' and re.search(YABANCI,o):ek(t,'Osmanlı şehrinde yabancı söz',r)
        if re.search(r'“\s*“|”\s*”|“\(|\)”|!!|\?\?|  |\s,|\.\.(?!\.)',o):ek(t,'noktalama',r)
        if re.search(r'^[“"]?([^ !]+(, [^ !]+)?)! ([^ !]+(, [^ !]+)?)! ',o):ek(t,'çift ünlem',r)
    
    return sorun
