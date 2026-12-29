#!/usr/bin/env python3
"""Eski kısa sohbet ekranı: konu seçme ve zar yok; armağan, tavsiye, hatırla, çıkış var. Kullanım: kisisohbet99.py [en boy]. Resimler /tmp/ks99"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
AC="""(o)=>{if(__fl54.acik())__fl54.kapat();S.sohbet=null;S.son=null;S.kisiler=[];S.yz54=null;S.dt99=null;S.es=null;S.ask9=null;kisilerKur();const k=S.kisiler.find(x=>x.tur===o.tur);k.tanis=true;k.gonul=o.g;k.konus=3;k.son=S.gun-3;window.__k=()=>S.kisiler.find(x=>x.id===k.id);Object.keys(MALLAR).forEach(m=>{if(MALLAR[m].kat==='hediye')S.stok[m]=0;});if(o.h)S.stok[k.hediye]=1;S.sehir=k.sehir;S.mod='sehir';S.panel=null;S.aktif=null;__fl54.kisiAc(__fl54.kim('k:'+k.id),'y');const t=__fl54.T('k:'+k.id);t.sahne=null;}"""
with basla('/tmp/ks99',W,H) as T:
    pg,ol,ev=T.pg,T.ol,T.pg.evaluate;pg.add_style_tag(content='#sr210,#bl208,#hd96,#al99{display:none!important}')
    def ac(**o):T.kur();ev(AC,o);pg.wait_for_timeout(200);pg.locator('#fl54 header').click(position={'x':200,'y':10});pg.wait_for_timeout(200);pg.locator('#fl54 [data-f=eski]').click();pg.wait_for_timeout(700)
    TX="document.querySelector('.sohbetfs').textContent"
    for tur,g,h in (('tuccar',65,1),('lord',50,0),('han',30,0),('dul',90,1)):
        ac(tur=tur,g=g,h=h);T.sh(f'{tur}{g}');x=ev(TX);ol(tur+' konu yok',ev("document.querySelectorAll('[data-a=sohbetSec]').length")>0 and not ev("['aile','saka','cesaret','ilim'].some(k=>document.querySelector('[data-a=sohbetSec][data-k='+k+']'))") and 'ikna' not in x and 'İKNA' not in x and 'undefined' not in x,x[:400])
        ol(tur+' çıkış var',pg.locator('[data-a=sohbetKapat]').count()==1);s=T.sig('.sohbetfs button');ol(tur+' sığıyor',not s,s)
        ol(tur+' armağan',pg.locator('[data-k=hediye]').count()==h)
        ol(tur+' hatırla',pg.locator('[data-k=hatir]').count()==1);r=ev("[...document.querySelectorAll('.sohbetfs .chip[disabled]')].filter(b=>!b.querySelector('small')||!b.querySelector('small').offsetHeight).map(b=>b.textContent)");ol(tur+' kapalı düğme nedenini yazıyor',not r,r)
        if tur in('tuccar','lord'):ol(tur+' tavsiye',pg.locator('[data-k=tavsiye]').is_enabled()==(g>=60))
    pg.locator('[data-a=sohbetKapat]').click();pg.wait_for_timeout(300);ol('ayrılınca kapanır',ev('!S.sohbet'))
    ac(tur='tuccar',g=65,h=0);p=ev('S.para');pg.locator('[data-k=tavsiye]').click();pg.wait_for_timeout(500);T.sh('tavsiye');ol('tavsiye hemen işler, 200 akçe',ev('S.para')-p==200,ev('S.para')-p)
    ac(tur='tuccar',g=40,h=1);pg.locator('[data-k=hediye]').click();pg.wait_for_timeout(500);T.sh('armagan');ol('armağan gönlü artırır (günlük sınır 16)',ev('__k().gonul')>=56,ev('__k().gonul'));ol('armağanda tarih dersi yok','📖' not in ev("S.son?S.son.metin:(S.konusma||{}).soz||''"))
    T.kur();ev(AC,{'tur':'tuccar','g':50,'h':0});ev("()=>{__fl54.kapat();S.sohbet={id:__k().id,tur:2,max:4,faz:'sec',amac:'tavsiye',gk:3,bik:1,hal:'merak',soz:'x'};render();}");pg.wait_for_timeout(400);ol('yarıda kalmış eski kayıt açılır',pg.locator('[data-a=sohbetKapat]').count()==1)
