const CACHE = 'abset-v14';
const ASSETS = [
  './',
  './index.html',
  './app.css',
  './data.js',
  './art.js',
  './stories2.js',
  './stories3.js',
  './games.js',
  './commerce.js',
  './content.js',
  './creative.js',
  './personal.js',
  './extras.js',
  './wheelgifts.js',
  './app.js',
  './covers.js',
  './tracing.js',
  './quran.js',
  './quiz.js',
  './tile-quran.webp',
  './tile-quiz.webp',
  './cat-star.webp',
  './salma-lemon.webp',
  './bulbul-song.webp',
  './animal-bee.mp3',
  './animal-duck.mp3',
  './animal-frog.mp3',
  './animal-lion-call.mp3',
  './animal-bird.mp3',
  './animal-cat.mp3',
  './animal-cow.mp3',
  './animal-dog.mp3',
  './animal-elephant.mp3',
  './animal-horse.mp3',
  './animal-sheep.mp3',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
