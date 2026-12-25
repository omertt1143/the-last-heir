#!/usr/bin/env python3
"""25 Aralık akşam düzeltmeleri: arena resimleri, sonuç ekranı yazısı, kavga sıklığı, harita hızı. Kullanım: hata26.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,726)
with basla('/tmp/hata26',W,H) as T:
    pg=T.pg
    def temiz():pg.evaluate("()=>{S.son=null;S.dv67=null;S.olay161=null;S.konusma=null;S.hikayeKart=null;S.ol161=S.ol161||{son:{}};S.ol161.gun=S.gun+400;document.querySelectorAll('#sonkart').forEach(e=>e.remove());render()}");pg.wait_for_timeout(900)
    for c in ('erdebil','viyana'):
        T.kur();pg.evaluate("(c)=>{S.rp229z=0;S.uf84={k:'sokak',i:4,b:{}};S.gun=367;S.para=1374;S.gorevler=[];S.sehir=c;S.mod='sehir';UI.sekme='harita';S.panel=null;render();S.panel='arena';UI.arenaAna284=null;render()}",c);temiz()
        R=[]
        for k in ('menu','turnuva','asker','egitim','dovus'):
            if k!='menu':pg.evaluate("(k)=>{UI.arenaSek=k;UI.arenaAna284=false;render()}",k);temiz()
            r=pg.evaluate("()=>{const w=document.querySelector('#app .win'),a=w.querySelector('.asahne'),n=document.getElementById('nav').getBoundingClientRect().top;return [a&&a.offsetHeight,a&&a.querySelector('img').getAttribute('src'),w.getBoundingClientRect().bottom<=n]}")
            T.ol(f'{c} {k}: resim görünür, ekrana sığar',((r[0] or 0)>=70 or k=='turnuva' and H>=780) and r[2],r);R.append(r[1]);T.sh(c+'_'+k)  # uzun ekranda takvim bütünüyle sığar, resme yer kalmaz
        T.ol(c+': her bölümün resmi ayrı',len(set(R))==5,R)
    T.kur();pg.evaluate("""()=>{S.rp229z=0;S.mod='dunya';S.panel=null;const k=Object.keys(ASKERLER);S.ordu={[k[0]]:6};S.savas={dusman:{ad:"Deli Bekir'in kampı",sayi:0},ilk:39,tur:1,max:1,bitti:true,sonuc:'zafer',ganimet:117,loot:['🗡 Kılıç (kalite 27)','🗡 Türk yayı (kalite 21)','🗡 Gürz (kalite 19)','🗡 Mızrak (kalite 43)','🛡 Demir miğfer','🐎 3 binek atı','Kumaş ×7','💎 Mücevher'],esir:7,itibar:11,kayit:['Ganimet: Kumaş ×7'],sr:1,ist:{d:39,b:16,iyi:0,kotu:0,canli:1},danisman:{ad:'Rotmistrz Piotr'}};render()}""");pg.wait_for_timeout(1200);T.sh('zafer')
    r=pg.evaluate("()=>{const d=document.querySelector('.dsonuc'),z=+getComputedStyle(d).zoom||1;return [...d.querySelectorAll('.gnl span,.srtab span,.sryor,.dalt')].map(e=>parseFloat(getComputedStyle(e).fontSize)*z).concat(d.querySelector('.go').getBoundingClientRect().bottom<=innerHeight?99:0)}")
    T.ol('sonuç ekranında en küçük yazı 13 px',min(r)>=(13 if H>=720 else 11.5),r)
    # kavga: iki yılda kaç kart çıkar (her kart farklı cevaplanır)
    T.kur();r=pg.evaluate("""()=>{const F=window.__yk237f;S.yoldas=[{ad:'Rotmistrz Piotr',lvl:3,mz237:'Hilekâr'},{ad:'Usta Yakup',lvl:3,mz237:'Onurlu'},{ad:'Üçüncü',lvl:2,mz237:'Dindar'}];S.kim237={};S.kav237=null;const g0=S.gun,G=[];
      for(let i=0;i<104;i++){S.gun+=7;S.son=S.dv67=S.konusma=S.hikayeKart=S.olay161=null;F.haftalik();render();const b=document.querySelector('#ki237 [data-ki=a]');if(b){G.push(S.gun-g0);b.click();}}return [G,S.yoldas.length]}""")
    ar=[b-a for a,b in zip(r[0],r[0][1:])];T.ol('kavgalar arası en az 90 gün, yine de çıkıyor',len(r[0])>=2 and min(ar or [999])>=90,r);print('  kavga günleri',r[0])
    # hız
    T.kur();r=pg.evaluate("""()=>{S.rp229z=0;S.kav237=null;S.gece37='kamp';S.sehir='izmir';S.para=9999;S.panel=null;UI.sekme='harita';UI.hiz=3;S.hedef='erdebil';yolaBasla(true);adim();const A=S.aktif;return [UI.hiz,A.sure/A.gun,A.gun]}""")
    T.ol('uzun yolda da günü 3 sn, ⏩ yeni yolculukta kapalı',r[0]==1 and r[1]>=2.9,r)
    r=pg.evaluate("""()=>{S.aktif=null;S.yoldas=[{ad:'B',uzm:'binicilik',lvl:10,xp:9999}];S.ozel={harita:true};S.stok.binek=3;S.at203='arap';S.beceri.binicilik=600;S.ordu={};S.sehir='erdebil';const A=CITIES.erdebil,B=CITIES.minsk;return gunNokta(A,B)/(Math.hypot(A.x-B.x,A.y-B.y)/5.8)}""")
    T.ol('yol en çok %40 kısalır',r>=.57,r)
