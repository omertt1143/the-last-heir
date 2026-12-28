/* HİZİP: ÇETE İÇİNDE DEVİRME (window.__hz99, durum S.hz99 {şehir: h}; Ömer, 28 Aralık: "Kral devirmeyi çete içinde de olsun", planı onayladı)
   h = {a:[4 sadakat], y:[4 senden yana], nd:[4 son neden], su reisin şüphesi, son son iş günü, od son para dağıtma, bk peşindeki adamların bekleme sonu, sb son peşine düşme,
        kur hizbin kurulduğu gün, k oyun_85'ten işlenen kayma, gz şehirde son görüldüğün gün, ult ültimatom dövüşü sürüyor, ayr yeniden adamı olamayacağın gün, al çeteyi aldığın gün}
   Kişiler reisin kapısındaki dört adamdır (AG ağırlıkları, toplam 5). Kural burada, ekran dosyanın sonundadır. Zar yoktur: huy şehirden çıkar, ültimatomun sonucu verilmeden önce yazar.
   · Dışarıdan: ağırlıklı sadakat 50 altına inince reise meydan okunur (oyun_08, 13, 18 meydanOk sorar). Sadakati 35 altına inen kapıda durmaz (kapida).
   · İçeriden (__rs85.adami): hizip kurulur, 50 altındaki adam çağrılır; ağırlık 3 ültimatom açar, 4 kansız biter.
   · Çete alınınca 30 gün haracın yarısı gelir (yari; oyun_08 ve oyun_99_baron_kural okur). Kral için aynı düzen kurulacak (LISTE.md 8). */
(function(){
'use strict';
if(typeof window==='undefined'||window.__hz99||!window.__rs85||!window.__zn67)return;
var R5=window.__rs85,N=window.__zn67,DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body;
var R0=Math.round,cl=function(v,a,b){return Math.max(a,Math.min(b,v));},A=function(c){return (CITIES[c]||{}).ad||'';},E=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}},bec=function(k){return Math.floor((S.beceri||{})[k]||0);};
var ARA=4,AG=[1,1,1,2],TOP=5,ROL=['Kapı bekçisi','Kolcu','Demirci kolu','Sağ kol'];
var Y=function(){var y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.lider=y.lider||{};y.cete=y.cete||{};return y;},benim=function(c){return !!Y().lider[c];};
var D=function(){return S.hz99=S.hz99||{};},yeni=function(){return {a:[100,100,100,100],y:[0,0,0,0],nd:['','','',''],su:0,son:-99,od:-99,bk:0,sb:-99,kur:0,k:0,gz:S.gun};};
/* okurken durum açmaz: hiç dokunulmamış çete kayda yazılmaz. oyun_85'in hikâyesinde kayan adamlar da burada senden yanadır */
function bak(c){var h=D()[c],k=R5.adami(c)?R5.cekilen(c):0;if(k&&(!h||h.k<k)){h=yaz(c);for(var i=h.k;i<k;i++){h.a[i]=Math.min(h.a[i],40);h.y[i]=1;h.nd[i]='hikaye';}h.k=k;}return h||yeni();}
function yaz(c){return D()[c]=D()[c]||yeni();}
var HUY={ac:['Açgözlü','para onu çabuk çözer'],sadik:['Sadık','ağır kayar'],pek:['Gözü pek','reisin zayıflığını affetmez'],kirgin:['Kırgın','reise eski bir kırgınlığı var']},HK=Object.keys(HUY);
var huy=function(c,i){return HK[(hsh('hz99'+c)%4+[0,1,2,3][i]+(hsh('hz99b'+c)%3)*(i===3?1:0))%4];};
var adi=function(c,i){var l=R5.cete(c).lider,L=kulIsim(c).h.filter(function(x){return x!==l&&!/reis/i.test(x);});return L.length?L[(hsh('kapi'+c)+i)%L.length]:ROL[i];},reisAd=function(c){var a=String(R5.cete(c).lider),b=a.replace(/^Çete reisi\s+/i,'');return a!==b?b+' Reis':a;};
var ort=function(c){var h=bak(c);return R0(h.a.reduce(function(t,x,i){return t+x*AG[i];},0)/TOP);},agir=function(c){var h=bak(c);return h.y.reduce(function(t,x,i){return t+(x?AG[i]:0);},0);};
var kapida=function(c){var h=bak(c);return [0,1,2,3].filter(function(i){return !h.y[i]&&h.a[i]>=35;});},meydanOk=function(c){return ort(c)<50||agir(c)>=3;};
var sart=function(c){return [[Y().saygi>=40,'saygı 40',R0(Y().saygi)],[bec('dovus')>=60,'dövüş becerisi 60',bec('dovus')],[S.gun>=40,'40. gün',S.gun],[(S.can==null?100:S.can)>50,'can 50 üstü',R0(S.can==null?100:S.can)]];},tam=function(c){return sart(c).every(function(x){return x[0];});};
function haber(m){try{gunlukYaz(m);}catch(e){}try{S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m:m});S.raporlar=S.raporlar.slice(0,14);}catch(e){}try{toast(m.slice(0,110));}catch(e){}}
function kart(b,satir,o){if(!S.hikayeKart)S.hikayeKart={varis:'bilgi',baslik:b,satir:satir,odul:o,dugme:'Tamam'};}
var isi=function(n){Y().heat=cl(Y().heat+n,0,100);};

