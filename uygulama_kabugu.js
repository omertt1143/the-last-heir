/* The Last Heir — uygulama kabuğu (Capacitor / ana ekrana eklenen web uygulaması).
   Oyun koduna dokunmaz; yalnız uygulama olarak çalışırken gereken işleri yapar. */
(function () {
  'use strict';
  window.__UYGULAMA = true;
  var CAP = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
  var P = (window.Capacitor && window.Capacitor.Plugins) || {};

  /* 1) Kayıt durumu: uygulamada bulut yok, kayıt telefonda */
  try {
    if (typeof bulutDurumHTML === 'function') {
      bulutDurumHTML = function () { return '💾 Kayıtların bu cihazda saklanıyor'; };
    }
  } catch (e) {}

  try { if (typeof render === 'function') render(); } catch (e) {}

  /* 2) Çevrimdışı çalışma: tarayıcıdan ana ekrana eklenince (https) önbellek işçisi */
  try {
    if (!CAP && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
    }
  } catch (e) {}

  /* 3) Durum çubuğu koyu, oyun ekranın altına taşmasın */
  try {
    if (CAP && P.StatusBar) {
      P.StatusBar.setStyle({ style: 'DARK' }).catch(function () {});
      P.StatusBar.setBackgroundColor && P.StatusBar.setBackgroundColor({ color: '#0b0d14' }).catch(function () {});
    }
    if (CAP && P.SplashScreen) setTimeout(function () { P.SplashScreen.hide().catch(function () {}); }, 400);
  } catch (e) {}

  /* 4) Android geri tuşu: oyundaki geri düğmesine basar; en dışta iki kez basınca çıkar */
  function gorunur(el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; }
  function geriBas() {
    try {
      var kart = document.querySelector('#sonkart button'); if (kart && gorunur(kart)) { kart.click(); return true; }
      var hile = document.getElementById('h157'); if (hile && gorunur(hile)) { hile.remove(); return true; }
      var adaylar = document.querySelectorAll('#app .geri, #app [data-a="panelKapat"], #app .lordalt .chip:first-child, #app [data-a="dunyaGeri"]');
      for (var i = 0; i < adaylar.length; i++) { if (gorunur(adaylar[i])) { adaylar[i].click(); return true; } }
      if (typeof S !== 'undefined' && S && S.ekran === 'oyun' && !S.konusma && !S.sohbet && !S.duello && !S.savas) {
        if (S.panel) { S.panel = null; render(); return true; }
        if (typeof UI !== 'undefined' && UI.sekme && UI.sekme !== 'harita') { UI.sekme = 'harita'; render(); return true; }
      }
    } catch (e) {}
    return false;
  }
  var sonGeri = 0;
  try {
    if (CAP && P.App) {
      P.App.addListener('backButton', function () {
        if (geriBas()) return;
        var t = Date.now();
        if (t - sonGeri < 1800) { try { if (typeof kaydet === 'function') kaydet(); } catch (e) {} P.App.exitApp(); return; }
        sonGeri = t; try { toast('Çıkmak için geri tuşuna bir daha bas'); } catch (e) {}
      });
      /* arka plana geçerken kaydet */
      P.App.addListener('pause', function () { try { if (typeof kaydet === 'function' && S && S.ekran === 'oyun') kaydet(); } catch (e) {} });
    }
  } catch (e) {}
  /* tarayıcıda da sekme gizlenince kaydet */
  document.addEventListener('visibilitychange', function () { try { if (document.hidden && typeof kaydet === 'function' && S && S.ekran === 'oyun') kaydet(); } catch (e) {} });

  /* 5) Uygulama hissi: sayfa esneyip kaymasın, uzun basınca metin seçilmesin */
  try {
    var st = document.createElement('style');
    st.textContent = 'html,body{overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea{-webkit-user-select:text;user-select:text}';
    document.head.appendChild(st);
  } catch (e) {}
})();
