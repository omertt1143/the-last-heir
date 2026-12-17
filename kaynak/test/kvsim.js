const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const el={innerHTML:'',style:{setProperty(){}},setAttribute(){}};
const f=new Function('document','window','localStorage','setInterval','clearInterval','setTimeout','clearTimeout',js+';return {get S(){return S},set S(v){S=v},fresh,pazarKur,kervanKur,gunIsle};');
const G=f({documentElement:{style:{setProperty(){}},dataset:{}},querySelector:()=>el,getElementById:()=>null,addEventListener(){}},{scrollTo(){}},{getItem:()=>null,setItem(){},removeItem(){}},()=>0,()=>{},()=>0,()=>{});
for(const c of ['istanbul','venedik','tebriz','moskova','paris']){let tops=[],kayip=0,sef=0;for(let r=0;r<6;r++){G.S=G.fresh();G.S.ekran='oyun';G.S.civ={k:'osm',ad:'Osmanlı'};G.S.sehir=c;G.pazarKur();G.S.itibar=200;G.S.para=5000;G.kervanKur();const kv=G.S.kervanlar[0];for(let i=0;i<140;i++)G.gunIsle();const k=G.S.kervanlar[0];if(!k)kayip++;else{tops.push(k.top);sef+=k.sefer;}}
console.log(c,'kayıp',kayip,'/6 · 140 günde kâr',tops.join(','),'ort sefer',(sef/Math.max(1,tops.length)).toFixed(1));}
