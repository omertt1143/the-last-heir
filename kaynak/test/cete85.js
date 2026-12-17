const fs=require('fs');let src=fs.readFileSync('test/bot84.js','utf8').split("const N=+process.argv[2]")[0];
src+=`
(function(){const R=[];
for(let sd=1;sd<=6;sd++){seed=sd*104729;
 click({a:'yeni'});G.S.ad='Ceteci'+sd;click({a:'civ',i:(sd-1)%6});click({a:'dogum',k:['bursa','istanbul','venedik','moskova','tebriz','paris'][sd%6]});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
 const S=G.S;G.hileYap('hepsi');S.acilisK=[];S.ogretici=null;S.hikayeKart=null;S.mod='sehir';S.para=1500;
 const cs=Object.keys(G.CITIES);const log={sd,ele:0,kay:0,duelK:0,duelY:0,soygun:0,soyBasari:0,baskin:0,borc:0,max:0,gunler:[]};let hata=0;
 const pc=(f)=>{try{f();}catch(e){hata++;note('ÇETE '+e.message,(e.stack||'').split('\\n')[1]);}};
 const sahnede=c=>{S.sehir=c;S.mod='sehir';S.panel='arka';S.aktif=null;S.savas=null;S.enc=null;S.mola=null;S.yerOlay=null;S.hikayeKart=null;S.can=Math.max(S.can||100,60);S.cocuklar=[];};
 for(let gun=0;gun<900;gun++){
  const c=cs[Math.floor(rng()*cs.length)];sahnede(c);const Y=S.yeralti||{};const C=()=>S.yeralti&&S.yeralti.cete&&S.yeralti.cete[c];
  pc(()=>{G.render();});
  const L=S.yeralti&&S.yeralti.lider&&S.yeralti.lider[c];
  if(!L){ /* konuş, adam kirala, meydan */
    pc(()=>click({a:'krl',t:'y85',k:'konus'}));
    if(rng()<.6&&S.para>600){pc(()=>click({a:'krl',t:'y85',k:'meydan'}));if(S.duello&&S.duello.tip==='cetelider'){const z=rng()<0.55;pc(()=>G.duelloBitir(z));if(z)log.ele++;else log.duelK++;S.duello=null;}}
  }else{
    if(rng()<.5)pc(()=>{const p=S.para;click({a:'krl',t:'y85',k:'soygun'});log.soygun++;if(S.para>p)log.soyBasari++;});
    if(S.para>2000&&rng()<.4)pc(()=>click({a:'krl',t:'y85',k:'ceteBuyut'}));
  }
  /* küçük kaçakçılık */
  if(rng()<.3){pc(()=>click({a:'krl',t:'y85',k:'kal',g:['barut','afyon','sarap','kitap'][Math.floor(rng()*4)]}));}
  if(rng()<.3&&S.yeralti&&S.yeralti.kacak)pc(()=>click({a:'krl',t:'y85',k:'ksat',g:['barut','afyon','sarap','kitap'][Math.floor(rng()*4)]}));
  if(rng()<.1&&S.para>600)pc(()=>click({a:'krl',t:'y85',k:'borcAl',n:500}));
  if(S.yeralti&&S.yeralti.tefeci&&S.para>S.yeralti.tefeci.ana+S.yeralti.tefeci.faiz+200)pc(()=>click({a:'krl',t:'y85',k:'borcOde'}));
  if(S.para<200&&rng()<.3)S.para+=300; /* çalışıp geçinme */
  const before=Object.keys((S.yeralti||{}).lider||{}).filter(x=>S.yeralti.lider[x]).length;
  for(let k=0;k<1;k++)pc(()=>G.gunIsle());
  const after=Object.keys((S.yeralti||{}).lider||{}).filter(x=>S.yeralti.lider[x]).length;if(after<before)log.kay+=before-after;
  log.max=Math.max(log.max,Math.round(S.para));if(gun%150===149)log.gunler.push([gun+1,Math.round(S.para),after,Math.round((S.yeralti||{}).heat||0)]);
  if(/NaN|undefined/.test(String(S.para))){note('para NaN','gün '+gun);break;}
  pc(()=>{G.render();const h=els['#app'].innerHTML.replace(/data:[^"]+/g,'');const b=h.match(/undefined|NaN|\\[object/);if(b)note('HTML '+b[0]+' arka/'+(UI0()),h.slice(Math.max(0,h.search(/undefined|NaN|\\[object/)-60),h.search(/undefined|NaN|\\[object/)+40));});
 }
 log.son={para:Math.round(S.para),cete:Object.keys(S.yeralti.lider).filter(x=>S.yeralti.lider[x]).length,saygi:S.yeralti.saygi,heat:Math.round(S.yeralti.heat),rutbe:null,hata};R.push(log);
}
R.forEach(l=>console.log(JSON.stringify(l)));
console.log('--- HATALAR ('+Object.keys(errs).filter(k=>k!=='__cur').length+') ---');for(const k in errs){if(k==='__cur')continue;console.log(errs[k].n+'x',k,'|',String(errs[k].x).slice(0,200));}
})();
`;
fs.writeFileSync('test/cete85_run.js',src);
