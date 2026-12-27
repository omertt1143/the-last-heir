import json,asyncio,http.server,threading,functools,numpy as np
from playwright.async_api import async_playwright
T={'x_N03':(282,366),'x_O21':(290,370),'x_V12':(292,356),'x_W20':(284,200),'x_W21':(290,345),'x_O23':(291,205)};N=json.load(open('cp/nok.json'))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8177),functools.partial(Q,directory='.'));threading.Thread(target=sv.serve_forever,daemon=True).start()
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page();await g.goto('http://127.0.0.1:8177/yuz3.html')
    for k,(x,y) in T.items():
        E=[]
        for S in(150,190,230,270,320,380):
            for dy in(-12,0,12):
                e=await g.evaluate(f"bul('kf/src/{k}.png',{x*2},{(y+dy)*2},{S*2},0)")
                if e:
                    q=np.array(e)/2;w=np.hypot(*(q[473]-q[468])[:2]);
                    if 25<w<60:E.append(q)
        if E:N[k]=np.median(E,0).round(2).tolist();q=np.array(N[k]);print(k,len(E),q[468][:2],q[473][:2],q[13][:2])
        else:print(k,'yok')
    json.dump(N,open('cp/nok.json','w'));await b.close()
asyncio.run(m())
