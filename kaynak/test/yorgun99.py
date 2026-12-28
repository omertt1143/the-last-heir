#!/usr/bin/env python3
"""Savaş yorgunluğu (oyun_99_yorgun): sayaç, sebepler, barış teklifi, divanın barışı, kuşatma yasağı, ekran, eski kayıt. Kullanım: yorgun99.py [en boy]. Resimler /tmp/yr99"""
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SIF="""(o)=>{clearInterval(TICK);['aktif','av97','avk97','dv67','enc','konusma','hikayeKart','olay161','son','poz218','intikam','mola','savas','duello','kov218','kr226','esir207','esirSecim','encCete','hizmet','hb99','yerOlay','ikna','kusatma','sohbet','ruya','parsomen','ogretici','es88','th99'].forEach(k=>S[k]=null);S.rp229z=0;S.rp229serbest=1;S.tanit=new Proxy({},{get:()=>1,set:()=>true});if(S.zincir)S.zincir.adim=99;S.yol199=null;S.kart208=[];
 document.querySelectorAll('#np169k,#nr225,#kr226,#dv67,#tk238k,#bl208,#nf193,#yl199,#bl79').forEach(e=>e.remove());if(__fl54.acik())__fl54.kapat();__yt78.kapali=1;S.gun=o.gun||400;S.para=9000;S.can=100;S.gorevler=[];S.zn67={};S.yg208={};S.al99={gl:{tanis:1},son:9e6,yen:-99};S.ordu={azap:60};orduSay();S.itibar=1500;S.stok.bugday=900;S.yoldas=[];S.lordIliski={};S.beceri.siyaset=0;S.beceri.hitabet=45;S.asker.moral=80;
 S.diplo={};S.sahip={};S.mulk={};S.devlet=o.devlet?{ad:'Deneme Beyliği',gun:300}:null;(o.c||['bursa','izmir','ankara']).forEach(c=>{S.sahip[c]='oyuncu';S.mulk[c]={garnizon:400,vergi:'orta',huzur:60,vali:null,alinan:100,eski:'osm',eskiLord:'x'};});S.sehir='bursa';S.mod='sehir';S.panel=null;UI.sekme='harita';UI.krlKral=null;UI.krlSek=null;const D=diplo('ven');D.d='savas';D.bas=S.gun-(o.g||0);D.skor=o.sk||0;render();}"""
