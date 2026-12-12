const CACHE_NAME = 'hisabpro-cache-v8-cloud';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './supabase-config.js',
  './cloud-service.js',
  './manifest.json',
  './icon.svg',
  './patterns/default.html',
  './patterns/kirana.html',
  './patterns/recondition.html',
  './patterns/pharmacy.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
