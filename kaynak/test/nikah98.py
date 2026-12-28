#!/usr/bin/env python3
"""Evlenme teklifi (oyun_98_nikah): gönül 70 olunca düğme sohbetin başında da görünür, şartlar yazar, zar yoktur. Kullanım: nikah98.py [en boy]. Resimler /tmp/nk98"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
AC="""([tur,ev,cins,g,il])=>{S.cins=cins;const c0=cins==='kadin'?'e':'k';S.kisiler=[];S.yz54=null;S.ak99=null;kisilerKur();const k=S.kisiler.find(x=>x.tur===tur&&x.cins===c0);S.es=null;S.esGun=null;S.ask9=null;S.evl=null;S.cocuklar=[];S.sehir=k.sehir;S.mod='sehir';S.panel=null;S.itibar=500;S.ev2=ev?{c:k.sehir,sv:0,oda:4,kira:true,gecik:0}:null;k.tanis=true;k.gonul=g;k.konus=5;k.son=S.gun-3;S.para=5000;S.lordIliski[k.sehir]=il;window.__kk=k.id;sohbetAc(k.id);}"""
with basla('/tmp/nk98',W,H) as T:
    pg,ol=T.pg,T.ol
    pg.add_style_tag(content='#al99{display:none!important}')  # soytarı kendi şehrine girerken çıkar, düğmenin önünü keser
    def ac(tur,ev=1,cins='erkek',g=75,il=0):
        pg.evaluate("()=>{if(__fl54.acik())__fl54.kapat();S.cins='erkek';S.kisiler=[];kisilerKur();}");T.kur();pg.evaluate(AC,[tur,ev,cins,g,il]);pg.wait_for_timeout(500);pg.locator('#fl54 main').click(position={'x':5,'y':5});pg.wait_for_timeout(300)
    BIT=lambda z:(pg.evaluate('(z)=>{__mk61.D.son=z;}',z),pg.wait_for_timeout(1900))
    for cins in ('erkek','kadin'):
        for tur,il in (('han',0),('tuccar',0),('dul',0),('lord',45)):
            ac(tur,1,cins,75,il);n=f'{cins} {tur}';b=pg.locator('#fl54 [data-f="evl"]');ol(n+': düğme sohbetin başında var',b.count()==1);T.sh(f'{cins}_{tur}_1');s=T.sig('#fl54 footer button');ol(n+': düğmeler sığıyor',not s,s)
            if not b.count():continue
            b.click();pg.wait_for_timeout(250);T.sh(f'{cins}_{tur}_2');ol(n+': şartlar tamam',pg.locator('#fl54 .nk98 li:not(.ok)').count()==0);p=pg.evaluate('S.para')
            if tur!='dul':ol(n+': önce babası',pg.locator('#fl54 [data-f="evls"]').count()==0);pg.locator('#fl54 [data-f="huz"]').click();pg.wait_for_timeout(300);BIT(1)
            else:ol(n+': dul kendi karar verir',pg.locator('#fl54 [data-f="huz"]').count()==0)
            pg.locator('#fl54 [data-f="evls"]').first.click();pg.wait_for_timeout(600);ol(n+': evlendi',pg.evaluate("S.es===__kk&&!!S.dugun&&!__fl54.acik()"));b={'lord':1500,'tuccar':300,'han':100,'dul':150}[tur];d=p-pg.evaluate('S.para');ol(n+': ödenen doğru',abs(d-(b-200 if tur=='dul' else round(b*.75)))<=1,d);T.sh(f'{cins}_{tur}_3')
    # babasının huzuru: geçince ucuz, kalınca bekleme ya da ağırlık
    for tur in ('lord','tuccar','han'):
        ac(tur,1,'erkek',75,45);pg.locator('#fl54 [data-f="evl"]').click();pg.wait_for_timeout(250);T.sh('baba_'+tur);s=T.sig('#fl54 footer button,#fl54 .baba');ol(tur+': baba sayfası sığıyor',not s,s);pg.locator('#fl54 [data-f="huz"]').click();pg.wait_for_timeout(500);T.sh('sinav_'+tur);ol(tur+': oyun açıldı',pg.evaluate("__mk61.acik()&&!__fl54.acik()"));BIT(0);T.sh('kaldi_'+tur);ol(tur+': kalınca kapanmaz',pg.locator('#fl54 [data-f="huz"]').count()==0 and pg.locator('#fl54 [data-f="agir"]').count()==1);p=pg.evaluate('S.para')
        pg.locator('#fl54 [data-f="agir"]').click();pg.wait_for_timeout(200);pg.locator('#fl54 [data-f="evls"]').first.click();pg.wait_for_timeout(400);b={'lord':1500,'tuccar':300,'han':100}[tur];d=p-pg.evaluate('S.para');ol(tur+': ağırlığı artırınca bir buçuk kat',d==b*1.5 and pg.evaluate('S.es===__kk'),d)
    ac('han');pg.locator('#fl54 [data-f="evl"]').click();pg.wait_for_timeout(200);pg.locator('#fl54 [data-f="huz"]').click();pg.wait_for_timeout(300);BIT(0);pg.evaluate("()=>{S.gun+=7;}");pg.locator('#fl54 [data-f="evlk"]').click();pg.locator('#fl54 [data-f="evl"]').click();pg.wait_for_timeout(200);ol('yedi gün sonra yine denenir',pg.locator('#fl54 [data-f="huz"]').count()==1)
    ac('lord',0,'erkek',78,10);pg.locator('#fl54 [data-f="evl"]').click();pg.wait_for_timeout(250);T.sh('eksik');m=pg.locator('#fl54 .nk98').inner_text();ol('eksik şartlar yazıyor','evin' in m and '40' in m and 'şimdi 10' in m and pg.locator('#fl54 .nk98 li:not(.ok)').count()==2,m);ol('eksikken sorulmaz',pg.locator('#fl54 [data-f="evls"]').count()==0)
    pg.locator('#fl54 [data-f="evlk"]').click();pg.wait_for_timeout(200);ol('geri dönünce sohbet sürüyor',pg.locator('#fl54 .op').count()>=2 and pg.evaluate("S.kisiler.find(k=>k.id===__kk).gonul")==78)
    ac('han',1,'erkek',69);ol('gönül 69 iken düğme yok',pg.locator('#fl54 [data-f="evl"]').count()==0)
    # uzaktayken mektup sayfasında: şartlar görünür, sorulmaz
    ac('han');pg.evaluate("()=>{__fl54.kapat();S.sehir=Object.keys(CITIES).find(c=>c!==S.kisiler.find(k=>k.id===__kk).sehir);__fl54.kisiAc(__fl54.kim('k:'+__kk),'m');}");pg.wait_for_timeout(300);pg.locator('#fl54 [data-f="evl"]').click();pg.wait_for_timeout(200);T.sh('uzak');ol('uzaktan sorulmaz, yol gösterir',pg.locator('#fl54 [data-f="evls"]').count()==0 and pg.locator('#fl54 [data-f="git"]').count()==1)
    # ikinci eş
    ac('han');pg.evaluate("()=>{const k=S.kisiler.find(x=>x.id!==__kk&&x.tur==='tuccar');k.evli=true;k.tanis=true;k.gonul=60;S.es=k.id;S.esGun=S.gun-200;S.mulk={};S.sahip={};S.ev2={c:S.sehir,sv:2,oda:9,harem:true};render();}");pg.evaluate("()=>{__fl54.kapat();const k=S.kisiler.find(x=>x.id===__kk);k.son=S.gun-2;sohbetAc(k.id);}");pg.wait_for_timeout(500);pg.locator('#fl54 [data-f="evl"]').click();pg.wait_for_timeout(200);T.sh('ikinci');pg.locator('#fl54 [data-f="huz"]').click();pg.wait_for_timeout(300);BIT(1);pg.locator('#fl54 [data-f="evls"]').first.click();pg.wait_for_timeout(500);ol('ikinci eş olur',pg.evaluate("__a52.esler().length")==2)
