'use strict';
// Gadio — service worker: giữ khung app để mở nhanh, mở được khi mạng chập chờn.
// Không đụng tới tệp âm thanh (Safari cần đọc từng đoạn — Range) và không đụng tới máy chủ ngoài.
const BAN = 'gadio-web-1';
const KHUNG = ['./', 'index.html', 'app.css', 'app.js', 'kenh.js', 'on.js', 'manifest.webmanifest',
  'du/cau.txt', 'du/chao.txt', 'du/mot-la-thu.json', 'du/show-voh.txt', 'du/show-vov.txt', 'du/show-ngoai.txt',
  'icons/logo.png', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'fonts/Lora-400_700-vietnamese.woff2', 'fonts/Lora-400_700-latin.woff2', 'fonts/Lora-400_700-latin-ext.woff2'];
self.addEventListener('install', ev => { ev.waitUntil(caches.open(BAN).then(c => c.addAll(KHUNG)).then(() => self.skipWaiting())); });
self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== BAN).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', ev => {
  const u = new URL(ev.request.url);
  if (ev.request.method !== 'GET' || u.origin !== self.location.origin || u.pathname.indexOf('/am/') >= 0 || ev.request.headers.has('range')) return;
  // mạng trước, hỏng mạng thì dùng bản đã giữ
  ev.respondWith(fetch(ev.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(BAN).then(k => k.put(ev.request, c)); }
    return r;
  }).catch(() => caches.match(ev.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
