/* ===== ADIM 63: mühendislik, hekimlik, test menüsü ===== */
SKILLS.push({k:'muhendis',ad:'Mühendislik'},{k:'hekimlik',ad:'Hekimlik'});
ADAY_YOLDAS.push({ad:'',uzm:'muhendis',ucret:1.5,bedel:130,not:'Kuşatma makineleri kurar: mancınık ve top.'},{ad:'',uzm:'hekimlik',ucret:1.5,bedel:120,not:'Savaşta yaralıları kurtarır; kayıplar azalır.'});
(function(){const y=yoldasAday;yoldasAday=function(c){const r=y(c);const N=['Usta Yakup','Hekim Yusuf'],L=kulIsim(c).y||[];return r.map((a,i)=>i>=3?Object.assign({},a,{ad:N[i-3]}):a);};})();
function yoldasEf(u){let b=0;(S.yoldas||[]).forEach(y=>{if(y.uzm===u)b=Math.max(b,150+ylvl(y)*20);});return b;}
const muhEf=()=>(S.beceri.muhendis||0)+yoldasEf('muhendis');
const hekEf=()=>(S.beceri.hekimlik||0)+yoldasEf('hekimlik');
function askerKayipSv(n){const r=Math.min(.4,hekEf()/1000),k=Math.max(0,Math.round(n*(1-r))),kurt=n-k;const l=askerKayip(k);if(n>0&&hekEf()>0){kazan('hekimlik',4);if(kurt>0)gunlukYaz(`🩺 Hekimlik: ${kurt} yaralı ölümden kurtarıldı.`);}return l;}

/* test (hile) menüsü */
(function(){const _ay=ayarlarHTML;ayarlarHTML=function(){let h=_ay.apply(this,arguments);if(!(S&&S.ekran==='oyun'))return h;
 h+=`<label>🧪 Test menüsü</label><div class="seg"><button class="${CFG.hile?'on':''}" data-a="hile" data-k="ac">${CFG.hile?'Açık':'Aç'}</button><button class="${CFG.hile?'':'on'}" data-a="hile" data-k="kapat">Kapalı</button></div>`;
 if(CFG.hile){const T=[['para','💰','+5000 akçe'],['nam','⭐','Nam bir kademe'],['namMax','👑','Nam Efsane'],['asker','⚔','+100 asker'],['beceri','📚','Beceriler +200'],['malzeme','🪵','Malzeme (kereste, demir, kömür)'],['yoldas','👥','Mühendis ve hekim yoldaş'],['can','❤','Can, enerji, moral'],['gun','⏩','30 gün ilerle'],['fethet','🏰','Bulunduğum şehri fethet'],['haydut','🗡','Haydut savaşı başlat'],['kusat','🛡','Şehrime kuşatma başlat'],['komplo','🕵','Komplo başlat'],['savasIlan','🔥','Osmanlıya savaş ilan et'],['hepsi','🔓','Her şey açık'],['para0','🪙','Parayı sıfırla']];
  h+=`<style>.hilegrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}.hilegrid .chip{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4px;padding:10px 4px;font-size:12px;min-height:84px;margin:0}.hilegrid .chip span{font-size:26px;line-height:1}</style><div class="hilegrid">${T.map(([k,i,a])=>`<button class="chip" data-a="hile" data-k="${k}"><span>${i}</span>${a}</button>`).join('')}</div><p class="note">Sadece test içindir. Kayıt bozulmaz ama oyunun dengesini atlar.</p>`;}
 return h;};})();
