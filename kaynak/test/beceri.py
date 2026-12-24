from playwright.sync_api import sync_playwright as P
src=open('/home/claude/test/sweep158.py').read();START=src.split("JS='''")[1].split("'''")[0]
q=open('/home/claude/test/bekci.py').read();SET=q.split('SET="""')[1].split('"""')[0]
T=r"""()=>{const bc=window.__bc54,out=[];const hepsi0=()=>{for(const k in bc.B)S.beceri[k]=0;S.bc54.yt={};S.bc54.od={};};
const sec=(ad,n)=>{const [k,t,y]=bc.AD[ad];const L=[];for(let i=0;i<=t+(n>1?5:0);i++)L[i]=(i===t||i===t+5)?y:'-';S.bc54.yt[k]=L;};
const dene=(ad,f,hazir)=>{const r=[];for(const n of [0,1,2]){hepsi0();if(hazir)hazir();if(n)sec(ad,n);let x;try{x=f();}catch(e){x='HATA '+e.message;}r.push(typeof x==='number'?Math.round(x*100)/100:x);}out.push([r[0]!==r[1]?'ok':'AYNI',ad,...r]);};
const pas=(k,f)=>{const r=[];for(const n of [0,500,1000]){hepsi0();S.beceri[k]=n;let x;try{x=f();}catch(e){x='HATA '+e.message;}r.push(typeof x==='number'?Math.round(x*100)/100:x);}out.push([r[0]!==r[2]?'ok':'AYNI','pasif '+k,...r]);};
const R0=Math.random;S.asker.moral=60;S.ordu={azap:20,okcu:20,akinci:20,yeniceri:10};orduSay();S.para=50000;S.sehir='istanbul';
const c='istanbul',uz='izmir' in CITIES?'izmir':Object.keys(CITIES)[5];
pas('binicilik',()=>gunNokta(CITIES.istanbul,CITIES.moskova));pas('denizcilik',()=>{const h=Object.keys(CITIES).find(x=>x!==c&&yolBilgi(x).deniz&&yolBilgi(x).g>5);return yolBilgi(h).g;});
pas('iase',()=>gunlukGider());pas('liderlik',()=>cap());pas('siyaset',()=>{S.mulk=S.mulk||{};S.mulk.edirne={garnizon:50,vergi:'orta',huzur:60};return mulkGelir('edirne');});pas('okculuk',()=>window.__bcSinif('o'));pas('taktik',()=>orduGucHam());pas('zanaat',()=>silahKalite('kilic','dimisk'));
pas('muhendis',()=>window.__bcSur(0));pas('hekimlik',()=>window.__bcKayip());pas('korku',()=>{S.savas=null;savasBaslat({ad:'Test',sayi:40});const d=S.savas.dmoral;S.savas=null;return d;});pas('dovus',()=>{S.duello=null;S.enerji=100;duelloBaslat({tip:'arena',ad:'Ali',hasar:10,ek:0});const d=S.duello.kalan;S.duello=null;return d;});
dene('Talim hocası',()=>orduGucHam());dene('Seçkin birlik',()=>orduGucHam());dene('Hızlı kurulum',()=>1-window.__bcV('Hızlı kurulum'));
dene('Rüzgâr bilir',()=>{const h=Object.keys(CITIES).filter(x=>x!==c&&yolBilgi(x).deniz).sort((a,b)=>yolBilgi(b).g-yolBilgi(a).g)[0];return yolBilgi(h).g;});dene('Liman dostu',()=>{const h=Object.keys(CITIES).find(x=>x!==c&&yolBilgi(x).deniz);return yolBilgi(h).navlun;});
for(const a of ['Yük atı','Büyük heybe','Ağır yük','Geniş ambar'])dene(a,()=>kapasite());dene('Kalabalık ordu',()=>cap());dene('Zengin sofra',()=>moralTavani());dene('Tutumlu',()=>gunlukGider());
const sv=(o,f)=>()=>{S.savas=null;S.asker.moral=60;S.enc=null;savasBaslat(Object.assign({ad:'Kara çetesi',sayi:30},o||{}));const x=f(S.savas);S.savas=null;S.esirSecim=null;return x;};
dene('Titreyen saflar',sv(0,s=>s.dmoral));dene('Nutuk',sv(0,()=>S.asker.moral));dene('Zafer coşkusu',sv(0,()=>{savasBitir('zafer');return S.asker.moral;}));dene('Yağmacı',sv(0,s=>{Math.random=()=>.99;const p=S.para;savasBitir('zafer');Math.random=R0;return S.para-p;}));
dene('Çete avcısı',sv(0,s=>{Math.random=()=>.99;const p=S.para;savasBitir('zafer');Math.random=R0;return S.para-p;}));dene('Avını kovala',sv({sayi:100},s=>{savasBitir('zafer');return S.esirSecim.esir;}));dene('Az çoğu yener',sv({sayi:900},()=>orduGucHam()));dene('Cihangir',sv({sayi:100},()=>{S.itibar=1000;savasBitir('zafer');return S.itibar;}));dene('Destan',sv(0,()=>{S.halkSev=50;savasBitir('zafer');return S.halkSev;}));
dene('Korsan reisi',()=>{S.aktif={tur:'yol',deniz:true,from:c,to:uz,p:.5};S.ordu={azap:30};orduSay();S.savas=null;savasBaslat({ad:'Kara Hasan Reis',sayi:40});savasBitir('zafer');const n=orduSay();S.savas=null;S.esirSecim=null;S.aktif=null;return n;});
dene('Levent',()=>{S.aktif={tur:'yol',deniz:true};S.savas=null;savasBaslat({ad:'Reis',sayi:10});const n=orduGucHam();S.savas=null;S.aktif=null;return n;});
const dl=(f,o)=>()=>{S.duello=null;S.enerji=100;S.aktif=null;duelloBaslat(Object.assign({tip:'arena',ad:'Ali',hasar:20,ek:3},o||{}));const x=f(S.duello);S.duello=null;return x;};
dene('Ağır darbe',dl(d=>d.kalan));dene('Sağlam duruş',dl(d=>d.hasar));dene('Korkunç nam',dl(d=>d.kalan));dene('Hekim çadırı',dl(d=>d.canMax));dene('Kanlı kılıç',dl(d=>{d.gerek=10;d.kalan=5;duelloTur();return d.kalan;}));dene('İkinci nefes',dl(d=>{d.can=10;duelloTur();return d.can;}));dene('Örnek savaşçı',dl(d=>{S.asker.moral=40;duelloBitir(true);return S.asker.moral;}));
const kar=(f)=>()=>{S.para=50000;const g=Object.keys(S.pazar[c]).find(x=>MALLAR[x]&&MALLAR[x].b>10&&S.pazar[c][x]>=0);S.pazar[c][g]=20;S.stok[g]=20;S.maliyet[g]={a:20,t:20};S.alisYer={[g]:{c:'edirne',gun:0,f:1}};S.toptanPrim=0;const p=S.para;f(g);return S.para-p;};
pas('ticaret',kar(g=>sat(g,10)));dene('Çok satan',kar(g=>sat(g,10)));dene('Altın el',()=>{S.bc54.t.altin=null;return kar(g=>sat(g,10))();});dene('Uzak sular',kar(g=>sat(g,10)));
dene('Taht hakkı',()=>{S.sahip=S.sahip||{};S.sahip.edirne='oyuncu';S.mulk={edirne:{garnizon:50,vergi:'orta',huzur:60}};return mesruiyet();});dene('Sağlam sur',()=>mulkSavunma('edirne'));dene('Casus ağı',()=>mulkTehdit('edirne'));dene('Zırh ustası',()=>zirhFiyat(c,'zincir'));dene('Çelik sırrı',()=>silahKalite('kilic','celik'));dene('Usta eli',()=>silahKalite('kilic','demir'));
let OR=80;const kr=(e,f)=>()=>{S.savas=null;S.misillemeSavas=false;S.husumet=0;S.encCete=null;S.gorevler=[];S.bc54.t.ay=null;S.aktif={tur:'yol',from:c,to:'edirne',deniz:false,p:.5};S.ordu={azap:OR};orduSay();let n=0;for(let i=0;i<4000;i++){S.enc=null;S.bc54.t.ay=null;if(karsilasma()&&S.enc&&S.enc.tip==='haydut')n++;}S.enc=null;S.aktif=null;return n;};
dene('Adı yeter',kr());pas('izsurme',kr());OR=22;dene('Teslim bayrağı',kr());OR=3;dene('Kurt izi',kr());
dene('Kaptanıderya',()=>{S.misillemeSavas=false;S.husumet=0;S.gorevler=[];S.aktif={tur:'yol',from:c,to:uz,deniz:true,p:.5};let n=0;for(let i=0;i<4000;i++){S.enc=null;if(karsilasma()&&S.enc)n++;}S.enc=null;S.aktif=null;return n;});
const gun=(h,f,n)=>()=>{h();for(let i=0;i<(n||1);i++){gunIsle();}return f();};
dene('Kuru et',gun(()=>{S.erzakKesir=0;S.stok.bugday=500;for(const g of YEMEKLER)if(g!=='bugday')S.stok[g]=0;S.ordu={azap:100};orduSay();},()=>Math.round(S.stok.bugday-S.erzakKesir),10));
dene('Karanlık ün',gun(()=>{S.korku=80;},()=>S.korku,60));dene('Adil el',gun(()=>{S.halkSev=50;S.gun=Math.ceil(S.gun/30)*30-1;},()=>Math.round(S.halkSev*10)/10));dene('Ders veren',gun(()=>{S.gun=Math.ceil(S.gun/30)*30-1;S.para=1000;S.ordu={};orduSay();S.emlak=[];S.kervanlar=[];S.mulk={};S.hizmet=null;S.atolyeler=[];},()=>S.para));
dene('Söz ustası',()=>{S.lordIliski.bursa=60;render();S.lordIliski.bursa=40;render();return S.lordIliski.bursa;});dene('Halk sesi',()=>{S.halkSev=40;render();S.halkSev=50;render();return S.halkSev;});dene('Kılık değiştir',()=>{S.yeralti=S.yeralti||{};S.yeralti.heat=10;render();S.yeralti.heat=30;render();return S.yeralti.heat;});dene('Baba komutan',()=>{S.ordu={azap:20};orduSay();S.asker.moral=80;render();S.asker.moral=60;render();return S.asker.moral;});
pas('cazibe',()=>{const k=S.kisiler[0];k.gonul=20;render();k.gonul=40;render();return k.gonul;});dene('Bilge',()=>{S.beceri.hitabet=0;S.beceri.bilgi=0;kazan('hitabet',40);return S.beceri.hitabet;});
hepsi0();S.beceri.dovus=300;const a0=S.beceri.dovus;kazan('dovus',4);kazan('dovus',4);kazan('dovus',4);const a1=S.beceri.dovus;kazan('dovus',4);out.push([a1===a0&&S.beceri.dovus>a1?'ok':'YANLIS','sınır yavaşlatır',a0,a1,S.beceri.dovus]);
return out;}"""
with P() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files','--use-gl=swiftshader','--ignore-gpu-blocklist'])
  g=b.new_page(viewport={'width':414,'height':736});lg=[];g.on('pageerror',lambda e:lg.append(str(e)[:200]));g.on('console',lambda m:lg.append(m.text[:200]) if m.type=='error' else None)
  g.goto('file:///home/claude/the-last-heir/docs/index.html');g.wait_for_timeout(900);g.evaluate(START);g.wait_for_timeout(600);g.evaluate("()=>{"+SET+"render();}")
  for r in g.evaluate(T): print(*r)
  print([x for x in lg if 'ERR_' not in x][:8])
  # canli savas
  g.evaluate("()=>{for(const k in window.__bc54.B)S.beceri[k]=1000;S.bc54.yt={};for(const k in window.__bc54.B)S.bc54.yt[k]=['A','B','A','A','B','A','B','A','A','B'];S.duello=null;S.enc=null;S.esirSecim=null;S.ordu={azap:40,okcu:30,akinci:20};orduSay();S.asker.moral=80;S.savas=null;savasBaslat({ad:'Kara çetesi',sayi:120});render();}");g.wait_for_timeout(1500)
  print(g.evaluate("()=>[!!document.getElementById('canliSv'),S.savas&&S.savas.dmoral]"));g.screenshot(path='/tmp/1.png');print([x for x in lg if 'ERR_' not in x][:8])
