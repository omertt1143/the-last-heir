#!/usr/bin/env python3
"""Sırlar (oyun_99_sirlar), kralı devirme (oyun_99_kral), er yazılma (oyun_99_er), parlayan asker ve uzak iş (oyun_99_yigit). Kullanım: entrika99.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,664)
with basla('/tmp/entrika99_%d'%W,W,H) as T:
    pg=T.pg
    js=lambda k:pg.evaluate("()=>{"+k+"}")
    def bek(n=250):pg.wait_for_timeout(n)
    def kap():js("S.konusma=null;S.olay161=null;S.dv67=null;S.son=null;S.hikayeKart=null;S.dal=null;S.duello=null;S.savas=null;S.esirSecim=null;S.esir207=null;__pn99.kapat();S.ol161=S.ol161||{son:{}};S.ol161.gun=S.gun+4000;['sonkart','o99','mk61'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});render();[...document.body.children].forEach(e=>{const g=getComputedStyle(e);if(e.id!=='app'&&e.id!=='pn99'&&g.position==='fixed'&&e.offsetHeight>innerHeight*.8&&+g.zIndex>50)e.remove()})")
    def bas(o="{}"):
        T.kur();js("S.rp229z=0;S.sehir='bursa';S.aktif=null;S.poz218=null;S.para=5000;S.can=100;S.enerji=100;S.sahip={};S.mulk={};S.hizmet=null;S.vs227=null;S.kd99=null;S.er99=null;S.sr99=null;S.yg99=null;S.hz99={};S.yeralti={saygi:60,heat:0,lider:{},cete:{}};S.zn67={};S.sr187=null;S.gorevler=[];S.yoldas=[];S.diplo={};S.lordIliski={};S.beceri.hitabet=60;S.beceri.dovus=80;S.gun=101;Object.assign(S,"+o+");orduSay()");kap()
    def sh(a):bek(1300);js("const e=document.getElementById('bl79');if(e)e.remove()");T.sh(a)
    def tik(k,v=None):
        r=pg.evaluate("([k,v])=>{const b=[...document.querySelectorAll('#pn99 [data-pn=\"'+k+'\"]')].find(x=>v==null||x.dataset.v===v);if(!b)return 'yok';b.click();return ''}",[k,v]);bek(200);return r
    def sigar(ad,say=True):
        r=pg.evaluate("()=>{const k=document.querySelector('#pn99 .k');if(!k)return ['pencere yok'];const o=[],q=k.getBoundingClientRect();if(q.top<0||q.bottom>innerHeight+1)o.push('taşıyor '+q.bottom);if(k.scrollHeight>k.clientHeight+2)o.push('kayıyor '+(k.scrollHeight-k.clientHeight));k.querySelectorAll('button,p').forEach(e=>{if(e.scrollWidth>e.clientWidth+3)o.push('en '+e.textContent.slice(0,30))});return o}");T.ol('ekran sığıyor: '+ad,not r,r)
    def hizmet(ad,sec):
        js("UI.sekme='karakter';S.panel=null;render()");bek(400);pg.evaluate("()=>{const b=[...document.querySelectorAll('[data-kr289]')].find(x=>/Hizmet|Service/.test(x.textContent));if(b)b.click()}");bek(500);sh(sec[6:10]+'_hizmet')
        r=pg.evaluate("(s)=>{const b=document.querySelector('#app '+s);if(!b)return 'yok';const r=b.getBoundingClientRect();return r.width>40&&r.height>20?'':'görünmez'}",sec);T.ol(ad,r=='',r);js("UI.sekme='harita';render()");bek(200)
    # --- SIRLAR
    print('— sırlar');bas();js("__sr99.D().son=60;gunIsle()");kap()
    T.ol('günü gelince sır hazır',js("return S.zn67.sir99&&S.zn67.sir99.d")=='duy',js("return JSON.stringify(S.zn67.sir99)"))
    js("Object.keys(S.zn67).forEach(k=>{if(k!=='sir99')delete S.zn67[k]});UI.sekme='harita';S.mod='sehir';S.panel='han';render()");bek(900);T.ol('handa haber kartı çıkar',js("return S.dv67&&S.dv67.id")=='zn_sir99_duy',js("return JSON.stringify(S.dv67)"));sh('sir_kart')
    js("__zn67.git(true)");bek(2600);sh('sir');T.ol('dört cevap',js("return S.olay161&&S.olay161.sec.length")==4);T.ol('sahne sığıyor',not T.sig(),T.sig());T.ol('yazıda boş yer yok',not js("return /\\{|undefined/.test(S.olay161.soz+S.olay161.anlat)"),js("return S.olay161.soz"))
    pg.evaluate("()=>[...document.querySelectorAll('.tam68 button')].find(b=>/aklımda/.test(b.textContent)).click()");bek(500);T.ol('sır akılda',js("return S.sr99.L.length")==1);T.ol('hemen yenisi gelmez',js("S.konusma=null;gunIsle();return !S.zn67.sir99||S.zn67.sir99.d==='son'"))
    r=js("let o=[];for(let i=0;i<60;i++){S.sr99.n=i;const v=__sr99.sec();if(!v)continue;if(/undefined|\\{|null/.test(JSON.stringify([v.soz,v.k,v.un,v.nere,v.tur])))o.push(v.soz)}return o");T.ol('60 sırrın hepsi düzgün',not r,r)
    T.ol('şantaj para verir, kin 30 gün sonra döner',js("const v={h:'izmir',i:-1,pay:200,t:'borc'};const p=S.para;__sr99.santaj(v);const a=S.lordIliski.izmir;S.gun+=31;__sr99.gun();return S.para-p===200&&a===-15&&S.lordIliski.izmir===-23"),js("return JSON.stringify([S.lordIliski,S.sr99.kin])"))
    T.ol('ifşa birini düşürür birini kaldırır',js("S.lordIliski={};const v={h:'izmir',i:-1,t:'borc'};__sr99.ifsa(v);return S.lordIliski.izmir===-25&&v.rk&&S.lordIliski[v.rk]===12"))
    T.ol('çete adamının sırrı sadakati 30 düşürür',js("S.sehir='bursa';S.hz99={};S.sr99.L=[{c:'bursa',i:3,t:'borc',g:S.gun}];const m=__hz99.sirla('bursa',3);return !!m&&__hz99.bak('bursa').a[3]===70&&__hz99.sirla('bursa',3)===null"))
    T.ol('60 günden eski sır düşer',js("S.sr99.L=[{c:'bursa',i:2,t:'borc',g:S.gun-61}];__sr99.gun();return S.sr99.L.length")==0)
    # --- KRAL
    print('— kral');V="{hizmet:{tur:'timar',lord:'bursa',bas:50},ordu:{azap:160},itibar:99999}";bas(V)
    T.ol('kur',js("return __kd99k.D()&&!!__kd99k.kur()"));js("const B=__kd99k.beyler('osm');window.B=B;B.forEach(c=>S.lordIliski[c]=10)")
    hizmet('hizmet ekranında kral kapısı','[data-kd99=ac]');js("__kd99k.ac()");bek(500);sh('kral');sigar('kral');T.ol('listede bütün beyler',js("return document.querySelectorAll('#pn99 .l button').length===B.length&&B.length")==19)
    T.ol('ilişkisiz bey gelmez',js("S.kd99.e[B[0]]=-60;S.sehir=B[0];return __kd99k.cagir(B[0])===null"));T.ol('ilişkiyle gelir',js("S.lordIliski[B[0]]=40;return !!__kd99k.cagir(B[0])"))
    T.ol('kulis düşürür, on gün bekletir',js("const c=B[1];S.sehir=c;const a=__kd99k.destek(c),m=__kd99k.kulis(c);S.gun+=4;return !!m&&__kd99k.destek(c)<a&&__kd99k.kulis(c)===null"))
    T.ol('uzaktan kulis olmaz',js("S.gun+=20;S.sehir=B[2];return __kd99k.kulis(B[3])===null"));js("window.__c=B[1]");js("__kd99k.ac()");tik('bey',js("return B[1]"));bek(200);sh('kral_bey');sigar('kral: bey')
    T.ol('sır bey üstünde işler',js("S.sehir=B[4];__sr99.D().L=[{c:B[4],i:-1,t:'borc',g:S.gun}];const a=__kd99k.destek(B[4]);return !!__kd99k.sirla(B[4])&&a-__kd99k.destek(B[4])")>=25)
    T.ol('yarı olmadan ültimatom yok',js("return __kd99k.sonuc()===null&&__kd99k.ultimatom('taht')===null"))
    js("B.slice(0,10).forEach(c=>{S.kd99.y[c]=1;S.lordIliski[c]=50})");g=js("return JSON.stringify([__kd99k.guc(),__kd99k.sonuc()])");T.ol('güç yetince sonuç belli',js("return __kd99k.sonuc()") in('direnir','cekilir'),g)
    js("__kd99k.ac()");T.ol('ültimatom düğmesi',tik('ultac')=='');sh('kral_ult');sigar('kral: ültimatom')
    js("B.slice(0,16).forEach(c=>{S.kd99.y[c]=1;S.lordIliski[c]=50})");T.ol('çoğunlukla kral çekilir',js("return __kd99k.ultimatom('taht')")=='cekilir');T.ol('taht: başkent senin, beyler vassal',js("return mulkler().length===1&&Object.keys(S.sf143.vas).length===16&&!S.hizmet&&S.krl.tac&&!S.kd99&&S.diplo.osm.d==='baris'"),js("return JSON.stringify([mulkler(),Object.keys(S.sf143.vas).length,S.hizmet,S.kd99,S.diplo.osm])"))
    kap();js("S.sf143=null");bas(V);js("__kd99k.kur();B.slice(0,10).forEach(c=>{S.kd99.y[c]=1;S.lordIliski[c]=50});window.n0=orduSay()");r=js("return __kd99k.ultimatom('ayr')");T.ol('direnince savaş açılır',r=='savas' and js("return !!S.savas&&S.savas.kd99&&orduSay()>n0"),g)
    js("S.savas.dusman.sayi=0;savasBitir('zafer');");js("S.savas=null;S.esirSecim=null;S.esir207=null;render()");bek(300);T.ol('kazanınca on şehirle ayrılır',js("return mulkler().length===10&&!S.kd99&&orduSay()<=n0+1"),js("return JSON.stringify([mulkler().length,S.kd99,orduSay(),n0])"))
    kap();bas(V);js("__kd99k.kur();B.slice(0,10).forEach(c=>{S.kd99.y[c]=1;S.lordIliski[c]=50});__kd99k.ultimatom('ayr');savasBitir('yenilgi');S.savas=null;S.esirSecim=null;S.esir207=null;render()");bek(300);T.ol('kaybedince hizip biter, savaş sürer',js("return mulkler().length===0&&!S.hizmet&&(!S.kd99||!S.kd99.kur)&&S.diplo.osm.d==='savas'"),js("return JSON.stringify([mulkler().length,S.hizmet,S.kd99])"))
    kap();bas(V);js("S.lordIliski.bursa=60;__kd99k.kur();S.kd99.su=103;S.gun=102;gunIsle()");T.ol('şüphe 100: tımar gider',js("return !S.hizmet&&!S.kd99"))
    bas(V);js("S.lordIliski.bursa=60;__kd99k.kur();S.hizmet=null;gunIsle()");T.ol('hizmet bitince hizip de biter',js("return !S.kd99"))
    bas("{hizmet:{tur:'timar',lord:'venedik',bas:50}}");T.ol('küçük krallıkta da açılır',js("__kd99k.ac();return !!document.querySelector('#pn99')&&__kd99k.beyler('ven').length")==2);sh('kral_kur');sigar('kral: kur');js("__pn99.kapat()")
    # --- ER
    print('— er');bas("{ordu:{}}");hizmet('hizmet ekranında er kapısı','[data-er99=ac]');js("__er99.ac('bursa')");bek(300);sh('er_yaz');sigar('er yazılma');T.ol('yazıl',tik('yazil')=='' and js("return !!S.er99"));sh('er');sigar('er ekranı')
    T.ol('ikinci kez yazılınmaz',js("return __er99.yazil('izmir')===null"));to=js("return S.er99.hd.to");p0=js("return S.para");js("__pn99.kapat();UI.sekme='harita';S.panel=null;S.mod='dunya'");T.ol('orduyla yürür',js("return __er99.yuru()")=='yol' and js("return S.aktif&&S.aktif.to")==to);T.ol('masraf ordudan',js("return S.para")>=p0-1,[p0,js("return S.para")])
    bek(1500);js("render()");bek(900);sh('er_harita')
    js("S.er99.ky=S.gun-20;S.er99.kn={}");r=js("const r=karsilasma();render();return r");bek(500);T.ol('kamp olayı',js("return S.olay161&&S.olay161.id")=='er99_nobet',r);sh('er_kamp');T.ol('sahne sığıyor',not T.sig(),T.sig())
    for q in ['nobet','talim','erzak','mektup','kacak','zar']:
        r=js("const q=__er99.KO.find(x=>x.id==='"+q+"'),o=q.E.kur(),t=[];for(const s of o.sec){if(s[1]==='var')continue;const x=q.E.sec(s[1],o);t.push(x.anlat+x.soz)}['kz','ky'].forEach(k=>{if(q.z||q.oyun){const x=q.E.sec(k,o);t.push(x.anlat+x.soz)}});return t.concat(o.ad,o.kim).some(x=>!x||/undefined|\\{/.test(x))");T.ol('kamp sözleri düzgün: '+q,not r)
    kap();js("S.aktif=null;S.er99.p=0;S.er99.kn={};S.sehir=S.er99.hd.to;S.poz218=null;S.mod='sehir';S.panel=null;S.er99.hd.t='savas'");T.ol('varınca savaş',js("return __er99.geldi()&&__er99.savas()")=='dovus' and js("return S.dal&&S.dal.mod")=='er99');bek(1200);sh('er_savas')
    js("S.dal.olu=3;__sd180.bitir('hepsi')");T.ol('savaş puan ve pay verir, yeni yer çıkar',js("return S.er99.p>=29&&S.er99.hd.to!=='"+to+"'"),js("return JSON.stringify(S.er99)"));kap()
    T.ol('rütbe yükselir',js("__er99.puan(250);return __er99.rut()===4&&S.lordIliski[S.er99.c]>=HIZMET.timar.iliski"));kap()
    T.ol('izin',js("S.er99.g=S.gun-40;S.er99.izS=-99;return !!__er99.izin()&&__er99.izinli()&&__er99.izin()===null"))
    T.ol('istifa',js("S.er99.izB=0;return __er99.cik('istifa')")=='ok' and js("return !S.er99"));js("__er99.yazil(S.sehir);S.er99.hd.son=S.gun-1;S.sehir=Object.keys(CITIES).find(c=>c!==S.er99.hd.to&&c!==S.sehir);gunIsle()");T.ol('yetişmeyen firari olur',js("return !S.er99&&Object.values(S.yeralti.sehIsi).some(h=>h>=20)"),js("return JSON.stringify([S.er99,S.yeralti.heat])"))
    T.ol('kendi ordusu olan yazılamaz',js("S.lordIliski={};S.ordu={azap:50};orduSay();return !!__er99.engel('bursa')"))
    # --- YİĞİT
    print('— parlayan asker');bas("{ordu:{azap:40}}");T.ol('küçük savaş aday çıkarmaz',js("return __yg99.aday(5,100)===null&&__yg99.aday(40,10)===null"));T.ol('büyük savaş bir aday çıkarır',js("savasBaslat({ad:'Haydutlar',sayi:60});savasBitir('zafer');return !!S.yg99.a&&__yg99.aday(40,100)===null"));js("S.nf193={};document.querySelectorAll('.nf-cagri').forEach(e=>e.parentNode.remove())");kap();bek(1500);sh('yigit');sigar('yiğit')
    n=js("return orduSay()");T.ol('yoldaş yap',tik('yap')=='' and js("return S.yoldas.length===1&&S.yoldas[0].yg===1&&orduSay()")==n-1);js("S.gun+=70;S.yoldas=[1,2,3,4,5,6,7,8].map(i=>({ad:'x'+i,uzm:'dovus',ucret:1}));__yg99.aday(40,100)");T.ol('yer yoksa yalnız ödül',js("return !__yg99.yer()&&__yg99.yap(S.yg99.a.lk[0])===null&&!!__yg99.odul()"))
    # --- UZAK İŞ
    print('— uzak iş');bas("{sr187:{sp:200,adam:[{id:'a1',ad:'Kara Veli',kul:'osm',el:3,kilit:4,kol:1,sad:60,ucret:0,durum:'bos',g:2}],aday:[],r:2,hafta:100}}");js("__sr187.ac('tayfa')");bek(300);sh('tayfa');pg.evaluate("()=>document.querySelector('[data-is99]').click()");bek(300);sh('uzak1');T.ol('şehir seç',tik('sehir','izmir')=='');sh('uzak2');sigar('uzak iş')
    T.ol('yetmeyen iş önceden bellidir',js("const m=S.sr187.adam[0];return __is99.guc(m,'hirsiz')>=__is99.zor('izmir','hirsiz')&&__is99.guc(m,'sabotaj')<__is99.zor('izmir','sabotaj')"));p=js("return S.para");T.ol('yolla',tik('yolla','hirsiz')=='' and js("return S.sr187.adam[0].durum")=='uzak');sh('tayfa2')
    js("const m=S.sr187.adam[0];S.sr187.hafta=9999;S.gun=m.uz.bit;gunIsle()");T.ol('parayla döner',js("const m=S.sr187.adam[0];return m.durum==='bos'&&m.g===3&&S.para")>p,js("return JSON.stringify(S.sr187.adam[0])"))
    js("__is99.yolla('a1','izmir','sabotaj');const m=S.sr187.adam[0];S.gun=m.uz.bit;gunIsle()");T.ol('gücü yetmeyen eli boş döner',js("return S.sr187.adam[0].g===3&&S.hz99.izmir===undefined"),js("return JSON.stringify(S.sr187.adam[0])"))
    if os.environ.get('DIL')=='en':
        bas();js("const L=[];for(let i=0;i<60;i++){S.sr99={L:[],kin:[],son:0,n:i};const v=__sr99.sec();if(v)L.push('<p>“'+v.nere+' '+v.un+'. Dinleyin, bir kere söylerim. '+v.soz+'”</p><p>'+v.el+'</p>')}__er99.KO.forEach(q=>{const o=q.E.kur();L.push('<p>'+o.anlat+'</p><p>“'+o.soz+'”</p>'+o.sec.map(x=>'<p>'+x[0]+'</p>').join(''));[q.z,q.k,q.h].concat((q.sec||[]).map(x=>x[1])).forEach(x=>{if(x)L.push('<p>'+x[0]+'</p><p>“'+x[1]+'”</p>')})});const a=__zn67.ZN.sir99.d.duy.a;for(const k in a)L.push('<p>'+a[k][0]+'</p><p>“'+a[k][1]+'”</p>');const d=document.createElement('div');d.innerHTML=L.join('');document.body.appendChild(d)");bek(1500)