function hileYap(k){const m={};
 if(k==='ac'){CFG.hile=true;cfgKaydet();return 'Test menüsü açıldı.';}
 if(k==='kapat'){CFG.hile=false;cfgKaydet();return 'Test menüsü kapandı.';}
 if(k==='para'){S.para+=5000;return '+5000 akçe.';}
 if(k==='para0'){S.para=0;return 'Para sıfırlandı.';}
 if(k==='nam'){const t=Math.min(NAM.length-1,nam()+1);S.itibar=Math.max(S.itibar,NAM[t].i);return 'Nam: '+NAM[t].ad;}
 if(k==='namMax'){S.itibar=Math.max(S.itibar,NAM[NAM.length-1].i);return 'Nam: Efsane';}
 if(k==='asker'){const t=nam()>=3?'yeniceri':'azap';askerEkle(t,50);askerEkle('okcu',50);S.asker.moral=100;return '+100 asker (sınırı aşabilir).';}
 if(k==='beceri'){SKILLS.forEach(s=>S.beceri[s.k]=clamp((S.beceri[s.k]||0)+200,0,1000));return 'Tüm beceriler +200.';}
 if(k==='malzeme'){S.stok.kereste=(S.stok.kereste||0)+40;S.stok.demir=(S.stok.demir||0)+30;S.stok.komur=(S.stok.komur||0)+20;return '+40 kereste, +30 demir, +20 kömür.';}
 if(k==='yoldas'){['muhendis','hekimlik'].forEach((u,i)=>{if(S.yoldas.length<3&&!S.yoldas.some(y=>y.uzm===u))S.yoldas.push({ad:['Usta Yakup','Hekim Yusuf'][i],uzm:u,ucret:1.5,lvl:6,xp:0});});return 'Yoldaşlar eklendi (en çok 3).';}
 if(k==='can'){S.can=100;S.enerji=100;S.asker.moral=100;return 'Can, enerji, moral doldu.';}
 if(k==='gun'){for(let i=0;i<30;i++){S.gun++;try{gunIsle();}catch(e){}}return '30 gün geçti.';}
 if(k==='fethet'){const c=S.sehir;if(!CITIES[c]||sahipOf(c)==='oyuncu')return 'Bu şehir zaten senin.';return fethet(c);}
 if(k==='haydut'){if(S.savas||S.aktif)return 'Şu an meşgulsün.';S.panel=null;S.mod='dunya';savasBaslat({ad:'Test Haydutları',sayi:30});return 'Savaş başladı.';}
 if(k==='kusat'){const L=mulkler();if(!L.length)return 'Önce bir şehir fethet.';const c=L[0],ks=krlKrallar().find(x=>true);if(!ks)return 'Krallık yok.';const D=diplo(ks);D.d='savas';D.bas=S.gun-9;krlKusatBasla(ks,c);return CITIES[c].ad+' kuşatıldı.';}
 if(k==='komplo'){const K=krl();K.komplo={f:'ord',gun:S.gun,bit:S.gun+14};return 'Komplo başladı (Krallık › Divan).';}
 if(k==='savasIlan'){const D=diplo('osm');D.d='savas';D.bas=S.gun-9;D.il=-50;return 'Osmanlı ile savaştasın.';}
 if(k==='hepsi'){CFG.hepsiAcik=true;cfgKaydet();return 'Her özellik açık.';}
 return null;}
(function(){const t=krlTik;krlTik=function(a,b){if(a==='hile'){let m=null;try{m=hileYap(b.dataset.k);}catch(e){m='Hata: '+e;}kaydet();if(m)toast(m);if($('#ov')&&!$('#ov').hidden)menuAc();else render();return true;}return t(a,b);};})();

(function(){const _ay=ayarlarHTML;ayarlarHTML=function(){let h=_ay.apply(this,arguments);if(!(S&&S.ekran==='oyun'))return h;
 return h+`<label>Cihaz denemesi</label><div class="seg"><button data-a="dene" data-k="ses">🔊 Ses</button><button data-a="dene" data-k="tit">📳 Titreşim</button><button data-a="dene" data-k="kapi">🚪 Kapı</button></div><p class="note">Ses gelmezse: telefonun yan sessiz düğmesini kapat (Safari sessizde ses çalmaz) ve ekrana bir kez dokun. iPhone'da titreşim yalnızca yeni iOS sürümlerinde ve hafif çalışır.</p>`;};
 const t=krlTik;krlTik=function(a,b){if(a==='dene'){const k=b.dataset.k;try{if(k==='ses'){_AC=_AC||new (window.AudioContext||window.webkitAudioContext)();if(_AC.state!=='running')_AC.resume();SFX.tok();setTimeout(()=>SFX.boru(.9),260);toast('🔊 Ses çalındı'+(_AC.state!=='running'?' (ses motoru uyanıyor, tekrar dene)':''));}
  else if(k==='tit'){titre([40,30,40]);toast('📳 Titreşim gönderildi'+(navigator.vibrate?'':' (bu cihazda sınırlı)'));}
  else if(k==='kapi'){if($('#ov'))$('#ov').hidden=true;window.kapiAc&&window.kapiAc(false);}}catch(e){toast('Hata: '+e);}return true;}return t(a,b);};})();
