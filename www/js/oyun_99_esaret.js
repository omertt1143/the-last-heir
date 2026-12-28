/* ESARET (window.__es99, durum S.esir207; LISTE.md 9.4). Ömer, 28 Aralık: "sadece süre geçirme olsun", "ekstra bir mekaniğe ihtiyacımız yok".
   Her gün bir resim ve iki üç cümle. İki düğme: fidye öde, günler geçsin. Şans, seçim, çubuk YOK; eklenmez.
   Haydut kampı yedi, bey zindanı sekiz gün. Sonunda kendin çıkarsın; paran fidyeye yetmiyorsa seni salarlar (yalnız yazısı değişir).
   Her gün gerçek bir oyun günüdür (gunIsle); ordunun yüzde dördü dağılır (eski esaretteki kaybın karşılığı).
   S.esir207 {kim,gun,kayip} savaş kodundan gelir; buradan eklenen: y yer, n kaçıncı gün, as dağılan asker, bit çıkış. Sınama kaynak/test/esaret99.py. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__es99||typeof document==='undefined'||!document.body)return;
const ES={
kamp:{gun:7,ilk:['memis','Gözünü açtığında ellerin bağlıydı. Taşyürek Memiş sana bakmadan bir elma dilimi uzattı. “Aç adam ağır olur, taşınmaz. Ye.”'],
 an:[['done','Döne Nine tasını doldurdu, sonra bir daha doldurdu. “Benim oğlan da zayıftı.” Bitirene kadar başında bekledi.'],
 ['lorenzo','Yanına bir tüccar bağladılar, Lorenzo. Şapkasını düzeltmeyi başardı. “Floransa’da bana ‘doğuya gitme’ dediler. Doğu bana geldi.”'],
 ['ates','Ateşin başında iki haydut bütün gece bu gecenin parolasını tartıştı. Sabaha karşı ikisi de unuttu.',1],
 ['idris','Kör İdris karşına oturup uzun uzun baktı. Hangi gözüyle baktığını anlayamadın. Sormadın da.'],
 ['hasan','Nalbant Hasan atın birini gösterdi. “Bu ısırır.” Öbürünü gösterdi. “Bu da ısırır ama üzülür.”'],
 ['memis','Memiş bir hikâye anlatmanı istedi. Kaybettiğin savaşı anlattın. Kimse gülmedi. Battaniye geldi, kenarı yanıktı.',1],
 ['done','Yağmur yağdı. Döne Nine kendi şalını üstüne attı. “Islanma, ben sana ödünç verdim onu, verdim demedim.”'],
 ['lorenzo','Lorenzo kardeşinin fidyeyi pazarlık ettiğini anlattı. Yirmi üç gündür. “Kötü adam değil” dedi. “İyi tüccar.”'],
 ['idris','İdris bugün senin düğümünü atarken esnedi. Düğüm de esnedi biraz.',1],
 ['hasan','Hasan’ın örsü bütün gün sustu. Akşam bir at nalını düşürdü, herkes ayağa kalktı, sonra herkes oturdu.'],
 ['ates','Haydutlardan biri sana adını sordu. Söyledin. “Güzelmiş” dedi. Kendi adını söylemedi, utandı galiba.']],
 sal:'Memiş keseni bir daha salladı, ses çıkmadı. “Bunu beslemek pahalıya geliyor” dedi. İpini Döne Nine çözdü, yanına ekmek koydu.',
 son:[['n_dere','Dereden geçtin','Yağmurlu bir gece herkes çadırlara kaçtı, seni unuttular. Düğüm zaten gevşekti. Dere dizine kadar geliyordu, arkandan yalnız köpek baktı. O da bağırmadı.'],
 ['n_yol','Yürüyüp gittin','Parolayı hâlâ kimse hatırlamıyordu. Yol nöbetçisi “kim o?” dedi. “Benim” dedin. “İyi” dedi. Sabaha kadar durmadan yürüdün.'],
 ['yol','At seni çıkardı','Gece at ipini koparmış, yanına geldi. Isıran attı. Bindin, ısırmadı. Hasan’ın arkandan güldüğünü duydun, ya da sana öyle geldi.']]},
zindan:{gun:8,ilk:['yakup','Merdiveni üç mızrağın önünde indin. Kapıyı Yakup Ağa kapattı. “Otuz bir yıldır buradayım” dedi. “Sen yenisin.”'],
 an:[['gulsum','Gülsüm Kadın çorba getirdi. “İçinde ne var sorma.” Sormadın. Kaşığa bir şey takıldı, onu da sormadın.'],
 ['baha','Karşı hücrede bir derviş var, Baha. “Şu taş rutubetsizdir” dedi, eliyle gösterdi. Haklıydı. O gece ilk defa uyudun.',1],
 ['katip','Kâtip Nurullah fidyeni yazmaya geldi. Mendilini burnuna tuttu, sonra ayıp olmasın diye indirdi, sonra yine tuttu.'],
 ['yakup','Yakup Ağa’nın torunu olmuş. Üç aylık. “Daha görmedim.” Tası bıraktı ama gitmedi. Bir süre ikiniz de duvara baktınız.'],
 ['arif','Demirci Arif zincirini ölçtü. “Biraz bol yapsam?” dedi kendi kendine. Bol yaptı. “Ben bir şey demedim.”'],
 ['riza','Deli Rıza kapıyı üç kere kontrol etti. Kapalıydı. Dördüncüde açtı, kapandığından emin olmak için.',1],
 ['baha','Bir fare girdi. Baha adını koymuş: Kadı Efendi. Ekmekten payını alıp gitti, kimseye selam vermedi.',1],
 ['gulsum','Avludaki kazlar bütün gün bağırdı. Gülsüm Kadın “misafir var” dedi. Misafir yoktu, kazlar da yanılırmış.'],
 ['katip','Kâtip bu sefer bir tabure getirdi, kendi taşımıştı. Konuşmadı. Kalkarken “iyi oldu” dedi.'],
 ['yakup','Yakup Ağa ayakta uyudu. Mızrağı kaydı, sen parmaklığın arasından tutup düzelttin. Uyanmadı.',1],
 ['arif','Yukarıda çekiç sesi var. Arif aynı basamağı üçüncü kere yapıyor. Basamak hâlâ gıcırdıyor, Arif de.']],
 sal:'Kâtip Nurullah deftere baktı, senin hanende para yoktu. “Boş sayfa yer kaplıyor” dedi. Kapıyı Yakup Ağa açtı, biraz da üzüldü.',
 son:[['n_merdiven','Kapı açıktı','Yakup Ağa izne çıktı, torununu görmeye. Çıkarken kapını kilitlemeyi unutmuş. Otuz bir yılda ilk defa. Gıcırdayan basamağı atladın.'],
 ['n_sur','Surdan indin','Arif’in bol yaptığı zincir bir gece bileğinden kendi çıktı. Surda bir halat asılıydı. İki karış kısa geldi, son iki karışı düştün, sonra güldüğüne kızıp koştun.'],
 ['yol','Kazların arasından geçtin','Rıza kapıyı yine emin olmak için açmıştı. Avluda altı kaz başını kaldırdı. Birbirinize baktınız. Hiçbiri bağırmadı. Belki o gün yanılmak istemediler.']]}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),fm=n=>Math.round(n).toLocaleString('tr-TR'),R=u=>'kart/esaret/'+u+'.webp';
const st=document.createElement('style');st.textContent=`#es99{position:fixed;inset:0;z-index:9750;max-width:560px;margin:0 auto;display:flex;flex-direction:column;overflow:hidden;background:#070c18;color:#f4efe2;font:18px/1.5 Lora,Georgia,serif;text-align:left}
#es99 *{box-sizing:border-box;min-width:0;text-shadow:none;letter-spacing:normal;text-transform:none}
#es99 .bg{position:absolute;inset:0;background:center/cover}#es99 .go{position:absolute;inset:0;background:linear-gradient(#050a1499,transparent 22%,transparent 44%,#070c18ee 68%,#070c18)}
#es99 .gn{position:relative;padding:calc(16px + env(safe-area-inset-top,0px)) 18px 0;font-size:24px;font-weight:600;color:#e6bd62;text-shadow:0 1px 4px #000;min-height:52px}
#es99 .gn::first-letter{text-transform:uppercase}#es99 .sah{position:relative;flex:1;min-height:150px}#es99 .sah i{position:absolute;left:50%;bottom:0;height:min(94%,370px);aspect-ratio:36/50;transform:translateX(-50%);background:0 0/200% 100% no-repeat}
#es99 .pn{position:relative;padding:12px 18px calc(16px + env(safe-area-inset-bottom,0px));display:grid;gap:13px}
#es99 h1{margin:0;font-size:33px;line-height:1.1;color:#e6bd62;font-weight:600}#es99 p{margin:0}#es99 .k{font-size:15px;color:#b9c3d6}
#es99 .dg{display:grid;gap:8px}#es99 .dg.iki{grid-template-columns:1fr 1fr}
#es99 button{font:inherit;font-size:17px;color:inherit;cursor:pointer;touch-action:manipulation;min-height:54px;padding:8px 14px;border-radius:14px;border:1.5px solid #e6bd6270;background:linear-gradient(#14305e,#0c1f3f);line-height:1.2}
#es99 button.a{background:linear-gradient(#f0cd7c,#c8973c);color:#241603;border-color:#f7e0a5;font-weight:600}#es99 button:disabled{opacity:.55;cursor:default}#es99 button:focus-visible{outline:3px solid #e6bd62;outline-offset:2px}
@media (max-height:700px){#es99{font-size:17px}}`;document.head.appendChild(st);
/* ordu ya da garnizon tutsağı zindana, ötekiler haydut kampına */
const yer=k=>/ordu|garnizon|asker|surlar|hücum|muhafız/i.test(k||'')?'zindan':'kamp',fidye=()=>window.__bl207.fidye();
/* günlerin sırası düştüğün güne göre değişir; aynı kişi üst üste gelmez */
function sira(E){const A=ES[E.y].an,n=A.length,D=[...Array(n).keys()];let z=(E.gun||0)*7919+17;for(let i=n-1;i>0;i--){z=(z*1103515245+12345)%2147483648;const j=Math.floor(z/65536)%(i+1);[D[i],D[j]]=[D[j],D[i]];}
 for(let i=1;i<n;i++)if(A[D[i]][0]===A[D[i-1]][0]){const j=D.findIndex((q,k)=>k>i&&A[q][0]!==A[D[i-1]][0]);if(j>0)[D[i],D[j]]=[D[j],D[i]];}return D;}
