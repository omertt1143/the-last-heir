/* DAMA (Türk daması, 8×8): window.__dama66.ac({ad, zor:1-3, arka, bitti(1|0)}). Taşlar ileri ve yana bir kare gider, komşu taşı düz atlayarak alır; almak mecburidir ve en çok taş alan yol seçilir.
   Son sıraya varan dama olur, düz çizgide istediği kadar gider. Rakip alfa-beta arar. Taşı kalmayan ya da oynayamayan kaybeder. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__dama66)return;
/* b[64]: 0 boş, 1 ben, 2 dama ben, -1 rakip, -2 dama rakip. Ben aşağıdan yukarı (satır azalır) */
var YON=[[-1,0],[1,0],[0,-1],[0,1]];
function kur(){var b=new Int8Array(64);for(var c=0;c<8;c++){b[8+c]=b[16+c]=-1;b[40+c]=b[48+c]=1;}return b;}
var ic=function(r,c){return r>=0&&r<8&&c>=0&&c<8;};
function almalar(b,k,s){var v=b[k],r=k>>3,c=k&7,L=[];b[k]=0;
  (function gez(r,c,yol,alan,son){var dal=0;YON.forEach(function(y){var dr=y[0],dc=y[1];if(son&&dr===-son[0]&&dc===-son[1])return;if(Math.abs(v)===1&&dr===s)return;/* er geri almaz */
      var rr=r+dr,cc=c+dc;if(Math.abs(v)===2)while(ic(rr,cc)&&b[rr*8+cc]===0){rr+=dr;cc+=dc;}
      if(!ic(rr,cc)||b[rr*8+cc]*s>=0)return;var av=rr*8+cc,q=b[av];rr+=dr;cc+=dc;if(!ic(rr,cc)||b[rr*8+cc]!==0)return;b[av]=0;
      do{dal=1;gez(rr,cc,yol.concat(rr*8+cc),alan.concat(av),y);rr+=dr;cc+=dc;}while(Math.abs(v)===2&&ic(rr,cc)&&b[rr*8+cc]===0);b[av]=q;});
    if(!dal&&alan.length)L.push({k:k,yol:yol,alan:alan});})(r,c,[],[],null);
  b[k]=v;return L;}
function hamleler(b,s){var A=[],n=0,k;for(k=0;k<64;k++)if(b[k]*s>0)almalar(b,k,s).forEach(function(h){if(h.alan.length>n){n=h.alan.length;A=[];}if(h.alan.length===n)A.push(h);});if(n)return A;
  for(k=0;k<64;k++){if(b[k]*s<=0)continue;var r=k>>3,c=k&7,d=Math.abs(b[k])===2;YON.forEach(function(y){if(!d&&y[0]===s)return;var rr=r+y[0],cc=c+y[1];while(ic(rr,cc)&&b[rr*8+cc]===0){A.push({k:k,yol:[rr*8+cc],alan:[]});if(!d)break;rr+=y[0];cc+=y[1];}});}return A;}
