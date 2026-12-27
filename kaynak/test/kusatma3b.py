#!/usr/bin/env python3
"""3 boyutlu kuşatma ve savunma (oyun_99_kusatma3b, kusatma3b/): gerçek oyunda abluka, kamp, aletler, atış, hücum, şehre giriş, zafer; savunmada geceler, hücum, sonuç; kapatınca eski ekran.
Kullanım: python3 kaynak/test/kusatma3b.py [en boy]   (yazılımla çizildiği için döngü durdurulur, adım adım ilerletilir)"""
import os,sys
os.environ['K3']='1'
from ortak70 import basla
EN,BOY=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,760)
HZ="()=>{['hikayeKart','ruya','ogretici','enc','konusma','son','panel','aktif','savas','kusatma','esirSecim','esir207','olay161','dv67'].forEach(k=>S[k]=null);S.parsomen=false;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199,#dv67').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=90000;S.itibar=900;S.stok.bugday=900;S.stok.kereste=60;S.stok.demir=40;S.stok.komur=20;S.beceri.muhendis=350;S.ordu={acemi:300,okcu:80,sipahi:60};S.mod='sehir';}"
TASMA="()=>[...document.querySelectorAll('button,#kart>div')].filter(e=>e.offsetHeight).filter(e=>{const r=e.getBoundingClientRect();return r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1}).map(e=>e.textContent.slice(0,30))"
with basla('/tmp/k3b',EN,BOY) as T:
    pg=T.pg;ev=pg.evaluate;W=pg.wait_for_timeout;ol=T.ol
    pg.add_style_tag(content='#fl54,#al99{display:none!important}');T.kur();ev("()=>setInterval(()=>['fl54','al99'].forEach(i=>{const e=document.getElementById(i);if(e)e.hidden=true}),50)")
    def bagla():
        global F,f
        pg.wait_for_function('__k3b.hazir',timeout=90000);W(300);F=[x for x in pg.frames if 'kusatma3b' in x.url][0];f=F.evaluate;f('window.__elle=1')
    adim=lambda n,dt=.05:f("([n,d])=>{for(let i=0;i<n;i++)__k3.adim(d);__k3.ciz()}",[n,dt])
    def kart(i=0):
        k=F.query_selector('#kart:not([hidden])')
        if not k:return ''
        y=k.inner_text();tasma('kart '+y[:14]);f("i=>document.querySelectorAll('#kart button')[i].click()",i);W(120);return y
    def tasma(ad):
        t=f(TASMA)
        if t:ol('taşma yok: '+ad,False,t)
    def savasYok():
        if ev('!!S.savas'):ev("()=>{S.savas=null;render()}")
        ev("()=>{const K=S.kusatma;if(K){K.yardimDurum='yok';K.tetik=null;K.yardimGun=999;render()}}");W(100)
    # ---- kuşatma
    ev(HZ);ev("()=>{S.sehir='venedik';sehirKusatBas();S.son=null;S.savas=null;S.esirSecim=null;render();}");savasYok();bagla();adim(5);T.sh('1')
    ol('abluka 3B açıldı',f('__k3.FAZ()')=='abluka' and ev("document.querySelector('#ab43').hidden&&document.querySelector('#kf41').hidden"));tasma('abluka')
    g=ev('S.kusatma.gun');f("document.querySelector('#abn').click()");W(200);kart();ol('1 gün geçti',ev('S.kusatma.gun')==g+1)
    f("document.querySelector('#onar').click()");W(50);tasma('menü');f("document.querySelector('#kart [data-k=kapat]').click()")
    f("document.querySelector('#abk').click()");W(50);kart();adim(5);kart();ol('kamp',ev('S.kusatma.asama43')=='kamp' and f('__k3.FAZ()')=='kamp')
    for k in ('top','koc'):
        f("document.querySelector('#onar').click()");W(40);tasma('kamp işleri');f("k=>document.querySelector('#kart [data-k='+k+']').click()",k);W(200);savasYok();kart()
    ol('aletler kuruldu',ev("!!(S.kusatma.motor214.top&&S.kusatma.motor214.koc)"));adim(5);T.sh('2');tasma('kamp')
    s0=ev('S.kusatma.sur');g=ev('S.kusatma.gun')
    for i in range(3):f("()=>{__k3.sec('top');__k3.HED.set(-12,5,0);__k3.ates()}");adim(70)
    ol('top suru dövdü',ev('S.kusatma.sur')<s0,[s0,ev('S.kusatma.sur')]);adim(60);ol('atış bitince gün geçti',ev('S.kusatma.gun')>g)
    y=kart();
    if 'baskın' in y:adim(20);f("()=>{for(let i=0;i<4000&&__k3.FAZ()==='olay';i++)__k3.adim(.05)}");W(200);kart()
    savasYok();ev("()=>{const c=__kc216f.C(S.kusatma);c.kapi=0;c.duvar[1]=0;S.kusatma.sur=__kc216f.hesapSur(c);S.kusatma.garnizon=120;render()}");ol('surdaki değişiklik kaleye işlendi',f('__k3.GZ.k')==0 and f('__k3.GZ.d[1]')==0)
    A=ev('orduSay()');f("document.querySelector('#huc').click()");adim(3);ol('hücum başladı',f('!!__k3.H.H1'));f("()=>{document.querySelector('#huc').click();for(let i=0;i<400;i++)__k3.adim(.05);__k3.ciz()}");T.sh('3');f("()=>{for(let i=0;i<3000&&__k3.H.H1;i++)__k3.adim(.05)}");W(2600)
    ol('şehre girildi, savaş açıldı',ev("!!(S.savas&&S.savas.ic41)") and ev("document.querySelector('#k3b').hidden"),ev('[!!S.savas,S.kusatma&&S.kusatma.garnizon]'));ol('kayıp orduya yazıldı',ev('orduSay()')<=A)
    if ev('!!S.savas'):ev("()=>{S.savas.dusman.sayi=0;savasBitir('zafer');S.savas=null;S.esirSecim=null;render()}")
    W(900);ol('zafer sahnesi',ev("!!(S.kusatma&&S.kusatma.bitti&&S.kusatma.zafer)") and not ev("document.querySelector('#k3b').hidden") and f('__k3.FAZ()')=='son');adim(10);T.sh('4');W(4500)
    ol('sonra oyunun sonuç kartı',ev("document.querySelector('#k3b').hidden"))
    # ---- savunma
    ev("()=>{const g=gunIsle;gunIsle=function(){const r=g.apply(this,arguments);diplo('ven').d='savas';return r;};const k=krlKusatCoz;krlKusatCoz=function(c,i){return i?0:k.apply(this,arguments);};}")  # rastgele ateşkes kuşatmayı kaldırmasın
    ev(HZ);ev("()=>{S.kusatma=null;S.sehir='bursa';S.sahip=S.sahip||{};S.sahip.bursa='oyuncu';diplo('ven').d='savas';S.mulk=S.mulk||{};S.mulk.bursa=Object.assign({vali:null,halk:70,huzur:60,garnizon:150,vergi:'orta'},S.mulk.bursa||{});S.mulk.bursa.kusat={k:'ven',t:260,bit:S.gun+3,bas:S.gun};render();document.querySelector('.sv50gir').click()}");W(300);pg.wait_for_function("__k3b.kutu&&__k3b.hazir",timeout=90000);W(3000);bagla()
    for _ in range(40):
        if f('window.__k3&&__k3.FAZ()')=='sav':break
        W(400)
    ol('savunma 3B açıldı',f('__k3.FAZ()')=='sav');kart();adim(4);T.sh('5');tasma('gece')
    for n in range(4):
        if ev('__sv50.K.hucum'):break
        f("document.querySelector('#svn').click()");W(150);y=kart(2) if ev("!!(__sv50.K.plan&&__sv50.K.plan.sira)") else kart()
        if ev("!!document.querySelector('#savun50')"):
            W(300)
            if ev("__sv50.faz")=='gun':ev("document.querySelector('#savun50 [data-e=sucla]').click()")
            else:ev('__sv50.olBitir(true)')
            pg.wait_for_function("!document.querySelector('#savun50')",timeout=20000)
        adim(1);kart()
    ol('üç gece geçti, sıra hücumda',ev('__sv50.K.hucum&&__sv50.acik'),ev("[diplo('ven').d,S.gun,JSON.stringify(S.mulk.bursa.kusat||0).slice(0,80),S.mod,S.sehir]"))
    for _ in range(3):kart()
    adim(3);tasma('diziliş');bas="k=>{const b=document.querySelector('#svc [data-e='+k+']');b&&b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))}"
    f(bas,'basla');adim(60);T.sh('6');tasma('hücum');ol('hücum başladı',f('__k3.SV.FZ')=='canli')
    for i in range(140):
        adim(40)
        for k in ('yag','ates','pusu'):f(bas,k)
        if f('__k3.SV.FZ')!='canli':break
    W(300)
    if ev("!!document.querySelector('#savun50')"):
        W(500);ol('meydanda top yok',ev('__sv50.T.itop.length')==0);ev("document.querySelector('#savun50 [data-e=kapat]').click()");W(200);ev("document.querySelector('#savun50 [data-e=basla]').click()");W(200);ev("()=>{const b=document.querySelector('#savun50 [data-e=i-hepsi]');if(b)b.click();for(let i=0;i<30;i++)__sv50.ilerle(200)}");W(2500)
    adim(2);T.sh('7');y=kart();ol('savunma sonucu',('kurtuldu' in y or 'düştü' in y) and not ev('__sv50.acik'),y[:60]);W(400);ol('ekran kapandı',ev("document.querySelector('#k3b').hidden"))
    # ---- klasik ekran
    ev("()=>{CFG.k3b='0'}");ev(HZ);ev("()=>{S.sehir='viyana';sehirKusatBas();S.son=null;S.savas=null;render();}");W(500);ol('kapalıyken eski ekran',not ev("document.querySelector('#ab43').hidden"))
