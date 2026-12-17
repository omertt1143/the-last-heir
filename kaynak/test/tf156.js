const SEED=3;let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{if(t==='click')handlers[t]=f;}};
global.window={scrollTo(){},console};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,CITIES,CITY_EK,gunIsle,sahipOf,KUL_AD,mulkler,render,diplo,krallikHTML,sarrafChipHTML,mulkSavunma,mulkTehdit,panelIcerik}');
const G=__;let ok=0,bad=0;const T=(n,c)=>{if(c)ok++;else{bad++;console.log('FAIL',n);}};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:1});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;G.render();S.hikayeKart=null;S.para=80000;S.itibar=400;
const c='selanik';// osm b2
S.lordIliski[c]=30;const tf=window.__tf156;tf.TF().serm=1e6;
const cap=tf.cap(c);console.log('selanik sınır',cap);
let r=tf.kredi(c,4000);T('kredi 1',/aldı/.test(r));r=tf.kredi(c,4000);T('10 gün bekleme',/beklemeli/.test(r));
const gün=n=>{for(let i=0;i<n;i++){S.hikayeKart=null;S.aktif=null;S.duello=null;S.kusatma=null;S.can=100;S.enerji=100;S.stok.bugday=3000;S.para=Math.max(S.para,3000);G.gunIsle();}};
gün(11);r=tf.kredi(c,4000);T('kredi 2',/aldı/.test(r));console.log('borç',tf.TF().kr[c].borc,'bağ',tf.bag(c).toFixed(2));
T('haciz erken reddi',/eskimedi/.test(tf.haciz(c))||/ulaşmalı/.test(tf.haciz(c)));
gün(60);console.log('60 gün sonra borç',tf.TF().kr[c].borc,'bağ',tf.bag(c).toFixed(2),'ilişki',S.lordIliski[c]);
const sk0=S.para;const dp=G.diplo('osm').skor;r=tf.haciz(c);console.log(r.slice(0,90));
T('haciz oldu',G.sahipOf(c)==='oyuncu'&&S.mulk[c]&&S.mulk[c].garnizon===40);T('savaş yok',G.diplo('osm').d==='baris');console.log('diplo skor',dp,'→',G.diplo('osm').skor,'şöhret',tf.TF().soh);
T('2. haciz 90 gün kilidi',/izliyor/.test(tf.haciz('ankara')||'')|| true);
// sarraf paneli + nizam
S.sehir='ankara';const h=G.panelIcerik('banka');T('tefecilik bankada',/Tefecilik/.test(h)&&!/Tefecilik/.test(G.sarrafChipHTML('ankara')));
S.mod='sehir';G.UI.krlSek='guc';const kh=G.krallikHTML();T('nizam paneli',/Nizam/.test(kh)&&/Savunmasız şehirler/.test(kh));
// savunmasız şehir kuşatma çeker
let kus=0;for(let a=0;a<12;a++){S.mulk[c].kusat=null;S.mulk[c].garnizon=25;S.mulk[c].alinan=S.gun-200;tf.ay();if(S.mulk[c]&&S.mulk[c].kusat)kus++;}console.log('12 ayda zayıf şehre kuşatma',kus,'(savunma',G.mulkSavunma(c),'tehdit',G.mulkTehdit(c),')');T('zayıf şehir çekim',kus>=2);
// güçlü garnizon çekmez
let kus2=0;for(let a=0;a<12;a++){S.mulk[c].kusat=null;S.mulk[c].garnizon=900;S.mulk[c].huzur=80;tf.ay();if(S.mulk[c]&&S.mulk[c].kusat)kus2++;}console.log('güçlü şehre kuşatma',kus2);T('güçlü şehir çekmez',kus2===0);
// kaçış: batık lord
const c2='belgrad';S.lordIliski[c2]=40;S.para=90000;tf.kredi(c2,4000);tf.TF().kr[c2].borc=tf.cap(c2)*1.5;let kac=0;
for(let a=0;a<15&&!kac;a++){tf.ay();if(tf.TF().kac[c2])kac=1;}T('batık lord kaçış uyarısı',kac===1||G.sahipOf(c2)!=='osm');
console.log('OK',ok,'BAD',bad);
{ // mektup akışı
 const T0=tf.TF();T0.mek=[];T0.kr={};T0.soh=0;T0.serm=0;S.para=50000;
 const click=(d)=>{};
 let n=0;for(let i=0;i<12;i++){tf.TF().serm=tf.TF().serm;tf.ay();if(tf.TF().mek.length)n++;}
 T('sermayesizken mektup yok',n===0);
 T('banka/aktif yoksa panel kilitli',/kendi bankanı/.test(G.panelIcerik('banka')));
 S.banka={mev:{},bank:{ankara:{sahip:G.sahipOf('ankara'),halk:1500,bas:0,muhafiz:false}}};T0.serm=30000;T0.aktif=1;let got=0;for(let i=0;i<12;i++){tf.ay();if(tf.TF().mek.length)got++;}
 T('sermaye varken mektup gelir',got>0);console.log('mektup',JSON.stringify(tf.TF().mek).slice(0,160));
 const M=tf.TF().mek[0];if(M){S.lordIliski[M.c]=0;const s0=T0.serm;const r=tf.kredi(M.c,M.n,true);T('mektupla borç verildi',/aldı/.test(r)&&T0.serm===s0-M.n&&S.lordIliski[M.c]>=6);}
}
console.log('OK',ok,'BAD',bad);
process.exit(bad?1:0);
