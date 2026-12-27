"""Katmanlı konuşma sahnesi (oyun_99_sahne): eşya doğru mu, kişinin önünde mi, yüzü kapatmıyor mu, mekân resmi ekranı boş bırakmıyor mu, animasyonlar kapalıyken de duruyor mu.
python3 kaynak/test/sahne99.py [en boy]   → TEMİZ bitmeli. Ekranlar /tmp/sh99/"""
import sys
sys.path.insert(0,__file__.rsplit('/',1)[0])
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,794)
OLC="""()=>{const g=document.querySelector('.bdn99'),o=document.querySelector('.on99'),f=document.querySelector('.fon68'),r=g.getBoundingClientRect(),z=(f.dataset.r99||'').split(',').map(Number);
 let pay=0;if(o&&o.naturalWidth){const q=o.getBoundingClientRect(),c=document.createElement('canvas');c.width=o.naturalWidth;c.height=o.naturalHeight;const x=c.getContext('2d');x.drawImage(o,0,0);const s=c.width/q.width,d=x.getImageData(Math.max(0,(r.left+r.width*.36-q.left)*s),0,Math.max(1,r.width*.28*s),Math.max(1,(r.top+r.height*.42-q.top)*s)).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>120)n++;pay=q.top<r.top+r.height*.42?n/(d.length/4):0;}
 return {on:o?o.src.split('/').pop():'',yuk:o?o.naturalWidth>0:true,onde:o?+getComputedStyle(o).zIndex>1:true,pay:+pay.toFixed(2),bos:z.length>3&&(z[0]>-10||z[1]>-10||z[0]+z[2]<f.clientWidth+10)?z.join():'',b:f.dataset.b99,n:document.querySelectorAll('.on99').length,tuval:!!document.querySelector('.fon68>.drn98')}}"""
