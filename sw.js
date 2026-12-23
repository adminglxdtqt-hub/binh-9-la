// Đổi số VERSION mỗi khi sửa game, để máy người chơi tải bản mới.
const VERSION = 'binh9-v1';
const FILES = [
  "./",
  "engine.js",
  "manifest.webmanifest",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png",
  "fonts/fonts.css",
  "fonts/be-vietnam-pro-vietnamese-400-normal.woff2",
  "fonts/be-vietnam-pro-latin-ext-400-normal.woff2",
  "fonts/be-vietnam-pro-latin-400-normal.woff2",
  "fonts/be-vietnam-pro-vietnamese-600-normal.woff2",
  "fonts/be-vietnam-pro-latin-ext-600-normal.woff2",
  "fonts/be-vietnam-pro-latin-600-normal.woff2",
  "fonts/be-vietnam-pro-vietnamese-700-normal.woff2",
  "fonts/be-vietnam-pro-latin-ext-700-normal.woff2",
  "fonts/be-vietnam-pro-latin-700-normal.woff2",
  "fonts/paytone-one-vietnamese-400-normal.woff2",
  "fonts/paytone-one-latin-ext-400-normal.woff2",
  "fonts/paytone-one-latin-400-normal.woff2"
];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION)
  .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('binh9-') && k !== VERSION).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(VERSION).then(c => c.match(key)).then(r => r || fetch(e.request)));
});
