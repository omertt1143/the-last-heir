#!/usr/bin/env python3
"""Hikâye resimleri (oyun_76_resim): her düğümde doğru kişi ve sahne açılıyor mu, dosyalar yerinde mi, ekrana sığıyor mu. Kullanım: resim.py [en boy]. Resimler /tmp/rs76"""
import sys,os,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla,K
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
BAK="""()=>{const i=document.querySelector('.tam68 .boy68 image,.tam68 .boy68 img'),f=document.querySelector('.tam68 .fon68');return {por:i?(i.getAttribute('href')||i.getAttribute('src')):(document.querySelector('.tam68 .boy68 svg')?'cizim':null),esy:(()=>{const e=document.querySelector('.boy68 .esy76');return e?getComputedStyle(e).display!=='none'&&e.style.backgroundImage:'';})(),fon:f?f.style.backgroundImage.replace(/^url\\(["']?|["']?\\)$/g,''):null};}"""
with basla('/tmp/rs76',W,H) as t:
    pg=t.pg;yok=[];pg.on('response',lambda r:yok.append(r.url) if r.status>=400 else None)
    t.ol('her düğüm bulundu',pg.evaluate("__rs76.eksik.length===0"),pg.evaluate("__rs76.eksik"))
    L=pg.evaluate("Object.entries(__rs76.H).flatMap(([z,d])=>Object.entries(d).map(([k,x])=>[z,k,x[0]||'',x[1]||'',x[2]||'']))");gor=set()
    for z,d,r,f,e in L:
        t.kur()
        pg.evaluate("""([z,d])=>{const Z=__zn67,k={id:'krt',ad:'Deneme',sehir:S.sehir,cins:'k',yas:22,kul:'osm',tanis:1};S.kisiler=(S.kisiler||[]).filter(x=>x.id!=='krt').concat(k);S.zn67.hanci={d:'son',g:S.gun,v:{ad:'Deneme',baba:'Baba',kid:'krt',tip:'kiz',cins:'k',c:S.sehir}};const q=Z.basla(z);if(z==='yazma'){q.v.kid='krt';q.v.ad='Deneme';}q.d=d;const n=Z.ZN[z].d[d];q.v.yad=q.v.yad||'Deneme';Z.cagir(n.E,n.yer==='yol',{dogrudan:1});const e=document.getElementById('yr67');if(e)e.remove();render();}""",[z,d]);pg.wait_for_timeout(250)
        b=pg.evaluate(BAK);ok=bool(b['por']) and (not r or b['por'].endswith(('/z_'+r+'.jpg','/z_'+r+'.webp'))) and (not f or b['fon'].endswith('/s_'+f+'.jpg'))
        ok=ok and (not e or e in str(b['esy']));gor|=({'por/z_'+('tas' if e=='tas' else 'e_'+e)+'.jpg'} if e else set())
        bin=pg.evaluate("()=>{const a=document.querySelector('.boy68 .esy76'),b=document.querySelector('.tam68 .dad2');if(!a||!b)return false;const p=a.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(b);const q=g.getBoundingClientRect();return p.bottom>q.top+1&&p.top<q.bottom&&p.right>q.left&&p.left<q.right;}");ok=ok and not bin
        s=t.sig();t.ol(f'{z}.{d} {r} {f}',ok and not s,[b,s]);gor|={b['por'].replace('por/boy/','por/').replace('.webp','.jpg'),b['fon']};t.sh(f'{z}_{d}')
    # yoldaşlar: işe alma, sonra ordudaki yüz; aynı uzmanlıktan ikinci kişi genel yüzde kalır
    for u in ('dovus','izsurme','binicilik','muhendis','hekimlik','iase'):
        t.kur()
        r=pg.evaluate("""(u)=>{S.yl73=null;const s=__yl73.ST();s.ac={ad:'Birinci',u:u,b:'al',p:100,uc:1,kul:'osm'};const E=__yl73.E,al=__rs76.kim(E.kur().p);S.para=9999;S.yoldas=[];const k=__yl73.KIM[u].al,ev=Object.keys(k).find(x=>k[x][3]&&k[x][3].al);E.sec(ev,E.kur());
          const y=S.yoldas[0],b=__rs76.kim(y&&y.p);s.ac={ad:'İkinci',u:u,b:'al',p:100,uc:1,kul:'osm'};const c=__rs76.kim(E.kur().p);const m0=S.mod;S.mod='dunya';const yf=E.kur().fon;S.mod=m0;__yl73.ac('Birinci',true);render();return [al,b,c,yf];}""",u);pg.wait_for_timeout(250)
        b=pg.evaluate(BAK);t.ol('yoldaş '+u,r==['z_yl_'+u]*2+[None,'arka/s_kamp_gece.jpg'] and b['por'].endswith(f'z_yl_{u}.jpg'),[r,b]);gor|={b['por'],b['fon']};t.sh('yl_'+u)
    # kazanılan dört yoldaş ve prenses
    r=pg.evaluate("""()=>{const o={},D=S.zn67=S.zn67||{};D.davut={d:'son',g:1,v:{ad:'Davut'}};['davut','hekim72','izci72','saatci'].forEach(z=>{S.yoldas=[];const v={ad:'Davut',kul:'osm'};__yd72.kat(z,v,'dovus','e','haydut',40);o[z]=__rs76.kim(S.yoldas[0].p);});S.yoldas=[];
      S.prn={id:'p9',ad:'Anna',k:'fra'};o.pr=__rs76.kim({seed:'p9Anna'});S.prn.k='saf';o.pr2=__rs76.kim({seed:'p9Anna'});S.prn=null;S.cocuklar=(S.cocuklar||[]).concat({ad:'Ogul',dogum:3,cins:'e',asi:1});o.og=__rs76.kim({seed:'cOgul3'});S.cocuklar.pop();return o;}""");t.ol('özel yoldaşlar ve prenses',r=={'davut':'z_yd_davut','hekim72':'z_yd_hekim72','izci72':'z_yd_izci72','saatci':'z_yd_saatci','pr':r['pr'],'pr2':r['pr2'],'og':'z_ogul'} and r['pr'] in('x_bat13','z_prenses','x_tac01') and r['pr2'][:5] in('x_dog','x_tac'),r);gor|={'por/z_yd_%s.jpg'%x for x in('davut','hekim72','izci72','saatci')}|{'por/z_prenses.jpg','por/z_ogul.jpg'}
    # çadır ve elçi salonu
    for i,o,js in (('i_hukum',dict(a='asi',sn='z'),"()=>{__h53.H().bek={id:'i_hukum',v:{c:S.cocuklar[0].ad,cn:S.cocuklar[0].ad,s:'bursa',a:S.es,k:(S.cocuklar[1]||{}).ad}};render();}"),('p_teklif',dict(bag=70),"()=>{__pr73.kur('ven');__h53.H().bek={id:'p_teklif',v:{}};render();}")):
        t.kur(**o);pg.evaluate(js);pg.wait_for_timeout(700);b=pg.evaluate(BAK);n={'i_hukum':'isyan_cadiri','p_teklif':'elci_salonu'}[i];t.ol('sahne '+i,b['fon']==f'kart/arka/s_{n}.jpg' and (i!='i_hukum' or b['por'].endswith('z_ogul.jpg')),b);t.sh('fon_'+i);gor.add(b['fon'])
    # kadın yüzleri: eski çizim seçilmiyor, dosyaların hepsi var
    r=pg.evaluate("()=>['osm','saf','kir','mos','leh','ven','ita','alm','fra'].flatMap(k=>['genc_kadin','yasli_kadin','lord','yasli_erkek','genc_erkek'].map(t=>__yuz34.havuz(k+'_'+t,{kul:k})))");t.ol('kadın yüzleri '+str([len(x) for x in r]),all(len(x)>=2 and all(y[:2]=='x_' and os.path.exists(K+'/docs/por/'+y+'.jpg') and os.path.exists(K+'/www/por/'+y+'.jpg') for y in x) for x in r),r)
    # usta işleri: her şehrin üç resmi var
    r=pg.evaluate("()=>Object.keys(CITIES).flatMap(c=>['silah','zirh','mal'].filter(n=>!__rs76.yeri(n,c)).map(n=>c+' '+n))");t.ol('her şehrin usta işi resimli',not r,r)
    for c in ('istanbul','venedik','trabzon'):
        t.kur();pg.evaluate("(c)=>{S.hikayeKart=null;S.sehir=c;S.mod='sehir';S.aktif=null;S.panel='pazar';UI.us71='usta';S.us71=null;__us71.ST().m={bursa:2,moskova:1,konya:1};S.para=99999;render();}",c);pg.wait_for_timeout(2500);pg.evaluate("()=>{['hikayeKart','olay161','konusma','dv67'].forEach(k=>{S[k]=null;});render();document.querySelectorAll('body *').forEach(e=>{if(/^🗺 Sarhoş/.test(e.textContent.trim())){let k=e;while(k.parentElement&&getComputedStyle(k).position!=='fixed')k=k.parentElement;if(getComputedStyle(k).position==='fixed'&&k.id!=='app')k.style.display='none';}});}");pg.wait_for_timeout(500);n=pg.locator('.us71 .u76').count();s=t.sig('.us71 .ok6k,.us71 button,.us71 .u76');t.ol('usta ekranı '+c,n==6 and not s,[n,s]);t.sh('usta_'+c)
    r=pg.evaluate("()=>{UI.us71=null;const h=__ok62.html(),n=x=>(h.match(x)||[]).length;return [n(/u76/g),n(/ok6r/g)];}");t.ol('yay pazarı resimli',r[0]>0 and r[0]==r[1],r)
    # dama, örs, davul
    t.kur();pg.evaluate("()=>{__dama66.ac({ad:'Usta',zor:1,yuz:'',bitti:()=>{}});}");pg.wait_for_timeout(500);s=t.sig('#dm66 .th,#dm66 footer button');t.ol('dama tahtası sığıyor',not s,s);t.sh('oyun_dama');pg.evaluate("document.getElementById('dm66').remove()")
    for k in ('r_ors','r_davul'):
        t.kur();pg.evaluate("(k)=>{__mk61.ac(k,{ad:'Usta',v:{},p:{tip:'tuccar',seed:'x'}},()=>{});}",k);pg.wait_for_timeout(500)
        try:pg.locator('#mk61 button').last.click(timeout=1500)
        except Exception:pass
        pg.wait_for_timeout(2300);t.sh('oyun_'+k);pg.evaluate("()=>{const e=document.getElementById('mk61');if(e)e.remove();}")
    # çerçeveli eski çizim hiçbir yerde kalmadı: yabancı, tanıdık (eski çizimle kayıtlı), eski kayıt
    r=pg.evaluate("""()=>{const k=[],K0=['osm','saf','kir','mos','leh','ven','ita','alm','fra'],bak=(h,ad)=>{const m=/por\\/([^"]+)\\.jpg/.exec(h);if(m&&!/^(x|z|rol)_/.test(m[1]))k.push(ad+' '+m[1]);};S.ekran='oyun';
      K0.forEach(kul=>[['kiz',22],['kiz',60],['dul',30],['dul',60],['delikanli',24],['tuccar',40],['tuccar',70],['hanci',50],['lord',50],['hukumdar',50],['haydut',30],['reis',40]].forEach(([tip,yas])=>{for(let i=0;i<25;i++)bak(portre({tip,yas,kul,seed:'d'+i+tip}),kul+tip+yas);bak(portre({tip,yas,kul}),'tohumsuz '+kul+tip);}));
      S.kisiler=S.kisiler||[];S.yuz35=S.yuz35||{};S.por34=S.por34||[];K0.forEach(kul=>{const s='tn'+kul+'Ayşe';S.kisiler.push({id:'tn'+kul,ad:'Ayşe',tanis:1,cins:'k',yas:22,kul,sehir:S.sehir});S.yuz35[s+'|'+kul+'_genc_kadin']=kul+'_genc_kadin';bak(portre({tip:'kiz',yas:22,kul,seed:s}),'tanıdık '+kul);const a=portre({tip:'kiz',yas:22,kul,seed:s});if(a!==portre({tip:'kiz',yas:22,kul,seed:s}))k.push('değişken '+kul);
        const e='eski'+kul+'Fatma';S.kisiler.push({id:'eski'+kul,ad:'Fatma',tanis:1,cins:'k',yas:22,kul,sehir:S.sehir});S.por34.push(e);bak(portre({tip:'kiz',yas:22,kul,seed:e}),'eski '+kul);});
      ['e','k'].forEach(c=>K0.forEach(kul=>{for(let i=0;i<9;i++)bak(__cocukImg({yas:9,kul,cins:c,seed:'c'+i}),'çocuk '+kul);}));S.kisiler=S.kisiler.filter(x=>!/^(tn|eski)/.test(x.id));return [...new Set(k)];}""");t.ol('eski çerçeveli çizim kalmadı',not r,[len(r),r[:12]])
    # genel mekânlar
    for c,pn,yol,bek in [(c,pn,y,b) for c,pn,y,b in (('osm','lord',0,'saray_dogu'),('fra','lord',0,'saray_bati'),('alm','han',0,'han_bati'),('alm','pazar',0,'pazar_bati'),('osm','demirci',0,'demirhane'))]:
        r=pg.evaluate("([k,p])=>{const c=Object.keys(CITIES).find(x=>SEHIR_KULTUR(x)===k),e=S.sehir;S.sehir=c;S.mod='sehir';S.aktif=null;S.panel=p;const f=__fon68.resim({});S.sehir=e;return f;}",[c,pn]);t.ol(f'{pn} {c}',r==f'arka/s_{bek}.jpg',r);gor.add('kart/'+r)
    for gun,k,bek in ((60,'osm','s_bozkir_yol'),(340,'alm','s_kervan_kis')):
        r=pg.evaluate("([g,k])=>{const c=Object.keys(CITIES).find(x=>SEHIR_KULTUR(x)===k&&!/^(kahire|sam|kudus|bagdat)$/.test(x)),e=S.gun;S.gun=g;S.aktif={to:c,from:c};const f=__fon68.resim({yol:1});S.aktif=null;S.gun=e;return f;}",[gun,k]);t.ol('yol '+k,r==f'arka/{bek}.jpg',r);gor.add('kart/'+r)
    r=pg.evaluate("()=>{const E=__ol161.YOL.concat(__ol161.OLAY).find(e=>e.id==='rs_kopek');return portre(E.kur().p).includes('z_kopek.jpg');}");t.ol('ıslak köpek',r);gor.add('por/z_kopek.jpg')
    dos=[os.path.relpath(f,K+'/docs') for f in glob.glob(K+'/docs/por/z_*.jpg')+glob.glob(K+'/docs/kart/arka/s_*.jpg')];t.ol(f'{len(dos)} resmin hepsi kullanılıyor',not [f for f in dos if f not in gor],[f for f in dos if f not in gor]);t.ol('eksik dosya yok',not yok,yok[:5])
