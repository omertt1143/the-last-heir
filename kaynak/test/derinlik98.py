"""Derinlik (oyun_98): canlı tuval her sahnede resmin tam üstünde mi, render sonrası kalıyor mu, ayarla kapanıyor mu, tek dokunuş savaşı açıyor mu, düelloda çalışıyor mu.
python3 kaynak/test/derinlik98.py [en boy]   → TEMİZ bitmeli. Ekranlar /tmp/dr98/"""
import sys
sys.path.insert(0,__file__.rsplit('/',1)[0])
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,794)
OLC="""()=>{const a=__dr98.A;if(!a)return null;const c=document.querySelector('.drn98'),r=c.getBoundingClientRect(),e=a.e,q=e.tagName==='IMG'?e.parentElement.getBoundingClientRect():(e.ownerSVGElement||e).getBoundingClientRect();
 return {ad:a.ad,n:document.querySelectorAll('.drn98').length,d:[r.left-q.left,r.top-q.top,r.right-q.right,r.bottom-q.bottom].map(x=>Math.round(x)),im:e.tagName==='IMG'}}"""
TEM="S.hikayeKart=null;S.dv67=null;S.olay161=null;S.konusma=null;document.querySelectorAll('#dv67,#sonkart,#nr225,#sf194,#sh192,#nf193').forEach(e=>e.remove());"
with basla('/tmp/dr98',W,H) as t:
    pg=t.pg;de=lambda ok,ad,ek='':t.ol(ad,ok,ek);t.kur()
    def sahne(ad,kod,bek=1500):
        pg.evaluate("()=>{"+TEM+kod+"}")
        pg.evaluate("()=>{if(S.hikayeKart){S.hikayeKart=null;render();}}")
        pg.wait_for_timeout(bek);o=pg.evaluate(OLC)
        if not o and not pg.evaluate("()=>[...document.querySelectorAll('.asahne,.hy-f,.fon68,.fsres,svg.sh200sv')].some(e=>e.getBoundingClientRect().height>=64)"):print('–',ad,'(bu ekranda resim yok)');return
        pg.screenshot(path='/tmp/dr98/%s.png'%ad)
        de(bool(o) and o['n']==1 and (max(abs(x) for x in o['d'])<=2 or (o['im'] and o['d'][0]<=2 and o['d'][2]>=-2)),ad,o);return o
    pg.evaluate("()=>{UI.modal=null;S.son=null;S.haber=null;S.mod='sehir';S.panel=null;S.aktif=null;S.tanisYarim=null;S.itibar=5000;render();}")
    sahne('sehir','')
    for k in ('han','demirci','arena','arka','lord','tuccar','banka','m_ibadet'):sahne(k,"S.panel='%s';render();"%k)
    # kamera iki uçtayken resmin kenarı görünmez
    for k in ('han','arka','tuccar'):
        pg.evaluate("k=>{S.hikayeKart=null;S.panel=k;render();S.hikayeKart=null;render();}",k);pg.wait_for_timeout(900)
        for x in (-1,1):pg.mouse.move(W/2,H/2);pg.mouse.down();pg.mouse.move(W/2+x*W/2.6,H/2-x*60);pg.wait_for_timeout(700);pg.screenshot(path='/tmp/dr98/uc_%s_%d.png'%(k,x));pg.mouse.up()
    sahne('sehir',"S.panel=null;render();")  # han ve ötekiler artık oyun_99_derin_resim'in tablosudur, düz resim yalnız şehir ekranında kaldı
    pg.evaluate("()=>{const c=document.querySelector('.drn98');for(let i=0;i<5;i++)render();}")
    de(pg.evaluate("()=>{const c=document.querySelector('.drn98');return !!c&&c.isConnected&&document.querySelectorAll('.drn98').length===1}"),'beş çizimden sonra tuval yerinde')
    pg.evaluate("()=>{CFG.az=1;render();__dr98.tara();}");de(pg.evaluate("()=>!__dr98.A&&!document.querySelector('.drn98')"),'animasyonlar kapalıyken düz resim')
    pg.evaluate("()=>{CFG.az=0;render();__dr98.tara();}");pg.wait_for_timeout(500);de(pg.evaluate("()=>!!__dr98.A"),'açılınca geri gelir')
    ENC="S.panel=null;S.ordu={acemi:40};orduSay();S.asker.sayi=40;S.aktif={tur:'yol',from:'istanbul',to:'moskova',p:.3,gecen:0,durdu:true,gun:5};S.mod='dunya';S.enc={tip:'haydut',ad:'Kara İvan',sayi:12,metin:'Kara İvan ve 12 adamı yolu kesmiş.'};render();"
    sahne('haydut',ENC);pg.evaluate("()=>{__dr98.cam.x=1}");pg.wait_for_timeout(60)
    r=pg.evaluate("()=>{const L=[...document.querySelectorAll('.hy-s .hy-r,.hy-s .hy-a')].map(e=>e.style.translate);return L}");de(len(set(r))>1,'reis ve adamları ayrı hızda kayar',r[:4])
    q=pg.evaluate("()=>{const b=[...document.querySelectorAll('button')].find(b=>/^\\W*Savaş/.test(b.textContent)&&b.offsetWidth);const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}")
    for i in range(3):pg.mouse.click(*q)
    pg.wait_for_timeout(1500);o=pg.evaluate("()=>({savas:!!S.savas,enc:!!S.enc,hy:document.querySelectorAll('.hy-s').length,tuval:!!document.querySelector('.drn98')})");pg.screenshot(path='/tmp/dr98/savas.png')
    de(o['savas'] and not o['hy'] and not o['tuval'],'üç hızlı dokunuş: savaş bir kez açılır, sahne kapanır',o)
    pg.evaluate("()=>{S.savas=null;S.enc=null;S.aktif=null;render();S.panel=null;duelloBaslat({ad:'Kabadayı Ali',ek:0});render();}");pg.wait_for_timeout(3000);pg.screenshot(path='/tmp/dr98/duello.png')
    de(pg.evaluate("()=>!!window.__dl30.G&&window.__dl30.G.bilgi().derin"),'düelloda derinlik çizilir');de(pg.evaluate("()=>!__dr98.A"),'düello açıkken alttaki sahne çizilmez')
    pg.evaluate("()=>{S.duello=null;render();}")
    sahne('lord_konus',"S.itibar=5000;S.namT170=99;S.kusatma=null;S.mod='sehir';S.sehir='istanbul';S.panel='lord';render();__sb63.ac('lord','istanbul')",4500)
    # tuval ekrana gerçekten basılıyor mu: üst yarı siyah kalmamalı
    from PIL import Image
    im=Image.open('/tmp/dr98/lord_konus.png').convert('L').crop((int(W*.55),int(H*.12),int(W*.9),int(H*.3)));de(sum(im.resize((8,8)).getdata())/64>25,'lordla konuşmada resmin üstü siyah kalmaz')
