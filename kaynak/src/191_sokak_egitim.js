/* ================= ADIM 191: ARKA SOKAK EĞİTİM KARTLARI =================
   Her yeni işin ekranı ilk açıldığında resimli, kısa bir "nasıl oynanır" kartı çıkar.
   Sonradan sağ alttaki ❔ ile yeniden açılır. */
(function(){
if(typeof window==='undefined'||window.__tk191)return;window.__tk191=1;
const K={
 /* ---- şehir yapıları ---- */
 pazar:{ad:'Pazar',ik:'⚖',img:'kart/mekan/pazar.jpg',m:[['🟢','<b>Ucuz</b> olanı al'],['🔴','<b>Pahalı</b> şehirde sat'],['🗡','Silah tezgâhı da burada']]},
 arena:{ad:'Arena',ik:'🏟',img:'kart/arka/arena.jpg',m:[['⚔','<b>Dövüş:</b> akçe ve nam'],['🪖','<b>Asker al:</b> ordun büyür'],['🏆','<b>Turnuva:</b> üç tur, büyük ödül']]},
 han:{ad:'Han',ik:'🏚',img:'kart/mekan/han.jpg',m:[['🛏','<b>Kal:</b> can ve enerji dolar'],['🗣','<b>Hancı:</b> haber ve iş'],['🧑‍🤝‍🧑','<b>Yoldaş</b> burada bulunur']]},
 tuccar:{ad:'Tüccar',ik:'🧳',img:'kart/mekan/pazar2.jpg',m:[['👘','<b>Terzi:</b> iyi giyin, saygı gör'],['🐪','<b>Kervan:</b> senin yerine ticaret'],['📚','<b>Sahaf:</b> kitap, kalıcı beceri']]},
 demirci:{ad:'Demirci',ik:'⚒',img:'kart/mekan/demirhane.jpg',m:[['🗡','<b>Silah</b> dövdür'],['🛡','<b>Zırh</b> al'],['🔨','Zanaatin artınca kalite artar']]},
 lord:{ad:'Lordun salonu',ik:'🏛',img:'kart/mekan/divan.jpg',m:[['🙇','<b>Huzur:</b> konuş, gönlünü kazan'],['🎁','<b>Hediye:</b> ilişki artar'],['📜','<b>Hizmet:</b> maaş, tımar, ordu']]},
 banka:{ad:'Sarraf',ik:'🏦',img:'kart/mekan/sarraf.jpg',m:[['💰','<b>Yatır:</b> faiz kazan'],['📝','<b>Borç al:</b> zamanında öde'],['⚠','Ödemeyene sarraf peşine düşer']]},
 mulk:{ad:'Mülk',ik:'🏡',img:'kart/mekan/hazine.jpg',m:[['🌾','<b>Çiftlik, maden, han</b> al'],['📈','Her hafta gelir'],['⏳','Kendini ~10 haftada öder']]},
 atolye0:{ad:'Atölye',ik:'🏗',img:'kart/mekan/atolye.jpg',m:[['🏗','<b>Kur</b>, kendi üretsin'],['💵','Her hafta satar'],['🌾','Hammadde yakınsa kâr artar']]},
 kervan:{ad:'Kervan',ik:'🐪',img:'kart/mekan/pazar2.jpg',m:[['🧑‍💼','<b>Kervanbaşı</b> tut'],['🛡','<b>Muhafız</b> koy, yağma azalır'],['💵','Kâr kendiliğinden gelir']]},
 sahaf:{ad:'Sahaf',ik:'📚',img:'kart/mekan/kutuphane.jpg',m:[['📖','<b>Kitap al</b>, oku'],['⭐','Beceri kalıcı artar'],['🔎','Kitap nadir; görünce al']]},
 mekan:{ad:'Mekân',ik:'🕌',img:'kart/mekan/hamam.jpg',m:[['♨','<b>Hamam:</b> can dolar'],['🙏','<b>İbadet:</b> ordu morali'],['🧑‍🤝‍🧑','Kişilerle tanış']]},
 harita:{ad:'Dünya haritası',ik:'🗺',img:'kart/mekan/ordugah.jpg',m:[['👆','<b>Şehre dokun</b>, yola çık'],['🍞','<b>Erzak</b> al, yolda tükenmesin'],['🏴','Haydutları kovala, yağmala']]},
 arka:{ad:'Arka sokaklar',ik:'🕶',img:'kart/arka/sokak.jpg',m:[['🥊','<b>Yasak dövüş:</b> saygı kazan'],['🕶','<b>Gizli işler:</b> kese, soygun, kaçak'],['🔥','Dikkat: <b>aranma</b> artar']]},
 /* ---- arka sokak işleri ---- */
 namli:{ad:'Sokağın Namlıları',ik:'🏆',img:'kart/cep/cukur.jpg',m:[['🥊','Önce <b>mahalle şampiyonunu</b> yen'],['📍','Aynı şehirde, <b>3 sıra üstüne</b> meydan oku'],['👑','Bir numara: <b>Demir Dalan</b>']]},
 cep:{ad:'Yankesicilik',ik:'👛',img:'kart/cep/el_kes.jpg',m:[['👀','<b>Dalgın</b> birini seç'],['🚶','Yavaşça <b>yaklaş</b>'],['✂','Bakmadığı an <b>kes</b>']]},
 ev:{ad:'Ev soygunu',ik:'🏠',img:'kart/cep/kilit.jpg',m:[['🔒','<b>Kilidi</b> aç'],['🤫','Sessiz ol, <b>gürültü</b> uyandırır'],['🎒','Malı <b>atölyede</b> işle, kara borsada sat']]},
 kacak:{ad:'Kaçakçılık',ik:'📦',img:'kart/cep/yol_ana.jpg',m:[['🧍','<b>Muhafıza</b> bak'],['💰','Rüşvet ya da başka yol'],['🚚','Yükü <b>teslim et</b>']]},
 sahte:{ad:'Sahte evrak',ik:'📜',img:'kart/mekan/kutuphane.jpg',m:[['🔍','Asıl belgeye <b>bak</b>'],['✒','Aynısını <b>seç</b>'],['💰','İyi kopya iyi para']]},
 barbut:{ad:'Barbut',ik:'🎲',img:'kart/cep/barbut_masa.jpg',m:[['🎲','Zar at, <b>yüksek</b> kazanır'],['👀','Karşı taraf <b>dalgınken</b> hile yap'],['⚠','Yakalanırsan dayak']]},
 santaj:{ad:'İz sürme · şantaj',ik:'🕵',img:'kart/mekan/casus.jpg',m:[['👣','Adamı <b>izle</b>'],['🧩','<b>3 ipucu</b> topla'],['💰','Sırrı <b>sat</b> ya da şantaj yap']]},
 tayfa:{ad:'Tayfa',ik:'👥',img:'kart/arka/sokak.jpg',m:[['🤝','<b>Adam</b> tut'],['🗺','<b>İşe</b> gönder'],['💵','Haftalık pay öde']]},
 hub:{ad:'Gizli işler',ik:'🕶',img:'kart/arka/sokak.jpg',m:[['🃏','Bir <b>iş</b> seç'],['⭐','Rütben arttıkça <b>yeni işler</b>'],['🔥','Her iş <b>aranma</b> getirir']]},
 atolye:{ad:'Atölye · kara borsa',ik:'⚒',img:'kart/mekan/atolye.jpg',m:[['🎒','Çalıntı mal <b>ham satılmaz</b>'],['⚒','Atölyede <b>işle</b>'],['🕶','<b>Kara borsada</b> sat']]},
 /* ---- devlet ve savaş ---- */
 divan:{ad:'Divan',ik:'🏛',img:'kart/mekan/divan.jpg',m:[['🗳','Lordlar <b>oy</b> verir'],['🎖','<b>Nüfuzla</b> ikna et'],['🏰','Tımar ve savaş burada karar']]},
 sefer:{ad:'Ortak sefer',ik:'🚩',img:'kart/mekan/ordugah.jpg',m:[['📜','Ulak gelir: <b>katıl</b>'],['🥁','Orduyla <b>yürü</b>'],['🏰','Hücumu sen aç, ganimet al']]},
 in:{ad:'Eşkıya ini',ik:'🏕',img:'kart/savas/arazi_orman.jpg',m:[['🌙','<b>Gece baskını:</b> nöbetçileri yen'],['👑','Sonda <b>reis</b> çıkar'],['💰','Yağma ve esirler senin']]},
 duello:{ad:'Rakibin duruşunu oku',ik:'⚔',ozel:1}};

function aktif(){try{
 const gor=el=>!!(el&&(el.offsetParent!==null||el.getClientRects().length));
 if(gor(document.querySelector('#nf193 .nf-liste')))return 'divan';
 if(gor(document.querySelector('#sf194')))return 'sefer';
 if(gor(document.querySelector('.in195 .in-bil')))return 'in';
 if(S.duello&&!S.duello.bitti&&S.duello.faz==='sec'&&document.querySelector('.duelfs'))return 'duello';
 if(UI.sz186&&UI.sz186.is)return UI.sz186.is;
 if(UI.gi188)return UI.gi188.is||'hub';
 if(UI.sy185)return UI.sy185==='namli'?'namli':'cep';
 if(UI.sr187)return 'tayfa';
 if(S.panel==='arka'&&(UI.arkaSek==='atolye'||UI.arkaSek==='kbors'))return 'atolye';
 if(S.ekran!=='oyun'||S.hikayeKart||S.sohbet||S.konusma||S.enc||S.yerOlay||S.savas||S.duello||S.kusatma)return null;
 if(S.mod==='dunya'&&!S.panel&&!(S.aktif&&!S.aktif.durdu))return 'harita';
 const p=S.panel||'';if(!p)return null;
 if(p==='tuccar'){const t=UI.tucSek;return (t==='kervan'||t==='sahaf')?t:'tuccar';}
 if(p.startsWith('m_'))return 'mekan';if(p==='atolye')return 'atolye0';
 return ({pazar:1,arena:1,han:1,demirci:1,lord:1,banka:1,mulk:1,arka:1,kervan:1})[p]?p:null;}catch(e){}return null;}
function durusHTML(){const st=(S.duello&&S.duello.set179)||'kabadayi';
 const P=[[2,'⟵ Soldan savuruyor','🛡 Sol blok'],[3,'Sağdan savuruyor ⟶','🛡 Sağ blok'],[4,'⬇ Tepeden indiriyor','⬇ Eğil'],[5,'Solunu kapattı','⚔ Sağ vuruş'],[6,'Sağını kapattı','⚔ Sol vuruş'],[7,'Dengesi bozuk','⚔ Hemen vur']];
 return `<div class="tk-kart dr195"><div class="tk-ic"><small>Nasıl oynanır · tur durdu</small><b>⚔ Rakibin duruşunu oku</b>
 <p class="dr-not">Rakip vurmadan önce kolunu ve kılıcını kaldırır. Duruşa bak, alttaki düğmeye bas.</p>
 <div class="dr-iz">${P.map(([k,a,b])=>`<div><i style="background-image:url(kart/duel/${st}.webp);background-position:${((k-1)/6*100).toFixed(3)}% 0"></i><span>${a}</span><b>${b}</b></div>`).join('')}</div>
 <p class="dr-not">Ok her zaman çıkmaz; dövüş becerin arttıkça daha sık görürsün. Sağ üstteki ❔ bu kartı yeniden açar.</p>
 <button class="tk-ok" data-tk="ok">Anladım, devam</button></div></div>`;}
function goster(k){const T=K[k];if(!T)return;let o=document.getElementById('tk191');if(!o){o=document.createElement('div');o.id='tk191';document.body.appendChild(o);}
 if(T.ozel){o.innerHTML=durusHTML();return;}
 o.innerHTML=`<div class="tk-kart"><div class="tk-res" style="background-image:url(${T.img})"><span>${T.ik}</span></div><div class="tk-ic"><small>Nasıl oynanır</small><b>${T.ad}</b>
  ${T.m.map(([i,t])=>`<div class="tk-m"><i>${i}</i><span>${t}</span></div>`).join('')}<button class="tk-ok" data-tk="ok">Anladım</button></div></div>`;}
function kapat(){const o=document.getElementById('tk191');if(o)o.remove();try{if(S.duello&&!S.duello.bitti&&S.duello.faz==='sec'&&typeof duelloSaat==='function'){duelloSaat();render();}}catch(e){}}
let son=null;
function bak(){if(typeof S==='undefined'||!S||S.ekran!=='oyun')return;const k=aktif();
 let q=document.getElementById('tk191q');
 if(!k){if(q)q.remove();son=null;return;}
 if(!q){q=document.createElement('button');q.id='tk191q';q.dataset.tk='q';q.textContent='❔';document.body.appendChild(q);}
 q.dataset.k=k;
 if(k!==son){son=k;S.tanit=S.tanit||{};const a='x191_'+k;if(S.tanit[a]==null){S.tanit[a]=S.gun||0;if(!S.ogretici&&!document.getElementById('tk191')){try{goster(k);}catch(e){}}}}}
if(typeof document!=='undefined'&&document.body){setInterval(bak,350);
 document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-tk]');if(!b)return;ev.preventDefault();ev.stopPropagation();if(b.dataset.tk==='ok')kapat();else if(b.dataset.tk==='q')goster(b.dataset.k);},true);}
window.__tk191={goster,K,aktif};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='tk191css';st.textContent=`
#tk191{position:fixed;inset:0;z-index:9800;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.72);animation:tkAc .25s ease-out}
@keyframes tkAc{from{opacity:0}}
.tk-kart{width:100%;max-width:400px;max-height:94vh;display:flex;flex-direction:column;border-radius:16px;overflow:hidden;border:2px solid #e0b354;background:#1c120a;color:#f3e6c6;box-shadow:0 10px 40px rgba(0,0,0,.8);animation:syPop .4s ease-out}
.tk-res{position:relative;height:150px;flex:none;background:center/cover}.tk-res::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 40%,#1c120a)}
.tk-res span{position:absolute;left:14px;bottom:-4px;z-index:1;font-size:44px;filter:drop-shadow(0 3px 6px #000)}
.tk-ic{display:flex;flex-direction:column;gap:9px;padding:6px 16px 16px;overflow:auto}
.tk-ic>small{font-size:11.5px;letter-spacing:2px;text-transform:uppercase;color:#c99a3c}.tk-ic>b{font-size:22px;color:#ffe2a0;margin-top:-6px}
.tk-m{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;line-height:1.35}.tk-m i{font-style:normal;font-size:20px;width:26px;flex:none;text-align:center}.tk-m b{color:#ffd98a}
.tk-ok{margin-top:6px;min-height:50px;border-radius:12px;border:1.5px solid #ffd98a;background:linear-gradient(180deg,#c99a3c,#8a6420);color:#1c1008;font-size:17px;font-weight:700}
#tk191q{position:fixed;right:max(10px,calc(50% - 197px));top:auto;bottom:calc(74px + env(safe-area-inset-bottom));z-index:9650;width:34px;height:34px;padding:0;border-radius:50%;border:1.5px solid #c99a3c;background:rgba(20,12,6,.85);font-size:18px;box-shadow:0 3px 10px rgba(0,0,0,.6)}
/* 199: resim önde, kısa satırlar */
.tk-res{height:min(34vh,230px)!important}.tk-ic{gap:8px!important;padding:4px 14px 14px!important}
.tk-m{align-items:center!important;gap:12px!important;font-size:16px!important;line-height:1.25!important;background:rgba(255,255,255,.045);border:1px solid rgba(224,179,84,.25);border-radius:12px;padding:9px 12px}
.tk-m i{font-size:26px!important;width:34px!important}
@media (max-height:700px){.tk-res{height:120px!important}.tk-m{font-size:14.5px!important;padding:7px 10px}}`;document.head.appendChild(st);}
})();

