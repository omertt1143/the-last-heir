"""python3 ciz.py <cikti_on_eki> <kok js klasoru> [--ev] [adlar...]  : kapali / a / o / e pozları, ağız çevresi yakın plan"""
import sys,json,http.server,threading,functools,base64,cv2,numpy as np,os
from playwright.sync_api import sync_playwright
R='/home/claude/the-last-heir'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def translate_path(s,p):
        p=p.split('?')[0]
        if p.startswith('/js/'):return JS+p[3:]
        if p=='/t.html':return '/home/claude/is/t.html'
        return R+'/docs'+p
open('t.html','w').write('''<body style="margin:0"><div id=k style="position:fixed;left:0;top:0;width:584px;height:776px"></div><script src="/js/oyun_99_canli_veri.js"></script><script src="/js/oyun_99_canli_veri_ev.js"></script><script src="/js/oyun_99_canli_motor.js"></script><script>
const dr={};const Rs=u=>new Promise((o,h)=>{const i=new Image();i.onload=()=>o(i);i.onerror=h;i.src=u});
window.P=CanliPortre.ac(document.getElementById('k'),{elle:true,alt:[2.4,2.5],oran:3,bul:async k=>{const q=/_ev\\d$/.test(k)?'derin_ev':'derin';dr[q]=dr[q]||Rs('/por/boy/'+q+'.webp');const im=await Rs('/por/boy/'+k+'.webp'),d=await dr[q],w=im.width,h=im.height,n=CANLI_PORTRE_VERI[k][9],c=document.createElement('canvas');c.width=w;c.height=h+140;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const D=x.getImageData(0,0,w,h),a=D.data;for(let i=0;i<a.length;i+=4){a[i]=a[i+1]=a[i+2]=a[i+3];a[i+3]=255}x.putImageData(D,0,0);x.drawImage(d,n%20*60,Math.floor(n/20)*70,60,70,0,h,120,140);return [im,c]}});
async function ciz(k,poz,w,h,dy,gen){await P.goster(k);const v=CANLI_PORTRE_VERI[k],m=P.tuval.width/584;P.olcek(2*960*v[2]/1552/.746,v[1]/1552);const c=document.createElement('canvas');c.width=w*poz.length;c.height=h;const x=c.getContext('2d');x.fillStyle='#777';x.fillRect(0,0,c.width,h);const W2=gen*v[2]/2*m,cy=(v[1]/2+dy*v[2]/2)*m;poz.forEach((p,i)=>{P._poz(p[3]||'sakin',p[0],p[1],p[2]||0);x.drawImage(P.tuval,292*m-W2/2,cy-W2*h/w/2,W2,W2*h/w,i*w,0,w,h)});return c.toDataURL('image/jpeg',.93)}
</script>''')
def ac(js):
    global JS;JS=js
    sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
    p=sync_playwright().start();b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':600,'height':800});g.on('pageerror',lambda m:print('E',m));g.on('console',lambda m:print('C',m.text) if m.type=='error' else 0);g.goto(f'http://127.0.0.1:{sv.server_port}/t.html');return g
POZ=[[0,0],[.86,0],[.58,.3]]
def al(g,k,poz=POZ,w=100,h=80,dy=163,gen=190):
    u=g.evaluate('a=>ciz(...a)',[k,poz,w,h,dy,gen]);return cv2.imdecode(np.frombuffer(base64.b64decode(u.split(',')[1]),'u1'),1)
def veri(js,ev=False):
    s=open(js+('/oyun_99_canli_veri_ev.js' if ev else '/oyun_99_canli_veri.js')).read();return json.loads(s[s.index('{"'):s.rindex('}')+1])
if __name__=='__main__':
    on,js=sys.argv[1:3];A=[a for a in sys.argv[3:] if a!='--ev'];g=ac(js);L=A or sorted(veri(js,'--ev' in sys.argv));T=[]
    for k in L:
        i=al(g,k);cv2.putText(i,k[:28],(2,77),0,.36,(255,255,255),2);cv2.putText(i,k[:28],(2,77),0,.36,(0,0,0),1);T.append(i)
    n=6;s=n*22
    for q in range(0,len(T),s):
        y=T[q:q+s];y+=[y[0]*0]*(-len(y)%n);cv2.imwrite(f'{on}{q//s}.jpg',np.vstack([np.hstack(y[z:z+n]) for z in range(0,len(y),n)]),[1,90])
    print(len(T))