/* ---------- sadakati düşüren işler ---------- */
var KAT={dedi:{ac:5,sadik:3,pek:5,kirgin:7},ayart:{ac:22,sadik:8,pek:13,kirgin:17},boz:{ac:8,sadik:5,pek:12,kirgin:8},is:{ac:3,sadik:2,pek:4,kirgin:3}};
var suDedi=function(){return bec('hitabet')>=40?2:8;};
function dusur(c,k,L,kat){var h=yaz(c);(L||[0,1,2,3]).forEach(function(i){h.a[i]=cl(h.a[i]-R0(KAT[k][huy(c,i)]*(kat||1)),0,100);h.nd[i]=k;});return h;}
var bekle=function(c){return Math.max(0,bak(c).son+ARA-S.gun);};
/* neden yapılamıyor: boşsa yapılır */
function engel(c,k){if(benim(c)||S.sehir!==c||S.aktif||S.savas||S.duello||S.dal)return 'Şu an olmaz.';if(bak(c).bk)return 'Önce peşindeki adamları savuştur.';if(k!=='cagir'&&bekle(c))return bekle(c)+' gün daha beklemelisin. Acele eden göze batar.';var f={dedi:40,ayart:150}[k]||0;return S.para<f?f+' akçe gerek.':'';}
function dedi(c){if(engel(c,'dedi'))return null;var s=suDedi(),h;S.para-=40;h=dusur(c,'dedi');h.su=cl(h.su+s,0,100);h.son=h.gz=S.gun;try{kazan('hitabet',5);}catch(e){}return s>2?'📣 Laf yayıldı ama ağzın acemi, reis kaynağını merak etti. Şüphe +'+s+'.':'📣 Laf ağızdan ağıza yürüdü, kimse senden bilmedi.';}
function ayart(c,i){if(engel(c,'ayart')||bak(c).y[i])return null;S.para-=150;var h=yaz(c),o=h.a[i];dusur(c,'ayart',[i]);h.su=cl(h.su+6,0,100);h.son=h.gz=S.gun;return '💰 '+adi(c,i)+' keseyi aldı. Sadakati −'+(o-h.a[i])+'.';}
/* işini bozma: ekranda devriyeden saklanma oyunu oynanır, sonucu buraya gelir */
function boz(c,ok){if(engel(c,'boz'))return null;var h=dusur(c,'boz',null,ok?1:.4);h.su=cl(h.su+(ok?12:22),0,100);h.son=h.gz=S.gun;window.__ar99.ekle(c,ok?10:16);try{kazan('gizlilik',ok?8:4);}catch(e){}return ok?'🔨 Reisin deposu bir gecede boşaldı. Adamları “bizi de koruyamaz” demeye başladı.':'🔨 Yarısını bozabildin, sonra düdük çaldı. Seni görenler oldu: şüphe +22.';}
/* reisin işini bitirmek adamların gözünde seni büyütür, şüphe çekmez (oyun_85 isSon çağırır) */
function isBitti(c){if(!benim(c)){dusur(c,'is').gz=S.gun;}}

/* bildiğin sır (oyun_99_sirlar) bir kez işe yarar */
function sirla(c,i){if(engel(c,'cagir')||bak(c).y[i]||!window.__sr99||!window.__sr99.sir(c,i))return null;window.__sr99.kullan(c,i);var h=yaz(c);h.a[i]=cl(h.a[i]-30,0,100);h.nd[i]='sir';h.su=cl(h.su+4,0,100);h.gz=S.gun;return '🤫 '+adi(c,i)+' bembeyaz kesildi. “Bunu reis duymasın.” Sadakati −30.';}

