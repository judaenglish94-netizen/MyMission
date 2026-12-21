const CACHE_NAME = 'timer-boxe-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './boxingicon.png',
  './descanso.mp3',
  './explosao.mp3',
  './fim.mp3',
  './prepara.mp3',
  './regressivo.mp3',
  './relax.mp3',
  './round.mp3',
  './sprint.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : null)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
