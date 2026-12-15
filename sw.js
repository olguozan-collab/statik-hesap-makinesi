/* Statik Hesap Makinesi – çevrimdışı çalışma.
   İnternet varken sayfa her açılışta sunucudan EN YENİ hâliyle gelir;
   internet yoksa son kaydedilen sürüm açılır.
   Güncellemede aşağıdaki SURUM değerini bir artırmak yeterlidir. */
const SURUM = 'statik-v1.3.2';
const DOSYALAR = [
  './',
  './index.html',
  './math.min.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon.png',
  './icons/paylas-qr.png'
];

self.addEventListener('install', e => {
  self.skipWaiting(); // yeni sürüm beklemeden devreye girsin
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== SURUM).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const sayfa = req.mode === 'navigate' || req.destination === 'document';
  if (sayfa) {
    // Önce internet (her zaman en yeni sürüm), olmazsa kayıtlı kopya
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(res => {
        const kopya = res.clone();
        caches.open(SURUM).then(c => c.put('./index.html', kopya));
        return res;
      }).catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }
  // Diğer dosyalar: kayıtlı kopyayı hemen ver, arkada güncelle
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      const ag = fetch(req).then(res => {
        if (res.ok) { const k = res.clone(); caches.open(SURUM).then(c => c.put(req, k)); }
        return res;
      }).catch(() => hit);
      return hit || ag;
    })
  );
});
