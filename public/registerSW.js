// service-worker.js (the “poison pill” SW)

// Immediately claim clients on install
self.addEventListener('install', (event) => {
    self.skipWaiting();
  });
  
  // Upon activation, unregister itself
  self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
      // Unregister the current service worker
      await self.registration.unregister();
      
      // Optionally: Clear all caches used by this SW
      const allCaches = await caches.keys();
      await Promise.all(allCaches.map((cacheName) => caches.delete(cacheName)));
    })());
  });
  