const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];js=js.replace('function rulerOf(c){','window.__HUK=HUK;function rulerOf(c){');
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},HUK:window.__HUK,CITIES}');
const G=__;
const cs=Object.keys(G.CITIES);let kosuz=[],bosluk=[];
cs.forEach(c=>{const L=G.HUK[c];if(!L){kosuz.push(c+':HUKYOK');return;}
 const last=Math.max(...L.map(r=>r.s)),first=Math.min(...L.map(r=>r.b));
 const S=[...L].sort((a,b)=>a.b-b.b);for(let i=1;i<S.length;i++)if(S[i].b>S[i-1].s+0.01)bosluk.push(c+' '+S[i-1].s+'→'+S[i].b);
 if(first>1550)bosluk.push(c+' başlangıç '+first);
 if(last<1650)kosuz.push(c+' son '+last+' ('+L.length+' hükümdar)');});
console.log('Şehir:',cs.length,'\n1650 öncesi biten:',kosuz.length,'\n',kosuz.join('\n '),'\nBoşluk:',bosluk.length,'\n',bosluk.join('\n '));