/* ---------- hizip ---------- */
var kurEngel=function(c){return !R5.adami(c)?'Önce reisin adamı olmalısın.':!(R5.R().n||0)&&!agir(c)?'Önce reisin bir işini bitir ki adamlar seni tanısın.':'';};
function kur(c){if(engel(c,'cagir')||kurEngel(c)||bak(c).kur)return null;var h=yaz(c);h.kur=h.gz=S.gun;h.su=cl(h.su+5,0,100);return '🤫 Hizbi kurdun. Şimdilik yalnız sen biliyorsun.';}
var cagirEngel=function(c,i){var h=bak(c);return !h.kur?'Önce hizbi kur.':h.a[i]>=50?'Sadakati 50 altına inmeden gelmez.':'';};
function cagir(c,i){if(engel(c,'cagir')||cagirEngel(c,i)||bak(c).y[i])return null;var h=yaz(c);h.y[i]=1;h.gz=S.gun;h.su=cl(h.su+8,0,100);h.nd[i]='yan';return '🤝 '+adi(c,i)+' artık senden yana.';}
/* ültimatomun sonucu önceden bellidir */
function sonuc(c){var g=agir(c);return g<3?null:g>=4?'cekilir':'direnir';}
function alindi(c){D()[c]={al:S.gun};}
function reisOl(c){var y=Y(),C=R5.cete(c);y.lider[c]=true;C.il=100;y.saygi+=20;window.__ar99.ekle(c,4);try{itibarEkle(30);window.__sr187.puan(20);}catch(e){}alindi(c);}
function ultimatom(c){if(engel(c,'cagir')||!R5.adami(c)||!bak(c).kur||!sonuc(c)||!tam(c))return null;var r=reisAd(c);
 if(sonuc(c)==='cekilir'){reisOl(c);haber('🏴 '+r+' çekildi. '+A(c)+' sokakları artık senin.');kart('Reis çekildi',['Sofraya oturdun, arkana adamların dizildi. '+r+' tek tek yüzlerine baktı.','Tesbihini masaya bıraktı: “Ben de böyle oturmuştum bu sandalyeye. Hayırlı olsun.”'],A(c)+' çetesi senin. İlk 30 gün haracın yarısı gelir.');return 'ol';}
 var h=yaz(c);h.ult=S.gun;return 'dovus';}
/* ayrılma: yanındakiler tayfana geçer, komşu şehirdeki çetenin sadakati baştan kırık başlar */
var komsu=function(c){return Object.keys(CITIES).filter(function(x){return x!==c&&CITY_EK[x]&&!benim(x);}).sort(function(p,q){return gunSayisi(c,p)-gunSayisi(c,q)||(p<q?-1:1);})[0]||null;};
function ayril(c){if(engel(c,'cagir')||!R5.adami(c)||!bak(c).kur||!sonuc(c))return null;var h=yaz(c),s=window.__sr187&&window.__sr187.ST(),C=R5.cete(c),k=komsu(c),L=[0,1,2,3].filter(function(i){return h.y[i];}),r=reisAd(c);
 L.forEach(function(i){if(s)s.adam.push({id:'hz'+c+i+'_'+S.gun,ad:adi(c,i),kul:SEHIR_KULTUR(c),el:i===1?3:2,kilit:i===2?3:2,kol:i===3?4:3,sad:75,ucret:0,durum:'bos',g:0});});
 C.n=Math.max(5,C.n-L.length*3);C.il=0;Y().saygi+=8;try{window.__sr187.puan(10);}catch(e){}bagKes(c);D()[c]=Object.assign(yeni(),{su:60,ayr:S.gun+120});
 if(k){var hk=yaz(k);hk.a=hk.a.map(function(x){return Math.max(0,x-25);});hk.nd=hk.nd.map(function(){return 'ayr';});}
 haber('🚪 '+L.length+' adamla '+E(r,'den')+' ayrıldın.');kart('Yollar ayrıldı',[L.map(function(i){return adi(c,i);}).join(', ')+' bıçaklarını reisin kapısına bırakıp peşinden geldi.',k?A(k)+' sokaklarında şimdiden adın konuşuluyor: oradaki reisin adamları ona eskisi kadar bağlı değil.':r+' arkandan uzun uzun baktı.'],L.length+' adam tayfana katıldı'+(k?' · yeni hedefin '+A(k):''));return 'ayr';}
function bagKes(c){if(R5.adami(c)){S.rs85={};try{delete N.D().reisad;}catch(e){}}}
/* reis anladı ya da ültimatom dövüşü kaybedildi */
function kov(c,m){var h=yaz(c),C=R5.cete(c),r=reisAd(c);bagKes(c);C.il=0;D()[c]=Object.assign(yeni(),{su:40,ayr:S.gun+60,a:h.a.map(function(x){return cl(x+30,0,100);})});haber('🚫 '+r+' seni kovdu. Yanındakiler ona döndü.');kart('Kovuldun',[m,'Sana söz verenler yere baktı. Hiçbiri kapıyı arkandan kapatmak istemedi, ama kapattılar.'],'60 gün '+A(c)+' reisinin yanına dönemezsin.');}
function yenildi(c){var h=D()[c];if(h&&h.ult){h.ult=0;kov(c,'Reisin önünde yere düştün. O akşam sofrada senin yerin yoktu.');}}
function dagil(c){var h=D()[c];if(!h||h.al)return;h.y=[0,0,0,0];h.kur=0;h.ult=0;h.a=h.a.map(function(x){return Math.max(x,55);});}

