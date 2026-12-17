const CACHE = 'liblookup-v1';
const ASSETS = ['./','index.html','styles.css','app.js','books.json','manifest.json','icons/icon-192.png','icons/icon-512.png'];

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))));
  self.clients.claim();
});
// books.json: network-first (fresh catalogue), fallback to cache. Everything else: cache-first.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const isData = e.request.url.endsWith('books.json');
  const fromNet = () => fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; });
  e.respondWith(isData
    ? fromNet().catch(() => caches.match(e.request))
    : caches.match(e.request).then(h => h || fromNet()).catch(() => caches.match('index.html')));
});
