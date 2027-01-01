#!/usr/bin/env python3
"""Davet kartı, küçük oyunlu karşılaşmalar, dama ve uzun hikâyeler (oyun_64..67): hepsi tarayıcıda açılıyor mu, sığıyor mu, her dal bir yere varıyor mu. Kullanım: hikaye.py [en boy]. Resimler /tmp/hk"""
import sys,os,functools,threading,http.server
from playwright.sync_api import sync_playwright
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/hk',exist_ok=True)
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
class S0(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
BAS=open(K+'/kaynak/test/sweep158.py').read().split("JS='''")[1].split("'''")[0];hata=[];sorun=[]
HZ="()=>{if(window.__yt78)__yt78.kapali=1;S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.ogretici=null;S.enc=null;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=50000;S.itibar=5000;S.gun=Math.max(S.gun,400);S.sehir='istanbul';S.konusma=null;S.olay161=null;S.dv67=null;S.duello=null;S.dugun=null;S.aktif=null;S.can=100;S.mod='sehir';S.panel=null;S.kira={c:'istanbul',bit:99999};UI.sekme='harita';S.cins='erkek';S.yasBaz=20;S.namT170=99;S.es=null;}"
SIG="()=>{const o=[],q=(s,ad)=>document.querySelectorAll(s).forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.bottom>innerHeight+1||r.top<-1||r.right>innerWidth+1||r.left<-1))o.push(ad+' '+Math.round(r.top)+'-'+Math.round(r.bottom)+' '+e.textContent.slice(0,30));});q('.tam68 .sfic button,.tam68 p,.tam68 .dust','olay');q('#dv67,#dv67 button','davet');q('#dm66 button,#dm66 p','dama');return o;}"
def ol(ad,ok,ek=''):
    print(('✓ ' if ok else '✗ ')+ad,ek if not ok else '')
    if not ok:sorun.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None,args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=b.new_context(viewport={'width':W,'height':H},has_touch=True,service_workers='block').new_page()
    pg.on('pageerror',lambda e:hata.append(str(e)[:300]));pg.on('console',lambda m:hata.append(m.text[:300]) if m.type=='error' else None)
    pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(2500);pg.evaluate(BAS,{});pg.add_style_tag(content='#ov{display:none!important}')  # menüdeki soru sahnelerin üstüne açılmasın
    for _ in range(4):
        try:pg.get_by_text('Geç',exact=False).first.click(timeout=1000)
        except Exception:pass
    sh=lambda a:pg.screenshot(path=f'/tmp/hk/{a}.png')
    # 1) bütün zincirler, bütün cevaplar: motor üstünden
    r=pg.evaluate("""()=>{const Z=__zn67.ZN,k=[];let n=0;for(const a in Z){for(const d in Z[a].d){const N=Z[a].d[d];for(const x in N.a){const y=N.a[x],e=y[3];n++;(y[2]||[]).forEach(s=>{if(!N.a[s[1]])k.push(a+'/'+d+'/'+x+' -> '+s[1]);});
      if(e){if(e.git&&e.git!=='son'&&!Z[a].d[e.git])k.push('git '+e.git);['dama','kavga','oyun'].forEach(t=>{const L=e[t]&&(t!=='kavga'?e[t].slice(1):[e[t].w,e[t].l]);(L||[]).forEach(q=>{if(!N.a[q])k.push(d+' '+q);});});}
      if(a!=='sir99'&&!['reis85','es88','vz89'].includes(N.yer)/* sir99 kendi kapanır (entrika99); oyuncunun açtığı sohbet: cevap sohbeti bitirir; sınaması reis, esir88, vezir89 */&&!y[2]&&!(e&&(e.git||e.gitf||e.dama||e.kavga||e.oyun)))k.push('çıkmaz '+a+'/'+d+'/'+x);}}}return {k,n};}""")
    ol(f"zincirlerde kopuk dal yok ({r['n']} bölüm)",not r['k'],r['k'])
    r=pg.evaluate("""(HZ)=>{const hz=eval(HZ),k=[];let n=0;['erkek','kadin'].forEach(cins=>{for(const a in __zn67.ZN)for(const d in __zn67.ZN[a].d){if(a==='reis99'/* kişisini haydutbas99 doldurur */||['reis85','es88','vz89'].includes(__zn67.ZN[a].d[d].yer))continue;hz();S.cins=cins;S.zn67={};for(const q in __zn67.ZN){__zn67.basla(q).d='son';S.zn67[q].v.iyi=3;S.zn67[q].v.dost=1;}Object.assign(S.zn67.vezirlik.v,{vz:'Vezir',lord:'Bey'});/* oyunda vezir sohbeti doldurur */const z=S.zn67[a];/* hikâyeler birbirinin değişkenini okur: hepsi sırayla kurulur */if(a==='hanci'&&d!=='goz'){__zn67.ZN.hanci.d.goz.a.kal[3].is(z.v);}z.d=d;if(a==='at')z.v.adi='Rüzgâr';const N=__zn67.ZN[a].d[d];
       for(const x in N.a){const o=Object.assign(N.E.kur());let r;try{const e=N.a[x][3];if(e&&(e.dama||e.kavga||e.oyun))continue;S.es=null;r=N.E.sec(x,o);}catch(e){k.push(a+d+x+' '+e.message);continue;}S.dugun=null;n++;const t=[o.ad,o.kim,o.anlat,o.soz,r.anlat,r.soz,r.devam&&r.devam.anlat,r.devam&&r.devam.soz,N.davet&&__zn67.V(N.davet,z.v)].join(' ')+JSON.stringify((r.devam||{}).sec||'');if(/[{]\\w+[}]|undefined|null|NaN/.test(t))k.push(a+'/'+d+'/'+x+': '+(/.{20}([{]\\w+[}]|undefined|null|NaN).{10}/.exec(t)||[t.slice(0,80)])[0]);S.mod='sehir';z.d=d;}}});hz();S.zn67={};return {k,n};}""",HZ)
    ol(f"zincir metinleri dolu ({r['n']})",not r['k'],r['k'][:8])
    # 2) davet kartı
    pg.evaluate(HZ);pg.evaluate("()=>{S.panel='han';const z=__zn67.basla('hanci');const n=__zn67.ZN.hanci.d.goz;__zn67.cagir(n.E,false,{davet:__zn67.V(n.davet,z.v)});render();}");pg.wait_for_timeout(2500);sh('1davet');ol('davet kartı',pg.locator('#dv67').count()==1);t=pg.evaluate(SIG);ol('davet sığıyor',not t,t)
    pg.click('#dv67 [data-g="1"]');pg.wait_for_timeout(500);sh('2yuru');pg.wait_for_timeout(1800);sh('3goz');ol('konuşma açıldı',pg.locator('.tam68').count()==1);t=pg.evaluate(SIG);ol('konuşma sığıyor',not t,t)
    pg.locator('.olsec button').first.click();pg.wait_for_timeout(300);sh('4goz')
    # "Şimdi değil": olay kaybolmaz
    pg.evaluate(HZ);pg.evaluate("()=>{S.zn67={};S.panel='han';const z=__zn67.basla('hanci');const n=__zn67.ZN.hanci.d.goz;__zn67.cagir(n.E,false,{});render();}");pg.wait_for_timeout(300);pg.click('#dv67 [data-g="0"]');ol('geçince hikâye bekliyor',pg.evaluate("!S.dv67&&!S.olay161&&S.zn67.hanci.d==='goz'"))
    # 3) dama: kur, oyna, kazan ve kaybet
    r=pg.evaluate("""()=>{const D=__dama66;let kz=0,t0=performance.now(),mx=0;for(let g=0;g<4;g++){let b=D.kur(),s=1,n=0;while(n++<200){const L=D.hamleler(b,s);if(!L.length){if(s<0)kz++;break;}const q=performance.now(),h=s>0?L[Math.floor(Math.random()*L.length)]:D.sec(b,-1,3);mx=Math.max(mx,performance.now()-q);b=D.oyna(b,h);s=-s;}}return {kz,mx:Math.round(mx)};}""")
    ol('dama: yapay zekâ rastgele oynayanı yener, hamlesi çabuk',r['kz']==0 and r['mx']<1500,r);print('  ',r)
    for sonuc in (1,0):
        pg.evaluate(HZ);pg.evaluate("()=>{S.zn67={};S.panel='han';const z=__zn67.basla('hanci');__zn67.ZN.hanci.d.goz.a.kal[3].is(z.v);z.d='baba';__zn67.cagir(__zn67.ZN.hanci.d.baba.E,false,{dogrudan:1});render();}");pg.wait_for_timeout(200);pg.locator('[data-k="iste"]').first.click();pg.wait_for_timeout(200);pg.locator('[data-k="oyna"]').click();pg.wait_for_timeout(400)
        if sonuc:
            pg.click('#dm66 [data-i="40"]');pg.click('#dm66 .hd');pg.wait_for_timeout(1500);sh('5dama');t=pg.evaluate(SIG);ol('dama sığıyor',not t,t);ol('rakip oynadı',pg.evaluate("[...__dama66.D.b].slice(8,24).some(x=>x===0)"))
        pg.evaluate(f"__dama66.D.bitir({sonuc})");pg.click('#dm66 [data-d="tamam"]');pg.wait_for_timeout(400);sh(f'6dama{sonuc}');ol('dama sonucu '+str(sonuc),pg.evaluate(f"S.zn67.hanci.d==='{'son' if sonuc else 'kacis'}'&&!!S.es==={'true' if sonuc else 'false'}"),pg.evaluate("[S.zn67.hanci.d,S.es]"))
        t=pg.evaluate(SIG);ol('sonuç sığıyor',not t,t)
    # 4) yolda kavga: yenilince en yakın handa uyanma, arama, kavuşma
    for z in (1,0):
        pg.evaluate(HZ);pg.evaluate("()=>{S.zn67={};const z=__zn67.basla('hanci');__zn67.ZN.hanci.d.goz.a.kal[3].is(z.v);z.v.kacti=1;z.d='peste';z.g=S.gun-3;const to=komsular(S.sehir)[0];S.panel=null;S.mod='dunya';S.aktif={tur:'yol',from:S.sehir,to,gun:6,sure:20,p:.8,encAt:.5,duraklar:[],durakI:0,gecen:0,durdu:true};window.__to=to;karsilasma();render();}");pg.wait_for_timeout(500);ol('peşindekiler yolda çıktı',pg.evaluate("S.olay161&&S.olay161.id")=='zn_hanci_peste')
        sh('7peste');pg.set_default_timeout(4000);pg.locator('[data-k="kavga"]').first.click();pg.wait_for_timeout(500);ol('kavga başladı',pg.evaluate("!!S.duello"))
        pg.evaluate("(z)=>{S.duello.bitti=true;S.duello.zafer=!!z;duelloKapat();}",z);pg.wait_for_timeout(500);d=pg.evaluate("[S.zn67.hanci.d,S.sehir,S.panel,S.can,!!S.aktif,window.__to]");pg.wait_for_timeout(1500);sh(f'8kavga{z}');ol(f'kavga sonu {z}',d[0]==('yeniev' if z else 'uyan') and (z or (d[1]==d[5] and d[2]=='han' and not d[4])),d)
    pg.evaluate("()=>{S.konusma=null;render();}");pg.wait_for_timeout(900);sh('9uyan');ol('handa uyanış sahnesi',pg.evaluate("S.olay161&&S.olay161.id")=='zn_hanci_uyan',pg.evaluate("[S.olay161&&S.olay161.id,S.panel,S.dv67]"))
    # 5) rastgele karşılaşmalar: her biri açılır, sığar, her cevabı çalışır
    r=pg.evaluate("""(HZ)=>{const hz=eval(HZ),O=__ol161,k=[];let n=0;const T=O.OLAY.concat(O.YOL).filter(e=>/^rs_/.test(e.id));T.forEach(E=>{const gez=(o,der)=>{(o.sec||[]).forEach(s=>{const q=JSON.parse(JSON.stringify(o));let r;try{r=E.sec(s[1],q)||{};}catch(e){k.push(E.id+' '+s[1]+' '+e.message);return;}n++;const t=JSON.stringify([q.anlat,q.soz,r.anlat,r.soz,r.devam&&r.devam.anlat]);if(/undefined|NaN|[{]\\w+[}]/.test(t))k.push(E.id+' metin '+t.slice(0,90));if(r.devam&&der<4)gez(Object.assign({},q,r.devam),der+1);});};hz();document.querySelectorAll('#mn61').forEach(e=>e.remove());try{gez(E.kur(),0);}catch(e){k.push(E.id+' '+e.message);}});hz();return {k,n,t:T.length};}""",HZ)
    ol(f"karşılaşmalar ({r['t']} olay, {r['n']} cevap)",not r['k'],r['k'][:8])
    pg.reload();pg.wait_for_timeout(2500);pg.evaluate(BAS,{});pg.add_style_tag(content='#ov{display:none!important}')  # menüdeki soru sahnelerin üstüne açılmasın
    for _ in range(4):
        try:pg.get_by_text('Geç',exact=False).first.click(timeout=1000)
        except Exception:pass
    ids=pg.evaluate("__ol161.OLAY.concat(__ol161.YOL).filter(e=>/^(rs|zn)_/.test(e.id)).map(e=>e.id)");tas=[]
    for i in ids:
        pg.evaluate(HZ);pg.evaluate("(i)=>{S.zn67={};for(const a in __zn67.ZN){const z=__zn67.basla(a);if(a==='hanci')__zn67.ZN.hanci.d.goz.a.kal[3].is(z.v);}const E=__ol161.OLAY.concat(__ol161.YOL).find(e=>e.id===i);S.panel='han';__ol161.olayBaslat(E,false);render();}",i);t=pg.evaluate(SIG)
        if t:tas.append((i,t[:2]))
    ol(f'{len(ids)} sahnenin açılışı sığıyor',not tas,tas[:6]);sh('10rs')
    for i in ('zn_at_iz','zn_casus_yol','zn_nefer_ates','zn_nefer_yil','zn_rakip_bilek','zn_casus_mektup'):
        pg.evaluate(HZ);pg.evaluate("(i)=>{S.zn67={};for(const a in __zn67.ZN)__zn67.basla(a);const E=__ol161.OLAY.concat(__ol161.YOL).find(e=>e.id===i);S.panel='han';__ol161.olayBaslat(E,false);render();}",i);pg.wait_for_timeout(1300);sh('z_'+i)
    # hikâyedeki küçük oyun: açılır, sonucu hikâyeyi ilerletir
    pg.evaluate(HZ);pg.evaluate("()=>{S.zn67={};__zn67.basla('rakip');S.panel='arena';__ol161.olayBaslat(__zn67.ZN.rakip.d.bilek.E,false);render();}");pg.wait_for_timeout(300);pg.locator('.olsec button').first.click();pg.wait_for_timeout(800);ol('hikâyeden küçük oyun açıldı',pg.evaluate('__mk61.acik()'));pg.click('#mk61 .ka button');pg.evaluate('__mk61.D.son=1');pg.wait_for_timeout(2500);ol('sonucu hikâyeyi ilerletti',pg.evaluate("S.zn67.rakip.d==='dedi'&&!!S.konusma"))
    # mesajlaşma görünüşü: tanıdık kadınla ve lordla yüz yüze
    pg.evaluate(HZ);pg.evaluate("()=>{const k=S.kisiler.find(k=>k.cins==='k');k.tanis=true;k.sehir='istanbul';k.gonul=40;const F=__fl54,w=F.kim('k:'+k.id);F.sahneAc(w);F.ac({m:'kisi',key:w.key,yer:'y'});}");pg.wait_for_timeout(3500);sh('11kadin');pg.locator('#fl54 .op').first.click();pg.wait_for_timeout(4500);sh('12kadin');pg.evaluate("()=>{__fl54.kapat();S.konusma=null;S.panel='lord';__sb63.ac('lord','istanbul');}");pg.wait_for_timeout(4500);sh('13lord')
    print('HATA',hata[:6]);print('TEMİZ' if not sorun and not hata else ('SORUN',sorun))
