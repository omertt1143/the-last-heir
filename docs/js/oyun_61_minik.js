/* KÜÇÜK OYUNLAR: şehirde çıkan olayların zar yerine oynanan hâli (window.__mk61).
   Kural: tek tuşla biten, sonucu gizlice belirlenen olay olmaz; kısa bir oyunla çözülür. Yeni oyun OYUN[<olay id>] = {sec, kur, adim, ciz, nasil} olarak eklenir;
   sec: hangi seçenek oyunu açar. İsteğe bağlı: bec (beceri), sade (üst ve nefes çubuğu yok), tus (düğme yazısı, 0 = düğme yok), bas/surukle/birak(o,x,y,W,H), alt, bitis. Ek oyunlar oyun_64_minik_ek.js'te. Bitince sonuç o.v.mk (1/0) olarak olayın kendi sec() işlevine verilir (oyun_15); node testlerinde oyun açılmaz, eski yol çalışır. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__mk61||typeof krlTik!=='function')return;
var kls=function(x,a,b){return Math.max(a,Math.min(b,x));},R=Math.random;
var ses=function(k){try{if(typeof SFX!=='undefined'&&SFX[k])SFX[k]();}catch(e){}},titre=function(n){try{if(!(typeof CFG!=='undefined'&&CFG.tit===false)&&navigator.vibrate)navigator.vibrate(n);}catch(e){}};
var OYUN={};
/* ---- bilek güreşi: rakip gevşeyince bas, yüklenince bırak; basılı tutmak nefes yer. Dövüş becerisi kolunu güçlendirir ---- */
OYUN.bilek={sec:'evet',ad:'Bilek güreşi',arka:'kart/arka/han.jpg',
  nasil:['<b>Basılı tut</b>, kolunu bastır','Rakip <b>gevşeyince</b> yüklen, <b>yüklenince</b> bırak','Nefesin biterse kolun düşer'],
  kur:function(b,nm){return {x:0,n:100,t:0,e:'dur',et:1.2,yor:0,g:.86+Math.min(1,b/1000)*.55,r:1+nm*.05,son:null,bas:0,sal:0};},
  adim:function(o,dt,bas){if(o.son!=null)return;o.t+=dt;o.et-=dt;o.sal=Math.max(0,o.sal-dt);
    if(o.et<=0){if(o.e==='yuk'||o.e==='gev'){o.e='dur';o.et=.55+R()*.75;}else if(o.e==='uyar'){o.e='yuk';o.et=.85+R()*.55;o.sal=.2;}else if(R()<.5){o.e='uyar';o.et=.42;}else{o.e='gev';o.et=.95+R()*.5;}}
    if(o.yor>0){o.yor-=dt;bas=false;}o.bas=bas;
    o.n=kls(o.n+(bas?(o.e==='yuk'?-62:-30):34)*dt,0,100);if(o.n<=0&&!(o.yor>0))o.yor=1.7;
    var h=bas?{dur:.13,uyar:.02,yuk:-.62,gev:.46}[o.e]*(o.e==='yuk'?1/o.g:o.g):{dur:-.05,uyar:-.05,yuk:-.13,gev:-.01}[o.e]/o.g;if(o.yor>0)h-=.22;
    o.x+=h*(h<0?o.r:1/o.r)*dt;if(o.x>=1)o.son=1;else if(o.x<=-1)o.son=0;else if(o.t>40)o.son=o.x>0?1:0;},
  yazi:function(o){return o.yor>0?['Nefesin bitti!','#ff9172']:{dur:['Kollar kilitli','#f4efe2'],uyar:['Kasılıyor…','#ffd45e'],yuk:['Yükleniyor! Bırak','#ff7a58'],gev:['Gevşedi! Bastır','#8fe39a']}[o.e];},
  ciz:function(g,o,W,H,t){var Y=H*.67,cx=W/2,a=o.x*1.18+(o.e==='yuk'?Math.sin(t*46)*.018:o.bas?Math.sin(t*38)*.01:0),RR=Math.min(H*.27,W*.5),hx=cx+Math.sin(a)*RR,hy=Y-Math.cos(a)*RR*.96-10;
    /* masa */
    g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(cx,Y+58,W*.56,26,0,0,7);g.fill();var m=g.createLinearGradient(0,Y-14,0,Y+70);m.addColorStop(0,'#a06f3e');m.addColorStop(.35,'#7d522b');m.addColorStop(1,'#4a2e17');g.fillStyle=m;g.strokeStyle='#23150a';g.lineWidth=3;
    g.beginPath();g.moveTo(-10,Y-12);g.lineTo(W+10,Y-12);g.lineTo(W+10,Y+34);g.lineTo(-10,Y+34);g.closePath();g.fill();g.stroke();g.fillStyle='#3a2412';g.fillRect(-10,Y+34,W+20,16);g.strokeStyle='rgba(35,21,10,.5)';g.lineWidth=1.6;for(var i=0;i<4;i++){g.beginPath();g.moveTo(-10,Y-2+i*9);g.bezierCurveTo(W*.3,Y-5+i*9,W*.6,Y+2+i*9,W+10,Y-3+i*9);g.stroke();}
    /* minderler: kim yenilirse oraya düşer */
    [[-1,'#7a1f2a'],[1,'#1f4f7a']].forEach(function(q){g.fillStyle=q[1];g.strokeStyle='#1a0f08';g.lineWidth=2.5;g.beginPath();g.ellipse(cx+q[0]*RR*.98,Y-14,46,11,0,0,7);g.fill();g.stroke();});
    var kol=function(ex,yen,yen2,ten,ten2,on){var dx=hx-ex,dy=hy-(Y-12),L=Math.hypot(dx,dy),q=Math.atan2(dy,dx);g.save();g.translate(ex,Y-12);g.rotate(q);
      var G=g.createLinearGradient(0,-30,0,30);G.addColorStop(on?0:1,ten);G.addColorStop(on?1:0,ten2);g.fillStyle=G;g.strokeStyle='#20130b';g.lineWidth=3.2;g.lineJoin='round';
      g.beginPath();g.moveTo(0,-26);g.bezierCurveTo(L*.3,-37,L*.55,-25,L*.84,-15);g.lineTo(L*.84,15);g.bezierCurveTo(L*.55,25,L*.3,35,0,26);g.closePath();g.fill();g.stroke();
      g.strokeStyle='rgba(60,25,10,.38)';g.lineWidth=2;g.beginPath();g.moveTo(L*.42,-14);g.quadraticCurveTo(L*.6,-9,L*.76,-7);g.moveTo(L*.4,9);g.quadraticCurveTo(L*.55,7,L*.72,5);g.stroke();
      var S=g.createLinearGradient(0,-36,0,36);S.addColorStop(0,yen);S.addColorStop(1,yen2);g.fillStyle=S;g.strokeStyle='#160d07';g.lineWidth=3.2;g.beginPath();g.moveTo(-34,-30);g.quadraticCurveTo(L*.1,-43,L*.4,-33);g.quadraticCurveTo(L*.44,0,L*.4,32);g.quadraticCurveTo(L*.1,42,-34,30);g.closePath();g.fill();g.stroke();
      g.strokeStyle='#d9a441';g.lineWidth=4;g.beginPath();g.moveTo(L*.385,-32);g.quadraticCurveTo(L*.425,0,L*.385,31);g.stroke();g.restore();};
    kol(cx+RR*.62,'#8e2433','#4f101b','#c98f62','#9a6238',0);kol(cx-RR*.62,'#24598f','#112f55','#e0aa7c','#b57a4c',1);
    /* kenetli eller */
    g.save();g.translate(hx,hy);g.rotate(a*.75);g.lineJoin=g.lineCap='round';g.strokeStyle='#20130b';g.lineWidth=3.2;
    g.fillStyle='#c98f62';g.beginPath();g.roundRect(-14,-30,44,56,18);g.fill();g.stroke();g.fillStyle='#e0aa7c';g.beginPath();g.roundRect(-31,-27,44,56,18);g.fill();g.stroke();
    for(i=0;i<4;i++){g.fillStyle=i%2?'#c98f62':'#cf976a';g.beginPath();g.roundRect(-30,-22+i*12,27,11.5,6);g.fill();g.lineWidth=2.2;g.stroke();}for(i=0;i<4;i++){g.fillStyle='#e3b086';g.beginPath();g.roundRect(5,-20+i*12,25,11.5,6);g.fill();g.stroke();}
    g.fillStyle='#e0aa7c';g.beginPath();g.roundRect(-12,-39,30,15,8);g.fill();g.stroke();g.restore();
    /* rakibin hâli: ellerin çevresinde halka */
    var c={yuk:'255,90,60',gev:'120,230,140',uyar:'255,205,80'}[o.e];if(c){g.strokeStyle='rgba('+c+','+(.55+Math.sin(t*14)*.3)+')';g.lineWidth=5;g.beginPath();g.arc(hx,hy,54+Math.sin(t*10)*4,0,7);g.stroke();}
    if(o.e==='yuk'||(o.bas&&o.n<35)){g.fillStyle='rgba(190,225,255,.85)';for(i=0;i<3;i++){var f=(t*1.6+i*.37)%1;g.beginPath();g.ellipse(hx+(i-1)*44,hy-40+f*46,2.6,4.4,0,0,7);g.fill();}}}
};
var K=null;
function ac(id,o,bitti){var T=OYUN[id],b=(S.beceri&&S.beceri[T.bec||'dovus'])||0,nm=0;try{nm=nam();}catch(e){}var D=T.kur(b,nm),bas=false,basla=0,son=0,t=0,bt=0,ls='',W=1,H=1;
  K=document.createElement('div');K.id='mk61';K.innerHTML='<div class="ar" style="background-image:url('+T.arka+')"></div><canvas></canvas><div class="us"><b>'+T.ad+'</b><span></span><div class="yr"><i></i></div></div><div class="al"><div class="nf"><i></i></div><button type="button" class="bs">Basılı tut</button></div><div class="ka"><div><h3>'+T.ad+'</h3><p>'+(T.alt||'Rakibin: ')+String(o.ad||'').replace(/[<>&]/g,'')+'</p><ul>'+T.nasil.map(function(x){return '<li>'+(window.__dil?window.__dil.cevir(x):x)+'</li>';}).join('')+'</ul><button type="button">Başla</button></div></div>';
  document.body.appendChild(K);if(T.sade){K.querySelector('.yr').style.display=K.querySelector('.nf').style.display='none';}if(T.tus===0)K.querySelector('.bs').style.display='none';else if(T.tus)K.querySelector('.bs').textContent=T.tus;var cv=K.querySelector('canvas'),g=cv.getContext('2d'),q=function(s){return K.querySelector(s);},yz=q('.us span'),yr=q('.yr i'),nf=q('.nf i'),bs=q('.bs');
  try{var k=window.__krallik.simdi();[['g','g'],['p','p1'],['m','m'],['mk','mk'],['y','y'],['s','s']].forEach(function(x){K.style.setProperty('--'+x[0],k[x[1]]);});}catch(e){}
  var boy=function(){var r=Math.min(2,devicePixelRatio||1);W=K.clientWidth;H=K.clientHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0);};boy();window.addEventListener('resize',boy);
  var tut=function(e){if(!basla||e.target.closest('.ka'))return;e.preventDefault();bas=true;bs.classList.add('on');if(T.bas)T.bas(D,e.clientX,e.clientY,W,H);},birak=function(e){if(bas&&basla&&T.birak)T.birak(D,e.clientX,e.clientY,W,H);bas=false;bs.classList.remove('on');},surun=function(e){if(bas&&basla&&T.surukle)T.surukle(D,e.clientX,e.clientY,W,H);};
  K.addEventListener('pointerdown',tut);window.addEventListener('pointermove',surun);window.addEventListener('pointerup',birak);window.addEventListener('pointercancel',birak);K.addEventListener('contextmenu',function(e){e.preventDefault();});
  q('.ka button').onclick=function(){q('.ka').remove();basla=1;ses('tik');};
  var kap=function(){window.removeEventListener('resize',boy);window.removeEventListener('pointermove',surun);window.removeEventListener('pointerup',birak);window.removeEventListener('pointercancel',birak);var x=K;K=null;if(x)x.remove();bitti(D.son);};
  var kare=function(ms){if(!K)return;requestAnimationFrame(kare);var dt=Math.min(.05,(ms-(son||ms))/1000);son=ms;t+=dt;if(basla){var e0=D.e;for(var z=dt;z>0;z-=1/60)T.adim(D,Math.min(z,1/60),bas);if(D.e!==e0&&D.e==='yuk'){titre(35);ses('vur');}}
    g.clearRect(0,0,W,H);T.ciz(g,D,W,H,t);var y=D.son!=null?(D.son?[(T.bitis||['Kazandın!'])[0],'#ffe07a']:[(T.bitis||['','Bileğin düştü'])[1],'#ff9172']):basla?T.yazi(D):['',''];if(ls!==y[0]){ls=y[0];yz.textContent=y[0];yz.style.color=y[1];}
    yr.style.left=(50+D.x*50)+'%';nf.style.width=D.n+'%';if(D.son!=null){bt+=dt;if(bt===dt){titre(D.son?60:120);}if(bt>1.25)kap();}};
  requestAnimationFrame(kare);window.__mk61.D=D;}