/* ---------- reisin karşılığı ---------- */
var pesF=function(){return 200;};
function pes(c,k){var h=bak(c);if(!h.bk||S.sehir!==c||S.aktif||S.duello||S.savas||S.dal)return null;if(k==='para'){if(S.para<pesF())return null;S.para-=pesF();h=yaz(c);h.bk=0;h.su=cl(h.su-10,0,100);return '👛 Adamlar parayı aldı, seni görmediklerini söyleyecekler. Şüphe −10.';}
 duelloBaslat({tip:'hz99',ad:'Reisin adamı',hasar:14+(CITY_EK[c].b||1)*2,sure:2.7,ek:2,cete:c});return 'dovus';}
if(typeof duelloBitir==='function'){var _db=duelloBitir;duelloBitir=function(z){var d=S.duello;
 if(d&&d.tip==='hz99'){var p=snap(),c=d.cete,h=yaz(c);d.bitti=true;d.zafer=z;h.bk=0;if(z){h.su=cl(h.su-15,0,100);h.a=h.a.map(function(x){return Math.max(0,x-4);});Y().saygi+=4;try{kazan('dovus',10);}catch(e){}d.sonMetin='🥊 Reisin adamı yere serildi. Sokak bunu konuşuyor: herkesin sadakati −4, şüphe −15.';}
  else{S.can=Math.max(5,(S.can==null?100:S.can)-20);h.a=h.a.map(function(x){return Math.min(100,x+5);});d.sonMetin='💥 Reisin adamı seni duvara yasladı. Can −20, adamlar reise sarıldı: sadakat +5.';}d.chg=fark(p);return;}
 var c2=d&&d.tip==='cetelider'?d.cete:null,r=_db.apply(this,arguments);if(c2){if(z)alindi(c2);else yenildi(c2);}return r;};}
function gun(c){var h=D()[c];if(benim(c)){if(!h.al||S.gun-h.al>30)delete D()[c];return;}if(h.al){delete D()[c];return;}
 if(S.sehir===c)h.gz=S.gun;var ad=R5.adami(c),r=reisAd(c);
 if(h.ult&&S.gun>h.ult&&!S.dal&&!S.duello)yenildi(c),h=D()[c];
 if((h.kur||agir(c))&&!ad)dagil(c);
 /* üç ay görünmeyen hizip başı adamlarını birer birer yitirir */
 if(S.gun-h.gz>=90){var i=[0,1,2,3].filter(function(x){return h.y[x];})[0];if(i!=null){h.y[i]=0;h.a[i]=60;h.gz=S.gun-60;haber('👤 '+adi(c,i)+' seni bekleye bekleye reise döndü ('+A(c)+').');}}
 if(S.gun%7===3){h.a=h.a.map(function(x,i){return h.y[i]?x:Math.min(100,x+2);});h.su=Math.max(0,h.su-3);}
 if(h.su>=100&&ad){kov(c,r+' her şeyi öğrenmiş. Anlatmadı, yalnız kapıyı gösterdi.');return;}
 if(h.su>=70&&!h.bk&&S.gun-h.sb>=20){h.bk=S.gun+10;h.sb=S.gun;haber('🗡 '+r+' senden şüphelendi, peşine adam taktı ('+A(c)+').');}
 else if(h.bk&&S.gun>h.bk){h.bk=0;h.su=cl(h.su-10,0,100);h.a=h.a.map(function(x,i){return h.y[i]?x:Math.min(100,x+10);});haber('👥 '+A(c)+' sokaklarında reisin adamları seni aradı, bulamadı. “Kaçtı” dediler, reise sarıldılar.');}
 if(h.su>=40&&S.gun-h.od>=20){h.od=S.gun;h.a=h.a.map(function(x,i){if(h.y[i])return x;h.nd[i]='pay';return Math.min(100,x+10);});haber('💰 '+r+' huzursuzluğu sezdi, adamlarına para dağıttı ('+A(c)+').');}
 if(!h.kur&&!h.su&&!agir(c)&&!(h.ayr>S.gun)&&S.gun-h.son>=ARA&&h.a.every(function(x){return x>=100;}))delete D()[c];}
{var _g=gunIsle;gunIsle=function(){var x=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.hz99)Object.keys(S.hz99).forEach(function(c){if(!CITY_EK[c])delete S.hz99[c];else gun(c);});}catch(e){if(window.console)console.error('hz99',e);}return x;};}
/* miras geçince gizli iş mirasçıya kalmaz */
if(typeof varisSec==='function'){var _v=varisSec;varisSec=function(){var x=_v.apply(this,arguments);if(x&&S.hz99)Object.keys(S.hz99).forEach(dagil);return x;};}
window.__hz99={bak:bak,yaz:yaz,ort:ort,agir:agir,kapida:kapida,meydanOk:meydanOk,huy:huy,adi:adi,engel:engel,dedi:dedi,ayart:ayart,sirla:sirla,boz:boz,isBitti:isBitti,kur:kur,cagir:cagir,sonuc:sonuc,ultimatom:ultimatom,ayril:ayril,pes:pes,yenildi:yenildi,komsu:komsu,
 yari:function(c){var h=(S.hz99||{})[c];return h&&h.al&&S.gun-h.al<=30?.5:1;},yasak:function(c){var h=(S.hz99||{})[c];return Math.max(0,((h&&h.ayr)||0)-S.gun);}};

