/* ===== Adım 76: TELEFON SES DÜZELTMELERİ (iPhone sessiz anahtarı, arka plan dönüşü) ===== */
(function(){
 /* 1 saniyelik sessiz WAV: iOS'ta Web Audio'yu "medya" kategorisine alır, sessiz anahtar açıkken de ses gelir */
 function sessizWav(){const n=8000,b=new Uint8Array(44+n*2),d=new DataView(b.buffer),w=(o,s)=>{for(let i=0;i<s.length;i++)b[o+i]=s.charCodeAt(i);};w(0,'RIFF');d.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,16000,true);d.setUint16(32,2,true);d.setUint16(34,16,true);w(36,'data');d.setUint32(40,n*2,true);let bin='';for(let i=0;i<b.length;i++)bin+=String.fromCharCode(b[i]);return 'data:audio/wav;base64,'+btoa(bin);}
 let el=null,kilit=false;
 function ac(){try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback';}catch(e){}
  if(kilit||!document.body)return;try{if(el){const p0=el.play();if(p0&&p0.then)p0.then(()=>{kilit=true;}).catch(()=>{});return;}el=document.createElement('audio');el.id='sessizTutucu';el.src=sessizWav();el.loop=true;el.setAttribute('playsinline','');el.setAttribute('x-webkit-airplay','deny');el.volume=.01;el.style.display='none';document.body.appendChild(el);const p=el.play();if(p&&p.then)p.then(()=>{kilit=true;}).catch(()=>{});else kilit=true;}catch(e){}}
 function devam(){try{if(typeof CFG!=='undefined'&&CFG&&CFG.ses===false)return;ac();if(_AC&&_AC.state!=='running'){const p=_AC.resume();if(p&&p.then)p.then(()=>setTimeout(()=>{try{window.musKur&&window.musKur();window.ambKur&&window.ambKur();}catch(e){}},60)).catch(()=>{});}else setTimeout(()=>{try{window.musKur&&window.musKur();}catch(e){}},60);}catch(e){}}
 if(document.body){['touchstart','touchend','click'].forEach(ev=>document.addEventListener(ev,()=>{if(!kilit||(_AC&&_AC.state!=='running'))devam();},{passive:true,capture:true}));}
 if(document.addEventListener){document.addEventListener('visibilitychange',()=>{if(!document.hidden){setTimeout(devam,120);try{if(el&&el.paused&&kilit)el.play().catch(()=>{});}catch(e){}}else{try{if(el)el.pause();}catch(e){}}});
  window.addEventListener&&window.addEventListener('pageshow',()=>setTimeout(devam,150));
  window.addEventListener&&window.addEventListener('focus',()=>setTimeout(devam,150));}
 /* iOS ses bağlamı 'interrupted' olursa (arama, kilit ekranı) geri gelince yeniden başlat */
 setInterval(()=>{try{if(document.hidden||!_AC)return;if(_AC.state==='interrupted'||_AC.state==='suspended'){devam();}}catch(e){}},2500);
})();
