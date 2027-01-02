#!/usr/bin/env python3
"""Üretilen dünya: harita dolgusu, kaleler, sis, dokunuş, tohum ve üretilen savaş alanları. Kullanım: uretilen.py [en boy]"""
import sys,os;os.environ['H3YOK']='1'  # eski düz haritanın dolgusunu sınar; yenisi harita3b.py
from ortak70 import *
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
HZ=open(K+'/kaynak/test/harita_dokun.py').read().split('HZ="')[1].split('"\n')[0]
with basla('/tmp/uretilen',W,H) as T:
    pg=T.pg;ev=pg.evaluate;w=pg.wait_for_timeout
    KON="(p)=>{const G=__glHarita;S.aktif=null;S.hedef=null;S.hedefYer=null;S.poz218={x:p[0],y:p[1]};render();clearInterval(TICK);G.ilkKonum();G.senk(false);}"
    ANL="()=>{for(const b of document.querySelectorAll('button'))if(b.offsetWidth&&/Anladım/.test(b.textContent)){b.click();break;}clearInterval(TICK);}"
    ev(HZ);ev("()=>{S.sehir='istanbul';S.poz218=null;S.mod='dunya';UI.sekme='harita';S.gorevler=[];S.intikam=null;for(const c in CITIES)if(c!=='kazan')__ss93.ac(CITIES[c].x,CITIES[c].y,34);render();clearInterval(TICK);}")
    pg.wait_for_function("__glHarita.ur()&&__glHarita.ur().parca>4",timeout=60000);w(4000)
    d=ev("__glHarita.ur()");T.ol('188 kale kuruldu',d['kale']==188,d);T.sh('istanbul')
    ev("()=>__glHarita.zoomDugme(1)");w(2500);T.sh('yakin')
    for ad,x,y in(('balkan',128,104),('rusya',206,44),('arabistan',206,160),('italya',66,113)):
        ev(KON,[x,y,28]);w(3500);T.sh(ad)
    # sis: kapalı yerdeki kale görünmez
    r=ev("()=>{const L=Object.values(__glHarita.yerS).filter(o=>o.koy);return [L.filter(o=>!__ss93.acik(o.x,o.y)&&o.gz).length,L.filter(o=>o.gz).length]}");T.ol('kapalı yerdeki kale gizli',r[0]==0 and r[1]>50,r)
    # dokunuş: kaleye dokununca yola çıkılır
    ev("()=>{S.poz218=null;S.sehir='istanbul';S.hedef=null;S.hedefYer=null;render();clearInterval(TICK);__glHarita.ilkKonum();}");w(1500)
    r=ev("()=>{const G=__glHarita,Y=YER.k_istanbul_0,c=G.cam;G.dokun(Y.x*c.z+c.x,(Y.y-.3)*c.z+c.y);return [S.hedefYer,S.aktif&&S.aktif.yer]}");T.ol('kaleye dokununca oraya gider','k_istanbul_0' in r,r);w(500);ev("clearInterval(TICK)")
    # tohum kayıtta ve kararlı
    a=ev("[S.ur29,JSON.stringify(__ur29.uret.parca(16,13)).length]");ev("()=>{S=JSON.parse(JSON.stringify(S));}");T.ol('kayıt açılınca aynı dünya',a==ev("[S.ur29,JSON.stringify(__ur29.uret.parca(16,13)).length]") and a[0]>0,a)
    # kışın kar
    T.kur();ev("()=>{S.gun=330;S.panel=null;S.mod='dunya';UI.sekme='harita';S.gorevler=[];S.intikam=null;for(const c in CITIES)__ss93.ac(CITIES[c].x,CITIES[c].y,34);render();clearInterval(TICK);}");w(500);ev(ANL);w(500);ev(KON,[206,44,28]);w(700);ev(ANL);w(500);ev(ANL);w(500);pg.wait_for_function('__glHarita.ur().kis===1||__glHarita.ur().kis===0',timeout=30000);w(9000);T.ol('kışın kuzeye kar yağar',ev("__glHarita.ur().kis")==1);T.sh('kis')
    r=ev("""()=>{const U=__ur29.uret,r=URETIM.zar(9,9,9,9);let n=0,bad=0,im=new Set();while(n<300){const x=4+r()*312,y=4+r()*182;if(denizde(x,y))continue;n++;const m=__su41.uret(n*7717,__su41.slim(U.yer(x,y)),n%3===0);
      if(!m||m.g.length!==67||m.g.some(a=>a.length!==74)||m.g.slice(0,14).concat(m.g.slice(49)).some(a=>/#/.test(a.slice(12,62)))){bad++;continue;}im.add(m.g.join(''));}return [n,bad,im.size]}""");T.ol('savaş alanları: yerler boş, hepsi farklı',r==[300,0,300],r)
    # savaş: alan yerden üretilir, kayıttan aynı döner
    SV="""(p)=>{S.poz218={x:p[0],y:p[1]};render();clearInterval(TICK);__glHarita.ilkKonum();S.ordu={};const t=Object.keys(ASKERLER).filter(k=>ASKERLER[k].sinif==='piyade')[0],o=Object.keys(ASKERLER).filter(k=>ASKERLER[k].sinif==='okcu')[0];S.ordu[t]=p[2];S.ordu[o]=p[2]/2|0;S.asker=S.asker||{};S.asker.moral=80;
      S.savas={dusman:{ad:'Haydut',sayi:p[3]},faz:'sec',kayit:[],tur:0,arazi:'ova',zg:1};render();}"""
    say=0
    for ad,x,y in(('balkan',128,106),('gecit',64,90),('rusya',206,44),('kiyi',150,140)):
        ev(SV,[x,y,40,50]);w(2600);q=ev("()=>{const d=__canliSavas.d,M=HARITALAR[S.savas.hrt41];return [d.acik,S.savas.hrt41,M&&M.ad,M&&M.sg,d.B.length,d.D.length,d.B.concat(d.D).filter(u=>d.H.g[u.y/20|0][u.x/20|0]==='#').length]}")
        T.ol(f'savaş alanı {ad}: {q[2]}',q[0] and str(q[1]).startswith('u') and q[6]==0 and q[4]>20,q);T.sh('sv_'+ad);say+=1
        if ad=='gecit':
            g=ev("HARITALAR[S.savas.hrt41].g.join('')");ev("()=>{for(const k in HARITALAR)if(k[0]==='u')delete HARITALAR[k];const s=JSON.parse(JSON.stringify(S.savas));S.savas=null;render();S.savas=s;render();}");w(1500);T.ol('savaş kayıttan aynı alanla açılır',g==ev("HARITALAR[S.savas.hrt41].g.join('')"))
        ev("()=>{__canliSavas.basla();const d=__canliSavas.d;let n=0;while(d.faz&&__canliSavas.d.faz==='canli'&&n++<30*150){if(n===60)['p','o','s','k'].forEach(r=>__canliSavas.hucum(r));__canliSavas.adim(1/30);}window.__sn=[n,__canliSavas.d.faz,__canliSavas.d.B.filter(u=>u.can>0).length,__canliSavas.d.D.filter(u=>u.can>0).length];}");T.ol('  çarpışma biter',ev("__sn[1]")!='canli' or ev("__sn[3]")<5,ev("__sn"))
        ev("()=>{S.savas=null;S.duello=null;S.esirSecim=null;render();clearInterval(TICK);}");w(300)
