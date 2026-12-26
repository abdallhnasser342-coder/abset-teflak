const CACHE = 'abset-v4';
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
  './audio/song-animals.mp3',
  './audio/song-clean-song.mp3',
  './audio/song-colors-song.mp3',
  './audio/song-count-song.mp3',
  './audio/song-family-song.mp3',
  './audio/song-food.mp3',
  './audio/song-hands.mp3',
  './audio/song-helper.mp3',
  './audio/song-morning.mp3',
  './audio/song-share-song.mp3',
  './audio/song-sleep-song.mp3',
  './audio/song-stars.mp3',
  './audio/story-baby-elephant.mp3',
  './audio/story-bear-lost-star.mp3',
  './audio/story-bear-shadow.mp3',
  './audio/story-bird-leaf.mp3',
  './audio/story-bulbul-song.mp3',
  './audio/story-busy-bee.mp3',
  './audio/story-cat-fish.mp3',
  './audio/story-cat-star.mp3',
  './audio/story-chick-fly.mp3',
  './audio/story-cloud-sea.mp3',
  './audio/story-duck-duckling.mp3',
  './audio/story-duck-lost.mp3',
  './audio/story-elephant-sneeze.mp3',
  './audio/story-frog-big.mp3',
  './audio/story-giving-tree.mp3',
  './audio/story-grandpa-apple.mp3',
  './audio/story-habiba-sea.mp3',
  './audio/story-lion-water.mp3',
  './audio/story-mama-love.mp3',
  './audio/story-moon-forgot.mp3',
  './audio/story-moon-night.mp3',
  './audio/story-mouse-rain.mp3',
  './audio/story-nono-brush.mp3',
  './audio/story-salma-lemon.mp3',
  './audio/story-sara-sun.mp3',
  './audio/story-sheep-sleep.mp3',
  './audio/story-three-monkeys.mp3',
  './audio/story-truth-girl.mp3',
  './audio/story-turtle-race.mp3',
  './audio/story-yasmin-butterfly.mp3',
  './audio-map.js',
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
