const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const el={innerHTML:'',style:{setProperty(){}},setAttribute(){}};
const f=new Function('document','window','localStorage','setInterval','clearInterval','setTimeout','clearTimeout',js+';return {savasAlaniSVG,get S(){return S},set S(v){S=v},fresh};');
const G=f({documentElement:{style:{setProperty(){}},dataset:{}},querySelector:()=>el,getElementById:()=>null,addEventListener(){}},{scrollTo(){}},{getItem:()=>null,setItem(){},removeItem(){}},()=>0,()=>{},()=>0,()=>{});
G.S=G.fresh();G.S.ordu={azap:20,okcu:10,akinci:10};G.S.asker.sayi=40;G.S.stok.bugday=20;
for(const a of ['ova','tepe','orman','gecit']){const h=G.savasAlaniSVG({arazi:a,dusman:{sayi:30,ad:'X'},ilk:40,anim:''});const svg=h.slice(h.indexOf('<svg'));fs.writeFileSync('gor/a_'+a+'.svg',svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="640" height="300" '));if(a==='ova')console.log(h.slice(0,300));}
