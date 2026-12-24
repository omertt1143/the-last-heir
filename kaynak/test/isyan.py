#!/usr/bin/env python3
"""İsyan eden oğul (oyun_70): bütün cevap yolları, metinler, sığma, kendiliğinden akış, savaş/düello sonuçları, taht devri. Kullanım: isyan.py [en boy]. Resimler /tmp/is"""
import sys,os,functools,threading,http.server
from playwright.sync_api import sync_playwright
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/is',exist_ok=True)
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
class S0(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
BAS=open(K+'/kaynak/test/sweep158.py').read().split("JS='''")[1].split("'''")[0];hata=[];sorun=[]
KUR="""(o)=>{o=o||{};if(window.__yt78)__yt78.kapali=1;S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.ogretici=null;S.enc=null;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});
 Object.assign(S,{para:5000,itibar:500,gun:9000,yasBaz:20,yasGun:0,sehir:o.sehir||'istanbul',konusma:null,olay161:null,dv67:null,duello:null,savas:null,dugun:null,aktif:null,can:100,mod:'sehir',panel:null,namT170:99,son:null,olum:null,esir207:null,esirSecim:null,cins:o.cins||'erkek',is70:null,is70son:null,hane:null,yoldas:[],krl:null});UI.sekme='harita';['kriz226','kr226','hikayeKart','huzur','aw'].forEach(k=>{S[k]=null;});document.querySelectorAll('#kr226').forEach(e=>e.remove());
 const kk=S.kisiler.find(k=>k.cins==='k');kk.evli=true;kk.gonul=80;kk.tanis=true;S.es=kk.id;S.esGun=100;
 S.cocuklar=[{ad:'Selim',cins:'e',dogum:9000-22*365,anne:kk.ad,bag:o.bag==null?30:o.bag,puan:2,kn:o.kn||['erken','emir'],iy:['ates']},{ad:'Kasım',cins:'e',dogum:9000-19*365,anne:kk.ad,bag:70,puan:1}];
 S.ordu={};askerEkle('azap',o.ordu==null?200:o.ordu);S.sahip=S.sahip||{};S.sahip.bursa='oyuncu';S.mulk={bursa:{eski:'osm',garnizon:80,huzur:60,vergi:'orta',alinan:8000,vali:{ad:'Selim',uzm:'siyaset',cocuk:true,cins:'e',dogum:9000-22*365,lvl:3,xp:0}}};lordUygula();krl().varis=o.varis||null;
 if(o.a){__is70.kur(S.cocuklar[0]);Object.assign(S.is70,{a:'asker',haber:1,bit:9020});if(o.a==='asi')__is70.asiOl(S.is70);if(o.sn)S.is70.sn=o.sn;if(o.is)Object.assign(S.is70,o.is);}}"""
SIG="()=>{const o=[];document.querySelectorAll('.tam68 .sfic button,.tam68 p,.tam68 .dust').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.bottom>innerHeight+1||r.top<-1||r.right>innerWidth+1||r.left<-1))o.push(Math.round(r.top)+'-'+Math.round(r.bottom)+' '+e.textContent.slice(0,30));});return o;}"
def ol(ad,ok,ek=''):
    print(('✓ ' if ok else '✗ ')+ad,ek if not ok else '')
    if not ok:sorun.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None,args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=b.new_context(viewport={'width':W,'height':H},has_touch=True,service_workers='block').new_page();pg.set_default_timeout(5000)
    pg.on('pageerror',lambda e:hata.append(str(e)[:300]));pg.on('console',lambda m:hata.append(m.text[:300]) if m.type=='error' else None)
    pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
    for _ in range(4):
        try:pg.get_by_text('Geç',exact=False).first.click(timeout=1000)
        except Exception:pass
    sh=lambda a:pg.screenshot(path=f'/tmp/is/{a}.png');kur=lambda **o:pg.evaluate(KUR,o)
    # 1) her sahne, her cevap yolu, iki cins, üç bağlılık: motor üstünden
    r=pg.evaluate("""(K)=>{const kur=eval(K),k=[],dal={};let n=0,enc=0;const A=[['i_soguk',{a:1}],['i_at',{a:1}],['i_asker',{a:1}],['i_araci',{a:1}],['i_yuz',{a:1,sehir:'bursa'}],['i_isyan',{a:'asi'}],['i_ana',{a:'asi'}],['i_kapi',{a:'asi',sehir:'bursa',is:{soz:1}}],['i_yuru',{a:'asi'}],['i_hukum',{a:'asi',sn:'z'}],['i_hukum',{a:'asi',sn:'dz'}],['i_yenik',{a:'asi',sn:'y'}],['i_yenik',{a:'asi',sn:'dy'}],['i_vefa',{}],['i_surgun',{surg:1}],['i_torun',{bey:1}],['i_baba',{}]];
      const V=o=>{const kk=S.kisiler.find(x=>x.id===S.es);if(o.surg)S.cocuklar[0].surg=1;if(o.bey)S.cocuklar[0].asi='bey';return o.id==='i_baba'?{ad:'Eski',yas:60,cn:o.cins,kul:'osm'}:{c:'Selim',s:'bursa',k:'Kasım',a:kk.id,an:kk.ad,ev:o.ev};};
      const kot=/undefined|null|NaN|[{]\\w+[}]|\\[object/;
      for(const cins of ['erkek','kadin'])for(const bag of [12,38,60])for(const ev of [0,1])for(const [id,o0] of A){if(ev&&id!=='i_vefa')continue;if(cins==='kadin'&&id==='i_ana')continue;const o=Object.assign({},o0,{id,cins,bag,ev,varis:bag===38?'Kasım':null,kn:bag===12?['kilic','gizli','sert']:bag===38?['ates','geri']:['daha','erken']});
        const gez=(yol)=>{kur(o);const E=__h53.BY[id],v=V(o);if(!E.sart(v)){k.push(id+' sart');return;}let q=E.kur(v),r=null,m=[q.ad,q.kim,q.anlat,q.soz];const D0=()=>r&&r.devam?r.devam.sec:q.sec;let sec=q.sec;enc=Math.max(enc,sec.length);
          for(const a of yol){r=E.sec(a,v);n++;const d=r.devam||r;m=[d.ad||'',d.kim||'',d.anlat,d.soz,JSON.stringify(r.chg||''),JSON.stringify((r.devam||{}).sec||'')];if(r.kavga||r.cik)break;}
          const t=m.join(' | ');if(kot.test(t))k.push(id+'/'+yol.join('>')+': '+t.slice(0,160));if(r&&!r.devam&&!r.kavga&&!r.cik&&(!r.soz||!r.anlat))k.push(id+' boş '+yol);
          if(r&&!r.devam){if(yol.length)dal[id+':'+(S.is70?S.is70.a:'bitti')+':'+((S.cocuklar.find(c=>c.ad==='Selim')||{}).is||'-')]=(dal[id+':'+(S.is70?S.is70.a:'bitti')+':'+((S.cocuklar.find(c=>c.ad==='Selim')||{}).is||'-')]||0)+1;return;}
          if(yol.length>7){k.push(id+' uzun '+yol);return;}const L=(r?r.devam.sec:sec);L.filter(s=>!s[2]).forEach(s=>{try{gez(yol.concat(s[1]));}catch(e){k.push(id+'/'+yol+'>'+s[1]+' '+e.message);}});};
        try{gez([]);}catch(e){k.push(id+' '+e.message);}}
      return {k:k.slice(0,12),n,dal,enc};}""",KUR)
    ol(f"bütün cevap yolları ({r['n']} adım)",not r['k'],r['k']);print('  ',r['dal'])
    kur();pg.evaluate('render()');pg.wait_for_timeout(600)
    # 2) ekranda açılış, sığma; yüzleşmenin sonuna kadar
    tas=[]
    def ac(id,v="{c:'Selim',s:'bursa',k:'Kasım',a:S.es,an:'Ana'}"):
        pg.evaluate("(i)=>{const v=("+v+");__h53.H().bek={id:i,v};render();}",id);pg.wait_for_timeout(250);ok=pg.evaluate("S.olay161&&S.olay161.id")==id
        if not ok:tas.append((id,'açılmadı',pg.evaluate("Object.keys(S).filter(k=>/^(aktif|konusma|sohbet|duello|savas|hikayeKart|huzur|tanis|hanciKonus|dugun|ruya|parsomen|olay161|ogretici|olum|yerOlay|mola|enc|son|aw|kusatma|esirSecim|esir207|is70)$/.test(k)&&S[k])")))
        t=pg.evaluate(SIG)
        if t:tas.append((id,t[:3]))
    for id,o in [('i_soguk',dict(a=1)),('i_asker',dict(a=1)),('i_isyan',dict(a='asi')),('i_ana',dict(a='asi')),('i_kapi',dict(a='asi',sehir='bursa',**{'is':{'soz':1}})),('i_yuru',dict(a='asi')),('i_hukum',dict(a='asi',sn='z')),('i_yenik',dict(a='asi',sn='y'))]:
        kur(**o);ac(id);pg.wait_for_timeout(500);sh(id)
    for id,x in (('i_surgun',"S.cocuklar[0].surg=1"),('i_torun',"S.cocuklar[0].asi='bey'"),('i_vefa','1')):
        kur();pg.evaluate(x);ac(id);sh(id)
    for bag,cvp in ((40,['otur','d_oz','d_iy_ates','d_oz','f_gor']),(20,['mizrak','d_se','d_se','d_se','f_tes']),(30,['yalniz','d_an','d_se','d_oz','f_ev'])):
        kur(a=1,sehir='bursa',bag=bag,kn=['kilic','gizli']);pg.evaluate("render()");pg.wait_for_timeout(300)
        if pg.evaluate("S.olay161&&S.olay161.id")!='i_yuz':tas.append(('i_yuz şehre varınca açılmadı',))
        for i,c in enumerate(cvp):
            pg.locator(f'.olsec [data-k="{c}"]').first.click();pg.wait_for_timeout(200);t=pg.evaluate(SIG)
            if t:tas.append((c,t[:3]))
            if bag==40:pg.wait_for_timeout(500);sh(f'yuz{i}')
        print('   bağlılık',bag,'→',pg.evaluate("[S.is70&&S.is70.a,S.cocuklar[0].is,S.cocuklar[0].bag,!!S.mulk.bursa]"))
    ol('sahneler açılıyor ve sığıyor',not tas,tas)
    # 3) kendiliğinden akış: ilgisiz bey → soğuma → haber → isyan → üstüne yürüme
    r=pg.evaluate("""(K)=>{eval(K)({bag:44,kn:['erken','emir']});S.cocuklar[0].sg=S.cocuklar[0].gz=8900;const L=[];let son='';S.kisiler.find(k=>k.id===S.es).son=9000;for(let i=0;i<220;i++){gunIsle();S.sahip.bursa=S.mulk.bursa?'oyuncu':S.sahip.bursa;S.para=5000;S.olum=null;const b=S.hane&&S.hane.bek;if(b){if(/^i_/.test(b.id)){L.push([S.gun-9000,b.id]);}S.hane.bek=null;if(b.id==='i_asker')S.is70.haber=1;}if(b&&b.id==='i_yuru')break;}return L;}""",KUR)
    ol('ilgisiz kalınca isyan sırayla gelir',[x[1] for x in r if x[1]!='i_ana']==['i_soguk','i_asker','i_isyan','i_yuru'],r);print('  ',r)
    r=pg.evaluate("""(K)=>{eval(K)({bag:70,kn:[]});S.cocuklar[0].sg=S.cocuklar[0].gz=8900;let g=null;for(let i=0;i<400;i++){if(i%50===25)S.sehir='bursa';else S.sehir='istanbul';gunIsle();S.olum=null;if(S.hane)S.hane.bek=null;if(S.is70){g=i;break;}}return [g,S.cocuklar[0].bag];}""",KUR);ol('ara sıra uğranan oğul isyan etmez',r[0] is None,r)
    pg.reload();pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
    for _ in range(4):
        try:pg.get_by_text('Geç',exact=False).first.click(timeout=1000)
        except Exception:pass
    kur();pg.evaluate('render()');pg.wait_for_timeout(600)
    # 4) savaş ve düello: gerçek akış
    for k,s,bek in (('savas','zafer','i_hukum'),('savas','yenilgi','i_yenik'),('duello',1,'i_hukum'),('duello',0,'i_yenik')):
        kur(a='asi',sehir='bursa');pg.evaluate("render()");pg.wait_for_timeout(300);sy=pg.evaluate("S.is70.sayi")
        pg.locator(f'.olsec [data-k="{k}"]').first.click();pg.wait_for_timeout(1500);sh(f'{k}_{s}')
        if k=='savas':
            ol(f'savaş yazan sayıda açıldı ({sy})',pg.evaluate("S.savas&&S.savas.ilk")==sy,pg.evaluate("S.savas&&[S.savas.ilk,S.savas.dusman]"))
            if s=='yenilgi':pg.evaluate("S.ordu={},orduSay()")
            pg.evaluate("(s)=>{savasBitir(s);S.savas.faz='sonuc';render();}",s);pg.wait_for_timeout(400);sh(f'son_{s}');e=pg.evaluate("[S.esir207,S.esirSecim,S.gunluk[0].m]");ol(f'{s}: esir düşmek ya da satmak yok',not e[0] and not e[1],e);pg.evaluate("()=>{const x=document.createElement('div');x.dataset.a='savasKapat';document.body.appendChild(x);x.click();x.remove();}")
        else:
            ol('düello açıldı',pg.evaluate("!!S.duello"));pg.evaluate("(z)=>{duelloBitir(!!z);duelloKapat();}",s)
        pg.wait_for_timeout(700);pg.evaluate("()=>{S.son=null;render();}");pg.wait_for_timeout(500);o=pg.evaluate("S.olay161&&S.olay161.id");sh(f'{bek}_{k}');ol(f'{k} {s} → {bek}',o==bek,[o,pg.evaluate("[S.panel,S.mod,S.konusma,S.son,S.is70]")])
    # 5) taht devri: oyuncu oğul olur, şehir ve kayıt sağlam, eski bey sonra ortaya çıkar
    kur(a='asi',sehir='bursa',sn='z');ad=pg.evaluate("S.ad");pg.evaluate("render()");pg.wait_for_timeout(300)
    for c in ('taht','taht2'):pg.locator(f'.olsec [data-k="{c}"]').first.click();pg.wait_for_timeout(500);sh(c)
    r=pg.evaluate("[S.ad,!!S.mulk.bursa,sahipOf('bursa'),S.cocuklar.map(c=>c.ad),S.is70,S.olum,S.gunluk.slice(0,3).map(x=>x.m),S.konusma&&S.konusma.ad,yas()]");ol('taht oğula geçti',r[0]=='Selim' and r[1] and r[2]=='oyuncu' and not r[4] and not any('toprağa' in x for x in r[6]),r);print('  ',r)
    pg.evaluate("()=>{S.konusma=null;S.son=null;for(let i=0;i<21;i++){gunIsle();S.olum=null;if(S.hane.bek&&S.hane.bek.id!=='i_baba')S.hane.bek=null;S.kr226=null;}document.querySelectorAll('#kr226').forEach(e=>e.remove());['hikayeKart','tanis','ruya','parsomen','dugun','aw','sohbet','enc','esirSecim','esir207','son','olay161','konusma','olum'].forEach(k=>{if(S[k]){console.log('ENGEL',k);S[k]=null;}});UI.sekme='harita';S.panel=null;S.mod='sehir';S.aktif=null;render();}");pg.wait_for_timeout(500);sh('i_baba');ol('eski bey bahçede',pg.evaluate("S.olay161&&S.olay161.id")=='i_baba',pg.evaluate("[S.olay161,S.hane,S.panel]"))
    # 6) aile ekranı, ölümle veraset, kayıt
    for d in ("S.cocuklar[0].asi","S.cocuklar[0].surg"):
        kur(a='asi');pg.evaluate("()=>{S.cocuklar[0].asi=0;}") if 'surg' in d else None;pg.evaluate(d+"=1");m=pg.evaluate("()=>{S.kira={c:'istanbul',bit:99999};S.ev2={c:'istanbul',sv:0,oda:2,harem:false};UI.sekme='harem';UI.haremSek='cocuk';UI.a52c='Selim';render();return document.getElementById('app').innerText;}");ol('aile ekranı '+d[-4:],('başkaldırdı' in m) or ('Sürgünde' in m),m[:200]);sh('aile_'+d[-4:])
    for i,bek in ((0,True),(1,False)):
        kur(a='asi');r=pg.evaluate("(i)=>{S.olum={yas:60,gun:S.gun};varisSec(varisler().findIndex(x=>x.ad===['Selim','Kasım'][i]));return [S.ad,!!S.mulk.bursa,S.is70,S.cocuklar.map(c=>c.ad)];}",i);ol(f'veraset {r[0]}',r[1]==bek and not r[2] and not r[3].count('Selim'),r)
    kur(a='asi');r=pg.evaluate("()=>{const k=JSON.parse(JSON.stringify(S));kayitYukleObj(k);lordUygula();return [S.is70&&S.is70.a,CITY_EK.bursa.lord,S.is70.mulk.garnizon];}");ol('kayıttan sonra isyan sürer',r[0]=='asi' and r[1]=='Selim',r)
    print('HATA',hata[:6]);print('TEMİZ' if not sorun and not hata else ('SORUN',sorun))