with basla('/tmp/yr99',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur();W8=pg.wait_for_timeout;js=lambda k:pg.evaluate("()=>{const Y=__yr99,X=diplo('ven');"+k+"}")
    kur=lambda **o:pg.evaluate(SIF,o)
    kur();ol('yeni savaş sıfırdan başlar',js("return [Y.b('ven'),Y.o('ven')]")==[0,0],js("return [Y.b('ven'),Y.o('ven')]"))
    g=js("for(let i=0;i<50;i++){S.gun++;Y.gun();}return [Y.b('ven'),Y.o('ven')]");ol('gün yorar, küçük devlet daha çabuk',19<g[0]<21 and g[1]>g[0],g)
    ol('büyük devlet yavaş yorulur',js("return Y.kO('osm')<Y.kO('ven')"),js("return [Y.kO('osm'),Y.kO('ven')]"))
    kur();g=js("savasBaslat({ad:'Venedik ordusu',sayi:100});const o0=Y.o('ven');S.ordu.azap-=18;orduSay();S.savas.dusman.sayi=0;savasBitir('zafer');const r=[Y.o('ven')-o0,Y.b('ven'),X.yr.n.map(n=>n.m)];S.savas=null;S.esirSecim=null;return r");ol('meydan savaşı ikisini de yorar',g[0]>10 and g[1]>=2,g)
    g=js("const b=Y.b('ven');savasBaslat({ad:'Venedik ordusu',sayi:100});savasBitir('yenilgi');S.savas=null;S.esir207=null;return Y.b('ven')-b");ol('yenilgi halkı yorar',g>=10,g)
    kur();g=js("X.skor=25;S.gun++;Y.gun();const a=[Y.o('ven'),X.yr.n[0].m];X.skor=10;S.gun++;Y.gun();return a.concat([Y.b('ven'),X.yr.n[0].m])");ol('alınan ve düşen şehir sayılıyor',g[0]>20 and 'düştü' in g[1] and g[2]>15,g)
    g=js("X.yr.o=39;X.skor=0;const a=Y.teklif('ven',X);X.bas-=20;X.yr.bas-=20;const b=Y.teklif('ven',X);X.yr.o=41;return [a,b,Y.teklif('ven',X)]");ol('elçi 40 yorgunlukta gelir',g==[False,False,True],g)
    # elçi kartı
    kur(g=30);js("Y.defter('ven').o=100;X.skor=0;__bl208.haftalik();render();");W8(400);T.sh('elci');g=pg.evaluate("(document.querySelector('#bl208')||{}).innerText");ol('tükenen devlet haraç teklif eder, pazarlık şartı yazar',g and 'haraç ödemeyi' in g and 'hitabet 20 ister' in g,g)
    g=js("const h=X.haraci||0;document.querySelector('[data-b8=fazla]').click();return [X.d,X.haraci]");ol('yeten söz haracı artırır',g[0]=='ateskes' and g[1]>=160,g)
    g=js("S.son=null;S.gun+=10;Y.gun();const a=!!X.yr,b=X.yrk.o;X.d='savas';X.bas=S.gun;X.skor=0;Y.gun();return [a,b,Y.o('ven')]");ol('barışta defter kapanır, yeni savaş yorgun başlar',g[0] is False and 70<g[2]<=100,g)
    # yasak
    kur(g=30);g=js("Y.defter('ven').o=80;krl().sonKus=null;krlKusatBasla('ven','izmir');const a=!!S.mulk.izmir.kusat;X.yr.o=30;krlKusatBasla('ven','izmir');return [a,!!S.mulk.izmir.kusat]");ol('bezgin devlet kuşatamaz',g==[False,True],g)
    # ateşkes düğmesi
    kur(g=30,sk=-50);g=js("Y.defter('ven').o=59;krlTik('krl',{dataset:{t:'bar1',k:'ven'}});const a=X.d;X.yr.o=60;krlTik('krl',{dataset:{t:'bar1',k:'ven'}});return [a,X.d]");ol('60 yorgunlukta ateşkes skora bakmaz',g==['savas','ateskes'],g)
    # huzur ve divan
    kur(g=30);g=js("Y.defter('ven').b=60;S.gun=413-1;const h=S.mulk.bursa.huzur;S.gun++;Y.gun();const a=S.mulk.bursa.huzur-h;X.yr.b=80;S.gun+=7;const m=S.asker.moral;Y.gun();return [a,S.mulk.bursa.huzur-h-a,S.asker.moral-m]");ol('huzur −1, sonra −2 ve moral −2',g==[-1,-2,-2],g)
    kur(g=30,devlet=1);js("Y.defter('ven').b=100;Y.gun();S.panel=null;UI.sekme='krallik';UI.krlSek='ozet';UI.krlSehir=null;UI.kr99=null;render();");W8(500);T.sh('ozet');ol('acil iş görünüyor',pg.evaluate("document.querySelector('#app').innerText.includes('savaşından bıktı')"))
    js("UI.krlSek='dis';UI.krlKral='ven';X.yr.o=64;X.yr.n=[{y:'o',p:12,m:'kuşatmaları püskürtüldü'}];document.querySelectorAll('#bl79').forEach(e=>e.remove());render();window.scrollTo(0,0);");W8(500);T.sh('diplomasi');print('  ',pg.evaluate("document.querySelector('.yr99')&&document.querySelector('.yr99').innerText"));x=pg.evaluate("()=>{const n=document.querySelector('#nav'),a=n?n.getBoundingClientRect().top:innerHeight;return [...document.querySelectorAll('#app .win button,#app .win p,.yr99')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.bottom>a+1||r.right>innerWidth+1)}).map(e=>e.textContent.slice(0,40))}");ol('diplomasi sığıyor',not x,x)
    g=js("const s=X.yr.son;S.gun=s-1;Y.gun();const a=X.d;S.kusatma={sehir:Object.keys(CITIES).find(c=>sahipOf(c)==='ven')};S.gun=s;Y.gun();const b=X.d;S.kusatma=null;S.gun++;Y.gun();return [a,b,X.d,X.haraci]");ol('divan süresi dolunca bitirir, kuşatmanı bekler',g==['savas','savas','ateskes',0],g)
    kur(g=30,sk=-40);g=js("Y.defter('ven').b=100;Y.gun();S.gun+=14;Y.gun();return [X.d,X.haraci]");ol('kötü giden savaşta haraç ödenir',g[0]=='ateskes' and g[1]<0,g)
    # şehri olmayan, eski kayıt
    kur(g=50);g=js("S.mulk={};S.sahip={};S.gun++;Y.gun();return [!!X.yr,Y.serit('ven')]");ol('şehirsiz oyuncuda sayaç yok',g==[False,''],g)
    kur(g=50);g=js("delete X.yr;Y.gun();return [Y.b('ven'),X.yr.sk]");ol('eskiden süren savaş geçen günü sayar',19<g[0]<22,g)
    # iki yıl
    kur();g=js("let d=null;for(let i=0;i<400&&X.d==='savas';i++){S.gun++;Y.gun();if(X.d!=='savas')d=i;}return [d,X.d]");ol('hiçbir şey yapılmayan savaş kendiliğinden biter',g[0] and 200<g[0]<300,g)
