#!/usr/bin/env python3
"""Gizli işler her şehirde baştan (oyun_56 TNR/tanin). Kullanım: gizli_sehir.py [en boy]. Resimler /tmp/gzs"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
with basla('/tmp/gzs',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur();W8=pg.wait_for_timeout
    js=lambda k:pg.evaluate("()=>{const ac=()=>{__gz52.hub();return [...document.querySelectorAll('#gz52 [data-g=is]')].map(e=>e.dataset.k).join()};const yaz=k=>document.querySelector('#gz52 [data-k='+k+'] small').textContent;"+k+"}")
    K="Object.assign(S,{aktif:null,poz218:null,vs98:null,para:5000,enerji:100,can:100,sehir:'istanbul',nl185:null});S.yeralti={heat:0,saygi:0,bilgi:{},lider:{},cete:{}};S.sr187={sp:%d,adam:[],aday:[],r:0,hafta:S.gun};S.gz52=%s;"
    g=js(K%(150,"{lv:{kese:3}}")+"const a=ac();S.sehir='bursa';const b=ac(),k=[yaz('konak'),yaz('baskin'),yaz('saray')];S.sehir='istanbul';return [a,b,k,ac(),S.gz52.lv.kese]")
    hep='kese,yuzuk,konak,kayik,ferman,baskin';ol('eski kayıt: bulunduğun şehir seni tanır, yeni şehirde baştan',g==[hep,'kese,yuzuk',['2 iş sonra','4 iş sonra','Sultan olunca'],hep,3],g)
    g=js("S.sehir='bursa';const o=[];for(const n of [1,2,3,4]){S.gz52.sh.bursa=n;o.push(ac())}return o");ol('iş yaptıkça açılır',g==['kese,yuzuk','kese,yuzuk,konak,kayik','kese,yuzuk,konak,kayik',hep],g)
    g=js(K%(330,"{lv:{kese:3},sh:{}}")+"S.sehir='bursa';const o=[ac(),yaz('konvoy'),document.querySelector('.gz-tn').innerText.replace(/\\s+/g,' ')];for(const n of [1,2]){S.gz52.sh.bursa=n;o.push(ac())}o.push(document.querySelector('.gz-tn b').textContent);return o");ol('Sokak Ağası da baştan başlar, iki iş yeter',g==['kese,yuzuk','2 iş sonra','Tanınırlık 0/2','kese,yuzuk,konak,kayik',hep+',konvoy','2/2'],g)
    g=js(K%(0,"{lv:{},sh:{}}")+"S.sehir='bursa';S.yeralti.lider.bursa=true;return ac()");ol('çetesi olduğu şehirde baştan başlamaz','baskin' in g,g)
    g=js(K%(0,"{lv:{}}")+"return ac()");ol('yeni oyuncu eskisi gibi başlar',g=='kese,yuzuk',g)
    # tekrar düşüşü şehre özel, büyük bekleme ortak
    g=js(K%(700,"{lv:{kese:3,konvoy:1},sh:{bursa:2},bk:{}}")+"for(let i=0;i<5;i++)S.gz52.hf=(S.gz52.hf||[]).concat([[S.gun,'kese','istanbul']]);S.gz52.bk.konvoy=S.gun+5;const w=()=>{__gz52.hazirlik('kese');return /bu işi çok yaptın/.test(document.querySelector('#gz52').innerText)};const a=w();S.sehir='bursa';const b=w();__gz52.hub();return [a,b,yaz('konvoy')]");ol('tekrar düşüşü şehirde kalır, konvoy beklemesi her yerde',g[0] and not g[1] and '5 gün' in g[2],g)
    # gerçek iş: kese kapma bitince sayılır, ikincide yeni iş açılır
    js(K%(30,"{lv:{kese:2},sh:{bursa:1}}")+"S.sehir='bursa';__gz52.hazirlik('kese');");W8(200);pg.evaluate("document.querySelector('#gz52 [data-g=basla]').click()");W8(500)
    pg.evaluate("()=>{const o=__gz52.o();o.para=60;o.oran=1;__gz52.kazandi(o,'İş bitti.');}");pg.wait_for_selector('#gz52 .gz-haz.son',timeout=9000);W8(400);T.sh('sonuc')
    x=pg.evaluate("[S.gz52.sh.bursa,document.querySelector('#gz52 .gz-m').innerText]");ol('biten iş sayılır, açılan yeni iş söylenir',x[0]==2 and 'Bursa sokakları seni tanıdı' in x[1] and 'Kaçak kayığı' in x[1],x);print('  ',x[1])
    js("S.gz52.sh.bursa=1;S.yeralti.heat=46;__ar99.W().s={a:1,b:1,c:1};__ar99.W().v=40;ac();return 1");W8(500);T.sh('bursa');x=pg.evaluate("[...document.querySelectorAll('#gz52 button')].every(b=>b.getBoundingClientRect().bottom<=innerHeight+1)");ol('ekran sığar',x)
