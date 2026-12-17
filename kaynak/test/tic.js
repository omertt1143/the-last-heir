const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},fiyat,alis1,satis1,M:MALLAR,C:CITIES,yolBilgi,kapasite,topSat,topAl}');
const G=global.__;
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;console.log('başlangıç para',S.para,'kapasite',G.kapasite());
const gs=Object.keys(G.M).filter(g=>!G.M[g].ozel&&G.M[g].kat!=='hayvan'&&!G.M[g].kap);
const cs=Object.keys(G.C);const res=[];
S.sehir=cs[0];
for(const a of cs){S.sehir=a;for(const b of cs){if(a===b)continue;let d;try{d=G.yolBilgi(b).g;}catch(e){continue;}if(!d||d>12)continue;
 let best=0,bg='';for(const g of gs){const w=G.M[g].w||1;const n=Math.floor(G.kapasite()/w);const fark=G.satis1(b,g)-G.alis1(a,g);const k=fark*n;if(k>best){best=k;bg=g;}}
 res.push({a,b,d,best,gun:best/(d+1),bg});}}
res.sort((x,y)=>x.gun-y.gun);const q=p=>res[Math.floor(res.length*p)];
console.log('rota',res.length,'günlük kâr (kapasite',G.kapasite(),') medyan',Math.round(q(.5).gun),'p90',Math.round(q(.9).gun),'max',Math.round(res[res.length-1].gun),res[res.length-1].a+'→'+res[res.length-1].b,res[res.length-1].bg,'sefer kâr',Math.round(res[res.length-1].best));
const top=res.slice(-400);const cnt={};top.forEach(r=>cnt[r.bg]=(cnt[r.bg]||0)+1);console.log('en iyi 400 rota malları',JSON.stringify(cnt));
console.log(['mucevher','baharat','ipek','sarap','kumas'].map(g=>g+' b='+(G.M[g]&&G.M[g].b)+' w='+(G.M[g]&&G.M[g].w)).join(' | '));
const p=[.5,.75,.9,.95,.99].map(x=>Math.round(q(x).gun));console.log('persentil .5 .75 .9 .95 .99',p.join(','));

function plan(loc,b,g,cap,m,imp){const w=G.M[g].w==null?1:G.M[g].w;const maxn=Math.min(Math.floor(cap/Math.max(w,.25)),imp);
 let cost=0,n=0;const st0=S.pazar[loc][g],st1=S.pazar[b][g];
 for(let i=0;i<maxn;i++){const a=G.alis1(loc,g);if(cost+a>m)break;cost+=a;S.pazar[loc][g]-=1;n++;}
 let rev=0;for(let i=0;i<n;i++){rev+=G.satis1(b,g);S.pazar[b][g]+=1;}
 S.pazar[loc][g]=st0;S.pazar[b][g]=st1;cost-=cost*G.topAl(cost);rev+=rev*G.topSat(rev);return {n,k:rev-cost};}
function sim(days,cap,mon0,imp){let m=mon0,t=0,loc=cs[Math.floor(Math.random()*cs.length)];
 while(t<days){S.sehir=loc;let best=null;
  for(const b of cs){if(b===loc)continue;let d;try{d=G.yolBilgi(b).g;}catch(e){continue;}if(!d||d>8)continue;
   for(const g of gs){const r=plan(loc,b,g,cap,m,imp);if(r.k>0&&(!best||r.k/(d+1)>best.k/(best.d+1)))best={b,g,k:r.k,d};}}
  if(!best)break;m+=best.k;t+=best.d+1;loc=best.b;}
 return m;}
for(const [cap,imp,m0,tic] of [[25,200,340,0],[150,400,340,0],[150,400,5000,0],[150,400,5000,200],[300,600,20000,200]]){S.beceri.ticaret=tic;const R=[];for(let i=0;i<10;i++)R.push(sim(30,cap,m0,imp));R.sort((a,b)=>a-b);console.log('kap',cap,'başl',m0,'ticaret',tic,'30 gün: kâr/gün medyan',Math.round((R[5]-m0)/30),'max',Math.round((R[9]-m0)/30));}
