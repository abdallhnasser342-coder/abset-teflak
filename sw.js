const CACHE = 'abset-v5';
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
  './song-animals.mp3',
  './song-clean-song.mp3',
  './song-colors-song.mp3',
  './song-count-song.mp3',
  './song-family-song.mp3',
  './song-food.mp3',
  './song-hands.mp3',
  './song-helper.mp3',
  './song-morning.mp3',
  './song-share-song.mp3',
  './song-sleep-song.mp3',
  './song-stars.mp3',
  './story-baby-elephant.mp3',
  './story-bear-lost-star.mp3',
  './story-bear-shadow.mp3',
  './story-bird-leaf.mp3',
  './story-bulbul-song.mp3',
  './story-busy-bee.mp3',
  './story-cat-fish.mp3',
  './story-cat-star.mp3',
  './story-chick-fly.mp3',
  './story-cloud-sea.mp3',
  './story-duck-duckling.mp3',
  './story-duck-lost.mp3',
  './story-elephant-sneeze.mp3',
  './story-frog-big.mp3',
  './story-giving-tree.mp3',
  './story-grandpa-apple.mp3',
  './story-habiba-sea.mp3',
  './story-lion-water.mp3',
  './story-mama-love.mp3',
  './story-moon-forgot.mp3',
  './story-moon-night.mp3',
  './story-mouse-rain.mp3',
  './story-nono-brush.mp3',
  './story-salma-lemon.mp3',
  './story-sara-sun.mp3',
  './story-sheep-sleep.mp3',
  './story-three-monkeys.mp3',
  './story-truth-girl.mp3',
  './story-turtle-race.mp3',
  './story-yasmin-butterfly.mp3',
  './audio-map.js',
  './covers.js',
  './cat-star.webp',
  './salma-lemon.webp',
  './bulbul-song.webp',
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
