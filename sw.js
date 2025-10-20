const pages = [
    '/offline.html',
    '/pages/conocenos.html',
    '/pages/oferta.html',
    '/index.html'
];

const cacheName = 'offline-cache-v1';

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(cacheName)
        .then(cache => {
            return cache.addAll(pages)
        })
    );
});

self.addEventListener('fetch', event => {
    if (event.request.mode === 'navigate') {
        event.respondWith(
            fetch(event.request)
            .catch(() => {
                return caches.match(event.request);
            })
        )
    }
});
