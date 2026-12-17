const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const el={innerHTML:'',style:{setProperty(){}},setAttribute(){}};
const f=new Function('document','window','localStorage','setInterval','clearInterval','setTimeout','clearTimeout',js+`;S=fresh();S.civ=CIVS[0];S.dogum='bursa';pazarKur();S.ekran='oyun';S.sehir='bursa';
for(const z of [30,200,500,900]){S.beceri.zanaat=z;const sat=[];for(const t in SILAHLAR)for(const m of (madenli(t)?['demir','celik','dimisk']:['demir'])){const R=tarif(t,m);const mal=Math.round(Object.keys(R).reduce((a,x)=>a+R[x]*fiyat('bursa',x),0));const q=silahKalite(t,m);const v=silahFiyat('bursa',{t,q,m});sat.push(t+'/'+m[0]+' q'+q+' '+mal+'→'+v);}console.log('zanaat',z,sat.join(' | '));}
S.aktif={tur:'kilic',silah:'pala',maden:'celik',gun:3,gecen:1,p:.3,sure:9};S.panel='demirci';UI.sekme='harita';const h=anaGorunum();console.log(h.includes('cekic')?'dövme sahnesi var':'YOK');`);
f({documentElement:{style:{setProperty(){}},dataset:{}},querySelector:()=>el,getElementById:()=>null,addEventListener(){}},{scrollTo(){}},{getItem:()=>null,setItem(){},removeItem(){}},()=>0,()=>{},()=>0,()=>{});
