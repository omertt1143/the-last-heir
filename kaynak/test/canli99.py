"""Canlı portre (oyun_99_canli): boydan figürün yüzü canlanıyor mu, figürle aynı yerde mi, söz yavaş akıyor mu, yeniden çizimde sürüyor mu, hikâye ekranında kapalı mı.
python3 kaynak/test/canli99.py [en boy]   → TEMİZ bitmeli. Ekranlar /tmp/cp99/"""
import sys
sys.path.insert(0,__file__.rsplit('/',1)[0])
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,794)
HAL="()=>__cp99.hal"
with basla('/tmp/cp99',W,H) as t:
    pg=t.pg;t.kur()
    pg.evaluate("()=>{UI.modal=null;S.mod='sehir';S.sehir='istanbul';S.panel=null;S.aktif=null;S.itibar=5000;S.namT170=99;S.ogretici=null;render();}")
    def bekle(k,ms=20000):
        try:pg.wait_for_function(k,timeout=ms);return True
        except Exception:return False
    pg.evaluate("()=>{S.panel='lord';render();__sb63.ac('lord','istanbul')}")
    t.ol('lordla konuşmada kişi canlanır',bekle("()=>__cp99.hal.hazir&&__cp99.hal.tam&&document.querySelector('.cp99h')"),pg.evaluate(HAL))
    a=pg.evaluate(HAL);pg.wait_for_timeout(1500);b=pg.evaluate(HAL);t.sh('lord1')
    t.ol('söz yavaş akar',b['n']>a['n'] and b['n']<len(b['tam']),(a['n'],b['n'],len(b['tam'])))
    t.ol('düz figür gizli, tek tuval figürün üstünde',pg.evaluate("()=>{const f=document.querySelector('.cp99h>.boy68>.bdn99'),c=document.querySelectorAll('#cp99 canvas');if(!f||c.length!==1)return false;const r=f.getBoundingClientRect(),q=c[0].getBoundingClientRect();return getComputedStyle(f).visibility==='hidden'&&Math.abs(r.bottom-q.bottom)<2&&q.top<r.top&&q.width>r.width}"))
    pg.mouse.click(W/2,H*.3);pg.wait_for_timeout(300);c=pg.evaluate(HAL)
    t.ol('dokununca söz tamamlanır',c['n']>=len(b['tam']) and not c['soyler'],c);pg.wait_for_timeout(500);t.sh('lord2')
    pg.evaluate("()=>{const b=document.querySelector('#sl79 footer button:not([disabled])')||document.querySelector('#sb63 footer button:not([disabled])');b&&b.click()}");pg.wait_for_timeout(1800);t.sh('lord3')
    pg.evaluate("()=>{['sl79','sb63'].forEach(i=>{const b=document.querySelector('#'+i+' [data-f=kapat]');b&&b.click()})}");pg.wait_for_timeout(500)
    t.ol('konuşma kapanınca tuval kalkar',pg.evaluate("()=>!document.querySelector('#cp99')&&!__cp99.hal.sahne"))
    # söz ekranı (.ksfs): ölçüsü olan her kişi
    KS="(k)=>{S.panel=null;S.olay161=null;S.konusma={ad:'Deneme',kim:'Usta',anlat:'Ocağın başında bekliyor.',soz:'Hoş geldin. Bu kılıcı kim gönderdi sana? Doğruyu söyle, yoksa burada işimiz biter.',p:{tip:'tuccar',kul:'osm',seed:'yakup',res:k}};render();}"
    pg.evaluate(KS,'mey00');t.ol('söz ekranında kişi canlanır',bekle("()=>__cp99.hal.hazir&&__cp99.hal.ad==='x_mey00'&&__cp99.hal.n>8"),pg.evaluate(HAL))
    a=pg.evaluate(HAL)
    r=pg.evaluate("()=>{for(let i=0;i<4;i++)render();return new Promise(o=>requestAnimationFrame(()=>o({n:__cp99.hal.n,c:document.querySelectorAll('#cp99').length,yer:!!document.querySelector('.tam68>.boy68>#cp99')})))}")
    t.ol('yeniden çizimde söz sürer, tuval yerinde',r['n']>=a['n'] and r['c']==1 and r['yer'],(a['n'],r))
    pg.wait_for_timeout(900);t.sh('soz1');t.ol('ekrana sığar',not t.sig(),t.sig())
    pg.evaluate("()=>CanliPortre.hiz('aninda')");t.ol('hız: anında',bekle("()=>!__cp99.hal.soyler",4000));pg.evaluate("()=>CanliPortre.hiz('normal')")
    pg.evaluate("()=>{CFG.az=1;render();}");pg.wait_for_timeout(300)
    t.ol('animasyonlar kapalıyken düz figür',pg.evaluate("()=>!document.querySelector('#cp99')&&getComputedStyle(document.querySelector('.bdn99')).visibility==='visible'"));pg.evaluate("()=>{CFG.az=0;render();}")
    # resmi inmeyen: düz figür ve yazının tamamı
    pg.route('**/por/boy/x_mey01.webp',lambda r:r.abort());pg.evaluate(KS,'mey01');pg.wait_for_timeout(1500)
    t.ol('resim inmezse yazı tam görünür',pg.evaluate("()=>!document.querySelector('.cp99h')&&!(CSS.highlights&&CSS.highlights.has('cp99'))"),pg.evaluate(HAL));t.hata[:]=[x for x in t.hata if 'ERR_FAILED' not in x]
    # hikâye ve olay ekranı bilerek kapalı
    pg.evaluate("()=>{S.konusma=null;S.olay161={id:'yok',ad:'Demirci Yakup',kim:'Usta',anlat:'Bekliyor.',soz:'Hoş geldin.',p:{tip:'tuccar',kul:'osm',seed:'yakup',res:'mey00'},sec:[['Ustam gönderdi','a'],['Yanından ayrıl','c']]};render();}");pg.wait_for_timeout(2500);t.sh('olay')
    t.ol('hikâye ekranında figür düz resimdir',pg.evaluate("()=>!!document.querySelector('.olfs .bdn99')&&!document.querySelector('#cp99')&&getComputedStyle(document.querySelector('.olfs .bdn99')).visibility==='visible'"))
    pg.evaluate("()=>{S.olay161=null;render();UI.gy='oyun';menuAc&&menuAc();}");pg.wait_for_timeout(600);t.sh('ayar')
    t.ol('ayarlarda konuşma hızı var',pg.evaluate("()=>document.querySelectorAll('[data-a=khSet]').length===4"))
    if pg.evaluate("()=>!!document.querySelector('[data-a=khSet][data-v=yavas]')"):
        pg.evaluate("()=>document.querySelector('[data-a=khSet][data-v=yavas]').click()");t.ol('hız ayarı işler',pg.evaluate("()=>CanliPortre.hiz()")=='yavas')
