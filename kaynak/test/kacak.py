#!/usr/bin/env python3
"""Kaçak mal, atölye, kara borsa (oyun_77): tarayıcıda gerçek düğmelerle. Kullanım: kacak.py [en boy]. Resimler /tmp/kacak"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
KUR="""(o)=>{S.hikayeKart=null;S.son=null;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.aktif=null;S.sehir=o.c||'istanbul';S.mod='sehir';UI.sekme='harita';S.panel='arka';UI.ak201='is';UI.kc77=o.e||'';UI.kc77u=null;UI.kc77a=null;UI.kc77f=null;UI.kc77s='al';UI.kc77w=null;UI.kc77m=null;UI.kc77r=null;UI.kc77g=null;S.para=5000;S.kc77=null;
 S.yeralti={heat:10,saygi:20,atolye:o.at===0?{}:{[S.sehir]:{sahip:sahipOf(S.sehir),is:o.is||null,lv:o.lv||0}},kacak:o.kacak||{barut:3,sarap:4,gumus:2},urun:o.urun||{},maliyet:{barut:55}};S.dv67=null;S.olay161=null;if(S.nf193)S.nf193=null;render();S.hikayeKart=null;S.dv67=null;render();document.querySelectorAll('#tk191,#dv67,#sonkart,#nf193').forEach(e=>e.remove());}"""
TAS="""()=>{const k=document.querySelector('.kc77'),o=[],nt=document.getElementById('nav').getBoundingClientRect().top;if(!k)return ['ekran yok'];if(/undefined|NaN|Infinity/.test(k.innerHTML))o.push('boş alan');const w=k.closest('.win');if(w.style.zoom&&!(innerHeight<700&&+w.style.zoom>=.9))o.push('küçüldü '+w.style.zoom);
 if(w.getBoundingClientRect().bottom>nt+2)o.push('taşma '+Math.round(w.getBoundingClientRect().bottom-nt));k.querySelectorAll('button,p,small,b').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;if(r.right>innerWidth+1||r.left<-1)o.push('yan '+e.textContent.slice(0,20));if(e.scrollWidth>e.clientWidth+3&&e.clientWidth&&getComputedStyle(e).display!=='inline')o.push('kesik '+e.textContent.slice(0,24));});
 if(document.getElementById('pgbar')&&getComputedStyle(document.getElementById('pgbar')).display!=='none')o.push('sayfa çubuğu');return o;}"""
with basla('/tmp/kacak',W,H) as t:
    pg=t.pg;ev=pg.evaluate;t.kur()
    ac=lambda **o:(ev(KUR,o),pg.wait_for_timeout(900))
    b=lambda k,v=None:pg.locator(f'[data-kc77="{k}"]'+(f'[data-v="{v}"]' if v is not None else '')).first.click()
    ac();pg.wait_for_timeout(1500)
    for ad,o in dict(giris={},mal=dict(e='mal'),kurulmamis=dict(e='atolye',at=0),atolye=dict(e='atolye'),isleniyor=dict(e='atolye',**{'is':dict(r='raki',bit=99999,adet=3,top=99999)},lv=2),kbors=dict(e='kbors',urun=dict(fisek=4,taki=2)),bos=dict(e='kbors'),bati=dict(e='kbors',c='venedik',urun=dict(kulce=5))).items():
        ac(**o);r=ev(TAS);t.ol('sığıyor: '+ad,not r,r);t.sh(ad)
    r=ev("(a)=>{const f=eval(a[0]),q=eval(a[1]),k=[];for(const c in CITIES)for(const e of ['','mal','atolye','kbors']){f({c,e,urun:{taki:2,raki:40}});const t=q();if(t.length)k.push([c,e,t[0]]);}return k;}",[KUR,TAS]);t.ol('bütün şehirlerde sığıyor',not r,r[:5])
    # giriş düğmeleri
    ac();b('git','mal');t.ol('kaçak mal açıldı',ev("UI.kc77")=='mal');pg.locator('.kcb').click();pg.locator('.kc77 [data-ak201]').click();t.ol('arka sokağa dönüş',ev("!UI.ak201"))
    # alış, satış, rüşvet
    ac(e='mal');dk=lambda v:pg.locator(f'[data-dk="kacak"][data-v="{v}"]').click();p=ev("S.para");dk('afyon');dk('afyon');dk('afyon');r=ev("({n:S.yeralti.kacak.afyon,p:S.para,g:__kc77.goz(),f:__y85.kfiyat('istanbul','afyon')})");t.ol('üç afyon alındı',r['n']==3 and r['p']==p-3*r['f'] and r['g']>10,r)
    b('kip','sat');dk('afyon');t.ol('dokununca bir satıldı',ev("S.yeralti.kacak.afyon")==2);b('ksat');t.ol('hepsi satıldı',ev("S.yeralti.kacak.afyon")==0);b('kip','al');dk('barut');t.ol('sonuç kartı araya girmiyor',ev("!document.getElementById('sonkart')"))
    h=ev("S.yeralti.heat");b('rusvet') if pg.locator('[data-kc77="rusvet"]').count() else None;t.ol('rüşvet aranmayı düşürdü',ev("S.yeralti.heat")<h )
    # devriye oyunu: kazan ve kaybet
    for z in (1,0):
        ac(e='mal');ev("__kc77.gozYaz(99);render()");n=ev("S.yeralti.kacak.barut");b('kip','sat');dk('barut');t.ol('önce uyardı',ev("!__mk61.acik()&&S.yeralti.kacak.barut")==n);dk('barut');pg.wait_for_timeout(300);t.ol('devriye açıldı',ev("__mk61.acik()"));pg.click('#mk61 .ka button');pg.wait_for_timeout(700);t.sh('devriye%d'%z);ev("(z)=>{__mk61.D.son=z}",z);pg.wait_for_timeout(1700)
        r=ev("({n:S.yeralti.kacak.barut,p:S.para})");t.ol('devriye sonucu %d'%z,r['n']==n-1 and (r['p']>5000)==bool(z),r);ev("()=>{S.son=null;const e=document.getElementById('sonkart');if(e)e.remove();render()}")
    # sipariş: al, götür, teslim et; süresi geçince saygı düşer
    ac(e='mal');b('al');r=ev("S.kc77.sp[0]");t.ol('sipariş alındı',bool(r));ev("()=>{const x=S.kc77.sp[0];S.sehir=x.h;S.yeralti.kacak={[x.g]:x.n};render()}");pg.wait_for_timeout(300);t.sh('teslim');p=ev("S.para");b('teslim');t.ol('teslimat ödendi',ev("S.para")==p+r['para'] and ev("S.kc77.sp.length")==0)
    # siparişi veren şehirde o mal satılmaz, öteki mallar ve öteki şehirler etkilenmez
    ac(e='mal',kacak={});b('al');x=ev("S.kc77.sp[0]");ev("()=>{const x=S.kc77.sp[0];S.sehir=x.h;UI.kc77g=x.g;UI.kc77m=null;S.para=5000;render()}");pg.wait_for_timeout(300);dk(x['g']);pg.wait_for_timeout(200);t.sh('kalmadi')
    t.ol('istenen mal orada satılmıyor',ev("(g)=>!(S.yeralti.kacak[g]>0)&&S.para===5000&&document.querySelector('[data-kc77=kal]').disabled",x['g']));r=ev(TAS);t.ol('sığıyor: kalmadı',not r,r)
    ev("(g)=>krlTik('krl',{dataset:{t:'y85',k:'kal',g,n:'1',yk:'0'}})",x['g']);t.ol('kural da vermiyor',ev("(g)=>!(S.yeralti.kacak[g]>0)",x['g']))
    o='afyon' if x['g']!='afyon' else 'barut';dk(o);t.ol('öteki mal satılıyor',ev("(g)=>S.yeralti.kacak[g]",o)==1)
    ev("()=>{S.sehir='istanbul';UI.kc77m=null;render()}");dk(x['g']);t.ol('başka şehirde satılıyor',ev("(g)=>S.yeralti.kacak[g]",x['g'])==1)
    ev("()=>{const x=S.kc77.sp[0];S.sehir=x.h;S.yeralti.kacak={[x.g]:x.n};render()}");b('teslim');dk(x['g']);t.ol('teslimattan sonra yine satılıyor',ev("(g)=>S.yeralti.kacak[g]",x['g'])==1)
    ac(e='mal');b('al');s=ev("()=>{S.kc77.sp[0].son=S.gun-1;const a=S.yeralti.saygi;gunIsle();return [a,S.yeralti.saygi,S.kc77.sp.length];}");t.ol('geciken sipariş düşer',s[1]<s[0] and s[2]==0,s)
    # atölye: kur, çırak, kendin işle, geliştir
    ac(e='atolye',at=0);b('kur');t.ol('tezgâh kuruldu',ev("!!S.yeralti.atolye.istanbul"))
    ac(e='atolye',lv=1);b('rec','raki');b('cirak');r=ev("S.yeralti.atolye.istanbul.is");t.ol('çırak işledi, büyük ocak bir fazla verdi',r and r['adet']==4 and r['q']==1,r)
    for rc,oy in (('raki','kc_kiv'),('fisek','kc_vur')):
        ac(e='atolye',kacak=dict(sarap=4,barut=4));b('rec',rc);b('usta');pg.wait_for_timeout(300);t.sh(oy+'_giris');pg.click('#mk61 .ka button');pg.wait_for_timeout(200)
        if oy=='kc_vur':
            for _ in range(8):pg.wait_for_function("()=>{const o=__mk61.D;return o.son!=null||o.bk<=0&&Math.abs(Math.atan2(Math.sin(o.a-o.hd),Math.cos(o.a-o.hd)))<o.g*.3}",polling=16);pg.mouse.click(W/2,H*.5);t.sh(oy) if _==4 else None
        else:
            pg.wait_for_timeout(1500);t.sh(oy)
            ev("()=>new Promise(r=>{const n=document.querySelector('#mk61');const f=()=>{const o=__mk61.D;if(!__mk61.acik()||o.son!=null)return r();const u=o.h+o.v*.35<o.y;n.dispatchEvent(new PointerEvent('pointer'+'down',{bubbles:true}));if(!u)window.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));setTimeout(f,16)};f()})")
        pg.wait_for_timeout(2000);r=ev("S.yeralti.atolye.istanbul.is");t.ol(oy+' iyi oynanınca kalite yükseldi',r and r['q']>1,r)
    r=ev("()=>{const A=S.yeralti.atolye.istanbul;A.is.bit=S.gun;const f0=__y85.kbfiyat('istanbul','fisek');gunIsle();return [S.yeralti.urun.fisek,S.yeralti.kal.fisek,f0,__y85.kbfiyat('istanbul','fisek')];}");t.ol('kalite fiyata geçti',r[0]==3 and r[1]>1 and r[3]>r[2],r)
    ac(e='atolye');b('sv');t.ol('geliştirme',ev("S.yeralti.atolye.istanbul.lv")==1)
    # pazarlık
    ac(e='kbors',urun=dict(fisek=4,taki=3,raki=5,kulce=2,surup=2,risale=2,kaftan=2,sikke=2));r=ev("()=>{const a=__kc77.alicilar()[UI.kc77a];return [a.r,a.n,S.yeralti.urun[a.r],a.sb,Math.floor(__kc77.temel(a)*a.lk)]}")
    ev("()=>{UI.kc77f=99999;render()}");b('soyle');q=ev("__kc77.alicilar()[UI.kc77a]");t.ol('fazla isteyince sabrı azaldı',q['sb']==r[3]-1 and q['soz'],q);t.sh('pazarlik')
    ev("(f)=>{UI.kc77f=f;render()}",r[4]);p=ev("S.para");b('soyle');u=min(r[1],r[2]);t.ol('sınırında anlaştı',ev("S.para")>=p+r[4]*u and ev("(k)=>S.yeralti.urun[k]",r[0])==r[2]-u,[p,ev("S.para"),r]);t.sh('anlasti')
    ac(e='kbors',urun=dict(raki=5));b('depo','raki');pg.locator('[data-dk="toptan"]').click();t.ol('toptancıya bir',ev("S.yeralti.urun.raki")==4);b('toptan');t.ol('toptancı hepsini aldı',ev("S.yeralti.urun.raki")==0)
    ac(e='kbors');b('isle');t.ol('ürün yoksa atölyeye götürür',ev("UI.kc77")=='atolye')
    r=ev("()=>{const s=JSON.stringify(S);return s.includes('kc77')}");t.ol('kayda giriyor',r)
