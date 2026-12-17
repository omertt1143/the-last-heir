const fs=require('fs');let src=fs.readFileSync('test/bot84.js','utf8').split("const N=+process.argv[2]")[0];
src+=`
(function(){seed=5;click({a:'yeni'});G.S.ad='E';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
const S=G.S;S.acilisK=[];S.ogretici=null;S.hikayeKart=null;S.aktif=null;S.enc={tip:'haydut',ad:'X',sayi:10,metin:'t'};let ok=true;try{G.render();}catch(e){ok=false;}
console.log(ok&&!S.enc?'TAMAM enc yetim temizlendi':'SORUN enc');})();`;
fs.writeFileSync('/tmp/enc88.js',src);
