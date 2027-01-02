const CACHE_NAME = 'mh-tikka-v5';
const CORE_ASSETS = [
  './',
  './index.html',
  './admin.html',
  './styles.css?v=5',
  './app.js?v=5',
  './admin.js?v=5',
  './manifest.json',
  './manifest-admin.json',
  './vendor/qrcode.min.js',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-admin-192.png',
  './assets/icon-admin-512.png',
  './assets/hero.jpg',
  './assets/tikka.jpg',
  './assets/tikka_chest.jpg',
  './assets/malai_boti.jpg',
  './assets/kebab.jpg',
  './assets/beef_kebab.jpg',
  './assets/chicken_karahi.jpg',
  './assets/mutton_karahi.jpg',
  './assets/platter.jpg',
  './assets/naan.jpg',
  './assets/garlic_naan.jpg',
  './assets/raita.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  const isImage = event.request.destination === 'image';
  if (isImage) {
    event.respondWith(
      caches.match(event.request).then((cached) =>
        cached || fetch(event.request).then((resp) => {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          return resp;
        })
      )
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        const copy = resp.clone();
        caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        return resp;
      })
      .catch(() => caches.match(event.request))
  );
});
