"""METİN TARAMASI 2: huzur, tarihî kişiler, sofra, yasak aşk, saray hanımları, düello, haydut iknası, teklif sohbeti.
Her uygarlıktan bir şehirde ekranı açar, ekrandaki düğmelere iki kat derinliğe kadar basar, konuşma balonlarını toplar."""
import sys,json,collections
sys.path.insert(0,'/home/claude/test')
from metin_kontrol import kontrol
from playwright.sync_api import sync_playwright
src=open('/home/claude/test/sweep158.py').read()
START=src.split("JS='''")[1].split("'''")[0]
SEHIRLER=['istanbul','kahire','venedik','roma','viyana','moskova','bahcesaray','isfahan','paris','krakow']
KUR={
 'huzur':"S.panel='lord';huzurAc();",
 'tanis':"S.panel='lord';const P=SAHISLAR.filter(x=>!x.kul||x.kul===SEHIR_KULTUR(S.sehir));const p=P[(S.gun+S.sehir.length)%P.length]||SAHISLAR[0];S.tanis={id:p.id,secildi:null};",
 'sofra':"S.panel='lord';UI.sofraAcik=S.sehir;",
 'lordkisi':"S.panel='lord';UI.lordSek='kisi';",
 'teklif':"const k=S.kisiler.find(x=>x.sehir===S.sehir&&x.yer!=='lord')||S.kisiler.find(x=>x.sehir===S.sehir);k.tanis=true;k.gonul=80;k.son=-1;S.es=null;sohbetAc(k.id);window.__iknaBasla('teklif');",
 'haydut':"iknaBaslat({ad:'Kara Murad',sayi:12,enc:{tip:'haydut',ad:'Kara Murad',sayi:12}});",
 'dugun':"const k=S.kisiler.find(x=>x.sehir===S.sehir&&x.yer!=='lord')||S.kisiler.find(x=>x.sehir===S.sehir);S.dugun={es:k.id,ipek:false,m:`Düğün davulları çaldı! ${k.ad} ile evlendin.`};",
 'katip':"S.itibar=0;S.panel='lord';",
 'duello':"duelloBaslat({ad:'Rakip',tip:'turnuva',hasar:8,can:80,ek:0,odul:0});",
}
COLLECT=r"""()=>{const ov=[...document.querySelectorAll('.duelfs')].pop()||document.querySelector('#app .win')||document.getElementById('app');
 return [...ov.querySelectorAll('.balon p,.ikbalon.o,.hksatir p,.dsoz,.rakipsoz,.dugun .tx p,.tx p')].map(e=>e.innerText.trim()).filter(Boolean);}"""
BUTONLAR=r"""()=>{const ov=[...document.querySelectorAll('.duelfs')].pop()||document.querySelector('#app .win')||document.getElementById('app');
 return [...ov.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&!b.disabled&&!/Kapat|kapat|exit|geri/.test((b.dataset.a||'')+' '+b.className)&&!/Dışarı|Ayrıl|Vazgeç|Kaç|Teslim/.test(b.innerText)).length;}"""
TIK=r"""(i)=>{const ov=[...document.querySelectorAll('.duelfs')].pop()||document.querySelector('#app .win')||document.getElementById('app');
 const L=[...ov.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&!b.disabled&&!/Kapat|kapat|exit|geri/.test((b.dataset.a||'')+' '+b.className)&&!/Dışarı|Ayrıl|Vazgeç|Kaç|Teslim/.test(b.innerText));const b=L[i];if(!b)return '';const t=b.innerText.split('\n')[0];b.click();return t;}"""
rows=[];errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    def yeni():
        pg=b.new_page(viewport={'width':414,'height':794});pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
        pg.goto('file:///home/claude/tg.html');pg.wait_for_timeout(400);pg.evaluate(START);pg.wait_for_timeout(300)
        pg.evaluate("()=>{S.cins='erkek';S.gun=400;S.para=50000;S.itibar=900;S.zincir=S.zincir||{};S.zincir.adim=99;S.hikayeKart=null;S.son=null;try{window.__sonkart.kapat()}catch(e){};window.__SNAP=JSON.stringify(S);window.__UIS=JSON.stringify(UI);}")
        return pg
    kul={}
    for c in SEHIRLER:
        pg=yeni()
        kod=pg.evaluate("(c)=>{let k=SEHIR_KULTUR(c);if(k==='osm'&&['halep','kahire','sam','kudus','bagdat'].includes(c))k='arap';return k;}",c);kul[c]=kod
        for ad,js in KUR.items():
            def kur():
                pg.evaluate("(a)=>{const s=JSON.parse(window.__SNAP);for(const k in S)delete S[k];Object.assign(S,s);const u=JSON.parse(window.__UIS);for(const k in UI)delete UI[k];Object.assign(UI,u);S.sehir=a.c;S.mod='sehir';S.panel=null;UI.sekme='harita';S.huzur=null;S.tanis=null;S.sohbet=null;S.duello=null;S.ikna=null;S.konusma=null;S.son=null;try{window.__sonkart.kapat()}catch(e){};"+js+"render();}",{'c':c})
            try:
                kur();n0=len(errs)
                for t in pg.evaluate(COLLECT):rows.append([c,ad,t])
                n=pg.evaluate(BUTONLAR)
                for i in range(min(n,10)):
                    kur();lab=pg.evaluate(TIK,i);pg.wait_for_timeout(30)
                    for t in pg.evaluate(COLLECT):rows.append([c,ad+'>'+lab[:20],t])
                    n2=pg.evaluate(BUTONLAR)
                    for j in range(min(n2,6)):
                        kur();pg.evaluate(TIK,i);lab2=pg.evaluate(TIK,j);pg.wait_for_timeout(30)
                        for t in pg.evaluate(COLLECT):rows.append([c,ad+'>'+lab[:14]+'>'+lab2[:14],t])
                for e in errs[n0:]:rows.append([c,'HATA '+ad,e])
            except Exception as e:rows.append([c,'HATA '+ad,str(e)[:150]])
        pg.close()
    b.close()
# tekrarları ayıkla
gor=set();uniq=[]
for r in rows:
    k=(r[0],r[1].split('>')[0],r[2])
    if k in gor:continue
    gor.add(k);uniq.append(r)
sorun=kontrol(uniq,kul)
sayac=collections.Counter(r[1].split('>')[0] for r in uniq)
print(f'METİN TARAMASI 2: {len(SEHIRLER)} şehir · {len(uniq)} farklı metin · '+', '.join(f'{k} {v}' for k,v in sayac.most_common()))
if not sorun:print('✓ sorun yok')
for n,L in sorun.items():
    print(f'⚠ {n}: {len(L)}')
    for r in L[:(40 if 'ayrinti' in sys.argv else 5)]:print('   ',r[0],r[1],r[2],'|',r[3][:170])
json.dump(uniq,open('/tmp/metin_tara2.json','w'),ensure_ascii=False)
