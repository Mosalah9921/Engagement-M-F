const CACHE = 'm-f-wedding-v1';
const URLS = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './manifest.json',
    './assets/wedding_bg.webp',
    './assets/shabka_invitation.webp',
    './assets/shabka_invitation.jpg',
    './assets/wedding_song.mp3',
    './assets/icon-192.png',
    './assets/icon-512.png'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE).then((cache) => cache.addAll(URLS))
    );
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
        )
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((r) => r || fetch(e.request))
    );
});
