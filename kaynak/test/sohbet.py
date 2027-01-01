#!/usr/bin/env python3
"""Uzun sohbet ve yazışmanın yaşı: yeni tanışılana ve üç aydır yazışılana giden mektuplar ayrı metinden mi, sohbetler uzun mu, lord/hancı/tüccar konuşması baştan sona yürüyor mu. Resimler /tmp/sb"""
import sys,os,functools,threading,http.server,re
from playwright.sync_api import sync_playwright
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/sb',exist_ok=True)
class S0(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
BAS=open(K+'/kaynak/test/sweep158.py').read().split("JS='''")[1].split("'''")[0];hata=[];sorun=[]
def ol(ad,ok,ek=''):
    print(('✓ ' if ok else '✗ ')+ad,ek)
    if not ok:sorun.append(ad)
HZ="()=>{S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.ogretici=null;S.enc=null;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=50000;S.itibar=5000;S.gun=Math.max(S.gun,400);S.sehir='istanbul';S.konusma=null;S.mod='sehir';S.panel=null;S.kira={c:'istanbul',bit:99999};S.yz54=null;S.sb63=null;UI.sekme='harita';S.cins='erkek';S.yasBaz=20;S.namT170=99;}"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None,args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=b.new_context(viewport={'width':414,'height':736},has_touch=True,service_workers='block').new_page()
    pg.on('pageerror',lambda e:hata.append(str(e)[:300]));pg.on('console',lambda m:hata.append(m.text[:300]) if m.type=='error' else None)
    pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
    for _ in range(4):
        try:pg.get_by_text('Geç',exact=False).first.click(timeout=1200)
        except Exception:pass
    pg.evaluate(HZ)
    # sekiz karakter: her birinden bir kadın, 0 / 20 / 50 / 100 gün boyunca yazışma
    r=pg.evaluate("""()=>{const F=__fl54,M=__mf165,ks=[],say={};const ILK=new Set(Object.values(FL_ASM).flatMap(a=>a.s[0].concat(a.a[0],a.k[0])));let id=0;
      const bas=S.kisiler.find(k=>k.cins==='k');const out=[],kir=[];const mzler=Object.keys(FL_ASM).filter(k=>k!=='saray');const bul={};
      for(let i=0;i<4000&&Object.keys(bul).length<8;i++){const k=Object.assign({},bas,{id:'tst'+i,ad:'Deneme'+i,tanis:true,gonul:30,konus:0,evli:false,sehir:'edirne'});k.miz=mzler[i%8];const m=M.mzKey(k);if(!bul[m]){bul[m]=k;S.kisiler.push(k);}}
      const bast=S.gun;let taze=[],eski=[];
      mzler.forEach(m=>{const k=bul[m];if(!k){kir.push('yok '+m);return;}S.gun=bast;S.yz54=null;const key='k:'+k.id;const T=[];k.gonul=30;
        for(let i=0;i<22;i++){const w=F.kim(key),t=F.T(key);S.para=50000;k.gonul=Math.min(80,30+i*3);t.tk=0;/* yakalanan mektup kısadır, burada metin sayılıyor */
          const as=F.asama(w);if(!t.mek){if(!t.yolda){const tur=['hal','gonul','saka','olcu'].find((x,j)=>j>=i%4&&F.yazabilir(w,x))||['hal','gonul','saka','olcu'].find(x=>F.yazabilir(w,x));if(!tur||!F.yeniMektup(w,tur,false)){kir.push(m+' yazamadi '+i);break;}}}
          else{const o=F.mekSec(t.mek);F.mekCevap(w,o[i%o.length]);}
          const son=t.mkt[t.mkt.length-1];T.push({as,b:1,p:son.p});
          S.gun+=F.sure(w);const q=S.yz54.kuy.find(x=>x.key===key);if(q){const as2=F.asama(F.kim(key));F.teslim(q,'ulak');const x=t.mkt[t.mkt.length-1];T.push({as:as2,b:0,p:x.p,im:x.im});}
          const d=S.gun-t.ilk;if(d<110)S.gun+=3;}
        say[m]=T.map(x=>x.as).join("");(window.__dolu=window.__dolu||{})[m]=[T.filter(x=>!x.b).findIndex(x=>x.p.length<3),T.filter(x=>x.b).findIndex(x=>x.p.length<3)];T.forEach(x=>x.p.forEach(q=>{if(/[{}]|undefined|null|NaN/.test(q))kir.push(m+': '+q);}));out.push([m,T[0],T[1],T[T.length-2],T[T.length-1]]);});
      S.gun=bast;return {say,kir,out};}""")
    for m,a0,b0,a1,b1 in r['out']:
        print('\n=====',m,r['say'][m]);
        for ad,x in (('BEN ilk',a0),('O ilk',b0),('BEN son',a1),('O son',b1)):print(' --',ad,x['as'],x['b'],'\n    '+'\n    '.join(x['p']))
    ol('mektuplarda boş yer/hata yok',not r['kir'],r['kir'][:5]);ol('hepsi 0dan 3e çıktı',all(v[0]=='0' and v[-1]=='3' for v in r['say'].values()),r['say'])
    dl=pg.evaluate('__dolu');ol('en az 16 dolu mektup (onun, oyuncunun; -1 hiç boşalmadı)',all(x<0 or x>=16 for v in dl.values() for x in v),dl)
    # yüz yüze: konuşmanın uzunluğu
    pg.evaluate(HZ)
    u=pg.evaluate("""()=>{const F=__fl54,o={};S.kisiler.filter(k=>/^tst/.test(k.id)).forEach(k=>{k.sehir='istanbul';k.gonul=5;const L=[];for(let c=0;c<14;c++){S.gun++;const w=F.kim('k:'+k.id);if(!F.sahneAc(w))break;let n=0;while(F.T(w.key).sahne&&n<30){const s=F.secenek(w).sort((a,b)=>b.o.p-a.o.p);const r=F.sec(w,s[0].o);n++;if(r==='sur')F.bolumAc(w);}L.push(n);k.gonul=Math.min(100,k.gonul+6);if(F.T(w.key).log.some(x=>/[{}]|undefined/.test(x.m)))L.push('BOZUK');}o[__mf165.mzKey(k)]=L;});return o;}""")
    ol('yüz yüze sohbet en az 5 karşılıklı bölüm',all(x!='BOZUK' and x>=5 for v in u.values() for x in v[:5]),u)
    kk=pg.evaluate("()=>{const k=S.kisiler.find(k=>/^tst/.test(k.id));S.gun+=5;return k.id}")
    # mektup ekranı
    pg.evaluate(HZ);pg.evaluate("(id)=>{const F=__fl54,k=S.kisiler.find(x=>x.id===id);k.sehir='edirne';k.gonul=40;F.yeniTaslak(F.kim('k:'+id),'hal');F.ac({m:'kisi',key:'k:'+id,yer:'m'});}",kk);pg.wait_for_timeout(700);pg.screenshot(path='/tmp/sb/1.png')
    pg.evaluate("(id)=>{const F=__fl54,t=F.T('k:'+id);t.taslak=t.par=t.gs=null;t.ms=16;t.ilk=S.gun-95;t.sz=['Yokluğun, varlığın kadar yer kaplıyor.','Bir haritada parmağımı gezdirdim yine.'];S.kisiler.find(x=>x.id===id).gonul=70;t.taslak=null;F.teslim({key:'k:'+id,gen:1},'ev');F.ac({m:'kisi',key:'k:'+id,yer:'m'});}",kk);pg.wait_for_timeout(700);pg.screenshot(path='/tmp/sb/2.png');pg.evaluate("__fl54.kapat()")
    # lord, tüccar, hancı: düğmeden gir, sonuna kadar oyna
    def oyna(tip,ad):
        n=0
        while n<12:
            pg.evaluate("document.querySelector('#sb63 main').click()");pg.wait_for_timeout(120)
            tas=pg.evaluate("(()=>{const f=document.querySelector('#sb63 footer').getBoundingClientRect(),m=document.querySelector('#sb63 main').getBoundingClientRect(),L=document.querySelectorAll('#sb63 main>*'),l=L.length&&L[L.length-1].getBoundingClientRect(),p=document.querySelector('#sb63 .boy68').getBoundingClientRect(),h=document.querySelector('#sb63 header div').getBoundingClientRect();return f.bottom>innerHeight+1||(l&&(l.top<m.top-1||l.bottom>f.top+1))||p.top<h.bottom-1||document.documentElement.scrollWidth>innerWidth+1})()")
            if tas:sorun.append('taşma '+ad+str(n));pg.screenshot(path=f'/tmp/sb/tasma_{tip}{n}.png')
            if n==2:pg.screenshot(path=f'/tmp/sb/{tip}.png')
            if not pg.locator('#sb63 .op').count():break
            pg.locator('#sb63 .op').first.click();n+=1
        pg.evaluate("document.querySelector('#sb63 main').click()");pg.wait_for_timeout(100);pg.screenshot(path=f'/tmp/sb/{tip}_son.png');pg.locator('#sb63 .go,#sb63 .kn79 [data-f=kapat]').first.click();pg.wait_for_timeout(300);return n
    pg.evaluate(HZ);pg.evaluate("()=>{S.acik=new Proxy({},{get:()=>1});S.panel='lord';render();}");pg.wait_for_timeout(3500);pg.screenshot(path='/tmp/sb/lord_panel.png')
    pg.locator('#app [data-t=sl79][data-k=ac]').first.click();pg.wait_for_timeout(300);d=pg.locator('#sl79 footer button',has_text='dertleşelim');ol('lord düğmesi',d.count()==1)
    if d.count():i0=pg.evaluate("S.lordIliski.istanbul||0");d.first.click();pg.wait_for_timeout(300);n=oyna('lord','lord');ol('lord sohbeti',n>=3,(n,i0,pg.evaluate("S.lordIliski.istanbul")))
    pg.evaluate("()=>{S.panel='tuccar';UI.tucSek='haber';render();}");pg.wait_for_timeout(500);pg.get_by_text('Sohbet ve haber').first.click();pg.wait_for_timeout(500);pg.screenshot(path='/tmp/sb/tuccar_panel.png');d=pg.locator('[data-t=sb63][data-k=tuccar]');ol('tüccar düğmesi',d.count()==1)
    if d.count():d.first.click();pg.wait_for_timeout(300);pg.locator('#sl79 [data-w=uzun]').click();pg.wait_for_timeout(300);ol('tüccar sohbeti',oyna('tuccar','tüccar')>=3)
    pg.evaluate("()=>{S.panel='han';hanciAc();render();}");pg.wait_for_timeout(500);pg.screenshot(path='/tmp/sb/hanci_panel.png');d=pg.locator('[data-t=sb63][data-k=hanci]');ol('hancı düğmesi',d.count()==1)
    if d.count():d.first.click();pg.wait_for_timeout(300);pg.locator('#sl79 [data-w=uzun]').click();pg.wait_for_timeout(300);ol('hancı sohbeti',oyna('hanci','hancı')>=3)
    # bütün şehirlerin lorduyla, söz bitene kadar
    q=pg.evaluate("""()=>{const B=__sb63,o={n:0,bozuk:[],tur:{},sahne:{}};S.sb63=null;S.lordIliski={};for(let t=0;t<6;t++)Object.keys(CITIES).forEach(c=>{S.gun+=3;S.lordIliski[c]=60;const w=B.kim('lord',c);if(!B.basla(w))return;const h=B.H(w),id=h.sahne.id;o.sahne[id]=(o.sahne[id]||0)+1;let n=0;while(h.sahne&&n<20){const b=B.bolum(h);B.sec(w,(n+t)%b.o.length);n++;}o.n++;h.log.forEach(x=>{if(/[{}]|undefined|NaN/.test(x.m)||w.R&&/\\b[Ll]ord/.test(x.m))o.bozuk.push(x.m);});});return o;}""")
    ol('lord sahneleri bir kez',all(v==1 for v in q['sahne'].values()) and not q['bozuk'],(q['n'],len(q['sahne']),q['bozuk'][:3]))
    ol('uzun metin biçimi',pg.evaluate("Object.values(__sb63.coz()).flat().every(s=>s.n.length>=4&&s.n.every(n=>n.h.length&&n.o.length===3&&n.o.every(o=>o.t&&o.k)))"))
    # kayıt gidiş dönüş
    ol('kayda yazılıyor',pg.evaluate("JSON.parse(JSON.stringify(S.sb63)).k!=null"))
    b.close()
print('hatalar',hata[:5]);print('SORUN' if sorun or hata else 'TEMİZ',sorun);sys.exit(1 if sorun or hata else 0)
