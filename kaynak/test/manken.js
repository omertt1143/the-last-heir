const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const el={innerHTML:'',style:{setProperty(){}},setAttribute(){}};
const f=new Function('document','window','localStorage','setInterval','clearInterval','setTimeout','clearTimeout',js+';return {mankenSVG,oyuncuPortre,get S(){return S},set S(v){S=v},fresh};');
const G=f({documentElement:{style:{setProperty(){}},dataset:{}},querySelector:()=>el,getElementById:()=>null,addEventListener(){}},{scrollTo(){}},{getItem:()=>null,setItem(){},removeItem(){}},()=>0,()=>{},()=>0,()=>{});
G.S=G.fresh();G.S.ad='Ömer';
const sets=[{},{bas:'migfer',govde:'zincir',kiyafet:'kaftan',silah:{t:'kilic',q:50}},{bas:'cicak',govde:'krug',kol:'demirkol',bacak:'dizcek',kiyafet:'samur',silah:{t:'yatagan',q:90}},{bas:'tolga',govde:'pullu',kol:'derikol',kiyafet:'ipek',silah:{t:'balta',q:40}}];
sets.forEach((d,i)=>{Object.assign(G.S.donanim,{bas:null,govde:null,kol:null,bacak:null,silah:null,kiyafet:'entari'},d);fs.writeFileSync(`gor/m${i}.svg`,G.mankenSVG().replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="200" height="312" '));});
G.S.donanim.kiyafet='samur';fs.writeFileSync('gor/op.svg',G.oyuncuPortre('mutlu').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="200" height="233" '));
