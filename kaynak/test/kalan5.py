#!/usr/bin/env python3
"""26 Aralık, kalan dosyaların okunması: bekâr ebeveynin çocukla vakti sınırlı, miras kızına geçince yüz değişir, elçilik nam düşürmez, harita ekran kartı belleği silinince geri gelir."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=([int(x) for x in sys.argv[1:] if x.isdigit()]+[414,736])[:2]
with basla('/tmp/kalan5',W,H) as t:
    pg,ol=t.pg,t.ol
    def sor(ad,js):
        t.kur()
        try:r=pg.evaluate("()=>{const Y=y=>S.gun-y*365-5;"+js+"}")
        except Exception as e:r=str(e)[:200]
        ol(ad,r is True,r)
    AI="S.son=null;S.es=null;S.kira={c:S.sehir,bit:99999};S.ev2={c:S.sehir,sv:0,oda:2,harem:false};S.cocuklar=[{ad:'Can',cins:'e',dogum:Y(9),bag:20}];S.mod='sehir';S.panel=null;UI.sekme='harem';UI.haremSek='cocuk';UI.a52c='Can';render();const v=()=>krlTik('krl',{dataset:{a:'krl',t:'a52',k:'cvakit'}}),b=()=>S.cocuklar[0].bag;"
    sor('bekâr ebeveyn aynı gün çocukla bir kez vakit geçirir',AI+"v();const x=b();v();v();return x===28&&b()===28||[x,b()];")
    sor('iki gün sonra yine geçirir',AI+"v();const x=b();S.gun+=2;v();return b()>x||[x,b()];")
    sor('miras kızına geçince yüz kadın olur',"S.cins='erkek';S.yz=YZ.ilk('e');S.yz.sakal='gur';S.yz.ten='esmer';YZ.yz();S.cins='kadin';const o=YZ.yz();return o.g==='k'&&!o.sakal&&!o.biyik&&o.ten==='esmer'||o;")
    sor('aynı cinsten mirasçıda ve kayıtta yüz değişmez',"S.cins='erkek';S.yz=YZ.ilk('e');S.yz.sakal='gur';YZ.yz();return S.yz.sakal==='gur'&&YZ.yz()===S.yz||S.yz;")
    sor('elçilik nam düşürür demez',AI+"const k=S.kisiler[0];k.gonul=50;S.es=k.id;S.esGun=S.gun-50;UI.haremSek='is';render();const m=document.getElementById('app').textContent;return m.includes('Elçilik')&&!/nam −/.test(m)||m.slice(0,300);")
    # harita: ekran kartı belleği silinip geri verilir
    t.kur();pg.evaluate("()=>{S.rp229z=null;S.rp229serbest=1;S.mod='dunya';S.sehir='konya';S.panel=null;S.hedef=null;S.aktif=null;S.hikayeKart=null;__yh169.kur();UI.sekme='harita';render();}");pg.wait_for_timeout(3000);t.sh('harita_once')
    pg.evaluate("()=>{window.__g0=__glHarita;window.__x=__glHarita.app.renderer.gl.getExtension('WEBGL_lose_context');__x.loseContext();}");pg.wait_for_timeout(600);pg.evaluate("()=>__x.restoreContext()");pg.wait_for_timeout(3500);t.sh('harita_sonra')
    r=pg.evaluate("()=>[__glHarita!==__g0,__glHarita.app.ticker.started,__glHarita.resim(),document.querySelectorAll('.harkap #glm canvas').length,__glHarita.app.renderer.gl.isContextLost()]")
    ol('harita bellek silinince baştan kurulur',r==[True,True,True,3 if pg.evaluate('!!__glHarita.h3') else 1,False],r)
    x=pg.evaluate("()=>{const c=__glHarita.cam;__glHarita.zoomDugme(1);return c.z;}");pg.wait_for_timeout(700)
    ol('yeni harita dokunuşa cevap verir',pg.evaluate("__glHarita.cam.z")>x,x)
