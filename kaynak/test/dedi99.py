#!/usr/bin/env python3
"""Dedikodu, mektupta başından geçeni anlatma, ortaya çıkan yalan (oyun_99_dedi). Kullanım: dedi99.py [en boy]. Resimler /tmp/dd99"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
AC="""(o)=>{if(__fl54.acik())__fl54.kapat();S.cins=o.cins||'erkek';const c0=S.cins==='kadin'?'e':'k';S.kisiler=[];S.yz54=null;S.ak99=null;S.ht78=null;S.dd99=null;S.gd71=null;S.sb63=null;kisilerKur();const k=S.kisiler.find(x=>x.tur==='han'&&x.cins===c0);if(o.miz)k.miz=o.miz;Object.assign(S,{es:null,ask9:null,evl:null,cocuklar:[],sehir:k.sehir,mod:'sehir',panel:null,aktif:null,poz218:null,itibar:900,para:5000,can:100,ev2:null});k.tanis=true;k.gonul=o.g||60;k.konus=5;k.son=S.gun-3;S.lordIliski={};window.__kk=k.id;window.__w=()=>__fl54.kim('k:'+__kk);if(o.uz){S.sehir=Object.keys(CITIES).filter(c=>c!==k.sehir).sort((a,b)=>gunSayisi(b,k.sehir)-gunSayisi(a,k.sehir))[0];}S.ev2={c:S.sehir,sv:0,oda:4,kira:true,gecik:0};__dd99.D();}"""
TMZ="['hikayeKart','tanis','ruya','parsomen','aw','sohbet','enc','esirSecim','esir207','son','olay161','konusma','olum','kr226','dv67','savas','duello','mola','yerOlay','kov218','hanciKonus'].forEach(k=>{S[k]=null;});"
with basla('/tmp/dd99',W,H) as T:
    pg,ol,sh=T.pg,T.ol,T.sh;ev=pg.evaluate;pg.add_style_tag(content='#sr210,#bl208,#hd96{display:none!important}')
    def ac(**o):ev("()=>{if(__fl54.acik())__fl54.kapat();S.cins='erkek';S.kisiler=[];kisilerKur();}");T.kur();ev(AC,o);ev("()=>{for(const a in S.dt99||{})S.dt99[a].key='yok';}");pg.wait_for_timeout(150)
    tik=lambda s:(pg.locator(s).first.click(),pg.wait_for_timeout(300))
    bas=lambda i:(pg.locator(i+' header').click(position={'x':200,'y':10}),pg.wait_for_timeout(250))
    # metinler
    r=ev("""()=>{const k=[],K=Object.keys(CITIES)[0],v={d:'Kara Hasan çetesi',n:30,m:90,a:'Meryem',s:K};const B=(t,x)=>{const y=__dd99.yazi(x,{t,c:K,g:S.gun-20,v,id:1},K);if(/[{}]|undefined|NaN/.test(y)||/^[a-zçğıöşü]/.test(y))k.push(y);return y;};let n=0;for(const t in __dd99.T)for(const r in __dd99.T[t])__dd99.T[t][r].forEach(x=>{n++;if(Array.isArray(x)){B(t,x[0]);B(t,x[2]);if(isNaN(x[1]))k.push(x);}else B(t,x);});for(const t in __dd99.ANL){const A=__dd99.ANL[t];B(t,A.ad);A.d.forEach(x=>{n++;B(t,x);});for(const h of 'by')A[h].forEach(x=>{n+=2;if(x.length!==2)k.push(x);B(t,x[0]);B(t,x[1]);});}return [n,k];}""");ol('metinlerde boş alan yok',not r[1],r[1][:4]);print('   metin sayısı',r[0])
    r=ev("""()=>{const k=[];const S0=FL_ERK.sert;for(const t in __dd99.T)for(const r of ['k','kc'])(__dd99.T[t][r]||[]).forEach(x=>{const y=Array.isArray(x)?x[2]:x;if(t!=='duel'&&S0.test(y))k.push([t,y]);});for(const t in __dd99.ANL)for(const h of 'by')__dd99.ANL[t][h].forEach(x=>{if(S0.test(x[1]))k.push([t,x[1]]);});return k;}""");ol('erkek adayın ağzına da uyuyor',not r,r)
    # 1) birden çok olay akılda, yayılma uzaklığa göre
    ac();r=ev("""()=>{savasBaslat({ad:'Kara Hasan çetesi',sayi:60});S.savas.biz=80;S.savas.ilk=60;savasBitir('zafer');"""+TMZ+"""savasBaslat({ad:'Deli Yusuf çetesi',sayi:90});S.savas.biz=30;S.savas.ilk=90;savasBitir('yenilgi');"""+TMZ+"""savasBaslat({ad:'Yol kesenler',sayi:10});S.savas.biz=30;S.savas.ilk=10;savasBitir('zafer');"""+TMZ+"""return S.dd99.o.map(o=>[o.t,o.c,o.v]);}""");ol('üç olay birden akılda',[x[0] for x in r]==['zafer','yenil','haydut'],r)
    r=ev("""()=>{const o=S.dd99.o[0],c=o.c,L=Object.keys(CITIES).sort((a,b)=>gunSayisi(a,c)-gunSayisi(b,c));return [c].concat(L.filter(x=>x!==c)).map(x=>[x,gunSayisi(x,c),__dd99.varis(o,x)-S.gun,__dd99.sis(o,60,x)]);}""");ol('yakına erken, uzağa geç varır',r[0][2]<=1 and all(a[2]<=b[2] for a,b in zip(r,r[1:])) and r[-1][2]>=10,[r[0],r[-1]]);ol('uzakta sayı büyür',r[0][3]==60 and r[-1][3]>60,[r[0],r[-1]])
    r=ev("""()=>{const c=S.dd99.o[0].c,u=Object.keys(CITIES).sort((a,b)=>gunSayisi(b,c)-gunSayisi(a,c))[0];S.gun+=2;const a=!!__dd99.siradaki('l:'+u,u),b=!!__dd99.siradaki('l:'+c,c);S.gun+=60;return [a,b,!!__dd99.siradaki('l:'+u,u)];}""");ol('uzaktaki lord önce bilmez, sonra bilir',r==[False,True,True],r)
    r=ev("()=>{for(let i=0;i<14;i++)__dd99.olay('zafer',{d:'x'+i,n:9,m:30});return S.dd99.o.length;}");ol('defter sınırlı',r<=10,r)
    # 2) lord
    ac();ev("()=>{const c=Object.keys(CITY_EK).find(x=>sahipOf(x)!=='oyuncu'&&!(__t152.rulerOf(x)));S.sehir=c;S.lordIliski[c]=30;S.kabulIzin={[c]:S.gun};window.__c=c;__dd99.olay('zafer',{c,d:'Kara Hasan çetesi',n:80,m:60});__dd99.olay('yenil',{c,d:'Deli Yusuf çetesi',n:30,m:90});S.gun+=2;S.kabulIzin={[c]:S.gun};S.panel='lord';render();__sl79.ac();}");pg.wait_for_timeout(400);sh('lord');o=pg.locator('#sl79 footer button[data-w="duyum"]');ol('lord duyduğunu söylüyor, üç karşılık',o.count()==3,pg.locator('#sl79').inner_text()[:300]);s=T.sig('#sl79 footer button');ol('sığıyor',not s,s);i0=ev('S.lordIliski[__c]');o.first.click();pg.wait_for_timeout(300);sh('lord2');r=ev('S.lordIliski[__c]');ol('ilişki değişti',r!=i0,[i0,r]);ol('ardından konular geliyor',pg.locator('#sl79 footer button').count()>3)
    ev("()=>{__sl79.kapat();S.gun+=5;S.kabulIzin={[__c]:S.gun};__sl79.ac();}");pg.wait_for_timeout(300);ol('ikinci gelişte öteki olay',pg.locator('#sl79 footer button[data-w="duyum"]').count()==3);sh('lord3');ev('__sl79.kapat()')
    r=ev("()=>[S.itibar,Object.keys(S.dd99.o.find(o=>o.t==='zafer').s).length]");ol('nam aynı, işaretlendi',r[0]==900,r)
    # 3) hancı ve tüccar
    ac();ev("()=>{const c=S.sehir;__dd99.olay('zafer',{c,d:'Kara Hasan çetesi',n:80,m:60});S.gun+=2;hanciAc();S.panel='han';render();}");pg.wait_for_timeout(400);sh('hanci');r=ev("S.hanciKonus.satir.map(x=>x.m)");ol('hancı söz arasında söylüyor',len(r)==2,r)
    r=ev("()=>{S.hanciKonus=null;S.panel='tuccar';const a=dedikoduUret(),b=dedikoduUret();S.panel=null;return [a,b];}");ol('çarşıdaki tüccar da biliyor, bir kez söylüyor','“' in r[0] and r[1].count('“')<=r[0].count('“'),r)
    r=ev("()=>{const c=S.sehir;S.dd99.o[0].s={};S.dd99.sn={};__sb63.ac('tuccar',c,1);return S.sb63.k['t:'+c].log.map(x=>x.m);}");pg.wait_for_timeout(300);ol('uzun sohbette de geçiyor',any('dağıl' in x or 'yolunu' in x for x in r),r);bas('#sb63');sh('tuccar');ev("__sb63.kapat()")
    # 4) sevgili yüz yüze
    ac(g=60);ev("()=>{const w=__w();__dd99.olay('yenil',{c:w.c,d:'Deli Yusuf çetesi',n:30,m:90});S.gun+=2;__fl54.kisiAc(w,'y');}");pg.wait_for_timeout(300);bas('#fl54');sh('yuzyuze');r=ev("__fl54.T('k:'+__kk).sahne.ar");ol('yüz yüze haberi soruyor',r=='ht|ddk',r);o=pg.locator('#fl54 footer .op');ol('üç karşılık',o.count()==3,o.count());s=T.sig('#fl54 footer button');ol('sığıyor',not s,s);o.first.click();pg.wait_for_timeout(300);ol('sohbet sürüyor',ev("!!__fl54.T('k:'+__kk).sahne&&!S.dd99.yz['k:'+__kk]"));ev("__fl54.kapat()")
    ac(g=20);r=ev("()=>{const w=__w();__dd99.olay('yenil',{c:w.c,d:'x',n:3,m:9});S.gun+=2;return __ht78.basBolum(w);}");ol('yeni tanışılan sormaz',r is None,r)
    # 5) mektupta anlat: üç yol
    def anlat(h,**o):
        ac(uz=1,g=60,**o);ev("()=>{__dd99.olay('zafer',{c:S.sehir,d:'Kara Hasan çetesi',n:80,m:60});__dd99.olay('haydut',{c:S.sehir,d:'Yol kesenler',n:30,m:9},1);__fl54.kisiAc(__w(),'m');}");pg.wait_for_timeout(300)
        if h=='d':
            sh('mektup');s=T.sig('#fl54 footer button');ol('yazı düğmeleri sığıyor',not s,s)
        tik('#fl54 [data-f="anl"]')
        if h=='d':sh('hangisi');ol('iki olay listede',pg.locator('#fl54 [data-f="ans"]').count()==2)
        tik('#fl54 [data-f="ans"]')
        if h=='d':sh('nasil')
        tik(f'#fl54 [data-f="anh"][data-h="{h}"]');sh('taslak_'+h);t=pg.locator('#fl54').inner_text();ol('haberin ne zaman varacağı yazıyor','kendiliğinden varır' in t,t[-400:]);s=T.sig('#fl54 footer button');ol('taslak sığıyor',not s,s);p=ev('S.para');tik('#fl54 [data-f="muhur"]');r=ev("[S.para,S.yz54.kuy[0],S.dd99.y]");ol('mektup yola çıktı',r[0]<p and r[1]['tepki'] and len(r[2])==1 and r[2][0]['h']==h,r);ev("__fl54.kapat()")
        return r
    for h in 'dby':
        r=anlat(h);g0=ev("__w().k.gonul")
        r=ev("()=>{const w=__w(),v0=S.gun,o=S.dd99.o[0];const a=__dd99.yuzune(w);S.gun=__dd99.varis(o,w.c)+1;const g=w.k.gonul,b=__dd99.yuzune(w);return [a,b,w.k.gonul-g,__dd99.yuzune(w)];}");ol(f'{h}: haber varınca '+('sevinir' if h=='d' else 'yüzüne vurur'),r[0] is None and r[1] and (r[2]==3 if h=='d' else r[2]<0) and r[3] is None and '{' not in r[1]['m'],r)
    # yalan yüz yüze ve ekranda
    anlat('y');ev("()=>{const w=__w();S.gun=__dd99.varis(S.dd99.o[0],w.c)+1;S.yz54.kuy=[];__fl54.T(w.key).yolda=0;S.sehir=w.c;S.ev2=null;__fl54.kisiAc(w,'y');}");pg.wait_for_timeout(300);bas('#fl54');sh('yalan');r=ev("__fl54.T('k:'+__kk).sahne.ar");ol('yalan yüz yüze çıkıyor',r=='ht|yln',r);ol('itiraf seçeneği var',pg.get_by_text('Haklısın. Yalan yazdım.').count()==1);ev("__fl54.kapat()")
    # yalan mektupla
    anlat('b');ev("()=>{const w=__w(),q=S.yz54.kuy[0];S.gun=Math.max(q.g,__dd99.varis(S.dd99.o[0],w.c)+1);"+TMZ+"S.yz54.hemen=1;__fl54.ulak();}");pg.wait_for_timeout(300);tik('#fl54 [data-f="oku"]');sh('yalan_mektup');r=ev("()=>{const L=__fl54.T('k:'+__kk).mkt;return L[L.length-1];}");ol('mektubunda yüzüne vuruyor',r.get('d2',0)<0 and any('yazmıştın' in x for x in r['p']),r);ev("__fl54.kapat()")
    # haber önce varacaksa hemen anlaşılır
    ac(g=60);r=ev("()=>{const w=__w();__dd99.olay('zafer',{c:w.c,d:'Kara Hasan çetesi',n:80,m:60});S.gun+=3;const g=w.k.gonul,m=__dd99.haber(w,S.dd99.o[0].id,2),z=__dd99.yazildi(w,S.dd99.o[0].id,'y',2);return [m,z,w.k.gonul-g,S.dd99.y.length];}");ol('bilinen haberde yalan işlemez','önce varır' in r[0] and r[1]['p']<0 and r[2]==0 and r[3]==0,r)
    # aynı söz aynı kişiye iki kez yazılmaz
    r=ev("()=>{const w=__w(),G=[];for(let i=0;i<8;i++){const o=__dd99.olay('yenil',{c:S.sehir,d:'x',n:8,m:9});const m=__dd99.metin(w,o.id,'d');if(!m)break;G.push(m);__dd99.yazildi(w,o.id,'d',99);}return G;}");ol('aynı söz iki kez yazılmaz',len(r)==len(set(r))==3,r)
    # gelen mektuba cevap olarak
    ac(uz=1,g=60);ev("()=>{const w=__w(),t=__fl54.T(w.key);__dd99.olay('sehir',{c:S.sehir,s:S.sehir},1);t.mek={gen:1,yer:'ev',g:S.gun};t.mkt.push({b:0,g:S.gun,c:w.c,p:['Selam.'],im:w.ad});__fl54.kisiAc(w,'m');}");pg.wait_for_timeout(300);tik('#fl54 [data-f="yazb"]');sh('cevap');s=T.sig('#fl54 footer button');ol('cevap düğmeleri sığıyor',not s,s);tik('#fl54 [data-f="anl"]');tik('#fl54 [data-f="ans"]');tik('#fl54 [data-f="anh"][data-h="d"]');tik('#fl54 [data-f="muhur"]');r=ev("[!!__fl54.T('k:'+__kk).mek,S.yz54.kuy.length]");ol('cevap olarak da gidiyor',r==[False,1],r);ev("__fl54.kapat()")
    # kadın oyuncu
    ac(cins='kadin',g=60);ev("()=>{const w=__w();__dd99.olay('fetih',{c:w.c,s:w.c});S.gun+=2;__fl54.kisiAc(w,'y');}");pg.wait_for_timeout(300);bas('#fl54');sh('kadin');ol('kadın oyuncuda da soruyor',ev("__fl54.T('k:'+__kk).sahne.ar")=='ht|ddk');ev("__fl54.kapat()")
    # evlilik, kaçırma, düello, kervan, gezilen şehir kaydı
    ac(g=85);r=ev("()=>{render();__ak99.evlen(__w());S.dugun=null;render();return S.dd99.o.map(o=>[o.t,o.v.a]);}");ol('kaçırma haber oluyor',r and r[0][0]=='kacir',r)
    r=ev("()=>{S.dd99=null;"+TMZ+"S.duello={tip:'talip99',ad:'Selim',ak99:'k:'+__kk};duelloBitir(true);S.duello=null;S.dd99.sc='x';gunIsle();return S.dd99.o.map(o=>o.t);}");ol('düello ve gezilen şehir yazılıyor','duel' in r and 'sehir' in r,r)
    # kayıt ve mirasçı: kapat aç
    r=ev("()=>{const a=JSON.stringify(S.dd99);const b=JSON.parse(JSON.stringify(S));return JSON.stringify(b.dd99)===a&&a.length;}");ol('kayda yazılıyor',r and r<9000,r)
