#!/usr/bin/env python3
"""Yoldaş sohbetleri (oyun_73), yoldaş sırları ve ana hikâye ekleri (oyun_74, oyun_75), konuşma sahneleri (oyun_68). Kullanım: yoldas.py [en boy]. Resimler /tmp/yl"""
import sys,os,functools,threading,http.server
from playwright.sync_api import sync_playwright
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/yl',exist_ok=True)
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
class S0(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def handle(self):
        try:super().handle()
        except ConnectionError:pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S0,directory=K+'/docs'));threading.Thread(target=sv.serve_forever,daemon=True).start()
BAS=open(K+'/kaynak/test/sweep158.py').read().split("JS='''")[1].split("'''")[0];hata=[];sorun=[]
SR=open(K+'/kaynak/test/hikaye.py').read();HZ=SR.split('HZ="')[1].split('"\n')[0]
SIG="()=>{const o=[],q=(s,ad)=>document.querySelectorAll(s).forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.bottom>innerHeight+1||r.top<-1||r.right>innerWidth+1||r.left<-1))o.push(ad+' '+Math.round(r.top)+'-'+Math.round(r.bottom)+' '+e.textContent.slice(0,30));});q('.tam68 .sfic button,.tam68 p,.tam68 .dust,.tam68 .boy68','olay');return o;}"
KUR="()=>{S.zn67={_son:9999};S.ol161={son:{},gun:9999};S.yl73=null;S.yoldas=[];S.esirSecim=null;}"
def ol(ad,ok,ek=''):
    print(('✓ ' if ok else '✗ ')+ad,ek if not ok else '')
    if not ok:sorun.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=b.new_context(viewport={'width':W,'height':H},has_touch=True,service_workers='block').new_page();pg.set_default_timeout(5000)
    pg.on('pageerror',lambda e:hata.append(str(e)[:300]));pg.on('console',lambda m:hata.append(m.text[:300]) if m.type=='error' else None);pg.on('response',lambda r:hata.append('404 '+r.url) if r.status==404 else None)
    pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html');pg.wait_for_timeout(2500);pg.evaluate(BAS,{})
    for _ in range(4):
        try:pg.get_by_text('Geç',exact=False).first.click(timeout=800)
        except Exception:pass
    sh=lambda a:pg.screenshot(path=f'/tmp/yl/{a}.png');ev=pg.evaluate
    # 1) yazım: kopuk dal, çıkmaz, eksik bölüm
    r=ev("()=>{const Y=__yl73,k=[];let n=0;const bak=(B,ad)=>{if(!B||!B.bas){k.push('yok '+ad);return;}const g=new Set(['bas']);for(const x in B){n++;(B[x][2]||[]).forEach(s=>{if(!B[s[1]])k.push(ad+'/'+x+'→'+s[1]);g.add(s[1]);});if(!B[x][2]&&!B[x][3])k.push('çıkmaz '+ad+'/'+x);}for(const x in B)if(!g.has(x))k.push('ulaşılmaz '+ad+'/'+x);};for(const u in Y.KIM)['al','b1','b2','b3','b4','kus','zafer','yenik'].forEach(b=>bak(Y.KIM[u][b],u+'.'+b));Y.ORTAK.forEach(q=>{const B=Object.assign({},q);delete B.id;bak(B,q.id);});return {k,n};}");ol(f"yoldaş sözlerinde kopuk dal yok ({r['n']} bölüm)",not r['k'],r['k'][:8])
    # 2) her uzmanlık, her bölüm: metin dolu, ekrana sığar
    r=ev("""([HZ,KUR,T])=>{const hz=eval(HZ),kr=eval(KUR),f=eval(T),k=[],Y=__yl73;let n=0;for(const u in Y.KIM){const L=['al','b1','b2','b3','b4','kus','zafer','yenik','k0','k1','k2'];L.forEach(bl=>{hz();kr();S.panel='han';const ad='Kara Halil';if(bl!=='al')S.yoldas=[{ad,uzm:u,ucret:1}];Y.ST().ac={ad,u,b:bl,p:90,uc:1,kul:'osm'};Object.assign(Y.kayit(ad).v,{olu:1});const B=Y.bolum(Y.ST().ac);
      for(const x in B){__ol161.olayBaslat(Y.E,false);if(x!=='bas'){const r=Y.E.sec(x,S.olay161);if(r.devam)Object.assign(S.olay161,r.devam);else{S.olay161=null;S.konusma={ad,anlat:r.anlat,soz:r.soz,chg:r._chg,yer68:'han',p:{tip:'delikanli',seed:'yl'+ad}};}if(/undefined|null|NaN|[{]/.test(r.anlat+r.soz+JSON.stringify(r.devam||''))&&!r.devam)k.push(u+bl+x);}render();n++;const t=f();const dd=document.querySelector('.tam68 .dad2');if(dd&&dd.offsetHeight<20)t.push('ad kırpık');if(t.length)k.push([u,bl,x,t[0]]);if(/undefined|NaN|[{]\\w+[}]/.test(document.querySelector('.tam68').textContent))k.push('boş '+u+bl+x);S.olay161=null;S.konusma=null;}});}return {k,n};}""",[HZ,KUR,SIG]);ol(f"yoldaş sahneleri sığıyor ({r['n']})",not r['k'],r['k'][:6])
    # 3) yeni zincirlerin her cevabı sonuç ekranında da sığar
    r=ev("""([HZ,T])=>{const hz=eval(HZ),f=eval(T),k=[];let n=0;['tepe','kuskanat','kopru','salgin','sahte','mezar','sandik','ninni','oteki','miras','usta','reis'].forEach(a=>{for(const d in __zn67.ZN[a].d){hz();S.zn67={};for(const q in __zn67.ZN)__zn67.basla(q);const N=__zn67.ZN[a].d[d];S.panel=N.yer==='yol'?null:N.yer;for(const x in N.a){const e=N.a[x][3];if(e&&(e.kavga||e.oyun||e.dama))continue;S.zn67[a].d=d;__ol161.olayBaslat(N.E,N.yer==='yol');if(x!=='bas'){const r=N.E.sec(x,S.olay161);if(r.devam)Object.assign(S.olay161,r.devam);else{const o=S.olay161;S.olay161=null;S.konusma={fon:o.fon,yol:o.yol,ad:o.ad,kim:o.kim,p:o.p,anlat:r.anlat,soz:r.soz,chg:[]};}}S.dugun=null;render();n++;const t=f();if(t.length)k.push([a,d,x,t[0]]);S.olay161=null;S.konusma=null;}}});return {k,n};}""",[HZ,SIG]);ol(f"yeni hikâye sahneleri sığıyor ({r['n']})",not r['k'],r['k'][:8])
    # 4) işe alma: gerçek düğme → konuşma → yoldaş
    ev(HZ);ev(KUR);ev("()=>{S.panel='han';S.gun=500;render();}");pg.wait_for_timeout(700)
    ev("()=>{const d=document.createElement('button');d.dataset.a='yoldasTut';d.dataset.i='0';d.id='tt';document.querySelector('#app').appendChild(d);d.click();}");pg.wait_for_timeout(900);sh('1al');ol('işe alırken konuşma açılır',ev("S.olay161&&S.olay161.id==='yl73'&&!S.yoldas.length"))
    p0=ev("S.para");pg.locator('.olsec button').first.click();pg.wait_for_timeout(300);sh('2al');pg.locator('.olsec button').first.click();pg.wait_for_timeout(500);sh('3al');r=ev("[S.yoldas,S.para,S.yl73.k]");ol('yoldaş oldu, parası ödendi',len(r[0])==1 and r[1]==p0-60 and r[2]['Kara Halil']['bag']==6,r)
    # 5) baştan sona: aralıklı konuşunca dört bölüm açılır, sır zinciri başlar, metin yinelenmez
    r=ev("""()=>{const o={};['dovus','izsurme','binicilik','muhendis','hekimlik','iase'].forEach(u=>{S.yoldas=[{ad:'A'+u,uzm:u,ucret:2}];S.yl73=null;S.zn67={_son:9999};const g=[];const Y=__yl73;let gun=S.gun;for(let i=0;i<40;i++){S.gun+=4;S.konusma=null;S.olay161=null;const q=Y.sirada(S.yoldas[0]);if(!q)break;g.push(q[0]);Y.ac('A'+u,false);const a=S.yl73.ac,B=Y.bolum(a);let k='bas',c=0;while(B[k][2]&&B[k][2].length&&c++<9){const L=B[k][2].filter(s=>!s[3]||s[3](Y.kayit(a.ad).v));k=L[Math.floor(Math.random()*L.length)][1];}Y.E.sec(k==='bas'?'_son':k,S.olay161);}S.olay161=null;o[u]=[g.join(' '),S.yl73.k['A'+u].bag,Object.keys(S.zn67).filter(x=>x[0]!=='_').join(),S.yoldas[0].ucret,new Set(g).size===g.length];S.gun=gun;});return o;}""")
    for k,v in r.items():print('  ',k,v)
    ol('dört bölüm de açılır, tekrar yok',all('b4' in v[0] and v[4] for v in r.values()),r);ol('sırlar hikâye başlatır',[r[k][2] for k in ('dovus','izsurme','muhendis','hekimlik')]==['tepe','kuskanat','kopru','salgin'],r)
    # 6) panel düğmesi, hana girince haber, kamp
    ev(HZ);ev(KUR);ev("()=>{S.yoldas=[{ad:'Kara Halil',uzm:'dovus',ucret:1},{ad:'Emine Hatun',uzm:'izsurme',ucret:1}];__yl73.kayit('Kara Halil').bag=30;__yl73.kayit('Emine Hatun').bag=12;UI.sekme='karakter';render();}");pg.wait_for_timeout(400);pg.locator('.m289g button:has-text("Yoldaşlar")').first.click();pg.wait_for_timeout(500);sh('4panel');ol('konuş düğmeleri',pg.locator('button.yl73').count()==2);pg.locator('button.yl73').first.click();pg.wait_for_timeout(900);sh('5b1');ol('panelden sohbet açıldı',ev("S.olay161&&S.yl73.ac.b")=='b1',ev("[S.olay161&&S.olay161.id,S.yl73.ac]"))
    ev(HZ);ev(KUR);ev("()=>{S.yoldas=[{ad:'Emine Hatun',uzm:'izsurme',ucret:1}];__yl73.kayit('Emine Hatun').bag=26;__yl73.kayit('Emine Hatun').b=1;__yl73.kayit('Emine Hatun').son=S.gun-5;S.panel=null;render();S.panel='han';render();}");pg.wait_for_timeout(900);sh('6haber');ol('hanın haber kartı',pg.locator('#dv67').count()==1);pg.click('#dv67 [data-g="1"]');pg.wait_for_timeout(2300);sh('7b2');ol('haberden sohbete',ev("S.olay161&&S.yl73.ac.b")=='b2')
    ev(HZ);ev(KUR);r=ev("()=>{S.yoldas=[{ad:'Kara Halil',uzm:'dovus',ucret:1}];__yl73.kayit('Kara Halil').bag=30;__yl73.kayit('Kara Halil').son=S.gun-9;S.panel=null;S.mod='dunya';S.ordu={azap:20};const to=komsular(S.sehir)[0];S.aktif={tur:'yol',from:S.sehir,to,gun:6,sure:20,p:.5,encAt:9,duraklar:[],durakI:0,gecen:0,durdu:false};let n=0;while(n++<60&&!S.olay161)__rs65.kampSohbet(S.aktif);render();return [n,S.olay161&&S.olay161.id,S.olay161&&S.olay161.yerAd];}");pg.wait_for_timeout(900);sh('8kamp');ol('kampta sohbet',bool(r[1]),r)
    # 7) ana hikâye: ninni 14. günde, öteki varis kabul edince, miras ilanından sonra kendiliğinden başlar; bölümler aşamayı bekler
    r=ev("()=>{S.zn67={};S.aktif=null;S.mod='sehir';S.gun=13;S.varis=null;const d=()=>[!!S.zn67.ninni,!!S.zn67.oteki,!!S.zn67.miras];const a=d();gunIsle();const b=d();S.varis={kabul:true,asama:1,bilgi:{},parca:{}};gunIsle();const c=d();S.zn67.oteki.d='atolye';S.zn67.oteki.g=0;S.panel='demirci';const u1=__zn67.uygun('oteki',false);S.varis.asama=3;const u2=__zn67.uygun('oteki',false);S.varis.bitti=S.gun-3;S.varis.asama=5;gunIsle();const e=d();S.varis=null;return {a,b,c,u1,u2,e};}");ol('ana hikâye bölümleri zamanında başlar',r['a']==[False]*3 and r['b']==[True,False,False] and r['c'][1] and not r['u1'] and r['u2'] and r['e'][2],r)
    for a,d in (('ninni','ses'),('oteki','rahip'),('oteki','karsi'),('oteki','kara'),('miras','son2'),('tepe','yamac'),('kopru','gece'),('mezar','tas'),('sandik','kap'),('sahte','yuz')):
        ev(HZ);ev("([a,d])=>{S.zn67={};for(const q in __zn67.ZN)__zn67.basla(q);S.zn67[a].d=d;const N=__zn67.ZN[a].d[d];S.panel=N.yer==='yol'?null:N.yer;__ol161.olayBaslat(N.E,N.yer==='yol');render();}",[a,d]);pg.wait_for_timeout(1000);sh('s_'+a+'_'+d)
    print('HATA',hata[:6]);print('TEMİZ' if not sorun and not hata else ('SORUN',sorun));b.close()
