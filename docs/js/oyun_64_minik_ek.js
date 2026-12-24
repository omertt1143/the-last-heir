/* KÜÇÜK OYUNLAR 2: ok atışı, taş sektirme, huysuz at, üç fincan, düğün davulu, halat (çerçeve: oyun_61_minik.js; hikâyeleri: oyun_65_rastla.js) */
(function(){
'use strict';
if(typeof window==='undefined'||!window.__mk61)return;
var O=window.__mk61.OYUN,ses=window.__mk61.ses,titre=window.__mk61.titre,R=Math.random,R0=Math.round,kls=function(x,a,b){return Math.max(a,Math.min(b,x));};
var dolu=function(g,f,c,w){g.fillStyle=f;g.fill();if(c){g.strokeStyle=c;g.lineWidth=w||3;g.stroke();}};
var yazi=function(g,t,x,y,b,c){g.font='700 '+b+'px Georgia,serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.65)';g.strokeText(t,x,y);g.fillStyle=c||'#f4efe2';g.fillText(t,x,y);};
/* ---- ok: ipte sallanan üç testi, üç ok ---- */
O.r_ok={sec:'oyna',ad:'Testi atışı',alt:'Atışı düzenleyen: ',bec:'okculuk',sade:1,tus:0,arka:'kart/arka/carsi.jpg',bitis:['Tam isabet!','Testiler sağlam kaldı'],
  nasil:['Parmağını <b>basıp sürükle</b>, nişan al','<b>Bırakınca</b> ok gider; bayrak rüzgârı gösterir','Üç okla <b>iki testi</b> kır'],
  kur:function(b){return {sal:30-Math.min(20,b/35),ok:3,k:0,r:(R()-.5)*70,n:null,u:null,t:0,H:[0,1,2].map(function(i){return {f:R()*6,v:1.1+i*.25,k:0};}),son:null};},
  yer:function(o,i,W,H){var h=o.H[i],a=Math.sin(o.t*h.v+h.f)*.42,L=H*.17+i%2*34,x=W*(.2+.3*i);return [x+Math.sin(a)*L,H*.2+Math.cos(a)*L,x];},
  bas:function(o,x,y){if(!o.u&&o.ok>0)o.n=[x,y-90];},surukle:function(o,x,y){if(o.n)o.n=[x,y-90];},
  birak:function(o){if(!o.n||o.u)return;var s=this.sap(o);o.u={x:o.n[0]+s[0]+o.r,y:o.n[1]+s[1],t:0};o.n=null;o.ok--;ses('ok');},
  sap:function(o){return [Math.sin(o.t*2.3)*o.sal,Math.cos(o.t*3.1)*o.sal];},
  adim:function(o,dt){o.t+=dt;if(o.u){o.u.t+=dt/.32;if(o.u.t>=1){var W=o.W,H=o.Y,v=0;for(var i=0;i<3;i++){if(o.H[i].k)continue;var p=this.yer(o,i,W,H);if(Math.hypot(p[0]-o.u.x,p[1]+20-o.u.y)<31){o.H[i].k=.01;o.k++;v=1;titre(40);ses('vur');break;}}o.u=null;o.r=(R()-.5)*70;o.m=v?'Kırıldı!':'Boşa gitti';o.mt=1;}}
    o.H.forEach(function(h){if(h.k)h.k+=dt;});if(o.mt)o.mt=Math.max(0,o.mt-dt);if(!o.u&&(o.k>=2&&!o.mt||o.ok<=0&&!o.mt))o.son=o.k>=2?1:0;},
  yazi:function(o){return o.mt?[o.m,o.m==='Kırıldı!'?'#8fe39a':'#ff9172']:['Kalan ok: '+o.ok+' · kırılan: '+o.k,'#f4efe2'];},
  ciz:function(g,o,W,H,t){o.W=W;o.Y=H;g.lineCap='round';g.strokeStyle='#4a2f17';g.lineWidth=14;g.beginPath();g.moveTo(-9,H*.2);g.lineTo(W+9,H*.2);g.stroke();
    for(var i=0;i<3;i++){var p=this.yer(o,i,W,H),k=o.H[i].k;g.strokeStyle='#c8a76a';g.lineWidth=3;g.beginPath();g.moveTo(p[2],H*.2);g.lineTo(p[0],p[1]);g.stroke();
      if(k){for(var j=0;j<7;j++){var a=j*.9;g.save();g.translate(p[0]+Math.cos(a)*k*120,p[1]+20+Math.sin(a)*k*90+k*k*420);g.rotate(k*6+j);g.beginPath();g.moveTo(-8,-6);g.lineTo(9,-3);g.lineTo(1,9);g.closePath();dolu(g,'#b4632f','#4a2210',2);g.restore();}continue;}
      g.save();g.translate(p[0],p[1]);var m=g.createLinearGradient(-26,0,26,0);m.addColorStop(0,'#d98548');m.addColorStop(1,'#7c3a18');g.beginPath();g.moveTo(-9,-4);g.lineTo(9,-4);g.bezierCurveTo(10,8,28,12,27,30);g.bezierCurveTo(26,48,12,54,0,54);g.bezierCurveTo(-12,54,-26,48,-27,30);g.bezierCurveTo(-28,12,-10,8,-9,-4);dolu(g,m,'#3a1a0a');g.strokeStyle='#f0d49a';g.lineWidth=3;g.beginPath();g.moveTo(-26,27);g.quadraticCurveTo(0,36,26,27);g.stroke();g.restore();}
    /* bayrak */
    var bx=W-46,by=H*.5;g.strokeStyle='#3a2412';g.lineWidth=5;g.beginPath();g.moveTo(bx,by);g.lineTo(bx,by+90);g.stroke();var q=o.r;g.beginPath();g.moveTo(bx,by+2);g.quadraticCurveTo(bx+q*.5,by+8+Math.sin(t*7)*5,bx+q,by+13);g.lineTo(bx,by+26);g.closePath();dolu(g,'#c22f35','#4a0f12',2);
    if(o.n){var s=this.sap(o),x=o.n[0]+s[0],y=o.n[1]+s[1];g.strokeStyle='#ffe07a';g.lineWidth=3;g.beginPath();g.arc(x,y,19,0,7);g.moveTo(x-28,y);g.lineTo(x-9,y);g.moveTo(x+9,y);g.lineTo(x+28,y);g.moveTo(x,y-28);g.lineTo(x,y-9);g.moveTo(x,y+9);g.lineTo(x,y+28);g.stroke();}
    var yy=H*.93,cek=o.n?30:0;g.strokeStyle='#6d3f1b';g.lineWidth=11;g.beginPath();g.moveTo(W/2-112,yy+16);g.quadraticCurveTo(W/2,yy-74,W/2+112,yy+16);g.stroke();g.strokeStyle='#efe3c4';g.lineWidth=2.5;g.beginPath();g.moveTo(W/2-112,yy+16);g.lineTo(W/2,yy+16+cek);g.lineTo(W/2+112,yy+16);g.stroke();
    var ok=function(x,y,a,b){g.save();g.translate(x,y);g.rotate(a);g.scale(b,b);g.strokeStyle='#d9b77a';g.lineWidth=5;g.beginPath();g.moveTo(0,70);g.lineTo(0,-20);g.stroke();g.beginPath();g.moveTo(-7,-18);g.lineTo(0,-36);g.lineTo(7,-18);g.closePath();dolu(g,'#cfd6dd','#2a2f36',2);g.beginPath();g.moveTo(0,46);g.lineTo(-9,56);g.lineTo(-9,74);g.lineTo(0,64);g.lineTo(9,74);g.lineTo(9,56);g.closePath();dolu(g,'#c22f35');g.restore();};
    if(o.u){var z=kls(o.u.t,0,1),ux=W/2+(o.u.x-W/2)*z,uy=yy+(o.u.y-yy)*z-Math.sin(z*3.14)*40;ok(ux,uy,Math.atan2(o.u.x-W/2,yy-o.u.y),1-.6*z);}else if(o.ok>0)ok(W/2,yy-24+cek,0,1);}
};
/* ---- taş sektirme: önce açı, sonra güç ---- */
O.r_tas={sec:'oyna',ad:'Taş sektirme',alt:'Yanındaki: ',bec:'izsurme',sade:1,tus:'Dokun',arka:'kart/arka/koy.jpg',bitis:['Altıyı geçtin!','Taş erken battı'],
  nasil:['İlk dokunuş <b>açıyı</b> seçer: yatık atış iyidir','İkinci dokunuş <b>gücü</b> seçer: yeşile gelsin','Üç taşın var, birinde <b>altı kez</b> sektir'],
  kur:function(b){return {a:0,as:'aci',v:0,t:0,h:3,en:0,g:.05+Math.min(.08,b/5000),son:null,hl:[]};},
  bas:function(o){if(o.as==='aci'){o.ac=o.v;o.as='guc';o.t=0;ses('tik');}else if(o.as==='guc'&&o.t>.15){o.gu=o.v;var k=Math.max(0,1-Math.abs(o.ac-.28)/.24)*Math.max(0,1-Math.max(0,Math.abs(o.gu-.8)-o.g)/.2);o.n=Math.round(1+k*8.4);o.i=0;o.as='uc';o.t=0;o.h--;}},
  adim:function(o,dt){o.t+=dt;if(o.as==='aci')o.v=.5-.5*Math.cos(o.t*3.1);else if(o.as==='guc')o.v=.5-.5*Math.cos(o.t*4.8);
    else if(o.as==='uc'){var s=Math.max(.13,.4-o.i*.03);if(o.t>=s){o.t=0;o.i++;o.hl.push({x:o.i/(o.n+1),t:0});ses('tik');titre(12);if(o.i>=o.n){o.en=Math.max(o.en,o.n);o.as='bek';}}}
    else if(o.t>1.1){if(o.en>=6||o.h<=0)o.son=o.en>=6?1:0;else{o.as='aci';o.t=0;o.hl=[];}}
    o.hl.forEach(function(h){h.t+=dt;});},
  yazi:function(o){return o.as==='uc'?[o.i+' sekti','#ffe07a']:o.as==='bek'?[o.n+' kez sekti!',o.n>=6?'#8fe39a':'#f4efe2']:[(o.as==='aci'?'Açıyı seç':'Gücü seç')+' · kalan taş '+o.h,'#f4efe2'];},
  ciz:function(g,o,W,H,t){var y0=H*.44,m=g.createLinearGradient(0,y0,0,H);m.addColorStop(0,'#9cc3c9');m.addColorStop(.3,'#4f8798');m.addColorStop(1,'#123746');g.fillStyle=m;g.fillRect(0,y0,W,H);
    g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=2;for(var i=0;i<16;i++){var y=y0+10+i*i*2.1,x=(i*137+t*14*(1+i*.2))%(W+90)-60;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+18+i,y-3,x+38+i*3,y);g.stroke();}
    g.beginPath();g.moveTo(-5,H);g.lineTo(-5,H*.8);g.bezierCurveTo(W*.2,H*.77,W*.42,H*.86,W*.6,H+5);dolu(g,'#6d5a3c','#33281a');
    var yer=function(f){var z=1-Math.pow(1-f,1.5);return [W*.32+(W*.5)*z,H*.82-(H*.82-y0-16)*z,1-.75*z];};
    o.hl.forEach(function(h){var p=yer(h.x),r=h.t*46*p[2]+4;if(h.t>1.4)return;g.strokeStyle='rgba(240,252,255,'+(1-h.t/1.4)+')';g.lineWidth=2.5;for(var j=0;j<2;j++){g.beginPath();g.ellipse(p[0],p[1],r*(1+j*.6),r*.3*(1+j*.6),0,0,7);g.stroke();}});
    var tas=function(x,y,s){g.beginPath();g.ellipse(x,y,15*s,7*s,.1,0,7);dolu(g,'#8d9196','#26292e',2);};
    if(o.as==='uc'){var s=Math.max(.13,.4-o.i*.03),f=o.t/s,A=yer(o.i/(o.n+1)),B=yer((o.i+1)/(o.n+1));tas(A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f-Math.sin(f*3.14)*52*A[2],A[2]);}
    else if(o.as!=='bek'){tas(W*.32,H*.8,1.5);var a=-(o.as==='aci'?o.v:o.ac)*1.35;g.save();g.translate(W*.32,H*.8);g.strokeStyle='rgba(143,227,154,.55)';g.lineWidth=13;g.beginPath();g.arc(0,0,112,-.28*1.35-.2,-.28*1.35+.2);g.stroke();g.rotate(a);g.strokeStyle='#ffe07a';g.lineWidth=5;g.beginPath();g.moveTo(24,0);g.lineTo(122,0);g.stroke();g.beginPath();g.moveTo(134,0);g.lineTo(116,-9);g.lineTo(116,9);g.closePath();dolu(g,'#ffe07a');g.restore();
      if(o.as==='guc'){var bx=22,by=H*.5,bh=H*.26;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(bx,by,24,bh);g.fillStyle='#4fae62';g.fillRect(bx,by+bh*(1-.8-o.g),24,bh*o.g*2);g.fillStyle='#ffe07a';g.fillRect(bx-7,by+bh*(1-o.v)-3,38,7);}}}
};
/* ---- huysuz at: dengede kal ---- */
O.r_at={sec:'oyna',ad:'Huysuz at',alt:'Atın sahibi: ',bec:'binicilik',sade:1,tus:0,arka:'kart/arka/koy.jpg',bitis:['At duruldu!','Yere yuvarlandın'],
  nasil:['At seni bir yana atar','Ekranın <b>öteki yanına basılı tut</b>, dengeni bul','On beş saniye üstünde kal'],
  kur:function(b){return {x:0,v:0,y:0,t:0,f:0,ft:.9,g:1+Math.min(.6,b/900),son:null};},
  bas:function(o,x,y,W){o.y=x<W/2?-1:1;},surukle:function(o,x,y,W){o.y=x<W/2?-1:1;},birak:function(o){o.y=0;},
  adim:function(o,dt,bas){o.t+=dt;o.ft-=dt;if(o.ft<=0){o.f=(R()<.5?-1:1)*(.7+Math.min(1.1,o.t*.075))*(.75+R()*.5);o.ft=.65+R()*.8;titre(18);}
    var y=bas?o.y:0;o.v+=(o.f+o.x*.5+y*1.95*o.g)*dt;o.v*=Math.pow(.42,dt);o.x+=o.v*dt*1.25;if(Math.abs(o.x)>=1)o.son=0;else if(o.t>=15)o.son=1;},
  yazi:function(o){return Math.abs(o.x)>.65?['Düşüyorsun! '+(o.x>0?'Sola':'Sağa')+' yüklen','#ff7a58']:[Math.ceil(15-o.t)+' saniye','#f4efe2'];},
  ciz:function(g,o,W,H,t){var zp=Math.abs(Math.sin(t*7))*20;g.save();g.translate(W/2,H*1.02+zp);g.rotate(o.x*.62);
    /* ata sırtından bakış: boyun, yele, kulaklar */
    var m=g.createLinearGradient(-130,0,130,0);m.addColorStop(0,'#5b3419');m.addColorStop(.45,'#a7693a');m.addColorStop(1,'#4b2a13');g.beginPath();g.moveTo(-190,60);g.bezierCurveTo(-150,-110,-84,-190,-60,-330);g.quadraticCurveTo(0,-372,60,-330);g.bezierCurveTo(84,-190,150,-110,190,60);g.closePath();dolu(g,m,'#23120a',4);
    [-1,1].forEach(function(s){g.save();g.translate(s*36,-342);g.rotate(s*(.18+Math.sin(t*5)*.09));g.beginPath();g.moveTo(-17,12);g.quadraticCurveTo(-15,-50,0,-66);g.quadraticCurveTo(15,-50,17,12);g.closePath();dolu(g,'#8d5529','#23120a',4);g.beginPath();g.moveTo(-7,6);g.quadraticCurveTo(-6,-32,0,-44);g.quadraticCurveTo(6,-32,7,6);g.closePath();dolu(g,'#3a1e10');g.restore();});
    g.fillStyle='#1c0f08';for(var i=0;i<15;i++){var y=-352+i*25,sw=Math.sin(t*8+i*.6)*13-o.v*24;g.beginPath();g.moveTo(-11,y);g.quadraticCurveTo(sw-24,y+18,sw-32-i*1.7,y+50);g.quadraticCurveTo(sw,y+36,13,y+18);g.closePath();g.fill();}
    g.strokeStyle='#caa04a';g.lineWidth=7;g.beginPath();g.moveTo(-58,-300);g.quadraticCurveTo(-124,-130,-44,-34);g.moveTo(58,-300);g.quadraticCurveTo(124,-130,44,-34);g.stroke();
    [-1,1].forEach(function(s){g.beginPath();g.roundRect(s*42-23,-54,46,42,16);dolu(g,'#e0aa7c','#23120a',3);g.beginPath();g.roundRect(s*52-28,-18,56,90,12);dolu(g,'#24598f','#0d1c30',3);});g.restore();
    var by=H*.2;g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.roundRect(W*.12,by,W*.76,18,9);g.fill();g.fillStyle='rgba(214,70,60,.8)';g.fillRect(W*.12+6,by+2,W*.1,14);g.fillRect(W*.78-6,by+2,W*.1,14);g.beginPath();g.arc(W/2+o.x*W*.37,by+9,13,0,7);dolu(g,'#ffe07a','#4a3208');
    if(o.y){g.globalAlpha=.55;yazi(g,o.y<0?'‹':'›',o.y<0?34:W-34,H*.55,74,'#ffe07a');g.globalAlpha=1;}}
};
/* ---- üç fincan ---- */
O.r_fincan={sec:'oyna',ad:'Üç fincan',alt:'Fincancı: ',bec:'ticaret',sade:1,tus:0,arka:'kart/arka/han.jpg',bitis:['Gözün keskinmiş!','El gözden hızlıymış'],
  nasil:['Nohut bir fincanın altına girer','Fincanlar yer değiştirir, <b>gözünü ayırma</b>','Bulduğun fincana <b>dokun</b>: üçte iki bilen kazanır'],
  kur:function(b){return {P:[0,1,2],n:0,tur:0,ok:0,as:'gos',t:0,d:null,k:0,yav:1+Math.min(.35,b/1500),son:null};},
  bas:function(o,x,y,W,H){if(o.as!=='sec'||y<H*.4||y>H*.75)return;var s=kls(Math.floor((x-W*.05)/(W*.3)),0,2);o.sc=o.P.indexOf(s);o.bil=o.sc===o.n;if(o.bil)o.ok++;o.tur++;o.as='ac';o.t=0;ses(o.bil?'para':'tik');titre(o.bil?30:70);},
  adim:function(o,dt){o.t+=dt;if(o.as==='gos'){if(o.t>1.5){o.as='kar';o.t=0;o.k=5+o.tur*2;o.d=null;}}
    else if(o.as==='kar'){if(!o.d){if(o.k<=0){o.as='sec';o.t=0;return;}var a=Math.floor(R()*3),b=(a+1+Math.floor(R()*2))%3;o.d=[a,b,0];o.k--;ses('tik');}o.d[2]+=dt/((.46-o.tur*.09)*o.yav);if(o.d[2]>=1){var p=o.P[o.d[0]];o.P[o.d[0]]=o.P[o.d[1]];o.P[o.d[1]]=p;o.d=null;}}
    else if(o.as==='ac'&&o.t>1.4){if(o.ok>=2)o.son=1;else if(o.tur-o.ok>=2)o.son=0;else{o.as='gos';o.t=0;o.n=Math.floor(R()*3);}}},
  yazi:function(o){return {gos:['Nohuta bak','#f4efe2'],kar:['Gözünü ayırma…','#ffd45e'],sec:['Hangisinde?','#ffe07a'],ac:o.bil?['Buldun!','#8fe39a']:['Boş!','#ff9172']}[o.as];},
  ciz:function(g,o,W,H,t){var y=H*.62;g.fillStyle='#5b3518';g.fillRect(0,y,W,H-y);g.fillStyle='#7a4a24';g.fillRect(0,y,W,16);g.beginPath();g.moveTo(W*.03,y+22);g.lineTo(W*.97,y+22);g.lineTo(W*1.05,y+118);g.lineTo(-W*.05,y+118);g.closePath();dolu(g,'#7a1f2a','#d9a441',4);
    var ust=y+62,yer=function(i){var x=o.P[i],yy=0;if(o.d&&(i===o.d[0]||i===o.d[1])){var h=i===o.d[0]?o.P[o.d[1]]:o.P[o.d[0]],f=o.d[2],e=f*f*(3-2*f);x+=(h-x)*e;yy=Math.sin(f*3.14)*(i===o.d[0]?30:-26);}return [W*(.2+.3*x),ust+yy];};
    var kalk=function(i){if(o.as==='gos'&&i===o.n)return kls(Math.sin(kls(o.t/1.4,0,1)*3.14)*1.6,0,1)*82;if(o.as==='ac'&&(i===o.sc||i===o.n&&o.t>.6))return kls(o.t*5,0,1)*82;return 0;};
    var L=[0,1,2].map(function(i){return [i,yer(i)];}).sort(function(a,b){return a[1][1]-b[1][1];});
    L.forEach(function(q){var i=q[0],p=q[1],k=kalk(i);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(p[0],p[1]+4,46,12,0,0,7);g.fill();if(i===o.n&&k>4){g.beginPath();g.arc(p[0],p[1]-7,12,0,7);dolu(g,'#e7c46b','#5a3e10');}
      g.save();g.translate(p[0],p[1]-k);var m=g.createLinearGradient(-44,0,44,0);m.addColorStop(0,'#f3efe4');m.addColorStop(.55,'#c9d3dc');m.addColorStop(1,'#7f8d9b');g.beginPath();g.moveTo(-32,-74);g.quadraticCurveTo(0,-84,32,-74);g.lineTo(43,0);g.quadraticCurveTo(0,13,-43,0);g.closePath();dolu(g,m,'#2b3440');g.strokeStyle='#24598f';g.lineWidth=6;g.beginPath();g.moveTo(-39,-26);g.quadraticCurveTo(0,-14,39,-26);g.stroke();g.fillStyle='#c22f35';for(var j=-1;j<2;j++){g.beginPath();g.arc(j*18,-46,5,0,7);g.fill();}g.restore();});}
};
/* ---- düğün davulu: halka kapanınca vur ---- */
/* resim yüklenmediyse null döner, eski çizim kalır */
var RES64={};function res64(f){if(typeof Image==='undefined')return null;var i=RES64[f];if(!i){i=RES64[f]=new Image();i.src='kart/usta/'+f;}return i.complete&&i.naturalWidth?i:null;}
O.r_davul={sec:'oyna',ad:'Düğün davulu',alt:'Çalgıcıbaşı: ',bec:'hitabet',sade:1,tus:'Vur!',arka:'kart/arka/avlu.jpg',bitis:['Meydan coştu!','Halay dağıldı'],
  nasil:['Halka davulun <b>kenarına değince</b> vur','Erken ya da geç vuruş halayı bozar','On altı vuruşun <b>on ikisini</b> tuttur'],
  kur:function(b){var L=[],t=1.6;for(var i=0;i<16;i++){L.push({t:t,d:0});t+=[.8,.8,.4,.4,.8,.55][i%6]*(i>8?.88:1);}return {L:L,t:0,ok:0,p:.095+Math.min(.05,b/9000),v:0,son:null,m:'',mt:0};},
  bas:function(o){o.v=1;ses('vur');var x=o.L.find(function(n){return !n.d&&Math.abs(n.t-o.t)<.28;});if(!x){o.m='Boşa';o.mt=.4;return;}if(Math.abs(x.t-o.t)<=o.p){x.d=1;o.ok++;o.m='Hey!';titre(20);}else{x.d=2;o.m=x.t>o.t?'Erken':'Geç';}o.mt=.45;},
  adim:function(o,dt){o.t+=dt;o.v=Math.max(0,o.v-dt*5);o.mt=Math.max(0,o.mt-dt);o.L.forEach(function(n){if(!n.d&&o.t-n.t>.2)n.d=2;});if(o.t>o.L[15].t+.9)o.son=o.ok>=12?1:0;},
  yazi:function(o){return o.mt?[o.m,o.m==='Hey!'?'#8fe39a':'#ff9172']:['Tutan: '+o.ok+' / 12','#f4efe2'];},
  ciz:function(g,o,W,H,t){var cx=W/2,cy=H*.6,r=Math.min(W*.27,118);
    for(var i=0;i<7;i++){var a=-.95+i*.32,x=cx+Math.sin(a)*W*.52,y=H*.37-Math.cos(a)*20-Math.abs(Math.sin(o.t*4+i*.5))*(6+o.ok);g.fillStyle=['#7a1f2a','#24598f','#4d6b2c','#8a5a1f'][i%4];g.strokeStyle='#160d07';g.lineWidth=2.5;g.beginPath();g.moveTo(x-17,y+68);g.quadraticCurveTo(x-19,y+20,x,y+17);g.quadraticCurveTo(x+19,y+20,x+17,y+68);g.closePath();g.fill();g.stroke();g.beginPath();g.arc(x,y+5,11,0,7);dolu(g,'#d9a27a','#160d07',2.5);g.beginPath();g.moveTo(x+17,y+30);g.lineTo(x+W*.11,y+24);g.stroke();}
    var im=res64('davul.webp'),dw=im&&r/.424*im.naturalWidth/im.naturalHeight,dh=r/.424,hx=im?cx-dw/2+dw*.283:cx,ez=im?.589:1;
    if(im){g.save();g.translate(hx,cy);g.scale(1+o.v*.05,1+o.v*.05);g.drawImage(im,-dw*.283,-dh*.49,dw,dh);g.restore();}else{
    g.save();g.translate(cx,cy);g.scale(1+o.v*.05,1+o.v*.05);var m=g.createLinearGradient(-r,0,r,0);m.addColorStop(0,'#b0472f');m.addColorStop(1,'#561a10');g.beginPath();g.ellipse(0,20,r+9,r+7,0,0,7);dolu(g,m,'#240c06',4);g.beginPath();g.arc(0,0,r,0,7);var d=g.createRadialGradient(-20,-25,8,0,0,r);d.addColorStop(0,'#fff3d6');d.addColorStop(1,'#d8b77e');dolu(g,d,'#5a3512',7);g.strokeStyle='#e6bd62';g.lineWidth=3;for(i=0;i<12;i++){var q=i*.5236;g.beginPath();g.moveTo(Math.cos(q)*(r+2),Math.sin(q)*(r+2));g.lineTo(Math.cos(q+.26)*(r+19),Math.sin(q+.26)*(r+15)+10);g.stroke();}g.restore();}
    o.L.forEach(function(n){var f=n.t-o.t;if(n.d||f>1.2||f<-.2)return;g.strokeStyle=Math.abs(f)<=o.p?'#8fe39a':'rgba(255,224,122,'+kls(1.25-f,.15,1)+')';g.lineWidth=6;g.beginPath();var R1=Math.max(10,r+f*r*1.35);g.ellipse(hx,cy,R1*ez,R1,im?-.05:0,0,7);g.stroke();});}
};
/* ---- örs: basılı tut körük çekilir, demir tavına gelince bırak çekiç iner ---- */
O.r_ors={sec:'oyna',ad:'Örs ve çekiç',alt:'Örsün öte yanında: ',bec:'zanaat',sade:1,tus:'Körüğü çek (basılı tut)',arka:'kart/mekan/demirhane.jpg',bitis:['Demir tavını buldu!','Demir çatladı'],
  nasil:['<b>Basılı tut</b>: körük çekilir, demir kızarır','Isı <b>altın çizgideyken bırak</b>, çekiç iner','Yedi vuruşun <b>beşini</b> tavında tuttur'],
  kur:function(b){return {h:.2,tav:.7,p:.085+Math.min(.05,b/9000),hz:.42,n7:0,ok:0,v:0,kv:[],bas:0,m:'',mt:0,son:null};},
  vur:function(o){var d=o.h-o.tav,iyi=Math.abs(d)<=o.p;o.n7++;o.v=1;o.mt=.8;o.m=iyi?'Tavında!':d<0?'Soğuk vurdun':'Fazla kızdı';if(iyi){o.ok++;for(var i=0;i<16;i++)o.kv.push({a:-Math.PI*R(),s:120+R()*220,t:0});}ses('vur');titre(iyi?35:80);o.h=.12+R()*.2;o.tav=.58+R()*.26;o.hz=.36+R()*.22+o.n7*.015;},
  birak:function(o){if(o.son!=null||o.v>.3||o.h<.34)return;O.r_ors.vur(o);},
  adim:function(o,dt,bas){o.bas=bas&&o.v<.3;o.v=Math.max(0,o.v-dt*3);o.mt=Math.max(0,o.mt-dt);o.kv=o.kv.filter(function(k){k.t+=dt;return k.t<.6;});if(o.son!=null)return;if(o.bas)o.h+=o.hz*dt*(.55+o.h);else o.h=Math.max(.1,o.h-.07*dt);if(o.h>=1)O.r_ors.vur(o);if(o.ok>=5)o.son=1;else if(o.n7-o.ok>2)o.son=0;},
  yazi:function(o){return o.mt?[o.m,o.m==='Tavında!'?'#8fe39a':'#ff9172']:['Tutan: '+o.ok+' / 5 · hak '+(7-o.n7),'#f4efe2'];},
  ciz:function(g,o,W,H,t){var cx=W*.46,y=H*.62,i,h=kls(o.h,0,1),rk='rgb('+R0(70+185*kls(h*1.5,0,1))+','+R0(50+190*kls((h-.35)*1.5,0,1))+','+R0(48+130*kls((h-.75)*3,0,1))+')';
    g.beginPath();g.ellipse(cx,y+118,W*.36,20,0,0,7);g.fillStyle='rgba(0,0,0,.5)';g.fill();g.beginPath();g.roundRect(cx-62,y+58,124,58,8);dolu(g,'#5b3a1e','#1c1008',3);
    g.beginPath();g.moveTo(cx-W*.33,y+2);g.lineTo(cx+W*.27,y+2);g.lineTo(cx+W*.27,y+20);g.quadraticCurveTo(cx+48,y+26,cx+42,y+44);g.lineTo(cx+58,y+62);g.lineTo(cx-58,y+62);g.lineTo(cx-42,y+44);g.quadraticCurveTo(cx-52,y+22,cx-W*.33,y+2);g.closePath();var m=g.createLinearGradient(0,y,0,y+62);m.addColorStop(0,'#8b95a3');m.addColorStop(.25,'#4d5561');m.addColorStop(1,'#23282f');dolu(g,m,'#0e1115',3);
    var ez=o.v>.6?3:0;g.save();if(h>.3){g.shadowColor=rk;g.shadowBlur=40*h;}g.beginPath();g.roundRect(cx-W*.27,y-13+ez,W*.44,15-ez,5);dolu(g,rk,'#1a0e08',2);g.restore();
    /* maşa ve çekiç */
    g.strokeStyle='#2b2f36';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(cx-W*.25,y-5);g.lineTo(-10,y+26);g.moveTo(cx-W*.25,y-9);g.lineTo(-10,y+8);g.stroke();
    var a=o.v>0?-.06-(1-o.v)*1.0:-1.06+(o.bas?Math.sin(t*9)*.03:0);g.save();g.translate(cx+W*.36,y-18);g.rotate(-a);var ck=res64('cekic.webp');if(ck){var cw=W*.36+22,ch=cw*ck.naturalHeight/ck.naturalWidth;g.drawImage(ck,-W*.34-20,-ch*.48,cw,ch);g.restore();}else{g.beginPath();g.roundRect(-W*.34,-7,W*.36,13,6);dolu(g,'#8a5a2c','#22130a',2.5);g.beginPath();g.roundRect(-W*.34-20,-24,42,46,5);dolu(g,'#6f7885','#11151a',3);g.restore();}
    o.kv.forEach(function(k){g.fillStyle='rgba(255,'+R0(220-k.t*200)+',110,'+(1-k.t/.6)+')';g.fillRect(cx-30+Math.cos(k.a)*k.s*k.t,y-10+Math.sin(k.a)*k.s*k.t+260*k.t*k.t,4,4);});
    /* ısı çubuğu */
    var x=W-44,y0=H*.24,L=H*.34;g.beginPath();g.roundRect(x-13,y0-6,26,L+12,13);dolu(g,'rgba(8,12,22,.85)','#8f6a26',2.5);var c=g.createLinearGradient(0,y0+L,0,y0);c.addColorStop(0,'#4a2018');c.addColorStop(.45,'#c4391c');c.addColorStop(.75,'#ffb52e');c.addColorStop(1,'#fff6cf');g.fillStyle=c;g.beginPath();g.roundRect(x-8,y0+L*(1-h),16,L*h,8);g.fill();
    g.strokeStyle='#ffe07a';g.lineWidth=3;g.strokeRect(x-19,y0+L*(1-o.tav-o.p),38,L*o.p*2);}
};
/* ---- halat: yanan ayağa bas ---- */
O.r_halat={sec:'oyna',ad:'Halat çekme',alt:'Karşı takımın başı: ',bec:'dovus',tus:0,arka:'kart/arka/turnuva.jpg',bitis:['Çizgiyi geçirdiniz!','Çamura düştünüz'],
  nasil:['Yanan yana <b>dokun</b>: sol ayak, sağ ayak','Yanlış ayak ya da geç kalmak kaydırır','Hızlandıkça takımın gücü artar'],
  kur:function(b,nm){return {x:0,n:100,t:0,y:-1,bt:0,g:.15+Math.min(.05,b/9000),r:.17+nm*.008,w:0,kay:0,son:null};},
  bas:function(o,x,y,W){var s=x<W/2?-1:1;if(o.kay>0||o.bt<.12)return;if(s===o.y){o.x+=o.g*(o.bt<.42?1.25:.85);o.w=1;ses('tik');titre(10);}else{o.x-=.12;o.kay=.5;titre(70);}o.y=R()<.72?-o.y:o.y;o.bt=0;},
  adim:function(o,dt){o.t+=dt;o.bt+=dt;o.w=Math.max(0,o.w-dt*4);o.kay=Math.max(0,o.kay-dt);o.n=kls(100-o.bt*80,0,100);o.x-=(o.r*(1.5+Math.sin(o.t*1.7)*.8)+(o.bt>1.1?.3:0))*dt;if(o.x>=1)o.son=1;else if(o.x<=-1)o.son=0;else if(o.t>35)o.son=o.x>0?1:0;},
  yazi:function(o){return o.kay>0?['Ayağın kaydı!','#ff9172']:[o.y<0?'Sol!':'Sağ!','#ffe07a'];},
  ciz:function(g,o,W,H,t){var y=H*.5,k=-o.x*W*.2;g.fillStyle='#6a5231';g.fillRect(0,y+54,W,H);g.beginPath();g.ellipse(W/2,y+66,W*.17,17,0,0,7);dolu(g,'#3b2a17','#22160b');
    g.strokeStyle='#caa86a';g.lineWidth=9;g.beginPath();g.moveTo(-20,y);g.quadraticCurveTo(W/2,y+6+Math.sin(t*22)*1.6,W+20,y);g.stroke();
    var ad=function(x,s,c,f){g.save();g.translate(x,y);g.scale(s,1);g.lineCap='round';g.strokeStyle='#160d07';g.lineWidth=15;g.beginPath();g.moveTo(-16,16);g.lineTo(5,54);g.moveTo(-13,14);g.lineTo(-22+f*4,56);g.stroke();g.lineWidth=30;g.beginPath();g.moveTo(-19,12);g.lineTo(-33,-24);g.stroke();g.strokeStyle=c;g.lineWidth=24;g.beginPath();g.moveTo(-19,12);g.lineTo(-33,-24);g.stroke();g.strokeStyle='#160d07';g.lineWidth=12;g.beginPath();g.moveTo(-32,-20);g.lineTo(8,0);g.stroke();g.strokeStyle='#d9a27a';g.lineWidth=7;g.beginPath();g.moveTo(-32,-20);g.lineTo(8,0);g.stroke();g.beginPath();g.arc(-39,-47,14,0,7);dolu(g,'#d9a27a','#160d07');g.beginPath();g.arc(-39,-52,14,3.1,6.4);dolu(g,c,'#160d07');g.restore();};
    for(var i=2;i>=0;i--){ad(W*.31-i*W*.12+k-o.w*7,1,'#24598f',Math.sin(t*9+i));ad(W*.69+i*W*.12+k,-1,'#8e2433',Math.sin(t*8+i));}
    g.fillStyle='#c22f35';g.fillRect(W/2+k-4,y-6,8,34);
    [-1,1].forEach(function(s){var x=W/2+s*W*.23,yy=H*.79,on=o.y===s&&!(o.kay>0);g.beginPath();g.roundRect(x-W*.2,yy-52,W*.4,104,18);dolu(g,on?'#e6bd62':'rgba(10,20,40,.75)',on?'#fff2c4':'#8f6a26',4);yazi(g,s<0?'Sol':'Sağ',x,yy+10,28,on?'#fff':'#a9b6c8');});}
};
})();
