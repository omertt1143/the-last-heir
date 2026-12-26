#!/usr/bin/env python3
"""Gizli hikâyeler yürüyor mu (oyun_99_sir). İçerik YAZDIRILMAZ, yalnız sayılar. Kullanım: sir99.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SIL="for(const k of ['hikayeKart','tanis','ruya','parsomen','aw','sohbet','enc','esirSecim','esir207','son','olay161','konusma','olum','kr226','dv67','savas','duello','mola','yerOlay','kov218','hanciKonus'])S[k]=null;"
YUR="""(cins)=>{const N=__zn67,K=['kenar','fener','kefe','masa'],kir=[],o={};S.cins=cins;S.ordu={azap:30};orduSay();S.para=9e5;
 for(const a of K){const Z=N.ZN[a],gor=new Set();let son=0,dal=0;const top=Object.keys(Z.d).reduce((n,d)=>n+Object.keys(Z.d[d].a).length,0);
  for(const q of Object.values(Z.d).flatMap(n=>Object.values(n.a)))for(const c of (q[2]||[]))0;
  /* rastgele değil: her dalı sırayla dener */
  const yol=(pre)=>{S.tr99=null;delete N.D()[a];S.can=100;S.itibar=900;const z=N.basla(a);if(a==='kefe')(S.tr99=S.tr99||{u:{}}).u={k:1};let i=0,ad=0;const kul=[];while(z.d!=='son'&&ad++<60){const nk=z.d,n=Z.d[nk];S.sehir=N.yeri(z,n)||S.sehir;S.gun+=(n.bek||0)+1;let r=n.E.kur();gor.add(nk+'.bas');const chk=r=>{const t=JSON.stringify([r.anlat,r.soz,r.ad,r.kim,(r.sec||[]).map(x=>x[0])]);const t2=[r.anlat,r.soz].concat((r.sec||[]).map(x=>x[0]));if(t2.some(y=>typeof y!=='string'||!y||/[{}]|undefined|null|NaN/.test(y)))kir.push([a,nk,t2.findIndex(y=>typeof y!=='string'||!y||/[{}]|undefined|null|NaN/.test(y)),(String(t2.find(y=>typeof y!=='string'||!y||/[{}]|undefined|null|NaN/.test(y))).match(/\\{[^}]*\\}|undefined|null|NaN/)||['tip'])[0]]);};chk(r);
     if(r.sec&&r.sec[0]&&r.sec[0][1]==='oz82')r=n.E.sec('oz82',r).devam;let s=r.sec,g=0;while(s&&s.length&&g++<20){const c=i<pre.length?pre[i]:0;kul.push(s.length);i++;const k=s[Math.min(c,s.length-1)][1];if(!n.a[k]){kir.push([a,nk,k]);return kul;}gor.add(nk+'.'+k);const x=n.E.sec(k,r);const y=x.devam||x;chk(y);s=x.devam&&x.devam.sec;}
     if(z.d===nk){kir.push([a,nk,'takildi']);return kul;}}
   if(z.d==='son')son++;else kir.push([a,'bitmedi']);return kul;};
  const kuy=[[]];while(kuy.length&&dal<900){const p=kuy.shift();dal++;const kul=yol(p);for(let i=p.length;i<kul.length;i++)for(let c=1;c<kul[i];c++)if(dal+kuy.length<900)kuy.push(p.concat(Array(i-p.length).fill(0),[c]));}
  o[a]=[gor.size,top,son,dal];}
 return [o,kir.slice(0,8),kir.length];}"""
with basla('/tmp/sir99',W,H) as T:
    pg,ol,sh=T.pg,T.ol,T.sh;ev=pg.evaluate;pg.add_style_tag(content='#sr210,#bl208,#hd96{display:none!important}')
    T.kur()
    for c in('erkek','kadin'):
        r=ev(YUR,c);ol(f'{c}: her dal sonuna varıyor, her söz görülüyor',not r[2] and all(v[0]==v[1] and v[2]==v[3] for v in r[0].values()),r)
    # tetikler
    T.kur();r=ev("()=>{"+SIL+"S.zn67={};S.tr99=null;S.kt99=null;S.okunan=[];S.z81={zf:0,yn:0,ar:0};S.korku=0;S.gun=400;S.mod='sehir';const o=[__tr99.tetik()];S.okunan=Object.keys(KITAPLAR).slice(0,6);o.push(__tr99.tetik());o.push(__tr99.tetik());S.zn67.kenar.d='son';o.push(__tr99.tetik());S.gun+=60;S.tr99.kamp=5;o.push(__tr99.tetik());S.zn67.fener.d='son';S.gun+=60;S.z81={zf:7,yn:1,ar:0};o.push(__tr99.tetik());S.zn67.kefe.d='son';S.gun+=60;o.push(__tr99.tetik());S.tr99.u={k:1,f:1};o.push(__tr99.tetik());return o;}");ol('sırası ve arası doğru',r==[None,'kenar',None,None,'fener','kefe',None,'masa'],[x is not None for x in r])
    # ekranda açılıyor ve sığıyor
    n=0;kot=[]
    for a,nk in ev("['kenar','fener','kefe','masa'].flatMap(a=>Object.keys(__zn67.ZN[a].d).map(k=>[a,k]))"):
        ev("([a,nk])=>{"+SIL+"S.zn67={};S.tr99={u:{k:1}};const N=__zn67,z=N.basla(a),n=N.ZN[a].d[nk];z.d=nk;z.v.yz='x';z.v.t=4;z.v.sn=1;S.sehir=N.yeri(z,n)||S.sehir;S.mod='sehir';S.aktif=null;N.cagir(n.E,false,{dogrudan:1});render();}",[a,nk]);pg.wait_for_timeout(350);n+=1
        s=T.sig();
        if s or not ev("!!S.olay161"):kot.append([a,nk,len(s) if s else 'yok'])
        sh(a+'_'+nk)
    ol('sahneler ekranda ve sığıyor',not kot,kot);ev("()=>{"+SIL+"S.zn67={};S.tr99=null;render();}")
    r=ev("()=>{S.tr99={u:{f:1}};S.beceri.izsurme=0;return !!(S.tr99);}");ol('kayda yazılıyor',r)
