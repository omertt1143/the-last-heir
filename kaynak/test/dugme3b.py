#!/usr/bin/env python3
"""Düellodaki her düğme yazdığı işi yapıyor mu (gerçek dokunuşla), sancak dalgalanıyor mu, savaş alanı haritadaki yerden mi geliyor. Resimler /tmp/dugme3b"""
import sys,os;os.environ['D3']='1';sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(x) for x in (sys.argv[1:3] or (414,736)))
F="document.querySelector('#d3b iframe').contentWindow"
with basla('/tmp/dugme3b',W,H) as t:
    pg,ol,w=t.pg,t.ol,t.pg.wait_for_timeout;js=pg.evaluate;js("localStorage.tlh_d3b=JSON.stringify({n:9,h:'orta'})")
    def hazir():
        for _ in range(120):
            if js("()=>!!(S.duello&&document.querySelector('#d3b')&&!document.querySelector('#d3b').hidden&&document.querySelector('#d3b .d3y').hidden&&"+F+".__d3&&"+F+".__d3.d)"):return True
            w(250)
        return False
    def dok(s,ic=True):# gerçek dokunuş: düğmenin ortası, üstünde başka şey varsa yakalanır
        r=js("([s,ic])=>{const D=ic?"+F+".document:document,e=D.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect(),o=ic?document.querySelector('#d3b iframe').getBoundingClientRect():{left:0,top:0},x=b.left+b.width/2,y=b.top+b.height/2,u=D.elementFromPoint(x,y);return [x+o.left,y+o.top,!!u&&(u===e||e.contains(u)),b.width>0&&b.top>=0&&b.bottom<=innerHeight+1]}",[s,ic])
        if not r or not r[2] or not r[3]:return ol('dokunulabilir: '+s,False,r)
        pg.mouse.click(r[0],r[1]);w(350);return True
    K=lambda:js("()=>"+F+".__d3.kip")
    def duel(tip='reis',ad='Kara Yusuf',ek=''):
        t.kur();js("([t,a])=>{S.ekran='oyun';S.dal=S.duello=S.savas=S.son=null;S.can=100;S.enerji=100;S.rp229z=null;document.querySelectorAll('#s134').forEach(e=>e.remove());duelloBaslat({tip:t,ad:a,sayi:12,hasar:10,sure:3.6,ek:0,odul:0});"+ek+"render();}",[tip,ad]);return hazir()
    ol('düello açıldı',duel());ol('anlatım açık',K()=='yardim');dok('#anladim');ol('Anladım → dövüş başlar',K()=='dovus')
    js("()=>{"+F+".__d3.d.akil=()=>{};}")
    dok('#dur');z=js("()=>"+F+".__d3.d.z");w(500);ol('Dur → dövüş durur',K()=='mola' and js("()=>"+F+".__d3.d.z")==z);t.sh('dur')
    ol('dövüşte hız ve kendiliğinden blok düğmesi yok',js("()=>!"+F+".document.querySelector('#hizlar,#oto')"))
    dok('#devam');ol('Devam et → sürer',K()=='dovus');js("()=>{const d="+F+".__d3.d;d.o.oto=true;d.akil=()=>{};d.birak();d.p.dur='serbest';d.nefes=100;d.saldir(1);d.zincir=0;}");w(2600);r=js("()=>{const d="+F+".__d3.d;return [d.say.blok,d.can===d.canMax]}");ol('kendiliğinden blok gerçekten bloklar',r[0]>=1 and r[1],r)
    dok('#dur');dok('#nasil');ol('Nasıl oynanır → anlatım',K()=='yardim');dok('#anladim');ol('anlatımdan dövüşe dönülür',K() in('dovus','mola'),K())
    if K()!='mola':dok('#dur')
    dok('#birak');w(900);r=js("()=>[!S.duello||!!S.duello.bitti,S.duello&&S.duello.zafer]");ol('Teslim ol → dövüş yenilgiyle biter',r[0] and not r[1],r);t.sh('teslim')
    # çubuklar
    duel();js("()=>{const d="+F+".__d3.d;d.akil=()=>{};}")
    def cub(x,dx,dy,bak):
        pg.mouse.move(x,H-152);pg.mouse.down();pg.mouse.move(x+dx,H-152+dy,steps=3);w(250);r=js(bak);pg.mouse.up();w(700);return r
    for ad,dx,dy in(('sol',-40,0),('sag',40,0),('tepe',0,-40)):
        r=cub(82,dx,dy,"()=>"+F+".__d3.d.p.blok");ol('sol çubuk '+ad+' → o yana blok',r==ad,r);r=cub(W-82,dx,dy,"()=>["+F+".__d3.d.p.dur,"+F+".__d3.d.p.hat]");ol('sağ çubuk '+ad+' → o yana gerer',r==['ger',ad],r)
    ol('bırakınca vurdu',js("()=>"+F+".__d3.d.kalan<"+F+".__d3.d.gerek"));js("()=>{const d="+F+".__d3.d,k=d.kac.bind(d);d.nefes=100;window.__kac=0;d.kac=()=>{k();if(d.p.dur==='kac')window.__kac=1;};}");r=cub(82,0,40,"()=>window.__kac");ol('sol çubuk aşağı → geri sıçrar',r==1,r)
    # karar düğmeleri
    for k,ne in(('oldur','Öldür'),('af','Bağışla'),('esir','Esir al')):
        duel('reis','Hasan '+k);js("()=>{const d="+F+".__d3.d;d.akil=()=>{};d.r.dur='topar';d.r.T=9999;d.r.t=0;d.r.blok=null;d.p.dur='kur';d.p.hat='sag';d.p.t=0;d.p.T=1;d.kalan=.5;window.__k280='';document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-d280]');if(b)window.__k280=b.dataset.d280;},true);}")
        for _ in range(30):
            if K()=='karar':break
            w(200)
        if k=='oldur':t.sh('karar')
        dok(f'#karar [data-k="{k}"]');w(1500)
        if k=='oldur':cub(W-82,0,-42,'()=>1')
        if k=='af':cub(82,0,-42,'()=>1')
        for _ in range(60):
            if js("()=>window.__k280"):break
            w(300)
        r=js("()=>window.__k280");ol(ne+' → oyuna o karar yazılır',r==k,r)
    # saflara dalma: sancak, yer, aradaki ve dövüş içindeki geri dönme
    def saf(ur):
        t.kur();js("(u)=>{document.querySelectorAll('#s134').forEach(e=>e.remove());S.dal=S.duello=S.savas=S.son=null;S.can=100;S.rp229z=null;S.enerji=100;S.ordu={acemi:60};S.mod='dunya';S.panel=null;if(u)S.poz218={x:u[0],y:u[1]};savasBaslat({ad:'Haydutlar',sayi:60});S.savas.faz='sec';S.savas.kendin=true;__sd180.basla();}",ur);return hazir()
    ol('saflara dalındı',saf(None));B="()=>{const a="+F+".__d3.sh.set.al;return a.map(x=>{const p=x.b.geometry.attributes.position;return [p.array[18*3+2],p.array[2],p.array[9*3+2]].map(v=>+v.toFixed(4))})}";N=[]
    for _ in range(14):N.append(js(B));w(170)
    uc=[n[0][0] for n in N];di=[n[0][1] for n in N];ol('sancağın ucu dalgalanır, direk tarafı durur',max(uc)-min(uc)>.06 and max(map(abs,di))<.01,(round(max(uc)-min(uc),3),di[:2]));t.sh('saf')
    js("()=>{const d="+F+".__d3.d;d.akil=()=>{};d.r.dur='topar';d.r.T=9999;d.r.t=0;d.r.blok=null;d.p.dur='kur';d.p.hat='sag';d.p.t=0;d.p.T=1;d.kalan=.5;}")
    for _ in range(40):
        w(120)
        if js("()=>!!(S.dal&&S.dal.i===1&&!document.querySelector('#d3b .d3g').hidden)"):break
    dok('#d3b .d3g button',False);w(600);ol('arada Saflarına dön → savaşa döner',js("()=>!S.dal&&!S.duello&&!!S.savas"))
    saf(None);js("()=>{"+F+".__d3.d.akil=()=>{};}");dok('#dur');ol('düğmenin adı Saflarına dön',js("()=>"+F+".document.querySelector('#birak').textContent")=='Saflarına dön');dok('#birak');w(700);ol('dövüşte Saflarına dön → savaşa döner',js("()=>!S.dal&&!S.duello&&!!S.savas"))
    # yer: haritanın her yanından gerçek noktalar, resim o noktanın arazisine uyar
    js("()=>{S.dal=S.duello=S.savas=S.kusatma=null;S.mod='dunya';S.sekme='dunya';UI.sekme='harita';render();}")
    for _ in range(40):
        if js('()=>{try{return !!__ur29.uret}catch(e){return false}}'):break
        w(500)
    r=js("""()=>{const o={},bad=[];const D=__ur29.uret,es={ova:/_ova|_kusatma|koy|kiyi/,tepe:/_tepe|_kusatma|koy|kiyi/,orman:/_orman|_kusatma|koy|kiyi/,gecit:/_gecit|_kusatma|koy|kiyi/,col:/col|_kusatma|koy|kiyi/,nehir:/bataklik|_kusatma|koy|kiyi/,kar:/kar/};if(!D)return null;for(let i=0;i<260;i++){const x=40+i*37%190,y=30+i*61%130;if(D.yer(x,y).islak<.4)continue;const Y=__su41.slim(D.yer(x,y));S.savas={ur41:{k:0,Y}};S.dal={mod:'savas',set:'kabadayi',dizi:['kalkan'],adlar:['a'],img:['cp_kalkan'],i:0};const u=__d3b.veri(Object.assign({tip:'saf',ad:'a (1/1)',can:50,canMax:100,kalan:3,gerek:3,hasar:10,sure:3,ek:0})).yer.url;const k=u.split('/').pop();o[k]=(o[k]||0)+1;if(!es[Y.tur].test(k))bad.push([Y.tur,k]);}S.savas=S.dal=null;return [o,bad.slice(0,5)]}""");print('  ',r);ol('arka plan haritadaki araziye uyar',bool(r) and not r[1] and len(r[0])>=6,r)
    # düelloyu açan düğmeler ve yolda yerin okunması
    def bas3(d):js("(d)=>{document.querySelectorAll('#dn4').forEach(e=>e.remove());const b=document.createElement('button');b.id='dn4';for(const k in d)b.dataset[k]=d[k];document.body.append(b);b.click();}",d)
    def sade():t.kur();js("()=>{document.querySelectorAll('#s134').forEach(e=>e.remove());S.dal=S.duello=S.savas=S.son=S.aktif=S.kusatma=null;S.can=100;S.enerji=100;S.para=500;S.rp229z=null;S.yaraliGun=0;S.mod='dunya';}")
    sade();bas3({'a':'arenaGir','i':'0'});ol('arena düğmesi → 3B düello',hazir() and js("()=>S.duello.tip")=='arena')
    for x,y in js("()=>{const o=[],D=__ur29.uret;for(const f of[q=>q.tur==='orman'&&!q.koy&&!q.kale&&!q.kiyi,q=>q.tur==='gecit'&&!q.koy&&!q.kale&&!q.kiyi,q=>q.kiyi&&!q.koy&&!q.kale&&q.tur!=='kar'])for(let i=0;i<6000;i++){const x=20+i*37%280,y=20+i*61%150;if(D.yer(x,y).islak<.4)continue;if(f(__su41.slim(D.yer(x,y)))){o.push([x,y]);break;}}return o}") or []:
        sade();js("([x,y])=>{S.poz218={x,y};const G=window.__glHarita;if(G&&G.oyuncu){G.oyuncu.x=x;G.oyuncu.y=y;}S.enc={tip:'haydut',ad:'Kara Yusuf',sayi:12};}",[x,y]);bas3({'a':'encSec','k':'reis'});o=hazir()
        r=js("()=>{const k=__ur29.konum(),Y=__su41.slim(__ur29.uret.yer(k.x,k.y));return [Y.tur,!!Y.kiyi,__d3b.veri(S.duello).yer.url.split('/').pop(),mevsim()]}");ol('reis düğmesi → 3B, yer: '+str(r[2]),o and(('kiyi' in r[2]) if r[1] else r[0] in r[2]) or r[3]=='kis',r);t.sh('reis_'+r[2][:-4])
    # Ayarlar › Oynanış: yön okları ve kendiliğinden blok
    def sec(k):js("(k)=>{UI.girisSek='ayar';UI.gy='oyna';S.ekran='baslangic';S.duello=null;render();}",k);w(300);e=pg.locator('[data-a="d3ay"][data-v="%s"]'%k);b=e.get_attribute('aria-checked');e.click();w(200);return [b,e.get_attribute('aria-checked')]
    def ok_():return js("()=>{const W="+F+",d=W.__d3.d;d.akil=()=>{};d.r.dur='kur';d.r.hat='sol';d.r.T=3000;d.r.t=2700;W.__d3.kare(20);return [W.document.querySelector('#yon').getAttribute('class'),d.o.oto]}")
    duel();ol('okla: ok görünür, blok elde',ok_()==['sol var',False]);r=sec('ok');t.sh('oynanis');ol('ok kapandı',r==['true','false'],r);r=sec('o');ol('blok açıldı',r==['false','true'],r)
    duel();r=ok_();ol('oksuz: ok çıkmaz, kendiliğinden blok açık',r==['',True],r);js("()=>{UI.gy=null;}");sec('ok');sec('o');duel();r=ok_();ol('geri açılınca döner',r==['sol var',False],r)
    def hal_():return js("()=>{const W="+F+",d=W.__d3.d;d.akil=()=>{};d.r.dur='kur';d.r.hat='sol';d.r.T=3000;d.r.t=2700;W.__d3.kare(20);return W.document.querySelector('#an').style.opacity}")
    duel();ol('halka açıkken görünür',hal_()=='1');js("()=>{UI.gy=null;}");sec('hal');t.sh('oynanis');duel();ol('halka kapanınca çıkmaz',hal_()=='0');js("()=>{UI.gy=null;}");sec('hal');duel();ol('halka geri açılır',hal_()=='1')
    js("()=>{S.ekran='baslangic';UI.girisSek='ayar';UI.gy=null;S.duello=null;render();}");w(300);t.sh('ayarlar');ol('Ayarlar sığar',js("()=>{const e=document.querySelector('.gy-ic');return e.scrollHeight<=e.clientHeight+1}"));js("()=>{UI.girisSek='ana';}")
    # ayar
    t.kur();js("()=>{CFG.d3b='1';}");ol('3B açıkken düello 3B',js("()=>__d3b.var()"));js("()=>{const b=document.createElement('button');b.dataset.a='d3bSet';b.dataset.v='0';b.id='dn3';document.body.append(b);b.click();}");ol('Ayar: kapat → eski ekran',not js("()=>__d3b.var()"));js("()=>document.querySelector('#dn3').click()");ol('Ayar: aç → 3B',js("()=>__d3b.var()"))
    # internet takılırsa çıkan düğme
    t.yukle();pg.route('**/duello3b/k/**',lambda r:None);js("()=>{CFG.d3b='1';}");sade();js("()=>{duelloBaslat({tip:'reis',ad:'Kara Yusuf',sayi:12,hasar:10,sure:3.6,ek:0});render();}")
    for _ in range(80):
        if js("()=>{const b=document.querySelector('#d3b .d3y button');return !!b&&!b.hidden}"):break
        w(500)
    t.sh('klasik');dok('#d3b .d3y button',False);w(900);ol('Klasik ekranla aç → eski ekran',js("()=>!!S.duello&&!!document.querySelector('.dl30y')&&!document.querySelector('#d3b')"));pg.unroute('**/duello3b/k/**')
sys.exit(1 if t.sorun or t.hata else 0)
