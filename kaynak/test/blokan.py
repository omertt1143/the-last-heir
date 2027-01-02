#!/usr/bin/env python3
"""Doğru anda blok: halka kapanır, altınken kaldırılan blok her seferinde sersemletir, erken blok yalnız korur. Resimler /tmp/blokan"""
import sys,os;os.environ['D3']='1';sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(x) for x in (sys.argv[1:3] or (414,736)))
F="document.querySelector('#d3b iframe').contentWindow"
with basla('/tmp/blokan',W,H) as t:
    pg,ol,w=t.pg,t.ol,t.pg.wait_for_timeout;pg.evaluate("localStorage.tlh_d3b=JSON.stringify({y:1,n:9,h:'orta'})");t.kur()
    pg.evaluate("()=>{S.dal=S.duello=S.savas=S.son=null;S.can=100;S.rp229z=null;duelloBaslat({tip:'kavga',ad:'Topal Rıza',hasar:10,sure:3.6,ek:0,odul:0});render();}")
    for _ in range(100):
        if pg.evaluate("()=>!!("+F+"&&"+F+".__d3&&"+F+".__d3.d&&document.querySelector('#d3b .d3y').hidden)"):break
        w(300)
    yr=F+".document.querySelector('#yardim')";ol('yeni anlatım bir kez çıkar',pg.evaluate("()=>!"+yr+".hidden"));w(300);t.sh('yardim')
    ol('anlatım sığar',pg.evaluate("()=>{const y="+yr+";return y.scrollHeight<=y.clientHeight+1&&[...y.querySelectorAll('*')].every(e=>e.getBoundingClientRect().bottom<="+F+".innerHeight+1)}"))
    pg.evaluate(F+".document.querySelector('#anladim').click()")
    KUR="()=>{const w="+F+",d=w.__d3.d;d.can=d.canMax;d.kalan=d.gerek;d.akil=()=>{};d.birak();d.p.dur='serbest';d.sonBlok=-9999;Object.assign(d.r,{dur:'serbest',agir:0,t:0});d.hatlar=[];d.saldir(1);d.r.T=%d;d.zincir=0;}"
    AN="()=>{const a="+F+".document.querySelector('#an'),d="+F+".__d3.d;return [a.className,a.style.opacity,a.style.transform,d.r.dur,Math.round(d.r.T-d.r.t)]}"
    DON="()=>{"+F+".__d3.d.adim=()=>{}}";COZ="()=>{delete "+F+".__d3.d.adim}"
    pg.evaluate(KUR%2500);w(700);pg.evaluate(DON);w(400);a=pg.evaluate(AN);ol('halka uzaktayken açık',a[1]=='1' and a[0]=='' and a[2]!='scale(1)',a);t.sh('uzak')
    pg.evaluate("()=>{const d="+F+".__d3.d;d.r.t=d.r.T-d.B.pencere*.6;}");w(400);a=pg.evaluate(AN);ol('tam an altın',a[0]=='simdi',a);t.sh('an')
    pg.evaluate("()=>{const d="+F+".__d3.d;d.blok(d.r.hat);}");pg.evaluate(COZ);w(500);r=pg.evaluate("()=>{const d="+F+".__d3.d;return [d.r.dur,d.r.agir,d.say.celme,d.can===d.canMax,"+F+".document.querySelector('#soz').textContent]}");ol('tam anda sersemler',r[0]=='sars' and r[1]==1 and r[2]==1 and r[3] and 'Sersemledi' in r[4],r);t.sh('sersem')
    r=pg.evaluate("()=>{const d="+F+".__d3.d;let iyi=0,kotu=0;const C=d.constructor;for(let i=0;i<300;i++){for(const erken of [0,1]){const q=new C(d.R,d.o,()=>{});q.akil=()=>{};q.saldir(1);q.zincir=0;while(q.r.dur==='kur'){if(!q.p.blok&&q.r.T-q.r.t<=q.B.pencere*(erken?1.8:.8))q.blok(q.r.hat);q.adim(8);}const s=q.r.dur==='sars'&&q.r.agir===1;if(erken)kotu+=s;else iyi+=s;if(q.can<q.canMax)kotu+=1000;}}return [iyi,kotu]}");ol('300 denemede 300 sersemletme, erkende hiç',r==[300,0],r)
sys.exit(1 if t.sorun or t.hata else 0)
