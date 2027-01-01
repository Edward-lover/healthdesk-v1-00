const CACHE = 'healthdesk-offline-v1';
const OFFLINE = '/offline.html';

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.add(OFFLINE)));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('healthdesk-offline-') && key !== CACHE)
      .map(key => caches.delete(key))
  )));
});

// Clinic pages and records always come from the network. Only the generic
// offline notice is stored by this worker.
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate' ||
      new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).catch(async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(OFFLINE)) || new Response('You are offline. Please try again when connected.', {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }));
});