/* ================= EKRAN (arka sokağın içinde; UI.hz99 null · 'ana' · 'k0'…'k3' · 'ult') ================= */
if(!DOM)return;
var es=function(x){return String(x==null?'':x).replace(/[&<>"]/g,'');},F=['cp_c_bekci','cp_c_kolcu','cp_c_tufekli','cp_c_sagkol'];
/* [reise bağlı 75+ · ikircikli 50–74 · kopuk 50 altı · senden yana] */
var SOZ=[
 ['Kapı kapıdır. Reis “aç” derse açılır, “aç” demezse sen de duvarsın bana.','Dün gece üç kere sordum “kim o” diye. İçeridekiler duymadı bile. ... Neyse, ne diyordun?','Ben bu kapıda dokuz kış durdum. Bir kere “üşüdün mü” diyen olmadı.','Hangi gece kimin durduğunu ben yazıyorum. Senin geleceğin gece ben duracağım.'],
 ['Sokakta gözüm var, kulağım var. Reisin haberi olmadan burada kedi bile doğurmaz.','Bu ay haracı ben topladım, payı başkası saydı. Saymayı bilirim aslında.','Reis eskiden köşeleri kendisi gezerdi. Şimdi bana soruyor. Ben de ona her şeyi söylemiyorum.','Bugün seni üç kişi sordu. Üçüne de başka sokak gösterdim.'],
 ['Demir ateşte eğilir, ben eğilmem. Reisin ekmeğini yedim.','Örsün başında düşünüyorum bazen. Bir alet kaç kere bilenirse biter, biliyor musun?','Kardeşim o depoda yandı. Reis “olur böyle şeyler” dedi. Olmaz böyle şeyler.','Bıçakların hepsini ben biledim. Seninkini iyi, onlarınkini öyle böyle.'],
 ['Reisle çocukluğumuz aynı avluda geçti. Ne söyleyeceksen iyi düşün, sonra söyleme.','O yaşlandı, ben de. Fark şu: ben biliyorum.','Sofrada onun sağında otururum. Otuz yıldır tabağına baktım, bir gün o benimkine bakmadı.','Bunu ben yapamazdım. Yapacak birini bekliyormuşum, haberim yokmuş.']];
var ND={dedi:'Son duyduğu laf kafasını karıştırdı.',ayart:'Kesen cebinde ağır geliyor.',boz:'Reisin kendi malını koruyamadığını gördü.',is:'Reis için yaptığın işi beğendi.',pay:'Reisten para aldı, biraz yumuşadı.',yan:'Sana söz verdi.',hikaye:'Seninle yola çıktı, reisle değil.',ayr:'Komşu şehirde olanı duydu.',sir:'Sırrını bildiğini biliyor.'};
var renk=function(h,i){return h.y[i]?'#6fd18a':h.a[i]<50?'#e6b45a':'#c9553f';},bant=function(h,i){return h.y[i]?3:h.a[i]>=75?0:h.a[i]>=50?1:2;};
var kare=function(L){return '<div class="m285g uc bn28g'+(L.length===2?' hz99i':'')+'">'+L.map(function(x){return '<button '+x[0]+(x[4]?' class="'+x[4]+'"':'')+'><i>'+x[1]+'</i><b>'+x[2]+'</b><small>'+x[3]+'</small></button>';}).join('')+'</div>';},yok=function(m){return 'data-hz99y="'+es(m)+'"';},not=function(x,k){return '<p class="note bn28 '+(k||'')+'">'+x+'</p>';},geri=function(v,a){return '<button class="m285b" data-hz99="'+v+'">‹ '+a+'</button>';};
var bar=function(ad,v,r){return '<div class="br99b"><span>'+ad+'</span><i><u style="width:'+Math.max(2,Math.min(100,v))+'%;background:'+r+'"></u></i><b>'+R0(v)+'</b></div>';};
var dug=function(q,a,i,b,s,x){return [q?yok(q):a,i,b,s,q?'engel':x||''];};
var liste=function(L){return '<div class="br99s">'+L.map(function(s){return '<span class="'+(s[0]?'y':'k')+'">'+(s[0]?'✓':'✗')+' '+s[1]+' <b>'+s[2]+'</b></span>';}).join('')+'</div>';};
function sahne(c,h){return '<div class="hz99s">'+F.map(function(f,i){return '<button data-hz99="k'+i+'" class="'+(h.y[i]?'y':'')+'"><img src="kart/cephe/'+f+'.webp" alt=""><b>'+(i===2?'Demirci':ROL[i])+'</b><u><i style="width:'+Math.max(4,h.a[i])+'%;background:'+renk(h,i)+'"></i></u><small>'+(h.y[i]?'✓ seninle':h.a[i]<50?'kopuk · '+h.a[i]:'sadakat '+h.a[i])+'</small></button>';}).join('')+'</div>';}
function meyEk(c){return !meydanOk(c)?'Adamların sadakati 50 altına inmeli (şimdi '+ort(c)+').':'';}
function ana(c){var h=bak(c),ad=R5.adami(c),g=agir(c),b=bekle(c),m=engel(c,'cagir'),ke=kurEngel(c);
 if(h.bk)return sahne(c,h)+not('<b>Reisin adamları peşinde.</b><br>'+Math.max(0,h.bk-S.gun)+' gün içinde karşılarına çıkmazsan “kaçtı” derler: sadakat +10.','kr99o')+kare([['data-hz99k="pes"','⚔','Karşılarına çık','kazanırsan<br>sadakat −4','kr99k'],dug(S.para<pesF()?pesF()+' akçe gerek.':'','data-hz99k="pesp"','👛','Parayla sustur',pesF()+' akçe<br>şüphe −10'),['data-hz99="cik"','↩','Şimdi değil','sokağa dön']]);
 var L=[dug(engel(c,'dedi'),'data-hz99k="dedi"','📣','Dedikodu çıkar',b?b+' gün bekle':'40 akçe<br>şüphe +'+suDedi()),dug(engel(c,'boz'),'data-hz99k="boz"','🔨','İşini boz',b?b+' gün bekle':'aranma +10<br>şüphe +12')];
 if(ad)L.push(h.kur?dug(m||(g<3?'Senden yana olanların ağırlığı en az 3 olmalı (şimdi '+g+').':''),'data-hz99="ult"','📜','Ültimatom',g<3?'ağırlık '+g+' / 3':sonuc(c)==='cekilir'?'reis çekilir':'reis direnir','kr99k'):dug(m||ke,'data-hz99k="kur"','🤫','Hizip kur',ke?'henüz erken':'gizlice','benim'));
 else L.push(dug(meyEk(c),'data-hz99k="meydan"','⚔','Meydan oku',meyEk(c)?'sadakat '+ort(c)+' / 50':'kapıda '+kapida(c).length+' adam','kr99k'));
 return sahne(c,h)+bar('Sadakat',ort(c),ort(c)<50?'#6fd18a':'#c9553f')+bar('Reisin şüphesi',h.su,h.su>=70?'#d8483a':h.su>=40?'#e6b45a':'#6fd18a')+kare(L)+not(ad?(h.kur?'Adama dokun, konuş. Sadakati 50 altına inen hizbine gelir. Sağ kol iki adam ağırlığındadır.':'Reisin adamısın. Hizip kurarsan onu içeriden devirebilirsin.'):'Adama dokun, konuş. Reisin adamı olursan hizip kurup onu içeriden de devirebilirsin.');}
function kisi(c,i){var h=bak(c),H=HUY[huy(c,i)],q=h.y[i]?'':cagirEngel(c,i),b=bekle(c),L=[];
 if(!h.y[i]){L.push(dug(engel(c,'ayart'),'data-hz99k="ayart" data-v="'+i+'"','💰','Para ver',b?b+' gün bekle':'150 akçe<br>sadakat −'+KAT.ayart[huy(c,i)]));if(window.__sr99&&window.__sr99.sir(c,i))L.push(dug(engel(c,'cagir'),'data-hz99k="sir" data-v="'+i+'"','🤫','Sırrını fısılda','sadakat −30','kr99k'));if(R5.adami(c))L.push(dug(engel(c,'cagir')||q,'data-hz99k="cagir" data-v="'+i+'"','🤝','Hizbe çağır',q?(h.kur?'sadakat '+h.a[i]+' / 50':'önce hizip kur'):'şüphe +8','benim'));}
 return geri('ana','Reisin adamları')+'<div class="hz99k"><img src="kart/cephe/'+F[i]+'.webp" alt=""><div><b>'+es(adi(c,i))+'</b><small>'+ROL[i]+' · ağırlık '+AG[i]+'</small><p>“'+SOZ[i][bant(h,i)]+'”</p></div></div>'+bar('Sadakat',h.a[i],renk(h,i))+not('<b>'+H[0]+'</b>: '+H[1]+'.'+(ND[h.nd[i]]?'<br>'+ND[h.nd[i]]:''))+(L.length?kare(L):'');}
function ult(c){var s=sonuc(c),k=komsu(c),q=engel(c,'cagir'),t=tam(c),n=kapida(c).length;if(!s)return ana(c);
 return geri('ana','Reisin adamları')+not('<b>Ağırlık '+agir(c)+' / 5 senden yana.</b><br>'+(s==='cekilir'?'Reis karşı koyamaz, çete kansız senin olur.':'Reis direnir: '+(n?'önce kapıda '+n+' adamla, sonra ':'')+'onunla dövüşürsün. Kaybedersen kovulursun.'),'kr99o')+liste(sart(c))+kare([dug(q||(t?'':'Önce kırmızı şartları tamamla.'),'data-hz99k="ult"','👑','Reisi indir',s==='cekilir'?'çete senin olur':'dövüş başlar','kr99k'),dug(q,'data-hz99k="ayr"','🚪','Ayrıl','adamların tayfana geçer','benim')])+not('Ayrılırsan senden yana olanlar seninle gelir. Çete reiste kalır'+(k?', ama '+A(k)+' reisinin adamları baştan gevşek olur':'')+'.');}
function ciz(){var c=S.sehir,w=document.querySelector('#app .win');if(!w||S.panel!=='arka'||!UI.hz99)return;if(benim(c)||!CITY_EK[c]||S.aktif){UI.hz99=null;return;}
 var v=UI.hz99,x=/^k[0-3]$/.test(v)?kisi(c,+v[1]):v==='ult'?ult(c):ana(c);
 w.className='win kr99w kr99d hz99w';w.innerHTML='<h3>❖ '+es(reisAd(c))+'</h3>'+(v==='ana'?'<button class="m285b" data-hz99="cik">‹ Arka sokak</button>':'')+x;}
/* arka sokağın ilk ekranındaki kapı (oyun_20 uygula çizer) */
function kapi(){var c=S.sehir;if(!CITY_EK[c]||benim(c)||S.rp229z&&!S.rp229serbest)return '';var h=bak(c),g=agir(c);
 return '<button class="ak201b" data-hz99="ana" '+(S.aktif?'disabled':'')+' style="background-image:linear-gradient(90deg,rgba(10,6,3,.92) 35%,rgba(10,6,3,.3)),url(kart/cephe/cp_arka_sokak.jpg)"><i>🤫</i><span><b>Reisin adamları</b><small>'+(h.bk?'peşine adam taktı!':h.kur?'hizbin: ağırlık '+g+' / 3':'sadakat '+ort(c)+' · reisi devirmenin yolu')+'</small></span><em>›</em></button>';}
window.__hz99.kapi=kapi;
window.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-hz99],[data-hz99k],[data-hz99y]');if(!b||typeof S==='undefined'||!S)return;ev.preventDefault();ev.stopImmediatePropagation();var d=b.dataset,c=S.sehir,m=null;
 if(d.hz99y!=null){toast(d.hz99y);return;}
 if(d.hz99){UI.hz99=d.hz99==='cik'?null:d.hz99;UI.ak201=null;S.son=null;render();window.scrollTo(0,0);return;}
 var k=d.hz99k,i=+d.v;
 if(k==='boz'){var K=window.__mk61;if(!K||!K.OYUN.kc_dev){m=boz(c,1);}else{if(K.acik())return;K.OYUN.kc_dev.arka='kart/arka/mahzen.jpg';K.ac('kc_dev',{ad:'reisin bekçisi'},function(z){var x=boz(c,!!z);if(x)toast(x);kaydet();render();});return;}}
 else if(k==='meydan'||k==='ult'){if(k==='ult'){m=ultimatom(c);if(m!=='dovus'){UI.hz99=null;kaydet();render();return;}m=null;}
  UI.hz99=null;var e0=S.enerji;krlTik('krl',{dataset:{t:'y85',k:'meydan'}});if(!S.dal&&!S.duello&&!S.hikayeKart){yaz(c).ult=0;UI.hz99='ana';m=S.enerji===e0&&(S.can==null?100:S.can)>30&&tam(c)?'Yorgunsun. Kapıya dayanmak için '+ENERJI.cete+' enerji gerek.':'Henüz hazır değilsin: saygı 40, dövüş 60 ve 40. gün gerek.';}}
 else if(k==='ayr'){if(ayril(c))UI.hz99=null;}
 else if(k==='pes'||k==='pesp'){m=pes(c,k==='pesp'?'para':'');if(m==='dovus')m=null;}
 else m=k==='dedi'?dedi(c):k==='kur'?kur(c):k==='ayart'?ayart(c,i):k==='sir'?sirla(c,i):k==='cagir'?cagir(c,i):null;
 if(m)toast(m);kaydet();render();},true);
{var _r=render;render=function(){if(S&&S.panel!=='arka')UI.hz99=null;var x=_r.apply(this,arguments);try{if(S&&UI.sekme==='krallik'){var kk=(S.civ&&S.civ.k)||SEHIR_KULTUR(mulkler()[0]);if(SALON[kk])document.documentElement.style.setProperty('--hz99t','linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(20,12,6,.7)),url('+new URL('kart/tablo/salon_'+SALON[kk]+'.webp',document.baseURI)+'),url('+new URL('kart/mekan/divan.jpg',document.baseURI)+')');}
 if(S&&UI.hz99&&!S.hikayeKart&&!S.duello&&!S.dal&&!S.savas&&!S.olay161)ciz();}catch(e){if(window.console)console.error('hz99ç',e);}return x;};}
