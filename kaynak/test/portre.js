const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const el={innerHTML:'',style:{setProperty(){}},setAttribute(){}};
const f=new Function('document','window','localStorage','setInterval','clearInterval','setTimeout','clearTimeout',js+';return {portre,savasAlaniSVG,ruyaSvg,get S(){return S},set S(v){S=v},fresh,CIVS,pazarKur};');
const G=f({documentElement:{style:{setProperty(){}},dataset:{}},querySelector:()=>el,getElementById:()=>null,addEventListener(){}},{scrollTo(){}},{getItem:()=>null,setItem(){},removeItem(){}},()=>0,()=>{},()=>0,()=>{});
const ns=s=>s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="240" height="280" ');
const L=[['kiz','a1','notr'],['kiz','bzz','mutlu'],['kiz','c33','utangac'],['dul','d4','notr'],['lord','bursalord','notr'],['delikanli','x9','mutlu'],['hanci','konyahanci','notr'],['padisah','kanuni-suleyman','notr'],['tuccar','t1','kizgin']];
L.forEach(([t,s,r],i)=>fs.writeFileSync(`gor/p${i}.svg`,ns(G.portre({tip:t,seed:s,ruh:r}))));
G.S=G.fresh();G.S.ordu={azap:20,okcu:10,akinci:10};G.S.asker.sayi=40;
fs.writeFileSync('gor/savas.svg',G.savasAlaniSVG({arazi:'tepe',dusman:{sayi:30},ilk:40,anim:''}).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="640" height="300" '));
