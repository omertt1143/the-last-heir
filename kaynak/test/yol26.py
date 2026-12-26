#!/usr/bin/env python3
"""Uzun yolda haydut yol keser, yol düğmeleri (⏸ ⏩ ⛺) mekândan çıkınca da görünür. Kullanım: python3 kaynak/test/yol26.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
JS="""([to,ordu,ara,N])=>{__yt78.kapali=0;const D0=Date.now;let kay=0;Date.now=()=>D0()+kay;const o={};let bilgi=null,top=0;const say=k=>{o[k]=(o[k]||0)+1;};let bos=0;
 for(let n=0;n<N;n++){for(const k of ['hikayeKart','enc','son','olay161','konusma','kr226','dv67','savas','duello','mola','yerOlay','kov218','esir207','ikna','aktif'])S[k]=null;
  document.querySelectorAll('#dv67,#kr226,#lh175ov,#tk238k').forEach(e=>e.remove());
  S.sehir='istanbul';S.mod='sehir';S.panel=null;S.poz218=null;S.hedefYer=null;S.para=9000;S.can=100;S.enerji=100;S.gorevler=[];S.nem238=[];S.asker.sayi=ordu;S.ordu=ordu?{azap:ordu}:{};if(S.asker.t)S.asker.t=S.ordu;S.stok.bugday=9000;
  if(window.orduKur0)orduKur0(ordu);
  S.gun=1195;S.ceteler=[];S.ceteOl=[];for(let i=0;i<8;i++)gunIsle();
  for(const k of ['enc','son','olay161','dv67','savas','kr226'])S[k]=null;
  S.yt78={t:1e7,so:1e7-ara*6e4,um:0};S.hedef=to;yolaBasla(true);clearInterval(TICK);const a=S.aktif;if(!a||a.tur!=='yol')return {hata:'yola çıkmadı',b:yolBilgi(to),para:S.para,uy:UI.erzakUyari,fn:yolaBasla.toString().slice(0,500)};
  a.gece='kamp';bilgi={gun:a.gun,sure:a.sure,deniz:a.deniz,ordu:orduSay(),hiz:UI.hiz,cete:S.ceteler.filter(c=>!c.olu).length};let hay=0,g=0,yakin={};
  while(S.aktif===a&&a.p<.995&&g++<9000){kay+=100;S.yt78.t+=100;a.durdu=false;const P=yolXY(a);S.ceteler.forEach(c=>{if(!c.olu&&Math.hypot(c.x-P.x,c.y-P.y)<2.1)yakin[c.id]=1;});
   try{adim();}catch(e){say('hata '+e.message);break;}clearInterval(TICK);
   const k=S.enc?(S.enc.tip==='haydut'?'haydut':'olay'):S.dv67?'kart':S.olay161?'olay161':S.savas?'savas':S.mola?'mola':S.kov218?(S.kov218.av==='cete'?'haydut':'kov'):null;
   if(k){say(k);if(k==='haydut'){hay++;say(S.encCete?'  haritadaki':'  rastgele');}['enc','dv67','olay161','savas','mola','kov218','encCete','son'].forEach(q=>S[q]=null);document.querySelectorAll('#dv67').forEach(e=>e.remove());S.yt78.so=S.yt78.t;S.aktif=a;}
  }
  top+=Object.keys(yakin).length;if(!hay)bos++;S.aktif=null;}
 Date.now=D0;return {to,ara,bilgi,degdigiCete:top/N,haydutsuzYolcul:bos/N,olay:o};}"""
HZ='''()=>{S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.ogretici=null;S.enc=null;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=9000;S.sehir='istanbul';S.konusma=null;S.son=null;S.mod='sehir';S.panel=null;S.aktif=null;S.savas=null;S.kusatma=null;}'''
with basla('/tmp/yol26',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur()
    for ordu in ((0,20,33,100,500) if not os.environ.get('KISA') else ()):
        for ara in (0,20):
            r=pg.evaluate(JS,['varsova',ordu,ara,8]);n=r['olay'].get('haydut',0)/8;print('  ',r)
            ol(f'uzun yolda haydut var (ordu {ordu}, ara {ara})',r['haydutsuzYolcul']==0,r);ol('yolda en çok iki çete',n<=2.2,n)
    r=pg.evaluate(JS,['edirne',33,0,20]);print('  ',r);ol('kısa yola zorla çete konmaz',r['haydutsuzYolcul']>.4,r)
    T.kur();pg.evaluate(HZ)
    for pn in (None,'han','pazar','lord'):
        pg.evaluate("(p)=>{clearInterval(TICK);['aktif','dv67','enc','konusma','hikayeKart','olay161','son','poz218','intikam','mola'].forEach(k=>S[k]=null);S.gun=412;S.para=3000;S.asker.sayi=33;S.ordu={azap:33};S.stok.bugday=900;S.gece37='kamp';S.sehir='varsova';S.mod='sehir';UI.sekme='harita';S.panel=p;render();__git25('istanbul');}",pn);pg.wait_for_timeout(900)
        x=pg.evaluate("()=>{const b=document.querySelector('#sd218h [data-sd=hiz]');return {yol:!!(S.aktif&&S.aktif.tur==='yol'),b:!!(b&&b.getClientRects().length),v:S.aktif&&S.aktif.p};}");ol(f'hızlandır düğmesi var (mekân: {pn})',x['yol'] and x['b'],x);T.sh('yol_'+str(pn))
    pg.evaluate("()=>{if(__fl54.acik())__fl54.kapat();__yt78.kapali=0;S.yt78={t:1e7,so:1e7,um:1e7};['dv67','enc','kov218','mola','konusma','olay161'].forEach(k=>S[k]=null);document.querySelectorAll('#fl54,#dv67').forEach(e=>e.remove());render();}");pg.evaluate("document.querySelector('#sd218h [data-sd=hiz]').click()");ol('hızlandır çalışıyor',pg.evaluate('UI.hiz')>1)
    pg.evaluate("()=>{clearInterval(TICK);const a=S.aktif;S.asker.sayi=100;S.ordu={azap:100};__yt78.kapali=1;S.ceteler=[];a.cg={};a.hk=0;a.hkp=0;a.p=.4;S.dv67=null;a.durdu=false;a.geceSor=0;adim();}");pg.wait_for_timeout(1200)
    ol('birleşik çete ekranı açık',pg.evaluate("!!(S.enc&&/birleşmiş/.test(S.enc.metin))"),pg.evaluate("JSON.stringify([S.enc,S.aktif&&S.aktif.p])"));pg.evaluate("document.querySelectorAll('#nr225,#kr226,#fl54').forEach(e=>e.remove())");T.sh('birlik')
