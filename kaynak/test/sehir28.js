const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const el={innerHTML:'',style:{setProperty(){}},setAttribute(){}};
const f=new Function('document','window','localStorage','setInterval','clearInterval','setTimeout','clearTimeout',js+';return {sehirZemin,binaSvg,get S(){return S},set S(v){S=v},fresh,scene};');
const G=f({documentElement:{style:{setProperty(){}},dataset:{}},querySelector:()=>el,getElementById:()=>null,addEventListener(){}},{scrollTo(){}},{getItem:()=>null,setItem(){},removeItem(){}},()=>0,()=>{},()=>0,()=>{});
G.S=G.fresh();let o='';['istanbul','venedik','moskova','isfahan','paris','bahcesaray'].forEach((c,i)=>{o+=`<svg x="${(i%2)*330}" y="${Math.floor(i/2)*180}" width="320" height="170" viewBox="0 0 320 170">${G.sehirZemin(c)}${G.binaSvg(c)}</svg>`.replace(/id='(\w+)'/g,`id='$1${i}'`).replace(/url\(#(\w+)\)/g,`url(#$1${i})`);});
fs.writeFileSync('gor/sehir28.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="660" height="540"><style>.blbl{font-size:8px;text-anchor:middle;font-family:Georgia;fill:#2a1d0e}</style>${o}</svg>`);
let s='';['divan','pazar','meyhane','demirhane','liman','koy'].forEach((k,i)=>{s+=G.scene(k).replace('<svg ',`<svg x="${(i%2)*330}" y="${Math.floor(i/2)*150}" width="320" height="140" `).replace(/id='(\w+)'/g,`id='$1${i}'`).replace(/url\(#(\w+)\)/g,`url(#$1${i})`);});
fs.writeFileSync('gor/sahne28.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="650" height="440">${s}</svg>`);
