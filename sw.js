/* Service Worker SBA2 — update tampilan muncul otomatis saat online (network-first untuk shell),
   tetap bisa dibuka saat offline (fallback cache). Data (POST ke Apps Script) & CDN selalu lewat jaringan. */
const CACHE = 'sba2-shell-v2';
const SHELL = ['./', './index.html', './config.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;                 // POST ke Apps Script → jaringan (tak di-cache)
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;        // CDN / Apps Script → jaringan langsung

  // Network-first: selalu coba versi terbaru dari server; simpan salinan; offline → pakai cache.
  e.respondWith(
    fetch(req).then(res => {
      const cp = res.clone();
      caches.open(CACHE).then(c => c.put(req, cp));
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
