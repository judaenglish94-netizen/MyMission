const CACHE_NAME = 'timer-boxe-v4';
const ASSETS = [
  './',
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

// Instala e guarda todos os arquivos em cache para funcionar offline
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Remove caches antigos (v1, v2, v3...) automaticamente
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Serve do cache primeiro (offline) e busca na rede se não encontrar
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return (
        cachedResponse ||
        fetch(event.request).catch(() => caches.match('./'))
      );
    })
  );
});
