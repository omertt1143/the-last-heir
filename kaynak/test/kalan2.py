#!/usr/bin/env python3
"""26 Aralık kalan işler, bölüm 2 (B): kıskançlık, kadın oyuncu sözleri, isyan haberi, haraç, bahis, kale bırakma, kayıp yazıları, savaş beyi, kayıt değişimi, ekler."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=([int(x) for x in sys.argv[1:] if x.isdigit()]+[414,736])[:2]
with basla('/tmp/kalan2',W,H) as t:
    pg,ol=t.pg,t.ol
    t.kur();pg.evaluate("()=>{window.__S0=JSON.stringify(S);}")
    def sor(ad,js):
        pg.evaluate("()=>{S=JSON.parse(window.__S0);render();}")
        try:r=pg.evaluate("()=>{const R0=Math.random,zar=(v,f)=>{Math.random=()=>v;try{return f();}finally{Math.random=R0;}},bas=(o)=>{const b=document.createElement('button');Object.assign(b.dataset,o);return b;};"+js+"}")
        except Exception as e:r=str(e)[:200]
        ol(ad,r is True,r)
    EV="S.ev2={c:S.sehir,t:'oda'};S.kisiler=[...(S.kisiler||[]).filter(k=>k.id!=='e1'),{id:'e1',ad:'Zeynep',cins:'k',yas:25,sehir:S.sehir,gonul:80,tanis:1,tip:'kiz'}];S.es='e1';S.kisMek=-99;S.kis161=[];"
    sor('lordun mektubu kıskandırmaz',EV+"S.kisNo=0;S.gelen=[{no:5,tip:'lord',id:'x',ad:'Selim',gun:S.gun,okundu:true}];S.gelenNo=5;zar(.001,()=>gunIsle());return !S.gelen[0].esGordu;")
    sor('sevgili mektubu hâlâ kıskandırır',EV+"S.kisNo=0;S.gelen=[{no:5,tip:'k',id:'x',ad:'Ayşe',gun:S.gun,okundu:true}];S.gelenNo=5;zar(.001,()=>gunIsle());return !!S.gelen[0].esGordu;")
    sor('çocuk sahnesi oyuncuya baba demez',EV+"S.cins='kadin';S.kisiler.find(k=>k.id==='e1').cins='e';const o=[];for(let i=0;i<40;i++){S.konusma=null;S.aktif=null;S.ev158=null;Object.keys(S).forEach(k=>{if(S[k]&&S[k].cd&&S[k].cd.cocuk!=null)S[k].cd.cocuk=-99;});krlTik('krl',bas({t:'zs158',k:'esc'}));if(S.konusma)o.push(S.konusma.soz);}S.cins='erkek';return o.length>0&&!o.some(x=>/baba/.test(x))||o.length;")
    sor('isyan haberinin eki tam',"S.hizmet={tur:'timar',lord:'bursa',bas:0};const m=__vs227f.ayril?__vs227f.ayril('isyan'):(S.panel=null,(()=>{const b=bas({vs:'ayr_isyan'});document.body.appendChild(b);b.click();b.remove();})());return !/undefined/.test(JSON.stringify([m,S.son,S.akis229,S.akis,S.gunluk]))||JSON.stringify(S).match(/.{40}undefined.{20}/)[0];")
    sor('parasız haraç keseyi eksiye düşürmez',"const o=__ol161.OLAY.find(x=>x.id==='harac');S.para=2;o.sec('ode',{v:{ad:'X'}});const a=S.para;S.para=1000;o.sec('ode',{v:{ad:'X'}});return a===0&&S.para===940||[a,S.para];")
    sor('bahis yatmadıysa bekleme başlamaz',"S.para=60;S.can=100;S.enerji=100;S.yeralti=Object.assign(S.yeralti||{},{trn113:null,kbSon:null});UI.kbahis=500;krlTik('trn113',bas({}));const y=S.yeralti;const r=y.kbSon==null;S.duello=null;y.trn113=null;UI.kbahis=0;return r||y.kbSon;")
    sor('kale bırakınca sığmayan asker yazılır',"S.ordu={acemi:Math.max(1,cap()-3)};orduSay();S.kale141={k:{z:{id:'z',ad:'Taş Kale',yakin:S.sehir,gar:25,sur:40,rev:0,gun:0}},acik:'z'};krlTik('krl',bas({t:'kl141',k:'terk',id:'z'}));return /3 asker orduna.*22 asker evine/.test(S.son.metin)||S.son.metin;")
    sor('az parada kayıp gerçek tutar',"S.para=70;S.can=100;S.yeralti=Object.assign(S.yeralti||{},{heat:0});S.duello={tip:'lordmey',ad:'Lord',c:'bursa',can:0,canMax:100,kayit:[]};duelloBitir(false);const m=S.duello.sonMetin;S.duello=null;return /70 akçe fidye/.test(m)&&S.para===0||m;")
    sor('kapıdan atılınca yazılan kayıp gerçek',"S.para=0;S.can=100;S.yeralti={heat:0,saygi:0,bilgi:{},lider:{},cete:{}};S.duello={tip:'cetekapi',ad:'Bekçi',cete:S.sehir,kapi:0,can:0,canMax:100,kayit:[]};duelloBitir(false);const m=S.duello.sonMetin;S.duello=null;return !/akçe/.test(m)||m;")
    sor('savaş beyi işi alır ve zarsız bitirir',"const D=__d155.D(),b=__d155.BEY[0],s=D.bey[b.id];Object.assign(s,{il:40,du:'serbest',gor:null,gunBas:S.gun});krlTik('krl',bas({t:'b155',k:'gorev',n:b.id}));const m=S.son&&S.son.metin,p=S.para;if(!s.gor)return 'görev yok '+m;S.gun=s.gor.bit;zar(.99,()=>__d155.gunBey());return /senin için yola çıktı/.test(m)&&S.para>p&&s.il===50||[m,S.para-p,s.il];")
    sor('başka kayıt açılınca ilişki artmaz',"const b=window.__bcT,e=S,f=v=>Object.assign(JSON.parse(JSON.stringify(e)),{lordIliski:{bursa:v}});window.__bcT=(k,i,y)=>k==='hitabet'?2:b(k,i,y);try{S=f(10);render();S.lordIliski.bursa=20;render();const ic=S.lordIliski.bursa;S=f(60);render();return ic===23&&S.lordIliski.bursa===60||[ic,S.lordIliski.bursa];}finally{window.__bcT=b;S=e;}")
    t.kur()
    r=pg.evaluate("()=>[ekTR('İzmir','de')+'ki',ekTR('Bursa','de')+'ki',ekTR('Ali','in')]");ol('ekler doğru',r==["İzmir'deki","Bursa'daki","Ali'nin"],r)