KS="(k)=>{S.sehir=k[1];S.panel=k[0];S.olay161=null;S.konusma={ad:'Deneme',kim:'Usta',anlat:'Bekliyor.',soz:'Hoş geldin.',fon:k[2]||null,p:{tip:'tuccar',kul:'osm',seed:'yakup',res:'koy01'}};render();}"
with basla('/tmp/sh99',W,H) as t:
    pg=t.pg;t.kur();pg.evaluate("()=>{UI.modal=null;S.mod='sehir';S.sehir='istanbul';S.panel=null;S.aktif=null;S.itibar=5000;S.namT170=99;S.ogretici=null;S.gun=300;render();}")
    SEH=pg.evaluate("()=>{const o={};Object.keys(CITY_EK).forEach(c=>{try{const k=SEHIR_KULTUR(c);if(!o[k])o[k]=c}catch(e){}});return o}")
    D=[('banka',c,None,'sarraf_%s.webp'%k) for k,c in SEH.items() if k in 'osm saf kir ven ita alm fra leh mos'.split()]
    D+=[('demirci',SEH['osm'],None,'ors_osm.webp'),('demirci',SEH['alm'],None,'ors_alm.webp'),('han',SEH['osm'],None,'tezgah.webp'),('han',SEH['alm'],None,'tezgah.webp'),('han',SEH['kir'],None,'meyhane.webp'),('pazar',SEH['osm'],None,'pazar.webp'),('tuccar',SEH['osm'],None,'pazar.webp'),('pazar',SEH['alm'],None,'carsi.webp'),('tuccar',SEH['ven'],None,'pazar.webp'),('tuccar',SEH['ita'],None,'carsi.webp'),('tuccar',SEH['mos'],None,'fici.webp'),('tuccar',SEH['leh'],None,'carsi.webp'),('kapi',SEH['alm'],None,''),('kapi',SEH['ven'],None,''),('kapi',SEH['mos'],None,''),('kapi',SEH['saf'],None,''),('han',SEH['osm'],'arka/s_kamp_gece.jpg','kamp.webp'),('liman',SEH['osm'],None,'fici.webp'),('kapi',SEH['osm'],None,'')]+[('evim',SEH[k],None,q+'.webp') for k,q in(('osm','ev_osm'),('alm','ev_alm'),('kir','sini'),('mos','ev_mos'),('leh','ev_leh'),('saf','sini'),('fra','ev_alm'))]+[('han',SEH['alm'],'mekan/salon_bati.jpg','ziyafet.webp'),('m_kutup',SEH['osm'],None,'kutuphane.webp')]
    D+=[('han',SEH['osm'],'mekan/%s.jpg'%k,k+'.webp') for k in('cadir','fal','satranc')]+[('han',SEH['osm'],'arka/s_isyan_cadiri.jpg','isyan.webp'),('han',SEH['osm'],'arka/koy.jpg','cit.webp'),('han',SEH['osm'],'arka/s_bozkir_yol.jpg',''),('arka',SEH['osm'],None,'carsi.webp')]+[('han',SEH['osm'],'arka/%s.jpg'%f,k+'.webp') for k,f in(('kuyu','s_kuyu'),('degirmen','s_degirmen'),('kar','kar'),('orman','orman'),('harabe','harabe'))]
    for i,(p,c,f,bek) in enumerate(D):
        pg.evaluate(KS,[p,c,f]);pg.wait_for_timeout(700);o=pg.evaluate(OLC);t.sh('%02d_%s_%s'%(i,p,c))
        t.ol('%s %s %s → %s'%(p,c,f or '',bek or 'eşyasız'),o['on']==bek and o['yuk'] and o['onde'] and not o['bos'] and o['pay']<.12 and o['n']==(1 if bek else 0),o)
    pg.evaluate("()=>{S.konusma=null;render();}")
    B=set();pg.evaluate("()=>{__ks99.vakitSabit=0}")
    for g in range(300,309,3):
        pg.evaluate("g=>{S.gun=g;S.sehir='istanbul';S.panel='lord';render();__sb63.ac('lord','istanbul')}",g);pg.wait_for_timeout(900);o=pg.evaluate(OLC);B.add(o['b']);t.sh('lord%d'%g);t.ol('hükümdar gün %d: %s'%(g,o['b']),not o['bos'] and o['yuk'],o)
        pg.evaluate("()=>{['sl79','sb63'].forEach(i=>{const b=document.querySelector('#'+i+' [data-f=kapat]');b&&b.click()})}");pg.wait_for_timeout(200)
    t.ol('hükümdar üç ayrı yerde karşılar',len(B)==3,B)
    for sv,kira,sek,kim,bek in((0,0,None,'Misafir','kucuk'),(1,0,None,'Misafir','yer/ev_'),(3,0,None,'Misafir','kosk'),(2,1,None,'Eşin','kucuk'),(2,0,None,'Eşin','yatak'),(1,0,'kabul','Elçi','calisma')):
        for c,y in(('istanbul','dogu'),(SEH['alm'],'bati')):
            r=pg.evaluate("a=>{const e=S.ev2,s=S.sehir;S.sehir=a[0];S.panel='evim';S.ev2={c:a[0],sv:a[1],kira:!!a[2],oda:9,calisma:true};UI.evSek=a[3];const r=__fon68.resim({kim:a[4]});S.ev2=e;S.sehir=s;UI.evSek=null;S.panel=null;return r}",[c,sv,kira,sek,kim]);t.ol('ev %s sv%d %s %s → %s'%(c,sv,'kira' if kira else '',kim,r),bek in r and (y in r or bek=='yer/ev_'),r)
    pg.evaluate("()=>{CFG.az=1;}");pg.evaluate(KS,['demirci','istanbul',None]);pg.wait_for_timeout(500);o=pg.evaluate(OLC);t.ol('animasyonlar kapalıyken eşya durur',o['on']=='ors_osm.webp' and not o['tuval'],o)
    pg.evaluate("()=>{CFG.az=0;__ks99.vakitSabit=null}")
    v=pg.evaluate("()=>{const g=S.gun,o=[];S.mod='sehir';S.aktif=null;for(let i=0;i<80;i++){S.gun=300+i;o.push(__ks99.vakit('arka/han'))}S.gun=g;return o}");t.ol('vakit günden güne değişir, çoğu gündüzdür',set(v)=={0,1,2} and v.count(0)>=v.count(2),v[:12])
    t.ol('gece çizilmiş resme dokunulmaz, pazar gece açılmaz',pg.evaluate("()=>{__ks99.vakitSabit=2;const a=[__ks99.vakit('arka/s_kamp_gece'),__ks99.vakit('arka/carsi'),__ks99.vakit('arka/han')];__ks99.vakitSabit=null;return a.join()==='0,1,2'}"))
    m=pg.evaluate("()=>[['01_kanuni_sultan_suleyman','Padişah'],['haydut_reis',''],['x_mey05','Hancı'],['rol_dertli_kadin',''],['x_Y10',''],['x_koy01','Tüccar']].map(a=>__cp99.mizacSec(a[0],a[1],''))");t.ol('mizaç role uyar',m==['agir','sert','gulec','dertli','merak','gulec'],m)
