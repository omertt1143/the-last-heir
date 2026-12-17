const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const el={innerHTML:'',style:{setProperty(){}},setAttribute(){}};let H={};
const f=new Function('document','window','localStorage','setInterval','clearInterval','setTimeout','clearTimeout',js+';return {get S(){return S},set S(v){S=v},adim,gunIsle,fiyat,MALLAR,CITIES,CIVS,dunyaHTML,anaGorunum,sehirZemin,binaSvg,portre,dunyaZemin,atolyeTahmin,ATOLYE_TUR,havuz,ASKERLER};');
const G=f({documentElement:{style:{setProperty(){}},dataset:{}},querySelector:()=>el,getElementById:()=>null,addEventListener:(t,fn)=>H[t]=fn},{scrollTo(){}},{getItem:()=>null,setItem(){},removeItem(){}},()=>0,()=>{},()=>0,()=>{});
const click=d=>{const ds={};for(const k in d)ds[k]=String(d[k]);H.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});};
for(let ci=0;ci<6;ci++){click({a:'yeni'});G.S.ad='T';click({a:'civ',i:ci});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:0});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
 const S=G.S;for(const b of ['han','lord','tuccar','pazar','demirci','atolye','kapi']){click({a:'panelKapat'});click({b});G.anaGorunum();}click({a:'panelKapat'});click({b:'lord'});
 const h=G.havuz(S.sehir);S.para=500;S.itibar=200;click({a:'topla',k:Object.keys(h)[0],n:5});console.log(G.CIVS[ci].ad,S.sehir,'havuz',JSON.stringify(h),'ordu',JSON.stringify(S.ordu));}
const S=G.S;
// sınır geçişi
S.mod='sehir';S.panel=null;S.itibar=0;S.para=500;click({a:'dunyayaCik'});const yab=Object.keys(G.CITIES).find(c=>c!==S.sehir&&require('assert')||true);
const komsu=['bahcesaray','orkapi'].includes(S.sehir)?'edirne':'edirne';click({c:komsu});click({a:'yolaCik'});console.log('nam yokken sınır:',S.son&&S.son.metin);
S.itibar=200;click({a:'yolaCik'});for(let i=0;i<800&&S.aktif;i++){G.adim();if(S.enc)click({a:'encSec',k:S.enc.tip==='haydut'?'ode':'gec'});}console.log('vardı',S.sehir,S.gunluk[1]&&S.gunluk[1].m);
// ekonomi 300 gün
for(let i=0;i<300;i++)G.gunIsle();
const out={};for(const g in G.MALLAR){const r=Object.keys(G.CITIES).map(c=>Math.round(G.fiyat(c,g)));out[g]=Math.min(...r)+'-'+Math.max(...r)+' (b'+G.MALLAR[g].b+')';}console.log(out);
for(const c of ['venedik','viyana','moskova','tebriz','bahcesaray','nurnberg'])console.log(c,Object.keys(G.ATOLYE_TUR).map(t=>t+':'+G.atolyeTahmin(c,t)).join(' '));
// görseller
const w=f=>f.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');
S.mod='dunya';S.aktif=null;S.hedef=null;const dh=G.dunyaHTML();fs.writeFileSync('gor/dunya.svg',w(dh.slice(dh.indexOf('<svg'),dh.indexOf('</svg>')+6)).replace('viewBox="0 0 320 195"','viewBox="0 0 320 195" width="960" height="585"'));
for(const c of ['venedik','viyana','moskova','tebriz'])fs.writeFileSync('gor/s_'+c+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 170" width="480" height="255">${G.sehirZemin(c)}${G.binaSvg(c)}</svg>`);
const pl=[['lord','ven'],['lord','alm'],['lord','mos'],['lord','kir'],['lord','saf'],['kiz','ven'],['kiz','alm'],['kiz','mos']];pl.forEach(([t,k],i)=>fs.writeFileSync(`gor/k${i}.svg`,w(G.portre({tip:t,kul:k,seed:t+k+i})).replace('<svg ','<svg width="200" height="233" ')));
