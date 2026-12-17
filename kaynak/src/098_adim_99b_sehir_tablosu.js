/* ================= ADIM 99b: şehir tablosu ================= */
(function(){
if(typeof window==='undefined'||!window.__anit99||!window.__anit99.Y||window.__anit99.C)return;window.__anit99.C=1;
const {R,P,KB,ONION,SPIRE,WIN,CREN,MN,GD}=window.__anit99.K;const {S,dg,tp,kl,cm,ku,og,go}=window.__anit99.Y;
const f=n=>Math.round(n*10)/10;
const mn=(h,c,cap,w)=>o=>MN(0,h,o,c||'#efe8d8',cap||'#7a8aa0',w||3,2);
const yurtlar=(...x)=>x.map(d=>[S.yurt,d,.9]);
const kz=(extra)=>Object.assign({n:4,roof:'cone'},extra);
const Tn={
 istanbul:[[S.suley,-108,.7],[S.ayasofya,-14,.92],[S.galata,86,.9]],
 edirne:[[cm({r:17,mn:[[-34,76,3],[34,76,3]]}),-6,.95],[cm({r:9,c:'#6a8a8a',mn:[[-18,42,3]]}),92,.85]],
 selanik:[[ku({w:26,h:22,c:'#b0583e',roof:'dome',rf:'#a07a5a'}),-86,1],[cm({r:10,c:'#6a8a7a',mn:[[-20,40,2]]}),-28,.9],[ku({w:20,h:42,c:'#efe8d8',roof:'cren',rf:'#c9bfa8',win:3}),48,1],[kl({w:44,h:12,c:'#d8cdb0',n:3,roof:'flat'}),98,.8]],
 belgrad:[[kl({w:82,h:16,c:'#b8a888',n:5,roof:'flat',hill:24,hc:'#7a8a52',keep:[14,44]}),-6,1],[ku({w:16,h:40,c:'#b8a888',roof:'cren'}),72,.9],[cm({r:9,mn:[[-18,38,2]]}),-92,.9]],
 bursa:[[dg(120,52,'#8f9fb8',1),-10,1],[S.ulu,-4,.95],[ku({w:12,h:16,c:'#2f9a8a',roof:'dome',rf:'#2f9a8a'}),-100,.95]],
 izmir:[[kl({w:70,h:14,c:'#b8a888',n:4,roof:'flat',hill:30,hc:'#8a8a5a'}),-30,1],[cm({r:11,c:'#6a8aa0',mn:[[-22,44,2]]}),62,.9]],
 ankara:[[kl({w:96,h:20,c:'#8f8068',n:6,roof:'flat',hill:34,hc:'#8a7a58',keep:[16,48]}),-4,.95],[cm({r:9,mn:[[-18,40,2]]}),-102,.85]],
 konya:[[S.mevlana,6,.98],[cm({r:12,c:'#5a8aa0',mn:[[-24,48,2]]}),-88,.85]],
 halep:[[S.halep,-12,.9]],
 budin:[[kl({w:62,h:14,c:'#cfc0a0',n:3,roof:'cone',rc:'#a8502e',hill:24,hc:'#7a8a52'}),-24,1],[ku({w:12,h:46,c:'#d8cba8',roof:'tent',rf:'#b8683c',win:3}),44,.9],[mn(50),92,.9]],
 venedik:[[S.sanmarco,-24,.95],[S.campanile,36,.88],[S.ducale,100,.88]],
 zara:[[ku({w:26,h:30,c:'#d5c6a2',roof:'dome',rf:'#a8582e'}),-50,1],[ku({w:12,h:56,c:'#d5c6a2',roof:'cone',rf:'#a8582e',win:3}),22,1],[kl({w:40,h:12,c:'#d8cdb0',n:2,roof:'flat'}),84,.8]],
 kandiye:[[kl({w:58,h:16,c:'#c9bc9a',n:4,roof:'flat'}),-44,1],[o=>R(-2,-48,4,48,'#d8d0bc')+P('M-4 -48 h8 l-1 -6 l-3 2 l-3 -2Z','#e8c25a'),50,1],[ku({w:16,h:28,c:'#e0d4b4',roof:'cone',rf:'#a8582e'}),92,.9]],
 viyana:[[S.stephan,-4,.85],[ku({w:14,h:34,c:'#d8cba8',roof:'dome',rf:'#5a8a6a'}),84,.9]],
 prag:[[kl({w:60,h:14,c:'#e8dcc0',n:3,roof:'cone',rc:'#a8502e',hill:18,hc:'#7a8a52'}),-92,.8],[go({nw:50,nh:30,tw:[[-15,12,58,'sp'],[15,12,58,'sp']],fl:[0,30]}),-14,.95],[ku({w:14,h:42,c:'#b8a88a',roof:'tent',rf:'#4a5a5a'}),70,.9]],
 nurnberg:[[kl({w:82,h:18,c:'#c0b090',n:4,roof:'cone',rc:'#b5502e',hill:30,hc:'#8a7a58',keep:[16,46],kr:'#b5502e'}),-14,1],[go({nw:34,nh:22,tw:[[-9,9,48,'sp'],[9,9,48,'sp']]}),94,.8]],
 moskova:[[ku({w:11,h:64,c:'#efe6d2',roof:'onion',rf:'#d4a84b'}),-88,.9],[S.basil,-6,1],[ku({w:13,h:46,c:'#a8452e',roof:'tent',rf:'#2f8a5a',clock:1,win:1}),74,.95]],
 novgorod:[[kl({w:56,h:14,c:'#a8452e',n:3,roof:'tent',rc:'#2f6a4a'}),-84,.9],[og({w:46,h:24,d:[[-14,6,12,'#9aa6b0'],[0,9,17,'#d4a84b'],[14,6,12,'#9aa6b0'],[-7,5,11,'#9aa6b0'],[7,5,11,'#9aa6b0']]}),0,1],[ku({w:10,h:42,c:'#efe6d2',roof:'onion',rf:'#2f6a5a'}),62,1]],
 smolensk:[[kl({w:96,h:16,c:'#b8523a',n:5,roof:'tent',rc:'#2f6a4a',hill:16,hc:'#6a8a4a'}),0,.95],[og({w:40,h:26,d:[[-10,6,12,'#2a5aa8'],[0,9,17,'#d4a84b'],[10,6,12,'#2a5aa8']]}),-4,1]],
 bahcesaray:[[dg(80,34,'#9a8a6a'),-10,1],[S.hansaray,0,.92]],
 orkapi:[[o=>P('M-52 0 L-46 -26 L46 -26 L52 0Z','#a89a72')+P('M-10 0 V-16 Q0 -30 10 -16 V0Z','#241810',0)+CREN(-46,-26,92,'#a89a72',14)+R(-52,-34,14,34,'#a89a72')+R(38,-34,14,34,'#a89a72')+CREN(-52,-34,14,'#a89a72',3)+CREN(38,-34,14,'#a89a72',3),0,1],...yurtlar(-92,92)],
 saraycik:[[ku({w:16,h:24,c:'#c8a878',roof:'dome',rf:'#2f8aa8'}),0,1],[mn(40,'#e0d4b4','#2f8aa8'),24,1],...yurtlar(-70,-48,52,78)],
 hacitarhan:[[kl({w:72,h:16,c:'#efe6d2',n:4,roof:'tent',rc:'#2f6a5a',keep:[12,38]}),-18,1],[cm({r:9,mn:[[-18,40,2]]}),80,.9],...yurtlar(-100)],
 tebriz:[[dg(120,48,'#9a8a7a',1),0,1],[S.ark,44,.95],[cm({r:12,c:'#1f9ab0',body:'#3a9ab8',mn:[[-22,52,2]]}),-52,.95]],
 kazvin:[[S.talar,-6,.95],[cm({r:10,c:'#2fa0c0',body:'#e8d8b0',mn:[[-18,48,2]]}),86,.9]],
 isfahan:[[dg(130,34,'#a8987a'),0,1],[S.iwan,-6,.95],[o=>R(-14,-16,28,16,'#e8d8b0')+KB(0,-16,12,'#e8d8a0',13)+`<path d="M-9 -22 q9 -6 18 0" stroke="#2f8ab0" fill="none" stroke-width="1"/>`,-84,.9]],
 erdebil:[[dg(100,46,'#8a9ab0',1),0,1],[o=>R(-24,-12,48,12,'#d8c8a0')+KB(0,-12,12,'#2f9ac8',13)+KB(-17,-12,5,'#2f9ac8')+KB(17,-12,5,'#2f9ac8')+R(-6,-18,12,6,'#2f9ac8'),0,1.15]],
 hemedan:[[dg(100,48,'#8a9ab0',1),0,1],[ku({w:30,h:30,c:'#b06a42',roof:'dome',rf:'#b06a42'}),-30,1],[mn(46,'#c8b890','#b06a42'),20,.9]],
 resht:[[tp(130,28,'#5a8a5a'),0,1],[S.ahsap,-30,1],[S.ahsap,52,.75]],
 kahire:[[S.piramit,-4,1.35],[S.sultanhasan,-24,.95],[cm({r:9,c:'#8a7a5a',mn:[[-18,44,2]]}),96,.85]],
 sam:[[S.sam,0,.9]],
 kudus:[[S.sahra,-4,1.05]],
 bagdat:[[S.bagdat,0,.98]],
 erzurum:[[dg(100,40,'#9aa6b8',1),0,1],[kl({w:70,h:14,c:'#8a7a68',n:4,roof:'flat',hill:26,hc:'#8a7a58'}),-70,.8],[S.cifteMinare,34,1]],
 trabzon:[[dg(120,44,'#7a9a7a'),0,1],[S.trabAya,-8,1.05],[ku({w:9,h:44,c:'#c8a878',roof:'cone',rf:'#a8582e'}),30,1],[kl({w:48,h:14,c:'#a89a78',n:3,roof:'flat'}),-80,.8]],
 sofya:[[dg(100,46,'#8a9ab0',1),0,1],[o=>R(-24,-16,48,16,'#b5522e')+R(-24,-9,48,1.6,'#efe6d2',0)+KB(0,-16,10,'#a8502e')+WIN(-8,-13,3,11,o)+WIN(5,-13,3,11,o),0,1.1],[ku({w:24,h:24,c:'#b5522e',roof:'dome',rf:'#8a6a52'}),-62,.9],[mn(38,'#efe8d8','#7a8aa0'),68,.9]],
 kefe:[[kl({w:92,h:18,c:'#bfb090',n:6,roof:'flat'}),0,.95],[ku({w:16,h:48,c:'#bfb090',roof:'cren'}),-56,.9],[cm({r:9,mn:[[-18,38,2]]}),84,.8]],
 amasya:[[S.amasyaKaya,6,.95],[cm({r:10,mn:[[-20,42,2]]}),-86,.9]],
 azak:[[kl({w:62,h:14,c:'#b8a888',n:4,roof:'flat',keep:[12,32]}),-10,1],[cm({r:8,mn:[[-16,34,2]]}),66,.9]],
 roma:[[S.kolezyum,-34,1.15],[S.pantheon,62,1],[S.angelo,112,.85]],
 floransa:[[S.duomo,-16,.9],[S.giotto,32,.9],[S.vecchio,98,.8]],
 napoli:[[S.vesuv,44,1.1],[kl({w:56,h:20,c:'#cbbd9a',n:4,roof:'flat'}),-34,1],[ku({w:14,h:30,c:'#e0d4b4',roof:'dome',rf:'#c4603a'}),32,1]],
 cenova:[[S.sanlorenzo,-26,.95],[S.lanterna,66,1],[kl({w:36,h:14,c:'#cfbf9a',n:2,roof:'flat'}),104,.7]],
 paris:[[go({nw:52,nh:30,tw:[[-17,13,52,'flat'],[17,13,52,'flat']],fl:[8,36],c:'#cdc4ae',rf:'#5a6a72'}),-4,1],[ku({w:10,h:32,c:'#d8cfb8',roof:'tent',rf:'#4a5a5a'}),-78,.9],[ku({w:14,h:36,c:'#c8bfa8',roof:'cone',rf:'#4a5a5a'}),78,.9]],
 lyon:[[tp(90,40,'#7a9a62'),-30,1],[ku({w:10,h:14,c:'#e8dcc0',roof:'cone',rf:'#a8502e'}),-30,.9],[go({nw:36,nh:22,tw:[[-12,10,42,'flat'],[12,10,42,'flat']]}),40,1]],
 marsilya:[[kl({w:46,h:18,c:'#cbbd9a',n:3,roof:'flat'}),-52,1],[go({nw:34,nh:22,tw:[[0,12,42,'cren']],rose:0}),12,.95],[kl({w:34,h:12,c:'#cbbd9a',n:3,roof:'cone',rc:'#a8502e'}),90,.8]],
 krakow:[[kl({w:64,h:16,c:'#e8d8b0',n:4,roof:'cone',rc:'#a8502e',hill:18,hc:'#7a8a52',dome:[18,6,13,'#d4a84b']}),-64,.95],[go({nw:40,nh:24,c:'#b8523a',tw:[[-12,12,64,'kr'],[12,12,52,'kb']],rose:0}),52,.95]],
 varsova:[[S.stol,0,1],[ku({w:10,h:38,c:'#b8523a',roof:'tent',rf:'#4a6a5a'}),-34,.95],[ku({w:12,h:48,c:'#b8523a',roof:'dome',rf:'#4a6a5a',clock:1}),30,.95],[go({nw:26,nh:20,tw:[[0,9,34,'sp']],rose:0}),92,.8]],
 lviv:[[ku({w:12,h:58,c:'#d8cba8',roof:'step',rf:'#4a5a5a',clock:1}),-8,1],[ku({w:10,h:46,c:'#e8dcc0',roof:'dome',rf:'#5a8a6a'}),50,1],[go({nw:34,nh:22,tw:[[0,10,40,'sp']],rose:0}),-76,.9]],
 wilno:[[S.gediminas,-70,.95],[go({nw:26,nh:32,c:'#b8523a',tw:[[-8,8,44,'sp'],[8,8,44,'sp']]}),10,1],[ku({w:12,h:38,c:'#efe6d2',roof:'cone',rf:'#4a5a5a'}),70,.9]],
 kiev:[[og({w:52,h:28,d:[[-20,5.6,12,'#2f8a5a'],[-10,5.6,12,'#2f8a5a'],[0,9,18,'#d4a84b'],[10,5.6,12,'#2f8a5a'],[20,5.6,12,'#2f8a5a']]}),-8,1],[ku({w:10,h:48,c:'#efe6d2',roof:'onion',rf:'#d4a84b'}),64,1],[tp(60,22,'#6a8a52'),-70,1]],
 minsk:[[og({w:22,h:16,c:'#a8805a',d:[[0,5,11,'#3a7a5a']]}),-8,1.1],[S.palis,46,1],[ku({w:10,h:34,c:'#8a6a42',roof:'tent',rf:'#6a4a2a'}),-52,1]],
 danzig:[[go({nw:60,nh:28,c:'#a8452e',tw:[[-20,14,52,'sp'],[20,14,52,'sp']],rose:0}),-6,.95],[S.zuraw,88,.85]],
 poznan:[[S.ratusz,-6,1],[ku({w:10,h:46,c:'#d8b090',roof:'step',rf:'#4a5a5a'}),-6,1],[go({nw:30,nh:24,tw:[[-8,8,40,'sp'],[8,8,40,'sp']],rose:0}),80,.8]],
 konigsberg:[[R2=>'',0,0],[o=>R(-30,-24,60,24,'#b8523a')+P('M-32 -24 L-26 -34 L26 -34 L32 -24Z','#6a3a2a')+R(22,-62,12,38,'#b8523a')+CREN(22,-62,12,'#b8523a',3)+R(24,-70,8,8,'#b8523a')+SPIRE(28,-70,10,10,'#4a6a5a')+WIN(-8,-16,3,9,o)+WIN(2,-16,3,9,o),-10,1],[go({nw:36,nh:22,c:'#a8452e',tw:[[0,12,34,'flat']],rose:0}),-80,.9]],
 riga:[[S.petri,-14,1],[o=>R(-14,-18,28,18,'#d8c098')+P('M-16 -18 L-10 -26 L-5 -26 L0 -34 L5 -26 L10 -26 L16 -18Z','#c8a878'),52,.9],[ku({w:16,h:30,c:'#b8523a',roof:'cone',rf:'#8a3a22'}),96,.8]],
 kazan:[[S.soyembika,-60,.95],[kl({w:76,h:16,c:'#efe6d2',n:4,roof:'tent',rc:'#2f6a5a',hill:14,hc:'#6a8a4a'}),10,.95],[mn(48,'#efe8d8','#2f8a6a',3.2),78,1]],
 nijni:[[kl({w:86,h:18,c:'#a8452e',n:6,roof:'tent',rc:'#4a5a5a',hill:22,hc:'#6a8a4a'}),-8,.95],[og({w:24,h:20,d:[[0,6,13,'#2a5aa8']]}),-10,.9]],
 yaroslavl:[[kl({w:70,h:12,c:'#efe6d2',n:3,roof:'tent',rc:'#2f6a4a'}),-10,.9],[og({w:44,h:22,d:[[-12,6,12,'#2a5aa8'],[0,8,16,'#2a5aa8'],[12,6,12,'#2a5aa8'],[-6,4.6,11,'#d4a84b'],[6,4.6,11,'#d4a84b']]}),-6,1.05]],
 ryazan:[[og({w:40,h:30,d:[[-10,6,12,'#d4a84b'],[0,9,17,'#d4a84b'],[10,6,12,'#d4a84b']]}),-12,1],[ku({w:10,h:52,c:'#efe6d2',roof:'onion',rf:'#2a5aa8'}),50,1],[kl({w:50,h:12,c:'#a8452e',n:3,roof:'tent',rc:'#2f6a4a'}),-88,.8]],
 vologda:[[og({w:46,h:32,d:[[-14,6,13,'#2a5aa8'],[-5,6,13,'#2a5aa8'],[5,6,13,'#2a5aa8'],[14,6,13,'#2a5aa8'],[0,9,18,'#d4a84b']]}),0,1.05],[kl({w:60,h:10,c:'#efe6d2',n:3,roof:'tent',rc:'#2f6a4a'}),-84,.8]],
 pskov:[[kl({w:82,h:16,c:'#efe6d2',n:5,roof:'tent',rc:'#2f6a4a',hill:16,hc:'#6a8a4a'}),0,.95],[og({w:30,h:30,d:[[0,9,16,'#2a5aa8']]}),-4,1.05]],
 lyonDummy:[]
};
delete Tn.lyonDummy;Tn.konigsberg=Tn.konigsberg.filter(x=>x[2]);
window.__anit99.T=Tn;
const _sc=simgeCiz;
simgeCiz=function(c,o){
 const L=Tn[c];if(!L)return _sc.apply(this,arguments);
 try{o=o||{};let s=GD+`<g transform="translate(180 118) scale(.85)">`;
  L.forEach(([fn,dx,sc])=>{dx=Math.abs(dx)>30?Math.sign(dx)*(30+(Math.abs(dx)-30)*.62):dx;s+=`<g transform="translate(${f(dx)} 0) scale(${sc})">${fn(o)}</g>`;});
  return s+'</g>';}catch(e){return _sc.apply(this,arguments);}};
})();