/* Yeraltı ve Krallığım ekranlarının üst resmi: çete ini, kendi krallığının boş tahtı (inene kadar eski küçük resim durur) */
var SALON={osm:'dogu',saf:'iran',kir:'kirim',mos:'rus',ven:'venedik',ita:'floransa',fra:'fransa',leh:'leh',alm:'bati'};
{var _k=krallikHTML;krallikHTML=function(){var h=_k.apply(this,arguments);try{if(typeof h==='string'&&!UI.br99&&/ br99w"/.test(h)&&!mulkler().length)h=h.replace(/(<h3>[^]*?<\/h3>)/,'$1<div class="hz99r" style="background-image:url(kart/arka/cete_ini.jpg);background-position:50% 62%"></div>');}catch(e){}return h;};}
var st=document.createElement('style');st.textContent='html body #app .kr99w .kr196{background-image:var(--hz99t)!important;background-size:cover!important;background-position:center 58%!important}.hz99r{height:112px;margin:0 8px 4px;border-radius:0 0 12px 12px;background-size:cover;box-shadow:inset 0 -30px 30px -18px #000a}'
 +'html body #app .hz99w .m285g.uc.uc.hz99i{grid-template-columns:1fr 1fr!important}html body #app .win.hz99w{padding-bottom:16px!important}.hz99s{display:grid;grid-template-columns:repeat(4,1fr);gap:2px;margin:4px 8px 6px;padding:8px 4px 6px;border-radius:12px;background:linear-gradient(180deg,rgba(10,6,3,.15) 40%,rgba(10,6,3,.88) 74%),url(kart/arka/cete_ini.jpg) 50% 60%/cover;border:1.5px solid rgba(224,179,84,.6)}.hz99s button{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;padding:0 2px;border:0;background:none;color:#f6e7c4;font:inherit}.hz99s img{height:104px;width:100%;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 4px 5px #000c)}.hz99s .y img{filter:drop-shadow(0 0 7px #6fd18a)}.hz99s b{font-size:13px;line-height:1.1}.hz99s u{display:block;width:88%;height:6px;border-radius:4px;background:#0009;overflow:hidden;text-decoration:none}.hz99s u i{display:block;height:100%}.hz99s small{font-size:12px;line-height:1.1}'
 +'.hz99k{display:flex;gap:12px;align-items:flex-end;margin:4px 10px;padding:10px;border-radius:12px;background:linear-gradient(180deg,rgba(10,6,3,.35),rgba(10,6,3,.8)),url(kart/arka/cete_ini.jpg) 50% 60%/cover;color:#f6e7c4}.hz99k img{height:176px;max-width:38%;object-fit:contain;object-position:50% 100%}.hz99k div{flex:1;min-width:0;align-self:center}.hz99k b{display:block;font-size:18px}.hz99k small{font-size:13px;opacity:.9}.hz99k p{margin:8px 0 0;font-size:15.5px;line-height:1.4;font-style:italic}';document.head.appendChild(st);
window.__hz99.SALON=SALON;
})();
