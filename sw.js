const CACHE_NAME = 'hisabpro-cache-v8';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icon.svg',
  './patterns/default.html',
  './patterns/kirana.html',
  './patterns/recondition.html',
  './patterns/workshop.html',
  './patterns/mahadev/index.html',
  './patterns/mahadev/style.css',
  './patterns/pharmacy.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => cached || fetch(event.request))
  );
});
