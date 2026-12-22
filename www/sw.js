/* Çevrimdışı önbellek: oyun bir kez açılınca internetsiz çalışır. */
const AD = 'tlh-56ca20a11a';
const DOSYALAR = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png', './js/oyun_01.js', './js/oyun_02.js', './js/oyun_03.js', './js/oyun_04.js', './js/oyun_05.js', './js/oyun_06.js', './js/oyun_07.js', './js/oyun_08.js', './js/oyun_09.js', './js/oyun_10.js', './js/oyun_11.js', './js/oyun_12.js', './js/oyun_13.js', './js/oyun_14.js', './js/oyun_15.js', './js/oyun_16.js', './js/oyun_17.js', './js/oyun_18.js', './js/oyun_19.js', './js/oyun_20.js', './js/oyun_21.js', './js/oyun_22.js', './js/oyun_23.js', './js/oyun_24.js', './js/oyun_25.js', './js/oyun_26.js', './js/oyun_27.js', './js/oyun_27_ek.js', './js/oyun_28.js', './js/oyun_29_pixi.js', './js/oyun_29_zemin.js', './js/oyun_29_harita.js', './js/oyun_30_aclik.js', './js/oyun_31_duello.js', './js/oyun_32_krallik.js','./js/oyun_33_yuz.js','./js/oyun_34_yuzler.js', './js/oyun_35_giris.js', './js/oyun_36_sehirmenu.js', './js/oyun_37_gece.js', './js/oyun_38_haydut.js', './js/oyun_39_yolsahne.js', './js/oyun_40_salon.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYALAR))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(L => Promise.all(L.filter(k => k !== AD).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(AD).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
