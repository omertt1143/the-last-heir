#!/usr/bin/env python3
"""Yüksek nam, az asker: haydut kısa yolda da yol keser; ordu büyüyünce kesmez (oyun_17, LISTE 5). Kullanım: nam5.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
JS="""([ordu,iti,N])=>{__yt78.kapali=0;const D0=Date.now;let kay=0;Date.now=()=>D0()+kay;let kes=0,snl=0,say=[],gunler=[];const S0=S.sehir;
 const SIL=()=>{for(const k of ['hikayeKart','enc','son','olay161','konusma','kr226','dv67','savas','duello','mola','yerOlay','kov218','esir207','ikna'])S[k]=null;document.querySelectorAll('#dv67,#kr226').forEach(e=>e.remove());};
 S.snl5=null;const hd=Object.keys(CITIES).filter(c=>c!=='istanbul').find(c=>{S.sehir='istanbul';try{const y=yolBilgi(c);return y.g>=5&&y.g<=8&&!y.deniz;}catch(e){return false;}});let g0=2000;
 for(let n=0;n<N;n++){SIL();S.aktif=null;S.sehir='istanbul';S.mod='sehir';S.panel=null;S.poz218=null;S.hedefYer=null;S.para=9000;S.can=100;S.enerji=100;S.itibar=iti;S.gorevler=[];S.ordu=ordu?{azap:ordu}:{};orduSay();S.stok.bugday=9000;S.gun=(g0+=20);S.ceteler=[];S.ceteOl=[];
  S.yt78={t:1e7,so:1e7-20*6e4,um:0};S.hedef=hd;yolaBasla(true);clearInterval(TICK);const a=S.aktif;if(!a)return 'yok';a.gece='kamp';let g=0;gunler.push(a.gun);
  while(S.aktif===a&&a.p<.99&&g++<9000){kay+=100;S.yt78.t+=100;a.durdu=false;S.ceteler=S.ceteler.filter(c=>c.yolda);adim();clearInterval(TICK);if(S.enc){if(S.enc.tip==='haydut'&&S.encCete){const c=S.ceteler.find(c=>c.id===S.encCete);if(c&&c.yolda===3){snl++;say.push(S.enc.sayi);}kes++;}SIL();S.aktif=a;}S.dv67=null;S.mola=null;S.yerOlay=null;}S.aktif=null;}
 Date.now=D0;return {hd,g:gunler[0],nam:nam(),kes,snl,say};}"""
with basla('/tmp/nam5',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur();pg.evaluate("NAM.map(n=>n.i)")
    I=pg.evaluate("NAM.map(n=>n.i)");print(I)
    r=pg.evaluate(JS,[25,I[3]+50,8]);print(r);ol('namlı ve az askerli: kısa yolda da kesilir (arada sıradan haydut da kesebilir)',r['snl']>=7 and all(x>=25 for x in r['say']),r)
    r=pg.evaluate(JS,[80,I[3]+50,8]);print(r);ol('ordusu büyükse kesilmez',r['snl']==0,r)
    r=pg.evaluate(JS,[25,I[1]+5,8]);print(r);ol('namı küçükse kesilmez',r['snl']==0,r)
    pg.evaluate("(i)=>{S.itibar=i;S.ordu={azap:20};orduSay();S.snl5u=null;S.sehir='istanbul';S.mod='sehir';S.panel=null;S.hedef='edirne';for(const k of ['enc','son','dv67','olay161','hikayeKart','konusma'])S[k]=null;render();}",I[3]+50)
    pg.evaluate("(h)=>{S.hedef=h;S.gun+=40;yolaBasla(true);}",r['hd']);pg.wait_for_timeout(500);T.sh('uyari');t=pg.evaluate("(document.getElementById('bl79')||{}).textContent");ol('yola çıkarken uyarıyor','korumasız' in (t or ''),t)
    pg.evaluate("()=>{clearInterval(TICK);const a=S.aktif;S.snl5=null;a.p=.5;a.hkp=.4;a.hk=0;a.cg={};S.yt78.so=0;S.ceteler=[];a.durdu=false;__yt78.kapali=1;adim();}");pg.wait_for_timeout(1000);T.sh('kesti');ol('ekran açık',pg.evaluate("!!(S.enc&&/hanlarda/.test(S.enc.metin))"),pg.evaluate("JSON.stringify(S.enc)"))