var st=document.createElement('style');
st.textContent='#mk61{--g:#0a2148;--p:#12305f;--m:#e6bd62;--mk:#8f6a26;--y:#f4efe2;--s:#a9c3d9;position:fixed;inset:0;z-index:8800;background:#120c08;color:var(--y);overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}#mk61 .ar{position:absolute;inset:0;background:center/cover;filter:brightness(.5) saturate(.85)}#mk61 canvas{position:absolute;inset:0;width:100%;height:100%}'+
'#mk61 .us{position:absolute;left:16px;right:16px;top:calc(18px + env(safe-area-inset-top,0px));text-align:center;pointer-events:none}#mk61 .us b{display:block;font-size:24px;color:var(--m);font-weight:400}#mk61 .us span{display:block;min-height:36px;margin-top:8px;font-size:25px;font-weight:700;text-shadow:0 2px 8px #000}#mk61 .yr{position:relative;height:14px;margin:8px auto 0;max-width:360px;border-radius:8px;border:1px solid var(--mk);background:linear-gradient(90deg,#8e2433,#2a1a14 50%,#24598f)}#mk61 .yr i{position:absolute;top:-6px;bottom:-6px;width:8px;margin-left:-4px;border-radius:4px;background:var(--m);box-shadow:0 0 8px #000}'+
'#mk61 .al{position:absolute;left:16px;right:16px;bottom:calc(20px + env(safe-area-inset-bottom,0px));max-width:420px;margin:0 auto}#mk61 .nf{height:10px;border-radius:6px;background:rgba(0,0,0,.55);border:1px solid var(--mk);overflow:hidden;margin-bottom:10px}#mk61 .nf i{display:block;height:100%;background:#7cc7ff}#mk61 button{width:100%;min-height:72px;font:inherit;font-size:22px;color:#2a1a05;background:linear-gradient(#f0cd7c,#c8973c);border:1px solid #fbe2a4;border-radius:14px;font-weight:700}#mk61 .bs.on{transform:scale(.97);background:linear-gradient(#d9a94c,#a87722)}'+
'#mk61 .ka{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(4,8,18,.6)}#mk61 .ka>div{width:100%;max-width:380px;background:linear-gradient(var(--p),var(--g));border:1px solid var(--m);border-radius:18px;padding:20px 18px}#mk61 h3{margin:0;text-align:center;font-size:27px;font-weight:400;color:var(--m)}#mk61 .ka p{margin:6px 0 12px;text-align:center;color:var(--s)}#mk61 ul{margin:0 0 16px;padding:0;list-style:none;display:grid;gap:8px;font-size:17px}#mk61 li{padding:10px 12px;border:1px solid var(--mk);border-radius:10px}#mk61 li b{color:var(--m)}#mk61 .ka button{min-height:54px;font-size:19px}';
document.head.appendChild(st);
var _k=krlTik;krlTik=function(a,b){try{var d=b&&b.dataset,o=S&&S.olay161,T=o&&OYUN[o.id];
    if(a==='krl'&&d&&d.t==='ol161'&&T&&d.k===T.sec&&(!o.v||o.v.mk==null)&&!(typeof process!=='undefined'&&process.versions&&process.versions.node)){if(K)return true;
      ac(o.id,o,function(z){if(S.olay161!==o)return;o.v=o.v||{};o.v.mk=z;_k(a,{dataset:{t:'ol161',k:T.sec}});});return true;}}catch(e){if(window.console)console.error('mk61',e);}
  return _k.apply(this,arguments);};
window.__mk61={OYUN:OYUN,ses:ses,titre:titre,ac:ac,acik:function(){return !!K;}};
})();
