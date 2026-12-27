"""27 Aralık düzeltmeleri: krallık ekranındaki haftalık gelir kasaya girenle aynı, atölye tahmini gerçeğe yakın, süreli olay savaşta ve kuşatmada açılmaz, küçük telefonda yazı ve terfi düğmesi, Nam Merdiveni'nin düğmesi, mızrağın atlıyı durdurması.
Kullanım: python3 kaynak/test/net_hata27.py   (TEMİZ bitmeli)"""
from ortak70 import basla
with basla('/tmp/net27',360,640) as T:
    ev,W=T.pg.evaluate,T.pg.wait_for_timeout;T.kur()
    r=ev(r"""()=>{const o=[],B=JSON.stringify(S);/* yılda birkaç hafta rastgele küçük bir gelir de girer; onun için beş denemenin ortancasına bakılır */for(const [L,ek] of [[['bursa'],0],[['bursa','selanik','ankara'],0],[['istanbul','halep'],1],[['ankara'],2]]){const Q=[];let e;for(let q=0;q<5;q++){S=JSON.parse(B);S.mulk={};S.sahip={};S.fetih143=null;for(const c of L){S.sahip[c]='oyuncu';S.mulk[c]={garnizon:ek===2?900:150,vergi:'orta',huzur:60,vali:ek===1?{ad:'V',uzm:'dovus',lvl:3,ucret:1}:null,alinan:S.gun,eski:'osm',eskiLord:'x',yapi:{}};}
     S.gun=700;S.para=50000;e=krlNet();const p=S.para;mulkGun();Q.push(S.para-p);}Q.sort((a,b)=>a-b);o.push([e,Q[2]]);}S=JSON.parse(B);return o;}""")
    T.ol('ekrandaki haftalık net kasaya girenle aynı',all(abs(a-b)<=max(6,abs(b)*.04) for a,b in r),r)
    r=ev(r"""()=>{const o={},B=JSON.stringify(S);for(const t of ['bira','yag','tabakhane','kagithane']){let a=0,g=0;for(const c of ['bursa','venedik','krakow']){S=JSON.parse(B);S.gun=400;S.para=5e4;const P=JSON.stringify(S.pazar);a+=atolyeTahmin(c,t);if(JSON.stringify(S.pazar)!==P)o.kirli=1;S.atolyeler=[{tur:t,sehir:c,son:null}];for(let i=0;i<186;i++){S.enc=S.savas=S.olum=S.kr226=null;try{gunIsle()}catch(e){}}const A=S.atolyeler[0];g+=A?A.top/A.hafta:0;}o[t]=[Math.round(a/3),Math.round(g/3)];}S=JSON.parse(B);return o;}""")
    T.ol('atölye tahmini gerçeğe yakın',all(abs(a-b)<=max(90,abs(b)*.45) for a,b in (v for v in r.values() if isinstance(v,list))),r);T.ol('bira dükkânı ve yağhane kâr eder',r['bira'][1]>60 and r['yag'][1]>100,r);T.ol('iyi atölye kârlı görünür',r['tabakhane'][0]>150 and r['kagithane'][0]>150,r);T.ol('tahmin pazarı değiştirmez','kirli' not in r)
    T.kur()
    ev("()=>{S.kusatma={id:'x'};window.__kriz226('yangin',{c:'bursa'});}");W(900);k=ev("S.kr226&&S.kr226.kalan");T.ol('kuşatmada süreli olay açılmaz, süresi işlemez',not ev("!!document.getElementById('kr226')") and k==12,k)
    ev("()=>{S.kusatma=null;render();}");W(1200);T.ol('kuşatma bitince gelir, süre işler',ev("!!document.getElementById('kr226')&&S.kr226.kalan<12"));ev("()=>{S.kr226=null;render();}");W(400)
    BOY="(s)=>Math.min(...[...document.querySelectorAll(s)].filter(e=>e.offsetWidth).map(e=>parseFloat(getComputedStyle(e).fontSize)*e.getBoundingClientRect().width/e.offsetWidth))"
    for k,s in (('envanter','.yuva small'),('ordu','.o173s small,.o173ur small,.o173t small')):
        for _ in range(2):T.kur();ev(f"()=>{{S.ordu={{azap:40,okcu:25,akinci:15}};S.panel=null;UI.sekme='{k}';S.hikayeKart=null;render();}}");W(500)
        T.sh(k);b=ev(BOY,s);T.ol(k+' yazısı 360×640 ekranda okunur',b>=10.3,round(b,1))
    b=ev("(()=>{const r=document.querySelector('.o173tf').getBoundingClientRect();return [r.width,r.height]})()");T.ol('terfi düğmesi parmağa yeter',min(b)>=34,b)
    ev("__nm170.merdiven()");W(300);b=ev("(()=>{const r=document.querySelector('#nm170 .tm').getBoundingClientRect();return r.bottom<=innerHeight&&r.top>0})()");T.ol('Nam Merdiveni kaydırmadan kapanır',b);ev("document.querySelector('#nm170 .tm').click()")
    J=r"""([o,ad,n,md])=>{const X=__canliSavas;S.savas=null;S.rp229z=0;S.rp229serbest=1;S.ordu=o;orduSay();S.asker.moral=85;S.oklar=0;S.okunan=[];savasBaslat({ad,sayi:n});Object.assign(S.savas,{hrt41:'ova',zg:1,dmed:md,dmoral:65});render();X.basla();let a=0;for(let i=0;i<30*200&&X.d.faz==='canli';i++){X.adim(1/30);if(!a&&X.d.sure>.5){a=1;X.hucum('all');}}const d=X.d,z=d.D.every(u=>u.kac)?1:0;X.kapat();S.savas=null;return z;}"""
    T.kur();z=sum(ev(J,[{'akinci':100},'Alman ordusu',100,'alm']) for _ in range(4));T.ol('uzun mızrak düz akıncı hücumunu durdurur',z<=2,z)
    z=sum(ev(J,[{'akinci':100},'Moskof ordusu',100,'mos']) for _ in range(4));T.ol('mızraksız orduya süvari yine iyi gider',z>=3,z)
