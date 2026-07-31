/* ============================================================
   MyNews — Service Worker
   - App shell: cache-first (يعمل بدون إنترنت)
   - RSS/API: network-first مع fallback للكاش
   ============================================================ */

const CACHE = 'mynews-v3';
const SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icon.svg',
];

// تثبيت: تخزين هيكل التطبيق
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

// تفعيل: حذف الكاش القديم
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// جلب
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const isData = /rss2json\.com|corsproxy\.io|allorigins|aladhan\.com|rss|feed|youtube\.com\/feeds/i.test(url.href);

  if (isData) {
    // network-first: أحدث الأخبار أولاً، ثم الكاش عند انقطاع الشبكة
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req))
    );
  } else {
    // cache-first: هيكل التطبيق
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      }).catch(() => cached))
    );
  }
});
