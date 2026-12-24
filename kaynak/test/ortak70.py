"""oyun_70 ve sonrası sınamaların ortak kurulumu: sunucu, tarayıcı, temiz oyun hâli."""
import os,functools,threading,http.server
from contextlib import contextmanager
from playwright.sync_api import sync_playwright
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
class S0(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def handle_one_request(self):
        try:super().handle_one_request()
        except ConnectionError:pass
BAS=open(K+'/kaynak/test/sweep158.py').read().split("JS='''")[1].split("'''")[0]
KUR=open(K+'/kaynak/test/isyan.py').read().split('KUR="""')[1].split('"""')[0].replace('\\\\','\\')
KART="['hikayeKart','tanis','ruya','parsomen','dugun','aw','sohbet','enc','esirSecim','esir207','son','olay161','konusma','olum','kr226','dv67','savas','duello','kusatma'].forEach(k=>{S[k]=null;});['kr226','nr225','dv67','yr67','sonkart','mn61','mk61'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove();});"
class T:
    pass
@contextmanager
def basla(kls,W=414,H=736):
    os.makedirs(kls,exist_ok=True);sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
    t=T();t.hata=[];t.sorun=[]
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None,args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=t.pg=b.new_context(viewport={'width':W,'height':H},has_touch=True,service_workers='block').new_page();pg.set_default_timeout(5000)
        pg.on('pageerror',lambda e:t.hata.append(str(e)[:400]));pg.on('console',lambda m:t.hata.append(m.text[:400]) if m.type=='error' else None)
        def ol(ad,ok,ek=''):
            print(('✓ ' if ok else '✗ ')+ad,ek if not ok else '',flush=True)
            if not ok:t.sorun.append(ad)
        def yukle():
            pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
            for _ in range(4):
                try:pg.get_by_text('Geç',exact=False).first.click(timeout=1000)
                except Exception:pass
        def kur(**o):pg.evaluate("(K)=>{"+KART+"const o=K[1];eval(K[0])(o);S.gd71=null;S.prn=null;S.yd72=null;S.zn67={};if(window.__yt78)__yt78.kapali=1;"+"}",[KUR,o]);pg.evaluate('render()');pg.wait_for_timeout(300)
        def sig(sec='.tam68 .sfic button,.tam68 p,.tam68 .dust'):return pg.evaluate("(s)=>{const o=[];document.querySelectorAll(s).forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.bottom>innerHeight+1||r.top<-1||r.right>innerWidth+1||r.left<-1))o.push(Math.round(r.top)+'-'+Math.round(r.bottom)+' '+e.textContent.slice(0,40));});return o;}",sec)
        t.ol,t.kur,t.sig,t.yukle,t.sh=ol,kur,sig,yukle,lambda a:pg.screenshot(path=f'{kls}/{a}.png')
        yukle()
        try:yield t
        finally:print('HATA',t.hata[:6]);print('TEMİZ' if not t.sorun and not t.hata else ('SORUN',t.sorun));b.close()
