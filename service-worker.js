const CACHE_PREFIX = 'CineTrack-';
const CACHE_NAME = CACHE_PREFIX + 'v1';
const APP_FILES = [
  './js/datos.js',
  './js/detalles.js',
  './js/favoritos.js',
  './js/index.js',
  './js/render.js',
  './js/storage.js',
  './js/verTarde.js',
  './js/pwa.js',

  './assets/icons/icono1.png',
  './assets/icons/icono2.png',

  './index.html',
  './favoritos.html',
  './detalles.html',
  './verTarde.html',

  './styles/detalles.css',
  './styles/styles.css',

  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    return (await cache.match(request)) ?? fetch(request);
  })());
});

