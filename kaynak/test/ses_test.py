import json,subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8765','-d','/home/claude'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
src=open('/home/claude/test/sweep158.py').read();START=src.split("JS='''")[1].split("'''")[0]
DUR=[("istanbul sehir","S.dugun=null;S.kusatma=null;S.savas=null;S.aktif=null;S.mod='sehir';S.panel=null;S.sehir='istanbul'","sehir"),
("venedik sehir","S.sehir='venedik'","sehir_bati"),
("venedik han","S.panel='han'","han_bati"),
("paris sehir","S.panel=null;S.sehir='paris'","sehir_bati"),
("moskova","S.sehir='moskova'","sehir"),
("tebriz","S.sehir='tebriz'","sehir_dogu"),
("kahire","S.sehir='kahire'","sehir_dogu"),
("istanbul han","S.sehir='istanbul';S.panel='han'","sehir"),
("dunya","S.panel=null;S.mod='dunya'","yol"),
("sehir2","S.mod='sehir'","sehir"),
("dunya2","S.mod='dunya'","yol2"),
("savas","S.mod='sehir';S.savas={bitti:false,dusman:{ad:'x',sayi:5}}","savas"),
("kusatma","S.savas=null;S.kusatma={id:1,ad:'k',garnizon:10,ilk:10,sur:100,moral:80,gun:0,kayit:[]}","savas2"),
("dugun osm","S.kusatma=null;const k=S.kisiler&&S.kisiler[0];S.dugun={es:k?k.id:0};if(k)k.sehir='bursa'","dugun_dogu"),
]
bad=0
with sync_playwright() as p:
  b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);pg=b.new_page(viewport={'width':414,'height':794})
  errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://localhost:8765/tg.html');pg.wait_for_timeout(800);pg.evaluate(START);pg.wait_for_timeout(500)
  pg.mouse.click(5,5)
  for ad,js,bek in DUR:
    try:pg.evaluate("()=>{"+js+";try{render()}catch(e){};}")
    except Exception as e:print('JS',ad,e)
    pg.wait_for_timeout(700)
    r=pg.evaluate("()=>{const X=window.__ses95,s=X.secim();const a=X.A[s.acik];return {acik:s.acik,duk:s.duk,cal:a?!a.paused:false,rs:a?a.readyState:-1,err:a&&a.error?a.error.code:0}}")
    ok=r['acik']==bek and r['cal'] and not r['err']
    if not ok:bad+=1
    print('✓' if ok else '✗',ad,'→',r,'(beklenen',bek+')')
  # tek seferlikler
  pg.evaluate("()=>{S.dugun=null;S.mod='sehir';S.sehir='venedik';render();S.gun=(S.gun||0)+10;S.sehir='bursa';const r=Math.random;Math.random=()=>0;render();Math.random=r;}");pg.wait_for_timeout(2600)
  print('ezan',pg.evaluate("()=>{const X=window.__ses95;return {duk:X.secim().duk}}"))
  pg.evaluate("()=>window.__ses95.tekCal('davul')");pg.wait_for_timeout(500)
  for f in ['ezan','davul']:
    print(f,pg.evaluate("async(u)=>{const r=await fetch('ses/'+u+'.mp3');return r.status}",f))
  print('JS hata:',errs[:3])
  b.close()
srv.terminate();sys.exit(1 if bad or errs else 0)
