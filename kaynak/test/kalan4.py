#!/usr/bin/env python3
"""26 Aralık, Ömer'in üç kararı: lord ilişkisi eksiye düşer; kervan baskınında reise yenilen ödül alamaz; miras geçince kardeşler çocuk sayılmaz."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=([int(x) for x in sys.argv[1:] if x.isdigit()]+[414,736])[:2]
with basla('/tmp/kalan4',W,H) as t:
    pg,ol=t.pg,t.ol
    t.kur();pg.evaluate("()=>{S.kisiler=S.kisiler||[];window.__S0=JSON.stringify(S);}")
    def sor(ad,js):
        pg.evaluate("()=>{S=JSON.parse(window.__S0);render();}")
        try:r=pg.evaluate("()=>{const Y=y=>S.gun-y*365-5;"+js+"}")
        except Exception as e:r=str(e)[:200]
        ol(ad,r is True,r)
    KV="const g={id:'kv1',tur:'kervan',veren:'T',sehir:'bursa',hedef:'edirne',sayi:6,odul:90,itibar:5,bas:S.gun,son:S.gun+40};S.gorevler=[g];S.kvSavas='kv1';S.enc=null;S.savas=null;S.duello={tip:'reis',ad:'R',sayi:6,can:0,canMax:100,kayit:[]};"
    sor('reise yenilince kervan görevi düşer',KV+"duelloBitir(false);render();duelloKapat();render();return S.gorevler.length===0||S.gorevler;")
    sor('reisi yenince görev sürer',KV+"duelloBitir(true);render();duelloKapat();render();return S.gorevler.length===1||S.gorevler;")
    sor('ilişki eksiye düşer, -100 altına inmez',"const c='edirne';S.sehir=c;S.lordIliski[c]=3;__uf84&&0;const L=S.lordIliski;S.hizmet={tur:'parali',lord:c,bas:0};hizmetBirak();const a=L[c];L[c]=-98;S.hizmet={tur:'parali',lord:c,bas:0};hizmetBirak();return a===-2&&L[c]===-100||[a,L[c]];")
    sor('eksi ilişkide asker havuzu bozulmaz',"S.lordIliski[S.sehir]=-100;S.havuz={};const n=havuz(S.sehir);return Object.values(n).every(x=>x>=0)||n;")
    SOY="S.yoldas=[];S.kardes=undefined;S.cocuklar=[{ad:'Ali',cins:'e',dogum:Y(20)},{ad:'Zehra',cins:'k',dogum:Y(17)},{ad:'Can',cins:'e',dogum:Y(5)}];S.yoldas=[{ad:'Zehra',cins:'k',cocuk:true,uzm:'dovus',lvl:1,xp:0}];S.olum={yas:60,gun:S.gun};"
    sor('miras geçince kardeşler çocuk değil',SOY+"varisSec(0);return S.ad==='Ali'&&S.cocuklar.length===0&&S.kardes.map(x=>x.ad).join()==='Zehra,Can'&&S.yoldas[0].kardes===1&&!S.yoldas[0].cocuk&&/Kardeşlerin:.*Zehra/.test(aileHTML())&&!/Çocukların:/.test(aileHTML())||[S.ad,S.cocuklar.length,aileHTML()];")
    sor('çocuk yoksa kardeş mirasçı olur',SOY+"varisSec(0);S.olum={yas:60,gun:S.gun};const V=varisler();const h=olumHTML();const m=varisSec(V.findIndex(x=>x.ad==='Zehra'));return V.length===1&&/Kardeşin, 17/.test(h)&&S.ad==='Zehra'&&S.cins==='kadin'&&/Kardeşinin/.test(m)&&S.kardes.map(x=>x.ad).join()==='Can'&&!S.yoldas.some(y=>y.ad==='Zehra')||[V,S.ad,m,S.kardes];")
    sor('çocuk varken kardeş araya girmez',SOY+"varisSec(0);S.cocuklar=[{ad:'Oğuz',cins:'e',dogum:Y(3)}];S.olum={yas:60,gun:S.gun};const V=varisler();return V.length===1&&V[0].ad==='Oğuz'||V;")
    sor('eski kayıtta kardeşler ayrılır, kendi çocuğu kalır',"S.yoldas=[];delete S.kardes;S.yasBaz=20;S.gun=9000;S.yasGun=S.gun-800;S.cocuklar=[{ad:'Can',cins:'e',dogum:S.yasGun-900},{ad:'Oğuz',cins:'e',dogum:S.yasGun+400}];gunIsle();return S.cocuklar.map(x=>x.ad).join()==='Oğuz'&&S.kardes.map(x=>x.ad).join()==='Can'||[S.cocuklar,S.kardes];")
    sor('miras geçmemiş kayda dokunulmaz',"delete S.kardes;delete S.yasBaz;S.cocuklar=[{ad:'Can',cins:'e',dogum:Y(4)}];gunIsle();return S.cocuklar.length===1&&!S.kardes;")
    t.kur();pg.wait_for_timeout(300);pg.evaluate("()=>{const Y=y=>S.gun-y*365-5;S.son=null;S.kardes=[{ad:'Zehra',cins:'k',dogum:Y(17)}];S.cocuklar=[];S.es=null;S.kira={c:S.sehir,bit:99999};S.ev2={c:S.sehir,sv:0,oda:2,harem:false};document.querySelectorAll('#sonkart').forEach(e=>e.remove());UI.sekme='harem';UI.haremSek=null;S.panel=null;S.mod='sehir';render();}");pg.wait_for_timeout(400)
    b=pg.locator('#sonkart button').first
    if b.count():b.click()
    pg.wait_for_timeout(2500);t.sh('aile')
    ol('aile ekranında kardeş yazar',pg.evaluate("/Kardeşlerin:.*Zehra/.test(document.getElementById('app').innerText)") and not t.sig(),t.sig())
