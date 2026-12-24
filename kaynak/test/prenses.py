#!/usr/bin/env python3
"""Yabancı prenses (oyun_73): rastgele oyuncu bütün hikâyeyi binlerce kez oynar; metin, sonlar, eş kaydı. Resimler /tmp/pr"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
with basla('/tmp/pr',W,H) as T:
    pg,ol,sh=T.pg,T.ol,T.sh;T.kur(bag=70)
    r=pg.evaluate("""()=>{const temel=JSON.stringify(S),k=[],son={},gor={};let n=0;const kot=/undefined|null|NaN|[{]\\w+[}]|\\[object/;
     for(let i=0;i<900;i++){S=JSON.parse(temel);S.cins=i%2?'kadin':'erkek';if(i%2||i%3===0){S.es=null;S.esGun=null;}S.beceri.bilgi=i%4?100:10;S.itibar=5000;S.hane=null;const p=__pr73.kur(i%5?'ven':'alm');const H=__h53.H();H.bek={id:'p_teklif',v:{}};let ad=0;
      while(ad++<60){let b=H.bek;H.bek=null;if(!b){const q=H.kuy.sort((a,b)=>a.gun-b.gun).shift();if(q){S.gun=Math.max(S.gun,q.gun);b=q;}else{const g0=S.gun;let j=0;while(j++<80&&!H.kuy.length&&S.prn.a==='evli'){S.gun++;__pr73.gun();}if(!H.kuy.length)break;continue;}}
       if(!/^p_/.test(b.id))continue;const E=__h53.BY[b.id];if(!E.sart({}))continue;let o=E.kur({}),L=o.sec,m=[o.ad,o.kim,o.anlat,o.soz,JSON.stringify(L)],ic=0;gor[b.id]=1;
       while(ic++<12){if(kot.test(m.join('|')))k.push(b.id+': '+m.join('|').match(/.{0,60}(undefined|null|NaN|[{]\\w+[}]|\\[object).{0,20}/)[0]);const A=L.filter(x=>!x[2]);if(!A.length){k.push('seçenek yok '+b.id);break;}const s=A[Math.floor(Math.random()*A.length)];let r;try{r=E.sec(s[1],{});}catch(e){k.push(b.id+' '+s[1]+' '+e.message);break;}n++;if(!r){k.push('boş '+b.id+' '+s[1]);break;}if(r.devam){L=r.devam.sec;m=[r.devam.ad,r.devam.kim,r.devam.anlat,r.devam.soz,JSON.stringify(L)];continue;}if(!r.anlat||!r.soz)k.push('eksik '+b.id+s[1]);if(kot.test([r.ad,r.kim,r.anlat,r.soz,JSON.stringify(r.chg)].join('|')))k.push(b.id+'>'+s[1]+' '+JSON.stringify(r).slice(0,200));break;}
       const p=S.prn,es=S.kisiler.some(x=>x.id===p.id),li=__a52.esler().some(e=>e.k.id===p.id);if((p.a==='evli')&&(!es||!li))k.push('eş kaydı yok '+b.id);if(['geri','gitti','kacti'].includes(p.son)&&(es||li||S.es===p.id))k.push('ayrılmadı '+p.son);}
      if(S.prn.a!=='red'&&S.prn.a!=='son')k.push('bitmedi '+S.prn.a+' '+JSON.stringify(H.kuy));son[S.prn.son||S.prn.a]=(son[S.prn.son||S.prn.a]||0)+1;}
     S=JSON.parse(temel);return {k:[...new Set(k)].slice(0,8),n,son,gor:Object.keys(gor)};}""");ol(f"bütün yollar ({r['n']} cevap)",not r['k'],r['k']);print('  ',r['son'],len(r['gor']));ol('sekiz ayrı son görüldü',len(r['son'])>=8,r['son'])
    tas=[]
    for i in ['p_teklif','p_gece','p_mektup','p_sizinti','p_tuzak','p_iz','p_gelir','p_ozur','p_kardes','p_oyun','p_pencere','p_bahce']:
        T.kur(bag=70);pg.evaluate("(i)=>{const p=__pr73.kur('ven');p.suc=i==='p_ozur'?'katip':'es';if(i!=='p_teklif'){p.gor=1;p.a='evli';__pr73.evlen();}p.t={katip:'taş köprü',vezir:'kuru dere',es:'eski değirmen'};p.yr='eski değirmen';if(i==='p_bahce')p.son='sadik';__h53.H().bek={id:i,v:{}};render();}",i);pg.wait_for_timeout(900)
        t=T.sig()
        if t or pg.evaluate("!S.olay161||S.olay161.id")!=i:tas.append((i,t[:2],pg.evaluate("S.olay161&&S.olay161.id")))
        sh(i)
        for a in range(4):
            b=pg.locator('.olsec button:not([disabled])')
            if not b.count():break
            b.nth(b.count()-1 if i=='p_iz' and a==0 else 0).click();pg.wait_for_timeout(250);t=T.sig()
            if t:tas.append((i,'devam',a,t[:2]))
            if i=='p_iz':sh(f'iz{a}')
    ol('sahneler sığıyor',not tas,tas)
    T.kur(bag=70);r=pg.evaluate("()=>{S.itibar=9000;S.es=null;let g=0;for(let i=0;i<700;i++){S.sehir='istanbul';S.sahip.bursa='oyuncu';if(!S.mulk.bursa)S.mulk.bursa={eski:'osm',garnizon:80,huzur:60,vergi:'orta',alinan:0};S.mulk.bursa.huzur=60;S.mulk.bursa.kusat=null;gunIsle();S.para=5000;S.olum=null;S.kr226=null;if(S.hane.bek&&S.hane.bek.id==='p_teklif'){g=i;break;}S.hane.bek=null;S.is70=null;}return [g,S.prn&&S.prn.k,__pr73.aday(),nam(),mulkler()];}");ol('elçi kendiliğinden geliyor',r[0]>0,r);print('  ',r)
