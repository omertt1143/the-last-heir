#!/usr/bin/env python3
"""26 Aralık kalan işler, bölüm 1: vassal kaybı, haciz, efendinin kuşatması, ikiye böl, gelin giden kız, reis enerjisi. Kullanım: kalan1.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=([int(x) for x in sys.argv[1:] if x.isdigit()]+[414,736])[:2]
with basla('/tmp/kalan1',W,H) as t:
    pg,ol=t.pg,t.ol
    def sor(ad,js):
        try:r=pg.evaluate("()=>{"+js+"}")
        except Exception as e:r=str(e)[:200]
        ol(ad,r is True,r)
    VAS="S.savas=null;const top=()=>Object.values(S.ordu).reduce((a,n)=>a+n,0),geri=()=>{const b=document.createElement('button');Object.assign(b.dataset,{t:'sf143',k:'geri',c:'bursa'});krlTik('krl',b);};S.son=null;S.aktif=null;S.ordu={yeniceri:100};S.sf143=Object.assign(S.sf143||{},{vas:{bursa:{gun:0,sad:70}},kont:{bursa:{n:100,gun:0}},z:0});askerEkle('acemi',100);"
    t.kur()
    sor('vassal kaybı kendi payı kadar',VAS+"askerKayip(100);geri();const n=top();return n>=49&&n<=51||n;")
    sor('kayıp yoksa hepsi döner',VAS+"geri();return top()===100||top();")
    sor('garnizona verilen asker vassalın kaybı sayılmaz',VAS+"askerKayip(50,1);geri();return top()===50||top();")
    sor('ordu dağılınca yeni askerin vassala gitmez',VAS+"S.savas={dusman:{ad:'X',sayi:50},ilk:50,tur:1,max:3,kayit:[],dmoral:60};savasBitir('yenilgi');S.savas=null;S.son=null;S.esirSecim=null;S.hikayeKart=null;S.ordu={acemi:80};geri();return top()===80||top();")
    t.kur()
    sor('kendi şehrine haciz yok',"""const T=__tf156.TF();S.gun=900;S.itibar=9000;S.sahip=S.sahip||{};S.mulk=S.mulk||{};S.sahip.bursa='oyuncu';S.mulk.bursa={garnizon:500,vergi:'orta',huzur:80,vali:{ad:'V'},alinan:1};T.sonHacz=-999;T.kr.bursa={borc:9e6,ilk:0,son:0};
      __tf156.haciz('bursa');return S.mulk.bursa.garnizon===500&&!!S.mulk.bursa.vali||JSON.stringify(S.mulk.bursa);""")
    t.kur()
    r=pg.evaluate("""()=>{const o=[];const kur=()=>{S.sehir='bursa';S.mod='sehir';S.panel=null;S.son=null;S.vs227=S.vs227||{};S.vs227.ks={c:'bursa',k:'ven',guc:200,bas:S.gun,bit:S.gun+9,yardim:0,ic:false};S.hizmet={tur:'parali',lord:'bursa',bas:S.gun};render();return !!document.querySelector('.vs2k');};
      o.push(kur());hizmetBirak();render();o.push(!document.querySelector('.vs2k'));kur();S.hizmet=null;gunIsle();o.push(!S.vs227.ks);return o;}""")
    ol('hizmet bitince kuşatma kutusu kalkar',r==[True,True,True],r)
    t.kur()
    KZ="S.savas=null;S.son=null;S.aktif=null;S.gun=9000;S.itibar=9000;S.sehir='edirne';S.sahip=S.sahip||{};S.mulk={bursa:{garnizon:50,vergi:'orta',huzur:80,vali:null,alinan:1}};S.sahip.bursa='oyuncu';S.sf143=Object.assign(S.sf143||{},{vas:{},kont:{},red:{}});const kz=(ad,x)=>Object.assign({ad,cins:'k',dogum:9000-20*365,puan:0,uzm:'siyaset'},x),R0=Math.random,ver=()=>{const b=document.createElement('button');Object.assign(b.dataset,{t:'vs143',k:'kiz',c:'edirne'});Math.random=()=>0;try{krlTik('krl',b);}finally{Math.random=R0;}};"
    sor('gelin giden kız ordudan ve varislikten çıkar',KZ+"S.cocuklar=[kz('Ayşe')];S.yoldas=[{ad:'Ayşe',cocuk:true,uzm:'siyaset',lvl:1,xp:0}];krl().varis='Ayşe';ver();return !!S.sf143.vas.edirne&&!S.cocuklar.length&&!S.yoldas.length&&!krl().varis||JSON.stringify([S.sf143.vas,S.cocuklar,S.yoldas,krl().varis]);")
    sor('görevdeki, sürgündeki, asi kız verilmez',KZ+"krl().varis=null;S.yoldas=[];S.cocuklar=[kz('A',{gor:{t:'lord',bit:9050}}),kz('B',{surg:9400}),kz('C',{asi:1})];ver();return !S.sf143.vas.edirne&&S.cocuklar.length===3||JSON.stringify(S.cocuklar.map(x=>x.ad));")
    sor('veliaht en son verilir',KZ+"S.yoldas=[];S.cocuklar=[kz('A'),kz('B')];krl().varis='A';ver();return S.cocuklar.length===1&&S.cocuklar[0].ad==='A'||JSON.stringify(S.cocuklar.map(x=>x.ad));")
    t.kur()
    RS="S.duello=S.dal=S.aktif=S.son=null;S.gun=300;S.can=100;S.yaraliGun=null;S.beceri.dovus=300;S.yeralti={heat:0,saygi:90,bilgi:{},lider:{},cete:{}};S.yorgunEv={e:3};const mey=()=>{const b=document.createElement('button');Object.assign(b.dataset,{t:'y85',k:'meydan'});krlTik('krl',b);};"
    sor('reise meydan 60 enerji alır, eski yorgunluk taşınmaz',RS+"S.enerji=100;const e0=enerji();mey();const a=enerji(),dal=!!S.dal;S.dal=S.duello=null;S.yeralti.kapi={c:S.sehir,rd:4,hp:1};__kapi154.baslat(S.sehir,4);const y=S.duello&&S.duello.yorgun148;S.duello=null;return dal&&e0-a===60&&y===a||JSON.stringify([e0,a,dal,y]);")
    sor('enerji yetmezse meydan açılmaz',RS+"S.enerji=40;mey();const r=!S.dal&&enerji()===40;S.dal=S.duello=null;return r;")
    # ikiye böl: önce sağa, sonra sola çiz
    t.kur();pg.evaluate("()=>{S.dal=S.duello=S.son=null;S.ordu={acemi:60};S.mod='dunya';S.panel=null;savasBaslat({ad:'Haydutlar',sayi:60});S.savas.faz='sec';render();}");pg.wait_for_timeout(1500)
    if pg.evaluate("__canliSavas.d.acik"):
        pg.evaluate("__canliSavas.basla()");pg.wait_for_timeout(300)
        pg.evaluate("()=>{const d=__canliSavas.d;d.D.forEach(u=>{u.x=-9999;u.y=-9999;u.hiz=0;});}")
        def ciz(x0,x1):
            pg.mouse.move(W*x0,H*.5);pg.mouse.down()
            for i in range(1,9):pg.mouse.move(W*(x0+(x1-x0)*i/8),H*.5)
            pg.mouse.up();pg.wait_for_timeout(60)
        P="()=>__canliSavas.d.B.map((u,i)=>[i,u.rol,u.sx,u.sy]).filter(a=>a[1]==='p')"
        pg.locator('[data-csr=p]').first.click();pg.locator('[data-cse=bol]').first.click();a=pg.evaluate(P)
        ciz(.62,.92);b=pg.evaluate(P);pg.evaluate("()=>__canliSavas.d.B.forEach(u=>{if(u.rol==='p'){u.x=u.sx;u.y=u.sy;}})")
        ciz(.08,.38);c=pg.evaluate(P)
        i1={x[0] for x,y in zip(a,b) if x[2:]!=y[2:]};i2={x[0] for x,y in zip(b,c) if x[2:]!=y[2:]}
        ol('ikiye böl: her yarı kendi emrini alır',bool(i1) and bool(i2) and not i1&i2 and len(i1|i2)==len(a),[len(a),len(i1),len(i2),len(i1&i2)])
    else:ol('canlı savaş açıldı',False)
