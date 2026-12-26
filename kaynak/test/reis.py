#!/usr/bin/env python3
"""Arka sokak reisi (oyun_85): konuşma, adamı olma, iki iş, adamların kayması, kapının kısalması. Kullanım: reis.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,726)
SEC="(t)=>{const o=S.olay161;if(!o)return 'sahne yok';const i=o.sec.findIndex(s=>s[0].includes(t));if(i<0)return 'yok: '+o.sec.map(s=>s[0]).join(' | ');const b=[...document.querySelectorAll('.tam68 .sfic button,.tam68 button')].find(b=>b.textContent.includes(t));if(!b)return 'düğme yok';if(b.disabled)return 'kapalı';b.click();return ''}"
with basla('/tmp/reis85',W,H) as T:
    pg=T.pg
    def bek(n=350):pg.wait_for_timeout(n)
    def sec(t):
        r=pg.evaluate(SEC,t);T.ol('seçim: '+t,r=='',r);bek()
    def kap():pg.evaluate("()=>{S.konusma=null;S.olay161=null;S.dv67=null;S.son=null;S.hikayeKart=null;S.ol161=S.ol161||{son:{}};S.ol161.gun=S.gun+400;/* rastgele olay araya girmesin */render()}");bek(150)
    def ac():
        kap();pg.evaluate("()=>{UI.sekme='harita';S.mod='sehir';S.panel='arka';UI.ak201=null;render()}");bek(500)
        T.sh('kapi')
        b=pg.evaluate("()=>{const b=document.querySelector('#app [data-rs85=ac]');if(!b||b.disabled)return 0;const r=b.getBoundingClientRect();if(!(r.width>4))return -1;b.click();return 1}");T.ol('reisle konuş düğmesi görünür',b==1,b);bek(500)
    T.kur();pg.evaluate("()=>{S.rp229z=0;S.sehir='bursa';S.para=2000;S.yeralti={};S.rs85={};S.zn67={};S.gorevler=[];S.uf84={k:'sokak',i:4,b:{}};S.beceri.gizlilik=40;S.beceri.dovus=80;S.gun=100}")
    pg.evaluate("()=>{UI.sekme='harita';S.mod='sehir';S.panel='arka';UI.ak201=null;render()}");bek(1800);T.sh('kapilar')
    ac();T.sh('ilk');T.ol('sahne sığıyor',not T.sig(),T.sig());sec('Yanında yer var mı');sec('Sofrana bir şey');T.ol('sofra ilişki verir',pg.evaluate("()=>__rs85.cete('bursa').il")==10)
    pg.evaluate("()=>{__rs85.cete('bursa').il=25}");ac();sec('Senin adamın olmak');T.sh('ol');sec('İstiyorum');T.ol('adamı oldu',pg.evaluate("()=>__rs85.adami('bursa')"))
    y1=pg.evaluate("()=>__zn67.ZN.reisk.d.gor.E.kur().p.seed");T.ol('reisin yüzü her sahnede aynı',y1==pg.evaluate("()=>__zn67.ZN.reisad.d.soguk.E.kur().p.seed"),y1)
    # atölye işi
    n0=pg.evaluate("()=>orduSay()");ac();sec('Bana bir iş ver');T.sh('is');T.ol('sahne sığıyor',not T.sig(),T.sig());sec('On adam yeter')
    c2=pg.evaluate("()=>S.rs85.is.c2");T.ol('on ödünç adam',pg.evaluate("()=>orduSay()")==n0+10);T.ol('iş atölye',pg.evaluate("()=>S.rs85.is.t")=='atolye')
    T.ol('görevlerde görünür',pg.evaluate("()=>__gorev203().some(g=>/tezgâh/i.test(g.b))"),pg.evaluate("()=>JSON.stringify(__gorev203().map(g=>g.b))"))
    kap();pg.evaluate("(c)=>{S.gun+=3;S.sehir=c;S.mod='sehir';S.panel=null;render();S.panel='arka';UI.ak201=null;render()}",c2);bek(900)
    T.ol('baskın haberi',pg.evaluate("()=>!!S.dv67"));pg.evaluate("()=>__zn67.git(true)");bek(2600);T.sh('baskin');sec('Sessiz gireceğiz')
    T.ol('adamlar döndü',pg.evaluate("()=>orduSay()")<=n0,pg.evaluate("()=>orduSay()"));T.ol('iş tamam',pg.evaluate("()=>__rs85.isBitti()&&__rs85.isOldu()"))
    kap();pg.evaluate("()=>{S.sehir='bursa';S.mod='sehir'}");p0=pg.evaluate("()=>S.para");ac();sec('İş bitti, reis');T.ol('pay geldi',pg.evaluate("()=>S.para")>p0+150)
    # çete işi
    pg.evaluate("()=>{S.gun+=7}");ac();sec('Bana bir iş ver');sec('On adam yeter');T.ol('iş çete',pg.evaluate("()=>S.gorevler.some(g=>g.uf==='reis')"))
    pg.evaluate("()=>{const g=S.gorevler.find(g=>g.uf==='reis');gorevBitir(g,'oldu');S.gorevler=S.gorevler.filter(x=>x!==g)}");ac();sec('İş bitti, reis')
    # kayma: ünü yetmezken gelmez, yetince seyrek gelir
    pg.evaluate("()=>{S.yeralti.saygi=0;S.sr187={sp:0};S.gun+=30}");kap()
    git="()=>{S.panel=null;render();S.panel='arka';UI.ak201=null;render()}"
    pg.evaluate(git);bek(500);T.ol('ünü azken adamlar gelmez',pg.evaluate("()=>!S.dv67"))
    pg.evaluate("()=>{S.yeralti.saygi=200}")
    for cevap,dug in [('Çocuklar ne dedi','iki'),('Hatırlıyorum','soguk'),('Ben senin adamınım','hazir'),('O gün geldiğinde','son')]:
        kap();pg.evaluate(git);bek(700);T.ol('haber '+dug,pg.evaluate("()=>!!S.dv67"));pg.evaluate("()=>__zn67.git(true)");bek(2600)
        if pg.evaluate("()=>S.olay161&&S.olay161.sec.some(s=>/Hatırlıyorum\\.$/.test(s[0])&&S.olay161.sec.length===1)"):sec('Hatırlıyorum')
        T.sh('kay_'+dug);T.ol('sahne sığıyor',not T.sig(),T.sig());sec(cevap);T.ol('sonraki '+dug,pg.evaluate("()=>S.zn67.reisad.d")==dug)
        kap();pg.evaluate(git);bek(500);T.ol('hemen ardından gelmez',pg.evaluate("()=>!S.dv67"));pg.evaluate("()=>{S.gun+=25}")
    T.ol('üç adam kaydı',pg.evaluate("()=>__rs85.cekilen('bursa')")==3)
    kap();pg.evaluate("()=>{S.can=100;S.enerji=100;S.panel='arka';render();krlTik('krl',{dataset:{t:'y85',k:'meydan'}});render()}");bek(500)
    T.ol('kapıda yalnız sağ kol kaldı',pg.evaluate("()=>S.dal&&S.dal.dizi.length")==1,pg.evaluate("()=>JSON.stringify(S.dal)"));T.sh('meydan')
    pg.evaluate("()=>{S.dal=null;S.duello=null;S.yeralti.lider.bursa=true;gunIsle()}");T.ol('reis olunca bağ biter',pg.evaluate("()=>!S.rs85.c"))