/* düello sırasında eğitim kartı açıkken tur süresi işlemesin */
(function(){if(typeof window==='undefined'||typeof duelloCevap!=='function')return;const f=duelloCevap;
 window.__dc191=function(c){if(c==null&&typeof document!=='undefined'&&document.getElementById&&document.getElementById('tk191')&&S.duello&&!S.duello.bitti){try{S.duello.basla=Date.now();duelloSaat();}catch(e){}return;}return f.apply(this,arguments);};
 try{(0,eval)('duelloCevap=window.__dc191');}catch(e){}
 if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent=`.dr195 .tk-ic{max-height:92vh;overflow:hidden}.dr195 .dr-not{font-size:12.5px;margin:4px 0;opacity:.85;line-height:1.35}
.dr-iz{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}.dr-iz>div{display:flex;flex-direction:column;align-items:center;text-align:center;background:rgba(0,0,0,.28);border-radius:9px;padding:4px 2px}
.dr-iz i{display:block;width:100%;aspect-ratio:360/470;max-height:17vh;background-size:700% 100%;background-repeat:no-repeat}
.dr-iz span{font-size:11px;line-height:1.2;color:#f1dfb4;margin-top:2px}.dr-iz b{font-size:12px;color:#ffd98a;margin-top:1px}`;document.head.appendChild(st);}})();
