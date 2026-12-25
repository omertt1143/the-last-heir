#!/usr/bin/env python3
"""Oyuncuyu gerçek oynama süresinde kaç şey bölüyor: 120 dakika, dakikada 2 gün ve 4 mekân, üç dakikada bir yol. Hizmette, yoldaşlı, namlı oyuncu. Kullanım: python3 kaynak/test/seyrek.py"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
with basla('/tmp/sy') as T:
    pg,ol=T.pg,T.ol;top=[]
    for tur in range(4):
        T.kur(bag=70)
        r=pg.evaluate("""()=>{__yt78.kapali=0;const C=['istanbul','edirne','bursa','selanik'].filter(c=>CITIES[c]),P=['han','pazar','arena','demirci','lord'],say={},an=[];
         S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.itibar=1500;S.zincir=null;S.gorevler=[];S.nem238=[];S.kanca204=[];S.ol161=null;S.sf78=null;S.vs227=null;S.yl73=null;S.rs65=null;S.yz54=null;S.yt78={t:0,so:-9e6,um:-9e9};
         C.forEach(c=>S.lordIliski[c]=30);S.hizmet={tur:'parali',lord:'istanbul',bas:S.gun};S.kisiler.filter(k=>k.cins==='k').slice(0,4).forEach((k,i)=>{k.tanis=true;k.gonul=45;k.sehir=C[i%C.length];});
         const u=Object.keys(__yl73.KIM);S.yoldas=u.slice(0,2).map((z,i)=>({ad:'Yoldaş'+i,uzm:z,ucret:0,lvl:1,xp:0,bag:80,gun:S.gun}));
         const D0=Date.now;let kay=0,dk=0;Date.now=()=>D0()+kay;const Rr=render;
         const temiz=()=>{['olay161','dv67','konusma','enc','son','hikayeKart','kr226','duello','savas','kov218','esir207','mola','yerOlay','aw','sohbet','huzur','tanis','esirSecim','dugun','olum'].forEach(k=>S[k]=null);['kr226','nr225','dv67','yr67','mn61','mk61','lh175ov','nf193','vs227','bl208','fl54x'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove();});if(__fl54.acik())__fl54.kapat();};
         const bak=()=>{let k=null;const o=S.olay161||S.dv67;if(o)k=/^zn_/.test(o.id)?'hikaye':/^yl/.test(o.id)?'yoldas':S.olay161&&S.hane&&__h53.BY[o.id]?'hane':'karsilasma';else if(S.enc)k='yol kesen';else if(S.kr226)k='kriz';else if(__fl54.acik())k='mektup';else if(document.getElementById('lh175ov')){k='lord mektubu';__lh175.Q().q.shift();}
          else if(__sf78.acik()){k='savas cagrisi';const b=[...document.querySelectorAll('[data-sf78]')].filter(x=>/^(ret|tamam|kapat|gec)$/.test(x.dataset.sf78))[0]||document.querySelectorAll('[data-sf78]')[0];if(b)b.click();}
          if(!k)return;say[k]=(say[k]||0)+1;an.push(dk);
          if(o&&/^zn_/.test(o.id)){const E=__ol161.OLAY.concat(__ol161.YOL).find(e=>e.id===o.id);try{let q=S.olay161&&S.olay161.sec||E.kur().sec,n=0;const oo=S.olay161||{v:{}};S.dv67=null;while(q&&q.length&&n++<9){const z=E.sec(q.filter(x=>!x[2])[0][1],oo);if(!z.devam||z.kavga)break;q=z.devam.sec;}}catch(e){}}
          temiz();S.yt78.so=S.yt78.t;};
         for(dk=0;dk<120;dk++){S.para=5000;S.can=100;
          S.sehir=C[Math.floor(dk/6)%C.length];S.mod='sehir';S.aktif=null;UI.sekme='harita';
          for(let i=0;i<4;i++){kay+=15000;S.yt78.t+=15000;S.panel=null;render();bak();S.panel=P[(dk+i)%P.length];render();bak();if(i%2){S.panel=null;gunIsle();render();bak();__fl54.ulak();bak();}}
          if(dk%3===2){const a=S.aktif={tur:'yol',from:S.sehir,to:komsular(S.sehir)[0],p:.3,encAt:.3,gun:3,gecen:1,durdu:true};S.panel=null;for(let i=0;i<3;i++){kay+=4100;if(__yt78.yol(a)&&karsilasma()){bak();break;}}S.aktif=null;}
          temiz();}
         Date.now=D0;let yakin=0;an.forEach((x,i)=>{if(i&&x-an[i-1]<3)yakin++;});return {top:an.length,yakin,say};}""")
        print(r);top.append(r)
    n=sum(x['top'] for x in top)/len(top);print('120 dakikada ortalama',n,'· 3 dakikadan yakın',sum(x['yakin'] for x in top)/len(top))
    ol('iki saatte en çok 24 bölünme',n<=24,n)
