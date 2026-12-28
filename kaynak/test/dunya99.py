#!/usr/bin/env python3
"""Dünya aranması (oyun_99_aranma dun99). Kullanım: dunya99.py [en boy]. Resimler /tmp/dn99"""
import sys,os
D0=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D0)
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
AV=open(os.path.join(D0,'av97.py'),encoding='utf8').read();SIF=AV.split('SIF="""')[1].split('"""')[0]
with basla('/tmp/dn99',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur();W8=pg.wait_for_timeout;js=lambda k:pg.evaluate("()=>{const A=__ar99,Y=()=>S.yeralti;"+k+"}")
    K="Object.assign(S,{aktif:null,poz218:null,vs98:null,avk97:null,sahip:{},mulk:{},ceteler:[],sehir:'istanbul',para:9000});S.yeralti={heat:0,saygi:0,bilgi:{},lider:{},cete:{}};A.bag(S.yeralti);"
    DN=K+"A.W().s={istanbul:1,bursa:1,edirne:1};A.W().son='istanbul';A.W().v=%s;"
    g=js(K+"const o=[];for(const c of ['istanbul','bursa','edirne','izmir']){S.sehir=c;Y().heat+=10;o.push(A.dunya())}return o");ol('üç şehirden sonra başlar, beşte biri kadar dolar',g==[0,0,0,2],g)
    g=js(K+"Y().heat=10;S.sehir='bursa';Y().heat=10;S.sehir='edirne';Y().heat=10;const a=A.uyari();return [a,A.uyari()]");ol('başladığı bir kez söylenir','Dünya aranması başladı' in g[0] and 'Dünya' not in g[1],g)
    g=js(DN%20+"A.yay('saray',30);A.cete('bursa',20);A.ekle('izmir',10,1);return A.dunya()");ol('yayılan haber ve çete izi dünyayı beslemez',g==20,g)
    g=js(DN%20+"for(let i=0;i<10;i++)gunIsle();return A.dunya()");ol('5 günde 1 söner',17.9<g<18.1,g)
    g=js(DN%29+"S.sehir='bursa';render();const a=A.oku('bursa');A.W().v=31;S.sehir='edirne';render();const b=A.oku('edirne');A.W().v=92;S.sehir='izmir';render();const c=A.oku('izmir');render();S.sahip.ankara='oyuncu';S.sehir='ankara';render();return [a,b,c,A.oku('ankara'),A.dunya()]");ol('ün önden gider: 15, 30; kendi şehrinde yok; dünyayı beslemez',g==[0,15,30,0,92],g)
    g=js(DN%89+"const a=A.kat();A.W().v=90;return [a,A.kat()]");ol('90 kazancı artırır',g==[1,1.2],g)
    g=js(DN%20+"const o=[];for(const v of [35,62,91]){A.W().v=v;o.push(A.uyari())}A.W().v=40;A.uyari();A.W().v=61;o.push(A.uyari());return o");ol('eşikler söylenir',all(g) and g[1]==g[3],g)
    g=js(DN%60+"const b=A.silB(),r=A.sil(),e=A.silE();return [b,r,Math.round(A.dunya()),e,A.sil(),S.para]");ol('defterden sildirme',g==[3000,[25,3000],35,'30 gün sonra yine',None,6000],g)
    g=js(DN%50+"const g0={id:'q',tur:'haydut',sehir:'bursa',sayi:12,odul:10,itibar:0,ad:'x'};S.gorevler=[g0];try{gorevBitir(g0,'x')}catch(e){return ''+e}return A.dunya()");ol('lordun işi −4',g==46,g)
    g=js(DN%62+"A.avci();const a=S.avk97&&S.avk97.od;A.W().v=50;A.avci();const b=S.avk97;A.W().v=62;A.avciCikti();A.avci();return [a,b,S.avk97]");ol('avcı 60ta gelir, altında vazgeçer, 20 gün ara',g==[1,None,None],g)
    # gerçek yolda avcı
    for v,ordu in ((65,{}),(95,{'azap':20})):
        pg.evaluate(SIF,{'ordu':ordu});g=js("S.yeralti=null;A.W().s={istanbul:1,bursa:1,edirne:1};A.W().v=%d;A.W().son=S.sehir;A.avci();S.hedef='belgrad' in CITIES?'belgrad':'selanik';yolaBasla(true);clearInterval(TICK);const a=S.aktif;if(!a)return null;a.p=.2;a.hkp=9;a.cg={};let n=0;while(S.aktif===a&&n++<3000&&!S.kov218&&!a.kv97){S.enc=null;S.dv67=null;S.mola=null;a.durdu=false;adim();clearInterval(TICK);}const C=S.ceteler.find(c=>c.od);return [a.gun,C&&C.sayi,C&&YER[C.id].ad,(document.querySelector('#bl79')||{}).innerText,A.W().avG-S.gun]"%v)
        ol('avcı uzun yolda çıkıyor (%d)'%v,g and g[2]=='Ödül avcıları' and g[1]>=(14 if v>90 else 8) and 14<g[4]<=20,g);print('  ',g)
        W8(900);T.sh('avci%d'%v)
        g=js("const C=S.ceteler.find(c=>c.od),v=A.dunya();S.kov218={id:C.id,ad:C.ad,sayi:C.sayi,av:'cete'};render();window.__kov218('savas');clearInterval(TICK);const ad=S.savas?S.savas.dusman.ad:S.duello&&S.duello.ad;window.__od=[C.id,v];return [ad,!!S.savas,!!S.duello]");print('  ',g);ol('dövüş açılıyor',g[1] or g[2],g)
        if g[1]:js("savasBitir('zafer');render();")
        else:js("duelloBitir(true);render();")
        W8(1300);g=js("const C=S.ceteler.find(c=>c.id===__od[0]);return [!C||!!C.olu,Math.round((__od[1]-A.dunya())*10)/10]");ol('yenilen avcı dünya aranmasını düşürür',g==[True,10],g)
    # ekranlar
    T.yukle();T.kur();js(DN%64+"Y().heat=46;A.uyari();document.querySelectorAll('#pn99,#bl79').forEach(e=>e.remove());__gz52.hub();");W8(900);T.sh('isler')
    x=pg.evaluate("[document.querySelector('.gz-dn:not(.gz-tn)')&&document.querySelector('.gz-dn:not(.gz-tn)').innerText.replace(/\\s+/g,' '),[...document.querySelectorAll('#gz52 button')].every(b=>b.getBoundingClientRect().bottom<=innerHeight+1)]");ol('Gizli işlerde dünya çubuğu, sığar',bool(x[0]) and '73' in x[0] and x[1],x)
    T.yukle();T.kur();js(DN%64+"S.sehir='bursa';A.W().son='bursa';S.hikayeKart=null;Y().heat=46;A.uyari();S.yeralti.lider={bursa:true};S.yeralti.cete={bursa:{lider:'Ali',n:20,il:0,son:-9}};S.mod='sehir';S.panel=null;UI.sekme='krallik';UI.br99='aranma';render();");W8(900);T.sh('baron');x=pg.evaluate("document.querySelector('#app').innerText");ol('Yeraltı › Aranma dünyayı yazar','Dünya' in x,x[:200])
    js("A.W().v=64;UI.br99='';UI.sekme='harita';S.sehir='istanbul';A.W().son='istanbul';S.itibar=6000;S.lordIliski={istanbul:30};S.hikayeKart=null;S.panel='lord';S.mod='sehir';render();");W8(500);js("__sl79.ac('istanbul');");W8(900)
    pg.evaluate("()=>{const b=[...__sl79.el.querySelectorAll('button')].find(e=>/Okumadım/.test(e.textContent));if(b)b.click();}");W8(900)
    for _ in range(6):
        if pg.evaluate("[...__sl79.el.querySelectorAll('button')].some(e=>/ricam var/.test(e.textContent))"):break
        pg.evaluate("()=>{const b=[...__sl79.el.querySelectorAll('button')].filter(e=>e.offsetWidth&&!e.disabled&&!/‹/.test(e.textContent))[0];if(b)b.click();}");W8(800)
    x=pg.evaluate("()=>{const b=[...__sl79.el.querySelectorAll('button')].find(e=>/ricam var/.test(e.textContent));if(!b)return __sl79.el.innerText;b.click();return 1}");W8(900);T.sh('rica');print('  ',x)
    x=pg.evaluate("()=>{const b=[...__sl79.el.querySelectorAll('button')].find(e=>/defterden sildirin/.test(e.textContent));if(!b)return null;const r=[b.innerText,b.getBoundingClientRect().bottom<=innerHeight+1];b.click();return r.concat(Math.round(__ar99.dunya()))}");W8(1200);T.sh('sildi');ol('lord defterden siler',x and x[1] and x[2]==39,x);print('  ',x)
