/* ClickCodeCrack service worker — app-shell cache + offline fallback. */
const CACHE = 'clickcodecrack-v11';
const SHELL = [
  '/',
  '/index.html',
  '/offline.html',
  '/css/styles.css?v=11',
  '/js/data.js?v=11',
  '/js/app.js?v=11',
  '/js/course-html.js?v=11',
  '/js/course-css.js?v=11',
  '/js/course-javascript.js?v=11',
  '/js/course-python.js?v=11',
  '/js/course-java.js?v=11',
  '/js/course-react.js?v=11',
  '/js/course-node.js?v=11',
  '/js/course-sql.js?v=11',
  '/js/course-dsa.js?v=11',
  '/js/course-gate.js?v=11',
  '/js/catalog-1.js?v=11',
  '/js/catalog-2.js?v=11',
  '/js/catalog-3.js?v=11',
  '/js/catalog-4.js?v=11',
  '/js/catalog-5.js?v=11',
  '/js/tutorials.js?v=11',
  '/js/features.js?v=11',
  '/js/pages.js?v=11',
  '/public/logo.svg',
  '/public/manifest.webmanifest',
  '/public/icons/icon-192.png',
  '/public/icons/icon-512.png',
  '/public/icons/maskable-512.png',
  '/public/icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // API: network only (auth/enrollments must never be served stale).
  if (url.pathname.startsWith('/api/')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put('/index.html', copy));
          return res;
        })
        .catch(() => caches.match('/index.html').then((r) => r || caches.match('/offline.html')))
    );
    return;
  }

  // Static assets: stale-while-revalidate.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
