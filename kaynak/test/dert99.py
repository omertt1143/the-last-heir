#!/usr/bin/env python3
"""Sırayla gelen mektup hikâyeleri (oyun_99_dert). Kullanım: dert99.py [en boy]. Resimler /tmp/dt99"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
AC="""(o)=>{if(__fl54.acik())__fl54.kapat();S.cins=o.cins||'erkek';S.kisiler=[];S.yz54=null;S.ak99=null;S.ht78=null;S.dt99=null;S.zn67={};S.ask9=null;S.es=null;kisilerKur();Object.assign(S,{sehir:'ankara',mod:'sehir',panel:null,aktif:null,para:5000,ev2:{c:'ankara',sv:0,oda:4,kira:true,gecik:0}});
 const d=S.dt99&&S.dt99[o.a||'edirne'];if(!d)return null;Object.keys(S.dt99).forEach(x=>{const k=S.kisiler.find(k=>k.id===S.dt99[x].id);k.tanis=false;});const k=S.kisiler.find(x=>x.id===d.id);k.tanis=true;k.gonul=30;k.konus=2;window.__w=()=>__fl54.kim('k:'+d.id);return [k.sehir,k.tur,k.cins,k.kim,k.yas];}"""
# hikâyeyi motorun kendi yoluyla yürüt: mektup yola çıkar, teslim edilir, seçilen cevap yazılır
YUR="""(o)=>{const F=__fl54,t=()=>F.T(__w().key),L=[];let g=0;while(L.length<o.c.length+1&&g++<400){S.gun++;F.gun();const q=S.yz54.kuy.find(q=>S.gun>=q.g);if(!q)continue;F.teslim(q,'ev');const m=t().mkt.slice(-1)[0],mk=t().mek;
  if(!mk){if(q.sid){L.push([q.sid,m.p]);break;}if(o.sr&&S.zn67.edsahit&&S.zn67.edsahit.d!=='son'){const E=__zn67.ZN.edsahit.d.gel.E,x=E.kur();if(o.sr==='iyi')E.sec('soz',x);E.sec(o.sr==='iyi'?'gel':o.sr,x);}continue;}
  L.push([mk.sid||'gen',m.p]);const c=o.c[L.length-1];if(c==null)break;F.mekCevap(__w(),F.mekSec(mk)[c]);}return {L:L,g:__w().k.gonul,c:__w().c,sus:!!S.dt99.edirne.sus,gun:g};}"""
with basla('/tmp/dt99',W,H) as T:
    pg,ol,ev=T.pg,T.ol,T.pg.evaluate;pg.add_style_tag(content='#sr210,#bl208,#hd96,#al99{display:none!important}')
    _k=T.kur
    def kur():ev("()=>{if(__fl54.acik())__fl54.kapat();S.cins='erkek';S.kisiler=[];kisilerKur();}");_k()
    T.kur=kur
    for i in range(6):T.kur();r=ev(AC,{});ol('sahibi var',r and r[:3]==['edirne','han','k'] and 18<=r[4]<=25,r)
    T.kur();ol('kadın oyuncuda çalışmaz',ev(AC,{'cins':'kadin'}) is None)
    YOL=[('iyi, kal',[1,0,0,0,0,0,0],'iyi',['1','2','3a','4','5','6','7','8a']),('bekle, git',[0,1,0,0,1,0,1],'para',['1','2','3b','4','5','6','7','8b']),
     ('yalnız bırakan',[2,1,2,2,2,1,2],None,['1','2','3b','4','5','6','7','8c']),('korku',[0,0,0,0,0,0,0],'korku',['1','2','3a','4','5','6','7','8a']),('gitmedi',[0,0,0,0,0,0,0],None,['1','2','3a','4','5','6','7','8a'])]
    for ad,c,sr,bk in YOL:
        T.kur();ev(AC,{});r=ev(YUR,{'c':c,'sr':sr});s=[x[0].replace('dert.edirne.','') for x in r['L']];ol(ad+' sırası',s==bk,(s,r['gun']))
        ol(ad+' metni',all(p and not any(y in p for y in('{','undefined','null')) for x in r['L'] for p in x[1]),r['L']);y=r['L'][-2][1] if len(r['L'])>1 else [];print('  ',ad,'gönül',r['g'],r['c'],'gün',r['gun'],'|',(y+['',''])[1][:50])
        if bk[-1]=='8b':ol('Bursa’ya taşındı',r['c']=='bursa',r['c'])
        if bk[-1]=='8c':
            ol('küstü, yazmaz',r['sus'] and ev("()=>{for(let i=0;i<60;i++){S.gun++;__fl54.gun();}return !S.yz54.kuy.some(q=>q.key===__w().key);}"))
            ev("__fl54.kisiAc(__w(),'m')");pg.wait_for_timeout(300);T.sh('kus');ol('küs yazısı','almıyor' in pg.locator('#fl54 footer').inner_text());ev("__fl54.kapat();S.sehir='edirne';__fl54.kisiAc(__w(),'y')");pg.wait_for_timeout(200);ol('yanına gidince barışır',not ev("__dt99.sus(__w())") and 'Geldin demek' in ev("__fl54.T(__w().key).log.map(x=>x.m).join(' ')"));ev("__fl54.kapat()")
        if ad=='iyi, kal':ol('hikâye bitince olağan mektuplar döner',ev("()=>{const t=__fl54.T(__w().key);__fl54.mekCevap(__w(),__fl54.mekSec(t.mek)[0]);const q=S.yz54.kuy[0];return !!(q.sid&&!/^dert/.test(q.sid)||q.gen);}"))
    # Nürnberg: kâtip sahnesinin her cevabı, üç son
    NY=YUR.replace('edsahit','nurtanik').replace("if(o.sr==='iyi')E.sec('soz',x);E.sec(o.sr==='iyi'?'gel':o.sr,x);","E.sec(o.sr,x);").replace('S.dt99.edirne','S.dt99.nurnberg')
    for ad,c,sr,bk in [('iyi',[0,0,0,0,0,0,0],'iyi','8a'),('doğru, kaçar',[1,1,1,1,1,0,1],'dogru','8b'),('yanlış',[1,1,1,1,1,0,1],'yanlis','8b'),('gitmedi',[0]*7,None,'8a'),('bırakan',[2]*7,None,'8c')]:
        T.kur();q=ev(AC,{'a':'nurnberg'});ol('Nürnberg sahibi',q and q[:3]==['nurnberg','han','k'],q);r=ev(NY,{'c':c,'sr':sr});s=[x[0].replace('dert.nurnberg.','') for x in r['L']];ol('N '+ad+' sırası',s==['1','2','3','4','5','6','7',bk],(s,r['gun']));ol('N '+ad+' metni',all(p and not any(y in p for y in('{','undefined','null')) for x in r['L'] for p in x[1]),r['L']);print('  ','gönül',r['g'],'gün',r['gun'],'|',' '.join(r['L'][-2][1])[:110])
        if bk=='8c':ol('N küstü',r['sus'])
    T.kur();ev(AC,{'a':'nurnberg'})
    for i in ('1','4','7','8b'):
        ev("(i)=>{if(__fl54.acik())__fl54.kapat();__fl54.teslim({key:__w().key,sid:'dert.nurnberg.'+i,yz:S.gun},'ev');__fl54.kisiAc(__w(),'m');}",i);pg.wait_for_timeout(250);T.sh('n'+i);pg.locator('#fl54 [data-f=yazb]').click();pg.wait_for_timeout(250);s=T.sig('#fl54 footer button');ol('N'+i+' cevaplar sığıyor',not s,s)
    ev("__fl54.kapat()");ev("()=>{__zn67.basla('nurtanik');S.sehir='nurnberg';S.panel='han';S.mod='sehir';}");ol('kâtip Nürnberg’de',ev("__zn67.uygun('nurtanik')"));ev("__ol161.olayBaslat(__zn67.ZN.nurtanik.d.gel.E,false);render()");pg.wait_for_timeout(2600);T.sh('katip');s=T.sig();ol('kâtip sığıyor',not s,s);ev("S.olay161=null;S.panel=null")
    IY=YUR.replace('edsahit','istabip').replace("if(o.sr==='iyi')E.sec('soz',x);E.sec(o.sr==='iyi'?'gel':o.sr,x);","if(o.sr==='iyi')E.sec('nigar',x);E.sec(o.sr,x);").replace('S.dt99.edirne','S.dt99.istanbul')
    for ad,c,sr,bk in [('iyi',[0]*7,'iyi','8a'),('para, razı',[1,1,1,1,1,0,1],'para','8b'),('korku',[0,1,2,1,0,0,0],'korku','8a'),('ortaya çıkar',[0,0,0,0,0,1,1],None,'8b'),('gitmedi',[0]*7,None,'8a'),('bırakan',[2]*7,None,'8c')]:
        T.kur();q=ev(AC,{'a':'istanbul'});ol('İstanbul sahibi',q and q[:4]==['istanbul','lord','k','Hanedan kızı'],q);r=ev(IY,{'c':c,'sr':sr});s=[x[0].replace('dert.istanbul.','') for x in r['L']];ol('İ '+ad+' sırası',s==['1','2','3','4','5','6','7',bk],(s,r['gun']));ol('İ '+ad+' metni',all(p and not any(y in p for y in('{','undefined','null')) for x in r['L'] for p in x[1]),r['L']);print('  ','gönül',r['g'],'gün',r['gun'],'|',' '.join(r['L'][-2][1])[:110])
        if bk=='8c':
            ol('İ evlendi',ev("!!__w().k.baska&&!__fl54.tanidik().some(w=>w.key===__w().key)"));ev("__fl54.kisiAc(__w(),'m')");pg.wait_for_timeout(300);T.sh('ievli');ol('İ evlendi yazıyor','evlendi' in pg.locator('#fl54 footer').inner_text());ev("__fl54.kapat()")
        if bk!='8c':ol('İ son mektup 80 gün bekler',r['gun']>=120,r['gun'])
        if bk=='8b':ol('İ dul',ev("__w().k.kim")=='Dul sultan')
    T.kur();ev(AC,{'a':'istanbul'});ol('hikâye başlamadan görücü serbest, sürerken yok',ev("()=>{const a=__dt99.icinde(__w());__fl54.teslim({key:__w().key,sid:'dert.istanbul.1',yz:S.gun},'ev');return [a,__dt99.icinde(__w())];}")==[False,True])
    for i in ('1','5','6','7','8b'):
        ev("(i)=>{if(__fl54.acik())__fl54.kapat();__fl54.teslim({key:__w().key,sid:'dert.istanbul.'+i,yz:S.gun},'ev');__fl54.kisiAc(__w(),'m');}",i);pg.wait_for_timeout(250);T.sh('i'+i);pg.locator('#fl54 [data-f=yazb]').click();pg.wait_for_timeout(250);s=T.sig('#fl54 footer button');ol('İ'+i+' cevaplar sığıyor',not s,s)
    ev("__fl54.kapat()");ev("()=>{__zn67.basla('istabip');S.sehir='istanbul';S.panel='han';S.mod='sehir';}");ol('hekim İstanbul’da',ev("__zn67.uygun('istabip')"));ev("__ol161.olayBaslat(__zn67.ZN.istabip.d.gel.E,false);render()");pg.wait_for_timeout(2600);T.sh('hekim');s=T.sig();ol('hekim sığıyor',not s,s);ev("S.olay161=null;S.panel=null")
    HY=YUR.replace('edsahit','haldavud').replace("if(o.sr==='iyi')E.sec('soz',x);E.sec(o.sr==='iyi'?'gel':o.sr,x);","if(o.sr==='iyi')E.sec('dogru',x);E.sec(o.sr,x);").replace('S.dt99.edirne','S.dt99.halep')
    for ad,c,sr,bk in [('iyi',[0]*7,'iyi','8a'),('para, gider',[1,1,1,1,1,0,1],'para','8b'),('korku',[0,1,1,1,0,0,0],'korku','8a'),('gitmedi',[0]*7,None,'8a'),('bırakan',[2]*7,None,'8c')]:
        T.kur();q=ev(AC,{'a':'halep'});ol('Halep sahibi',q and q[:4]==['halep','dul','k','Kocası kayıp'] and q[4]>=25,q);r=ev(HY,{'c':c,'sr':sr});s=[x[0].replace('dert.halep.','') for x in r['L']];ol('H '+ad+' sırası',s==['1','2','3','4','5','6','7',bk],(s,r['gun']));ol('H '+ad+' metni',all(p and not any(y in p for y in('{','undefined','null')) for x in r['L'] for p in x[1]),r['L']);print('  ','gönül',r['g'],r['c'],'gün',r['gun'],'|',' '.join(r['L'][-2][1])[:110])
        ol('H bitince bağı çözülür',not ev("__dt99.bagli(__w())"))
        if bk=='8b':ol('Ankara’ya taşındı',r['c']=='ankara',r['c'])
    T.kur();ev(AC,{'a':'halep'});ev("()=>{const w=__w();w.k.gonul=90;S.sehir='halep';__fl54.kisiAc(w,'m');}");pg.wait_for_timeout(300);ol('evliyken teklif olmaz',ev("__nk98.sor(__w(),0)")=='Şartlardan biri eksik.' and not ev("__ak99.kacVar(__w())"));pg.locator('#fl54 [data-f=evl]').first.click();pg.wait_for_timeout(300);T.sh('hevl');ol('nedeni yazıyor','Kocasından kâğıdı' in pg.locator('#fl54 main').inner_text());ev("()=>{__fl54.kapat();S.sehir='ankara';}")
    for i in ('1','3','6','7','8a'):
        ev("(i)=>{if(__fl54.acik())__fl54.kapat();__fl54.teslim({key:__w().key,sid:'dert.halep.'+i,yz:S.gun},'ev');__fl54.kisiAc(__w(),'m');}",i);pg.wait_for_timeout(250);T.sh('h'+i);pg.locator('#fl54 [data-f=yazb]').click();pg.wait_for_timeout(250);s=T.sig('#fl54 footer button');ol('H'+i+' cevaplar sığıyor',not s,s)
    ev("__fl54.kapat()");ev("()=>{__zn67.basla('haldavud');S.sehir='konya';S.panel='han';S.mod='sehir';}");ol('Davud Konya’da',ev("__zn67.uygun('haldavud')"));ev("__ol161.olayBaslat(__zn67.ZN.haldavud.d.gel.E,false);render()");pg.wait_for_timeout(2600);T.sh('davud');s=T.sig();ol('Davud sığıyor',not s,s);ev("S.olay161=null;S.panel=null")
    # ekran: her bölümün kâğıdı ve cevapları
    T.kur();ev(AC,{})
    for i in ('1','2','5','6','7'):
        ev("(i)=>{if(__fl54.acik())__fl54.kapat();__fl54.teslim({key:__w().key,sid:'dert.edirne.'+i,yz:S.gun},'ev');__fl54.kisiAc(__w(),'m');}",i);pg.wait_for_timeout(250);T.sh('m'+i);pg.locator('#fl54 [data-f=yazb]').click();pg.wait_for_timeout(250)
        ol(i+' üç cevap',pg.locator('#fl54 [data-f=mc]').count()==3);s=T.sig('#fl54 footer button');ol(i+' cevaplar sığıyor',not s,s);T.sh('c'+i)
    ev("__fl54.kapat()")
    # şahit: yalnız Bursa hanında, gerçek kartla
    T.kur();ev(AC,{});ev("()=>{__zn67.basla('edsahit');S.sehir='edirne';S.panel='han';S.mod='sehir';}");ol('Edirne’de çıkmaz',not ev("__zn67.uygun('edsahit')"));ev("S.sehir='bursa'");ol('Bursa’da çıkar',ev("__zn67.uygun('edsahit')"))
    ev("__ol161.olayBaslat(__zn67.ZN.edsahit.d.gel.E,false);render()");pg.wait_for_timeout(2600);T.sh('seyit');s=T.sig();ol('Seyit sığıyor',not s,s)
    ol('eski kayıt: dt99 yokken gün işler',ev("()=>{S.dt99=null;S.olay161=null;S.panel=null;__dt99.kur();return !!S.dt99.edirne;}"))
