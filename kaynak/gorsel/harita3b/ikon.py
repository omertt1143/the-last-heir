import sys,base64;sys.path.insert(0,'/home/claude/the-last-heir/kaynak/test');sys.path.insert(0,'/tmp')
from ortak70 import basla
HZ=open('/tmp/eskran.py').read().split('HZ="')[1].split('"\n')[0]
with basla('/tmp/esk',414,794) as t:
    pg=t.pg;t.kur();pg.evaluate(HZ);pg.wait_for_timeout(5000)
    r=pg.evaluate("""()=>{const G=__glHarita,e=G.app.renderer.extract||G.app.renderer.plugins.extract,o={},say={};Object.values(G.yerS).forEach(y=>{say[y.tur]=(say[y.tur]||0)+1;if(['harabe','maden','oba','kacak','gocebe'].includes(y.tur)||!/koy|cete|kamp/.test(y.tur)){if(!o[y.tur])o[y.tur]=(()=>{const c=new PIXI.Container(),s=new PIXI.Sprite(y.spr.texture);s.scale.set(4);c.addChild(s);return e.canvas(c)})().toDataURL()}});const k=G.kamplar.find(k=>k.pusu);if(k)o.pusu=(()=>{const c=new PIXI.Container(),s=new PIXI.Sprite(k.spr.texture);s.scale.set(4);c.addChild(s);return e.canvas(c)})().toDataURL();return [o,say]}""")
    print(r[1],[(k,len(v)) for k,v in r[0].items()])
    for k,v in r[0].items():open('/tmp/ik_%s.png'%k,'wb').write(base64.b64decode(v.split(',')[1]))
