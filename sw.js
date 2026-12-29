// Adinda ozet bulunan dosyalar degismez; bir kez indirilince cihazdan acilir.
const DEPO = 'lodos-2', KALICI = /\.[0-9a-f]{32}\.(jpg|webp|png|ttf)$|-[0-9a-f]{32}\.js$/;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('lodos-') && x !== DEPO).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (KALICI.test(u.pathname)) e.respondWith(caches.open(DEPO).then(async (d) => (await d.match(e.request)) || fetch(e.request).then((y) => { if (y.ok) d.put(e.request, y.clone()); return y; })));
  else if (e.request.mode === 'navigate' && !u.pathname.includes('/foto/')) e.respondWith(fetch(e.request).then((y) => { const k = y.clone(); caches.open(DEPO).then((d) => d.put('./', k)); return y; }).catch(() => caches.match('./')));
});
