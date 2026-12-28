#!/usr/bin/env python3
"""Şehir şehir aranma (oyun_99_aranma). Kullanım: aranma99.py [en boy]. Resimler /tmp/ar99"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
with basla('/tmp/ar99',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur();W8=pg.wait_for_timeout;js=lambda k:pg.evaluate("()=>{const A=__ar99,Y=()=>S.yeralti;"+k+"}")
    R="S.yeralti={heat:%s,saygi:0,bilgi:{},lider:{},cete:{}};S.poz218=null;S.sehir='istanbul';render();"
    g=js(R%70+"const a=Y().heat;S.sehir='bursa';const b=Y().heat;Y().heat+=9;S.sehir='istanbul';return [a,b,A.oku('bursa'),Y().heat]");ol('eski kayıttaki sayı bulunduğun şehre yazılır, öteki şehir temiz',g==[70,0,9,70],g)
    g=js(R%60+"const k=JSON.parse(JSON.stringify(S));const y=A.bag(k.yeralti,k);return [JSON.stringify(k.yeralti.sehIsi),y.heat]");ol('kayda yazılıp geri okunur',g==['{"istanbul":60}',60],g)
    g=js(R%60+"S.sehir='bursa';for(let i=0;i<5;i++)gunIsle();S.sehir='bursa';return [A.oku('istanbul')]");ol('uzaktaki şehir günde 3 unutur',44.9<g[0]<45.1,g)
    g=js(R%60+"for(let i=0;i<5;i++)gunIsle();return A.oku('istanbul')");ol('içinde beklersen günde 0,8',55.9<g<56.1,g)
    g=js(R%60+"S.sehir='bursa';for(let i=0;i<21;i++)gunIsle();return [A.oku('istanbul'),Object.keys(Y().sehIsi).length]");ol('60 aranma 20 günde biter',g[0]==0,g)
    g=js(R%60+"Y().lider.istanbul=true;S.sehir='bursa';const a=A.oku('istanbul');for(let i=0;i<2;i++)gunIsle();return a-A.oku('istanbul')");ol('çetenin şehri yavaş unutur',-3<g<1.61,g)
    g=js(R%0+"const m=A.yay('konvoy',18),s=sahipOf('istanbul');const L=Object.keys(CITIES).filter(c=>A.oku(c)>0);return [m,L.length>1&&L.every(c=>sahipOf(c)===s&&A.oku(c)===9),A.oku('istanbul'),A.oku('venedik'),A.yay('kese',5)]");ol('büyük işin ünü krallıkta kalır',g[1] and g[2]==0 and g[3]==0 and g[4]=='',g);print('  ',g[0])
    g=js(R%0+"A.uyari();Y().heat=39;const a=A.uyari();Y().heat=42;const b=A.uyari(),c=A.uyari();Y().heat=61;const d=A.uyari();Y().heat=20;A.uyari();Y().heat=41;return [a,b,c,d,A.uyari()]");ol('eşikte bir kez söyler',g[0]==''and 'tanıdı' in g[1] and g[2]=='' and 'arıyor' in g[3] and 'tanıdı' in g[4],g);print('  ',g[1])
    g=js(R%70+"const a=__y155.hanKapali('istanbul');S.sehir='bursa';const b=__y155.hanKapali('bursa');return [a&&a.ned,b]");ol('hancı yalnız arandığın şehirde kapatır',g==['ara',None],g)
    g=js(R%10+"S.sehir='bursa';render();const b=S.beceri.gizlilik||0;S.sehir='istanbul';A.ekle('istanbul',50);for(let i=0;i<2;i++)render();return (S.beceri.gizlilik||0)-b");ol('şehir değiştirmek beceri kazandırmaz',g==0,g)
    # yolda çıktığın şehir de unutur
    g=js(R%60+"S.aktif={tur:'yol',from:'istanbul',to:'bursa',p:0,gun:9};S.savas=null;const a=Y().heat;gunIsle();const b=Y().heat;S.aktif=null;return a-b");ol('yoldayken çıktığın şehir de günde 3 unutur',2.9<g<3.1,g)
    # ekranlar
    T.yukle();T.kur();js("S.vs98=null;document.querySelectorAll('#pn99,#bl79').forEach(e=>e.remove());"+R%46+"A.ekle('izmir',22);A.ekle('edirne',31);__gz52.hub?__gz52.hub():0;return 1");W8(700);T.sh('isler')
    x=pg.evaluate("(()=>{const e=document.querySelector('.gz-sk'),k=document.querySelector('#gz52');return [e&&e.innerText,k&&k.scrollHeight<=innerHeight+1,[...document.querySelectorAll('#gz52 button')].every(b=>b.getBoundingClientRect().bottom<=innerHeight+1)]})()");ol('Gizli işler ekranında şehir ve sakin yer yazar, sığar',bool(x[0]) and x[1] and x[2],x);print('  ',x[0])
    T.yukle();T.kur();js("Object.assign(S,{mulk:{},sahip:{},sehir:'bursa',mod:'sehir',panel:null,vs98:null,hikayeKart:null});S.yeralti={heat:46,saygi:80,lider:{bursa:true},cete:{bursa:{lider:'Ali',n:20,il:0,son:-9}},bilgi:{},kacak:{}};A.bag(S.yeralti);A.ekle('edirne',31);A.uyari();UI.sekme='krallik';UI.br99='aranma';render();");W8(900);T.sh('baron')
    x=pg.evaluate("document.querySelector('#app').innerText");ol('Yeraltı › Aranma öteki şehirleri yazar','Öteki şehirler' in x and 'Edirne 31' in x,x[:300])
