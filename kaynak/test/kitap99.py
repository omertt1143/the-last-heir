#!/usr/bin/env python3
"""Kitaplar: raf, fiyat, okuma, kamp, zorunlu mola, lord, mektup, flört, soygun, kendi kitabı (oyun_99_kitap). Kullanım: kitap99.py [en boy]. Resimler /tmp/kt99"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SIL="for(const k of ['hikayeKart','tanis','ruya','parsomen','aw','sohbet','enc','esirSecim','esir207','son','olay161','konusma','olum','kr226','dv67','savas','duello','mola','yerOlay','kov218','hanciKonus','kitapSon170'])S[k]=null;"
# taşan ya da kesilen yazı
TAS="""()=>{const e=document.getElementById('kt99'),m=e.querySelector('main'),o=[];const R=e.getBoundingClientRect();if(m&&m.scrollHeight>m.clientHeight+1)o.push('main '+m.scrollHeight+'>'+m.clientHeight);e.querySelectorAll('button,p,h4,td').forEach(b=>{const r=b.getBoundingClientRect();if(r.width&&(r.right>R.right+1||r.bottom>R.bottom+1||r.top<-1))o.push(b.textContent.slice(0,30));const f=parseFloat(getComputedStyle(b).fontSize);if(f<13)o.push('küçük '+f+' '+b.textContent.slice(0,20));});return o;}"""
with basla('/tmp/kt99',W,H) as T:
    pg,ol,sh=T.pg,T.ol,T.sh;ev=pg.evaluate;pg.add_style_tag(content='#sr210,#bl208,#hd96,#dv67,#nf193{display:none!important}')
    def kur(c='istanbul',oku=0,ek=''):
        T.kur();ev("([c,n])=>{__kt99.kapat&&__kt99.P()&&__kt99.kapat();"+SIL+"S.kt99=null;S.kitaplar=[];S.okunan=[];S.kitapIl={};S.kitapVer={};S.sehir=c;S.mod='sehir';S.panel=null;S.aktif=null;S.kusatma=null;S.ev2=null;S.para=20000;S.itibar=1000;S.sl79=null;S.dd99=null;S.lordIliski={};S.gorevler=[];S.beceri.hitabet=20;S.beceri.cazibe=0;S.cins='erkek';__kt99.D();S.okunan=__kt99.TUM.slice(0,n);"+ek+"render();}",[c,oku]);pg.wait_for_timeout(150)
    def tas(ad):r=ev(TAS);ol('sığıyor: '+ad,not r,r[:5])
    tik=lambda s:(pg.locator(s).first.click(),pg.wait_for_timeout(250))
    def bitir_():
        while pg.locator('#kt99 [data-k99="sf"]').count():tik('#kt99 [data-k99="sf"]')
        tik('#kt99 [data-k99="bit"]')
    kur()
    r=ev("()=>{const T=__kt99.TUM,o=[];T.forEach(id=>{const K=KITAPLAR[id],O=__kt170.KO[id];if(!K.tur||!K.f||!K.gercek||!K.soru||K.soru.length!==4||!O.oz||O.bol.length<2||O.bol.some(b=>!b[0]||!b[1])||!O.soz||Object.keys(K.b).some(b=>S.beceri[b]==null||!SKAD(b)))o.push(id);});return [T.length,T.filter(id=>/ask|siir/.test(KITAPLAR[id].tur)).length,o,T.filter(id=>K_(id)).length];function K_(id){return KITAPLAR[id].yer;}}");ol('en az 80 kitap, 30 aşk ve şiir, hepsi tam',r[0]>=80 and r[1]>=30 and not r[2],r)
    r=ev("()=>{const o={};let en=99;for(const g of [100,800,3000,8900]){S.gun=g;S.kt99.raf={};Object.keys(CITIES).forEach(c=>{const n=__kt99.raf(c).length;en=Math.min(en,n);if(n<4)o[c]=n;});}return [en,o];}");ol('her şehirde her zaman en az dört kitap',r[0]>=4,r)
    r=ev("()=>{const u=[];__kt99.TUM.filter(id=>KITAPLAR[id].yer).forEach(id=>{const c=KITAPLAR[id].yer;if(!CITIES[c]||!KITAPLAR[id].kul.includes(SEHIR_KULTUR(c)))u.push(id);else if(__kt99.aday(c).includes(id)&&!__kt99.raf(c).includes(id))u.push([id,'rafta yok']);});return u;}");ol('tek şehirlik kitaplar yerinde',not r,r)
    r=ev("()=>{const o=[[],[],[],[]];__kt99.TUM.forEach(id=>o[KITAPLAR[id].sn].push(KITAPLAR[id].f));return o.slice(1).map(a=>[Math.min(...a),Math.max(...a)]).concat([[__kt99.fiyat('petrarca','venedik'),__kt99.satis('petrarca','istanbul'),__kt99.fiyat('petrarca','istanbul')]]);}");ol('fiyat sınıfları ve Venedik kârı',r[0][0]>=400 and r[0][1]<=600 and r[1][0]>=800 and r[1][1]<=1200 and r[2][0]>=2000 and r[3][1]>r[3][0] and r[3][2]>r[3][1],r)
    # sahaf ekranı
    ev("()=>{S.panel='tuccar';UI.tucSek='sahaf';UI.m285=UI.m285||{};render();}");pg.wait_for_timeout(500)
    if pg.get_by_text('Anladım').count():pg.get_by_text('Anladım').first.click();pg.wait_for_timeout(300)
    if not pg.locator('.kt99s').count():
        pg.locator('#app [data-a="tucSek"][data-v="sahaf"], #app [data-a="tucSek"][data-k="sahaf"]').first.click();pg.wait_for_timeout(500)
        if pg.get_by_text('Anladım').count():pg.get_by_text('Anladım').first.click();pg.wait_for_timeout(300)
    sh('sahaf');ol('sahafta raf görünüyor',pg.locator('.kt99s .ksat').count()>=4,pg.locator('.kt99s').count());r=T.sig('.kt99s button');ol('sahaf sığıyor',not r,r)
    tik('.kt99s [data-kt99="fiyat"]');sh('fiyat');tas('fiyat');tik('#kt99 .ge')
    tik('.kt99s [data-kt99="kitap"]');sh('kitap');tas('kitap');p=ev('S.para');tik('#kt99 [data-k99="al"]');r=ev("[S.para,S.kitaplar.length,S.kt99.yan.length,__kt99.raf(S.sehir).includes(S.kitaplar[0])]");ol('satın alındı, raftan indi, yanına girdi',r[0]<p and r[1]==1 and r[2]==1 and not r[3],r);sh('aldin');tas('alınan kitap')
    tik('#kt99 [data-k99="oku"]');sh('oku');tas('okuma');n=ev("KITAPLAR[S.kitaplar[0]].gun")
    for i in range(12):
        if pg.locator('#kt99 [data-k99="sf"]').count():tik('#kt99 [data-k99="sf"]');continue
        if pg.locator('#kt99 [data-k99="bit"]').count():
            bitir_()
            for _ in range(20):
                pg.wait_for_timeout(300)
                if ev("__kt99.P()&&__kt99.P().s==='sonuc'"):break
            if i<2:sh('sonuc');tas('sonuç')
            if ev("S.okunan.length"):break
            tik('#kt99 [data-k99="oku"]')
    r=ev("[S.okunan,S.beceri.hitabet,__kt99.P()&&__kt99.P().s]");ol('kitap okundu, hitabet arttı',len(r[0])==1 and r[1]>=25,r);sh('bitti');tas('bitti');tik('#kt99 [data-k99="tamam"]')
    r=ev("()=>{const id=__kt99.raf(S.sehir)[0],g=S.gun,m=__kt99.odunc(id);return [m,S.gun-g,S.okunan.includes(id),S.kitaplar.includes(id),S.kt99.od[id]];}");ol('ödünç okunur, sende kalmaz',r[2] and not r[3] and r[4]==1 and r[1]>=1,r)
    # bütün kitapların kartı ve okuma sayfası sığsın
    kur(ek="S.panel='tuccar';S.kitaplar=__kt99.TUM.slice();");kot=[]
    for id in ev("__kt99.TUM"):
        ev("(id)=>__kt99.ac({s:'kitap',id})",id);r=ev(TAS)
        if r:kot.append([id,'kart',r[:2]])
        for c in range(ev("(id)=>__kt170.KO[id].bol.length",id)):
            for p in range(ev("([id,c])=>((__KSAY[id]||[])[c]||[1]).length",[id,c])):
                ev("([id,c,p])=>__kt99.ac({s:'oku',id,ch:c,p,g:{s:'raf'}})",[id,c,p]);r=ev(TAS)
                if r:kot.append([id,c,p,r[:1]])
    ol('her kitabın kartı ve sayfaları sığıyor',not kot,[len(kot)]+kot[:6])
    ev("__kt99.ac({s:'raf'})");sh('raf');tas('raf');ev("__kt99.ac({s:'raf',t:'ask'})");sh('raf_ask');tas('23 aşk kitabı');ev('__kt99.kapat()')
    # kamp ve kuşatma
    kur(ek="S.kitaplar=['leyla','hafiz'];S.kt99.yan=['leyla'];");r=ev("()=>{const a=__kt99.geceOku('Kandil ışığında'),b=__kt99.geceOku('x'),c=__kt99.geceOku('x'),d=__kt99.geceOku('x');return [a.i,b.i,c.bitti,d,S.okunan,S.kitapSon170];}");ol('kampta bölüm bölüm okunur, biter',r[:4]==[1,2,True,None] and r[4]==['leyla'] and not r[5],r)
    # zorunlu mola
    r=ev("()=>[0,1].map(i=>['yol'].map(t=>[20,21,40,41,60].map(g=>__kt99.molaVar({tur:'yol',gun:g})))[0])[0]");ol('mola sayısı',r==[0,1,1,2,2],r)
    for bos in (0,1):
        kur(ek="S.kitaplar=['kopernik','leyla'];S.kt99.yan=['kopernik','leyla'];S.ordu={azap:40};orduSay();S.stok.bugday=900;");ev("""(bos)=>{S.sehir='istanbul';let en=null;Object.keys(CITIES).forEach(c=>{if(c==='istanbul')return;S.hedef=c;try{const y=yolBilgi(c);if(!y.deniz&&y.g>20&&(!en||y.g<en.g))en={c,g:y.g};}catch(e){}});S.hedef=en.c;yolaBasla(true);clearInterval(TICK);const a=S.aktif;if(bos)a.fromXY={x:CITIES.istanbul.x,y:CITIES.istanbul.y};a.gece='kamp';window.__a=a;__yt78.kapali=0;S.yt78={t:1e7,so:1e7,um:0};}""",bos);r=ev("()=>{const a=__a;let n=0;while(n++<9000&&!S.kt99.mola&&S.aktif===a){a.durdu=false;adim();clearInterval(TICK);S.enc=null;S.dv67=null;S.mola=null;S.yerOlay=null;S.aktif=a;}return [a.gun,a.p,S.kt99.mola,S.gun];}");pg.wait_for_timeout(400);sh('mola'+str(bos));ol('yarı yolda '+('kamp' if bos else 'han')+' molası',r[2] and r[2]['h']==(0 if bos else 1) and .2<r[1]<.8,r);tas('mola');tik('#kt99 [data-k99="molaOku"][data-k="leyla"]');bitir_();sh('molasonuc');x=ev("[S.gun,__kt170.kac('leyla'),!!S.kt99.mola]");ol('molada okundu, gün geçti',x[0]>r[3] and x[1]>=1 and not x[2],x);tik('#kt99 [data-k99="tamam"]');ol('yola devam',ev("S.aktif===__a&&!S.aktif.durdu"));ev("()=>{clearInterval(TICK);S.aktif=null;}")
    # lord: sorular bütün hâllerde
    LB="""(o)=>{const c=o.c;S.sehir=c;S.lordIliski[c]=o.il;S.kabulIzin={[c]:S.gun};S.sy79=null;S.panel='lord';S.sl79=null;render();__sl79.ac();}"""
    c=ev("Object.keys(CITY_EK).filter(x=>sahipOf(x)!=='oyuncu'&&!__t152.rulerOf(x))[0]")
    kur(oku=81);ev(LB,{'c':c,'il':30});pg.wait_for_timeout(300);sh('lord');b=pg.locator('#sl79 footer [data-w="kitap"]');ol('lord kitap soruyor',b.count()==2,pg.locator('#sl79').inner_text()[:200]);b.first.click();pg.wait_for_timeout(250);sh('lord_soru');t=pg.locator('#sl79 footer').inner_text();ol('okuyanda doğrusu işaretli',t.count('✓')==1,t);r=T.sig('#sl79 footer button');ol('soru sığıyor',not r,r);i0=ev("(c)=>S.lordIliski[c]",c);pg.locator('#sl79 footer button',has_text='✓').click();pg.wait_for_timeout(250);ol('ilişki arttı',ev("(c)=>S.lordIliski[c]",c)==i0+5);ev("__sl79.kapat()")
    kur();ev(LB,{'c':c,'il':35});pg.wait_for_timeout(300);pg.locator('#sl79 footer button',has_text='Okumadım').click();pg.wait_for_timeout(250);sh('lord_anlatir');pg.locator('#sl79 footer button',has_text='Bunu bilmiyordum').click();pg.wait_for_timeout(200);sh('lord_bilgi');pg.locator('#sl79 footer button',has_text='Aklımda').click();pg.wait_for_timeout(250);sh('lord_okumadim');r=ev("(c)=>[S.lordIliski[c],S.kt99.hed[c],S.kitaplar.length,__ht78.gorevler().map(x=>x.b+x.m)]",c);ol('okumadım zararsız, kitap hediye, Görevler’de',r[0]==35 and r[1] and r[2]==1 and any('Emanet' in x for x in r[3]),r);t=T.sig('#sl79 footer button');ol('sığıyor',not t,t);ev("__sl79.kapat()")
    r=ev("""(c)=>{const h=S.kt99.hed[c];S.gun+=12;const a=__kt99.lord(c),b=a.c[0].f();S.okunan.push(h.id);const e=__kt99.lord(c),i=S.lordIliski[c],f=e.c[2].f();return [a.c.map(x=>x.t),b,e.c.map(x=>x.t),f,S.lordIliski[c]-i,S.kt99.hed[c]||null];}""",c);ol('daha bitirmedim serbest; okuyunca tartışma',r[0]==['Daha bitirmedim.','Okudum.'] and r[4]>0 and r[5] is None,r)
    r=ev("""(c)=>{const o=[];const Y=(h)=>{S.okunan=[];S.kitaplar=[];S.kt99.kara={};S.kt99.top={};S.kt99.hed={};S.lordIliski[c]=40;S.beceri.hitabet=h;S.kt99.sr={};S.kt99.srk={};const q=__kt99.lord(c),s=q.c[0].f(),y=s.c.find(x=>!KITAPLAR[S.kt99.srk[c][0]].soru[1].includes(x.t)),r=y.f();return [s.c.some(x=>/✓/.test(x.t)),S.lordIliski[c],S.kt99.kara[c]||0,r];};o.push(Y(20));o.push(Y(200));o.push(S.dd99.o.map(x=>x.t));return o;}""",c);ol('yalan yakalanır, hitabet bir kez toparlar',not r[0][0] and r[0][1]==32 and r[0][2]==1 and r[1][1]==40 and r[1][2]==0 and 'yalan' in r[2],r)
    r=ev("""(c)=>{S.kt99.kara={};S.kt99.hg=null;S.kitaplar=[];S.okunan=[];S.lordIliski[c]=50;__kt99.verir(c,'leyla');S.mod='sehir';const m=__kt99.sat('leyla'),i=S.lordIliski[c],q=__kt99.lord(c);q.c[0].f();const a=[m,S.lordIliski[c]-i,S.kt99.kara[c],__kt99.verir(c,'hafiz')];S.kt99.kara={};S.kt99.hg=null;__kt99.verir(c,'hafiz');S.gun+=80;const g=__kt99.lord(c);g.c[0].f();return a.concat([S.kt99.kara[c],S.lordIliski[c]-i]);}""",c);ol('satınca ve geciktirince ilişki düşer, bir daha vermez',r[1]==-8 and r[2]==1 and r[3] is False and r[4]==1 and r[5]==-14,r)
    # her lord hâli
    r=ev("""()=>{const k=[];Object.keys(__kt99.LS).forEach(h=>{const x=__kt99.LS[h];['sor','hayir','dogru','yanlis','sans','top','ver','ne','fik','gec','sat'].forEach(a=>{if(!x[a])k.push(h+a);});__kt99.FK.forEach(f=>{if(!f[1][h])k.push('fk '+h);});});return k;}""");ol('dört ağızda da söz tam',not r,r)
    # mektup
    AC="""(o)=>{if(__fl54.acik())__fl54.kapat();S.kisiler=[];S.yz54=null;S.ak99=null;S.ht78=null;S.gd71=null;kisilerKur();const k=S.kisiler.find(x=>x.tur==='han'&&x.cins==='k');k.miz=o.miz||'sicak';Object.assign(S,{es:null,ask9:null,evl:null,cocuklar:[]});k.tanis=true;k.gonul=60;k.konus=5;k.son=S.gun-3;window.__kk=k.id;window.__w=()=>__fl54.kim('k:'+__kk);S.sehir=o.yan?k.sehir:Object.keys(CITIES).find(c=>c!==k.sehir);S.ev2=o.yan?null:{c:S.sehir,sv:0,oda:4,kira:true,gecik:0};}"""
    def mek(oku,ek,**o):kur(oku=0);ev(AC,o);ev("(k)=>{S.okunan=k;}",oku);ev(ek);ev("__fl54.kisiAc(__w(),'m')");pg.wait_for_timeout(250);pg.locator('#fl54 [data-f="yeni"]:not([disabled])').first.click();pg.wait_for_timeout(250)
    mek(['leyla','vegetius','hafiz','petrarca'],"()=>{S.kitaplar=['hafiz','prens'];S.kt99.mh={prens:'Kadı, Edirne'};}");sh('m1');r=T.sig('#fl54 footer button');ol('taslak sığıyor',not r,r);tik('#fl54 [data-f="kta"]');sh('m2');r=T.sig('#fl54 footer button');ol('üç yol sığıyor',not r,r);tik('#fl54 [data-f="kta"][data-k="al"]');sh('m3');ol('alıntı listesi',pg.locator('#fl54 [data-t="al"]').count()==4);tik('#fl54 [data-t="al"][data-k="leyla"]');sh('m4');r=ev("__fl54.T('k:'+__kk).taslak");ol('alıntı mektupta',any('Fuzûlî' in x for x in r['p']) and r['kt']['p']>0,r);tik('#fl54 [data-f="muhur"]');r=ev("[S.yz54.kuy[0],S.kt99.al]");ol('karşılığı yola çıktı',r[0]['puan']>=5 and list(r[1].values())[0]==['leyla'],r);ev('__fl54.kapat()')
    r=ev("()=>['sicak','asi','utangac','ketum','magrur','sair','nazli','hazir'].map(m=>{const w={key:'k:1',k:{miz:m}},z=__mf165.mzKey;__mf165.mzKey=()=>m;const r=['ask','savas','siyaset'].map(t=>__kt99.puan(w,t));__mf165.mzKey=z;return [m].concat(r);})");ol('savaş kitabı sevgiliye ters, asiye hoş',dict((x[0],x[2]) for x in r)['asi']>0 and dict((x[0],x[2]) for x in r)['utangac']<0,r)
    mek(['leyla'],"()=>{S.kitaplar=['prens'];S.kt99.mh={prens:'Kadı, Edirne'};S.yeralti=S.yeralti||{};S.yeralti.heat=0;}");tik('#fl54 [data-f="kta"]');tik('#fl54 [data-f="kta"][data-k="he"]');tik('#fl54 [data-t="he"]');tik('#fl54 [data-f="muhur"]');r=ev("[S.kitaplar.length,S.yeralti.heat,S.yz54.kuy[0].tepki]");ol('çalıntı kitap tanındı',r[0]==0 and r[1]>=10 and 'mühür' in r[2],r);ev('__fl54.kapat()')
    mek(['leyla'],"()=>{}");tik('#fl54 [data-f="kta"]');tik('#fl54 [data-t="si"]');sh('siir');ol('kendi şiiri girdi',ev("!!__fl54.T('k:'+__kk).taslak.kt"));ev('__fl54.kapat()')
    # flört
    for oku,iyi in ((['leyla'],0),(['leyla','husrev','yusuf','hafiz','mesnevi','yunus'],1)):
        kur();ev(AC,{'yan':1});ev("(k)=>{S.okunan=k;__fl54.kisiAc(__w(),'y');}",oku);pg.wait_for_timeout(200);ev("()=>{const t=__fl54.T('k:'+__kk);t.sahne=null;__fl54.ac({m:'kisi',key:'k:'+__kk,yer:'y'});}");pg.wait_for_timeout(200);sh('flort'+str(iyi));r=T.sig('#fl54 footer button');ol('flört düğmesi sığıyor',not r,r);g=ev("__w().k.gonul");tik('#fl54 [data-f="flo"]');pg.locator('#fl54 header').click(position={'x':200,'y':10});pg.wait_for_timeout(300);sh('flort_son'+str(iyi));r=ev("__w().k.gonul")-g;ol('flört '+('hoşuna gitti' if iyi else 'bocaladı'),(r>0)==bool(iyi) and r!=0,r);ol('günde bir',pg.locator('#fl54 [data-f="flo"]').count()==0);ev('__fl54.kapat()')
    # soygun
    kur();r=ev("()=>[1,2,3,4,5].map(L=>{const g=__kt99.soygun(L),y=S.kitaplar[S.kitaplar.length-1];return [L,g&&g[0],g&&L!==4?KITAPLAR[y].tur:null,!!__kt99.soygun(L)];})");ol('konaklar kendi malını verir',r[1][1] is None and r[0][2] in('ask','siir') and r[2][2]=='ticaret' and '💎' in r[3][1] and r[4][2] in('siyaset','bilgi') and not any(x[3] for x in r),r)
    # kendi kitabı
    kur(oku=5);ol('beş kitapla yazılmaz','daha oku' in ev("__kt99.yazE()"))
    for n,q in ((12,'kötü'),(25,'orta'),(45,'iyi'),(81,'mükemmel')):
        kur(oku=n,ek="S.kt99.sv=['Kara Hasan çetesi','Venedik ordusu'];S.kt99.sh={istanbul:1,edirne:1,sofya:1};");ev("__kt99.ac({s:'yaz'})");pg.wait_for_timeout(100)
        if n in(12,81):sh('yaz'+str(n))
        tas('yazma '+q);tik('#kt99 [data-k99="kn"][data-k="savas"]');r=ev("()=>{const g=S.gun,n=S.itibar;S.gun+=31;__kt99.yazGun();const e=S.kt99.es[0];S.gun+=90;__kt99.yazGun();return [e,S.itibar-n,Object.keys(e.gt).length,S.dd99&&S.dd99.o.map(o=>o.t)];}");ol(f'{n} kitapla {q}',r[0] and r[0]['q']==['kötü','orta','iyi','mükemmel'].index(q) and r[2]>5 and 'Kara Hasan' in r[0]['p'][1] and (r[1]>0)==(q!='kötü'),r);ev("__kt99.ac({s:'eser',id:S.kt99.es[0].id})");
        if n in(12,81):sh('eser'+str(n))
        tas('eser '+q);ev('__kt99.kapat()')
    r=ev("()=>{const p=[];for(const q of [0,1,2,3])for(const t of ['siir','savas','siyaset','bilgi','ticaret'])for(const kn of ['savas','yol','gonul','ogut'])p.push(...__kt99.yazMetin({t,kn},q));return p.filter(x=>!x||/undefined|null|[{}]/.test(x));}");ol('kitap metinlerinde boş yer yok',not r,r[:3])
    r=ev("()=>{S.ad='Yeni';const m=__kt99.mirasOku(S.kt99.es[0]);return [m,__kt99.mirasOku(S.kt99.es[0])];}");ol('mirasçı bir kez okur',r[0] and r[1] is None,r)
    r=ev("()=>{S.kt99.bs=0;S.okunan=__kt99.TUM.slice(0,-1);S.kitaplar=[__kt99.TUM.slice(-1)[0]];kitapBitir(__kt99.TUM.slice(-1)[0]);return S.kt99.bs;}");ol('hepsini okuyana başarım',r==1,r)
