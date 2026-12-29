#!/usr/bin/env python3
"""Çok kadınla yazışırken hikâyeler: aynı anda en çok iki hikâye yürür, başlayan biter, sıklık artmaz, ayrı oyunlarda ayrı hikâyeler açılır. Kullanım: dert_cok99.py"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
SIM="""(o)=>{const F=__fl54;if(F.acik())F.kapat();S.cins='erkek';S.kisiler=[];S.yz54=null;S.ak99=null;S.ht78=null;S.dt99=null;S.zn67={};S.ask9=null;S.es=null;kisilerKur();Object.assign(S,{sehir:'ankara',mod:'sehir',panel:null,aktif:null,para:5000,ev2:{c:'ankara',sv:0,oda:4,kira:true,gecik:0}});
 const hk=Object.values(S.dt99).map(d=>d.id),K=S.kisiler.filter(k=>k.sehir!=='ankara'&&hk.includes(k.id)).sort(()=>Math.random()-.5).slice(0,o.n);K.forEach(k=>{k.tanis=true;k.gonul=35;k.konus=2;});(o.h||[]).forEach(c=>{const s=__sl79.tanis(c,30);});let n=0,en=0;const bas=[],bit=[],g0=S.gun,ust=[];
 for(let i=0;i<o.g;i++){S.gun++;F.gun();S.yz54.kuy.filter(q=>S.gun>=q.g).forEach(q=>{const w=F.teslim(q,'ev');if(!w)return;n++;const m=/^dert\\.(\\w+)\\.(\\w+)$/.exec(q.sid||'');if(m){if(m[2]===DERT_SOZ[m[1]].b[0].id)bas.push(m[1]);const B=DERT_SOZ[m[1]].b.find(x=>x.id===m[2]);if(/^8[abc]$/.test(m[2])||B&&B.son)bit.push(m[1]);}const t=F.T(w.key);if(t.mek){const O=F.mekSec(t.mek);if(O.length)F.mekCevap(w,O[S.gun%2]);else t.mek=null;}});
  Object.keys(S.zn67).forEach(z=>{const x=S.zn67[z];if(x.d==='gel'&&S.gun-x.g>5){x.d='son';x.v.r='iyi';}});en=Math.max(en,__dt99.suren(''));}
 return {n,en,bas,bit,gun:S.gun-g0};}"""
with basla('/tmp/dc99') as T:
    T.kur();ev=T.pg.evaluate;B=[]
    for i in range(3):
        r=ev(SIM,{'n':12,'g':720});print('  ',r);T.ol('aynı anda en çok iki hikâye',r['en']<=2,r);T.ol('başlayan bitiyor',len(r['bit'])>=max(1,len(r['bas'])-2),r);T.ol('mektup sıklığı artmadı',r['n']<=720/8*2+12,r['n']);B.append(tuple(sorted(r['bas'])))
    T.ol('her oyunda başka hikâyeler',len(set(B))>1 or len(ev('()=>Object.keys(__dt99.YER)'))<12,B)
    r=ev(SIM,{'n':3,'g':720,'h':['edirne','selanik','konya','izmir','halep']});H=[a for a in r['bas'] if a.endswith('_h')];print('  hanımlar',r);T.ol('lord hanımlarının hikâyesi de kendiliğinden açılıyor',len(H)>=1,r);T.ol('hanımlarla da en çok iki hikâye',r['en']<=2,r)