function oyna(b,h){var n=new Int8Array(b),v=n[h.k],s=v>0?1:-1,u=h.yol[h.yol.length-1];n[h.k]=0;h.alan.forEach(function(a){n[a]=0;});if(Math.abs(v)===1&&(u>>3)===(s>0?0:7))v=2*s;n[u]=v;return n;}
function deger(b){var t=0;for(var k=0;k<64;k++){var v=b[k];if(!v)continue;var r=k>>3;t+=v===1?100+(7-r)*4:v===2?420:v===-1?-100-r*4:-420;}return t;}
function ara(b,s,d,a,z){var L=hamleler(b,s);if(!L.length)return -9000-d;if(d<=0&&!L[0].alan.length||d<-4)return deger(b)*s;L.sort(function(x,y){return y.alan.length-x.alan.length;});for(var i=0;i<L.length;i++){var p=-ara(oyna(b,L[i]),-s,d-1,-z,-a);if(p>a)a=p;if(a>=z)break;}return a;}
function sec(b,s,zor){var L=hamleler(b,s),en=-1e9,H=null;L.forEach(function(h){var p=-ara(oyna(b,h),-s,zor,-1e6,1e6)+Math.random()*[0,70,26,6][zor];if(p>en){en=p;H=h;}});return H;}
var K=null;
function ac(o){if(K)return;var b=kur(),sira=1,sc=-1,H=[],bit=0,son=[],n=0;
  K=document.createElement('div');K.id='dm66';K.innerHTML='<div class="ar" style="background-image:url('+(o.arka||'kart/mekan/han.jpg')+')"></div><header><span class="yz">'+(o.yuz||'')+'</span><div><b></b><small></small></div></header><div class="th" role="grid"></div><p class="ip"></p><footer><button type="button" data-d="pes">Pes et</button></footer>';
  document.body.appendChild(K);try{var k=window.__krallik.simdi();[['g','g'],['p','p1'],['m','m']].forEach(function(x){K.style.setProperty('--'+x[0],k[x[1]]);});}catch(e){}
  var q=function(s){return K.querySelector(s);};q('header b').textContent=o.ad||'Rakip';
  function say(s){var t=0;for(var i=0;i<64;i++)if(b[i]*s>0)t++;return t;}
  function ciz(){H=sira>0&&!bit?hamleler(b,1):[];var ner={},tas={};H.forEach(function(h){tas[h.k]=1;if(h.k===sc)ner[h.yol[h.yol.length-1]]=1;});
    q('.th').innerHTML=Array.from(b).map(function(v,i){return '<button type="button" data-i="'+i+'" class="'+(((i>>3)+(i&7))%2?'k':'a')+(ner[i]?' hd':'')+(i===sc?' sc':'')+(son.indexOf(i)>=0?' sn':'')+(tas[i]&&sc<0&&H[0].alan.length?' mc':'')+'" aria-label="'+(i>>3)+','+(i&7)+'">'+(v?'<i class="'+(v>0?'b':'r')+(Math.abs(v)===2?' d':'')+'"></i>':'')+'</button>';}).join('');
    q('header small').textContent='Onun '+say(-1)+' taşı, senin '+say(1)+' taşın';q('.ip').textContent=bit?'':sira<0?(o.ad||'Rakip')+' düşünüyor…':H.length&&H[0].alan.length?'Taş almak mecburi: parlayan taşla al.':sc>=0?'Gideceği kareye dokun.':'Taşına dokun, sonra kareye. İleri ve yana gider.';}
  function bitir(z){if(bit)return;bit=1;ciz();q('.ip').textContent=z?'Kazandın!':'Kaybettin.';q('footer').innerHTML='<button type="button" data-d="tamam">Devam</button>';K.dataset.z=z;}
  function rakip(){setTimeout(function(){if(!K||bit)return;var h=sec(b,-1,o.zor||2);if(!h)return bitir(1);b=oyna(b,h);son=[h.k,h.yol[h.yol.length-1]];sira=1;try{SFX.tik();}catch(e){}if(++n>90)return bitir(say(1)>=say(-1)?1:0);if(!hamleler(b,1).length){ciz();return bitir(0);}ciz();},420);}
  K.addEventListener('click',function(e){e.stopPropagation();var d=e.target.closest('[data-d]');if(d){if(d.dataset.d==='pes'){if(d.dataset.e){bitir(0);}else{d.dataset.e=1;d.textContent='Pes etmek için bir daha dokun';}return;}var z=+K.dataset.z;K.remove();K=null;o.bitti(z);return;}
    var t=e.target.closest('[data-i]');if(!t||sira<0||bit)return;var i=+t.dataset.i,h=H.find(function(x){return x.k===sc&&x.yol[x.yol.length-1]===i;});
    if(h){b=oyna(b,h);son=[h.k,i];sc=-1;sira=-1;try{SFX.tik();}catch(x){}ciz();if(!hamleler(b,-1).length)return bitir(1);rakip();return;}
    sc=b[i]>0&&H.some(function(x){return x.k===i;})?i:-1;ciz();});
  ciz();window.__dama66.D={get b(){return b;},set b(x){b=x;ciz();},bitir:bitir};}
var st=document.createElement('style');st.textContent='#dm66{--g:#0a2148;--p:#12305f;--m:#e6bd62;position:fixed;inset:0;z-index:8800;background:#120c08;color:#f4efe2;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(14px + env(safe-area-inset-bottom,0px))}#dm66 .ar{position:absolute;inset:0;background:center/cover;filter:brightness(.4)}#dm66>*:not(.ar){position:relative;width:100%;max-width:460px;margin:0 auto}'+
'#dm66 header{display:flex;align-items:center;gap:12px}#dm66 .yz{width:70px;height:82px;border-radius:12px;overflow:hidden;border:2px solid var(--m);flex:none}#dm66 .yz svg{width:100%;height:100%;display:block}#dm66 header b{display:block;font-size:22px}#dm66 header small{font-size:15px;color:#d9cfbb}'+
'#dm66 .th{display:grid;grid-template-columns:repeat(8,1fr);aspect-ratio:1;box-sizing:border-box;padding:7.05%;background:#3a2110 url(kart/usta/dama.jpg) center/100% 100%;border-radius:8px;box-shadow:0 0 0 2px var(--m),0 14px 34px #000a}#dm66 .th button{position:relative;border:0;padding:0;margin:0;min-height:0;border-radius:0;background:none;box-shadow:none}#dm66 .th .sn{box-shadow:inset 0 0 0 3px #ffffff66}#dm66 .th .sc{box-shadow:inset 0 0 0 4px var(--m)}#dm66 .th .hd::after{content:"";position:absolute;inset:32%;border-radius:50%;background:#2f8f4e}#dm66 .th .mc{box-shadow:inset 0 0 0 4px #e8564a}'+
'#dm66 .th i{position:absolute;inset:11%;border-radius:50%;box-shadow:0 4px 0 #0007,inset 0 0 0 4px #0002}#dm66 .th .b{background:radial-gradient(circle at 36% 30%,#fffdf4,#d8c9a4)}#dm66 .th .r{background:radial-gradient(circle at 36% 30%,#8d3a2c,#3a0f0b)}#dm66 .th .d::before{content:"";position:absolute;inset:26%;border-radius:50%;border:3px solid var(--m);background:#0002}'+
'#dm66 .ip{margin:0 auto;min-height:26px;text-align:center;font-size:17px}#dm66 footer button{width:100%;min-height:52px;font:inherit;font-size:18px;color:#2a1a05;font-weight:700;background:linear-gradient(#f0cd7c,#c8973c);border:1px solid #fbe2a4;border-radius:12px}#dm66 footer [data-d=pes]{background:var(--p);color:#f4efe2;border-color:var(--m);font-weight:400}';document.head.appendChild(st);
window.__dama66={ac:ac,acik:function(){return !!K;},kur:kur,hamleler:hamleler,oyna:oyna,sec:sec};
})();
