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
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None,args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=t.pg=b.new_context(viewport={'width':W,'height':H},has_touch=True,service_workers='block').new_page();pg.set_default_timeout(int(os.environ.get('SURE','5000')))
        if not os.environ.get('K3'):pg.add_init_script('window.__k3yok=1')  # kuşatma sınamaları eski 2B ekrana göredir; 3 boyutlu ekranın sınaması kusatma3b.py
        if not os.environ.get('D3'):pg.add_init_script('window.__d3yok=1')  # düello sınamaları eski sıra tabanlı ekrana göredir; 3 boyutlusunun sınaması duello3b.py
        if os.environ.get('H3YOK'):pg.add_init_script('window.__h3yok=1')  # eski düz harita (yeni 3 boyutlusunun sınaması harita3b.py)
        if os.environ.get('DIL')=='en':  # sınamayı İngilizce yürütür, çevrilmemiş yazıları /tmp/dil_topla/<sınama>.json'a biriktirir
            pg.add_init_script("localStorage.setItem('tlh_dil','en');setInterval(()=>{const D=window.__dil;if(!D)return;if(!D.eksik)D.eksik=new Map();let o={};try{o=JSON.parse(localStorage.getItem('__ek')||'{}')}catch(e){}for(const k of D.eksik.keys())o[k]=1;try{localStorage.setItem('__ek',JSON.stringify(o))}catch(e){}},250)")
            import json;_so=json.loads(open(K+'/js/dil_en.js',encoding='utf-8').read().split('=',1)[1].rstrip().rstrip(';'));_gt=pg.get_by_text
            pg.get_by_text=lambda t,**k:_gt(_so.get(t,t) if isinstance(t,str) else t,**k)
        pg.on('pageerror',lambda e:t.hata.append(str(e)[:400]));pg.on('console',lambda m:t.hata.append(m.text[:400]) if m.type=='error' else None)
        def ol(ad,ok,ek=''):
            print(('✓ ' if ok else '✗ ')+ad,ek if not ok else '',flush=True)
            if not ok:t.sorun.append(ad)
        def yukle():
            pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
            for _ in range(4):
                try:pg.get_by_text(__import__('re').compile('Geç|Skip')).first.click(timeout=1000)
                except Exception:pass
        def kur(**o):pg.evaluate("(K)=>{"+KART+"const o=K[1];eval(K[0])(o);S.gd71=null;S.prn=null;S.yd72=null;S.zn67={};if(window.__yt78)__yt78.kapali=1;if(window.__kd99)__kd99.kapali=1;"+"}",[KUR,o]);pg.evaluate('render()');pg.wait_for_timeout(300)
        def sig(sec='.tam68 .sfic button,.tam68 p,.tam68 .dust'):return pg.evaluate("(s)=>{const o=[];document.querySelectorAll(s).forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.bottom>innerHeight+1||r.top<-1||r.right>innerWidth+1||r.left<-1))o.push(Math.round(r.top)+'-'+Math.round(r.bottom)+' '+e.textContent.slice(0,40));});return o;}",sec)
        t.ol,t.kur,t.sig,t.yukle,t.sh=ol,kur,sig,yukle,lambda a:pg.screenshot(path=f'{kls}/{a}.png')
        yukle()
        try:yield t
        except BaseException as e:t.sorun.append('YARIDA KALDI: '+str(e)[:120]);raise
        finally:
            if os.environ.get('DIL')=='en':
                import json,sys;os.makedirs('/tmp/dil_topla',exist_ok=True)
                try:open('/tmp/dil_topla/'+os.path.basename(sys.argv[0])[:-3]+'.json','w').write(pg.evaluate("localStorage.getItem('__ek')||'{}'"))
                except Exception as e:print('toplanamadı',e)
            print('HATA',t.hata[:6]);print('TEMİZ' if not t.sorun and not t.hata else ('SORUN',t.sorun));b.close()
