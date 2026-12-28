#!/usr/bin/env python3
"""Âşık dili, görücü/yasak/kaçırma, kardeşin takibi, yakalanan mektup (oyun_99_ask). Kullanım: ask99.py [en boy]. Resimler /tmp/ak99"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
AC="""(o)=>{if(__fl54.acik())__fl54.kapat();S.cins=o.cins||'erkek';const c0=S.cins==='kadin'?'e':'k';S.kisiler=[];S.yz54=null;S.ak99=null;S.ht78=null;S.avk97=null;kisilerKur();const k=S.kisiler.find(x=>x.tur===(o.tur||'han')&&x.cins===c0);if(o.miz)k.miz=o.miz;Object.assign(S,{es:null,esGun:null,ask9:null,evl:null,cocuklar:[],sehir:k.sehir,mod:'sehir',panel:null,aktif:null,itibar:500,para:5000,can:100,ev2:o.ev===0?null:{c:k.sehir,sv:0,oda:4,kira:true,gecik:0}});k.tanis=true;k.gonul=o.g||80;k.konus=5;k.son=S.gun-3;S.lordIliski={[k.sehir]:50};window.__kk=k.id;window.__w=()=>__fl54.kim('k:'+__kk);if(o.uz)S.sehir=Object.keys(CITIES).find(c=>c!==k.sehir&&c!=='bursa');}"""
TMZ="['hikayeKart','tanis','ruya','parsomen','aw','sohbet','enc','esirSecim','esir207','son','olay161','konusma','olum','kr226','dv67','savas','duello','mola','yerOlay','kov218'].forEach(k=>{S[k]=null;});"
with basla('/tmp/ak99',W,H) as T:
    pg,ol,sh=T.pg,T.ol,T.sh;ev=pg.evaluate;pg.add_style_tag(content='#sr210,#bl208,#hd96,#al99{display:none!important}')
    def ac(**o):ev("()=>{if(__fl54.acik())__fl54.kapat();S.cins='erkek';S.kisiler=[];kisilerKur();}");T.kur();ev(AC,o);pg.wait_for_timeout(150)
    tik=lambda s:(pg.locator(s).first.click(),pg.wait_for_timeout(300))
    def yuz():ev("__fl54.kisiAc(__w(),'y')");pg.wait_for_timeout(200);pg.locator('#fl54 header').click(position={'x':200,'y':10});pg.wait_for_timeout(250)
    # metin: her huy, iki cins, üç söz; boş alan ve kadın oyuncuda kadına özgü söz kalmasın
    r=ev("""()=>{const k=[],SERT=FL_ERK.sert;for(const m of Object.keys(AK_SOZ))for(const c of ['k','e'])for(const x of ['gorucu','yasak','kac']){const w={key:'k:1',k:{id:'1',miz:m,tur:'han',cins:c},p:{kul:'osm'}};const mz=__mf165.mzKey;__mf165.mzKey=()=>m;__ak99.A(w).bek=x;const t=__ak99.soz(w);__mf165.mzKey=mz;if(!t||/[{}]|undefined/.test(t)||/^[a-zçğıöşü]/.test(t)||c==='e'&&SERT.test(t))k.push([m,c,x,t]);}S.ak99=null;return k;}""");ol('aile sözleri iki cinste de temiz',not r,r[:4])
    r=ev("""()=>{const k=[];for(const m of Object.keys(AK_SOZ)){const s=__fl54.coz()[m].filter(x=>/\\.ak/.test(x.id));if(s.length!==2||s.some(x=>x.min!==70||x.n.some(n=>!n.h.length||n.o.length!==3||n.o.some(o=>!o.t||!o.k||isNaN(o.p)))))k.push([m,s.length]);}return k;}""");ol('yeni sahneler doğru okunuyor',not r,r)
    ev("S.cins='kadin'");r=ev("Object.keys(AK_SOZ).map(m=>[m,__fl54.coz()[m].filter(x=>/\\.ak/.test(x.id)).length])");ol('kadın oyuncuda da sahne var',sum(x[1] for x in r)>=12,r);print('  ',r);ev("S.cins='erkek'")
    # dil
    ac(g=80);yuz();sh('ac');t=pg.locator('#fl54 main').inner_text();r=ev("__fl54.T('k:'+__kk).log[0].m");ol('âşık gibi açılıyor',any(x in r for x in('Can','can','Cara','Caro','Hayat','hayat','Geldin','Adın','Bugün','Bir tanem','Seni','Eskiden')),r)
    ac(g=60);r=ev("__ak99.acilis(__w())");ol('70 altında canım demez',r=='',r)
    r=ev("()=>{const w=__w();w.k.gonul=80;const M=[];for(let i=0;i<4;i++)M.push(__ak99.hitap(w,['Selam.','x']));return M;}");ol('mektup hitapla başlar, art arda aynı değil',all(len(x)==3 for x in r) and r[0][0]!=r[1][0],r)
    # aile hikâyesi: gün geçince söz gelir
    ac(g=80,uz=1);r=ev("()=>{let n=0;for(;n<60;n++){S.gun++;__ak99.gun();const q=S.yz54&&S.yz54.kuy.find(q=>q.ak==='soz');if(q)return [n,q,S.ak99.a['k:'+__kk]];}return [n,S.ak99];}");ol('görüşülmezse kendisi yazar',r[0]<60 and 'tepki' in r[1],r)
    ev("()=>{const q=S.yz54.kuy.find(q=>q.ak==='soz');S.gun=Math.max(S.gun,q.g);"+TMZ+"S.yz54.hemen=1;__fl54.ulak();}");pg.wait_for_timeout(400);ol('ulak getirdi',pg.locator('#fl54 [data-f="oku"]').count()>0);tik('#fl54 [data-f="oku"]');sh('mektup');b=pg.locator('#fl54 [data-f="htc"]');ol('mektupta cevaplar',b.count() in (4,5),b.count());s=T.sig('#fl54 footer button');ol('cevaplar sığıyor',not s,s)
    b.filter(has_text='kaçıracağım').click();pg.wait_for_timeout(300);sh('cevap');r=ev("S.ak99.a['k:'+__kk]");ol('kaçırma sözü yazıldı',r.get('is')=='kac',r);r=ev("__ht78.gorevler()");ol('Görevler’de duruyor',any('Kaçırma' in x['b'] for x in r),r);ev("__fl54.kapat()")
    # süre dolunca, son günlerde ve verilince
    r=ev("()=>{const a=S.ak99.a['k:'+__kk],w=__w(),o=[];S.gun=a.bit+1;__ak99.gun();o.push(a.is||'yok',w.k.gonul);let n=0;while(!w.k.baska&&n++<400){S.gun++;__ak99.gun();if(a.bek&&!a.sor){__ak99.sec(w,'bekle');}}o.push(n,w.k.baska,S.yz54.kuy.length,__fl54.tanidik().length,S.itibar);return o;}");ol('bekletilen başkasına verilir, nam aynı',r[3]==1 and r[4]==1 and r[5]==0 and r[6]==500,r)
    ev("()=>{const q=S.yz54.kuy[0];S.gun=q.g;"+TMZ+"S.yz54.hemen=1;__fl54.ulak();}");pg.wait_for_timeout(300);tik('#fl54 [data-f="oku"]');sh('son');ol('veda mektubu okunuyor','{' not in pg.locator('#fl54 main').inner_text());ol('ona evlilik düğmesi yok',pg.locator('#fl54 .evl').count()==0);ev("__fl54.kapat()")
    # yüz yüze söz
    ac(g=85);ev("()=>{const w=__w();__ak99.basla(w);const a=__ak99.A(w);a.sr=['gorucu','yasak','kac'];a.bek='gorucu';}");yuz();sh('yuzyuze');o=pg.locator('#fl54 footer .op');ol('görücüde beş cevap',o.count()==5,o.count());s=T.sig('#fl54 footer button');ol('yüz yüze sığıyor',not s,s);pg.get_by_text('Seni kaçıracağım.').click();pg.wait_for_timeout(300);ol('cevap işledi',ev("S.ak99.a['k:'+__kk].is")=='kac')
    pg.locator('#fl54 header').click(position={'x':200,'y':10});pg.wait_for_timeout(300);ol('Kaçır düğmesi var',pg.locator('#fl54 [data-f="kac"]').count()==1);sh('dugme');s=T.sig('#fl54 footer button');ol('iki düğmeyle de sığıyor',not s,s);tik('#fl54 [data-f="kac"]');sh('sayfa');tik('#fl54 [data-f="kacg"]');pg.wait_for_timeout(500);sh('oyun');ol('saklanma oyunu açıldı',ev("__mk61.acik()"))
    # kaçırma sonucu: her aileden, ilk ve ikinci eş, evsiz de
    for tur in ('lord','tuccar','han','dul'):
        for cins in ('erkek','kadin'):
            ac(tur=tur,cins=cins,ev=0);r=ev("()=>{const w=__w(),k=w.k,i0=S.lordIliski[k.sehir],n0=S.itibar;const ok=__ak99.evlen(w);return [ok,S.es===k.id,!!S.dugun,S.lordIliski[k.sehir]-i0,S.itibar-n0,S.ak99.kar,!!k.kacti];}");ol(f'{cins} {tur}: kaçınca evlenir',r[0] and r[1] and r[2] and r[6] and r[4]==0 and (r[3]==-60 if tur=='lord' else r[3]==0) and r[5]['ad'],r)
    ev("render()");pg.wait_for_timeout(500);sh('dugun')
    ac(tur='lord');r=ev("()=>{const k0=S.kisiler.find(x=>x.id!==__kk&&x.tur==='tuccar');k0.evli=true;k0.tanis=true;k0.gonul=60;S.es=k0.id;S.esGun=S.gun-200;S.itibar=100;const p=S.para,ok=__ak99.evlen(__w());return [ok,__a52.esler().length,S.para-p,S.itibar,S.lordIliski[__w().k.sehir]];}");ol('ikinci eş olarak da kaçırılır, para gitmez',r==[True,2,0,100,-10],r)
    ev("S.aw=null;UI.sekme='harem';UI.a52es=__kk;UI.haremSek=null;S.ev2={c:S.sehir,sv:2,oda:9,harem:true};render()");pg.wait_for_timeout(500);sh('aile');ol('aile ekranı düşmanlığı yazıyor','düşman' in ev("document.querySelector('.a52')?document.querySelector('.a52').textContent:''"))
    r=ev("()=>{UI.sekme='harita';const w=__w();S.can=60;const m=__ak99.yakalandi(w);return [m,S.can,S.ak99.a[w.key].kt-S.gun];}");ol('yakalanınca yara, altı gün bekleme',r[1]==50 and r[2]==6,r)
    # kardeş haritada
    ac(tur='lord');ev("()=>{const w=__w();__ak99.evlen(w);S.dugun=null;S.gun+=11;S.ordu={azap:40};try{ordulariYaz&&0}catch(e){}__ak99.karGun();}");r=ev("S.avk97");ol('kardeş yola çıkar',bool(r) and r.get('kar')==1,r)
    r=ev("()=>{const s=S.sehir;const L=Object.keys(CITIES).filter(c=>c!==s).map(c=>{try{const y=yolBilgi(c);return [c,y.g,y.deniz];}catch(e){return [c,0];}}).filter(x=>x[1]>=6&&!x[2]).sort((a,b)=>a[1]-b[1]);return L[0];}");print('  yol',r)
    ev("(c)=>{"+TMZ+"S.stok.bugday=300;S.stok.ekmek=300;__git25(c);}",r[0]);pg.wait_for_timeout(600);ev("()=>{UI.hiz=3;}")
    for _ in range(60):
        pg.wait_for_timeout(700)
        x=ev("()=>{const a0=S.aktif,kv=S.kov218;"+TMZ+"S.kov218=kv;if(__fl54.acik())__fl54.kapat();if(S.aktif&&!kv&&S.aktif.durdu){S.aktif.durdu=false;S.aktif.bekle218=false;zamanla();}return [!!(S.aktif&&S.aktif.kv97),S.kov218&&S.kov218.ad,S.ak99.kar.id,S.aktif&&S.aktif.p,(S.ceteler.find(c=>c.kar)||{}).ad];}")
        if x[2]:break
    ol('yolda peşine düştü',bool(x[2]),x);sh('kardes')
    r=ev("()=>{const K=S.ak99.kar;S.aktif=null;S.kov218=null;S.av97=null;savasBaslat({ad:K.ad+' ve adamları',sayi:9});savasBitir('zafer');return [K.d,S.lordIliski[K.c]];}");ol('yenilince vazgeçer, ilişki biraz düzelir',r[0]=='yenildi',r)
    # yakalanan aşk mektubu
    ac(tur='lord',uz=1);r=ev("()=>{const w=__w(),o=[];for(let i=0;i<30;i++){const q={v:S.gun+3,g:S.gun+6,sid:'x',puan:3},n=__fl54.T(w.key).tk||0,a=__ak99.artis(w);__ak99.yolda(w,q,false);if(q.yak)return [i+1,n+a,q];}return o;}");ol('mektup birikince yakalanır, önceden yazar',r and r[0]>=4 and r[1]>=100 and r[2]['sid'] is None and '{' not in r[2]['tepki'],r);print('  kaçıncı mektup',r[0])
    r=ev("()=>{const w=__w();__fl54.T(w.key).tk=10;return [__ak99.artis(w,false),__ak99.artis(w,true)];}");ol('güvenilir ulak tehlikeyi azaltır',r[1]<r[0]*.5,r)
    r=ev("()=>{const w=__w(),i0=S.lordIliski[w.c];S.yz54.kuy.push({key:w.key,yak:1,v:S.gun+1,g:S.gun+4,g0:S.gun,yz:S.gun+2,tepki:'T.'});gunIsle();gunIsle();return [S.lordIliski[w.c]-i0,__ak99.A(w).ys];}");ol('yakalanınca aile kızar',r[0]<=-10 and r[1]==1,r)
    ac(tur='han',uz=1);ev("()=>{S.ev2={c:S.sehir,sv:0,oda:4,kira:true,gecik:0};__fl54.T('k:'+__kk).tk=88;__ak99.A(__w()).ys=1;__fl54.kisiAc(__w(),'m');}");pg.wait_for_timeout(300);pg.locator('#fl54 [data-f="yeni"]:not([disabled])').first.click();pg.wait_for_timeout(300);sh('muhur');ol('mühürden önce tehlike yazıyor',pg.locator('#fl54 .tk.yk').count()==1);s=T.sig('#fl54 footer button');ol('mühür sayfası sığıyor',not s,s);p=ev('S.para');tik('#fl54 [data-f="gvn"]');sh('guven');tik('#fl54 [data-f="muhur"]');r=ev("[S.para,S.yz54.kuy.length,S.yz54.kuy.some(q=>q.yak)]");ol('güvenilir ulak parası kesildi, mektup geçti',p-r[0]>30 and r[1]==1 and not r[2],[p,r]);ev("__fl54.kapat()")
    # yasak: ailenin rızası
    ac(tur='han');ev("()=>{__ak99.A(__w()).ys=1;__fl54.kisiAc(__w(),'y');}");pg.wait_for_timeout(300);tik('#fl54 [data-f="evl"]');sh('riza');ol('rıza şartı yazıyor','rızası' in pg.locator('#fl54 .nk98').inner_text());tik('#fl54 [data-f="ailg"]');ol('armağanla rıza alınır',pg.locator('#fl54 [data-f="huz"]').count()==1);ev("__fl54.kapat()")
    # talibe meydan
    for z in (1,0):
        ac(tur='tuccar',g=80);ev("()=>{const w=__w(),a=__ak99.A(w);a.sr=['gorucu','yasak','kac'];a.i=0;a.tl=1;__ak99.sec(w,'mey');__fl54.kisiAc(w,'y');}");pg.wait_for_timeout(300);r=ev("__ht78.gorevler()");ol('meydan Görevler’de',any('Meydan' in x['b'] for x in r),r);tik('#fl54 [data-f="evl"]');sh('talip');s=T.sig('#fl54 footer button');ol('talip düğmesi sığıyor',not s,s);tik('#fl54 [data-f="tlp"]');pg.wait_for_timeout(900);sh('duello');ol('düello açıldı',ev("!!S.duello&&S.duello.tip==='talip99'"))
        r=ev("(z)=>{duelloBitir(!!z);const a=__ak99.A(__w()),m=S.duello.sonMetin;duelloKapat();return [a.raz||0,a.is||'',(a.bit||0)-S.gun,m,!!S.duello,S.itibar];}",z);ol('yenince ailesi razı' if z else 'yenilince 15 gün',(r[0]==1 and r[1]=='') if z else (r[1]=='son' and r[2]==15),r);ol('nam düşmedi',r[5]>=500,r)
    # siyasi mektup
    r=ev("""()=>{S.sehir='istanbul';S.diplo={};S.lordIliski={viyana:20};S.ak99.sy=0;S.hizmet=null;S.devlet=null;UI.gv99=0;let n=0,q;do{q={c:'viyana',k:'tehdit',g:S.gun+5};__ak99.siyasi(q);n++;}while(!q.yak&&n<30);const x=q.yak;__ak99.yakSiyasi(q);return [n,x,S.diplo[x]&&S.diplo[x].il,S.diplo[x]&&S.diplo[x].d];}""");ol('siyasi mektup yakalanınca krallıkla ara bozulur',2<=r[0]<30 and r[2]<=-25,r)
    r=ev("()=>{const x='osm';const D=diplo(x);D.il=-40;D.d='baris';S.devlet={ad:'x'};__ak99.yakSiyasi({c:'viyana',yak:x});const a=D.d;S.devlet=null;return a;}");ol('iş savaşa varabilir',r=='savas',r)
    r=ev("()=>{S.hizmet={tur:'timar',lord:'edirne',bas:1};S.lordIliski.edirne=60;const g=__ak99.gozcu('viyana','hizmet');__ak99.yakSiyasi({c:'viyana',yak:g});const i=S.lordIliski.edirne;S.hizmet=null;return [g,i];}");ol('efendin ihaneti öğrenir',r==['osm',35],r)
    ev("()=>{"+TMZ+"S.sehir='istanbul';S.ev2={c:'istanbul',sv:1,oda:4};S.panel='evim';UI.evSek='yolla';UI.ulak161='lord';UI.ulakLord='viyana';S.lordIliski.viyana=20;S.ak99.sy=80;S.vs227=null;S.devlet=null;const v=document.getElementById('vs227');if(v)v.remove();S.divan=null;render();}");pg.wait_for_timeout(2500);sh('siyasi');ol('siyasi tehlike ekranda','Tehlike' in ev("document.getElementById('app').textContent"))