function bitir(E,r,b,m,ek){E.bit=[r,b,m,E.n+' gün esir kaldın'+(ek||'')+(E.as?'. Ordundan '+fm(E.as)+' asker dağıldı':'')+'.'];try{gunlukYaz('⛓ '+E.n+' gün sonra esaretten çıktın.');}catch(e){}}
function gecsin(){const E=S.esir207;if(!E||E.bit)return;
 try{gunIsle();}catch(e){if(window.console)console.error('es99 gun',e);}if(S.esir207!==E)return;
 const o=orduSay();Object.keys(S.ordu||{}).forEach(t=>{S.ordu[t]=Math.floor(S.ordu[t]*.96);});E.as=(E.as||0)+o-orduSay();
 const Y=ES[E.y];if(E.n>=Y.gun){if(S.para<fidye())bitir(E,'yol','Seni saldılar',Y.sal);else{const s=Y.son[(E.gun||0)%Y.son.length];bitir(E,s[0],s[1],s[2]);}}else E.n++;}
function ode(){const E=S.esir207,f=fidye();if(!E||E.bit||S.para<f)return;S.para-=f;bitir(E,'yol','Fidyen ödendi','Keseyi iki kere saydılar. Atını geri verdiler, eyerini vermediler. Vardığında kimse nerede olduğunu sormadı, hepsi biliyordu.',', '+fm(f)+' akçe gitti');}
const kap=()=>{const o=document.getElementById('es99');if(o)o.remove();};
function ciz(){const E=S.esir207;if(!E.y||!ES[E.y]){E.y=yer(E.kim);E.n=1;E.as=0;}const Y=ES[E.y];let bg,ki='',ust='',ic,p='center';
 if(E.bit){bg=E.bit[0];p='50% 20%';ic=`<h1>${esc(E.bit[1])}</h1><p>${esc(E.bit[2])}</p><p class="k">${esc(E.bit[3])}</p><div class="dg"><button class="a" data-es="son">Yola devam et</button></div>`;}
 else{const a=E.n===1?Y.ilk:Y.an[sira(E)[E.n-2]],f=fidye(),yok=S.para<f;bg=E.y+(a[2]?'g':'');ki=a[0];ust=E.n+'. '+(a[2]?'gece':'gün');if(E.y==='zindan'&&a[2])p='78% center';
  ic=`${E.n===1?`<p class="k">${esc(E.kim)} seni esir aldı${E.kayip?', kesendeki '+fm(E.kayip)+' akçeyi de':''}.</p>`:''}<p>${esc(a[1])}</p><div class="dg iki"><button data-es="fidye" ${yok?'disabled':''}>Fidye öde, ${fm(f)} akçe</button><button class="a" data-es="gun">Günler geçsin</button></div>`;}
 let o=document.getElementById('es99');if(!o){o=document.createElement('div');o.id='es99';document.body.appendChild(o);}
 const h=`<div class="bg" style="background-image:url(${R(bg)});background-position:${p}"></div><div class="go"></div><div class="gn">${ust}</div><div class="sah">${ki?`<i style="background-image:url(${R(ki)})"></i>`:''}</div><div class="pn">${ic}</div>`;if(o._h!==h){o._h=h;o.innerHTML=h;}}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('#es99 [data-es]');if(!b||b.disabled||!S||!S.esir207)return;ev.preventDefault();ev.stopPropagation();
 const k=b.dataset.es;if(k==='gun')gecsin();else if(k==='fidye')ode();else S.esir207=null;try{kaydet();}catch(e){}render();},true);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.esir207&&!S.esir207.gecici&&!S.savas&&!S.son&&!S.olum)ciz();else kap();}catch(e){if(window.console)console.error('es99',e);}return x;};
window.__es99={ES,yer,sira,gecsin,ode,fidye};
})();
