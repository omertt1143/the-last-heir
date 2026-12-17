"""METİN TARAMASI: her şehirde konuşma metinlerini toplar, yanlış uygarlık / eksik / bozuk metin arar.
kullanım: python3 test/metin_tara.py [ayrinti]"""
import sys,re,json,collections
from playwright.sync_api import sync_playwright
src=open('/home/claude/test/sweep158.py').read()
START=src.split("JS='''")[1].split("'''")[0]
JS=r"""(SEH)=>{
const out=[];const add=(c,kay,t)=>{out.push([c,kay,String(t==null?'':t)]);};
const balonlar=()=>{const ov=[...document.querySelectorAll('.duelfs')].pop();return [...(ov||document).querySelectorAll('.balon p,.ikbalon.o,.hksatir p')].map(e=>e.innerText.trim());};
const sifirla=()=>{S.panel=null;S.hikayeKart=null;S.son=null;S.konusma=null;S.olay161=null;S.sohbet=null;S.hanciKonus=null;S.enc=null;S.duello=null;S.aktif=null;S.yaz165=null;try{window.__sonkart.kapat();}catch(e){}};
S.gun=400;S.para=50000;S.itibar=900;S.zincir=S.zincir||{};S.zincir.adim=99;S.kabulIzin=S.kabulIzin||{};
const R0=Math.random;
for(const c of SEH){
 sifirla();S.sehir=c;S.mod='sehir';UI.sekme='harita';
 /* lord */
 try{S.panel='lord';render();balonlar().forEach(t=>add(c,'lord',t));}catch(e){add(c,'HATA lord',e.message);}
 /* kişi sohbeti */
 try{const k=S.kisiler.find(x=>x.sehir===c&&x.yer!=='lord')||S.kisiler.find(x=>x.sehir===c);if(k){k.tanis=true;k.konus=3;k.gonul=55;k.son=-1;
   for(const n of ['aile','saka','cesaret','ilim']){sifirla();k.son=-1;sohbetAc(k.id);render();balonlar().forEach(t=>add(c,'sohbet-acilis',t));sohbetSec(n);S.son=null;render();balonlar().forEach(t=>add(c,'sohbet-'+n,t));}
   sifirla();k.son=-1;try{window.__mf165.ogret(k);k.hat162={};}catch(e){}sohbetAc(k.id);sohbetSec('hatir');render();balonlar().forEach(t=>add(c,'sohbet-hatir',t));
   for(const tur of ['ozlem','cevap','sitem'])add(c,'mektup-'+tur,window.__mf165.mektupYaz(k,tur,'saka',false).metin);
   sifirla();S.es=k.id;k.son=-1;krlTik('krl',{dataset:{t:'zs158',k:'esg'}});if(S.konusma){render();balonlar().forEach(t=>add(c,'es-sohbet',t));}S.es=null;k.evli=0;}}catch(e){add(c,'HATA sohbet',e.message);}
 /* hancı */
 try{sifirla();S.panel='han';hanciAc();render();balonlar().forEach(t=>add(c,'hanci-acilis',t));Math.random=()=>0.01;
   for(const n of ['ismarla','haber','lord','dedikodu','is','hayat','hikaye']){const H=S.hanciKonus;if(!H)break;if(H.faz==='sonuc')krlTik('krl',{dataset:{t:'zs158',k:'hdv'}});if(!S.hanciKonus||S.hanciKonus.faz!=='sec')break;krlTik('krl',{dataset:{t:'zs158',k:'hsc',n}});render();balonlar().forEach(t=>add(c,'hanci-'+n,t));}
   Math.random=R0;}catch(e){Math.random=R0;add(c,'HATA hanci',e.message);}
 /* tüccar sohbeti */
 try{sifirla();S.son={metin:'Bir tüccar anlattı: '+dedikoduUret(),chg:[]};render();add(c,'tuccar',S.son?S.son.metin:(S.konusma&&S.konusma.soz));}catch(e){add(c,'HATA tuccar',e.message);}
 /* şehir olayları: her olay, her ilk seçenek */
 try{const O=window.__ol161;for(const E of O.OLAY){if(E.id==='arama')continue;let ilk;try{sifirla();S.panel=(Array.isArray(E.yer)?E.yer[0]:E.yer)||'han';O.olayBaslat(E,false);render();ilk=S.olay161;}catch(e){add(c,'HATA olay '+E.id,e.message);continue;}
   balonlar().forEach(t=>add(c,'olay-'+E.id,t));const secs=(ilk&&ilk.sec||[]).map(x=>x[1]);
   for(const k of secs){try{sifirla();S.panel=(Array.isArray(E.yer)?E.yer[0]:E.yer)||'han';O.olayBaslat(E,false);krlTik('krl',{dataset:{t:'ol161',k}});render();balonlar().forEach(t=>add(c,'olay-'+E.id+'>'+k,t));}catch(e){add(c,'HATA olay '+E.id+'>'+k,e.message);}}}}catch(e){add(c,'HATA olaylar',e.message);}
 /* yol olayları */
 try{const O=window.__ol161;for(const E of O.YOL){try{sifirla();S.panel=null;O.olayBaslat(E,true);render();balonlar().forEach(t=>add(c,'yol-'+E.id,t));}catch(e){add(c,'HATA yol '+E.id,e.message);}}}catch(e){}
 /* yol karşılaşmaları (anlatım) */
 try{const U=window.__uy167;let kod=SEHIR_KULTUR(c);if(kod==='osm'&&['halep','kahire','sam','kudus','bagdat'].includes(c))kod='arap';
   ['Ali Dayı ve 12 adamı yolu kesmiş. "Harçlık bırakın, yoksa kanınız dökülür!"','Yol üstünde bir kervanın arabası çamura saplanmış; tüccarlar yardım istiyor.','Yol kenarında yaralı bir sipahi oturuyor; atı kaçmış, birliğinden ayrı düşmüş.','Bir köylü yol kenarında elindeki çuvalları ucuza satmak istiyor: "Hasat bol geldi, pazara yetiştiremem."'].forEach(t=>add(c,'yol-karsilasma',U.tam(t,kod)||t));}catch(e){add(c,'HATA enc',e.message);}
}
sifirla();Math.random=R0;return out;}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':414,'height':794})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/tg.html');pg.wait_for_timeout(500);pg.evaluate(START);pg.wait_for_timeout(500)
    pg.evaluate("()=>{S.cins='erkek';}")
    kul=pg.evaluate("()=>{const o={};for(const c of Object.keys(CITIES)){let k=SEHIR_KULTUR(c);if(k==='osm'&&['halep','kahire','sam','kudus','bagdat'].includes(c))k='arap';o[c]=k;}return o;}")
    rows=[];cs=list(kul.keys())
    for i in range(0,len(cs),4):
        if i:
            pg.close();pg=b.new_page(viewport={'width':414,'height':794});pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.goto('file:///home/claude/tg.html');pg.wait_for_timeout(400);pg.evaluate(START);pg.wait_for_timeout(300);pg.evaluate("()=>{S.cins='erkek';}")
        rows+=pg.evaluate(JS,cs[i:i+4])
    b.close()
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
toplam=len(rows);sayac=collections.Counter(kay.split('>')[0].split('-')[0] for _,_,kay,*x in [(a,b,c2) for a,b,c2 in [(c,kay,t) for c,kay,t in rows]] ) if False else collections.Counter(r[1].split('-')[0].split('>')[0] for r in rows)
print(f'METİN TARAMASI: {len(kul)} şehir · {toplam} metin · kaynaklar: '+', '.join(f'{k} {v}' for k,v in sayac.most_common()))
print('sayfa hataları:',errs[:3])
if not sorun:print('✓ sorun yok')
for n,L in sorun.items():
    print(f'⚠ {n}: {len(L)}')
    for r in L[:(40 if 'ayrinti' in sys.argv else 4)]:print('   ',r[0],r[1],r[2],'|',r[3][:170])
json.dump(rows,open('/tmp/metin_tara.json','w'),ensure_ascii=False)
