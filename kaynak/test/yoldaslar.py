#!/usr/bin/env python3
"""Dört yoldaş hikâyesi, geride kalma ve yas (oyun_72). Resimler /tmp/yd"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
with basla('/tmp/yd',W,H) as T:
    pg,ol,sh=T.pg,T.ol,T.sh;T.kur()
    r=pg.evaluate("""()=>{const Z=__zn67.ZN,k=[],son={};let n=0;const temel=JSON.stringify(S);
     const gez=(a,yol,der)=>{const z=S.zn67[a];if(z.d==='son'){son[a+':'+(__yd72.bul(a)?'yoldaş':'yok')]=1;return;}if(der>90){k.push('uzun '+a);return;}const E=Z[a].d[z.d].E;};
     const oyna=(a,sec)=>{S=JSON.parse(temel);S.beceri.hitabet=100;S.zn67={};__zn67.basla(a);let i=0,ad=0;while(S.zn67[a].d!=='son'&&ad++<60){const z=S.zn67[a],N=Z[a].d[z.d],o=N.E.kur();let L=o.sec,m=[o.ad,o.kim,o.anlat,o.soz,JSON.stringify(L),N.davet&&__zn67.V(N.davet,z.v)];let r=null,ic=0;
        while(ic++<15){if(/undefined|null|NaN|[{]\\w+[}]/.test(m.join('|'))){k.push(a+'/'+z.d+': '+m.join('|').match(/.{0,50}(undefined|null|NaN|[{]\\w+[}]).{0,20}/)[0]);}L=L.filter(x=>!x[2]);if(!L.length){k.push('seçenek yok '+a+z.d);return;}const s=L[Math.floor(Math.random()*L.length)];r=N.E.sec(s[1],o);n++;if(r.kavga){const K=r.kavga.v;r=N.E.sec(Math.random()<.5?K.w:K.l,o);}if(r.devam){L=r.devam.sec;m=[r.devam.anlat,r.devam.soz,JSON.stringify(L)];continue;}m=[r.anlat,r.soz];if(/undefined|null|NaN|[{]\\w+[}]/.test(m.join('|')))k.push(a+'/'+z.d+' son: '+m.join('|'));break;}}
       if(ad>58)k.push('bitmedi '+a);son[a+':'+(__yd72.bul(a)?'yoldaş':'yok')]=(son[a+':'+(__yd72.bul(a)?'yoldaş':'yok')]||0)+1;};
     for(const a of __yd72.ZN)for(let i=0;i<150;i++)try{oyna(a);}catch(e){k.push(a+' '+e.message);}
     S=JSON.parse(temel);return {k:[...new Set(k)].slice(0,8),n,son};}""");ol(f"dört hikâye baştan sona oynanıyor ({r['n']} cevap)",not r['k'] and len(r['son'])==7,r);print('  ',r['son'])
    tas=[];ids=pg.evaluate("__yd72.ZN.flatMap(a=>Object.keys(__zn67.ZN[a].d).map(d=>[a,d]))")
    for a,d in ids:
        T.kur();pg.evaluate("([a,d])=>{S.zn67={};const z=__zn67.basla(a);z.v.ad=a==='izci72'&&d==='ondokuz'?'Yankı':z.v.ad;z.d=d;S.panel='han';const E=__zn67.ZN[a].d[d].E;__ol161.olayBaslat(E,false);S.dv67=null;document.querySelectorAll('#dv67,#yr67').forEach(e=>e.remove());render();}",[a,d]);pg.wait_for_timeout(350);t=T.sig()
        if t or pg.evaluate("!S.olay161"):tas.append((a,d,t[:2]))
        sh(f'{a}_{d}')
        for _ in range(3):
            b=pg.locator('.olsec button:not([disabled])')
            if not b.count():break
            b.first.click();pg.wait_for_timeout(120);t=T.sig()
            if t:tas.append((a,d,'devam',t[:2]))
            if pg.evaluate("!S.olay161"):break
    ol(f'{len(ids)} sahne sığıyor',not tas,tas[:6])
    # yenilgi: biri geride kalır; dön / bırak; esir düşülse de olay sonra gelir
    for sec,bek in (('fid',True),('ask',True),('tek',True),('bir',False)):
        T.kur();pg.evaluate("()=>{__yd72.kat('saatci',{ad:'Yakup',kul:'osm'},'muhendis','e','tuccar',63);S.sehir='edirne';savasBaslat({ad:'Kara çete',sayi:120});savasBitir('yenilgi');S.savas=null;S.esir207=null;S.esirSecim=null;askerEkle('azap',80);S.mod='sehir';S.panel=null;gunIsle();S.kr226=null;S.olum=null;render();}");pg.wait_for_timeout(500);pg.evaluate("document.querySelectorAll('#lh175ov,#kr226').forEach(e=>e.remove())")
        i=pg.evaluate("[S.olay161&&S.olay161.id,S.yoldas.length]");
        if i!=['y_geride',0]:ol('geride kalan olayı '+sec,False,[i,pg.evaluate("[S.hane,S.yd72]")]);continue
        sh('geride');pg.locator(f'.olsec [data-k="{sec}"]').click();pg.wait_for_timeout(400)
        if sec=='tek':pg.evaluate("()=>{duelloBitir(false);duelloKapat();}");pg.wait_for_timeout(400)
        sh('geride_'+sec);ol('geride: '+sec,pg.evaluate("S.yoldas.some(y=>y.ozel==='saatci')")==bek and pg.evaluate("!!S.konusma"))
    pg.evaluate("()=>{S.konusma=null;S.hane.kuy.forEach(q=>q.gun=S.gun);S.hane.bek=null;gunIsle();S.olum=null;S.kr226=null;render();}");pg.wait_for_timeout(500);pg.evaluate("document.querySelectorAll('#lh175ov,#kr226').forEach(e=>e.remove())");sh('yas');ol('yas sahnesi',pg.evaluate("S.olay161&&S.olay161.id")=='y_yas',pg.evaluate("[S.olay161&&S.olay161.id,S.hane]"));t=T.sig();ol('yas sığıyor',not t,t)
    # ayrılmaz, ücret istemez
    T.kur();r=pg.evaluate("()=>{__yd72.kat('davut',{ad:'Davut',kul:'osm'},'dovus','e','haydut',47);S.para=0;for(let i=0;i<90;i++){gunIsle();S.para=0;S.olum=null;S.kr226=null;}return S.yoldas.map(y=>y.ad);}");ol('parasız kalınca da ayrılmaz','Davut' in r,r)
