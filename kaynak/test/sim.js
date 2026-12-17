const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const el={innerHTML:'',style:{setProperty(){}},setAttribute(){}};let H={};
const f=new Function('document','window','localStorage','setInterval','clearInterval','setTimeout','clearTimeout','console',js+';return {get S(){return S},set S(v){S=v},adim,nam,cap,orduSay,havuz,topla,fresh,CIVS,pazarKur,CITIES,ROADS,gunSayisi,gunlukGider,NAM,UI};');
const G=f({documentElement:{style:{setProperty(){}},dataset:{}},querySelector:()=>el,getElementById:()=>null,addEventListener:(t,fn)=>H[t]=fn},{scrollTo(){}},{getItem:()=>null,setItem(){},removeItem(){}},()=>0,()=>{},()=>0,()=>{},console);
const click=d=>{const ds={};for(const k in d)ds[k]=String(d[k]);H.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});};
click({a:'yeni'});G.S.ad='Bot';click({a:'civ',i:0});click({a:'dogum',k:'edirne'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:0});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;S.para=300;let savas=0,trip=0,yen=0;const lv=[];let son=0;
for(let r=0;r<3000&&G.nam()<5;r++){
 // şehirde: asker topla, erzak al
 if(S.mod==='sehir'){S.para=Math.max(S.para,5000);click({b:'lord'});for(const t of ['akinci','okcu','azap']){for(let k=0;k<20;k++){if(G.orduSay()>=G.cap())break;click({a:'topla',k:t,n:5});}}click({a:'panelKapat'});
  click({b:'pazar'});if(G.orduSay()&&S.para>50)click({a:'erzakAl'});click({a:'panelKapat'});click({a:'dunyayaCik'});}
 const kom=G.ROADS.filter(x=>x.includes(S.sehir)).map(x=>x[0]===S.sehir?x[1]:x[0]);click({c:kom[r%kom.length]});
 if(S.para<Math.ceil(G.gunSayisi(S.sehir,S.hedef)*G.gunlukGider())){S.para+=0;}
 click({a:'yolaCik'});trip++;
 for(let i=0;i<1000&&S.aktif;i++){G.adim();if(S.enc){if(S.enc.tip==='haydut'){if(S.asker.sayi){click({a:'encSec',k:'savas'});savas++;let k=0;while(S.savas&&!S.savas.bitti&&k++<5)click({a:'emir',i:S.ordu.akinci||S.ordu.sipahi?0:2});if(S.savas.sonuc!=='zafer')yen++;click({a:'savasKapat'});if(S.esirSecim)click({a:'esir',k:'fidye'});}else click({a:'encSec',k:'ode'});}else click({a:'encSec',k:'gec'});}}
 if(!S.aktif&&S.mod==='dunya'&&S.hedef){/* para yetmedi */S.para+=50;click({a:'sehreDon'});}
 const n=G.nam();if(n>son){lv.push(`nam ${n} (${G.NAM[n].ad}): yolculuk ${trip}, savaş ${savas}, oyun günü ${S.gun}, ordu ${G.orduSay()}, para ${S.para}`);son=n;}
}
console.log(lv.join('\n'));console.log('son: itibar',S.itibar,'savaş',savas,'yenilgi',yen,'yolculuk',trip,'gün',S.gun,'para',S.para,'ordu',JSON.stringify(S.ordu));
