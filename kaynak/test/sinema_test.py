import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','/tmp/rsrv.py','8766','/tmp/sv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
src=open('/home/claude/test/sweep158.py').read();START=src.split("JS='''")[1].split("'''")[0]
EXE=sys.argv[1] if len(sys.argv)>1 else None
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=EXE,args=['--autoplay-policy=no-user-gesture-required']) if EXE else p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
  pg=b.new_page(viewport={'width':414,'height':794});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://localhost:8766/tg.html');pg.wait_for_timeout(800);pg.evaluate(START);pg.wait_for_timeout(400)
  pg.wait_for_timeout(2500);pg.evaluate("()=>{const o=document.getElementById('sinema');if(o)o.remove();delete window.__snVidYok;S.parsomen=true;S.gun=0;S.sinemaGoruldu=false;render();}");pg.wait_for_timeout(2500)
  r=pg.evaluate("()=>{const o=document.getElementById('sinema');const v=document.getElementById('snVid');return {ov:!!o,vid:!!v,cls:o&&o.className,rs:v&&v.readyState,err:v&&v.error&&v.error.code,t:v&&v.currentTime,yedek:!!window.__snVidYok}}");print('başlangıç',r)
  if r['vid'] and not r['yedek']:
    for t in [16,24,40,58,64,92]:
      pg.evaluate(f"()=>{{document.getElementById('snVid').currentTime={t}}}");pg.wait_for_timeout(1300)
      print(t,pg.evaluate("()=>[...document.querySelectorAll('.vyz.on')].map(e=>e.textContent)"))
      if t==24:pg.screenshot(path='/tmp/mt/sn24.png')
    pg.evaluate("()=>{document.getElementById('snVid').currentTime=97.2}");pg.wait_for_timeout(1800);pg.screenshot(path='/tmp/mt/snson.png')
    print('başlık',pg.evaluate("()=>document.getElementById('vBas').className"))
    pg.wait_for_timeout(9500)
  else:
    pg.wait_for_timeout(1500);pg.click('#snAtla');pg.wait_for_timeout(1500)
  print('son',pg.evaluate("()=>({ov:!!document.getElementById('sinema'),gor:S.sinemaGoruldu,pars:!!document.querySelector('.parsomen')})"),'JS',errs[:3])
  b.close()
srv.terminate()
